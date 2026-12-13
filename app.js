(() => {
  'use strict';
  const DEFAULT_ORDER = ['auto','adjust','local','crop','heal'];
  const TOOLS = {
    auto:{name:'自动',icon:'auto_fix_high'},adjust:{name:'调整',icon:'tune'},local:{name:'局部',icon:'center_focus_strong'},crop:{name:'剪裁',icon:'crop'},heal:{name:'修复',icon:'healing'}
  };
  const PHOTOS = [
    {src:'room.jpg',name:'窗边',date:'今天 · 14:32'},
    {src:'gallery.jpg',name:'城市片段',date:'昨天 · 17:20'},
    {src:'cat.jpg',name:'树荫下的小憩',date:'11月28日 · 10:16'},
    {src:'art.jpg',name:'街角的色彩',date:'11月27日 · 16:08'},
    {src:'house.jpg',name:'午后建筑',date:'11月26日 · 13:45'},
    {src:'ferry.jpg',name:'渡轮时刻',date:'11月25日 · 18:12'},
    {src:'cafe.jpg',name:'咖啡与光',date:'11月24日 · 11:33'},
    {src:'lake.jpg',name:'湖畔漫步',date:'11月23日 · 09:27'},
    {src:'case.jpg',name:'日常物件',date:'11月22日 · 15:21'}
  ];
  const PRESETS = [
    {id:'original',name:'原图',filter:''}, {id:'natural',name:'自然',filter:'saturate(1.13) contrast(1.04)'},
    {id:'warm',name:'暖调',filter:'sepia(.18) saturate(1.2)'}, {id:'film',name:'胶片',filter:'sepia(.26) contrast(.93) saturate(.78)'},
    {id:'mono',name:'黑白',filter:'grayscale(1) contrast(1.18)'}, {id:'cool',name:'清冷',filter:'saturate(.75) hue-rotate(12deg) brightness(1.05)'}
  ];
  let persisted = null;
  try { persisted = JSON.parse(localStorage.getItem('snapseed-darkroom-order-v1')); } catch (_) { /* Storage is optional in embedded previews. */ }
  const validOrder = a => Array.isArray(a) && a.length===5 && new Set(a).size===5 && DEFAULT_ORDER.every(id=>a.includes(id));
  const state = {view:null,order:validOrder(persisted)?persisted:DEFAULT_ORDER.slice(),photo:PHOTOS[0],auto:50,autoApplied:false,brightness:0,contrast:0,saturation:0,warmth:0,manualParam:'brightness',style:'original',styleStrength:75,toolTab:'全部',local:0,localPoint:null,crop:'原始',healPoints:[],history:[],redo:[],exportSize:'原始尺寸',exportFormat:'JPG',exportQuality:95,saved:false,customPhoto:null,savedCopies:[],rotation:0};
  state.hiddenTools=window.SnapToolsUI?.readHiddenTools()||[];
  let managerReturn='tools',sortReturn='editor';
  let root,cleanup = null,compare=false,returnView='editor',editSnapshot=null,toastTimer;
  const e = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = (name,cls='') => `<span class="snap-icon ${cls}" aria-hidden="true">${window.ICONS?.[name]||window.ICONS?.tune||'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'}</span>`;
  const btn = (action,label,symbol,cls='',attrs='') => `<button type="button" class="snap-btn ${cls}" data-action="${action}" aria-label="${e(label)}" ${attrs}>${symbol?icon(symbol):''}<span>${e(label)}</span></button>`;
  const top = (title,back='editor',right='') => `<header class="snap-top">${btn(back,'返回','arrow_back','icon-only')}<h1>${e(title)}</h1><div class="snap-top-actions">${right}</div></header>`;
  const currentPreset = () => PRESETS.find(p=>p.id===state.style)||PRESETS[0];
  const filter = original => original?'none':`brightness(${1+state.brightness/200+(state.autoApplied?state.auto*.0012:0)}) contrast(${1+state.contrast/200+(state.autoApplied?state.auto*.001:0)}) saturate(${1+state.saturation/100+(state.autoApplied?state.auto*.0014:0)}) sepia(${Math.max(0,state.warmth)/400}) ${currentPreset().filter}`;
  const allPhotos = () => window.SnapLibrary?.list() || [...state.savedCopies,...(state.customPhoto?[state.customPhoto]:[]),...PHOTOS];
  const photoEffects = () => window.SnapToolsEngine ? '<canvas class="snap-composite-preview" data-composite-preview aria-label="照片处理预览"></canvas>' : `${state.localPoint?`<img class="snap-local-preview" src="${e(state.photo.src)}" alt="" style="filter:${filter(false)} brightness(${1+state.local/160});clip-path:circle(19% at ${state.localPoint.x}% ${state.localPoint.y}%);transform:rotate(${state.rotation}deg)">`:''}${state.healPoints.map(p=>`<i class="snap-repair-preview" style="left:${p.x}%;top:${p.y}%"></i>`).join('')}`;
  const photo = (extra='',cls='') => `<div class="snap-photo ${cls}" data-photo-zone><img class="snap-main-photo" src="${e(state.photo.src)}" alt="${e(state.photo.name)}" style="filter:${filter(false)};transform:rotate(${state.rotation}deg)"><div class="snap-photo-effects">${photoEffects()}</div>${extra}<span class="snap-compare-tag" hidden>原图</span></div>`;
  const hint = text => `<div class="snap-photo-hint">${icon('compare')}<span>${text}</span></div>`;
  function toast(text) {
    const region = document.getElementById('snap-feedback');
    if (!region) return;
    clearTimeout(toastTimer);
    const pill = document.createElement('div');
    pill.className = 'snap-feedback-pill';
    pill.textContent = text;
    region.replaceChildren(pill);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      const entrance = pill.animate([
        { opacity: 0, transform: 'translateY(8px) scale(.98)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: 260, easing: 'cubic-bezier(.16,1,.3,1)' });
      entrance.id = 'save-feedback-enter';
    }
    toastTimer = setTimeout(() => {
      if (reduced) { pill.remove(); return; }
      const leave = pill.animate([
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(-5px)' }
      ], { duration: 210, easing: 'cubic-bezier(.4,0,.7,.3)', fill: 'forwards' });
      leave.id = 'save-feedback-exit';
      leave.onfinish = () => pill.remove();
    }, 1800);
  }
  function snapshot() { window.SnapToolsEngine?.ensureState(state);return Object.fromEntries(['auto','autoApplied','brightness','contrast','saturation','warmth','style','styleStrength','local','localPoint','crop','healPoints','rotation','fx','fxOrder'].map(k=>[k,structuredClone(state[k])])); }
  function pushHistory() { state.history.push(snapshot());state.redo=[];state.saved=false; }
  function applySnapshot(s) {Object.assign(state,structuredClone(s));window.SnapToolsEngine?.ensureState(state);}
  function sameEditValue(before, after) {
    if (before === after) return true;
    if (!before || !after || typeof before !== 'object' || typeof after !== 'object') return false;
    const keys = Object.keys(before);
    return keys.length === Object.keys(after).length && keys.every(key =>
      Object.hasOwn(after,key) && sameEditValue(before[key],after[key]));
  }
  function syncPhoto(){root.querySelectorAll('.snap-main-photo').forEach(img=>img.style.filter=filter(compare));root.querySelector('[data-action="view-original"]')?.classList.toggle('selected',compare);root.querySelector('[data-action="view-edited"]')?.classList.toggle('selected',!compare);root.querySelectorAll('.snap-photo-effects').forEach(el=>el.style.visibility=compare?'hidden':'visible');root.querySelectorAll('.snap-local-preview').forEach(img=>img.style.filter=filter(false)+' brightness('+(1+state.local/160)+')');}
  function showComparison(active) {
    compare = active;
    syncPhoto();
    root.querySelectorAll('[data-photo-zone]').forEach(zone => {
      zone.classList.toggle('snap-comparing', active);
      const tag = zone.querySelector('.snap-compare-tag');
      if (tag) tag.hidden = !active;
    });
  }
  function navigate(view) {
    if(!state.photo&&!['album','camera','import'].includes(view))view='album';
    if(view==='export'){
      if(state.view!=='editor')navigate('editor');
      window.SnapOutput.open(outputContext());
      return;
    }
    if(view==='result'&&!window.SnapOutput.hasResult())view='editor';
    window.SnapOutput?.close();
    const previous = state.view;
    const render = () => renderRoute(view);
    return window.SnapMotion ? window.SnapMotion.navigate(root, previous, view, render) : render();
  }
  const albumView={heroId:null,scrollTop:0,anchorId:null,anchorOffset:0,signature:'',managing:false};
  function rememberAlbumPosition(){
    const scroller=root.querySelector('.snap-album-collection');if(!scroller)return;
    const rect=scroller.getBoundingClientRect(),scale=rect.height/(scroller.clientHeight||rect.height||1),cards=[...scroller.querySelectorAll('[data-photo-id]')];
    albumView.scrollTop=scroller.scrollTop;albumView.signature=cards.map(card=>card.dataset.photoId).join('|');
    const anchor=cards.find(card=>{const box=card.getBoundingClientRect();return box.bottom>rect.top+2&&box.top<rect.bottom-2;});
    albumView.anchorId=anchor?.dataset.photoId||null;albumView.anchorOffset=anchor?(anchor.getBoundingClientRect().top-rect.top)/scale:0;
  }
  function restoreAlbumPosition(){
    const scroller=root.querySelector('.snap-album-collection');if(!scroller)return;
    scroller.scrollTop=albumView.scrollTop;
    const cards=[...scroller.querySelectorAll('[data-photo-id]')],signature=cards.map(card=>card.dataset.photoId).join('|');
    if(albumView.signature&&signature!==albumView.signature&&albumView.anchorId){
      const anchor=cards.find(card=>card.dataset.photoId===albumView.anchorId);
      if(anchor){const rect=scroller.getBoundingClientRect(),scale=rect.height/(scroller.clientHeight||rect.height||1);scroller.scrollTop+=(anchor.getBoundingClientRect().top-rect.top)/scale-albumView.anchorOffset;}
    }
    scroller.dataset.motionRestoredScroll=String(scroller.scrollTop);
  }
  function renderRoute(view) {
    if(state.view==='album')rememberAlbumPosition();
    if(state.view==='album'&&view==='editor')editorPanel='tools';
    if(view!=='album')albumView.managing=false;
    if(['editor','album','tools','result'].includes(view))persistCurrentPhoto();
    cleanup?.(); cleanup=null;window.SnapToolsEngine?.ensureState(state);compare=false;state.view=view;root.innerHTML='';root.className='snap-app';
    if(view==='manage-tools'){
      cleanup=window.SnapToolsUI.mountManager({root,state,top,btn,icon,
        onSave:()=>{navigate(managerReturn);toast('工具面板已保存');},
        onCancel:()=>navigate(managerReturn)});
      return;
    }
    if(view==='sort'&&typeof window.SortScreen==='function'){
      root.classList.add('snap-sort-host');
      cleanup=window.SortScreen({host:root,order:state.order.slice(),icons:window.ICONS||{},
        onSave:order=>{
          if(!validOrder(order))return;
          state.order=order.slice();
          try{localStorage.setItem('snapseed-darkroom-order-v1',JSON.stringify(state.order));}catch(_){}
          navigate(sortReturn);toast('常用工具顺序已保存');
        },onCancel:()=>navigate(sortReturn)});
      return;
    }
    const renderers={editor:renderEditor,album:renderAlbum,auto:renderAuto,manual:renderManual,tools:renderTools,style:renderStyle,result:renderResult,local:renderLocal,crop:renderCrop,heal:renderHeal,camera:()=>window.SnapLibrary?.renderCamera({top,btn,icon})||renderImport(),import:renderImport,tool:()=>window.SnapToolsUI?.renderTool({state,top,btn,photo,icon})||renderEditor()};
    root.innerHTML=(renderers[view]||renderEditor)();
    if(view==='album')restoreAlbumPosition();
    if(['auto','manual','style','local','crop','heal','tool'].includes(view))editSnapshot=snapshot();
    bindView();
    if(view!=='camera'&&window.SnapToolsUI)cleanup=window.SnapToolsUI.bind(root,state,{btn,onCompare:showComparison});
    if(view==='editor'){
      const unbind=cleanup, stopPaging=bindEditorPaging();
      const exportButton=root.querySelector('.snap-bottom-nav [data-action="export"]');
      const tabState=new MutationObserver(()=>{
        const open=exportButton.getAttribute('aria-expanded')==='true';
        for(const button of root.querySelectorAll('[data-editor-tab]'))button.setAttribute('aria-pressed',String(!open&&button.dataset.editorTab===editorPanel));
      });
      tabState.observe(exportButton,{attributes:true,attributeFilter:['aria-expanded']});
      cleanup=()=>{tabState.disconnect();stopPaging();unbind?.();};
    }
    if(view==='camera'&&window.SnapLibrary){
      const unbind=cleanup,returnToAlbum=()=>navigate('album');
      const stopCamera=window.SnapLibrary.mountCamera(root,{
        onOpenAlbum:returnToAlbum,onCancel:returnToAlbum,
        onCapture:photo=>Object.assign(albumView,{heroId:photo.id,scrollTop:0,anchorId:null,anchorOffset:0,signature:''}),
        onFallback:()=>openLibraryPicker({camera:false,multiple:false}),onError:()=>{}
      });
      cleanup=()=>{unbind?.();stopCamera?.();};
    }
  }
  function bindEditorPaging(){
    const viewport=root.querySelector('[data-photo-pager]'), strip=viewport.querySelector('.snap-page-strip');
    const controller=new AbortController(), signal=controller.signal;
    // Keep the featured photo and the contact sheet in their displayed album order.
    const photos=allPhotos(), key=p=>p.id||p.src;
    const featured=photos.findIndex(p=>key(p)===albumView.heroId);
    if(featured>0)photos.unshift(photos.splice(featured,1)[0]);
    const index=photos.findIndex(p=>key(p)===key(state.photo));
    const adjacent=step=>index<0?null:photos[index+step];
    let gesture=null, animation=null, offset=0, revision=0, holdTimer=0;
    const transform=x=>'translate3d('+x+'px,0,0)';
    const move=x=>{offset=x;strip.style.transform=transform(x);};
    const reduce=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function prepareNeighbor(step){
      const next=adjacent(step);
      if(!next)return;
      const image=new Image();
      image.className='snap-page-neighbor';
      image.style.left=(step*100)+'%';
      image.alt='';image.draggable=false;image.decoding='async';image.src=next.src;
      strip.append(image);
      const saved=window.SnapLibrary?.getEdits(next.id)||sessionEdits.get(next.src);
      const edited=saved&&(saved.autoApplied||saved.brightness||saved.contrast||saved.saturation||saved.warmth||
        saved.rotation||saved.localPoint||saved.healPoints?.length||saved.fxOrder?.length||
        (saved.style&&saved.style!=='original')||(saved.crop&&saved.crop!=='原始'));
      if(!edited||!window.SnapPreview)return;
      const spec=window.SnapToolsEngine.previewState({...saved,photo:next});
      window.SnapPreview.render(spec,{maxSize:540,fallbackSize:360},false,signal).then(bitmap=>{
        if(!bitmap)return;
        try {
          if(signal.aborted)return;
          const canvas=document.createElement('canvas');
          canvas.className=image.className;canvas.style.left=image.style.left;
          canvas.setAttribute('aria-hidden','true');canvas.width=bitmap.width;canvas.height=bitmap.height;
          canvas.getContext('2d').drawImage(bitmap,0,0);
          image.replaceWith(canvas);
        } finally {bitmap.close?.();}
      }).catch(()=>{}); // The source image remains available while an edited preview is unavailable.
    }
    prepareNeighbor(-1);prepareNeighbor(1);

    function interrupt(){
      if(!animation)return;
      const matrix=getComputedStyle(strip).transform;
      const current=matrix==='none'?0:new DOMMatrixReadOnly(matrix).m41;
      animation.cancel();animation=null;move(current);
    }
    async function settle(step,keyboard=false){
      const request=++revision, neighbor=step&&adjacent(step);
      const end=neighbor?-step*viewport.clientWidth:0, start=offset;
      move(end);
      if(!reduce()&&Math.abs(end-start)>1){
        animation=strip.animate([{transform:transform(start)},{transform:transform(end)}],
          {duration:Math.min(245,115+140*Math.abs(end-start)/Math.max(1,viewport.clientWidth)),easing:'cubic-bezier(.2,.75,.25,1)'});
        try{await animation.finished;}catch{return;}
      }
      if(signal.aborted||request!==revision)return;
      animation=null;
      if(!neighbor)return;
      const selected=await selectPhotoById(key(neighbor),'editor',()=>!signal.aborted&&request===revision);
      if(!selected&&!signal.aborted&&request===revision)move(0);
      if(selected&&keyboard)root.querySelector('[data-photo-pager]')?.focus({preventScroll:true});
    }
    const listen=(target,type,handler)=>target.addEventListener(type,handler,{signal});
    listen(viewport,'pointerdown',event=>{
      if(!event.isPrimary||event.button!==0||gesture)return;
      ++revision;interrupt();clearTimeout(holdTimer);
      const scale=viewport.clientWidth/Math.max(1,viewport.getBoundingClientRect().width);
      gesture={id:event.pointerId,x:event.clientX,y:event.clientY,base:offset,scale,mode:Math.abs(offset)>1?'drag':'pending',
        recentX:event.clientX,recentTime:event.timeStamp,velocity:0,wasComparing:compare};
      const contact=gesture;
      if(contact.mode==='pending')holdTimer=setTimeout(()=>{
        if(gesture!==contact||contact.mode!=='pending')return;
        contact.mode='compare';showComparison(true);
      },300);
      viewport.setPointerCapture(event.pointerId);
    });
    function track(event){
      const g=gesture;if(!g||event.pointerId!==g.id||g.mode==='compare'||g.mode==='vertical')return;
      const dx=event.clientX-g.x,dy=event.clientY-g.y;
      if(g.mode==='pending'){
        if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;
        clearTimeout(holdTimer);
        g.mode=Math.abs(dx)>Math.abs(dy)*1.15?'drag':'vertical';
        if(g.mode!=='drag')return;
      }
      const dt=event.timeStamp-g.recentTime;
      if(dt>0&&event.clientX!==g.recentX){
        g.velocity=(event.clientX-g.recentX)*g.scale/dt;
        g.recentX=event.clientX;g.recentTime=event.timeStamp;
      }
      const width=viewport.clientWidth,raw=g.base+dx*g.scale;
      const travel=adjacent(raw<0?1:-1)?Math.max(-width,Math.min(width,raw)):Math.sign(raw)*Math.min(34,Math.abs(raw)*.18);
      move(reduce()?0:travel);
    }
    listen(viewport,'pointermove',track);
    function finish(event,cancelled){
      const g=gesture;if(!g||g.id!==event.pointerId)return;
      if(!cancelled)track(event);
      gesture=null;clearTimeout(holdTimer);
      if(g.mode==='compare')showComparison(g.wasComparing);
      if(g.mode!=='drag')return;
      const dx=g.base+(event.clientX-g.x)*g.scale;
      const flick=event.timeStamp-g.recentTime<90&&Math.abs(g.velocity)>.5&&Math.sign(g.velocity)===Math.sign(dx)&&Math.abs(dx)>18;
      const commit=!cancelled&&(flick||Math.abs(dx)>Math.min(84,viewport.clientWidth*.22));
      settle(commit?(dx<0?1:-1):0);
    }
    listen(viewport,'pointerup',e=>finish(e,false));
    listen(viewport,'pointercancel',e=>finish(e,true));
    listen(viewport,'lostpointercapture',e=>finish(e,true));
    listen(viewport,'contextmenu',e=>e.preventDefault());
    listen(viewport,'keydown',e=>{
      const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
      if(!step||gesture||e.repeat||!adjacent(step))return;
      e.preventDefault();interrupt();settle(step,true);
    });
    return ()=>{clearTimeout(holdTimer);++revision;animation?.cancel();controller.abort();};
  }
  let editorPanel='tools';
  function editorPanelContent(){
    if(editorPanel==='style'){
      return `<header><h2>样式</h2></header><div class="snap-dock-presets">${PRESETS.map(p=>
        `<button type="button" data-action="dock-preset:${p.id}" data-control="style" aria-pressed="${state.style===p.id}"><img src="${e(state.photo.src)}" style="filter:${p.filter||'none'}" alt=""><span>${p.name}</span></button>`
      ).join('')}</div>`;
    }
    const catalog=window.SnapToolsUI?.catalog()||[];
    const extras=catalog.filter(tool=>!state.order.includes(tool.id));
    const visible=[...state.order.map(id=>({id,...TOOLS[id]})),...extras]
      .filter(tool=>!state.hiddenTools.includes(tool.id));
    const shortcuts=[['lookNatural','自然','natural'],['lookCool','清冷','cool']]
      .filter(([id])=>!state.hiddenTools.includes(id))
      .map(([,name,preset])=>btn('dock-preset:'+preset,name,'palette'));
    return `<header><h2>常用工具</h2>${btn('manage-tools','自定义','grid_view')}</header><div class="snap-dock-tools">
      ${visible.map(tool=>btn(tool.id==='rotate'?'rotate':'open:'+tool.id,tool.name,tool.icon)).join('')}${shortcuts.join('')}</div>`;
  }
  function chooseEditorPanel(panel){
    const dock=root.querySelector('.snap-editor-dock');
    if(!dock)return;
    window.SnapOutput?.close();
    if(editorPanel!==panel){
      editorPanel=panel;
      dock.innerHTML=editorPanelContent();
    }
    for(const button of root.querySelectorAll('[data-editor-tab]'))button.setAttribute('aria-pressed',String(button.dataset.editorTab===editorPanel));
  }
  function applyDockPreset(id){
    const preset=PRESETS.find(item=>item.id===id);
    if(!preset||state.style===id)return;
    pushHistory();
    state.style=id;
    showComparison(false);
    for(const button of root.querySelectorAll('.snap-dock-presets button'))button.setAttribute('aria-pressed',String(button.dataset.action==='dock-preset:'+id));
    const control=root.querySelector('[data-action="dock-preset:'+id+'"]');
    if(control){control.dataset.control='style';control.dispatchEvent(new Event('input',{bubbles:true}));}
    root.querySelector('[data-action="undo"]').disabled=false;
    root.querySelector('[data-action="redo"]').disabled=true;
    persistCurrentPhoto();
  }
  function renderEditor(){
    const right=btn('undo','撤销','undo','icon-only',state.history.length?'':'disabled')+btn('redo','重做','redo','icon-only',state.redo.length?'':'disabled')+btn('photo-options','照片选项','more_vert','icon-only','aria-haspopup="dialog"');
    const tab=(key,label,symbol)=>btn(key,label,symbol,'',`data-editor-tab="${key}" aria-controls="snap-editor-dock" aria-pressed="${editorPanel===key}"`);
    return top(state.photo.name,'album',right)+`<main class="snap-editor-area"><div class="snap-page-viewport" role="region" data-photo-pager tabindex="0" aria-label="照片，左右滑动或使用方向键切换"><div class="snap-page-strip">${photo()}</div>${hint(allPhotos().length>1?'左右滑动切换 · 按住查看原图':'按住照片查看原图')}</div></main><div class="snap-editor-meta"><div class="snap-version-tabs"><button data-action="view-original">原片</button><span>／</span><button data-action="view-edited" class="selected">已编辑</button></div><span class="snap-aspect-ratio" aria-label="照片长宽比">${state.crop==='原始'?'3:2':state.crop}</span></div><section class="snap-editor-dock" id="snap-editor-dock">${editorPanelContent()}</section><nav class="snap-bottom-nav" aria-label="编辑面板">${tab('style','样式','palette')}${tab('tools','工具','tune')}${btn('export','导出','ios_share','','aria-expanded="false"')}</nav>`;
  }
  function renderAlbum(){
    const photos=allPhotos();
    const managing=Boolean(albumView.managing);
    const count=photos.length;
    const status=window.SnapLibrary?.getStatus();
    const statusNote=status?.mode==='memory'&&status.reason
      ? '<p class="snap-library-storage-note" role="status">本地存储暂不可用，新增照片与编辑暂存于本次会话。</p>' : '';
    const profileIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="2.7"/><path d="M5.5 18c2.6-4.3 10.4-4.3 13 0"/></svg>';
    const helpIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9.2a3 3 0 0 1 6 .3c0 2.3-3 2.4-3 5"/><path d="M12 17h.01"/></svg>';
    const header=`<header class="snap-album-top">
      <div class="snap-album-toolbar">
        <div class="snap-album-source">${profileIcon}<span>本机照片</span></div>
        ${btn('toggle-album-management',managing?'完成':'管理',null,'snap-album-manage',`aria-pressed="${managing}" ${count?'':'disabled'}`)}
        <div class="snap-album-help"><button popovertarget="snap-album-instructions" type="button" aria-label="相册帮助">${helpIcon}</button><div id="snap-album-instructions" popover>点照片开始编辑。轻点「管理」可删除照片。</div></div>
      </div>
      <div class="snap-album-title"><h1>我的相册</h1><span>${count} 张照片</span></div>
    </header>`;
    const footer=`<footer class="snap-album-bottom">${btn('import','添加照片','add_photo_alternate','snap-primary')}${btn('camera','拍照','photo_camera','snap-secondary')}</footer>`;
    if(!count)return header+statusNote+'<main class="snap-album-collection snap-album-empty"><h2>相册还没有照片</h2><p>添加照片或拍照后，会显示在这里。</p></main>'+footer;
    if(!photos.some(p=>(p.id||p.src)===albumView.heroId))albumView.heroId=photos[0].id||photos[0].src;
    const heroIndex=photos.findIndex(p=>(p.id||p.src)===albumView.heroId);
    const hero=photos[heroIndex];
    const action=(index)=>managing?'ask-delete-photo':`select-photo:${index}`;
    const deleteMark=managing?'<b class="snap-album-remove" aria-hidden="true">−</b>':'';
    const cards=photos.map((photo,index)=>index===heroIndex?'':`
      <button type="button" class="snap-album-photo" data-action="${action(index)}" data-photo-id="${e(photo.id||photo.src)}" aria-label="${managing?'删除':'编辑'}${e(photo.name)}">
        <img src="${e(photo.src)}" alt=""><span>${e(photo.name)}</span>${deleteMark}
      </button>`).join('');
    return `${header}${statusNote}<main class="snap-album-collection">
      <button type="button" class="snap-album-hero" data-action="${action(heroIndex)}" data-photo-id="${e(hero.id||hero.src)}" aria-label="${managing?'删除':'继续编辑'}${e(hero.name)}">
        <img src="${e(hero.src)}" alt=""><div class="snap-hero-caption"><div><span>最近编辑</span><h2>${e(hero.name)}</h2></div><span class="snap-hero-continue">${managing?'删除照片':`继续编辑${icon('arrow_forward')}`}</span></div>${deleteMark}
      </button>
      ${count>1?`<div class="snap-contact-heading"><h2>照片列表</h2><span>${count-1} 张照片</span></div><div class="snap-album-grid">${cards}</div>`:''}
    </main>${footer}`;
  }
  function renderImport(){return top('添加照片','album')+`<main class="snap-import-screen"><div class="snap-import-symbol">${icon('add_photo_alternate')}</div><h2>把照片带进暗房</h2><p>可一次选择多张照片。<br>每张照片分别保留自己的编辑记录。</p>${btn('import-pick',state.importBusy?'正在添加照片…':'选择照片','photo_library','snap-primary',state.importBusy?'disabled':'')}${btn('camera','打开相机','photo_camera','snap-secondary')}<p class="snap-import-status" role="status">${e(state.importStatus||'支持浏览器可读取的照片格式，单张最大 35 MB。')}</p></main>`;}
  const editTop = title => top(title,'cancel-edit',btn('reset-edit','重置','undo','icon-only'));
  const editBottom = label => `<footer class="snap-edit-footer">${btn('cancel-edit','取消','close')}${label?`<span>${e(label)}</span>`:''}${btn('apply-edit','应用','check','snap-confirm')}</footer>`;
  const slider = (key,value,min,max,label,suffix='') => `<div class="snap-slider-label"><label for="snap-range">${e(label)}</label><output id="snap-range-value">${value>0&&min<0?'+':''}${window.SnapToolsUI?.formatNumber(value)??value}${suffix}</output></div><input id="snap-range" class="snap-range" data-control="${key}" type="range" min="${min}" max="${max}" step="0.1" value="${value}" aria-label="${e(label)}"><div class="snap-range-ends"><span>${min}${suffix}</span><span>${max}${suffix}</span></div>`;
  function renderAuto(){return editTop('自动调整')+`<main class="snap-edit-photo-area">${photo(hint('按住照片查看原图'))}</main><section class="snap-controls"><div class="snap-control-heading">${icon('auto_fix_high')}<div><h2>自然增强</h2><p>保留照片的光线与色彩层次</p></div><button class="snap-toggle ${state.autoApplied?'on':''}" role="switch" aria-checked="${state.autoApplied}" data-action="toggle-auto" aria-label="启用自动调整"><i></i></button></div>${slider('auto',state.auto,-100,100,'调整强度','%')}</section>`+editBottom('自动调整');}
  const PARAMS={brightness:['亮度','wb_sunny'],contrast:['对比度','contrast'],saturation:['饱和度','palette'],warmth:['暖色调','thermostat']};
  function renderManual(){return editTop('基础调整')+`<main class="snap-edit-photo-area">${photo(hint('按住照片查看原图'))}</main><section class="snap-controls">${slider(state.manualParam,state[state.manualParam],-100,100,PARAMS[state.manualParam][0])}<div class="snap-param-tabs">${Object.entries(PARAMS).map(([id,[name,sym]])=>btn('param:'+id,name,sym,state.manualParam===id?'selected':'')).join('')}</div></section>`+editBottom('基础调整');}
  const GROUPS=[{name:'基础调整',tab:'优化',items:[['调整','tune','open:adjust'],['自动调整','auto_fix_high','open:auto'],['局部调整','center_focus_strong','open:local'],['白平衡','thermostat','open:whiteBalance']]},{name:'构图与修复',tab:'修复',items:[['剪裁','crop','open:crop'],['旋转','rotate_right','rotate'],['修复','healing','open:heal']]},{name:'风格与效果',tab:'样式',items:[['色彩风格','palette','style'],['黑白','filter_b_and_w','preset:mono'],['胶片','grain','preset:film'],['暖调','wb_sunny','preset:warm']]}];
  function renderTools(){if(window.SnapToolsUI)return window.SnapToolsUI.renderLibrary({state,top,btn,icon,photo});return top('工具','editor',btn('sort','自定义','grid_view','icon-only'))+`<div class="snap-tools-preview">${photo()}</div><div class="snap-category-tabs">${['全部','优化','修复','样式'].map(tab=>`<button data-action="category:${tab}" class="${state.toolTab===tab?'selected':''}">${tab}</button>`).join('')}</div><main class="snap-tool-groups">${GROUPS.filter(g=>state.toolTab==='全部'||g.tab===state.toolTab).map(g=>`<section><h2>${g.name}</h2><div class="snap-tool-grid">${g.items.map(([name,sym,action])=>btn(action,name,sym)).join('')}</div></section>`).join('')}<button class="snap-sort-link" data-action="sort">${icon('drag_handle')}<span>整理常用工具<span class="snap-small">调整下方工具栏的显示顺序</span></span>${icon('chevron_right')}</button></main><footer class="snap-tools-footer">${btn('editor','关闭工具','keyboard_arrow_down')}</footer>`;}
  function renderStyle(){return editTop('样式')+`<main class="snap-edit-photo-area">${photo(hint('按住照片查看原图'))}</main><section class="snap-style-controls"><div class="snap-style-list">${PRESETS.map(p=>`<button class="snap-preset ${p.id===state.style?'selected':''}" data-action="style:${p.id}"><img src="${e(state.photo.src)}" style="filter:${p.filter}" alt=""><span>${p.name}</span></button>`).join('')}</div>${state.style==='original'?'':'<div class="snap-style-strength">'+slider('styleStrength',state.styleStrength,0,100,'样式强度','%')+'</div>'}</section>`+editBottom('样式');}
  const outputContext=()=>({state,root,top,btn,e,icon,navigate,toast,createBlob});
  function renderResult(){return window.SnapOutput.result(outputContext());}
  function renderLocal(){return editTop('局部调整')+`<main class="snap-edit-photo-area">${photo(`<div class="snap-local-layer">${state.localPoint?`<span class="snap-local-pin" style="left:${state.localPoint.x}%;top:${state.localPoint.y}%">亮</span>`:''}</div><span class="snap-photo-instruction">点照片可移动调整点</span>`)}</main><section class="snap-controls">${slider('local',state.local,-100,100,'局部亮度')}<p class="snap-subtle">移动滑杆，调整标记附近的亮度。</p></section>`+editBottom('局部调整');}
  function renderCrop(){return editTop('剪裁')+`<main class="snap-edit-photo-area">${photo('<div class="snap-crop-grid"><i></i><i></i><i></i><i></i></div>','snap-crop '+(state.crop==='1:1'?'square':state.crop==='4:3'?'four-three':''))}</main><section class="snap-controls"><h2 class="snap-control-title">选择画面比例</h2><div class="snap-ratio-tabs">${['原始','1:1','4:3','16:9'].map(r=>`<button data-action="ratio:${r}" class="${state.crop===r?'selected':''}">${r}</button>`).join('')}</div><p class="snap-subtle">居中保留主体，应用后保存剪裁比例。</p></section>`+editBottom('剪裁');}
  function renderHeal(){return editTop('修复')+`<main class="snap-edit-photo-area">${photo(`<div class="snap-heal-layer">${state.healPoints.map(p=>`<i style="left:${p.x}%;top:${p.y}%"></i>`).join('')}</div><span class="snap-photo-instruction">轻点照片标记需要修复的小区域</span>`)}</main><section class="snap-controls"><div class="snap-control-heading">${icon('healing')}<div><h2>小范围修复</h2><p>已标记 ${state.healPoints.length} 个区域</p></div>${btn('heal-undo','撤销标记','undo','icon-only')}</div><p class="snap-subtle">每次轻点添加一个修复点，可随时撤销。</p></section>`+editBottom('修复');}
  function bindView(){
    const ratioLabel=root.querySelector('.snap-aspect-ratio'),ratioImage=root.querySelector('.snap-main-photo');if(ratioLabel&&ratioImage){const updateRatio=()=>{if(state.crop!=='原始'){ratioLabel.textContent=state.crop;return;}let r=ratioImage.naturalWidth/ratioImage.naturalHeight;if(state.rotation%180)r=1/r;const common=[[1,'1:1'],[3/2,'3:2'],[4/3,'4:3'],[16/9,'16:9'],[2,'2:1'],[2/3,'2:3'],[3/4,'3:4'],[9/16,'9:16'],[.5,'1:2']];ratioLabel.textContent=common.reduce((a,b)=>Math.abs(a[0]-r)<Math.abs(b[0]-r)?a:b)[1];};ratioImage.addEventListener('load',updateRatio,{once:true});if(ratioImage.complete)updateRatio();}
    const range = root.querySelector('#snap-range');
    if (range) {
      const key = range.dataset.control;
      const output = root.querySelector('#snap-range-value');
      const autoSwitch = root.querySelector('.snap-toggle');
      range.addEventListener('input', () => {
        state[key] = range.valueAsNumber;
        if (key === 'auto' && !state.autoApplied) {
          state.autoApplied = true;
          autoSwitch?.classList.add('on');
          autoSwitch?.setAttribute('aria-checked','true');
        }
        if (!window.SnapToolsUI || !window.SnapToolsEngine) {
          const sign = state[key] > 0 && Number(range.min) < 0 ? '+' : '';
          const unit = ['auto','styleStrength'].includes(key) ? '%' : '';
          output.textContent = sign + state[key] + unit;
        }
        if (!window.SnapToolsEngine) syncPhoto();
      });
    }
    if(!window.SnapLibrary)root.querySelectorAll('input[type=file]').forEach(input=>input.addEventListener('change',ev=>{const file=ev.target.files?.[0];if(!file)return;const src=URL.createObjectURL(file);state.customPhoto={src,name:file.name.replace(/\.[^.]+$/,''),date:'刚刚添加'};state.photo=state.customPhoto;resetEdits();navigate('editor');toast('照片已添加');}));
    const zone=root.querySelector('[data-photo-zone]');if(zone&&!window.SnapToolsUI&&state.view!=='editor'){zone.addEventListener('pointerdown',ev=>{if(state.view==='local'||state.view==='heal'){const b=zone.getBoundingClientRect(),p={x:(ev.clientX-b.left)/b.width*100,y:(ev.clientY-b.top)/b.height*100};if(state.view==='local')state.localPoint=p;else state.healPoints.push(p);const previous=editSnapshot;navigate(state.view);editSnapshot=previous;return;}if(ev.pointerType==='mouse'&&ev.button!==0)return;compare=true;syncPhoto();zone.querySelector('.snap-compare-tag').hidden=false;try{zone.setPointerCapture(ev.pointerId)}catch(_){} });const end=()=>{compare=false;syncPhoto();const tag=zone.querySelector('.snap-compare-tag');if(tag)tag.hidden=true;};zone.addEventListener('pointerup',end);zone.addEventListener('pointercancel',end);zone.addEventListener('lostpointercapture',end);}
  }
  function resetEdits(){Object.assign(state,{auto:50,autoApplied:false,brightness:0,contrast:0,saturation:0,warmth:0,style:'original',styleStrength:75,local:0,localPoint:null,crop:'原始',healPoints:[],rotation:0,history:[],redo:[],saved:false,fx:{},fxOrder:[],_fxSource:state.photo.src});}
  let libraryInitPromise=null,photoSelectionEpoch=0,libraryUnsubscribe=null;
  const sessionEdits=new Map();
  const LAST_PHOTO_KEY='snapseed-darkroom-current-photo-v1';
  function rebindSource(value,src){
    if(!value||typeof value!=='object')return value;
    for(const key of Object.keys(value)){if(key==='_fxSource')value[key]=src;else if(value[key]&&typeof value[key]==='object')rebindSource(value[key],src);}
    return value;
  }
  function loadPhotoEdits(photo){
    state.photo=photo;resetEdits();const stored=window.SnapLibrary?.getEdits(photo.id)||sessionEdits.get(photo.src);
    if(stored){const saved=rebindSource(structuredClone(stored),photo.src);applySnapshot(saved);state._fxSource=photo.src;state.history=Array.isArray(saved.history)?saved.history:[];state.redo=Array.isArray(saved.redo)?saved.redo:[];}
    if(photo.id)try{localStorage.setItem(LAST_PHOTO_KEY,photo.id);}catch(_){}
  }
  async function persistCurrentPhoto(){
    const library=window.SnapLibrary,photoId=state.photo?.id;
    if(!state.photo?.src)return {saved:false,persistent:false};
    const journal={...snapshot(),history:structuredClone(state.history.slice(-30)),redo:structuredClone(state.redo.slice(-30)),saved:Boolean(state.saved)};
    if(!library||!photoId){sessionEdits.set(state.photo.src,journal);return {saved:true,persistent:false};}
    try{const persistent=await library.saveEdits(photoId,journal);return {saved:true,persistent:Boolean(persistent),photoId};}
    catch(error){return {saved:false,persistent:false,photoId,error:error.message};}
  }
  async function initLibrary(options={}){
    if(!window.SnapLibrary)return null;
    if(libraryInitPromise)return libraryInitPromise;
    libraryInitPromise=(async()=>{
      const library=window.SnapLibrary;await library.ready;
      let previous;try{previous=localStorage.getItem(LAST_PHOTO_KEY);}catch(_){}
      const requested=options.photoId||previous||library.builtinId(state.photo.src)||'builtin:room';
      const photo=library.get(requested)||library.selectBuiltin(requested)||library.list()[0];
      if(photo)loadPhotoEdits(photo);
      else state.photo=null;
      if(!libraryUnsubscribe)libraryUnsubscribe=library.subscribe(event=>{
        if(event.type==='removed'){
          if(state.photo?.id===event.photoId){
            sessionEdits.delete(state.photo.src);
            if(event.photos.length)loadPhotoEdits(event.photos[0]);
            else{
              state.photo=null;
              try{localStorage.removeItem(LAST_PHOTO_KEY);}catch(_){}
            }
          }
          if(!event.photos.length)albumView.managing=false;
        }
        if(['added','removed','storage'].includes(event.type)&&state.view==='album')navigate('album');
      });
      return photo;
    })();
    return libraryInitPromise;
  }
  async function selectPhotoById(photoId,view='editor',stillCurrent=()=>true){
    const ticket=++photoSelectionEpoch,library=window.SnapLibrary;
    if(library)await library.ready;
    if(ticket!==photoSelectionEpoch||!stillCurrent())return null;
    const photo=library ? library.get(photoId)||library.selectBuiltin(photoId) : allPhotos().find(p=>(p.id||p.src)===photoId);
    if(!photo)return null;
    if((state.photo?.id||state.photo?.src)!==(photo.id||photo.src)){
      await persistCurrentPhoto();
      if(ticket!==photoSelectionEpoch||!stillCurrent()||(library&&!library.get(photo.id)))return null;
      loadPhotoEdits(photo);
    }
    navigate(view);return photo;
  }
  async function openLibraryPicker(options={}){
    const library=window.SnapLibrary;if(!library||state.importBusy)return [];
    state.importBusy=true;state.importStatus='请选择要添加的照片。';navigate('import');
    try{
      const photos=await library.pickFiles({camera:Boolean(options.camera),multiple:options.multiple!==false&&!options.camera});
      state.importBusy=false;
      const skipped=library.getLastImportErrors?.().length||0;
      if(photos.length===1){await selectPhotoById(photos[0].id);toast('照片已添加');}
      else if(photos.length>1){albumView.scrollTop=0;albumView.anchorId=null;albumView.signature='';navigate('album');toast(`已添加 ${photos.length} 张照片${skipped?'，另有 '+skipped+' 张无法读取':''}`);}
      else{state.importStatus='尚未选择照片，可以重新选择或返回相册。';navigate('import');}
      return photos;
    }catch(error){state.importBusy=false;state.importStatus=error.message||'照片无法读取，请换一个文件重试。';navigate('import');return [];}
  }
  window.SnapseedLibraryBridge={init:initLibrary,persistCurrent:persistCurrentPhoto,selectPhotoById,selectBuiltin:(key,view='editor')=>selectPhotoById(window.SnapLibrary?.builtinId(key)||key,view)};
  function openEdit(view){returnView=state.view==='tools'?'tools':'editor';const before=snapshot();const tool=window.SnapToolsUI?.find(view);if(tool&&!tool.legacy){state.activeTool=tool.id;state.fx[tool.id]??=window.SnapToolsEngine.defaultsFor(tool.id);if(!state.fxOrder.includes(tool.id))state.fxOrder.push(tool.id);navigate('tool');}else{if(view==='auto')state.autoApplied=true;if(view==='local'&&!state.localPoint)state.localPoint={x:50,y:50};navigate(tool?.legacy||view);}editSnapshot=before;}
  function dismissOverlay(scrim,onDone){
    if(!scrim||scrim.classList.contains('snap-closing'))return;
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){scrim.remove();onDone?.();return;}
    scrim.classList.add('snap-closing');scrim.style.pointerEvents='none';
    setTimeout(()=>{if(scrim.isConnected)scrim.remove();onDone?.();},200);
  }
  function showPhotoOptions(){
    root.querySelector('.snap-menu-scrim')?.remove();
    const scrim=document.createElement('div');scrim.className='snap-menu-scrim';
    scrim.innerHTML=`<section class="snap-photo-menu" role="dialog" aria-modal="true" aria-labelledby="snap-options-title"><div class="snap-menu-heading"><h2 id="snap-options-title">照片选项</h2></div><button data-action="view-original">${icon('compare')}<span>查看原图<small>对比拍摄时的原始效果</small></span>${icon('chevron_right')}</button><button data-action="sort">${icon('grid_view')}<span>自定义常用工具<small>按照习惯调整工具顺序</small></span>${icon('chevron_right')}</button><button data-action="album">${icon('photo_library')}<span>更换照片<small>从相册中选择其他照片</small></span>${icon('chevron_right')}</button></section>`;
    if(window.SnapLibrary?.get(state.photo.id)){
      const item=document.createElement('button');
      item.className='snap-delete-action';item.dataset.action='ask-delete-photo';item.dataset.photoId=state.photo.id;item.textContent='删除照片';
      scrim.querySelector('section').append(item);
    }
    root.append(scrim);scrim.addEventListener('click',ev=>{if(ev.target===scrim)dismissOverlay(scrim)});scrim.addEventListener('keydown',ev=>{if(ev.key==='Escape')dismissOverlay(scrim)});scrim.querySelector('button[data-action]')?.focus();
  }
  function askToDelete(photoId){
    const library=window.SnapLibrary,photo=library?.get(photoId);
    if(!photo||root.querySelector('[data-delete-confirmation]'))return;
    const trigger=document.activeElement,fromEditor=state.view==='editor';
    root.querySelector('.snap-menu-scrim')?.remove();
    const scrim=document.createElement('div');
    scrim.className='snap-modal-scrim';scrim.dataset.deleteConfirmation='';
    scrim.innerHTML=`<section class="snap-modal" role="alertdialog" aria-modal="true" aria-labelledby="snap-delete-title"><h2 id="snap-delete-title">删除「${e(photo.name)}」？</h2><p>这张照片和它的编辑记录将从我的相册中移除。</p><div>${btn('cancel-delete','取消','','snap-secondary')}${btn('confirm-delete','删除照片','','snap-primary snap-delete-action')}</div></section>`;
    const siblings=[...root.children].filter(node=>!node.inert);
    siblings.forEach(node=>{node.inert=true;});
    root.append(scrim);
    const cancel=scrim.querySelector('[data-action="cancel-delete"]'),confirm=scrim.querySelector('[data-action="confirm-delete"]');
    const close=()=>{
      dismissOverlay(scrim,()=>{
        siblings.forEach(node=>{node.inert=false;});
        (trigger?.isConnected?trigger:root.querySelector('[data-action="photo-options"]'))?.focus({preventScroll:true});
      });
    };
    cancel.focus({preventScroll:true});
    cancel.onclick=close;
    scrim.onclick=event=>{if(event.target===scrim&&!confirm.disabled)close();};
    scrim.onkeydown=event=>{
      if(event.key==='Escape'&&!confirm.disabled){event.preventDefault();close();}
      if(event.key==='Tab'){event.preventDefault();(document.activeElement===cancel?confirm:cancel).focus();}
    };
    confirm.onclick=async()=>{
      confirm.disabled=cancel.disabled=true;
      await library.removePhoto(photoId);
      close();
      if(fromEditor&&state.view==='editor')navigate('album');
      root.querySelector('[data-action="toggle-album-management"]')?.focus({preventScroll:true});
      toast('照片已删除');
    };
  }
  async function createBlob(){return window.SnapToolsEngine.toBlob(structuredClone(state));}
  async function handle(action,context={}){
    if(state.view==='editor'&&['tools','style'].includes(action)){chooseEditorPanel(action);return;}
    if(action.startsWith('dock-preset:')){applyDockPreset(action.slice('dock-preset:'.length));return;}
    if(action.startsWith('open:')){const id=action.split(':')[1];openEdit(id==='adjust'?'manual':id);return;}
    if(action.startsWith('select-photo:')){const photos=allPhotos();const selected=context.photoId?photos.find(p=>(p.id||p.src)===context.photoId):photos[Number(action.split(':')[1])];if(!selected)return;await selectPhotoById(selected.id||selected.src);return;}
    if(action.startsWith('param:')){state.manualParam=action.split(':')[1];const saved=editSnapshot;navigate('manual');editSnapshot=saved;return;}
    if(action.startsWith('category:')){state.toolTab=action.slice(9);navigate('tools');return;}
    if(action.startsWith('style:')){state.style=action.slice(6);const saved=editSnapshot;navigate('style');editSnapshot=saved;return;}
    if(action.startsWith('preset:')){openEdit('style');state.style=action.slice(7);const saved=editSnapshot;navigate('style');editSnapshot=saved;return;}
    if(action.startsWith('ratio:')){state.crop=action.slice(6);const saved=editSnapshot;navigate('crop');editSnapshot=saved;return;}
    switch(action){
      case 'export':{
        if(root.querySelector('#editor-export-sheet'))window.SnapOutput.close(true);
        else navigate('export');
        break;
      }
      case 'manage-tools':managerReturn=state.view==='editor'?'editor':'tools';navigate('manage-tools');break;
      case 'cancel-manage-tools':navigate(managerReturn);break;
      case 'sort':sortReturn=state.view==='tools'?'tools':'editor';navigate('sort');break;
      case 'apply-edit': {
        const toolName = state.view === 'tool' ? window.SnapToolsUI?.find(state.activeTool)?.name : '';
        // Opening white balance creates neutral controls for the preview.
        // An untouched tool must leave the photo and its redo branch intact.
        if (state.view === 'tool' && state.activeTool === 'whiteBalance' &&
            !editSnapshot?.fx?.whiteBalance && state.fx.whiteBalance?.temperature === 0 &&
            state.fx.whiteBalance.tint === 0) {
          delete state.fx.whiteBalance;
          state.fxOrder = state.fxOrder.filter(id => id !== 'whiteBalance');
        }
        const changed = editSnapshot && Object.keys(editSnapshot).some(key =>
          !sameEditValue(editSnapshot[key],state[key]));
        if (changed) {
          state.history.push(editSnapshot);
          state.redo = [];
          state.saved = false;
        }
        navigate('editor');
        toast(changed ? (toolName ? toolName + '已应用' : '调整已应用') : '设置未更改');
        break;
      }
      case 'cancel-edit':if(editSnapshot)applySnapshot(editSnapshot);navigate(returnView);break;
      case 'reset-edit':if(editSnapshot)applySnapshot(editSnapshot);{const saved=editSnapshot;navigate(state.view);editSnapshot=saved;}toast('已还原本次调整');break;
      case 'toggle-auto':state.autoApplied=!state.autoApplied;{const saved=editSnapshot;navigate('auto');editSnapshot=saved;}break;
      case 'undo':if(state.history.length){state.redo.push(snapshot());applySnapshot(state.history.pop());navigate('editor');toast('已撤销上一步');}break;
      case 'redo':if(state.redo.length){state.history.push(snapshot());applySnapshot(state.redo.pop());navigate('editor');toast('已重做');}break;
      case 'warmth':state.manualParam='warmth';openEdit('manual');break;
      case 'rotate':pushHistory();state.rotation=(state.rotation+90)%360;navigate(state.view==='editor'?'editor':'tools');toast('照片已顺时针旋转 90°');break;
      case 'heal-undo':state.healPoints.pop();{const saved=editSnapshot;navigate('heal');editSnapshot=saved;}break;
      case 'view-original':root.querySelector('.snap-menu-scrim')?.remove();showComparison(true);break;
      case 'view-edited':showComparison(false);break;
      case 'photo-options':showPhotoOptions();break;
      case 'toggle-album-management':albumView.managing=!albumView.managing;navigate('album');root.querySelector('[data-action="toggle-album-management"]')?.focus({preventScroll:true});break;
      case 'ask-delete-photo':askToDelete(context.photoId);break;
      case 'dismiss-menu':root.querySelector('.snap-menu-scrim')?.remove();root.querySelector('[data-action="photo-options"]')?.focus();break;
      case 'open-file':case 'import-pick':if(window.SnapLibrary)await openLibraryPicker({multiple:true});else root.querySelector('#snap-file')?.click();break;
      case 'camera':if(window.SnapLibrary)navigate('camera');else root.querySelector('#snap-camera')?.click();break;
      default:if(['editor','album','sort','tools','export','result','import','camera'].includes(action))navigate(action);else if(action==='style')openEdit('style');
    }
  }
  function start(){root=document.getElementById('root');if(!root)throw new Error('Snapseed app requires #root');root.addEventListener('click',ev=>{const b=ev.target.closest('[data-action]');if(b&&!b.disabled){handle(b.dataset.action,{photoId:b.dataset.photoId})}});window.SnapseedApp={navigate,action:handle,getState:()=>structuredClone(state),persistCurrent:()=>window.SnapseedLibraryBridge.persistCurrent(),selectPhotoById:(id,view)=>window.SnapseedLibraryBridge.selectPhotoById(id,view)};navigate('album');window.SnapseedEntry.boot().catch(err=>{console.warn('无法打开指定入口',err);navigate('album');});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
