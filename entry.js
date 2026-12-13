(() => {
  'use strict';
  const channel='photos-darkroom/entry-v1';
  const screens=new Set(['album','camera','editor']);
  const figmaPlayers=new Set(['https://www.figma.com','https://embed.figma.com']);

  function readBoardEntry(){
    const ancestors=location.ancestorOrigins;
    // An entry board surrounds Figma's embedded player. A directly played board
    // only has the player as its parent and starts without any handshake.
    if(!ancestors||!figmaPlayers.has(ancestors[0])||!figmaPlayers.has(ancestors[2]))return null;
    const boardOrigin=ancestors[1];
    if(!boardOrigin?.startsWith('https://')||figmaPlayers.has(boardOrigin))return null;
    const boardWindow=window.parent.parent;
    const request=crypto.randomUUID();
    const reportViewport=type=>boardWindow.postMessage({
      channel,type,request,width:window.innerWidth,height:window.innerHeight
    },boardOrigin);
    return new Promise(resolve=>{
      const finish=screen=>{
        clearTimeout(timeout);
        window.removeEventListener('message',onMessage);
        resolve(screen);
      };
      const onMessage=event=>{
        const msg=event.data;
        if(event.source!==boardWindow||event.origin!==boardOrigin||msg?.channel!==channel||
           msg.type!=='open'||msg.request!==request||!screens.has(msg.screen))return;
        const resize=()=>reportViewport('viewport');
        window.addEventListener('resize',resize);
        window.addEventListener('pagehide',()=>window.removeEventListener('resize',resize),{once:true});
        finish(msg.screen);
      };
      const timeout=setTimeout(()=>finish(null),750);
      window.addEventListener('message',onMessage);
      reportViewport('ready');
    });
  }

  async function boot(){
    const app=window.SnapseedApp,bridge=window.SnapseedLibraryBridge;
    const entry=document.querySelector('meta[name="snapseed-figma-entry"]')?.content||'';
    const params=new URLSearchParams(location.hash.slice(1)||entry);
    const builtin=params.get('photo');
    const requestedBoard=readBoardEntry();
    const root=document.getElementById('root');
    const originalVisibility=root?.style.visibility;
    if(requestedBoard&&root)root.style.visibility='hidden';
    try{
      const [boardScreen]=await Promise.all([
        requestedBoard,
        bridge.init(builtin?{photoId:window.SnapLibrary.builtinId(builtin)}:{}).catch(error=>{
          console.warn('本地相册暂不可用',error);
        })
      ]);
      const screen=boardScreen||params.get('screen')||'album';
      if(builtin&&window.SnapLibrary.selectBuiltin(builtin))await bridge.selectBuiltin(builtin,'editor');
      if(screen==='tool'){
        const tool=params.get('tool');
        const item=window.SnapToolsUI.find(tool);
        if(item&&item.id!=='rotate')app.action('open:'+item.id);
        else {app.navigate('tools');if(item?.id==='rotate')app.action('rotate');}
      }else if(['auto','manual','local','crop','heal','style'].includes(screen))app.action(screen==='style'?'style':'open:'+screen);
      else if(['editor','album','sort','tools','export','camera','import'].includes(screen))app.navigate(screen);
      else app.navigate('album');
      if(screen==='export'){
        const setting=params.get('setting');
        if(['exportFormat','exportSize','exportQuality'].includes(setting))document.querySelector('[data-setting="'+setting+'"]')?.focus();
      }
    }finally{
      if(requestedBoard&&root)root.style.visibility=originalVisibility;
    }
  }
  window.SnapseedEntry={boot};
})();
