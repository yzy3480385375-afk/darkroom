/* Real, deterministic Canvas processing shared by the preview and exported file.
   Face/geometry tools are manual controls. This module does not perform detection. */
(function installPhotoEngine(global){
  'use strict';
  const range=(key,label,min,max,value,unit='',step=.1)=>({key,label,type:'range',min,max,value,unit,step});
  // Relative adjustment controls retain their existing physical domain in saved edits.
  const relativeRange=(key,label,limit,value=0)=>({...range(key,label,-limit,limit,value),control:{min:-100,max:100,step:.1,unit:'%'}});
  const select=(key,label,value,options)=>({key,label,type:'select',value,options:options.map(([value,label])=>({value,label}))});
  const text=(key,label,value)=>({key,label,type:'text',value});
  const color=(key,label,value)=>({key,label,type:'color',value});
  const hidden=(key,value)=>({key,type:'hidden',value});
  const C=(id,name,group,section,icon,params,hint='',legacy)=>({id,name,group,section,icon,params,hint,legacy});
  const catalog=[
    C('auto','自动调整','优化','光线与细节','auto_fix_high',[],'按照片整体亮度、对比度和色彩进行增强。','auto'),
    C('adjust','调整','优化','光线与细节','tune',[],'调整亮度、对比度、饱和度和暖色调。','manual'),
    C('details','突出细节','优化','光线与细节','details',[range('amount','细节强度',0,100,30,'%')],'增强边缘及局部纹理。'),
    C('dehaze','去雾','优化','光线与细节','dehaze',[range('amount','去雾强度',-100,100,25,'%')],'调整灰雾、层次与色彩密度。'),
    C('tone','色调','优化','光线与细节','contrast',[range('shadows','阴影',-100,100,15),range('highlights','高光',-100,100,-10)],'分别控制较暗及较亮区域。'),
    C('curves','曲线','优化','色彩控制','timeline',[range('shadows','暗部控制',-100,100,0),range('midtones','中间调',-100,100,15),range('highlights','亮部控制',-100,100,0)],'用三个控制点改变明暗曲线。'),
    C('whiteBalance','白平衡','优化','色彩控制','thermostat',[range('temperature','色温',-100,100,0),range('tint','色调',-100,100,0)],'手动平衡冷暖与绿洋红色偏。'),
    C('color','颜色','优化','色彩控制','palette',[range('hue','色相',-180,180,0,'°'),range('saturation','鲜艳度',-100,100,15,'%')],'整体旋转色相并控制色彩浓度。'),
    C('grading','调色','优化','色彩控制','palette',[range('shadowsHue','阴影色相',0,360,210,'°'),range('highlightsHue','高光色相',0,360,40,'°'),range('amount','染色强度',0,100,25,'%')],'为暗部和亮部加入不同色彩。'),
    C('lensBlur','镜头模糊','优化','局部与景深','blur_on',[range('amount','模糊强度',0,100,35,'%'),range('radius','清晰范围',8,90,35,'%'),range('x','焦点左右',0,100,50,'%'),range('y','焦点上下',0,100,50,'%')],'手动选择清晰中心，柔化周围区域。'),
    C('vignette','晕影','优化','局部与景深','vignette',[range('amount','边缘明暗',-100,100,35),range('radius','中心范围',20,100,65,'%')],'正值压暗边缘，负值提亮边缘。'),
    C('local','局部','优化','局部与景深','center_focus_strong',[],'轻点照片选定位置，调整附近区域亮度。','local'),
    C('brush','画笔','修复','局部与修复','brush',[range('amount','涂抹曝光',-100,100,35),range('size','画笔大小',2,35,12,'%'),hidden('points',[])],'在照片上拖动画笔，局部提亮或压暗。'),
    C('heal','修复','修复','局部与修复','healing',[],'轻点小区域，使用周围像素进行柔和修补。','heal'),
    C('portrait','美颜','修复','人像手动控制','portrait',[range('smooth','柔肤强度',0,100,35,'%'),range('brighten','区域明暗',-100,100,10,'%'),range('radius','处理范围',10,65,35,'%'),range('x','区域左右',0,100,50,'%'),range('y','区域上下',0,100,45,'%')],'手动定位柔肤区域；不使用人脸识别。'),
    C('crop','剪裁','修复','构图与几何','crop',[],'选择比例后居中保留画面。','crop'),
    C('rotate','旋转','修复','构图与几何','rotate_right',[],'按 90° 顺时针旋转照片。','rotate'),
    C('perspective','透视','修复','构图与几何','open_with',[relativeRange('horizontal','水平透视',40),relativeRange('vertical','垂直透视',40)],'以 0% 为原始投影，双向调整透视；空余边缘以暗房底色填充。'),
    C('expand','展开','修复','构图与几何','unfold_more',[range('amount','扩展边缘',0,50,15,'%'),select('mode','边缘填充','edge',[['edge','边缘延展'],['blur','模糊扩边'],['solid','纯色']]),color('color','填充颜色','#151617')],'延展或模糊现有边缘；不生成新景物。'),
    C('headPose','头部姿势','修复','人像手动控制','center_focus_weak',[relativeRange('horizontal','左右形变',30),relativeRange('vertical','上下形变',30),range('radius','形变范围',12,65,35,'%'),range('x','中心左右',0,100,50,'%'),range('y','中心上下',0,100,42,'%')],'以 0% 为原始形状，手动定位并双向形变；不识别人脸。'),
    C('grain','粗粒胶片','样式','胶片与质感','grain',[range('amount','颗粒强度',0,100,35,'%'),range('size','颗粒大小',1,8,3)],'加入固定种子的胶片颗粒。'),
    C('glow','泛光','样式','光线效果','wb_sunny',[range('amount','泛光强度',0,100,30,'%'),range('radius','扩散范围',1,100,35,'%')],'柔化明亮区域并产生漫射光。'),
    C('halation','胶片光晕','样式','光线效果','filter_tilt_shift',[range('amount','红晕强度',0,100,35,'%'),range('threshold','高光门槛',20,95,65,'%')],'在高光附近加入暖红色胶片溢光。'),
    C('aberration','色差','样式','光线效果','filter',[range('amount','通道偏移',-100,100,25),range('angle','偏移方向',0,360,0,'°')],'将红蓝色通道沿选定方向轻微错开。'),
    C('motionBlur','运动模糊','样式','光线效果','speed',[range('amount','拖影长度',0,100,25,'%'),range('angle','运动方向',0,360,0,'°')],'沿指定方向叠加连续采样产生拖影。'),
    C('glamour','光晕','样式','光线效果','auto_awesome',[range('amount','柔光强度',0,100,35,'%'),range('warmth','柔光暖度',-100,100,20)],'叠加柔焦光线，适度控制暖色氛围。'),
    C('drama','戏剧','样式','风格与影调','bolt',[range('amount','戏剧强度',0,100,45,'%'),range('saturation','色彩浓度',-100,100,-20)],'强化局部反差，压缩高光并提升纹理。'),
    C('vintage','怀旧','样式','胶片与质感','gradient',[range('amount','怀旧强度',0,100,55,'%'),range('fade','褪色程度',0,100,25,'%')],'暖调、褪色和柔和暗角构成怀旧色彩。'),
    C('retro','复古','样式','胶片与质感','filter_vintage',[range('amount','复古强度',0,100,50,'%'),range('leak','漏光强度',0,100,25,'%')],'青蓝暗部与暖色漏光形成复古胶片感。'),
    C('mono','黑白','样式','风格与影调','filter_b_and_w',[range('amount','黑白强度',0,100,100,'%'),range('contrast','反差',-100,100,15)],'按亮度转换黑白，可保留部分原色。'),
    C('noir','黑白电影','样式','风格与影调','movie_filter',[range('amount','电影反差',0,100,55,'%'),range('grain','胶片颗粒',0,100,20,'%')],'冷黑白、深反差与细颗粒的电影影调。'),
    C('grunge','斑驳','样式','胶片与质感','texture',[range('amount','斑驳强度',0,100,35,'%'),range('texture','纹理尺度',1,10,4)],'固定纹理、细小划痕和旧纸色彩。'),
    C('hdr','HDR 景观','样式','风格与影调','hdr_on',[range('amount','HDR 强度',0,100,40,'%'),range('saturation','饱和度',-100,100,10)],'使用局部反差及明暗压缩增强层次。'),
    C('doubleExposure','双重曝光','样式','叠加与排版','filter_none',[hidden('imageSrc',''),range('amount','叠加强度',0,100,50,'%'),select('mode','混合方式','screen',[['screen','滤色'],['multiply','正片叠底'],['source-over','普通叠加']])],'选择第二张照片后，控制混合方式和透明度。'),
    C('frame','相框','样式','叠加与排版','filter_frames',[range('width','相框宽度',0,20,5,'%'),color('color','相框颜色','#F4F1E8'),select('style','相框样式','plain',[['plain','简洁边框'],['inset','双线边框'],['instant','留白相纸']])],'为输出图像增加真实边框与留白。'),
    C('text','文字','样式','叠加与排版','text_fields',[text('text','文字内容','周末光影'),range('size','文字大小',2,18,7,'%'),range('x','水平位置',0,100,50,'%'),range('y','垂直位置',0,100,82,'%'),color('color','文字颜色','#F4F1E8'),range('opacity','文字透明度',0,100,100,'%')],'将输入文字绘制进照片，导出后保留。')
  ];
  const byId=new Map(catalog.map(t=>[t.id,t]));
  const clamp=(v,lo=0,hi=255)=>Math.max(lo,Math.min(hi,Number(v)||0));
  const number=(obj,key,otherwise=0)=>Number.isFinite(Number(obj&&obj[key]))?Number(obj[key]):otherwise;
  const clone=v=>typeof structuredClone==='function'?structuredClone(v):JSON.parse(JSON.stringify(v));
  const defaultsFor=id=>Object.fromEntries((byId.get(id)?.params||[]).map(p=>[p.key,clone(p.value)]));
  function ensureState(state){
    const key=state.photo?.src||'';
    if(state._fxSource!==key){if(state._fxSource!==undefined){state.fx={};state.fxOrder=[];}state._fxSource=key;}
    if(!state.fx||typeof state.fx!=='object')state.fx={};
    if(!Array.isArray(state.fxOrder))state.fxOrder=[];
    state.fxOrder=[...new Set(state.fxOrder.filter(id=>byId.has(id)&&!byId.get(id).legacy))];
    return state;
  }
  const imageCache=new Map();
  const inWorker = typeof document === 'undefined';
  function loadImage(src){
    if(!src)return Promise.reject(new Error('请选择图像'));
    if(imageCache.has(src))return imageCache.get(src);
    if (inWorker) return Promise.reject(new Error('预览照片尚未准备好'));
    const promise=new Promise((resolve,reject)=>{const image=new Image();image.decoding='async';image.onload=()=>resolve(image);image.onerror=()=>{imageCache.delete(src);reject(new Error('无法读取图像'));};image.src=src;if(image.complete&&image.naturalWidth)resolve(image);});
    imageCache.set(src,promise);if(imageCache.size>24)imageCache.delete(imageCache.keys().next().value);return promise;
  }
  function canvas(w,h){
    const width=Math.max(1,Math.round(w)),height=Math.max(1,Math.round(h));
    if (inWorker) return new OffscreenCanvas(width,height);
    const c=document.createElement('canvas');c.width=width;c.height=height;return c;
  }
  const context=c=>c.getContext('2d',{willReadFrequently:true});
  function copy(src){const c=canvas(src.width,src.height);context(c).drawImage(src,0,0);return c;}
  let nativeFilters;
  function supportsCanvasFilters() {
    if (nativeFilters !== undefined) return nativeFilters;
    const probe = context(canvas(1, 1));
    nativeFilters = false;
    if (typeof probe.filter !== 'string') return false;
    probe.fillStyle = '#fff';
    probe.filter = 'brightness(0)';
    probe.fillRect(0, 0, 1, 1);
    nativeFilters = probe.getImageData(0, 0, 1, 1).data[0] === 0;
    return nativeFilters;
  }

  const identityColor = [1,0,0,0, 0,1,0,0, 0,0,1,0];
  function colorTransform(name, value) {
    if (name === 'brightness' || name === 'contrast') {
      const offset = name === 'contrast' ? (1 - value) * 127.5 : 0;
      return [value,0,0,offset, 0,value,0,offset, 0,0,value,offset];
    }
    if (name === 'saturate' || name === 'grayscale') {
      const s = name === 'saturate' ? value : 1 - value;
      const r = .213*(1-s), g = .715*(1-s), b = .072*(1-s);
      return [r+s,g,b,0, r,g+s,b,0, r,g,b+s,0];
    }
    if (name === 'sepia') {
      const matrix = [.393,.769,.189,0, .349,.686,.168,0, .272,.534,.131,0];
      return matrix.map((coefficient, i) => mix(identityColor[i], coefficient, value));
    }
    if (name === 'hue-rotate') {
      const c = Math.cos(value*Math.PI/180), s = Math.sin(value*Math.PI/180);
      return [
        .213+.787*c-.213*s, .715-.715*c-.715*s, .072-.072*c+.928*s, 0,
        .213-.213*c+.143*s, .715+.285*c+.14*s, .072-.072*c-.283*s, 0,
        .213-.213*c-.787*s, .715-.715*c+.715*s, .072+.928*c+.072*s, 0
      ];
    }
    throw new Error('不支持的照片滤镜：'+name);
  }
  function combineColor(first, next) {
    const result = new Array(12);
    for (let row = 0; row < 12; row += 4) {
      for (let col = 0; col < 4; col++) {
        result[row + col] = next[row]*first[col] + next[row+1]*first[4+col] + next[row+2]*first[8+col] + (col === 3 ? next[row+3] : 0);
      }
    }
    return result;
  }

  // A moving sum keeps wide blurs linear in the number of pixels.
  function boxBlurPass(input, output, width, height, radius, horizontal) {
    const length = horizontal ? width : height;
    const lines = horizontal ? height : width;
    const step = horizontal ? 4 : width*4;
    const window = 2*radius + 1;
    for (let line = 0; line < lines; line++) {
      const base = horizontal ? line*width*4 : line*4;
      let r=0, g=0, b=0, a=0;
      for (let x = -radius; x <= radius; x++) {
        const i = base + Math.max(0, Math.min(length - 1, x))*step;
        r+=input[i]; g+=input[i+1]; b+=input[i+2]; a+=input[i+3];
      }
      for (let x = 0; x < length; x++) {
        const i = base + x*step;
        output[i]=r/window; output[i+1]=g/window; output[i+2]=b/window; output[i+3]=a/window;
        const add = base + Math.min(length-1, x+radius+1)*step;
        const remove = base + Math.max(0, x-radius)*step;
        r+=input[add]-input[remove]; g+=input[add+1]-input[remove+1]; b+=input[add+2]-input[remove+2]; a+=input[add+3]-input[remove+3];
      }
    }
  }
  function softwareBlur(out, sigma) {
    if (sigma < .3) return out;
    const radius = Math.max(1, Math.round(sigma * 1.12));
    return pixels(out, (data, w, h) => {
      const scratch = new Uint8ClampedArray(data.length);
      for (let pass = 0; pass < 2; pass++) {
        boxBlurPass(data, scratch, w, h, radius, true);
        boxBlurPass(scratch, data, w, h, radius, false);
      }
    });
  }
  function filtered(src, filter) {
    const out = canvas(src.width, src.height), ctx = context(out);
    if (supportsCanvasFilters()) {
      ctx.save();
      ctx.filter = filter;
      ctx.drawImage(src, 0, 0);
      ctx.restore();
      return out;
    }
    ctx.drawImage(src, 0, 0);
    // The edit pipeline uses a blur alone, or a chain of color operations.
    if (filter.startsWith('blur(')) return softwareBlur(out, parseFloat(filter.slice(5)));
    let matrix = identityColor;
    for (const match of filter.matchAll(/([a-z-]+)\(([^)]*)\)/g)) {
      matrix = combineColor(matrix, colorTransform(match[1], parseFloat(match[2])));
    }
    if (matrix.every((coefficient, i) => Math.abs(coefficient - identityColor[i]) < 1e-9)) return out;
    return pixels(out, data => {
      for (let i = 0; i < data.length; i += 4) {
        const r=data[i], g=data[i+1], b=data[i+2];
        data[i]=r*matrix[0]+g*matrix[1]+b*matrix[2]+matrix[3];
        data[i+1]=r*matrix[4]+g*matrix[5]+b*matrix[6]+matrix[7];
        data[i+2]=r*matrix[8]+g*matrix[9]+b*matrix[10]+matrix[11];
      }
    });
  }
  function pixels(src,fn){const ctx=context(src),image=ctx.getImageData(0,0,src.width,src.height);fn(image.data,src.width,src.height);ctx.putImageData(image,0,0);return src;}
  const luma=(r,g,b)=>(r*.2126+g*.7152+b*.0722);
  function mix(a,b,t){return a+(b-a)*t;}
  function noise(x,y,seed=17){let n=(Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(seed,1274126177))>>>0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
  function hslRgb(h,s,l){h=((h%360)+360)%360/360;const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;const c=t=>{if(t<0)t++;if(t>1)t--;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};return s===0?[l*255,l*255,l*255]:[c(h+1/3)*255,c(h)*255,c(h-1/3)*255];}
  function rgbHsl(r,g,b){r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;let h=0,s=0;if(d){s=l>.5?d/(2-max-min):d/(max+min);h=max===r?(g-b)/d+(g<b?6:0):max===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return[h,s,l];}
  async function processRows(height, checkpoint, process) {
    if (!checkpoint) { process(0,height); return; }
    for (let start=0;start<height;start+=4) {
      const pause=checkpoint();
      if (pause) await pause;
      process(start,Math.min(height,start+4));
    }
  }
  async function adjustColor(src,params,checkpoint) {
    const w=src.width,h=src.height,ctx=context(src),image=ctx.getImageData(0,0,w,h),data=image.data;
    const hue=number(params,'hue'),saturation=1+number(params,'saturation')/100;
    await processRows(h,checkpoint,(start,end)=>{
      for(let i=start*w*4;i<end*w*4;i+=4){
        const hsl=rgbHsl(data[i],data[i+1],data[i+2]);
        const rgb=hslRgb(hsl[0]+hue,clamp(hsl[1]*saturation,0,1),hsl[2]);
        for(let channel=0;channel<3;channel++)data[i+channel]=rgb[channel];
      }
    });
    ctx.putImageData(image,0,0);
    return src;
  }
  function amountNoise(src,amount,size=3,seed=17){if(!amount)return src;return pixels(src,(d,w,h)=>{const cell=Math.max(1,size)*Math.max(w,h)/768;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,n=(noise(Math.floor(x/cell),Math.floor(y/cell),seed)-.5)*amount*.95;d[i]+=n;d[i+1]+=n;d[i+2]+=n;}});}
  function unsharp(src,amount,radius){if(!amount)return src;const blur=filtered(src,`blur(${Math.max(.4,radius)}px)`),b=context(blur).getImageData(0,0,src.width,src.height).data;return pixels(src,d=>{for(let i=0;i<d.length;i+=4){d[i]+=amount*(d[i]-b[i]);d[i+1]+=amount*(d[i+1]-b[i+1]);d[i+2]+=amount*(d[i+2]-b[i+2]);}});}
  function radial(src,p,kind){const sharp=context(src).getImageData(0,0,src.width,src.height),blur=kind==='portrait'||kind==='lensBlur'?context(filtered(src,`blur(${Math.max(.1,Math.min(src.width,src.height)*(kind==='portrait'?.014:number(p,'amount')*.0007))}px)`)).getImageData(0,0,src.width,src.height).data:null;const d=sharp.data,w=src.width,h=src.height,cx=number(p,'x',50)/100*w,cy=number(p,'y',50)/100*h,r=Math.max(1,number(p,'radius',35)/100*Math.min(w,h));
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,dist=Math.hypot(x-cx,y-cy),inside=Math.max(0,1-dist/r),feather=inside*inside*(3-2*inside);if(kind==='lensBlur'){const t=clamp((dist-r*.68)/(r*.7),0,1);for(let c=0;c<3;c++)d[i+c]=mix(d[i+c],blur[i+c],t);}else if(kind==='portrait'){const t=feather*number(p,'smooth')/100*.82,light=number(p,'brighten')*.28*feather;for(let c=0;c<3;c++)d[i+c]=mix(d[i+c],blur[i+c],t)+light;}else{const gain=number(p,'amount')/100*.8*feather;for(let c=0;c<3;c++)d[i+c]*=1+gain;}}
    context(src).putImageData(sharp,0,0);return src;
  }
  function vignette(src,amount,radius=65){if(!amount)return src;return pixels(src,(d,w,h)=>{const r=radius/100*.65;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const distance=Math.hypot((x/w-.5)*1.25,(y/h-.5)*1.25),t=clamp((distance-r)/(1-r),0,1);const gain=1-t*t*amount/100*.85,i=(y*w+x)*4;for(let k=0;k<3;k++)d[i+k]*=gain;}});}
  function sample(d,w,h,x,y,c){x=clamp(x,0,w-1);y=clamp(y,0,h-1);const x0=Math.floor(x),y0=Math.floor(y),x1=Math.min(w-1,x0+1),y1=Math.min(h-1,y0+1),dx=x-x0,dy=y-y0;return mix(mix(d[(y0*w+x0)*4+c],d[(y0*w+x1)*4+c],dx),mix(d[(y1*w+x0)*4+c],d[(y1*w+x1)*4+c],dx),dy);}
  // Bilinear sample coordinates depend only on one axis and the position
  // along the motion trail. Reuse them for every pixel and all three channels.
  function motionOffsets(length, displacement, stride) {
    const taps = 11, count = length*taps;
    const lower = new Uint32Array(count), upper = new Uint32Array(count), fraction = new Float64Array(count);
    for (let pos = 0; pos < length; pos++) {
      for (let tap = 0; tap < taps; tap++) {
        const index = pos*taps+tap;
        const point = Math.max(0, Math.min(length-1, pos+displacement*(tap-5)/10));
        const floor = Math.floor(point);
        lower[index] = floor*stride;
        upper[index] = Math.min(length-1, floor+1)*stride;
        fraction[index] = point-floor;
      }
    }
    return {lower, upper, fraction};
  }
  async function motionBlur(src, params, checkpoint) {
    const w=src.width, h=src.height;
    const distance = number(params,'amount')/100*Math.min(w,h)*.09;
    if (!distance) return src;
    const angle = number(params,'angle')*Math.PI/180;
    const xs=motionOffsets(w,Math.cos(angle)*distance,4);
    const ys=motionOffsets(h,Math.sin(angle)*distance,w*4);
    const ctx=context(src), result=ctx.getImageData(0,0,w,h);
    const input=result.data.slice(), data=result.data;
    for (let y=0; y<h; y++) {
      if (checkpoint && y%4===0) {
        const pause=checkpoint();
        if (pause) await pause;
      }
      const yStart=y*11;
      for (let x=0; x<w; x++) {
        let red=0, green=0, blue=0;
        const xStart=x*11;
        for (let tap=0; tap<11; tap++) {
          const ix=xStart+tap, iy=yStart+tap;
          const top=ys.lower[iy], bottom=ys.upper[iy], left=xs.lower[ix], right=xs.upper[ix];
          const tl=top+left, tr=top+right, bl=bottom+left, br=bottom+right;
          const dx=xs.fraction[ix], dy=ys.fraction[iy];
          red+=mix(mix(input[tl],input[tr],dx),mix(input[bl],input[br],dx),dy);
          green+=mix(mix(input[tl+1],input[tr+1],dx),mix(input[bl+1],input[br+1],dx),dy);
          blue+=mix(mix(input[tl+2],input[tr+2],dx),mix(input[bl+2],input[br+2],dx),dy);
        }
        const i=(y*w+x)*4;
        data[i]=red/11; data[i+1]=green/11; data[i+2]=blue/11;
      }
    }
    ctx.putImageData(result,0,0);
    return src;
  }
  async function warp(src,mapper,checkpoint) {
    const w=src.width,h=src.height,source=context(src).getImageData(0,0,w,h).data;
    const out=canvas(w,h),ctx=context(out);
    ctx.fillStyle='#151617';ctx.fillRect(0,0,w,h);
    const image=ctx.getImageData(0,0,w,h),data=image.data;
    await processRows(h,checkpoint,(start,end)=>{
      for(let y=start;y<end;y++)for(let x=0;x<w;x++){
        const [xx,yy]=mapper(x,y,w,h),i=(y*w+x)*4;
        if(xx<0||xx>w-1||yy<0||yy>h-1)continue;
        for(let c=0;c<4;c++)data[i+c]=sample(source,w,h,xx,yy,c);
      }
    });
    ctx.putImageData(image,0,0);
    return out;
  }
  function perspective(src,p,checkpoint){const h=number(p,'horizontal')/100,v=number(p,'vertical')/100;if(!h&&!v)return src;const a=h*.35,b=v*.15,c=h*.2,d=v*.2,det=1-a*b;return warp(src,(x,y,w,hh)=>{const X=x/(w-1)*2-1,Y=y/(hh-1)*2-1;const denominator=det+(b*d-c)*X+(a*c-d)*Y;if(Math.abs(denominator)<.001)return[-1,-1];return[((X-a*Y)/denominator+1)*(w-1)/2,((Y-b*X)/denominator+1)*(hh-1)/2];},checkpoint);}
  function expand(src,p){const margin=Math.round(Math.min(src.width,src.height)*number(p,'amount')/100);if(!margin)return src;const out=canvas(src.width+margin*2,src.height+margin*2),ctx=context(out);ctx.fillStyle=p.color||'#151617';ctx.fillRect(0,0,out.width,out.height);if(p.mode==='blur'){const spread=canvas(out.width,out.height);context(spread).drawImage(src,-margin*.2,-margin*.2,out.width+margin*.4,out.height+margin*.4);ctx.drawImage(filtered(spread,`blur(${Math.max(2,margin*.25)}px)`),0,0);}else if(p.mode!=='solid'){ctx.drawImage(src,0,0,src.width,1,margin,0,src.width,margin);ctx.drawImage(src,0,src.height-1,src.width,1,margin,margin+src.height,src.width,margin);ctx.drawImage(src,0,0,1,src.height,0,margin,margin,src.height);ctx.drawImage(src,src.width-1,0,1,src.height,margin+src.width,margin,margin,src.height);for(const [sx,sy,dx,dy] of [[0,0,0,0],[src.width-1,0,src.width+margin,0],[0,src.height-1,0,src.height+margin],[src.width-1,src.height-1,src.width+margin,src.height+margin]])ctx.drawImage(src,sx,sy,1,1,dx,dy,margin,margin);}
    ctx.drawImage(src,margin,margin);return out;}
  function headPose(src,p,checkpoint){const horizontal=number(p,'horizontal'),vertical=number(p,'vertical');if(!horizontal&&!vertical)return src;const cx=number(p,'x',50)/100*src.width,cy=number(p,'y',42)/100*src.height,r=Math.min(src.width,src.height)*number(p,'radius',35)/100;return warp(src,(x,y)=>{const q=Math.max(0,1-Math.hypot(x-cx,y-cy)/r),f=q*q*(3-2*q);return[x-horizontal/100*r*.7*f,y-vertical/100*r*.7*f];},checkpoint);}
  function legacyGeometry(src,state){let out=src;const ratio={'1:1':1,'4:3':4/3,'16:9':16/9,'3:2':3/2}[state.crop];if(ratio){let w=out.width,h=out.height;if(w/h>ratio)w=h*ratio;else h=w/ratio;const c=canvas(w,h);context(c).drawImage(out,(out.width-w)/2,(out.height-h)/2,w,h,0,0,c.width,c.height);out=c;}
    const rotation=((number(state,'rotation')%360)+360)%360;if(rotation){const turn=rotation%180!==0,c=canvas(turn?out.height:out.width,turn?out.width:out.height),ctx=context(c);ctx.save();ctx.translate(c.width/2,c.height/2);ctx.rotate(rotation*Math.PI/180);ctx.drawImage(out,-out.width/2,-out.height/2);ctx.restore();out=c;}return out;}
  function baseFilter(state){return `brightness(${Math.max(.1,1+number(state,'brightness')/200+(state.autoApplied?number(state,'auto',50)*.0012:0))}) contrast(${Math.max(.1,1+number(state,'contrast')/200+(state.autoApplied?number(state,'auto',50)*.001:0))}) saturate(${Math.max(0,1+number(state,'saturation')/100+(state.autoApplied?number(state,'auto',50)*.0014:0))})`;}
  const presets={natural:'saturate(1.13) contrast(1.04)',warm:'sepia(.18) saturate(1.2)',film:'sepia(.26) contrast(.93) saturate(.78)',mono:'grayscale(1) contrast(1.18)',cool:'saturate(.75) hue-rotate(12deg) brightness(1.05)'};
  function legacyEdits(src,state){let out=filtered(src,baseFilter(state));const warmth=number(state,'warmth');if(warmth)out=pixels(out,d=>{for(let i=0;i<d.length;i+=4){d[i]+=warmth*.25;d[i+2]-=warmth*.25;}});if(presets[state.style]){const ctx=context(out),styled=filtered(out,presets[state.style]);ctx.globalAlpha=clamp(number(state,'styleStrength',75)/100,0,1);ctx.drawImage(styled,0,0);ctx.globalAlpha=1;}if(state.localPoint&&number(state,'local'))out=radial(out,{amount:state.local,x:state.localPoint.x,y:state.localPoint.y,radius:19},'exposure');
    if(Array.isArray(state.healPoints)&&state.healPoints.length){const clean=copy(out),ctx=context(out),r=Math.max(out.width,out.height)*.035;for(const point of state.healPoints){const cx=point.x/100*out.width,cy=point.y/100*out.height;const patch=canvas(r*2,r*2),pctx=context(patch),sourceX=clamp(cx-r*3,0,Math.max(0,out.width-r*2)),sourceY=clamp(cy-r,0,Math.max(0,out.height-r*2));pctx.drawImage(clean,sourceX,sourceY,r*2,r*2,0,0,patch.width,patch.height);pctx.globalCompositeOperation='destination-in';const gradient=pctx.createRadialGradient(r,r,r*.45,r,r,r);gradient.addColorStop(0,'#fff');gradient.addColorStop(1,'#fff0');pctx.fillStyle=gradient;pctx.fillRect(0,0,patch.width,patch.height);ctx.drawImage(patch,cx-r,cy-r);}}
    return legacyGeometry(out,state);}
  async function stage(src,id,p,checkpoint){const w=src.width,h=src.height;
    switch(id){
      case 'details':return unsharp(src,number(p,'amount')/65,Math.max(1.2,Math.min(w,h)*.003));
      case 'dehaze':return pixels(src,d=>{const a=number(p,'amount')/100;for(let i=0;i<d.length;i+=4){const l=luma(d[i],d[i+1],d[i+2]);for(let k=0;k<3;k++)d[i+k]=((d[i+k]-128)*(1+a*.52)+128-a*13-l*.03*a)*(1+a*.12);}});
      case 'tone':return pixels(src,d=>{for(let i=0;i<d.length;i+=4){const l=luma(d[i],d[i+1],d[i+2])/255,delta=number(p,'shadows')*.65*(1-l)**2+number(p,'highlights')*.65*l*l;for(let k=0;k<3;k++)d[i+k]+=delta;}});
      case 'curves':{const points=[[0,0],[64,clamp(64+number(p,'shadows')*.5)],[128,clamp(128+number(p,'midtones')*.65)],[192,clamp(192+number(p,'highlights')*.5)],[255,255]],lut=new Uint8ClampedArray(256);for(let x=0;x<256;x++){let j=0;while(j<3&&x>points[j+1][0])j++;const a=points[j],b=points[j+1];lut[x]=mix(a[1],b[1],(x-a[0])/(b[0]-a[0]));}return pixels(src,d=>{for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)d[i+k]=lut[d[i+k]];});}
      case 'whiteBalance':return pixels(src,d=>{const t=number(p,'temperature')*.4,tint=number(p,'tint')*.25;for(let i=0;i<d.length;i+=4){d[i]+=t+tint*.35;d[i+1]-=tint;d[i+2]-=t-tint*.35;}});
      case 'color':return adjustColor(src,p,checkpoint);
      case 'grading':{const shadow=hslRgb(number(p,'shadowsHue'),.65,.5),highlight=hslRgb(number(p,'highlightsHue'),.65,.65),amount=number(p,'amount')/100*.5;return pixels(src,d=>{for(let i=0;i<d.length;i+=4){const l=luma(d[i],d[i+1],d[i+2])/255;for(let k=0;k<3;k++)d[i+k]=mix(d[i+k],mix(shadow[k],highlight[k],l),amount*(.45+Math.abs(l-.5)));}});}
      case 'lensBlur':return radial(src,p,'lensBlur');
      case 'vignette':return vignette(src,number(p,'amount'),number(p,'radius',65));
      case 'portrait':return radial(src,p,'portrait');
      case 'brush':{const points=Array.isArray(p.points)?p.points:[];if(!points.length)return src;const mask=canvas(w,h),mctx=context(mask),radius=Math.max(1,number(p,'size',12)/100*Math.min(w,h)),gain=number(p,'amount')/100*.8;for(const point of points){const x=number(point,'x')/100*w,y=number(point,'y')/100*h,gradient=mctx.createRadialGradient(x,y,0,x,y,radius);gradient.addColorStop(0,'#fff');gradient.addColorStop(.2,'#ffffffed');gradient.addColorStop(1,'#fff0');mctx.fillStyle=gradient;mctx.fillRect(x-radius,y-radius,radius*2,radius*2);}const coverage=mctx.getImageData(0,0,w,h).data;return pixels(src,d=>{for(let i=0;i<d.length;i+=4){const strength=coverage[i+3]/255;for(let k=0;k<3;k++)d[i+k]*=1+gain*strength;}});}
      case 'perspective':return perspective(src,p,checkpoint);
      case 'expand':return expand(src,p);
      case 'headPose':return headPose(src,p,checkpoint);
      case 'grain':return amountNoise(src,number(p,'amount'),number(p,'size',3));
      case 'glow':case 'glamour':{const amount=number(p,'amount')/100,blur=filtered(src,`blur(${Math.min(w,h)*(id==='glow'?number(p,'radius',35)*.0009:.025)}px)`),b=context(blur).getImageData(0,0,w,h).data;return pixels(src,d=>{for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++){const screen=255-(255-d[i+k])*(255-b[i+k])/255;d[i+k]=mix(d[i+k],screen,amount*(id==='glow'?.7:.45))+(id==='glamour'?(k===0?1:k===2?-1:0)*number(p,'warmth')*.12*amount:0);}});}
      case 'halation':{const hot=copy(src);pixels(hot,d=>{for(let i=0;i<d.length;i+=4){const q=clamp((luma(d[i],d[i+1],d[i+2])/255-number(p,'threshold',65)/100)*3,0,1);d[i]=255*q;d[i+1]=65*q;d[i+2]=14*q;}});const b=context(filtered(hot,`blur(${Math.min(w,h)*.018}px)`)).getImageData(0,0,w,h).data;return pixels(src,d=>{for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)d[i+k]+=b[i+k]*number(p,'amount')/100*.8;});}
      case 'aberration':{const data=context(src).getImageData(0,0,w,h).data,angle=number(p,'angle')*Math.PI/180,distance=number(p,'amount')/100*Math.min(w,h)*.025,dx=Math.cos(angle)*distance,dy=Math.sin(angle)*distance;return pixels(src,d=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;d[i]=sample(data,w,h,x+dx,y+dy,0);d[i+2]=sample(data,w,h,x-dx,y-dy,2);}});}
      case 'motionBlur':return motionBlur(src,p,checkpoint);
      case 'drama':{src=unsharp(src,number(p,'amount')/38,Math.min(w,h)*.025);return filtered(src,`saturate(${Math.max(0,1+number(p,'saturation')/100)}) contrast(${1+number(p,'amount')/500})`);}
      case 'vintage':{const a=number(p,'amount')/100,f=number(p,'fade')/100;src=pixels(src,d=>{for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],tone=[r*.393+g*.769+b*.189,r*.349+g*.686+b*.168,r*.272+g*.534+b*.131];for(let k=0;k<3;k++)d[i+k]=mix(mix(d[i+k],tone[k],a*.65),155,f*.24);}});return vignette(src,a*25,65);}
      case 'retro':return pixels(src,(d,w,h)=>{const a=number(p,'amount')/100,leak=number(p,'leak')/100;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,l=luma(d[i],d[i+1],d[i+2])/255,light=Math.max(0,1-x/w*2.5)*leak;d[i]=d[i]*(1-a*.1)+a*12+light*85;d[i+1]=d[i+1]*(1-a*.1)+a*14;d[i+2]=d[i+2]*(1-a*.07)+a*25*(1-l)-light*18;}});
      case 'mono':return pixels(src,d=>{const a=number(p,'amount')/100,c=1+number(p,'contrast')/100;for(let i=0;i<d.length;i+=4){const l=(luma(d[i],d[i+1],d[i+2])-128)*c+128;for(let k=0;k<3;k++)d[i+k]=mix(d[i+k],l,a);}});
      case 'noir':{src=pixels(src,d=>{const c=1+number(p,'amount')/100*.85;for(let i=0;i<d.length;i+=4){const l=(luma(d[i],d[i+1],d[i+2])-124)*c+120;d[i]=l*.97;d[i+1]=l;d[i+2]=l*1.035;}});return vignette(amountNoise(src,number(p,'grain'),2,39),number(p,'amount')*.25,65);}
      case 'grunge':return pixels(src,(d,w,h)=>{const a=number(p,'amount')/100,s=Math.max(w,h)/100*number(p,'texture',4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,n=noise(Math.floor(x/s),Math.floor(y/s),61),fine=noise(x,y,8),scratch=noise(Math.floor(x/(w*.005)),0,21)>.982?-.22:0,shade=(n-.5)*55*a+(fine-.5)*30*a+scratch*255*a;d[i]=d[i]*(1-a*.14)+shade+12*a;d[i+1]=d[i+1]*(1-a*.18)+shade+6*a;d[i+2]=d[i+2]*(1-a*.25)+shade;}});
      case 'hdr':{const a=number(p,'amount')/100;src=pixels(src,d=>{for(let i=0;i<d.length;i+=4){const l=luma(d[i],d[i+1],d[i+2])/255,delta=(.5-l)*45*a;for(let k=0;k<3;k++)d[i+k]+=delta;}});src=unsharp(src,a*1.5,Math.min(w,h)*.022);return filtered(src,`saturate(${Math.max(0,1+number(p,'saturation')/100)})`);}
      case 'doubleExposure':{if(!p.imageSrc)return src;const image=await loadImage(p.imageSrc),imageW=image.naturalWidth||image.width,imageH=image.naturalHeight||image.height,ctx=context(src),scale=Math.max(w/imageW,h/imageH);ctx.save();ctx.globalAlpha=number(p,'amount')/100;ctx.globalCompositeOperation=['screen','multiply','source-over'].includes(p.mode)?p.mode:'screen';ctx.drawImage(image,(w-imageW*scale)/2,(h-imageH*scale)/2,imageW*scale,imageH*scale);ctx.restore();return src;}
      case 'frame':{const margin=Math.round(Math.min(w,h)*number(p,'width')/100);if(!margin)return src;const bottom=p.style==='instant'?margin*2.6:margin,out=canvas(w+margin*2,h+margin+bottom),ctx=context(out);ctx.fillStyle=p.color||'#F4F1E8';ctx.fillRect(0,0,out.width,out.height);ctx.drawImage(src,margin,margin);if(p.style==='inset'){ctx.strokeStyle='#151617';ctx.lineWidth=Math.max(1,margin*.06);ctx.strokeRect(margin*.52,margin*.52,w+margin*.96,h+margin*.96);}return out;}
      case 'text':{const value=String(p.text||'').trim().slice(0,120);if(!value)return src;const ctx=context(src),size=Math.max(8,w*number(p,'size',7)/100);ctx.save();ctx.fillStyle=p.color||'#F4F1E8';ctx.globalAlpha=number(p,'opacity',100)/100;ctx.font=`600 ${size}px "Noto Sans SC", "PingFang SC", system-ui, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='#0007';ctx.shadowBlur=size*.14;const lines=value.split('\n').slice(0,4),x=number(p,'x',50)/100*w,y=number(p,'y',82)/100*h;lines.forEach((line,i)=>ctx.fillText(line,x,y+(i-(lines.length-1)/2)*size*1.3,w*.94));ctx.restore();return src;}
      default:return src;
    }
  }
  const legacyKeys=['autoApplied','auto','brightness','contrast','saturation','warmth','style','styleStrength','crop','rotation','local','localPoint','healPoints'];
  function previewState(state) {
    // Photo URLs (including imported data URLs) are immutable. Keep their
    // references and copy only mutable edit records, never the undo history.
    const fx = {};
    for (const [id,params] of Object.entries(state.fx || {})) {
      fx[id] = {...params};
      if (params.points) fx[id].points = params.points.slice();
    }
    const snapshot = {photo:{src:state.photo.src}, fx, fxOrder:(state.fxOrder || []).slice()};
    for (const key of legacyKeys) snapshot[key]=state[key];
    if (state.healPoints) snapshot.healPoints=state.healPoints.slice();
    return snapshot;
  }
  // A detailed fallback preview shares the browser's input thread. Give it
  // back between filter stages and scanline batches when the budget expires.
  function previewCheckpoint(signal) {
    const check=()=>{if(signal.aborted)throw signal.reason || new DOMException('预览已取消','AbortError');};
    let deadline=performance.now()+5;
    return ()=>{
      check();
      if(performance.now()<deadline)return null;
      // A scheduler.yield continuation can run ahead of timers repeatedly.
      // Resume only after the next paint opportunity and its input tasks.
      return new Promise(resolve=>{
        let frame=0,timer=0;
        const resume=()=>{
          cancelAnimationFrame(frame);clearTimeout(timer);
          signal.removeEventListener('abort',resume);
          resolve();
        };
        signal.addEventListener('abort',resume,{once:true});
        if(document.visibilityState==='visible'){
          timer=setTimeout(resume,80);
          frame=requestAnimationFrame(()=>{clearTimeout(timer);timer=setTimeout(resume,0);});
        }else timer=setTimeout(resume,0);
      }).then(()=>{check();deadline=performance.now()+5;});
    };
  }
  async function render(state,options={}){
    ensureState(state);
    const image=await loadImage(state.photo.src);
    const checkpoint=options.previewSignal ? previewCheckpoint(options.previewSignal) : null;
    if(checkpoint)await checkpoint();
    const iw=image.naturalWidth||image.width,ih=image.naturalHeight||image.height;
    const requested=Number(options.maxSize)||Math.max(iw,ih);
    const scale=Math.min(1,requested/Math.max(iw,ih));
    const cache=options.previewCache;
    if (cache && (cache.photo!==state.photo.src || cache.size!==requested)) {
      cache.photo=state.photo.src;cache.size=requested;cache.prefix=null;
      cache.source=canvas(iw*scale,ih*scale);
      context(cache.source).drawImage(image,0,0,cache.source.width,cache.source.height);
    }
    let out=cache?.source;
    if (!out) {out=canvas(iw*scale,ih*scale);context(out).drawImage(image,0,0,out.width,out.height);}
    if(options.original)return out;
    // The active stage may be in the middle of an older saved edit stack.
    // Reuse only its unchanged input. Later stages still see every new value.
    const activeIndex=cache?state.fxOrder.indexOf(options.activeTool):-1;
    let firstStage=0,key=null;
    const overlay=state.fx?.doubleExposure?.imageSrc;
    if (activeIndex>=0) {
      const prefix=state.fxOrder.slice(0,activeIndex).map(id=>[id,state.fx[id]]);
      key=JSON.stringify([legacyKeys.map(k=>state[k]),prefix],(k,v)=>k==='imageSrc'?null:v);
    }
    if (key!==null && cache.prefix?.key===key && cache.prefix.overlay===overlay) {
      out=copy(cache.prefix.canvas);firstStage=activeIndex;
    } else {
      if(checkpoint)await checkpoint();
      out=legacyEdits(out,state);
      for (let i=0;i<activeIndex;i++) {
        const id=state.fxOrder[i];
        if(checkpoint)await checkpoint();
        if(state.fx[id])out=await stage(out,id,Object.assign(defaultsFor(id),state.fx[id]),checkpoint);
      }
      if(key!==null){cache.prefix={key,overlay,canvas:copy(out)};firstStage=activeIndex;}
    }
    for (let i=firstStage;i<state.fxOrder.length;i++) {
      const id=state.fxOrder[i];
      if(checkpoint)await checkpoint();
      if(state.fx[id])out=await stage(out,id,Object.assign(defaultsFor(id),state.fx[id]),checkpoint);
    }
    if(checkpoint)await checkpoint();
    // Honor output longest edge after layout effects such as frames and expansion.
    if(options.maxSize && Math.max(out.width,out.height)>options.maxSize){const factor=options.maxSize/Math.max(out.width,out.height),limited=canvas(out.width*factor,out.height*factor);context(limited).drawImage(out,0,0,limited.width,limited.height);out=limited;}
    return out;
  }
  // Inverse geometry for touch locations. The returned coordinates belong to
  // the source photograph (local/heal), or to a named stage's input (brush).
  // Extended borders and frames deliberately have no source-image location.
  async function mapPointToSource(state,point,options={}){
    ensureState(state);const image=await loadImage(state.photo?.src),maxSize=Number(options.maxSize)||Math.max(image.naturalWidth,image.naturalHeight),scale=Math.min(1,maxSize/Math.max(image.naturalWidth,image.naturalHeight));
    const originalW=Math.max(1,Math.round(image.naturalWidth*scale)),originalH=Math.max(1,Math.round(image.naturalHeight*scale));
    let w=originalW,h=originalH,sx=0,sy=0,sw=w,sh=h;
    const ratio={'1:1':1,'4:3':4/3,'16:9':16/9,'3:2':3/2}[state.crop];
    if(ratio){if(sw/sh>ratio){sw=sh*ratio;sx=(originalW-sw)/2;}else{sh=sw/ratio;sy=(originalH-sh)/2;}}
    const cropW=Math.max(1,Math.round(sw)),cropH=Math.max(1,Math.round(sh));w=cropW;h=cropH;
    const rotation=((number(state,'rotation')%360)+360)%360;
    if(rotation%180!==0)[w,h]=[h,w];
    const stages=[];
    for(const id of state.fxOrder){if(!state.fx[id])continue;const p=Object.assign(defaultsFor(id),state.fx[id]),entry={id,p,w,h};
      if(id==='expand'){entry.margin=Math.round(Math.min(w,h)*number(p,'amount')/100);w+=entry.margin*2;h+=entry.margin*2;}
      else if(id==='frame'){entry.margin=Math.round(Math.min(w,h)*number(p,'width')/100);const bottom=p.style==='instant'?entry.margin*2.6:entry.margin;w+=entry.margin*2;h=Math.max(1,Math.round(h+entry.margin+bottom));}
      entry.outW=w;entry.outH=h;stages.push(entry);
    }
    const finalW=options.maxSize&&Math.max(w,h)>options.maxSize?Math.max(1,Math.round(w*options.maxSize/Math.max(w,h))):w;
    const finalH=options.maxSize&&Math.max(w,h)>options.maxSize?Math.max(1,Math.round(h*options.maxSize/Math.max(w,h))):h;
    let x=number(point,'x')/100*finalW,y=number(point,'y')/100*finalH;
    x*=w/finalW;y*=h/finalH;
    const valid=(x,y,w,h)=>Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&y>=0&&x<=w&&y<=h;
    if(!valid(x,y,w,h))return null;
    for(let index=stages.length-1;index>=0;index--){const entry=stages[index],p=entry.p;
      if(options.stageId===entry.id)return{x:clamp(x/entry.w*100,0,100),y:clamp(y/entry.h*100,0,100)};
      if(entry.id==='frame'||entry.id==='expand'){x-=entry.margin;y-=entry.margin;}
      else if(entry.id==='perspective'){
        const horizontal=number(p,'horizontal')/100,vertical=number(p,'vertical')/100;
        if(horizontal||vertical){const a=horizontal*.35,b=vertical*.15,c=horizontal*.2,d=vertical*.2,det=1-a*b,X=x/Math.max(1,entry.w-1)*2-1,Y=y/Math.max(1,entry.h-1)*2-1,denominator=det+(b*d-c)*X+(a*c-d)*Y;
          if(Math.abs(denominator)<.001)return null;x=((X-a*Y)/denominator+1)*(entry.w-1)/2;y=((Y-b*X)/denominator+1)*(entry.h-1)/2;}
      }else if(entry.id==='headPose'){
        const cx=number(p,'x',50)/100*entry.w,cy=number(p,'y',42)/100*entry.h,r=Math.min(entry.w,entry.h)*number(p,'radius',35)/100,q=Math.max(0,1-Math.hypot(x-cx,y-cy)/r),f=q*q*(3-2*q);
        x-=number(p,'horizontal')/100*r*.7*f;y-=number(p,'vertical')/100*r*.7*f;
      }
      if(!valid(x,y,entry.w,entry.h))return null;
      w=entry.w;h=entry.h;
    }
    if(options.stageId)return{x:clamp(x/w*100,0,100),y:clamp(y/h*100,0,100)};
    if(rotation){const radians=rotation*Math.PI/180,cos=Math.cos(radians),sin=Math.sin(radians),dx=x-w/2,dy=y-h/2;x=dx*cos+dy*sin+cropW/2;y=-dx*sin+dy*cos+cropH/2;}
    if(!valid(x,y,cropW,cropH))return null;
    x=sx+x/cropW*sw;y=sy+y/cropH*sh;
    return{x:clamp(x/originalW*100,0,100),y:clamp(y/originalH*100,0,100)};
  }
  async function toBlob(state){const maxSize=state.exportSize==='长边 2048 px'?2048:state.exportSize==='长边 1280 px'?1280:undefined;const out=await render(state,{maxSize}),type=state.exportFormat==='PNG'?'image/png':'image/jpeg',quality=clamp(number(state,'exportQuality',95)/100,0,1);return await new Promise((resolve,reject)=>out.toBlob(blob=>blob?resolve(blob):reject(new Error('无法生成图像')),type,quality));}
  global.SnapToolsEngine={version:'1.0.0',catalog,defaultsFor,ensureState,render,toBlob,loadImage,baseFilter,mapPointToSource,previewState};
  if (!inWorker) {
    // A Figma Code preview can inline this script and omit its original URL.
    // Start the same engine as a classic Worker in that host when CSP allows it.
    global.SnapToolsEngine.createWorkerBlob=()=>new Blob(['(',installPhotoEngine.toString(),')(self);'],{type:'text/javascript'});
  }
  if (inWorker) {
    const caches=new Map();
    global.postMessage({ready:true});
    global.onmessage=async ({data})=>{
      try {
        if(data.type==='register'){
          imageCache.get(data.key)?.close();
          imageCache.set(data.key,data.bitmap);
          return;
        }
        if(data.type==='forget'){
          imageCache.get(data.key)?.close();imageCache.delete(data.key);caches.clear();
          return;
        }
        if(!caches.has(data.size)){
          if(caches.size>=2)caches.delete(caches.keys().next().value);
          caches.set(data.size,{});
        }
        const result=await render(data.state,{maxSize:data.size,activeTool:data.activeTool,previewCache:caches.get(data.size)});
        const bitmap=result.transferToImageBitmap();
        global.postMessage({id:data.id,bitmap},[bitmap]);
      } catch(error) {global.postMessage({id:data.id,error:String(error.message||error)});}
    };
  }
})(typeof window==='undefined'?self:window);
