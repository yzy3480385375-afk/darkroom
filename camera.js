/* Portable darkroom camera. The finder and shutter use the same framing and treatment. */
(function (global) {
  'use strict';
  const controls = {
    iso: {label: 'ISO', name: '感光度', stops: ['Auto', '50', '100', '200', '400', '800', '1600', '3200']},
    ss: {label: 'SS', name: '快门速度', stops: ['Auto', '1/15', '1/30', '1/60', '1/125', '1/250', '1/500', '1/1000']},
    focus: {label: 'Focus', name: '对焦', max: 100}
  };
  const focalLengths=[24,28,35,48];
  const focalScale=length=>length/focalLengths[0];
  const guideKey=name=>'darkroom-camera-guide-'+name;
  function guideEnabled(name) {
    try{return localStorage.getItem(guideKey(name))!=='off';}catch{return true;}
  }
  function mountLevel(marker, signal, notify) {
    const sensor=global.DeviceOrientationEvent;
    let enabled=false,listening=false,up=null,frame=0;
    let permission=typeof sensor?.requestPermission==='function'?'prompt':'automatic';
    function paint(){
      frame=0;
      const screenAngle=global.screen.orientation?.angle??global.orientation??0;
      let angle=up?Math.atan2(up.x,up.y)*180/Math.PI-screenAngle:0;
      angle=((angle+90)%180+180)%180-90;
      const mode=!up?'reference':Math.abs(angle)<=1?'aligned':'tracking';
      marker.style.setProperty('--level-angle',(mode==='tracking'?angle.toFixed(2):0)+'deg');
      if(marker.dataset.mode!==mode){
        marker.dataset.mode=mode;
        marker.setAttribute('aria-label',{reference:'水平仪，静态参考线',aligned:'水平仪，已对齐',tracking:'水平仪，正在感应倾斜'}[mode]);
        notify();
      }
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(paint);}
    function sample(e){
      up=null;
      if(Number.isFinite(e.beta)&&Number.isFinite(e.gamma)){
        const pitch=e.beta*Math.PI/180,roll=e.gamma*Math.PI/180;
        // Earth's up vector in the device plane, from the intrinsic Z-X-Y rotation.
        const x=-Math.cos(pitch)*Math.sin(roll),y=Math.sin(pitch);
        if(Math.hypot(x,y)>.08)up={x,y};
      }
      schedule();
    }
    function sync(){
      const allow=enabled&&!document.hidden&&!signal.aborted&&permission!=='denied';
      if(allow===listening)return;
      listening=allow;
      if(listening)global.addEventListener('deviceorientation',sample);
      else{global.removeEventListener('deviceorientation',sample);cancelAnimationFrame(frame);up=null;paint();}
    }
    global.screen.orientation?.addEventListener('change',schedule,{signal});
    global.addEventListener('orientationchange',schedule,{signal});
    document.addEventListener('visibilitychange',sync,{signal});
    signal.addEventListener('abort',()=>{sync();cancelAnimationFrame(frame);},{once:true});
    return {
      setEnabled(value){enabled=value;marker.hidden=!value;sync();},
      get permission(){return permission;},
      async request(){
        if(permission!=='prompt')return;
        permission='pending';notify();
        try{permission=await sensor.requestPermission()==='granted'?'granted':'denied';}
        catch{permission='denied';}
        if(!signal.aborted){sync();notify();}
      }
    };
  }
  const films = [
    {id: 'TC1', name: '暖调', filter: 'sepia(.15) saturate(1.04) contrast(1.025)'},
    {id: '原相', name: '原相', filter: 'none'},
    {id: '黑白', name: '黑白', filter: 'grayscale(1) contrast(1.12)'}
  ];
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  const dialOptions = {
    ev: {name:'曝光补偿', min:-2, max:2, stepWidth:72, reset:0},
    iso: {name:'感光度', min:0, max:controls.iso.stops.length-1, stepWidth:42, reset:0},
    ss: {name:'快门速度', min:0, max:controls.ss.stops.length-1, stepWidth:45, reset:0},
    focus: {name:'对焦', min:0, max:100, stepWidth:4, reset:0}
  };
  function dialText(key, value) {
    if(key==='ev') {
      const magnitude=Math.abs(value).toFixed(1);
      const sign=Number(magnitude)===0?'':value<0?'−':'+';
      return sign+magnitude+' EV';
    }
    return controls[key].stops?.[value] ?? (value===0?'Auto':value+'%');
  }
  function mountDial(dial, state, getKey, onValue, signal) {
    const rail=dial.querySelector('.dc-wheel'), strip=rail.querySelector('.dc-graduations');
    const input=rail.querySelector('input'), readout=rail.querySelector('.dc-ev-value');
    const positions={};
    let currentKey='', gesture=null, wheelTimer=0, wheelScale=null, pendingFrame=0;
    let shownValue=null, shownPosition=null;
    function refresh() {
      pendingFrame=0;
      const key=currentKey, value=state[key], position=positions[key]??value;
      rail.classList.toggle('dc-rolling',Boolean(gesture||wheelScale));
      if (shownPosition!==position) {moveTape(position);shownPosition=position;}
      if (shownValue===value)return;
      shownValue=value;
      const text=dialText(key,value);
      input.value=value;input.setAttribute('aria-valuetext',text);
      if(key==='ev'&&readout.textContent!==text)readout.textContent=text;
      onValue(key);
    }
    function schedule(){if(!pendingFrame)pendingFrame=requestAnimationFrame(refresh);}
    function measurement() {
      const rect=rail.getBoundingClientRect();
      return {step:rail.offsetWidth/Math.max(1,rect.width)/dialOptions[currentKey].stepWidth,center:rect.left+rect.width/2,width:rect.width};
    }
    function moveTape(position) {
      const def=dialOptions[currentKey];
      strip.style.transform='translate3d('+(-(position-def.min)*def.stepWidth)+'px,0,0)';
    }
    function update() {
      const key=getKey(), def=dialOptions[key];
      const changedScale=currentKey!==key;
      if(changedScale) {
        cancelAnimationFrame(pendingFrame);pendingFrame=0;
        if(gesture&&rail.hasPointerCapture(gesture.id))rail.releasePointerCapture(gesture.id);
        gesture=null;wheelScale=null;shownValue=null;shownPosition=null;clearTimeout(wheelTimer);
        rail.classList.remove('dc-rolling');currentKey=key;
        if(!def)return;
        rail.dataset.scale=key;
        readout.hidden=key!=='ev';
        const majorSpacing=key==='focus'?def.stepWidth*10:def.stepWidth;
        strip.style.setProperty('--major-spacing',majorSpacing+'px');
        strip.style.setProperty('--minor-spacing',(majorSpacing/(key==='focus'||key==='ev'?10:4))+'px');
        strip.style.width=((def.max-def.min)*def.stepWidth)+'px';
        input.min=def.min;input.max=def.max;input.step=key==='ev'?'any':1;
        input.setAttribute('aria-label',def.name);
        input.setAttribute('aria-description',key==='ev'?'左右滑动可连续调节，方向键每次调节 0.1 EV':'最左一档是 Auto 自动模式');
      }
      if(!def)return;
      if(pendingFrame)cancelAnimationFrame(pendingFrame);
      refresh();
    }
    function set(position, trackFinger) {
      const key=currentKey,def=dialOptions[key];
      const v=clamp(position,def.min,def.max);
      state[key]=key==='ev'?v:Math.sign(v)*Math.round(Math.abs(v));
      // Keep the belt at the actual release point even for stepped settings such as ISO.
      positions[key]=v;
      if(!trackFinger)wheelScale=null;
      schedule();
    }
    function settle() {
      wheelScale=null;schedule();
    }
    function down(e) {
      if(gesture||!e.isPrimary||e.button!==0)return;
      e.preventDefault();clearTimeout(wheelTimer);input.focus({preventScroll:true});
      const position=positions[currentKey]??state[currentKey];
      gesture={id:e.pointerId,start:e.clientX,previous:e.clientX,value:position,moved:false,rail:measurement()};
      rail.setPointerCapture(e.pointerId);set(gesture.value,true);
    }
    function move(e) {
      if(!gesture||gesture.id!==e.pointerId)return;
      if(!gesture.moved && Math.abs(e.clientX-gesture.start)<.25)return;
      gesture.moved=true;
      const def=dialOptions[currentKey];
      gesture.value=clamp(gesture.value-(e.clientX-gesture.previous)*gesture.rail.step,def.min,def.max);
      gesture.previous=e.clientX;
      set(gesture.value,true);
    }
    function up(e) {
      if(!gesture||gesture.id!==e.pointerId)return;
      if(e.type==='pointerup')move(e);
      if(!gesture.moved&&e.type==='pointerup'){
        set(gesture.value+(e.clientX-gesture.rail.center)*gesture.rail.step,false);
      }
      gesture=null;
      if(rail.hasPointerCapture(e.pointerId))rail.releasePointerCapture(e.pointerId);
      settle();
    }
    rail.addEventListener('pointerdown',down,{signal});
    rail.addEventListener('pointermove',move,{signal});
    for(const event of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(event,up,{signal});
    rail.addEventListener('wheel',e=>{
      if(e.ctrlKey||e.metaKey)return;
      if(e.cancelable)e.preventDefault();
      e.stopPropagation();
      if(gesture)return;
      const mode=e.deltaMode,dx=e.deltaX,dy=e.deltaY;
      if(!dx&&!dy)return;
      if(!wheelScale){
        wheelScale=measurement();
        wheelScale.horizontal=dx!==0&&Math.abs(dx)>=.7*Math.abs(dy);
      }
      const speed=mode===1?16:mode===2?wheelScale.width:1;
      // Once a swipe is horizontal, opposite-sign vertical noise cannot reverse it.
      // A vertical wheel is also supported, including trackpads that start slightly off axis.
      if(!wheelScale.horizontal&&Math.abs(dx)*speed>=1&&Math.abs(dx)>2.5*Math.abs(dy))wheelScale.horizontal=true;
      const delta=wheelScale.horizontal?dx:dy;
      set((positions[currentKey]??state[currentKey])+delta*speed*wheelScale.step,true);
      clearTimeout(wheelTimer);wheelTimer=setTimeout(settle,120);
    },{passive:false,signal});
    input.addEventListener('input',()=>set(Number(input.value),false),{signal});
    input.addEventListener('keydown',e=>{
      if(currentKey!=='ev')return;
      const step={ArrowLeft:-.1,ArrowDown:-.1,ArrowRight:.1,ArrowUp:.1,PageDown:-1,PageUp:1}[e.key];
      if(step===undefined&&e.key!=='Home'&&e.key!=='End')return;
      e.preventDefault();
      const value=e.key==='Home'?dialOptions.ev.min:e.key==='End'?dialOptions.ev.max:state.ev+step;
      set(value,false);
    },{signal});
    signal.addEventListener('abort',()=>{clearTimeout(wheelTimer);cancelAnimationFrame(pendingFrame);},{once:true});
    return {update, reset(key){
      const value=dialOptions[key].reset;
      state[key]=value;positions[key]=value;
      if(key===currentKey){shownPosition=null;update();}
    }};
  }
  function render({icon}) {
    const glyph = (key, label, symbol, cls='') => '<button type="button" class="dc-icon '+cls+'" data-cam="'+key+'" aria-label="'+label+'">'+icon(symbol)+'</button>';
    return '<section class="dcam" aria-label="暗房相机">'+
      '<header class="dc-head"><div class="dc-head-left">'+glyph('back','返回','arrow_back','dc-back')+
      '<button type="button" class="dc-mode" data-cam="pro" role="switch" aria-label="专业模式" aria-checked="false"><b>PRO</b></button></div>'+
      '<button type="button" class="dc-source" data-cam="source" aria-label="取景来源"><i></i><span>连接中</span></button>'+
      glyph('settings','取景设置','tune','dc-settings')+'</header>'+
      '<div class="dc-window"><div class="dc-finder"><div class="dc-image-plane"><img data-finder alt="相机取景样片" draggable="false"><video autoplay muted playsinline hidden></video></div>'+
      '<div class="dc-grid" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'+
      '<div class="dc-level" role="img" data-mode="reference" aria-label="水平仪，静态参考线"><i class="dc-level-needle"></i></div>'+
      '<i class="dc-center-reticle" aria-hidden="true"></i><i class="dc-focus" aria-hidden="true"></i></div></div>'+
      '<div class="dc-finder-bar">'+glyph('flash','补光关闭','bolt','dc-flash')+
      '<button type="button" class="dc-lens-trigger" data-cam="lens" aria-label="切换焦段，当前 24 毫米" aria-description="依次切换 24、28、35、48 毫米">24</button>'+
      '<div class="dc-params" role="group" aria-label="专业参数" inert>'+Object.entries(controls).map(([key,p])=>
        '<button type="button" data-param="'+key+'" aria-label="'+p.name+'" aria-description="轻点选择，双击恢复自动"><b>Auto</b><small>'+p.label+'</small></button>').join('')+'</div>'+
      '<div class="dc-dial"><div class="dc-wheel"><div class="dc-wheel-window"><div class="dc-graduations" aria-hidden="true"></div><i class="dc-index" aria-hidden="true"></i>'+
      '<span class="dc-ev-value" aria-hidden="true"></span></div><input type="range" value="0" aria-label="曝光补偿"></div></div>'+
      '</div><div class="dc-base"><button type="button" class="dc-shutter" data-cam="shutter" aria-label="拍摄" disabled>'+icon('photo_camera')+'</button>'+
      '<div class="dc-foot"><button type="button" class="dc-thumb" data-cam="album" aria-label="打开最近照片"><img alt=""></button>'+
      '<button type="button" class="dc-film" data-cam="films" aria-label="选择胶片预设">'+icon('arrow_forward')+'<b>TC1</b></button>'+
      glyph('flip','切换前后镜头','photo_camera','dc-flip')+'</div></div><div class="dc-sheets"></div>'+
      '<div class="dc-notice" role="status" aria-live="polite" hidden></div></section>';
  }

  function mount(root, {onCapture, onFallback, onCancel, onError, onOpenAlbum}, {list, importBlob}) {
    const camera = root.querySelector('.dcam');
    if (!camera) return () => {};
    const q = selector => camera.querySelector(selector);
    const btn = action => q('[data-cam="'+action+'"]');
    const finder=q('.dc-finder'), scene=q('[data-finder]'), video=q('video'), thumb=q('.dc-thumb img');
    const imagePlane=q('.dc-image-plane');
    const lensButton=btn('lens'), proControls=q('.dc-params');
    const paramValues=Object.fromEntries(Object.keys(controls).map(key=>[key,q('[data-param="'+key+'"] b')]));
    let finderWidth=450;
    const state = {pro:false, selected:'iso', ev:0, iso:0, ss:0, focus:0, focalLength:24, flash:false,
      grid:guideEnabled('grid'),level:guideEnabled('level'),facing:'environment', film:films[0], target:{x:.5,y:.5}, source:'connecting'};
    const listeners = new AbortController();
    const on = (node, type, fn) => node.addEventListener(type, fn, {signal:listeners.signal});
    let live = null, disposed = false, busy = false, generation = 0, noticeTimer = 0, holdTimer = 0;
    let reason = '', sheetKind = '', opener = null;
    const builtin = list().find(p=>p.id==='builtin:room');
    const latest = () => list()[0];
    const updateThumb = () => { const p=latest(); if(p) thumb.src=p.src; };
    const dialChanged=key=>{
      syncTreatment();
      if(paramValues[key])paramValues[key].textContent=dialText(key,state[key]);
    };
    const dial=mountDial(q('.dc-dial'),state,()=>state.pro?state.selected:'ev',dialChanged,listeners.signal);
    const levelMarker=q('.dc-level'),levelSensor=mountLevel(levelMarker,listeners.signal,syncLevelSettings);
    function syncLevelSettings(){
      const status=q('[data-level-status]');if(!status)return;
      const access=q('[data-choice=level-access]'),reference=levelMarker.dataset.mode==='reference';
      status.hidden=!state.level;
      status.textContent=reference?(levelSensor.permission==='denied'?'未获方向感应权限，显示静态参考线。':'当前显示静态参考线。'):'水平线随设备倾斜转动。';
      if(access){
        access.hidden=!state.level||!reference||levelSensor.permission!=='prompt';
        if(access.hidden&&document.activeElement===access)q('[data-choice=level]').focus({preventScroll:true});
      }
    }
    function advanceFocalLength() {
      const next=(focalLengths.indexOf(state.focalLength)+1)%focalLengths.length;
      state.focalLength=focalLengths[next];
      lensButton.textContent=state.focalLength;
      lensButton.setAttribute('aria-label','切换焦段，当前 '+state.focalLength+' 毫米');
      syncFinderScale();
    }
    function notice(message) {
      const n=q('.dc-notice'); clearTimeout(noticeTimer);
      n.textContent=message; n.hidden=false;
      noticeTimer=setTimeout(()=>n.hidden=true,1900);
    }
    function stopStream() {
      if(live) live.getTracks().forEach(track=>track.stop());
      live=null; video.pause(); video.srcObject=null;
    }
    function setSource(source) {
      state.source=source;
      video.hidden=source!=='live';scene.hidden=source==='live';
      syncFinderScale();syncTreatment();
      btn('source').dataset.mode=source;
      btn('source').querySelector('span').textContent=source==='live'?'实景':source==='sample'?'样片':'连接中';
      btn('shutter').disabled=busy || (source==='live' ? !video.videoWidth || video.readyState<2 : !scene.naturalWidth);
    }
    function activateSample(msg) {
      reason=msg;
      stopStream(); setSource('sample');
    }
    async function connect() {
      const ticket=++generation;
      stopStream(); setSource('connecting');
      if(!navigator.mediaDevices?.getUserMedia) {activateSample('当前环境未提供摄像头，正在显示样片。'); return;}
      try {
        const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:state.facing},width:{ideal:1440},height:{ideal:1920}}});
        if(disposed || generation!==ticket) {stream.getTracks().forEach(t=>t.stop());return;}
        live=stream; video.srcObject=stream; await video.play();
        if(disposed || generation!==ticket) return;
        const actual=stream.getVideoTracks()[0]?.getSettings?.().facingMode;
        if(actual) state.facing=actual;
        reason=''; setSource('live');
      } catch(err) {
        if(disposed||generation!==ticket) return;
        activateSample(err.name==='NotAllowedError'?'相机权限未开启，正在显示样片。':'未连接到可用摄像头，正在显示样片。');
        onError?.(err);
      }
    }
    function syncFinderScale() {
      const layer=state.source==='live'?video:scene;
      layer.style.transform=state.facing==='user'?'scaleX(-1)':'none';
      imagePlane.style.transform='scale('+focalScale(state.focalLength)+')';
    }
    function visibleScale() {
      if(imagePlane.getAnimations().some(animation=>animation.playState==='running')){
        return new DOMMatrixReadOnly(getComputedStyle(imagePlane).transform).a;
      }
      return focalScale(state.focalLength);
    }
    function syncTreatment() {
      const layer=state.source==='live'?video:scene;
      layer.style.filter=treatment(finderWidth);
    }
    function treatment(pixelWidth) {
      const iso=state.pro&&state.iso?Math.pow(2,(state.iso-3)*.24):1;
      const shutter=state.pro&&state.ss?Math.pow(2,(3-state.ss)*.25):1;
      const soft=state.pro&&state.focus?Math.abs(state.focus-60)*.035*(pixelWidth/450):0;
      const exposure=2**state.ev*clamp(iso*shutter,.3,3.5);
      const light=exposure*(state.flash?1.22:1);
      return (state.film.filter==='none'?'':state.film.filter+' ')+'brightness('+light+')'+(soft?' blur('+soft+'px)':'');
    }
    function paint(target) {
      const useLive=state.source==='live';
      if(useLive && (video.readyState<2 || !video.videoWidth)) return false;
      const src=useLive?video:scene, w=useLive?video.videoWidth:scene.naturalWidth, h=useLive?video.videoHeight:scene.naturalHeight;
      if(!w||!h) return false;
      const ctx=target.getContext('2d'), tw=target.width, th=target.height;
      // A shutter press during a lens transition records the crop currently in the finder.
      const scale=Math.max(tw/w,th/h)*visibleScale(), width=tw/scale, height=th/scale;
      const left=(w-width)/2, top=(h-height)/2;
      ctx.save(); ctx.imageSmoothingQuality='high'; ctx.fillStyle='#131313'; ctx.fillRect(0,0,tw,th);
      if(state.facing==='user'){ctx.translate(tw,0);ctx.scale(-1,1);}
      ctx.filter=treatment(tw);
      ctx.drawImage(src,left,top,width,height,0,0,tw,th);
      ctx.restore();
      return true;
    }
    function update() {
      camera.classList.toggle('dc-pro',state.pro);
      btn('pro').setAttribute('aria-checked',String(state.pro));
      proControls.inert=!state.pro;
      q('.dc-grid').hidden=!state.grid;
      levelSensor.setEnabled(state.level);
      btn('flash').setAttribute('aria-pressed',String(state.flash));
      btn('flash').setAttribute('aria-label',state.flash?'补光开启':'补光关闭');
      syncFinderScale();
      syncTreatment();
      btn('flip').setAttribute('aria-label','切换前后镜头，当前'+(state.facing==='user'?'前置':'后置'));
      btn('films').querySelector('b').textContent=state.film.id;
      for(const [key,def] of Object.entries(controls)) {
        const p=q('[data-param="'+key+'"]');
        p.setAttribute('aria-pressed',String(key===state.selected));
        const val=def.stops?def.stops[state[key]]:state[key]===0?'Auto':state[key]+'%';
        p.querySelector('b').textContent=val;
      }
      dial.update();
    }
    function closeSheet(immediate=false) {
      const container=q('.dc-sheets');
      const scrim=container?.querySelector('.dc-scrim');
      sheetKind='';
      const targetOpener=opener;opener=null;
      if(!scrim||immediate||matchMedia('(prefers-reduced-motion:reduce)').matches){
        container?.replaceChildren();
        targetOpener?.focus({preventScroll:true});
        return;
      }
      if(scrim.classList.contains('dc-closing'))return;
      scrim.classList.add('dc-closing');
      scrim.style.pointerEvents='none';
      setTimeout(()=>{
        if(scrim.isConnected)scrim.remove();
        targetOpener?.focus({preventScroll:true});
      },240);
    }
    function openSheet(kind) {
      if(!sheetKind) opener=document.activeElement;
      sheetKind=kind;
      const title={settings:'取景设置', films:'胶片预设',album:'最近照片'}[kind];
      const container=q('.dc-sheets');
      container.innerHTML='<div class="dc-scrim"><section class="dc-sheet" role="dialog" aria-modal="true"><button type="button" class="dc-sheet-grabber" data-cam="dismiss" aria-label="收起面板"><i></i></button><header><h2></h2></header><div class="dc-sheet-body"></div></section></div>';
      q('.dc-sheet h2').textContent=title;q('.dc-sheet').setAttribute('aria-label',title);
      const body=q('.dc-sheet-body');
      const choice=(name,value,selected=false)=>{
        const b=document.createElement('button');b.type='button';b.dataset.choice=value;b.textContent=name;
        b.setAttribute('aria-pressed',String(selected));body.append(b);return b;
      };
      if(kind==='settings') {
        const cameraHeading=document.createElement('h3');cameraHeading.textContent='取景';body.append(cameraHeading);
        choice('三分网格'+(state.grid?' · 开':' · 关'),'grid',state.grid);
        choice('水平仪'+(state.level?' · 开':' · 关'),'level',state.level);
        const status=document.createElement('p');status.dataset.levelStatus='';body.append(status);
        if(levelSensor.permission==='prompt'){
          const access=choice('启用方向感应','level-access');
          access.removeAttribute('aria-pressed');
        }
        syncLevelSettings();
        choice('连接设备相机','connect',state.source==='live');choice('使用演示样片','sample',state.source==='sample');
        const p=document.createElement('p');p.textContent=(reason?reason+' ':'')+'ISO、快门和对焦控制画面模拟效果。补光会提亮成片。';body.append(p);
      } else if(kind==='films') {
        for(const film of films) {
          const b=choice(film.id===film.name?film.name:film.id+' · '+film.name,film.id,state.film===film);
          const img=document.createElement('img');img.src=scene.src;img.alt='';img.style.filter=film.filter;b.prepend(img);
        }
      } else {
        body.classList.add('dc-album-grid');
        for(const p of list()) {
          const b=choice(p.name,p.id), img=document.createElement('img');img.alt='';img.src=p.src;b.prepend(img);
        }
        choice('从设备选取照片','pick');
      }
      btn('dismiss').focus({preventScroll:true});
    }
    async function capture() {
      if(busy||btn('shutter').disabled||state.source==='connecting') {
        if(state.source==='connecting'){++generation;activateSample('已切换到演示样片。');notice('已切换到样片，再按快门拍摄');}
        return;
      }
      busy=true;btn('shutter').disabled=true;camera.classList.add('dc-firing');
      try {
        const output=document.createElement('canvas');
        const longSide=state.source==='live'?Math.max(video.videoWidth,video.videoHeight):Math.max(scene.naturalWidth,scene.naturalHeight);
        output.height=clamp(longSide,480,1440);output.width=Math.round(output.height*.75);
        if(!paint(output))throw new Error('取景画面尚未就绪');
        const blob=await new Promise((resolve,reject)=>output.toBlob(b=>b?resolve(b):reject(new Error('无法生成照片')),'image/jpeg',.94));
        if(disposed)return;
        const demo=state.source!=='live',now=new Date().toLocaleTimeString('zh-CN',{hour12:false});
        const photo=await importBlob(blob,(demo?'样片试拍 ':'相机照片 ')+now,{date:demo?'刚刚试拍':'刚刚拍摄'});
        if(!disposed){updateThumb();await onCapture?.(photo);}
      } catch(err){if(!disposed)notice(err.message||'拍摄失败，请重试');}
      finally{if(!disposed){busy=false;btn('shutter').disabled=false;camera.classList.remove('dc-firing');}}
    }
    async function choose(value) {
      if(sheetKind==='settings'){
        if(value==='grid'||value==='level'){
          state[value]=!state[value];
          try{localStorage.setItem(guideKey(value),state[value]?'on':'off');}catch{}
          const button=q('[data-choice="'+value+'"]');
          button.textContent=(value==='grid'?'三分网格':'水平仪')+(state[value]?' · 开':' · 关');
          button.setAttribute('aria-pressed',String(state[value]));
          q('.dc-grid').hidden=!state.grid;
          levelSensor.setEnabled(state.level);syncLevelSettings();
          if(value==='level'&&state.level)await levelSensor.request();
        }
        if(value==='level-access')await levelSensor.request();
        if(value==='connect'){closeSheet();connect();}
        if(value==='sample'){++generation;closeSheet();activateSample('已选择演示样片。');}
      } else if(sheetKind==='films'){
        const film=films.find(f=>f.id===value);if(film){state.film=film;update();}closeSheet();
      } else if(sheetKind==='album'){
        const selected=list().find(p=>p.id===value);closeSheet();
        if(selected)await onCapture?.(selected);
        else if(value==='pick')await onFallback?.();
      }
    }
    async function click(event) {
      const el=event.target.closest('button');
      if(!el) {if(event.target.matches('.dc-scrim'))closeSheet();return;}
      if(busy)return;
      if(el.dataset.choice) {await choose(el.dataset.choice);return;}
      if(el.dataset.param&&state.pro){state.selected=el.dataset.param;update();return;}
      switch(el.dataset.cam){
        case 'lens':advanceFocalLength();break;
        case 'back': onCancel?.();break;
        case 'pro': state.pro=!state.pro;update();break;
        case 'source': case 'settings':openSheet('settings');break;
        case 'films':openSheet('films');break;
        case 'album':if(onOpenAlbum)onOpenAlbum();else openSheet('album');break;
        case 'dismiss':closeSheet();break;
        case 'flash':state.flash=!state.flash;update();notice(state.flash?'补光已开启':'补光已关闭');break;
        case 'flip':{
          state.facing=state.facing==='user'?'environment':'user';
          if(state.source==='live')connect();
          else {notice(state.facing==='user'?'样片 · 前置镜像':'样片 · 后置视角');}
          update();break;
        }
        case 'shutter':await capture();break;
      }
    }
    // Count only two short taps on the same parameter. Scrubbing between taps starts a new pair.
    let firstTap=null, press=null;
    const clearTaps=()=>{firstTap=null;press=null;};
    on(camera,'pointerdown',e=>{
      const key=e.target.closest('[data-param]')?.dataset.param;
      if(!state.pro||!key||!e.isPrimary||e.button!==0){clearTaps();return;}
      if(firstTap?.key!==key)firstTap=null;
      press={key,id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp};
    });
    on(camera,'pointermove',e=>{
      if(press&&e.pointerId===press.id&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)clearTaps();
    });
    on(camera,'pointerup',e=>{
      if(!press||e.pointerId!==press.id)return;
      const {key,x,y,time}=press;
      press=null;
      if(e.target.closest('[data-param]')?.dataset.param!==key||e.timeStamp-time>450||Math.hypot(e.clientX-x,e.clientY-y)>10){
        clearTaps();return;
      }
      const previous=firstTap;
      firstTap={key,x:e.clientX,y:e.clientY,time:e.timeStamp,type:e.pointerType};
      if(previous?.key===key&&previous.type===e.pointerType&&e.timeStamp-previous.time<=350&&Math.hypot(e.clientX-previous.x,e.clientY-previous.y)<=18){
        firstTap=null;
        dial.reset(key);
      }
    });
    on(camera,'pointercancel',clearTaps);
    camera.addEventListener('wheel',clearTaps,{capture:true,passive:true,signal:listeners.signal});
    on(document,'keydown',clearTaps);
    on(camera,'click',click);
    on(finder,'pointerdown',e=>{
      const rect=finder.getBoundingClientRect();
      const x=clamp((e.clientX-rect.left)/rect.width,0,1),y=clamp((e.clientY-rect.top)/rect.height,0,1);
      const sensorWidth=video.videoWidth||scene.naturalWidth||rect.width;
      const sensorHeight=video.videoHeight||scene.naturalHeight||rect.height;
      const cover=Math.max(rect.width/sensorWidth,rect.height/sensorHeight)*visibleScale();
      state.target.x=.5+(state.facing==='user'?.5-x:x-.5)*rect.width/(cover*sensorWidth);
      state.target.y=.5+(y-.5)*rect.height/(cover*sensorHeight);
      finder.style.setProperty('--focus-x',x*100+'%');finder.style.setProperty('--focus-y',y*100+'%');
      finder.classList.add('dc-focusing');clearTimeout(holdTimer);holdTimer=setTimeout(()=>finder.classList.remove('dc-focusing'),700);
      const track=live?.getVideoTracks()?.[0];
      if(track?.getCapabilities?.().pointsOfInterest)track.applyConstraints({advanced:[{pointsOfInterest:[state.target]}]}).catch(()=>{});
    });
    on(document,'keydown',e=>{
      if(e.key==='Escape'&&sheetKind){e.preventDefault();closeSheet();}
    });
    on(document,'visibilitychange',()=>{if(document.hidden&&(live||state.source==='connecting')){++generation;activateSample('相机已暂停，可在设置中重新连接。');}});
    on(global,'pagehide',()=>{++generation;stopStream();});
    on(video,'loadeddata',()=>{if(!disposed && state.source==='live')setSource('live');});
    on(scene,'load',()=>{
      if(disposed)return;
      setSource(state.source);
    });
    const finderSize=new ResizeObserver(([entry])=>{
      finderWidth=entry.contentRect.width;
      syncTreatment();
    });
    finderSize.observe(finder);
    scene.src=builtin?.src||'room.jpg';
    updateThumb();global.SnapLibrary?.ready?.then(()=>{if(!disposed)updateThumb();});update();
    if(document.documentElement.dataset.cameraSource==='sample')activateSample('');
    else connect();
    return ()=>{disposed=true;++generation;listeners.abort();finderSize.disconnect();clearTimeout(holdTimer);clearTimeout(noticeTimer);stopStream();};
  }
  global.SnapCamera={render,mount};
})(window);
