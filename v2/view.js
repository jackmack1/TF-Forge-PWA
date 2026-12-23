'use strict';
if(typeof window!=='undefined'){
const creationCards=[
 ['identity','Identity'],['stats','Class & Structure'],
 ['combat','Combat'],['shop','Purchases'],['weapons','Weapons'],['features','Body features'],['mods','Bonuses & Minuses'],['program','Programming']
];
const defaultOrder=creationCards.map(([id])=>id);
const orderKey='tf-forge-v2.creation-order';
let cardOrder=defaultOrder.slice();
try{
  const stored=JSON.parse(localStorage.getItem(orderKey));
  const saved=Array.isArray(stored)?stored.filter(id=>id!=='transformations'):[];
  if(saved.includes('shop')&&!saved.includes('weapons')) saved.splice(saved.indexOf('shop')+1,0,'weapons');
  if(Array.isArray(saved)&&saved.length===defaultOrder.length&&defaultOrder.every(id=>saved.includes(id)))cardOrder=saved;
}catch{}
const cardFor=id=>creationCards.find(card=>card[0]===id);
const sections=[['roster','Roster','Library'],...creationCards,['review','Review','Character'],['sheet','Character sheet'],['advancement','Advancement'],['play','Campaign']];
const companion={combat:['dualPanel'],stats:['profiles'],program:['ratings'],review:['exception','result']};
let page='',tab='overview',locked;
const navSelect=get('sections');
get('quick').append(get('save'),get('load'));
get('draftNotice').replaceWith(get('status'));
get('playLink').removeAttribute('href');
function pages(){
  if(draft.finalized)return sections.filter(([id])=>['roster','review','sheet','advancement','play'].includes(id));
  const cards=cardOrder.map((id,i)=>[...cardFor(id),i===0?'Creation':'']);
  return [sections[0],...cards,...sections.filter(([id])=>['review','sheet'].includes(id))];
}
function navigate(scroll=true){
  const list=pages();

  const requested=location.hash==="#/transformations"?"stats":location.hash.replace(/^#\/?/,'');
  page=list.some(([id])=>id===requested)?requested:draft.finalized?'sheet':cardOrder[0];
  for(const [id] of sections){
    for(const node of [id,...(companion[id]||[])]) get(node).classList.toggle('off',id!==page);
  }
  get('editor').classList.toggle('off',draft.finalized);
  get('links').innerHTML=list.map(([id,title,group],i)=>
    (group?'<b>'+group.toUpperCase()+'</b>':'')+'<a href="#/'+id+'" '+(page===id?'aria-current="page"':'')+'><span>'+String(i+1).padStart(2,'0')+'</span>'+title+'</a>').join('');
  navSelect.innerHTML=list.map(([id,title])=>'<option value="'+id+'">'+title+'</option>').join('');
  navSelect.value=page;
  const i=list.findIndex(([id])=>id===page);
  const link=(pair,back)=>'<a href="#/'+pair[0]+'">'+(back?'← ':'')+pair[1]+(back?'':' →')+'</a>';
  get('stepper').innerHTML=(i?link(list[i-1],true):'<span></span>')+link(list[(i+1)%list.length],false);
  if(scroll) window.scrollTo(0,0);
}
navSelect.onchange=()=>location.hash='/'+navSelect.value;
window.addEventListener('hashchange',()=>navigate());
function cards(groups){
  return '<div class="grid">'+groups.map(([title,rows])=>'<article><h3>'+escapeText(title)+'</h3>'+
    rows.map(([k,v])=>'<div><span>'+escapeText(k)+'</span><strong>'+escapeText(String(v))+'</strong></div>').join('')+'</article>').join('')+'</div>';
}
function showTab(next){
  tab=next;
  for(const button of document.querySelectorAll('[data-tab]')) button.setAttribute('aria-pressed',String(button.dataset.tab===next));
  get('overview').hidden=next!=='overview';
  get('modes').hidden=next!=='modes';
  get('sheetText').hidden=next!=='record';
}
for(const button of document.querySelectorAll('[data-tab]')) button.onclick=()=>showTab(button.dataset.tab);
function modeView(){
  const labels=new Map([[0,'Robot']]);
  for(const i of draft.items) if(Object.hasOwn(transformations,i.name)) labels.set(i.id,i.name+' #'+i.id);
  for(const [id,p] of partsFor(draft.items,draft.features)) labels.set(id,p.label);
  const picker=get('sheetMode'),old=picker.value;
  picker.innerHTML=[...labels].map(([id,name])=>'<option value="'+id+'">'+escapeText(name)+'</option>').join('');
  picker.value=old&&labels.has(targetValue({value:old}))?old:'0';
  const selected=targetValue(picker);
  const p=draft.finalized?progress(draft):null;
  const costs=priceItems(draft.items,draft.size,draft.features);
  const items=[];
  (p?.items??draft.items).forEach((item,i)=>{
    if(item.targets.includes(selected)||(allModes(item.name)&&typeof selected==='number'))
      items.push([(p?.upgrades.get(item.id)||item.name)+' #'+item.id+itemBenefits(item)+modificationText(item)+(p?'':purchaseClassText(item,draft.size))+armorText(item)+(item.fitting?' · '+item.fitting:''),p?'Class '+(draft.size+(item.plusClass||0)+(item.classGain||0)):costs[i]+' LF']);
  });
  const mods=p?[...p.targets.values()].filter(t=>t.group&&t.mode===selected&&t.value).map(t=>[t.label,t.value]):draft.mods.filter(m=>m.mode===selected).map(m=>[modName(m),m.points]);
  get('assignments').innerHTML=cards([[p?'Current purchases':'Creation purchases',items.length?items:[['No assignments','—']]],[p?'Current modifiers':'Creation modifiers',mods.length?mods:[['No modifiers','—']]]]);
}
get('sheetMode').onchange=modeView;
const palette={autobot:'#ff8075',decepticon:'#bb9aff',maximal:'#f2c64f',predacon:'#67d6a5',neutral:'#afc8da'};
function appearance(){
  const faction=draft.faction.trim().toLowerCase().replace(/s$/,'');
  const color=draft.accent||(Object.hasOwn(palette,faction)?palette[faction]:'#ffb360');
  document.documentElement.style.setProperty('--faction',color);
  get('accentColor').value=color;
  const fallback=get('sigil').textContent;
  get('avatar').textContent=fallback;
  const rgb=color.slice(1).match(/../g).map(n=>parseInt(n,16));
  const ink=rgb[0]*.299+rgb[1]*.587+rgb[2]*.114>145?'#101823':'white';
  get('sigil').style.color=get('avatar').style.color=ink;
  for(const id of ['avatar','sigil']){
    const box=get(id);
    if(draft.portrait){
      const img=document.createElement('img');
      img.alt='';
      img.src=draft.portrait;
      box.replaceChildren(img);
    }
  }
  const print=get('printPortrait');
  print.hidden=!draft.portrait;
  if(draft.portrait) print.src=draft.portrait;
  else print.removeAttribute('src');
  get('removePortrait').disabled=!draft.portrait;
  get('autoColor').disabled=!draft.accent;
}
function updateAppearance(key,value){
  if(draft.finalized) return;
  draft[key]=value;
  statusLine.textContent='Unsaved changes';
  updateView();
}
let upload=0;
get('portraitInput').onchange=async({target})=>{
  const file=target.files[0],owner=draft,request=++upload;
  if(!file||owner.finalized) return;
  const message=get('portraitMessage');
  try{
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>12*1024*1024)
      throw Error('Choose a PNG, JPEG or WebP up to 12 MB.');
    const bitmap=await createImageBitmap(file);
    if(owner!==draft||request!==upload||owner.finalized){bitmap.close();return;}
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=320;
    const side=Math.min(bitmap.width,bitmap.height);
    canvas.getContext('2d').drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,320,320);
    bitmap.close();
    let image;
    for(const quality of [.87,.72,.55,.35]){
      image=canvas.toDataURL('image/webp',quality);
      if(image.length<=100000) break;
    }
    if(image.length>100000||!image.startsWith('data:image/webp;')) throw Error('Try a smaller image.');
    updateAppearance('portrait',image);
    message.textContent='Portrait ready. Save to keep it.';
  }catch(error){if(owner===draft)message.textContent=error.message;}
  finally{target.value='';}
};
get('removePortrait').onclick=()=>{upload++;updateAppearance('portrait','');get('portraitMessage').textContent='';};
get('accentColor').oninput=e=>updateAppearance('accent',e.target.value);
get('autoColor').onclick=()=>updateAppearance('accent','');
function updateView(){
  const name=draft.characterName.trim();
  get('sigil').textContent=name?name.slice(0,2).toUpperCase():'C'+draft.size;
  appearance();
  get('heroName').textContent=name||'New character';
  get('stateTag').textContent=draft.finalized?'FINALIZED':'CREATION DRAFT';
  get('miniBalance').textContent=get('balance').className==='bad'?'Check LF':get('balance').textContent.replace(' available','');
  get('subline').textContent=['Class '+draft.size,draft.faction,draft.role].filter(Boolean).join(' · ');
  if(locked!==draft.finalized){
    locked=draft.finalized;
    navigate(false);
  }
  try{
    const r=calculate(draft),b=current(draft),p=draft.finalized?progress(draft):null;
    const val=(key,initial)=>p?.targets.get(key)?.value??initial;
    const lf=p?.available??r.available;
    const body=stats.map(k=>val(k,b[k]));
    const energy=Math.ceil(body.reduce((a,v)=>a+v,0)/2); if(p) stats.forEach((k,i)=>body[i]=p.battle.current(k)+"/"+body[i]);
    const close=val('close',r.combat.close),ranged=val('ranged',r.combat.ranged);
    const metrics=[['Energon',p?.pools.get('robot').value??energy],['Close',close],['Ranged',ranged],['Glory',p?.glory??r.combat.glory],['Rerolls',r.combat.remaining],['Modes',1+draft.items.filter(i=>Object.hasOwn(transformations,i.name)).length]];
    get('metrics').innerHTML=metrics.map(([k,v])=>'<div><small>'+k.toUpperCase()+'</small><strong>'+v+'</strong></div>').join('');
    get('fuelBar').value=Math.max(0,Math.min(1,lf/Math.max(1,b.budget)));
    get('fuelText').textContent='Starting budget · '+b.budget.toLocaleString()+' LF';
    const groups=[
      ['Identity',[['Player',draft.player||'—'],['Faction',draft.faction||'—'],['Function',draft.role||'—'],['Race',draft.race||'—']]],
      ['Structure',[['Major',body[0]],['Moderate',body[1]],['Minor',body[2]],['Normal Energon',energy]]],
      ['Attributes',[...mental.map(k=>[k[0].toUpperCase()+k.slice(1),val(k,draft[k])]),['Mechanic',val('mechanic',draft.intelligence*3+draft.mechanic)+'%']]],
      ['Combat',[['Campaign grant',draft.grant],['Close',close],['Ranged',ranged],['Ship Experience',val('ship',draft.ship)]]]
    ];
    if(p?.martial) groups.push(['Martial Master · '+p.activeMode,[['Close (included)','+2'],['Ranged (included)','−1'],['Hex Dodge','+2']]]);
    groups.push(['Impressions',impressionLines(impressionPool(draft,p?.targets))]);
    if(draft.dual)groups.push(['Second personality · Impressions',impressionLines(impressionPool(draft,p?.targets,true))]);
    if(draft.dual) groups.push([draft.secondName||'Second personality',[['Close',val('second.close',r.extra.secondCombat.close)],['Ranged',val('second.ranged',r.extra.secondCombat.ranged)],['Takeover',draft.takeover+'%']]]);
    get('overview').innerHTML=cards(groups);
    modeView();
  }catch(error){
    get('metrics').textContent=error.message;
    get('overview').textContent=get('assignments').textContent=error.message;
    get('fuelBar').value=0;
    get('fuelText').textContent='Review your entries';
  }
}
window.addEventListener('forge-loaded',()=>{get('portraitMessage').textContent='';updateView();});
new MutationObserver(updateView).observe(get('sheetText'),{childList:true});
showTab(tab);
navigate(false);
updateView();
}
