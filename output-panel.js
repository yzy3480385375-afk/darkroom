(() => {
  'use strict';
  const options = {
    exportSize: ['尺寸', [['原始尺寸','原始尺寸'],['长边 2048 px','长边 2048 px'],['长边 1280 px','长边 1280 px']]],
    exportFormat: ['格式', [['JPG','JPG'],['PNG','PNG']]],
    exportQuality: ['图像质量', [[100,'原始 · 100%'],[95,'高 · 95%'],[85,'标准 · 85%'],[70,'较小文件 · 70%']]]
  };
  let active, last;
  function close(restoreFocus=false) {
    if(!active)return;
    const {sheet,opener,controller}=active;
    active=null;controller.abort();
    opener.setAttribute('aria-expanded','false');
    if(restoreFocus&&opener.isConnected)opener.focus({preventScroll:true});
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){sheet.remove();return;}
    sheet.classList.add('snap-closing');sheet.style.pointerEvents='none';
    setTimeout(()=>{if(sheet.isConnected)sheet.remove();},220);
  }
  function open({state,root,icon,createBlob,navigate}){
    if(active)close();
    const opener=root.querySelector('.snap-bottom-nav [data-action="export"]');
    if(!opener)return;
    const sheet=document.createElement('section');
    sheet.className='snap-editor-export';sheet.id='editor-export-sheet';
    sheet.setAttribute('aria-labelledby','editor-export-title');
    const controller=new AbortController(),signal=controller.signal;
    active={sheet,opener,controller};
    sheet.innerHTML='<header><h2 id="editor-export-title">导出参数</h2></header>'+
      Object.entries(options).map(([key,[label]])=>'<div class="snap-output-row"><span>'+label+'</span><button type="button" data-setting="'+key+'" aria-controls="options-'+key+'" aria-expanded="false" aria-label="'+label+'"><b></b><i aria-hidden="true"></i></button><div class="snap-output-choices" role="group" aria-label="'+label+'" id="options-'+key+'" hidden></div></div>').join('')+
      '<p role="status" hidden></p><button type="button" data-export-photo aria-live="polite"><span class="snap-output-face">'+icon('download')+'<b>导出图片</b></span>'+
      '<svg class="snap-output-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7" pathLength="1"/></svg></button>';
    const submit=sheet.querySelector('[data-export-photo]'),status=sheet.querySelector('[role=status]');
    const submitLabel=submit.querySelector('.snap-output-face b');
    const exits=new WeakMap();
    let menu=null,busy=false;
    function closeMenu(restore=false){
      if(!menu)return;
      const closing=menu,button=closing.previousElementSibling;
      menu=null;button.setAttribute('aria-expanded','false');
      if(restore)button.focus({preventScroll:true});
      closing.inert=true;delete closing.dataset.open;
      const transitions=closing.getAnimations();
      exits.set(closing,transitions);
      if(!transitions.length){closing.hidden=true;return;}
      Promise.allSettled(transitions.map(transition=>transition.finished)).then(()=>{
        if(closing.inert&&exits.get(closing)===transitions)closing.hidden=true;
      });
    }
    function refresh(){
      for(const button of sheet.querySelectorAll('[data-setting]')){
        const key=button.dataset.setting,[label,values]=options[key],png=key==='exportQuality'&&state.exportFormat==='PNG';
        const current=png?'无损':values.find(([v])=>v===state[key])[1];
        button.disabled=busy||png;
        button.querySelector('b').textContent=current;
        button.setAttribute('aria-label',label+'，'+current);
      }
    }
    const position=()=>{sheet.style.bottom=opener.closest('nav').offsetHeight+'px';};
    root.append(sheet);position();
    opener.setAttribute('aria-expanded','true');opener.setAttribute('aria-controls',sheet.id);
    const resize=new ResizeObserver(position);resize.observe(opener.closest('nav'));
    signal.addEventListener('abort',()=>resize.disconnect(),{once:true});
    refresh();sheet.querySelector('[data-setting]').focus({preventScroll:true});
    sheet.addEventListener('click',async e=>{
      const button=e.target.closest('button');
      if(!button)return;
      if(button.hasAttribute('data-close-panel')){close(true);return;}
      if(busy)return;
      if(button.dataset.setting){
        const key=button.dataset.setting,next=button.nextElementSibling,wasOpen=menu===next;
        closeMenu();if(wasOpen)return;
        next.innerHTML=options[key][1].map(([v,label],index)=>'<button type="button" data-option="'+index+'" aria-pressed="'+(v===state[key])+'">'+label+'</button>').join('');
        menu=next;menu.hidden=false;menu.inert=false;menu.dataset.open='';button.setAttribute('aria-expanded','true');
        menu.querySelector('[aria-pressed="true"]').focus({preventScroll:true});return;
      }
      if(button.hasAttribute('data-option')&&menu){
        const key=menu.previousElementSibling.dataset.setting;
        state[key]=options[key][1][Number(button.dataset.option)][0];
        refresh();closeMenu(true);return;
      }
      if(button!==submit)return;
      closeMenu();busy=true;refresh();submit.disabled=true;status.hidden=true;
      submit.setAttribute('aria-busy','true');submit.dataset.phase='working';submitLabel.textContent='正在导出…';
      const filename=state.photo.name+'_编辑.'+state.exportFormat.toLowerCase();
      try{
        const blob=await createBlob();
        if(signal.aborted)return;
        const url=URL.createObjectURL(blob),link=document.createElement('a');
        link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();
        if(last)URL.revokeObjectURL(last.url);
        last={url,filename};
        state.saved=true;submit.removeAttribute('aria-busy');submit.dataset.phase='done';submitLabel.textContent='已导出';
        // The file is ready. Let the confirmation finish before replacing its button.
        const animations=submit.getAnimations({subtree:true}).filter(item=>item.animationName?.startsWith('snap-output-saved'));
        if(animations.length)await Promise.allSettled(animations.map(item=>item.finished));
        else await new Promise(resolve=>{
          const timer=setTimeout(resolve,280);
          signal.addEventListener('abort',()=>{clearTimeout(timer);resolve();},{once:true});
        });
        if(!signal.aborted){close();navigate('result');}
      }catch{
        if(signal.aborted)return;
        status.textContent='照片未能导出，请重试。';status.hidden=false;busy=false;refresh();
        submit.disabled=false;submit.removeAttribute('aria-busy');delete submit.dataset.phase;submitLabel.textContent='导出图片';
      }
    },{signal});
    document.addEventListener('pointerdown',e=>{
      if(!sheet.contains(e.target)&&!opener.contains(e.target))close();
      else if(menu&&!menu.parentElement.contains(e.target))closeMenu();
    },{signal});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();if(menu)closeMenu(true);else close(true);}
      else if(menu&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
        const items=[...menu.children],index=items.indexOf(document.activeElement);
        const next=e.key==='Home'?0:e.key==='End'?items.length-1:index+(e.key==='ArrowDown'?1:-1);
        e.preventDefault();items[(next+items.length)%items.length].focus();
      }
    },{signal});
    document.addEventListener('focusin',e=>{
      if(!sheet.contains(e.target)&&!opener.contains(e.target))close();
    },{signal});
  }
  function result({state:s,top,btn,icon,e}){
    if(!last)return '';
    const quality=s.exportFormat==='PNG'?'无损':'质量 '+s.exportQuality+'%';
    return top('已导出','editor')+'<main class="snap-result"><div class="snap-success">'+icon('check_circle')+'<h2>'+e(s.photo.name)+'</h2><p>'+e(s.exportSize)+' · '+e(s.exportFormat)+' · '+quality+'</p></div><div class="snap-photo"><img class="snap-main-photo" src="'+last.url+'" alt="已导出的照片"></div><div class="snap-result-info"><strong>'+e(last.filename)+'</strong><span>原始照片已保留</span></div>'+btn('editor','继续编辑','tune','snap-primary')+btn('album','回到主页','photo_library','snap-secondary')+'</main>';
  }
  window.SnapOutput={open,close,result,hasResult:()=>Boolean(last)};
})();
