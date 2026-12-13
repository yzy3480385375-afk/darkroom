/* Darkroom motion: synchronous route rendering, real pointer feedback, WAAPI overlays. */
(function (global) {
  'use strict';
  if (global.SnapMotion && global.SnapMotion.version === 'darkroom-2') return;
  const media = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reduced = () => Boolean(media && media.matches);
  const roots = new WeakMap();
  const rootSet = new Set();
  const activeAnimations = new Set();
  const overlayInfo = new WeakMap();
  const presses = new Map();
  const lastButtonRelease = new WeakMap();
  const rippleTargets = new WeakMap();
  const surfaceSelectors = '.snap-modal-scrim, .snap-menu-scrim, .snap-toast';
  let lastPointerUp = -10000;
  const now = () => global.performance ? global.performance.now() : Date.now();
  const css = node => global.getComputedStyle(node);
  const transform = node => { const value = css(node).transform; return value && value !== 'none' ? value : ''; };
  const element = (tag, className) => { const node = document.createElement(tag); node.className = className; return node; };

  function play(node, frames, options, id) {
    if (reduced() || !node || !node.isConnected || typeof node.animate !== 'function') return null;
    const animation = node.animate(frames, Object.assign({ duration: 240, easing: 'cubic-bezier(.2,.75,.2,1)' }, options || {}));
    animation.id = id || 'darkroom-motion';
    activeAnimations.add(animation);
    animation.finished.catch(() => {}).then(() => activeAnimations.delete(animation));
    return animation;
  }
  function atEnd(animation, fn) {
    if (!animation) { fn(); return; }
    animation.finished.catch(() => {}).then(fn);
  }
  function metrics(root) {
    const rect = root.getBoundingClientRect();
    const width = root.offsetWidth || rect.width || 1;
    const height = root.offsetHeight || rect.height || 1;
    return { rect, width, height, sx: rect.width / width || 1, sy: rect.height / height || 1 };
  }
  function getLayer(root) {
    const info = ensureRoot(root);
    const m = metrics(root);
    if (!info.layer || !info.layer.isConnected) {
      info.layer = element('div', 'snap-motion-layer');
      info.layer.setAttribute('aria-hidden', 'true');
      info.layer.setAttribute('data-motion-layer', '');
      document.body.appendChild(info.layer);
    }
    Object.assign(info.layer.style, {left:m.rect.left+'px', top:m.rect.top+'px', width:m.rect.width+'px', height:m.rect.height+'px'});
    return { layer: info.layer, m };
  }
  function sterilize(clone) {
    clone.removeAttribute('id'); clone.removeAttribute('autofocus');
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    clone.querySelectorAll('[autofocus]').forEach(node => node.removeAttribute('autofocus'));
    clone.querySelectorAll('input, select, textarea, button').forEach(node => { node.tabIndex = -1; });
    if ('inert' in clone) clone.inert = true;
    return clone;
  }
  function recordSurface(node, root) {
    if (!node.isConnected || node.hidden) return null;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const m = metrics(root);
    const style = css(node);
    const record = {
      root, rect, sx:m.sx, sy:m.sy,
      width:node.offsetWidth || rect.width/m.sx, height:node.offsetHeight || rect.height/m.sy,
      sortContext:Boolean(node.closest('[data-sort-screen]')),
      font:style.font, color:style.color
    };
    overlayInfo.set(node, record);
    return record;
  }
  function surfaceGhost(node, record) {
    if (!record || reduced()) return null;
    const { layer, m } = getLayer(record.root);
    const outer = element('div', 'snap-motion-surface-ghost');
    outer.setAttribute('data-motion-ghost', ''); outer.setAttribute('aria-hidden', 'true');
    Object.assign(outer.style, {left:(record.rect.left-m.rect.left)+'px', top:(record.rect.top-m.rect.top)+'px', width:record.rect.width+'px', height:record.rect.height+'px'});
    const context = element('div', record.sortContext ? 'snapsort-screen snap-motion-ghost-context' : 'snap-app snap-motion-ghost-context');
    if (record.sortContext) context.setAttribute('data-sort-screen', '');
    Object.assign(context.style, {width:record.width+'px', height:record.height+'px', transform:`scale(${record.sx},${record.sy})`, transformOrigin:'0 0', font:record.font, color:record.color, background:'transparent'});
    const clone = sterilize(node.cloneNode(true));
    clone.hidden = false;
    Object.assign(clone.style, {position:'relative', inset:'auto', left:'0', top:'0', right:'auto', bottom:'auto', margin:'0', width:record.width+'px', height:record.height+'px', maxWidth:'none', transform:'none', animation:'none', pointerEvents:'none'});
    context.appendChild(clone); outer.appendChild(context); layer.appendChild(outer);
    return { outer, clone, context };
  }
  function exitNode(node, options) {
    if (!node || reduced()) return;
    const record = node.isConnected && !node.hidden ? recordSurface(node, findRoot(node)) : overlayInfo.get(node);
    if (!record) return;
    const ghost = surfaceGhost(node, record); if (!ghost) return;
    const kind = options?.kind || 'popover';
    const modal = kind === 'modal';
    const panel = ghost.clone.querySelector(modal ? '.snap-modal' : '.snap-photo-menu');
    if (panel) {
      const destination = modal ? 'translateY(8px) scale(.985)' : 'translateY(-5px) scale(.985)';
      play(panel, [{transform:'none'},{transform:destination}], {duration:180,easing:'ease-in'}, 'panel-exit:'+kind);
    }
    const animation = play(ghost.outer, [{opacity:1},{opacity:0}], {duration:180,easing:'cubic-bezier(.4,0,.7,.3)'}, 'surface-exit:'+kind);
    atEnd(animation, () => ghost.outer.remove());
  }
  function enterSurface(node, root) {
    const record = recordSurface(node, root);
    if (!record || reduced()) return;
    const info = roots.get(root);
    if (node.classList.contains('snap-toast')) {
      const base = transform(node);
      const quick = now() - info.lastToast < 180; info.lastToast = now();
      play(node, [{opacity:quick ? 0.65 : 0,transform:`${base} translateY(9px) scale(.98)`},{opacity:1,transform:`${base} translateY(0) scale(1)`}], {duration:240}, 'save-feedback-enter');
      return;
    }
    const modal = node.classList.contains('snap-modal-scrim');
    play(node, [{opacity:0},{opacity:1}], {duration:180,easing:'ease-out'}, modal?'modal-backdrop-enter':'popover-backdrop-enter');
    const panel = node.querySelector(modal ? '.snap-modal' : '.snap-photo-menu');
    if (panel) play(panel, [{opacity:0,transform:modal?'translateY(15px) scale(.965)':'translateY(-8px) scale(.965)'},{opacity:1,transform:'translateY(0) scale(1)'}], {duration:280,easing:'cubic-bezier(.16,.8,.2,1)'}, modal?'save-dialog-enter':'photo-menu-enter');
  }
  function findRoot(node) {
    if (!node || !node.closest) return document.getElementById('root');
    const direct = node.closest('#root'); if (direct) return direct;
    for (const root of rootSet) if (root.contains(node)) return root;
    return document.getElementById('root');
  }
  function ensureRoot(root) {
    if (!root) throw new TypeError('SnapMotion requires a root element.');
    if (roots.has(root)) return roots.get(root);
    const info = {layer:null, routeGhost:null, sharedPhoto:null, routeAnimations:new Set(), lastNav:-10000, lastUpdate:-10000, lastToast:-10000, observer:null};
    roots.set(root, info); rootSet.add(root);
    info.observer = new MutationObserver(records => {
      const added = [], removed = [];
      records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType !== 1) return;
          if (node.matches(surfaceSelectors)) added.push(node);
          added.push(...node.querySelectorAll(surfaceSelectors));
        });
        record.removedNodes.forEach(node => {
          if (node.nodeType !== 1) return;
          if (node.matches(surfaceSelectors)) removed.push(node);
          removed.push(...node.querySelectorAll(surfaceSelectors));
        });
      });
      // An immediately opened menu must sit above the photograph, never under
      // a travelling overlay. Completing this flight also restores the live image.
      if (added.some(node=>node.matches('.snap-modal-scrim,.snap-menu-scrim'))){
        clearRoute(root);
        // A departing photo-card ripple must not tint a newly opened menu.
        info.layer?.querySelectorAll('[data-motion-ripple]').forEach(tile=>{const source=rippleTargets.get(tile);if(source && !root.contains(source))tile.remove();});
      }
      const newToast = added.some(node => node.classList.contains('snap-toast'));
      if (now()-info.lastNav > 70) removed.forEach(node => {
        if (newToast && node.classList.contains('snap-toast')) return;
        exitNode(node, {kind:node.classList.contains('snap-modal-scrim')?'modal':node.classList.contains('snap-toast')?'toast':'popover'});
      });
      [...new Set(added)].forEach(node => enterSurface(node, root));
    });
    info.observer.observe(root, {childList:true, subtree:true});
    return info;
  }
  function clearRoute(root) {
    const info = roots.get(root); if (!info) return;
    info.toolsSheet = null;
    if (info.sharedPhoto) info.sharedPhoto.cleanup();
    info.routeAnimations.forEach(animation => animation.cancel()); info.routeAnimations.clear();
    if (info.routeGhost) { info.routeGhost.remove(); info.routeGhost = null; }
  }
  function rootGhost(root, preserveCanvas = false) {
    const { layer, m } = getLayer(root);
    const outer = element('div', 'snap-motion-route-ghost'); outer.setAttribute('data-motion-ghost', '');
    Object.assign(outer.style, {width:m.rect.width+'px',height:m.rect.height+'px'});
    const scale = element('div', 'snap-motion-route-scale');
    Object.assign(scale.style, {width:m.width+'px',height:m.height+'px',transform:`scale(${m.sx},${m.sy})`,transformOrigin:'0 0'});
    const clone = sterilize(root.cloneNode(true));
    // cloneNode does not preserve scroll offsets. Keep the outgoing contact sheet
    // exactly where it was touched, including a partially visible bottom row.
    const originals = [root, ...root.querySelectorAll('*')];
    const copies = [clone, ...clone.querySelectorAll('*')];
    Object.assign(clone.style, {width:m.width+'px',height:m.height+'px',position:'relative',left:'0',top:'0',flex:'none',transform:'none',opacity:'1',pointerEvents:'none'});
    scale.appendChild(clone); outer.appendChild(scale); layer.appendChild(outer);
    originals.forEach((node, index) => {
      const copy = copies[index];
      if (!copy) return;
      copy.scrollTop = node.scrollTop;
      copy.scrollLeft = node.scrollLeft;
      if (preserveCanvas && node.tagName === 'CANVAS' && node.width && node.height) {
        copy.getContext('2d')?.drawImage(node, 0, 0);
      }
    });
    return {node:outer,m};
  }

  const albumPhotos = '.snap-album-hero > img, .snap-album-photo > img';
  const photoKey = image => {
    if (!image) return '';
    const value = image.currentSrc || image.getAttribute('src');
    try { return new URL(value, document.baseURI).href; } catch (_) { return value || ''; }
  };
  function intersect(a, b, x=true, y=true) {
    const left=x?Math.max(a.left,b.left):a.left, top=y?Math.max(a.top,b.top):a.top;
    const right=x?Math.min(a.right,b.right):a.right, bottom=y?Math.min(a.bottom,b.bottom):a.bottom;
    return {left,top,right,bottom,width:Math.max(0,right-left),height:Math.max(0,bottom-top)};
  }
  function identityTransform(value) {
    // A rotated preview cannot be represented by an unrotated thumbnail crop.
    // Let the ordinary page transition handle it instead of flying a wrong crop.
    if (!value || value==='none') return true;
    try { return new DOMMatrixReadOnly(value).isIdentity; } catch (_) { return false; }
  }
  function imageGeometry(image, root) {
    if (!image || !image.isConnected || !image.complete || !image.naturalWidth || !image.naturalHeight) return null;
    const style=css(image), rect=image.getBoundingClientRect();
    if (!identityTransform(style.transform) || style.visibility==='hidden' || !rect.width || !rect.height) return null;
    const sx=rect.width/(image.offsetWidth||rect.width), sy=rect.height/(image.offsetHeight||rect.height);
    const px=name => parseFloat(style[name])||0;
    const box={left:rect.left+(px('borderLeftWidth')+px('paddingLeft'))*sx, top:rect.top+(px('borderTopWidth')+px('paddingTop'))*sy};
    box.width=rect.width-(px('borderLeftWidth')+px('borderRightWidth')+px('paddingLeft')+px('paddingRight'))*sx;
    box.height=rect.height-(px('borderTopWidth')+px('borderBottomWidth')+px('paddingTop')+px('paddingBottom'))*sy;
    if (box.width<=0 || box.height<=0) return null;
    box.right=box.left+box.width;box.bottom=box.top+box.height;
    const nw=image.naturalWidth, nh=image.naturalHeight, fit=style.objectFit;
    const scale=fit==='cover'?Math.max(box.width/nw,box.height/nh):Math.min(box.width/nw,box.height/nh);
    const width=fit==='fill'?box.width:nw*scale, height=fit==='fill'?box.height:nh*scale;
    const positions=style.objectPosition.split(/\s+/);
    const offset=(value,space,axisScale) => /%$/.test(value)?space*parseFloat(value)/100:(parseFloat(value)||0)*axisScale;
    const draw={left:box.left+offset(positions[0]||'50%',box.width-width,sx),top:box.top+offset(positions[1]||'50%',box.height-height,sy),width,height};
    draw.right=draw.left+width;draw.bottom=draw.top+height;
    let visible=intersect(intersect(box,draw),root.getBoundingClientRect());
    let radius=(parseFloat(style.borderRadius)||0)*sx;
    for(let parent=image.parentElement;parent && parent!==root;parent=parent.parentElement){
      const pStyle=css(parent), clipX=/hidden|clip|auto|scroll/.test(pStyle.overflowX), clipY=/hidden|clip|auto|scroll/.test(pStyle.overflowY);
      if(!clipX&&!clipY)continue;
      const p=parent.getBoundingClientRect();
      visible=intersect(visible,p,clipX,clipY);
      if(!radius && parent.matches('.snap-album-hero,.snap-album-photo'))radius=(parseFloat(pStyle.borderRadius)||0)*sx;
    }
    if(visible.width<24 || visible.height<24)return null;
    if(visible.width+1<Math.min(box.width,draw.width)||visible.height+1<Math.min(box.height,draw.height))radius=0;
    return {image,key:photoKey(image),draw,visible,radius,filter:style.filter==='none'?'none':style.filter};
  }
  function prepareSharedPhoto(root, from, to) {
    if(root.querySelector('[data-complex-photo="true"]'))return null;
    if (!((from==='album'&&to==='editor')||(from==='editor'&&to==='album')) || root.querySelector('.snap-menu-scrim,.snap-modal-scrim'))return null;
    const images=from==='album'?[...root.querySelectorAll(albumPhotos)]:[root.querySelector('.snap-editor-area .snap-main-photo')];
    const records=images.map(image=>imageGeometry(image,root)).filter(Boolean);
    return records.length?{from,to,records}:null;
  }
  function startSharedPhoto(root, prepared, old) {
    if(!prepared || !old || reduced())return false;
    if(root.querySelector('[data-complex-photo="true"]'))return false;
    const {from,to,records}=prepared;
    const destinations=to==='editor'?[root.querySelector('.snap-editor-area .snap-main-photo')]:[...root.querySelectorAll(albumPhotos)];
    let source, target;
    for(const image of destinations){
      const key=photoKey(image), match=records.find(record=>record.key===key);
      if(!match)continue;
      const geometry=imageGeometry(image,root);
      if(geometry){source=match;target=geometry;break;}
    }
    if(!source || !target || source.key!==target.key)return false;
    const info=roots.get(root), {layer,m}=getLayer(root), hidden=[];
    const hide=node=>{if(!node)return;hidden.push({node,value:node.style.visibility});node.style.visibility='hidden';};
    // Hide only this photograph, never the controls or the complete destination.
    // The source snapshot and the destination stay fully rendered underneath.
    old.node.querySelectorAll(from==='album'?albumPhotos:'.snap-editor-area .snap-main-photo').forEach(image=>{if(photoKey(image)===source.key)image.style.visibility='hidden';});
    if(from==='editor')old.node.querySelectorAll('.snap-editor-area .snap-photo-effects').forEach(node=>node.style.visibility='hidden');
    hide(target.image);
    if(to==='editor')hide(target.image.parentElement.querySelector('.snap-photo-effects'));
    const outer=element('div','snap-motion-shared-photo');
    outer.setAttribute('data-motion-shared-photo','');outer.dataset.photoSource=source.key;outer.dataset.direction=from+'->'+to;outer.setAttribute('aria-hidden','true');
    const image=element('img','snap-motion-shared-image');image.src=source.key;image.alt='';image.draggable=false;outer.appendChild(image);layer.appendChild(outer);
    const box=geometry=>({left:(geometry.visible.left-m.rect.left)+'px',top:(geometry.visible.top-m.rect.top)+'px',width:geometry.visible.width+'px',height:geometry.visible.height+'px',borderRadius:geometry.radius+'px'});
    const picture=geometry=>({left:(geometry.draw.left-geometry.visible.left)+'px',top:(geometry.draw.top-geometry.visible.top)+'px',width:geometry.draw.width+'px',height:geometry.draw.height+'px',filter:geometry.filter});
    Object.assign(outer.style,box(source));Object.assign(image.style,picture(source));
    let done=false;
    const transaction={cleanup(){if(done)return;done=true;hidden.forEach(({node,value})=>{node.style.visibility=value;});outer.remove();if(info.sharedPhoto===transaction)info.sharedPhoto=null;}};
    info.sharedPhoto=transaction;
    const options={duration:420,easing:'cubic-bezier(.19,.85,.2,1)',fill:'both'};
    const flight=play(outer,[box(source),box(target)],options,'shared-photo:'+from+'->'+to);
    const crop=play(image,[picture(source),picture(target)],options,'shared-photo-crop:'+from+'->'+to);
    [flight,crop].filter(Boolean).forEach(animation=>info.routeAnimations.add(animation));
    atEnd(flight,transaction.cleanup);
    return true;
  }
  function direction(from, to) {
    const depth = {album:0,editor:1,sort:2,tools:2,'manage-tools':3,export:2,auto:3,manual:3,style:3,local:3,crop:3,heal:3,result:3};
    const back = (depth[to] == null ? 1 : depth[to]) < (depth[from] == null ? 1 : depth[from]);
    if (to === 'tools' && !back) return {x:0,y:18,back:false};
    if (from === 'tools' && back) return {x:0,y:-10,back:true};
    if (to === 'result') return {x:0,y:10,back:false};
    return {x:back?-16:16,y:0,back};
  }
  function cameraClip(root) {
    const button = root.querySelector('.snap-album-bottom [data-action="camera"]');
    if (!button) return null;
    const frame = root.getBoundingClientRect(), box = button.getBoundingClientRect();
    if (!frame.width || !frame.height || !box.width || !box.height) return null;
    const y = px => (100 * px / frame.height) + '%';
    const x = px => (100 * px / frame.width) + '%';
    return 'inset(' + [y(box.top-frame.top), x(frame.right-box.right),
      y(frame.bottom-box.bottom), x(box.left-frame.left)].join(' ') + ' round 12px)';
  }
  function animateCamera(root, info, old, fromButton, opening) {
    const full = 'inset(0% 0% 0% 0% round 0px)';
    let surface = old.node;
    if (opening) {
      // The contact sheet stays in place while the actual viewfinder is revealed.
      root.before(old.node);
      Object.assign(old.node.style, {position:'absolute', top:root.offsetTop+'px',
        left:root.offsetLeft+'px', width:root.offsetWidth+'px', height:root.offsetHeight+'px', zIndex:'auto'});
      surface = root;
    }
    info.routeGhost = old.node;
    const clip = play(surface, (opening ? [fromButton,full] : [full,fromButton]).map(clipPath=>({clipPath})),
      {duration:opening?360:290,easing:opening?'cubic-bezier(.22,.8,.25,1)':'cubic-bezier(.4,0,.3,1)'}, opening?'camera-from-shutter-entry':'camera-to-shutter-entry');
    if (clip) info.routeAnimations.add(clip);
    atEnd(clip, () => {
      old.node.remove();
      if (info.routeGhost===old.node) info.routeGhost=null;
    });
  }
  function animateToolsSheet(root, info, old, opening, start) {
    const end = opening ? 0 : 1;
    const options = {
      duration: Math.max(1, Math.abs(end - start) * (opening ? 340 : 260)),
      easing: opening ? 'cubic-bezier(.22,1,.36,1)' : 'cubic-bezier(.4,0,.75,.35)'
    };
    const y = fraction => 'translateY(' + (fraction * 100) + '%)';
    const moving = opening ? root : old.node;
    const slide = play(moving, [{transform:y(start)}, {transform:y(end)}],
      options, opening ? 'tools-sheet-open' : 'tools-sheet-close');
    info.routeGhost = old.node;
    info.toolsSheet = {slide, start, end};
    if (slide) info.routeAnimations.add(slide);
    if (opening) {
      // The editor stays still beneath the moving sheet. Its visible part
      // ends exactly where the top edge of the tool library begins.
      const clip = fraction => 'inset(0 0 ' + ((1 - fraction) * 100) + '% 0)';
      const reveal = play(old.node, [{clipPath:clip(start)}, {clipPath:clip(end)}],
        options, 'tools-sheet-reveal');
      if (reveal) info.routeAnimations.add(reveal);
    }
    atEnd(slide, () => {
      old.node.remove();
      if (info.routeGhost === old.node) {
        info.routeGhost = null;
        info.toolsSheet = null;
      }
    });
  }
  function panelMotion(root, to, within) {
    const panels = [...root.querySelectorAll('.snap-controls, .snap-style-controls, .snap-tool-groups')];
    panels.forEach(panel => play(panel,[{opacity:within ? 0.82 : 0.65,transform:`translateY(${within?5:14}px)`},{opacity:1,transform:'translateY(0)'}],{duration:within?130:300,delay:within?0:20},within?'control-panel-update':'tool-panel-enter'));
    if (to === 'result') {
      const check = root.querySelector('.snap-success > .snap-icon');
      if (check) play(check,[{opacity:.4,transform:'scale(.75)'},{opacity:1,transform:'scale(1.09)',offset:.65},{opacity:1,transform:'scale(1)'}],{duration:440,delay:25,easing:'cubic-bezier(.16,.85,.25,1)'},'save-success-confirmation');
    }
  }
  function navigate(root, from, to, render) {
    if (typeof render !== 'function') throw new TypeError('SnapMotion.navigate requires a render callback.');
    const info = ensureRoot(root); const time = now();
    const initial = !root.childElementCount; const same = from === to;
    const rapid = time - info.lastNav < 110;
    const openingTools = from === 'editor' && to === 'tools';
    const toolsSheet = openingTools || (from === 'tools' && to === 'editor');
    let sheetStart = openingTools ? 1 : 0;
    const previousSheet = info.toolsSheet;
    if (toolsSheet && previousSheet?.slide) {
      const progress = previousSheet.slide.effect.getComputedTiming().progress;
      if (progress !== null) sheetStart = previousSheet.start + (previousSheet.end - previousSheet.start) * progress;
    }
    clearRoute(root);
    const cameraStart = from==='album' && to==='camera' ? cameraClip(root) : null;
    const shared = !initial && !same && !reduced() && !rapid ? prepareSharedPhoto(root,from,to) : null;
    let old = null;
    if (!initial && !same && !reduced() && (!rapid || toolsSheet)) old = rootGhost(root, toolsSheet);
    if (!same) info.lastNav = time;
    let result;
    try { result = render(); } catch (error) { if (old) old.node.remove(); throw error; }
    if (initial || reduced()) return result;
    const cameraAnchor = cameraStart || (from==='camera' && to==='album' ? cameraClip(root) : null);
    if (old && cameraAnchor) {
      animateCamera(root,info,old,cameraAnchor,to==='camera');
      return result;
    }
    if (toolsSheet && old) {
      animateToolsSheet(root, info, old, openingTools, sheetStart);
      return result;
    }
    if (same) {
      if (time-info.lastUpdate > 150) panelMotion(root,to,true);
      info.lastUpdate = time;
      return result;
    }
    if (rapid) return result;
    const d = direction(from,to);
    const sharedStarted=startSharedPhoto(root,shared,old);
    if (old) {
      info.routeGhost = old.node;
      const out = play(old.node,[{opacity:1,transform:'translate(0,0)'},{opacity:0,transform:sharedStarted?'translate(0,0)':`translate(${-d.x*.6*old.m.sx}px,${-d.y*.5*old.m.sy}px)`}],{duration:sharedStarted?180:210,easing:'cubic-bezier(.35,0,.6,1)'},`route-exit:${from}->${to}`);
      if (out) info.routeAnimations.add(out);
      atEnd(out, () => { old.node.remove(); if (info.routeGhost===old.node) info.routeGhost=null; });
    }
    const base = transform(root);
    const incoming = play(root,[{opacity:sharedStarted?.74:.58,transform:`${base} translate(${sharedStarted?0:d.x}px,${sharedStarted?0:d.y}px)`},{opacity:1,transform:`${base} translate(0,0)`}],{duration:sharedStarted?260:290,easing:'cubic-bezier(.16,.78,.2,1)'},`route-${d.back?'back':'forward'}:${from}->${to}`);
    if (incoming) info.routeAnimations.add(incoming);
    panelMotion(root,to,false);
    return result; // Rendering and event binding have already completed synchronously.
  }

  function pressTarget(event) {
    const target = event.target && event.target.closest ? event.target.closest('button, [role="button"]') : null;
    if (!target || target.disabled || target.getAttribute('aria-disabled')==='true' || target.closest('[data-motion-ghost]')) return null;
    if (target.matches('[data-drag-handle]') || target.closest('input, select, textarea')) return null;
    const root = findRoot(target); return root && root.contains(target) ? {target,root} : null;
  }
  function discardPress(press, cancelled) {
    if (!press) return;
    press.target.classList.remove('snap-motion-pressed');
    if (press.hold) press.hold.cancel();
    if (press.pressAnimation) press.pressAnimation.cancel();
    if (!press.tile) return;
    const animation = play(press.tile,[{opacity:1},{opacity:0}],{duration:cancelled?70:100},'press-feedback-cancel');
    atEnd(animation, () => press.tile.remove());
  }
  function beginPress(target, root, clientX, clientY) {
    ensureRoot(root);
    target.classList.add('snap-motion-pressed');
    const press = {target,root,x:clientX,y:clientY,tile:null,ink:null,hold:null,pressAnimation:null};
    if (reduced()) return press;
    const {layer,m} = getLayer(root); const rect=target.getBoundingClientRect();
    const tile=element('div','snap-motion-ripple-tile'); tile.setAttribute('data-motion-ripple','');
    rippleTargets.set(tile,target);
    const scale=rect.width/(target.offsetWidth||rect.width||1); const radius=parseFloat(css(target).borderRadius)||10;
    Object.assign(tile.style,{left:(rect.left-m.rect.left)+'px',top:(rect.top-m.rect.top)+'px',width:rect.width+'px',height:rect.height+'px',borderRadius:radius*scale+'px'});
    const ink=element('i','snap-motion-ripple');
    const diameter=Math.hypot(rect.width,rect.height)*1.7;
    const x=Math.max(0,Math.min(rect.width,clientX-rect.left)),y=Math.max(0,Math.min(rect.height,clientY-rect.top));
    Object.assign(ink.style,{width:diameter+'px',height:diameter+'px',left:(x-diameter/2)+'px',top:(y-diameter/2)+'px'});
    if (target.matches('.snap-primary,.snapsort-save,.snap-confirm')) tile.classList.add('snap-motion-ripple-on-amber');
    tile.appendChild(ink);layer.appendChild(tile);
    const tiles=layer.querySelectorAll('.snap-motion-ripple-tile');
    for(let i=0;i<tiles.length-3;i++)tiles[i].remove();
    press.tile=tile;press.ink=ink;
    press.hold=play(ink,[{opacity:.1,transform:'scale(.12)'},{opacity:.3,transform:'scale(.66)'}],{duration:190,fill:'forwards',easing:'cubic-bezier(.16,.7,.3,1)'},'press-ripple-hold');
    press.pressAnimation=play(target,[{transform:'scale(1)'},{transform:'scale(.968)'}],{duration:100,fill:'forwards',easing:'ease-out'},'button-press');
    return press;
  }
  function releasePress(press, cancelled) {
    if (!press) return;
    press.target.classList.remove('snap-motion-pressed');
    if (press.hold) press.hold.cancel();
    if (press.pressAnimation) press.pressAnimation.cancel();
    if (cancelled || reduced()) { if (press.tile) press.tile.remove(); return; }
    const time=now(), last=lastButtonRelease.get(press.target)||-10000;
    lastButtonRelease.set(press.target,time);
    if(time-last>100 && press.target.isConnected) play(press.target,[{transform:'scale(.968)'},{transform:'scale(1.013)',offset:.62},{transform:'scale(1)'}],{duration:270,easing:'cubic-bezier(.16,.8,.25,1)'},'button-release-rebound');
    if (press.ink && press.tile) {
      const animation=play(press.ink,[{opacity:.3,transform:'scale(.58)'},{opacity:.18,offset:.48},{opacity:0,transform:'scale(1)'}],{duration:440,easing:'cubic-bezier(.16,.7,.3,1)'},'press-ripple-release');
      atEnd(animation,()=>press.tile.remove());
    }
  }
  function install() {
    const root=document.getElementById('root');if(root)ensureRoot(root);
    document.addEventListener('pointerdown',event=>{
      if(event.isPrimary===false || (event.pointerType==='mouse'&&event.button!==0))return;
      const target=event.target;
      if(target && target.closest && target.closest('input[type="range"],select')) { const owner=findRoot(target);if(owner)clearRoute(owner);return; }
      if(target && target.closest && target.closest('[data-photo-zone]')) { const owner=findRoot(target);if(roots.get(owner)?.sharedPhoto)clearRoute(owner); }
      const found=pressTarget(event);if(!found)return;
      if(roots.get(found.root)?.sharedPhoto)clearRoute(found.root);
      if(presses.has(event.pointerId))discardPress(presses.get(event.pointerId),true);
      presses.set(event.pointerId,beginPress(found.target,found.root,event.clientX,event.clientY));
    },true);
    document.addEventListener('pointermove',event=>{
      const press=presses.get(event.pointerId);if(!press)return;
      if(Math.hypot(event.clientX-press.x,event.clientY-press.y)>12){discardPress(press,true);presses.delete(event.pointerId);}
    },{capture:true,passive:true});
    document.addEventListener('pointerup',event=>{lastPointerUp=now();const press=presses.get(event.pointerId);presses.delete(event.pointerId);releasePress(press,false);},true);
    document.addEventListener('pointercancel',event=>{const press=presses.get(event.pointerId);presses.delete(event.pointerId);releasePress(press,true);},true);
    document.addEventListener('click',event=>{
      if(event.detail!==0 || now()-lastPointerUp<80)return;
      const found=pressTarget(event);if(!found)return;const rect=found.target.getBoundingClientRect();
      if(roots.get(found.root)?.sharedPhoto)clearRoute(found.root);
      releasePress(beginPress(found.target,found.root,rect.left+rect.width/2,rect.top+rect.height/2),false);
    },true);
    document.addEventListener('scroll',event=>{
      const restored=event.target?.dataset?.motionRestoredScroll;
      if(restored!==undefined){delete event.target.dataset.motionRestoredScroll;if(Math.abs(event.target.scrollTop-Number(restored))<.5)return;}
      const owner=findRoot(event.target);
      if(owner && owner.contains(event.target) && roots.get(owner)?.sharedPhoto)clearRoute(owner);
    },{capture:true,passive:true});
    global.addEventListener('blur',()=>{presses.forEach(press=>discardPress(press,true));presses.clear();});
    global.addEventListener('resize',()=>{rootSet.forEach(owner=>{clearRoute(owner);const info=roots.get(owner);if(info&&info.layer)getLayer(owner);});});
  }
  if(media && typeof media.addEventListener==='function')media.addEventListener('change',event=>{
    if(!event.matches)return;
    activeAnimations.forEach(animation=>animation.cancel());activeAnimations.clear();
    presses.forEach(press=>discardPress(press,true));presses.clear();
    rootSet.forEach(root=>{clearRoute(root);const info=roots.get(root);if(info&&info.layer)info.layer.replaceChildren();});
  });
  global.SnapMotion={version:'darkroom-2',navigate,exitNode,install:ensureRoot,reducedMotion:reduced};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})(window);
