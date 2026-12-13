(function (global) {
  'use strict';
  const DEFAULT_ORDER = ['auto', 'adjust', 'local', 'crop', 'heal'];
  const TOOLS = {
    auto: { label: '自动', icon: 'auto_fix_high' },
    adjust: { label: '调整', icon: 'tune' },
    local: { label: '局部', icon: 'center_focus_strong' },
    crop: { label: '剪裁', icon: 'crop' },
    heal: { label: '修复', icon: 'healing' }
  };
  const mounted = new WeakMap();

  global.SortScreen = function SortScreen(options) {
    const { host, order, onSave, onCancel, icons } = options || {};
    if (!host || typeof host.appendChild !== 'function') throw new TypeError('SortScreen requires a DOM host.');
    if (mounted.has(host)) mounted.get(host)();
    const initial = [...new Set((Array.isArray(order) ? order : DEFAULT_ORDER).filter(id => TOOLS[id]))];
    DEFAULT_ORDER.forEach(id => { if (!initial.includes(id)) initial.push(id); });
    let current = initial.slice();
    let drag = null;
    let disposed = false;
    let menuId = null;
    const off = [];
    const rows = new Map();
    const animations = new Map();
    const motionQuery = typeof global.matchMedia === 'function' ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const reduceMotion = () => Boolean(motionQuery && motionQuery.matches);
    const effects = new Set();
    function effect(animation, id) {
      animation.id = id; effects.add(animation);
      animation.finished.catch(() => {}).then(() => effects.delete(animation));
      return animation;
    }
    function pulseRow(id) {
      const row = rows.get(id);
      if (reduceMotion() || !row || typeof row.animate !== 'function') return;
      effect(row.animate([
        {backgroundColor:'#3D3020', borderColor:'#FFC56D'},
        {backgroundColor:'#222325', borderColor:'#3B3C3E'}
      ], {duration:420, easing:'cubic-bezier(.2,.7,.2,1)'}), 'sort-position-confirmed');
    }

    function el(tag, className, text) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text != null) node.textContent = text;
      return node;
    }
    function listen(target, type, fn, settings) {
      target.addEventListener(type, fn, settings);
      off.push(() => target.removeEventListener(type, fn, settings));
    }
    function icon(name, size, extraClass) {
      const span = el('span', 'snapsort-icon' + (extraClass ? ' ' + extraClass : ''));
      span.setAttribute('aria-hidden', 'true');
      let markup = '';
      try {
        markup = typeof icons === 'function' ? icons(name, size || 24) : (icons && typeof icons === 'object' ? icons[name] : '');
      } catch (_) { /* Optional visual fallback. */ }
      if (typeof markup === 'string' && markup.trim().startsWith('<svg')) {
        span.innerHTML = markup;
        const svg = span.querySelector('svg');
        if (svg) { svg.setAttribute('focusable', 'false'); svg.setAttribute('aria-hidden', 'true'); }
      } else {
        span.textContent = name === 'arrow_back' ? '←' : name === 'keyboard_arrow_down' ? '⌄' : name === 'drag_handle' ? '≡' : name === 'check' ? '✓' : '○';
      }
      return span;
    }
    function button(className, label, glyph, size) {
      const b = el('button', className);
      b.type = 'button';
      if (glyph) b.appendChild(icon(glyph, size || 22));
      if (label) b.appendChild(el('span', '', label));
      return b;
    }
    function modified() { return current.some((id, index) => id !== initial[index]); }
    function say(message) { status.textContent = message; }
    function getScale() {
      const rect = list.getBoundingClientRect();
      return {
        rect,
        x: rect.width / (list.offsetWidth || rect.width || 1) || 1,
        y: rect.height / (list.offsetHeight || rect.height || 1) || 1
      };
    }
    function positions() {
      const result = new Map();
      rows.forEach((row, id) => { if (!drag || id !== drag.id || !drag.started) result.set(id, row.offsetTop); });
      return result;
    }
    function animateFrom(oldPositions, exceptId) {
      if (reduceMotion()) return;
      rows.forEach((row, id) => {
        if (id === exceptId || !oldPositions.has(id) || typeof row.animate !== 'function') return;
        const delta = oldPositions.get(id) - row.offsetTop;
        if (!delta) return;
        if (animations.has(id)) animations.get(id).cancel();
        const animation = row.animate([{ transform: `translateY(${delta}px)` }, { transform: 'translateY(0)' }], {
          duration: 190, easing: 'cubic-bezier(.2,.75,.2,1)'
        });
        animation.id = 'sort-row-reflow';
        animations.set(id, animation);
      });
    }
    function sync() {
      const changed = modified();
      root.dataset.modified = String(changed);
      root.dataset.order = current.join(',');
      saveLabel.textContent = changed ? '保存新顺序' : '保存';
      orderPreview.textContent = '当前：' + current.map(id => TOOLS[id].label).join('  →  ');
      feedback.textContent = changed ? '顺序已修改，保存后应用到工作台。' : '当前顺序与工作台一致。';
      current.forEach((id, index) => {
        const row = rows.get(id);
        row.dataset.index = String(index);
        row.setAttribute('aria-posinset', String(index + 1));
        row.setAttribute('aria-setsize', String(current.length));
        row.setAttribute('aria-label', `${TOOLS[id].label}，第${index + 1}位。可用上下方向键调整顺序。`);
        row.querySelector('[data-sort-position]').textContent = String(index + 1);
        row.querySelector('.snapsort-row-actions').classList.toggle('snapsort-actions-above', index >= current.length - 2);
        row.querySelector('[data-sort-up]').disabled = index === 0;
        row.querySelector('[data-sort-down]').disabled = index === current.length - 1;
        const handle = row.querySelector('[data-drag-handle]');
        handle.setAttribute('aria-label', `拖动${TOOLS[id].label}，当前第${index + 1}位；点按可显示上下移动按钮`);
      });
    }
    function renderOrder(animate) {
      const before = animate ? positions() : new Map();
      current.forEach(id => list.appendChild(rows.get(id)));
      sync();
      if (animate) animateFrom(before);
    }
    function focusRow(id) {
      try { rows.get(id).focus({ preventScroll: true }); } catch (_) { rows.get(id).focus(); }
    }
    function announcePosition(id) {
      say(`${TOOLS[id].label}已移到第${current.indexOf(id) + 1}位。${modified() ? '尚未保存。' : '已恢复原顺序。'}`);
    }
    function moveTo(id, destination) {
      if (drag || disposed) return;
      const from = current.indexOf(id);
      const to = Math.max(0, Math.min(current.length - 1, destination));
      if (from === to) { say(`${TOOLS[id].label}已经在${to === 0 ? '第一' : '最后一'}位。`); return; }
      closeActions();
      const next = current.slice();
      next.splice(from, 1); next.splice(to, 0, id);
      current = next;
      renderOrder(true);
      pulseRow(id);
      focusRow(id);
      announcePosition(id);
    }

    const root = el('section', 'snapsort-screen');
    root.setAttribute('data-sort-screen', '');
    root.setAttribute('aria-label', '自定义常用工具');
    const appbar = el('header', 'snapsort-appbar');
    const back = button('snapsort-icon-button snapsort-back', '', 'arrow_back');
    back.setAttribute('data-sort-back', ''); back.setAttribute('aria-label', '取消修改并返回');
    const title = el('h1', 'snapsort-title', '自定义常用工具');
    appbar.append(back, title);
    const content = el('main', 'snapsort-content');
    const help = el('p', 'snapsort-help', '按住右侧把手，上下拖动工具以调整顺序。');
    help.id = 'snapsort-help-' + Math.random().toString(36).slice(2, 8);
    const orderPreview = el('div', 'snapsort-order-preview');
    orderPreview.setAttribute('data-sort-preview', '');
    orderPreview.setAttribute('aria-label', '实时顺序预览');
    const sectionHead = el('div', 'snapsort-section-head');
    sectionHead.append(el('h2', '', '快捷栏顺序'), el('span', '', '5 项工具'));
    const list = el('div', 'snapsort-list');
    list.setAttribute('data-sort-list', ''); list.setAttribute('role', 'list'); list.setAttribute('aria-label', '快捷工具顺序');
    const feedback = el('p', 'snapsort-feedback');
    const status = el('p', 'snapsort-sr-only');
    status.setAttribute('data-sort-status', ''); status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite'); status.setAttribute('aria-atomic', 'true');
    content.append(help, orderPreview, sectionHead, list, feedback, status);
    const footer = el('footer', 'snapsort-footer');
    const cancel = button('snapsort-button snapsort-cancel', '取消'); cancel.setAttribute('data-sort-cancel', '');
    const save = button('snapsort-button snapsort-save', '', 'check', 20); save.setAttribute('data-sort-save', '');
    const saveLabel = el('span', '', '保存'); save.appendChild(saveLabel);
    footer.append(cancel, save);
    root.append(appbar, content, footer);

    DEFAULT_ORDER.forEach(id => {
      const row = el('div', 'snapsort-row');
      row.dataset.toolId = id; row.setAttribute('role', 'listitem'); row.tabIndex = 0; row.setAttribute('aria-describedby', help.id);
      const handle = button('snapsort-handle', '', 'drag_handle', 22); handle.dataset.dragHandle = id;
      handle.setAttribute('aria-expanded', 'false');
      const toolIcon = icon(TOOLS[id].icon, 24, 'snapsort-tool-icon');
      const text = el('div', 'snapsort-tool-text');
      const label = el('span', 'snapsort-tool-name', TOOLS[id].label);
      const position = el('span', 'snapsort-rank'); position.setAttribute('data-sort-position', ''); position.setAttribute('aria-hidden', 'true');
      text.append(label);
      const actions = el('div', 'snapsort-row-actions');
      actions.hidden = true; actions.id = help.id + '-actions-' + id;
      actions.setAttribute('role', 'group'); actions.setAttribute('aria-label', TOOLS[id].label + '的移动操作');
      handle.setAttribute('aria-controls', actions.id);
      const up = button('snapsort-move-button', '上移', 'keyboard_arrow_down', 19); up.dataset.sortUp = id; up.setAttribute('aria-label', `将${TOOLS[id].label}上移一位`); up.title = '上移'; up.querySelector('.snapsort-icon').classList.add('snapsort-arrow-up');
      const down = button('snapsort-move-button', '下移', 'keyboard_arrow_down', 19); down.dataset.sortDown = id; down.setAttribute('aria-label', `将${TOOLS[id].label}下移一位`); down.title = '下移';
      actions.append(up, down); row.append(position, toolIcon, text, handle, actions); rows.set(id, row);
      listen(up, 'click', () => moveTo(id, current.indexOf(id) - 1));
      listen(down, 'click', () => moveTo(id, current.indexOf(id) + 1));
      listen(handle, 'click', event => {
        if (event.detail === 0 && !drag) {
          if (menuId === id) closeActions(); else openActions(id);
        }
      });
      listen(row, 'keydown', event => {
        if (event.ctrlKey || event.metaKey || drag) return;
        if (event.target !== row && event.target !== handle && !event.altKey) return;
        let destination;
        if (event.key === 'ArrowUp') destination = current.indexOf(id) - 1;
        else if (event.key === 'ArrowDown') destination = current.indexOf(id) + 1;
        else if (event.key === 'Home') destination = 0;
        else if (event.key === 'End') destination = current.length - 1;
        else return;
        event.preventDefault(); moveTo(id, destination);
      });
      listen(handle, 'pointerdown', event => startPointer(event, id));
      listen(handle, 'lostpointercapture', event => {
        if (drag && event.pointerId === drag.pointerId) finishPointer(true);
      });
    });
    host.appendChild(root);
    renderOrder(false);

    function closeActions() {
      rows.forEach(row => {
        const actions = row.querySelector('.snapsort-row-actions');
        if (!actions.hidden && global.SnapMotion && typeof global.SnapMotion.exitNode === 'function') global.SnapMotion.exitNode(actions, {kind:'popover'});
        actions.hidden = true;
        row.querySelector('[data-drag-handle]').setAttribute('aria-expanded', 'false');
        row.classList.remove('snapsort-actions-open');
      });
      menuId = null;
    }
    function openActions(id) {
      closeActions(); menuId = id;
      const row = rows.get(id); const actions = row.querySelector('.snapsort-row-actions');
      actions.hidden = false;
      if (!reduceMotion() && typeof actions.animate === 'function') {
        const above = actions.classList.contains('snapsort-actions-above');
        effect(actions.animate([{opacity:0, transform:`translateY(${above ? 5 : -5}px) scale(.97)`},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:180,easing:'cubic-bezier(.2,.75,.2,1)'}),'sort-actions-enter');
      }
      row.classList.add('snapsort-actions-open');
      row.querySelector('[data-drag-handle]').setAttribute('aria-expanded', 'true');
      const first = [...actions.querySelectorAll('button')].find(b => !b.disabled);
      if (first) { try { first.focus({preventScroll:true}); } catch (_) { first.focus(); } }
      say(`${TOOLS[id].label}的移动按钮已展开，也可聚焦工具后使用上下方向键。`);
    }
    listen(root, 'pointerdown', event => {
      if (menuId && !event.target.closest('.snapsort-row-actions, [data-drag-handle]')) closeActions();
    });
    function startPointer(event, id) {
      if (disposed || drag || event.isPrimary === false || (event.pointerType === 'mouse' && event.button !== 0)) return;
      event.preventDefault();
      const wasMenuOpen = menuId === id; closeActions();
      const row = rows.get(id); const scale = getScale(); const rect = row.getBoundingClientRect();
      focusRow(id);
      drag = {
        id, row, handle: event.currentTarget, pointerId: event.pointerId,
        startX: event.clientX, startY: event.clientY, grabY: (event.clientY - rect.top) / scale.y,
        before: current.slice(), started: false, wasMenuOpen, originalStyle: row.getAttribute('style'),
        originalOverflow: content.style.overflowY, originalScrollBehavior: content.style.scrollBehavior,
        lastClientX: event.clientX, lastClientY: event.clientY, autoFrame: null, autoTime: 0,
        placeholder: null, localTop: row.offsetTop
      };
      try { drag.handle.setPointerCapture(event.pointerId); } catch (_) { /* Window listeners also support uncaptured pointers. */ }
    }
    function beginLift() {
      const d = drag;
      animations.forEach(animation => animation.cancel()); animations.clear();
      d.localTop = d.row.offsetTop;
      const placeholder = el('div', 'snapsort-placeholder');
      placeholder.setAttribute('aria-hidden', 'true'); placeholder.style.height = d.row.offsetHeight + 'px';
      list.insertBefore(placeholder, d.row); d.placeholder = placeholder;
      d.row.style.position = 'absolute'; d.row.style.left = '0'; d.row.style.top = '0';
      d.row.style.width = list.clientWidth + 'px'; d.row.style.height = placeholder.style.height;
      d.row.style.transform = `translate3d(0,${d.localTop}px,0) scale(${reduceMotion() ? 1 : 1.018})`;
      d.row.classList.add('snapsort-row-dragging'); root.classList.add('snapsort-is-dragging');
      content.style.overflowY = 'hidden'; content.style.scrollBehavior = 'auto'; d.started = true;
      d.autoFrame = global.requestAnimationFrame(autoScrollPointer);
      if (!reduceMotion() && typeof d.row.animate === 'function') {
        effect(d.row.animate([{filter:'brightness(1)',boxShadow:'0 2px 5px #0004'},{filter:'brightness(1.06)',boxShadow:'0 13px 28px #0009'}],{duration:170,easing:'ease-out'}),'sort-drag-lift');
      }
      say(`正在移动${TOOLS[d.id].label}。松开即可放置；按 Esc 可取消这次移动。`);
    }
    function movePointer(event) {
      const d = drag;
      if (!d || event.pointerId !== d.pointerId) return;
      event.preventDefault();
      d.lastClientX = event.clientX; d.lastClientY = event.clientY;
      if (!d.started) {
        if (Math.hypot(event.clientX - d.startX, event.clientY - d.startY) < 4) return;
        beginLift();
      }
      placeAtPointer(d);
    }
    function placeAtPointer(d) {
      if (drag !== d || !d.started) return;
      const scale = getScale();
      const pointerY = (d.lastClientY - scale.rect.top) / scale.y;
      const maxTop = Math.max(0, list.offsetHeight - d.row.offsetHeight);
      d.localTop = Math.max(0, Math.min(maxTop, pointerY - d.grabY));
      d.row.style.width = list.clientWidth + 'px';
      d.row.style.transform = `translate3d(0,${d.localTop}px,0) scale(${reduceMotion() ? 1 : 1.018})`;
      const others = current.filter(id => id !== d.id);
      let slot = others.findIndex(id => pointerY < rows.get(id).offsetTop + rows.get(id).offsetHeight / 2);
      if (slot < 0) slot = others.length;
      const next = others.slice(); next.splice(slot, 0, d.id);
      if (next.every((id, index) => id === current[index])) return;
      const before = positions();
      const anchor = others[slot] ? rows.get(others[slot]) : null;
      list.insertBefore(d.placeholder, anchor);
      current = next; sync(); animateFrom(before, d.id); announcePosition(d.id);
    }
    // Keep a captured finger over an edge to reach rows outside a short viewport.
    // Native panning stays locked while the same gesture drives this scroll loop.
    function autoScrollPointer(time) {
      const d = drag;
      if (!d || !d.started || disposed) return;
      d.autoFrame = null;
      const rect = content.getBoundingClientRect(), scale = getScale();
      const edge = Math.min(56 * scale.y, rect.height * .28);
      const elapsed = Math.min(32, Math.max(1, time - (d.autoTime || time - 16))) / 1000;
      d.autoTime = time;
      let strength = 0;
      if (edge > 0 && d.lastClientX >= rect.left - 24 * scale.x && d.lastClientX <= rect.right + 24 * scale.x) {
        if (d.lastClientY < rect.top + edge) strength = -Math.min(1, (rect.top + edge - d.lastClientY) / edge);
        else if (d.lastClientY > rect.bottom - edge) strength = Math.min(1, (d.lastClientY - rect.bottom + edge) / edge);
      }
      if (strength) {
        const before = content.scrollTop, max = Math.max(0, content.scrollHeight - content.clientHeight);
        content.scrollTop = Math.max(0, Math.min(max, before + Math.sign(strength) * strength * strength * 900 * elapsed));
        if (Math.abs(content.scrollTop - before) > .01) placeAtPointer(d);
      }
      if (drag === d && !disposed) d.autoFrame = global.requestAnimationFrame(autoScrollPointer);
    }
    function finishPointer(cancelled, quiet) {
      if (!drag) return;
      const d = drag; const before = positions();
      if (d.autoFrame != null) global.cancelAnimationFrame(d.autoFrame);
      drag = null; // Releasing capture can synchronously emit lostpointercapture.
      if (cancelled) current = d.before.slice();
      if (d.placeholder) d.placeholder.remove();
      if (d.originalStyle == null) d.row.removeAttribute('style'); else d.row.setAttribute('style', d.originalStyle);
      d.row.classList.remove('snapsort-row-dragging'); root.classList.remove('snapsort-is-dragging');
      content.style.overflowY = d.originalOverflow;
      content.style.scrollBehavior = d.originalScrollBehavior;
      current.forEach(id => list.appendChild(rows.get(id))); sync();
      animateFrom(before, d.id);
      if (d.started && !reduceMotion() && typeof d.row.animate === 'function') {
        const delta = d.localTop - d.row.offsetTop;
        const animation = d.row.animate([
          {transform:`translateY(${delta}px) scale(1.018)`},
          {transform:'translateY(0) scale(.995)',offset:.75},
          {transform:'translateY(0) scale(1)'}
        ], {duration:300,easing:'cubic-bezier(.18,.8,.25,1)'});
        animation.id='sort-drag-drop';
        animations.set(d.id, animation);
        if (!cancelled) pulseRow(d.id);
      }
      try { if (d.handle.hasPointerCapture(d.pointerId)) d.handle.releasePointerCapture(d.pointerId); } catch (_) { /* Already released by the browser. */ }
      if (!quiet) {
        focusRow(d.id);
        if (cancelled) say(`已取消移动${TOOLS[d.id].label}，顺序已恢复。`);
        else if (d.started) announcePosition(d.id);
        else if (!d.wasMenuOpen) openActions(d.id);
      }
    }
    listen(global, 'pointermove', movePointer, { passive: false });
    listen(global, 'pointerup', event => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      if (drag.started) movePointer(event);
      finishPointer(false);
    });
    listen(global, 'pointercancel', event => { if (drag && event.pointerId === drag.pointerId) finishPointer(true); });
    listen(global, 'blur', () => finishPointer(true));
    listen(root, 'keydown', event => {
      if (event.key !== 'Escape') return;
      if (drag) { event.preventDefault(); finishPointer(true); }
      else if (menuId) { event.preventDefault(); const id = menuId; closeActions(); focusRow(id); }
    });
    listen(root, 'wheel', event => { if (drag) event.preventDefault(); }, { passive: false });
    listen(root, 'touchmove', event => { if (drag) event.preventDefault(); }, { passive: false });
    function cancelScreen() {
      closeActions();
      finishPointer(true, true); current = initial.slice(); renderOrder(false);
      if (typeof onCancel === 'function') onCancel();
    }
    listen(back, 'click', cancelScreen); listen(cancel, 'click', cancelScreen);
    listen(save, 'click', () => {
      closeActions();
      finishPointer(false, true);
      if (typeof onSave === 'function') onSave(current.slice());
    });
    function cleanup() {
      if (disposed) return;
      finishPointer(true, true); disposed = true;
      off.splice(0).forEach(remove => remove());
      animations.forEach(animation => animation.cancel()); animations.clear();
      effects.forEach(animation => animation.cancel()); effects.clear();
      root.remove();
      if (mounted.get(host) === cleanup) mounted.delete(host);
    }
    if (motionQuery && typeof motionQuery.addEventListener === 'function') listen(motionQuery,'change',event=>{
      if (event.matches) { animations.forEach(a=>a.cancel()); effects.forEach(a=>a.cancel()); }
    });
    mounted.set(host, cleanup);
    return cleanup;
  };
})(window);
