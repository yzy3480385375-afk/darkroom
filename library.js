/* Local photo library: real file/camera import, IndexedDB blobs and per-photo edits. */
(function(global){
  'use strict';
  const DB_NAME='snapseed-darkroom-library-v1',DB_VERSION=1,MAX_FILE_BYTES=35*1024*1024;
  const builtins=[['room','窗边','今天 · 14:32'],['gallery','城市片段','昨天 · 17:20'],['cat','树荫下的小憩','11月28日 · 10:16'],['art','街角的色彩','11月27日 · 16:08'],['house','午后建筑','11月26日 · 13:45'],['ferry','渡轮时刻','11月25日 · 18:12'],['cafe','咖啡与光','11月24日 · 11:33'],['lake','湖畔漫步','11月23日 · 09:27'],['case','日常物件','11月22日 · 15:21']].map(([key,name,date],index)=>({id:'builtin:'+key,src:''+key+'.jpg',name,date,builtin:true,createdAt:0,builtinOrder:index}));
  const photos=new Map(builtins.map(photo=>[photo.id,photo])),edits=new Map(),listeners=new Set(),urls=new Set();
  let db=null,lastImportErrors=[],storage={persistent:false,mode:'memory',reason:null};
  const clone=value=>value===undefined?undefined:(typeof structuredClone==='function'?structuredClone(value):JSON.parse(JSON.stringify(value)));
  const safeName=value=>String(value||'照片').replace(/\.[a-z0-9]{2,5}$/i,'').replace(/[\u0000-\u001f]/g,'').trim().slice(0,80)||'照片';
  const id=()=>global.crypto?.randomUUID?'photo:'+global.crypto.randomUUID():'photo:'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  const publicPhoto=photo=>{if(!photo)return null;const {blob,...safe}=photo;return {...safe};};
  const list=()=>[...photos.values()].sort((a,b)=>a.builtin!==b.builtin?(a.builtin?1:-1):a.builtin?a.builtinOrder-b.builtinOrder:b.createdAt-a.createdAt).map(publicPhoto);
  const get=key=>publicPhoto(photos.get(key));
  const getEdits=key=>clone(edits.get(key));
  function emit(type,extra={}){const event={type,photos:list(),persistent:storage.persistent,...extra};listeners.forEach(listener=>{try{listener(event);}catch(error){console.warn('Library listener failed:',error);}});}
  function fallback(error){storage={persistent:false,mode:'memory',reason:error?.name||String(error||'StorageUnavailable')};if(db){try{db.close();}catch(_){}db=null;}emit('storage',{warning:'本次照片暂存在当前页面，本地存储暂时不可用。'});}
  function requestResult(request){return new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||new Error('本地存储读取失败'));});}
  function transaction(stores,work){
    if(!db)return Promise.resolve(false);
    return new Promise((resolve,reject)=>{
      const tx=db.transaction(stores,'readwrite');
      tx.oncomplete=()=>resolve(true);
      tx.onabort=tx.onerror=()=>reject(tx.error||new Error('本地存储写入失败'));
      work(tx);
      // Request the commit now, while the user still has this photo open.
      tx.commit?.();
    });
  }
  async function persist(stores,work){if(!db)return false;try{return await transaction(stores,work);}catch(error){fallback(error);return false;}}
  async function initialize(){
    if(!global.indexedDB){storage.reason='IndexedDBUnavailable';return false;}
    try{
      db=await new Promise((resolve,reject)=>{let finished=false;const opening=indexedDB.open(DB_NAME,DB_VERSION),timer=setTimeout(()=>{if(finished)return;finished=true;reject(new Error('StorageOpenTimeout'));},1800);
        opening.onupgradeneeded=()=>{const database=opening.result;if(!database.objectStoreNames.contains('photos'))database.createObjectStore('photos',{keyPath:'id'});if(!database.objectStoreNames.contains('edits'))database.createObjectStore('edits',{keyPath:'photoId'});};
        opening.onsuccess=()=>{if(finished){opening.result.close();return;}finished=true;clearTimeout(timer);resolve(opening.result);};opening.onerror=()=>{if(finished)return;finished=true;clearTimeout(timer);reject(opening.error||new Error('StorageOpenFailed'));};opening.onblocked=()=>{if(finished)return;finished=true;clearTimeout(timer);reject(new Error('StorageBlocked'));};});
      db.onversionchange=()=>{db?.close();db=null;storage={persistent:false,mode:'memory',reason:'VersionChanged'};emit('storage');};
      const tx=db.transaction(['photos','edits'],'readonly');
      const [savedPhotos,savedEdits]=await Promise.all([requestResult(tx.objectStore('photos').getAll()),requestResult(tx.objectStore('edits').getAll())]);
      for(const record of savedPhotos){
        if(record.removed&&photos.get(record.id)?.builtin){photos.delete(record.id);continue;}
        if(!(record.blob instanceof Blob)||!record.id)continue;
        const src=URL.createObjectURL(record.blob);urls.add(src);photos.set(record.id,{...record,src,builtin:false});
      }
      for(const record of savedEdits)if(record.photoId&&photos.has(record.photoId))edits.set(record.photoId,record.snapshot);
      storage={persistent:true,mode:'indexeddb',reason:null};emit('ready');return true;
    }catch(error){fallback(error);return false;}
  }
  const ready=initialize();
  function builtinId(value){const candidate=typeof value==='object'?value?.id||value?.src:value;if(typeof candidate!=='string')return null;if(photos.get(candidate)?.builtin)return candidate;const key=candidate.replace(/^builtin:/,'').replace(/^.*\//,'').replace(/\.(jpg|jpeg|png|webp)$/i,'');return photos.get('builtin:'+key)?.builtin?'builtin:'+key:null;}
  function selectBuiltin(value){return get(builtinId(value));}
  async function dimensions(blob){const src=URL.createObjectURL(blob);try{return await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve({width:image.naturalWidth,height:image.naturalHeight});image.onerror=()=>reject(new Error('无法读取这张照片，请选择 JPG、PNG 或浏览器可读取的图像。'));image.src=src;});}finally{URL.revokeObjectURL(src);}}
  async function importBlob(blob,name='照片',options={}){
    await ready;if(!(blob instanceof Blob)||!blob.size)throw new Error('照片文件为空。');if(blob.size>MAX_FILE_BYTES)throw new Error('单张照片请控制在 35 MB 以内。');
    if(blob.type&&!blob.type.startsWith('image/'))throw new Error('请选择图像文件。');
    const size=await dimensions(blob);if(!size.width||!size.height)throw new Error('照片尺寸无效。');if(size.width*size.height>80000000)throw new Error('照片分辨率过高，请先缩小到 8000 万像素以内。');
    const createdAt=Date.now(),photoId=id(),src=URL.createObjectURL(blob);urls.add(src);
    const record={id:photoId,name:safeName(name),date:options.date||'刚刚添加',builtin:false,createdAt,type:blob.type||'image/jpeg',size:blob.size,width:size.width,height:size.height,blob};
    const persisted=await persist(['photos'],tx=>tx.objectStore('photos').put(record));photos.set(photoId,{...record,src});const photo=get(photoId);emit('added',{photo,persisted});return photo;
  }
  async function importFiles(files){await ready;const input=Array.from(files||[]),added=[];lastImportErrors=[];for(const file of input){try{added.push(await importBlob(file,file.name||'导入照片'));}catch(error){lastImportErrors.push({name:file.name||'照片',message:error.message});}}if(!added.length&&lastImportErrors.length)throw new Error(lastImportErrors.map(item=>item.name+'：'+item.message).join('\n'));if(lastImportErrors.length)emit('import-warning',{errors:clone(lastImportErrors)});return added;}
  async function saveCopy(blob,name='照片'){return importBlob(blob,safeName(name).replace(/ · 编辑副本$/,'')+' · 编辑副本',{date:'刚刚保存'});}
  async function saveEdits(photoId,snapshot){await ready;if(!photos.has(photoId))return false;const saved=clone(snapshot);edits.set(photoId,saved);const persisted=await persist(['edits'],tx=>tx.objectStore('edits').put({photoId,snapshot:saved,updatedAt:Date.now()}));emit('edits',{photo:get(photoId),persisted});return persisted;}
  async function removePhoto(photoId){
    await ready;
    const photo=photos.get(photoId);
    if(!photo)return false;
    photos.delete(photoId);edits.delete(photoId);
    await persist(['photos','edits'],tx=>{
      const records=tx.objectStore('photos');
      // Samples ship with the app, so remember their removal across launches.
      if(photo.builtin)records.put({id:photoId,removed:true});
      else records.delete(photoId);
      tx.objectStore('edits').delete(photoId);
    });
    if(urls.delete(photo.src))URL.revokeObjectURL(photo.src);
    emit('removed',{photoId});
    return true;
  }
  function subscribe(listener){if(typeof listener!=='function')return()=>{};listeners.add(listener);return()=>listeners.delete(listener);}
  function pickFiles({camera=false,multiple=!camera}={}){return new Promise((resolve,reject)=>{const input=document.createElement('input');input.type='file';input.accept='image/*';input.multiple=Boolean(multiple);if(camera)input.setAttribute('capture','environment');Object.assign(input.style,{position:'fixed',width:'1px',height:'1px',opacity:'0',pointerEvents:'none',left:'-100px'});document.body.append(input);let settled=false,focusTimer;
      const clean=()=>{clearTimeout(focusTimer);global.removeEventListener('focus',focus);input.remove();};
      const finish=(value,error)=>{if(settled)return;settled=true;clean();error?reject(error):resolve(value);};
      const focus=()=>{focusTimer=setTimeout(()=>{if(!input.files?.length)finish([]);},750);};
      input.addEventListener('change',async()=>{if(!input.files?.length){finish([]);return;}try{finish(await importFiles(input.files));}catch(error){finish(null,error);}},{once:true});input.addEventListener('cancel',()=>finish([]),{once:true});global.addEventListener('focus',focus);try{input.click();}catch(error){finish(null,error);}});}
  function renderCamera(controls) { return global.SnapCamera.render(controls); }
  function mountCamera(root, callbacks) { return global.SnapCamera.mount(root, callbacks, {list, importBlob}); }
  global.SnapLibrary={ready,list,get,builtinId,selectBuiltin,importFiles,importBlob,saveCopy,saveEdits,getEdits,removePhoto,pickFiles,renderCamera,mountCamera,subscribe,getLastImportErrors:()=>clone(lastImportErrors),getStatus:()=>({...storage})};
  Object.defineProperty(global.SnapLibrary,'status',{get:()=>({...storage})});
})(window);
