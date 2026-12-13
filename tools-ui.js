/* Full tool workbench. Canvas preview and download share SnapToolsEngine. */
(function(global){
  'use strict';
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const engine=()=>global.SnapToolsEngine;
  const catalog=()=>engine()?.catalog||[];
  const find=id=>catalog().find(tool=>tool.id===id);
  const optionalStyles=[
    {id:'lookNatural',name:'自然',icon:'palette',preset:'natural'},
    {id:'lookCool',name:'清冷',icon:'filter_b_and_w',preset:'cool'}
  ].map(tool=>({...tool,group:'样式',section:'照片样式'}));
  const libraryCatalog=()=>[...catalog(),...optionalStyles];
  const visibilityKey='snapseed-darkroom-hidden-tools-v1';
  function readHiddenTools(){
    try{
      const value=JSON.parse(localStorage.getItem(visibilityKey));
      if(Array.isArray(value))return [...new Set(value.filter(id=>typeof id==='string'))];
    }catch(_){}
    return optionalStyles.map(tool=>tool.id);
  }
  function saveHiddenTools(state,draft){
    state.hiddenTools=[...draft];
    try{localStorage.setItem(visibilityKey,JSON.stringify(state.hiddenTools));}catch(_){}
  }
  const includedTools=state=>libraryCatalog().filter(tool=>!state.hiddenTools.includes(tool.id));
  function matchesTool(tool,query){
    return !query||[tool.name,tool.id,tool.hint,tool.group].join(' ').toLocaleLowerCase().includes(query);
  }
  const formatNumber=value=>Number(Number(value).toFixed(1)).toString();
  const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
  const rangeSpec=param=>({min:param.control?.min??param.min,max:param.control?.max??param.max,step:param.control?.step??param.step??.1,unit:param.control?.unit??param.unit??''});
  function toControlValue(param,value){const spec=rangeSpec(param);return param.control?Number((spec.min+(clamp(Number(value),param.min,param.max)-param.min)/(param.max-param.min)*(spec.max-spec.min)).toFixed(6)):Number(value);}
  function fromControlValue(param,value){const spec=rangeSpec(param);return param.control?Number((param.min+(clamp(Number(value),spec.min,spec.max)-spec.min)/(spec.max-spec.min)*(param.max-param.min)).toFixed(6)):Number(value);}
  const displayValue=(param,value)=>{if(param.type!=='range')return value;const spec=rangeSpec(param),shown=toControlValue(param,value);return(shown>0&&spec.min<0?'+':'')+formatNumber(shown)+spec.unit;};
  function libraryResults(state,btn){
    const query=(state.toolsQuery||'').trim().toLocaleLowerCase();
    const items=includedTools(state).filter(tool=>(state.toolTab==='全部'||!state.toolTab||tool.group===state.toolTab)&&matchesTool(tool,query));
    if(!items.length){
      const title=query?'没有找到工具':state.toolTab==='全部'?'工具面板为空':'这个分类还没有工具';
      return `<div class="snap-tools-no-results"><strong>${title}</strong><p>${query?'试试其他关键词，或到管理里添加工具。':'添加后，工具会出现在这里。'}</p>${btn('manage-tools','管理工具',null,'snap-manage-empty')}</div>`;
    }
    const sections=[...new Set(items.map(tool=>tool.section||tool.group))];
    return sections.map(section=>{
      const group=items.filter(tool=>(tool.section||tool.group)===section);
      return `<section><h2>${escape(section)}<span>${group.length}</span></h2><div class="snap-tool-grid">${group.map(tool=>btn(tool.preset?'preset:'+tool.preset:tool.id==='rotate'?'rotate':'open:'+tool.id,tool.name,tool.icon||'tune','snap-catalog-tool',`data-tool="${escape(tool.id)}"`)).join('')}</div></section>`;
    }).join('');
  }
  function renderLibrary({state,top,btn,icon,photo}){
    const count=includedTools(state).length;
    return top('工具库','editor',btn('manage-tools','管理','grid_view','snap-manage-entry'))+`<div class="snap-tools-preview snap-full-tools-preview">${photo()}</div><div class="snap-tools-search"><span class="snap-icon" aria-hidden="true">${global.ICONS?.search||''}</span><input type="search" data-tool-search placeholder="搜索已加入的工具" aria-label="搜索 ${count} 项工具" value="${escape(state.toolsQuery||'')}" autocomplete="off"><button data-action="tool-search-clear" aria-label="清除搜索" ${state.toolsQuery?'':'hidden'}>×</button></div><div class="snap-category-tabs">${['全部','优化','修复','样式'].map(tab=>`<button data-action="category:${tab}" class="${(state.toolTab||'全部')===tab?'selected':''}">${tab}</button>`).join('')}</div><main class="snap-tool-groups snap-expanded-library">${libraryResults(state,btn)}<button class="snap-sort-link" data-action="sort">${icon('drag_handle')}<span>整理常用工具<span class="snap-small">调整编辑工作台的工具顺序</span></span>${icon('chevron_right')}</button></main><footer class="snap-tools-footer">${btn('editor','关闭工具','keyboard_arrow_down')}</footer>`;
  }
  function mountManager({root,state,top,btn,icon,onSave,onCancel}){
    const tools=libraryCatalog(),draft=new Set(state.hiddenTools);
    let adding=tools.every(tool=>draft.has(tool.id));
    root.innerHTML=top('管理工具','cancel-manage-tools')+`<div class="snap-tools-search">${icon('search')}<input data-manage-search type="search" placeholder="搜索工具" aria-label="搜索管理列表"><button data-manage-clear aria-label="清除搜索" hidden>×</button></div><div class="snap-manage-tabs" aria-label="工具列表"><button data-manage-tab="included"></button><button data-manage-tab="available"></button></div><main class="snap-manage-list"></main><footer class="snap-manage-footer">${btn('cancel-manage-tools','取消',null,'snap-secondary')}<button class="snap-btn snap-primary" data-manage-save>${icon('check')}<span>保存</span></button></footer><span class="snap-manage-status" role="status"></span>`;
    const search=root.querySelector('[data-manage-search]'),clear=root.querySelector('[data-manage-clear]'),list=root.querySelector('.snap-manage-list'),status=root.querySelector('[role="status"]');
    function render(){
      const query=search.value.trim().toLocaleLowerCase(),available=tools.filter(tool=>draft.has(tool.id)).length;
      const items=tools.filter(tool=>draft.has(tool.id)===adding&&matchesTool(tool,query));
      for(const tab of root.querySelectorAll('[data-manage-tab]')){
        const hiddenList=tab.dataset.manageTab==='available';
        tab.textContent=(hiddenList?'可添加':'已加入')+' '+(hiddenList?available:tools.length-available);
        tab.setAttribute('aria-pressed',String(hiddenList===adding));
      }
      clear.hidden=!search.value;
      if(!items.length){
        const message=query?'没有匹配的工具':adding?'所有工具都已加入':'还没有加入工具';
        list.innerHTML=`<div class="snap-tools-no-results"><strong>${message}</strong>${!query&&!adding?'<p>切换到「可添加」，挑选你需要的工具。</p>':''}</div>`;
        return;
      }
      list.innerHTML=items.map(tool=>`<button class="snap-manage-row" data-manage-id="${escape(tool.id)}" aria-label="${adding?'添加':'移除'}${escape(tool.name)}">${icon(tool.icon||'tune')}<span>${escape(tool.name)}</span><small>${escape(tool.group)}</small><b aria-hidden="true" class="${adding?'is-add':''}">${adding?'＋':'−'}</b></button>`).join('');
    }
    const changeTab=event=>{
      const tab=event.target.closest('[data-manage-tab]'),row=event.target.closest('[data-manage-id]');
      if(tab){adding=tab.dataset.manageTab==='available';list.scrollTop=0;render();return;}
      if(row){
        const id=row.dataset.manageId,next=row.nextElementSibling?.dataset.manageId||row.previousElementSibling?.dataset.manageId;
        if(adding)draft.delete(id);else draft.add(id);
        status.textContent=(adding?'已添加':'已移除')+tools.find(tool=>tool.id===id).name;
        render();
        if(event.detail===0)(list.querySelector(`[data-manage-id="${next}"]`)||root.querySelector('[data-manage-tab][aria-pressed=true]')).focus({preventScroll:true});
      }else if(event.target.closest('[data-manage-clear]')){search.value='';render();search.focus();}
      else if(event.target.closest('[data-manage-save]')){saveHiddenTools(state,draft);onSave();}
    };
    const key=event=>{if(event.key==='Escape'){event.preventDefault();onCancel();}};
    search.addEventListener('input',render);root.addEventListener('click',changeTab);root.addEventListener('keydown',key);render();
    return ()=>{search.removeEventListener('input',render);root.removeEventListener('click',changeTab);root.removeEventListener('keydown',key);};
  }
  function parameter(tool,param,values){
    const value=values[param.key]??param.value??'',id='snap-fx-'+tool.id+'-'+param.key;
    if(param.type==='select')return `<label class="snap-fx-select" for="${id}"><span>${escape(param.label)}</span><select id="${id}" data-fx-param="${escape(param.key)}">${(param.options||[]).map(option=>`<option value="${escape(option.value)}" ${String(value)===String(option.value)?'selected':''}>${escape(option.label)}</option>`).join('')}</select></label>`;
    if(param.type==='text')return `<label class="snap-fx-text" for="${id}"><span>${escape(param.label)}</span><input id="${id}" data-fx-param="${escape(param.key)}" type="text" value="${escape(value)}" maxlength="90" placeholder="输入想放在照片上的文字"></label>`;
    if(param.type==='color')return `<label class="snap-fx-color" for="${id}"><span>${escape(param.label)}</span><input id="${id}" data-fx-param="${escape(param.key)}" type="color" value="${escape(value||'#f4f1e8')}"></label>`;
    if(param.type!=='range')return '';
    const spec=rangeSpec(param),shown=toControlValue(param,value);
    return `<div class="snap-fx-slider"><div><label for="${id}">${escape(param.label)}</label><output for="${id}" data-fx-output="${escape(param.key)}">${escape(displayValue(param,value))}</output></div><input id="${id}" class="snap-range" data-fx-param="${escape(param.key)}" data-domain-min="${param.min}" data-domain-max="${param.max}" data-domain-value="${escape(value)}" type="range" min="${spec.min}" max="${spec.max}" step="${spec.step}" value="${escape(shown)}" aria-label="${escape(param.label)}"><div class="snap-range-ends"><span>${spec.min}${escape(spec.unit)}</span><span>${spec.max}${escape(spec.unit)}</span></div></div>`;
  }
  function renderTool({state,top,btn,photo,icon}){
    engine()?.ensureState(state);const tool=find(state.activeTool)||find('details')||catalog()[0];
    if(!tool)return top('工具','cancel-edit')+'<p class="snap-empty">工具尚未加载，请返回重试。</p>';
    state.activeTool=tool.id;
    if(!state.fx[tool.id])state.fx[tool.id]=engine().defaultsFor(tool.id);
    if(!state.fxOrder.includes(tool.id))state.fxOrder.push(tool.id);
    const values=state.fx[tool.id];
    const brush=tool.id==='brush';
    return top(tool.name,'cancel-edit',btn('reset-edit','重置','undo','icon-only'))+`<main class="snap-edit-photo-area snap-expanded-photo-area">${photo(`<span class="snap-photo-instruction">${brush?'在照片上涂抹 · 按下方按钮对比':'按住照片查看原图'}</span>`)}</main><section class="snap-expanded-controls"><div class="snap-fx-tool-description"><div><h2>${escape(tool.name)}</h2><p>${escape(tool.hint||'拖动参数实时查看效果，应用后可撤销。')}</p></div><button type="button" class="snap-fx-compare" data-fx-compare aria-label="按住查看原图">${icon('compare')}<span>按住对比</span></button></div>${tool.id==='doubleExposure'?`<div class="snap-fx-image-input"><button type="button" class="snap-btn snap-secondary" data-fx-load-image>${icon('add_photo_alternate')}<span>${values.imageSrc?'更换叠加照片':'选择叠加照片'}</span></button><p data-fx-file-status>${values.imageSrc?'已载入第二张照片，可调混合与透明度。':'选择第二张照片后，即可调整叠加强度和混合方式。'}</p></div>`:''}<p class="snap-fx-prerequisite" data-fx-prerequisite hidden></p>${(tool.params||[]).map(param=>parameter(tool,param,values)).join('')}${brush?`<button type="button" class="snap-btn snap-text-btn snap-fx-clear-strokes" data-fx-clear-strokes>清除本工具笔迹</button>`:''}<p class="snap-fx-render-status" role="status" data-fx-status></p></section><footer class="snap-edit-footer">${btn('cancel-edit','取消','close')}<span>${escape(tool.name)}</span>${btn('apply-edit','应用','check','snap-confirm')}</footer>`;
  }
  function pointInPicture(zone,canvas,event){
    const original=zone.querySelector('.snap-main-photo'),ready=zone.classList.contains('snap-composite-ready');
    const rect=zone.getBoundingClientRect(),ratio=ready?(canvas?.width||1)/(canvas?.height||1):(original?.naturalWidth||3)/(original?.naturalHeight||2);
    let width=rect.width,height=width/ratio;if(height>rect.height){height=rect.height;width=height*ratio;}
    const left=rect.left+(rect.width-width)/2,top=rect.top+(rect.height-height)/2;
    if(event.clientX<left||event.clientX>left+width||event.clientY<top||event.clientY>top+height)return null;
    return {x:(event.clientX-left)/width*100,y:(event.clientY-top)/height*100};
  }
  function bind(root,state,{btn,onCompare}={}){
    const api=engine();if(!api)return()=>{};api.ensureState(state);
    let disposed=false,sequence=0,frame=0,drawPointer=null,lastPoint=null,sliderDrag=null;
    const removers=[];const on=(node,type,fn,options)=>{node?.addEventListener(type,fn,options);removers.push(()=>node?.removeEventListener(type,fn,options));};
    const zones=[...root.querySelectorAll('[data-photo-zone]')];
    const canvases=[...root.querySelectorAll('[data-composite-preview]')];
    if(state.view==='local'||state.view==='heal'){
      const controls=root.querySelector('.snap-controls');
      if(controls){const bar=document.createElement('div');bar.className='snap-local-compare-toolbar';bar.innerHTML=`<span>${state.view==='local'?'调整标记处的亮度':'手动标记小范围，以周围像素修补'}</span><button type="button" class="snap-fx-compare" data-fx-compare aria-label="按住查看原图"><span class="snap-icon" aria-hidden="true">${global.ICONS?.compare||''}</span><span>按住对比</span></button>`;controls.prepend(bar);}
    }
    const complex=Boolean(state.fxOrder?.length||state.crop!=='原始'||state.localPoint||state.healPoints?.length);
    zones.forEach(zone=>zone.dataset.complexPhoto=complex?'true':'false');
    function setCompare(active) {
      if (onCompare) onCompare(active);
      else zones.forEach(zone => zone.classList.toggle('snap-comparing',active));
      root.querySelector('[data-fx-compare]')?.classList.toggle('selected',active);
    }
    const lifecycle = new AbortController();
    const rendering = {live:false, settled:false}, started = {live:-1, settled:-1};
    let visibleRevision = -1, refinedRevision = -1, wantsLive = false;
    let keyboardTimer = 0, refineTimer = 0, refining = null;
    const previewWidth = root.clientWidth || 360;
    const displaySize = Math.round(Math.min(360,Math.max(240,previewWidth)));
    const finalSize = Math.round(Math.min(1100,Math.max(540,previewWidth * (window.devicePixelRatio || 1))));
    const activeTool = state.view==='tool' ? state.activeTool : null;
    const activeIndex = Math.max(0,state.fxOrder.indexOf(activeTool));
    const stages = state.fxOrder.slice(activeIndex);
    const heavy = stages.some(id=>['motionBlur','lensBlur','hdr','perspective','headPose','glamourGlow','drama'].includes(id));
    const liveTiers = [144,176,216,272,displaySize].filter(size=>size<=displaySize);
    let liveTier = liveTiers.length-1, slowFrames = 0;
    function cpuLiveSize(){
      if(stages.length>=4) return 176;
      if(stages.length>=2 || heavy) return 216;
      return displaySize;
    }
    const thumb = root.querySelector('.snap-export-thumb>img:not([data-export-thumb])');
    const ratioLabel = root.querySelector('.snap-aspect-ratio');
    const status = root.querySelector('[data-fx-status]');
    function isInteracting(){return Boolean(sliderDrag || drawPointer!==null || keyboardTimer);}
    function cancelRefinement(){
      clearTimeout(refineTimer);refineTimer=0;
      if(refining){
        refining.abort();
        started.settled=-1;
      }
    }
    function beginPreviewGesture(){
      clearTimeout(keyboardTimer);keyboardTimer=0;
      wantsLive=true;
      cancelRefinement();
    }
    function armRefinement(){
      if(disposed || isInteracting() || refineTimer || !wantsLive || visibleRevision!==sequence || refinedRevision===sequence)return;
      // A second gesture often starts right after release. Let its input go first.
      refineTimer=setTimeout(()=>{
        refineTimer=0;
        if(disposed || isInteracting() || visibleRevision!==sequence)return;
        wantsLive=false;
        refresh();
      },240);
    }
    function releasePreview(){
      if(disposed)return;
      if(visibleRevision!==sequence){wantsLive=true;refresh();}
      else armRefinement();
    }
    async function refresh(){
      if(disposed)return;
      const interactive=wantsLive,mode=interactive?'live':'settled',ticket=sequence;
      if(rendering[mode] || started[mode]===ticket || (interactive && visibleRevision===ticket))return;
      started[mode]=ticket;rendering[mode]=true;
      const controller=interactive?lifecycle:(refining=new AbortController());
      const requested=interactive?liveTiers[liveTier]:finalSize;
      const fallbackSize=interactive?Math.min(requested,cpuLiveSize()):Math.min(finalSize,stages.length||state.healPoints?.length?displaySize:540);
      const size=window.SnapPreview.mainThreadOnly?fallbackSize:requested;
      let canvas;const start=performance.now();
      try {
        const snapshot=api.previewState(state);
        canvas=await window.SnapPreview.render(snapshot,{maxSize:size,fallbackSize,activeTool},interactive,controller.signal);
        if(!canvas || disposed || controller.signal.aborted || !root.isConnected || ticket<visibleRevision)return;
        if(ticket!==sequence && (!interactive || !isInteracting()))return;
        if(interactive && ticket===refinedRevision)return;
        visibleRevision=ticket;
        if(!interactive)refinedRevision=ticket;
        for(const target of canvases){
          if(!target.isConnected)continue;
          if(target.width!==canvas.width)target.width=canvas.width;
          if(target.height!==canvas.height)target.height=canvas.height;
          const ctx=target.getContext('2d');
          ctx.globalCompositeOperation='copy';ctx.drawImage(canvas,0,0);
          target.dataset.previewMode=interactive?'interactive':'final';
          target.dataset.previewSize=String(window.SnapPreview.mainThreadOnly?fallbackSize:size);
          target.dataset.renderRevision=String(ticket);
          const zone=target.closest('[data-photo-zone]');
          if(zone){zone.classList.add('snap-composite-ready');updateMarkers(zone,target);}
        }
        if(thumb){
          const output=canvases[0] || document.createElement('canvas');
          if(!canvases.length){
            output.width=canvas.width;output.height=canvas.height;
            output.getContext('2d').drawImage(canvas,0,0);
          }
          thumb.src=output.toDataURL('image/jpeg',.9);thumb.style.filter='none';thumb.style.transform='none';
        }
        if(ratioLabel){
          const value=canvas.width/canvas.height;
          const common=[[1,'1:1'],[3/2,'3:2'],[2/3,'2:3'],[4/3,'4:3'],[3/4,'3:4'],[16/9,'16:9'],[9/16,'9:16'],[2,'2:1'],[.5,'1:2']].find(([r])=>Math.abs(r-value)<.01);
          ratioLabel.textContent=common?common[1]:value.toFixed(2)+':1';
        }
        if(status && status.textContent)status.textContent='';
        if(interactive && isInteracting() && liveTier>0){
          slowFrames=performance.now()-start>26?slowFrames+1:0;
          if(slowFrames>=2){
            const actual=window.SnapPreview.mainThreadOnly?fallbackSize:size;
            const smaller=liveTiers.findLastIndex(edge=>edge<actual);
            if(smaller>=0)liveTier=smaller;
            slowFrames=0;
          }
        }
      }catch(error){
        if(disposed||controller.signal.aborted||ticket!==sequence)return;
        if(status)status.textContent='预览暂时无法生成，请重试或还原。';
        console.warn('Photo processing preview failed:',error);
      }finally{
        canvas?.close?.();
        if(refining===controller)refining=null;
        rendering[mode]=false;
        if(!disposed){
          const next=wantsLive?'live':'settled';
          if(!rendering[next] && started[next]!==sequence && (wantsLive?visibleRevision:refinedRevision)!==sequence)queueRender();
          else armRefinement();
        }
      }
    }
    function queueRender(){if(disposed||frame)return;frame=requestAnimationFrame(()=>{frame=0;refresh();});}
    function schedule(){if(disposed)return;++sequence;queueRender();}
    function scheduleInput(){
      beginPreviewGesture();
      if(!sliderDrag && drawPointer===null) {
        keyboardTimer=setTimeout(()=>{keyboardTimer=0;releasePreview();},100);
      }
      schedule();
    }
    function updateMarkers(zone,canvas){
      if(!zone.querySelector('.snap-crop-grid,.snap-local-layer,.snap-heal-layer'))return;
      const logicalWidth=zone.clientWidth,logicalHeight=zone.clientHeight,ratio=canvas.width/canvas.height;
      let width=logicalWidth,height=width/ratio;if(height>logicalHeight){height=logicalHeight;width=height*ratio;}
      const grid=zone.querySelector('.snap-crop-grid');if(grid)Object.assign(grid.style,{inset:'auto',left:(logicalWidth-width)/2+'px',top:(logicalHeight-height)/2+'px',width:width+'px',height:height+'px',right:'auto',bottom:'auto'});
      const geometry=state.crop!=='原始'||state.rotation%360!==0||state.fxOrder?.some(id=>['expand','frame','perspective','headPose'].includes(id));
      zone.querySelectorAll('.snap-local-layer,.snap-heal-layer').forEach(layer=>layer.style.visibility=geometry?'hidden':'visible');
      if(geometry)return;
      const locate=(node,point)=>{node.style.left=((logicalWidth-width)/2+point.x/100*width)+'px';node.style.top=((logicalHeight-height)/2+point.y/100*height)+'px';};
      const local=zone.querySelector('.snap-local-layer');if(local&&state.localPoint){let pin=local.querySelector('.snap-local-pin');if(!pin){pin=document.createElement('span');pin.className='snap-local-pin';pin.textContent='亮';local.append(pin);}locate(pin,state.localPoint);}
      const heal=zone.querySelector('.snap-heal-layer');if(heal){heal.replaceChildren();state.healPoints.forEach(point=>{const mark=document.createElement('i');locate(mark,point);heal.append(mark);});}
    }
    const tool = state.view === 'tool' ? find(state.activeTool) : null;
    const fxInputs = [...root.querySelectorAll('[data-fx-param]')];
    const prerequisite = root.querySelector('[data-fx-prerequisite]');
    function updatePrerequisites() {
      if (!prerequisite || !tool) return;
      const values = state.fx[tool.id];
      const needsStroke = tool.id === 'brush' && !values.points?.length;
      const needsPhoto = tool.id === 'doubleExposure' && !values.imageSrc;
      const needsOffset = tool.id === 'headPose' && !values.horizontal && !values.vertical;
      const expand = tool.id === 'expand';
      const noBorder = expand && Number(values.amount) === 0;
      const message = needsStroke ? '先在照片上涂一笔，即可调整这片区域的曝光和画笔大小。'
        : noBorder ? '增加扩展边缘的宽度后，可以选择填充方式。'
        : needsOffset ? '先调整左右或上下形变，即可调整范围和中心。' : '';
      if (prerequisite.textContent !== message) {
        prerequisite.textContent = message;
        prerequisite.hidden = !message;
      }
      fxInputs.forEach(input => {
        const key = input.dataset.fxParam;
        const inactiveFill = expand && ((key === 'color' && values.mode !== 'solid') || (noBorder && key !== 'amount'));
        const disabled = needsPhoto || needsStroke || inactiveFill || (needsOffset && ['radius','x','y'].includes(key));
        if (input.disabled !== disabled) input.disabled = disabled;
      });
      const clear = root.querySelector('[data-fx-clear-strokes]');
      if (clear) clear.disabled = needsStroke;
    }
    updatePrerequisites();
    function paintRange(input, output, unit, min, max) {
      const value = input.valueAsNumber;
      const label = (value>0 && min<0 ? '+' : '') + formatNumber(value) + unit;
      input.style.setProperty('--snap-range-progress', clamp((value-min)/(max-min)*100,0,100)+'%');
      input.setAttribute('aria-valuetext',label);
      if (output && output.data !== label) output.data = label;
    }
    function measureTrack(input) {
      const rect = input.getBoundingClientRect(), style = getComputedStyle(input);
      const scale = rect.width / (input.offsetWidth || rect.width || 1);
      const halfThumb = (parseFloat(style.getPropertyValue('--snap-range-thumb-size')) || 18) * scale / 2;
      const left = rect.left + halfThumb + ((parseFloat(style.borderLeftWidth)||0) + (parseFloat(style.paddingLeft)||0)) * scale;
      const right = rect.right - halfThumb - ((parseFloat(style.borderRightWidth)||0) + (parseFloat(style.paddingRight)||0)) * scale;
      return {left,width:Math.max(1,right-left),rtl:style.direction==='rtl'};
    }
    function setRangePosition(drag, x) {
      const {input,track,min,max,step} = drag;
      let fraction = clamp((x-track.left)/track.width,0,1);
      if (track.rtl) fraction = 1 - fraction;
      const value = fraction === 0 ? min : fraction === 1 ? max
        : clamp(Number((min + Math.round(fraction*(max-min)/step)*step).toFixed(6)),min,max);
      if (value === input.valueAsNumber) return;
      input.value = String(value);
      drag.changed = true;
      input.dispatchEvent(new Event('input',{bubbles:true,composed:true}));
    }
    function moveRange(event) {
      const drag = sliderDrag;
      if (!drag || event.pointerId !== drag.pointerId) return;
      // Several device samples can arrive before a single visible frame.
      if (drag.frame) {
        drag.pendingX = event.clientX;
        return;
      }
      function paintLatest() {
        drag.frame = 0;
        if (sliderDrag !== drag || drag.pendingX === null) return;
        const x = drag.pendingX;
        drag.pendingX = null;
        setRangePosition(drag,x);
        drag.frame = requestAnimationFrame(paintLatest);
      }
      drag.frame = requestAnimationFrame(paintLatest);
      setRangePosition(drag,event.clientX);
    }
    function finishRange(event,cancelled=false) {
      const drag = sliderDrag;
      if (!drag || (event?.pointerId !== undefined && event.pointerId !== drag.pointerId)) return;
      if (drag.frame) cancelAnimationFrame(drag.frame);
      const finalX = cancelled ? drag.pendingX : event?.clientX;
      if (!disposed && finalX != null) setRangePosition(drag,finalX);
      sliderDrag = null;
      drag.input.classList.remove('snap-range-active');
      try { if (drag.input.hasPointerCapture(drag.pointerId)) drag.input.releasePointerCapture(drag.pointerId); } catch (_) {}
      if (!disposed && drag.changed && drag.input.isConnected) {
        drag.input.dispatchEvent(new Event('change',{bubbles:true}));
      }
      if (!disposed) releasePreview();
    }
    root.querySelectorAll('input[type="range"]').forEach(input => {
      if (!input.hasAttribute('step')) input.step = '.1';
      const param = tool?.params.find(p=>p.key===input.dataset.fxParam);
      const unit = param ? rangeSpec(param).unit : ['auto','styleStrength'].includes(input.dataset.control) ? '%' : '';
      const output = param ? root.querySelector(`[data-fx-output="${param.key}"]`) : root.querySelector('#snap-range-value');
      // The focused slider already exposes its current value to assistive technology.
      output?.setAttribute('aria-live','off');
      const text = output?.firstChild, min = Number(input.min), max = Number(input.max);
      input.dataset.continuousRange = '';
      const paint = () => paintRange(input,text,unit,min,max);
      paint();
      on(input,'input',paint);
      on(input,'pointerdown',event=>{
        if (disposed || input.disabled || event.isPrimary===false || (event.pointerType==='mouse'&&event.button!==0)) return;
        event.preventDefault();
        if (sliderDrag) finishRange(null,true);
        sliderDrag = {input,pointerId:event.pointerId,track:measureTrack(input),min,max,step:Number(input.step)||.1,changed:false,frame:0,pendingX:null};
        beginPreviewGesture();
        try { input.focus({preventScroll:true}); input.setPointerCapture(event.pointerId); } catch (_) {}
        input.classList.add('snap-range-active');
        moveRange(event);
      },{passive:false});
      on(input,'lostpointercapture',event=>finishRange(event,true));
    });
    const remeasure = () => { if (sliderDrag) sliderDrag.track = measureTrack(sliderDrag.input); };
    on(global,'resize',remeasure);
    on(global,'scroll',remeasure,{capture:true,passive:true});
    on(global,'pointermove',moveRange,{capture:true,passive:true});
    on(global,'pointerup',event=>finishRange(event),true);
    on(global,'pointercancel',event=>finishRange(event,true),true);
    on(global,'blur',()=>finishRange(null,true));
    const search=root.querySelector('[data-tool-search]');
    function updateLibrary(){const container=root.querySelector('.snap-expanded-library');if(!container||!btn)return;const sort=container.querySelector('.snap-sort-link');container.innerHTML=libraryResults(state,btn);if(sort)container.append(sort);const clear=root.querySelector('[data-action="tool-search-clear"]');if(clear)clear.hidden=!state.toolsQuery;}
    on(search,'input',()=>{state.toolsQuery=search.value;updateLibrary();});
    on(root.querySelector('[data-action="tool-search-clear"]'),'click',event=>{event.preventDefault();state.toolsQuery='';search.value='';updateLibrary();search.focus();});
    on(root,'input',event=>{
      const input=event.target.closest('[data-fx-param]');if(!input||input.disabled)return;
      const param=tool?.params?.find(p=>p.key===input.dataset.fxParam);if(!param)return;
      const value = param.type==='range' ? fromControlValue(param,input.value) : input.value;
      if (state.fx[tool.id][param.key] === value) return;
      state.fx[tool.id][param.key] = value;
      if(param.type==='range') input.dataset.domainValue=String(value);
      if ((tool.id==='headPose' && ['horizontal','vertical'].includes(param.key)) ||
          (tool.id==='expand' && ['mode','amount'].includes(param.key))) updatePrerequisites();
      state.saved=false;
      scheduleInput();
    });
    // Some browser select controls only emit change, while ranges/text use input.
    on(root,'change',event=>{if(event.target.matches('select[data-fx-param]'))event.target.dispatchEvent(new Event('input',{bubbles:true}));});
    root.querySelectorAll('[data-fx-compare]').forEach(button=>{
      on(button,'pointerdown',event=>{event.preventDefault();setCompare(true);try{button.setPointerCapture(event.pointerId)}catch(_){}});
      ['pointerup','pointercancel','lostpointercapture','blur'].forEach(type=>on(button,type,()=>setCompare(false)));
      on(button,'keydown',event=>{if(event.code==='Space'||event.key==='Enter'){event.preventDefault();setCompare(true);}});
      on(button,'keyup',()=>setCompare(false));
    });
    on(global,'blur',()=>{if(zones.some(zone=>zone.classList.contains('snap-comparing')))setCompare(false);});
    zones.forEach(zone=>{
      if(zone.closest('[data-photo-pager]'))return; // The editor distinguishes a horizontal drag from a hold.
      const canvas=zone.querySelector('[data-composite-preview]');
      const special=()=>state.view==='local'||state.view==='heal'||(state.view==='tool'&&state.activeTool==='brush');
      async function paint(event){let point=pointInPicture(zone,canvas,event);if(!point)return;const view=state.view,toolId=state.activeTool;
        if(api.mapPointToSource){try{point=await api.mapPointToSource(state,point,{maxSize:Number(canvas?.dataset.previewSize)||finalSize,...(view==='tool'?{stageId:'brush'}:{})});}catch(error){console.warn('Could not map the selected photo region:',error);return;}}
        if(!point||disposed||state.view!==view||(view==='tool'&&state.activeTool!==toolId))return;
        if(state.view==='local'){state.localPoint=point;let pin=zone.querySelector('.snap-local-pin');if(!pin){pin=document.createElement('span');pin.className='snap-local-pin';pin.textContent='亮';zone.querySelector('.snap-local-layer')?.append(pin);}pin.style.left=point.x+'%';pin.style.top=point.y+'%';}
        else if(state.view==='heal'){state.healPoints.push(point);const label=root.querySelector('.snap-control-heading p');if(label)label.textContent='已手动标记 '+state.healPoints.length+' 个区域';}
        else{const values=state.fx.brush;if(lastPoint&&Math.hypot(point.x-lastPoint.x,point.y-lastPoint.y)<1.2)return;values.points=values.points||[];values.points.push(point);if(values.points.length===1)updatePrerequisites();lastPoint=point;}
        state.saved=false;zone.dataset.complexPhoto='true';scheduleInput();
      }
      on(zone,'pointerdown',event=>{if(!special())return;if(event.pointerType==='mouse'&&event.button!==0)return;event.preventDefault();event.stopImmediatePropagation();drawPointer=event.pointerId;beginPreviewGesture();lastPoint=null;try{zone.setPointerCapture(event.pointerId)}catch(_){}paint(event);},true);
      on(zone,'pointermove',event=>{if(drawPointer===event.pointerId&&state.view==='tool'&&state.activeTool==='brush'){event.preventDefault();paint(event);}},true);
      ['pointerup','pointercancel','lostpointercapture'].forEach(type=>on(zone,type,event=>{if(drawPointer===event.pointerId){drawPointer=null;lastPoint=null;releasePreview();}if(!special())setCompare(false);},true));
      on(zone,'pointerdown',event=>{
        if(special() || event.isPrimary===false || (event.pointerType==='mouse'&&event.button!==0)) return;
        try { zone.setPointerCapture(event.pointerId); } catch (_) {}
        setCompare(true);
      });
    });
    on(root.querySelector('[data-fx-clear-strokes]'),'click',()=>{state.fx.brush.points=[];state.saved=false;updatePrerequisites();schedule();});
    let overlaySelection = 0;
    const loadOverlay = root.querySelector('[data-fx-load-image]');
    on(loadOverlay,'click',()=>{
      const input=document.createElement('input');
      input.type='file'; input.accept='image/*'; input.hidden=true;
      document.body.append(input);
      input.addEventListener('change',()=>{
        const file=input.files?.[0]; input.remove();
        if (!file || disposed) return;
        const request=++overlaySelection;
        const reader=new FileReader(), status=root.querySelector('[data-fx-file-status]');
        const current=()=>!disposed && request===overlaySelection;
        function failed() {
          if (current()) status.textContent=state.fx.doubleExposure.imageSrc
            ? '这张照片无法读取，继续使用上一张叠加照片。' : '这张照片无法读取，请选择可打开的图片。';
        }
        status.textContent='正在读取叠加照片…';
        reader.onload=async()=>{
          if(!current())return;
          const src=String(reader.result);
          try { await api.loadImage(src); } catch (_) { failed(); return; }
          if(!current())return;
          state.fx.doubleExposure.imageSrc=src;
          state.saved=false;
          updatePrerequisites();
          status.textContent='已载入 '+file.name+'，可调混合与透明度。';
          const label=loadOverlay.querySelector('span:not(.snap-icon)');
          if(label)label.textContent='更换叠加照片';
          schedule();
        };
        reader.onerror=reader.onabort=failed;
        reader.readAsDataURL(file);
      },{once:true});
      input.addEventListener('cancel',()=>input.remove(),{once:true});
      input.click();
    });
    // Existing auto/manual range listeners update state before this delegated event.
    on(root,'input',event=>{if(event.target.matches('[data-control]')){state.saved=false;scheduleInput();}});
    if(canvases.length||root.querySelector('.snap-export-thumb>img:not([data-export-thumb])'))schedule();
    return()=>{disposed=true;++sequence;lifecycle.abort();cancelRefinement();clearTimeout(keyboardTimer);finishRange(null,true);if(frame)cancelAnimationFrame(frame);removers.forEach(remove=>remove());};
  }
  global.SnapToolsUI={renderLibrary,renderTool,bind,find,catalog,formatNumber,rangeSpec,toControlValue,fromControlValue,readHiddenTools,mountManager};
})(window);
