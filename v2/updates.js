'use strict';
if(typeof window!=='undefined'){
  const checkButton=get('checkUpdates'),applyButton=get('applyUpdate'),message=get('updateMessage');
  const desktop=window.forgeUpdates;
  const online=!desktop&&location.protocol!=='file:'&&'serviceWorker' in navigator;
  const recovery=draftKey+'.beforeUpdate';
  let registration,waiting,file,tag,busy=false;
  function offer(label,text){
    applyButton.hidden=false;
    applyButton.textContent=label;
    message.textContent=text;
  }
  function ready(worker){
    if(!worker||worker.state!=='installed'||!navigator.serviceWorker.controller)return;
    waiting=worker;
    offer('Apply update','A new V2 web app is ready. Apply it to reload this tab.');
  }
  function watch(worker){
    if(!worker)return;
    ready(worker);
    worker.addEventListener('statechange',()=>ready(worker));
  }
  async function webCheck(){
    registration=await navigator.serviceWorker.getRegistration(location.href);
    if(!registration||registration.scope!==new URL('./',location.href).href)
      throw Error('The V2 app is still installing. Try again once online.');
    if(!registration.waiting)await registration.update();
    const worker=registration.installing;
    if(worker)await new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(Error('Update still downloading. Check again shortly.')),60000);
      worker.addEventListener('statechange',()=>{
        if(['installed','activated','redundant'].includes(worker.state)){
          clearTimeout(timer);
          if(worker.state==='redundant')reject(Error('The new app could not be cached. Try again online.'));
          else resolve();
        }
      });
    });
    ready(registration.waiting);
    if(!waiting)message.textContent='This V2 web app is up to date.';
  }
  function backup(){
    if(!draft.finalized&&JSON.stringify(draft)!==JSON.stringify(newDraft())){
      const json=serialize(draft);
      if(localStorage.getItem(draftKey)!==json){
        localStorage.setItem(recovery,json);
        get('recoverUpdate').hidden=false;
      }
    }
  }
  get('recoverUpdate').hidden=!localStorage.getItem(recovery);
  get('recoverUpdate').onclick=()=>{
    if(!confirm('Open your pre-update draft? Current unsaved edits will be replaced.'))return;
    try{
      const saved=restore(localStorage.getItem(recovery));
      activeRecord=null;
      draft=saved;
      populate();
      location.hash='/sheet';
    }catch(e){message.textContent=e.message;}
  };
  async function run(fn){
    if(busy)return;
    busy=checkButton.disabled=applyButton.disabled=true;
    try{await fn();}
    catch(e){message.textContent='Update failed. '+e.message;}
    finally{busy=checkButton.disabled=applyButton.disabled=false;}
  }
  if(desktop)desktop.progress(n=>{message.textContent='Downloading '+tag+' · '+n+'%';});
  if(online){
    navigator.serviceWorker.ready.then(reg=>{
      if(reg.scope!==new URL('./',location.href).href)return;
      registration=reg;
      ready(reg.waiting);
      watch(reg.installing);
      reg.addEventListener('updatefound',()=>watch(reg.installing));
    });
  }
  checkButton.onclick=()=>run(async()=>{
    file=waiting=tag=null;
    applyButton.hidden=true;
    message.textContent='Checking for V2 updates…';
    if(desktop){
      tag=await desktop.run('check');
      if(tag)offer('Download update',tag+' is available for Windows.');
      else message.textContent='You have the latest Windows V2 preview.';
    }else await webCheck();
  });
  applyButton.onclick=()=>run(async()=>{
    if(desktop&&!file){
      file=await desktop.run('download');
      offer('Apply and restart','Verified '+file+'. Open this new file for future launches. The old portable copy stays available.');
      return;
    }
    if(!confirm('Apply the V2 update now? Forge will restart. Save any unfinished form entries first.'))return;
    backup();
    if(desktop){
      message.textContent='Opening '+tag+'…';
      await desktop.run('apply');
    }else if(waiting&&registration.waiting===waiting){
      const reload=()=>location.reload();
      navigator.serviceWorker.addEventListener('controllerchange',reload,{once:true});
      waiting.postMessage('APPLY_V2');
      message.textContent='Activating the update…';
      setTimeout(()=>{
        navigator.serviceWorker.removeEventListener('controllerchange',reload);
        message.textContent='Reload to finish the update.';
      },12000);
    }else location.reload();
  });
  if(!desktop&&!online){
    checkButton.hidden=true;
    message.textContent='In-app updates are available in the Windows app and hosted PWA.';
  }
}
