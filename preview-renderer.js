/* The two preview sizes have independent queues so that settling a detailed
   frame cannot hold up the next gesture. Export still uses the original photo. */
(() => {
  'use strict';
  const api = window.SnapToolsEngine;
  const engineURL = document.querySelector('script[data-photo-engine]')?.src;
  let workerUnavailable = !window.Worker || !window.createImageBitmap || !window.OffscreenCanvas ||
    (!engineURL && (!api.createWorkerBlob || !window.URL?.createObjectURL));
  class PreviewLane {
    constructor(interactive) {
      this.interactive = interactive;
      this.tail = Promise.resolve();
      this.assets = new Map();
      this.cache = {};
      this.disabled = false;
      this.serial = 0;
    }
    async connect() {
      if (this.worker) return;
      let objectURL;
      try {
        if (!engineURL) objectURL = URL.createObjectURL(api.createWorkerBlob());
        const worker = new Worker(engineURL || objectURL);
        this.worker = worker;
        await new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error('预览线程启动超时')), 1800);
          worker.onmessage = ({data}) => {
            if (data.ready) { clearTimeout(timer); resolve(); return; }
            if (!this.pending || this.pending.id !== data.id) { data.bitmap?.close(); return; }
            const request = this.pending;
            this.pending = null;
            if (data.error) request.reject(new Error(data.error));
            else request.resolve(data.bitmap);
          };
          worker.onerror = worker.onmessageerror = event => {
            event.preventDefault?.();
            clearTimeout(timer);
            const error = new Error('当前环境无法使用后台预览');
            this.disabled = true;
            this.pending?.reject(error);
            this.pending = null;
            reject(error);
          };
        });
      } catch (error) {
        // Both lanes run the same script and share the host's Worker policy.
        workerUnavailable = true;
        throw error;
      } finally {
        if (objectURL) URL.revokeObjectURL(objectURL);
      }
    }
    async register(slot, src, size) {
      const old = this.assets.get(slot);
      if (old && old.src === src && old.size === size) return old.key;
      if (old) {
        this.worker.postMessage({type:'forget',key:old.key});
        this.assets.delete(slot);
      }
      if (!src) return '';
      const image = await api.loadImage(src);
      let source = image;
      const longest = Math.max(image.naturalWidth, image.naturalHeight);
      // Perform the same initial resize as the export engine, once per photo.
      if (size > 0 && longest > size) {
        source = document.createElement('canvas');
        source.width = Math.max(1,Math.round(image.naturalWidth * size / longest));
        source.height = Math.max(1,Math.round(image.naturalHeight * size / longest));
        source.getContext('2d',{willReadFrequently:true}).drawImage(image,0,0,source.width,source.height);
      }
      const bitmap = await createImageBitmap(source);
      const key = slot + (++this.serial);
      try { this.worker.postMessage({type:'register',key,bitmap},[bitmap]); }
      catch (error) { bitmap.close(); throw error; }
      this.assets.set(slot,{src,size,key});
      return key;
    }
    render(snapshot, options, signal) {
      const task = this.tail.then(async () => {
        if (signal.aborted) return null;
        if (!this.disabled && (this.worker || !workerUnavailable)) {
          try {
            await this.connect();
            const overlay = snapshot.fx?.doubleExposure;
            const sourceKey = await this.register('photo', snapshot.photo.src, options.maxSize);
            const overlayKey = await this.register('overlay', overlay?.imageSrc, 0);
            if (signal.aborted) return null;
            if (this.disabled) throw new Error('后台预览不可用');
            const state = {...snapshot,photo:{src:sourceKey}};
            if (overlay?.imageSrc) state.fx = {...snapshot.fx,doubleExposure:{...overlay,imageSrc:overlayKey}};
            const id = ++this.serial;
            const result = await new Promise((resolve,reject) => {
              this.pending = {id,resolve,reject};
              this.worker.postMessage({id,state,size:options.maxSize,activeTool:options.activeTool});
            });
            if (signal.aborted) { result.close(); return null; }
            return result;
          } catch (error) {
            this.worker?.terminate();
            this.worker = null;
            this.pending = null;
            this.assets.clear();
            this.disabled = true;
          }
        }
        if (signal.aborted) return null;
        const maxSize = Math.min(options.maxSize, options.fallbackSize || options.maxSize);
        try {
          const result = await api.render(snapshot,{...options,maxSize,previewCache:this.cache,previewSignal:this.interactive ? undefined : signal});
          return signal.aborted ? null : result;
        } catch (error) {
          if (signal.aborted) return null;
          throw error;
        }
      });
      this.tail = task.then(() => {}, () => {});
      return task;
    }
  }
  const live = new PreviewLane(true), settled = new PreviewLane(false);
  window.SnapPreview = {
    get mainThreadOnly() {
      return workerUnavailable || (live.disabled && settled.disabled);
    },
    render(snapshot,options,interactive,signal) {
      return (interactive ? live : settled).render(snapshot,options,signal);
    }
  };
})();
