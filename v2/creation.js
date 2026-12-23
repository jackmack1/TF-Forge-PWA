'use strict';
const form=document.querySelector('form');
const fields=form.elements;
const output=document.querySelector('output');
const statusLine=document.querySelector('#status');
let draft=newDraft();

for (const input of form.querySelectorAll('input')) {
  if (!input.name||identity.includes(input.name)||["secondName","dual","noWeakness"].includes(input.name)) continue;
  Object.assign(input,{type:'number',min:0,required:true});
}

for (const key of [...mental,"secondInt","secondMorale","secondWill"]) Object.assign(fields[key],{min:1,max:5});

const picker=document.querySelector('#grantPicker');
const custom=document.querySelector('#customGrant');
picker.innerHTML=Array.from({length:21},(_,n)=>'<option value="'+n+'">'+n+(n===6?' (default)':'')+'</option>').join('')+
  '<option value="custom">Custom…</option>';
for(const [key,max] of Object.entries({mechanic:10,secondMechanic:10,impression:50,takeover:100,secondPaidClose:5,secondPaidRanged:5,paidClose:5,paidRanged:5,burn:10,ship:4})) fields[key].max=max;
function showSplit(skip=''){
  fields.secondClose.value=draft.secondClose;
  fields.secondRanged.value=draft.grant-draft.secondClose;
  fields.freeClose.max=fields.freeRanged.max=draft.grant;
  if(skip!=='freeClose') fields.freeClose.value=Number.isFinite(draft.freeClose)?draft.freeClose:'';
  const ranged=draft.grant-draft.freeClose;
  if(skip!=='freeRanged') fields.freeRanged.value=Number.isFinite(ranged)?ranged:'';
}
function showCampaign(){
  updateModeRoll();
  const summary=get('combatSummary'),glory=get('glorySummary');
    fields.usedRerolls.max=Math.max(0,3+draft.paidRerolls-spentRolls(draft));
  fields.paidRerolls.min=Math.max(0,spentRolls(draft)+draft.usedRerolls-3);
  fields.languages.max=draft.intelligence;
  summary.textContent=glory.textContent='';
  try {
    const c=campaign(draft);
    summary.textContent=draft.grant+' free · Close '+c.close+' ('+c.closeCost+' LF) · Ranged '+c.ranged+' ('+c.rangedCost+' LF)';
    glory.textContent=spentRolls(draft)+' purchase rerolls used · '+c.remaining+' rerolls left · '+c.glory+' starting Glory · '+c.cost+' LF including combat';
  } catch(error) {
    summary.textContent=error.message;
  }
}
function showClass() {
  stats.forEach((key,i)=>fields[key].max=structuralLimits(draft.size,draft.features)[i]);
  for (const [key,value] of Object.entries(current(draft))) fields[key].value=value;
}

function refresh(updateModifiers=true) {
  showCampaign();
  syncExtras();
  try {
    const used=draft.intelligence+draft.morale+draft.willpower;
    get('mind').textContent='';
    if (updateModifiers) drawMods();
    const r=calculate(draft);
    extraSummary(r.extra);
    sheet(r);
    review(r);
    get("printSheet").disabled=false;
    get('mind').textContent=used<9?(9-used)+' free points left':used+' points · '+r.programming+' LF spent';
    if (r.error) throw Error(r.error);
    get('balance').className='';
    get('balance').textContent=r.available.toLocaleString()+' LF available';
    output.className='';
    output.textContent='Combat & programming '+(r.combat.cost+r.extra.cost)+' LF · Mental '+r.programming+' LF · Bonuses '+r.bonus+' LF · Features '+r.featureCost+' LF · Items '+r.itemized+' LF · Structure '+r.structure+' LF · Energon '+r.energon+' · Minus credit '+r.minus+' LF\nAvailable LF '+r.available;
  } catch (error) {
    get("finish").disabled=true;
    get("reviewStatus").textContent=error.message;
    get("sheetText").textContent=error.message;
    get("printSheet").disabled=true;
    get('balance').className='bad';
    get('balance').textContent='Review inputs';
    output.className='bad';
    output.textContent=error.message;
  }
}

const races=['Cybertronian','Junkion','Lithonian','Sharkticon','Terran'];
function syncRace(){
  const value=draft.race;
  get('raceChoice').value=!value||races.includes(value)?value:'other';
  get('raceOther').hidden=get('raceChoice').value!=='other';
}
function populate() {
  syncRace();
  const customFaction=draft.faction!==''&&!['Autobot','Decepticon','Maximal','Predacon','Neutral'].includes(draft.faction);
  get('factionChoice').value=customFaction?'other':draft.faction;
  get('factionOther').hidden=!customFaction;
  get('modeNotice').textContent='';
  get("condition").value="";
  get("customAction").value="";
  get("modError").textContent="";
  fields.size.value=draft.size;
  custom.hidden=draft.grant<=20;
  picker.value=custom.hidden?String(draft.grant):"custom";
  for(const key of extraKeys){
    if(key==="dual"||key==="noWeakness") fields[key].checked=Boolean(draft[key]);
    else fields[key].value=draft[key];
  }
  showSplit();
  for (const key of [...shared,...identity,...mental,...campaignKeys]) fields[key].value=draft[key];
  showClass(); drawItems(true);
  refresh();
  showPlay(true);
  if(typeof window!=='undefined') window.dispatchEvent(new Event('forge-loaded'));
}

form.oninput=({target})=>{
  if(!target.name&&target!==picker) return;
  if(target===picker){
    custom.hidden=target.value!=='custom';
    if(!custom.hidden){
      fields.grant.focus();
      fields.grant.select();
      return;
    }
    fields.grant.value=Number(target.value);
    change(draft,'grant',Number(target.value));
    showSplit();
  } else if(target.name==='grant'){
    change(draft,'grant',target.valueAsNumber);
    showSplit();
  } else if(target.name==='freeClose'||target.name==='freeRanged'){
    change(draft,'freeClose',target.name==='freeClose'?target.valueAsNumber:draft.grant-target.valueAsNumber);
    showSplit(target.name);
  } else if(target.name==='dual'||target.name==='noWeakness'){
    if(target.name==='dual'&&!target.checked) {
      try { extras(draft); } catch(error) {target.checked=true;statusLine.textContent=error.message;return;}
    }
    change(draft,target.name,Number(target.checked));
  } else if(target.name==='secondClose'||target.name==='secondRanged'){
    const close=target.name==='secondClose';
    draft.secondClose=close?target.valueAsNumber:draft.grant-target.valueAsNumber;
    fields[close?'secondRanged':'secondClose'].value=draft.grant-target.valueAsNumber;
  } else if (target.name==='size') {
    try { validateBuild(current(draft),draft.size,draft.features); priceItems(draft.items,Number(target.value),draft.features); }
    catch (error) {
      target.value=draft.size;
      statusLine.textContent=error.message;
      return;
    }
    change(draft,'size',Number(target.value));
    showClass(); drawItems(true);
  } else if (identity.includes(target.name)||target.name==="secondName") {
    change(draft,target.name,target.value);
    refresh(false);
    statusLine.textContent="Unsaved changes";
    return;
  } else change(draft,target.name,target.valueAsNumber);
  statusLine.textContent='Unsaved changes';
  if(['paidRerolls','usedRerolls'].includes(target.name)) drawPurchases();
  refresh(['lower','standard','superior'].includes(target.name));
};
form.onsubmit=e=>e.preventDefault();

document.querySelector('#save').onclick=()=>{
  try {
    calculate(draft);
    localStorage.setItem(draftKey,serialize(draft));
    statusLine.textContent='Draft saved locally. Saving again replaces it.';
  } catch (error) { statusLine.textContent='Could not save. '+error.message; }
};
document.querySelector('#load').onclick=()=>{
  try {
    const json=localStorage.getItem(draftKey);
    if (!json) { statusLine.textContent='No local v2 draft found.'; return; }
    const saved=restore(json);
    if (!confirm('Replace current inputs with the saved draft?')) return;
    activeRecord=null;
    draft=saved;
    populate();
    statusLine.textContent='Draft restored.';
  } catch (error) { statusLine.textContent='Could not restore. '+error.message; }
};
const get=id=>document.querySelector('#'+id);
function choices(catalog) {
  return Object.keys(catalog).map(name=>'<option>'+name+'</option>').join('');
}
for(const key of ['race','faction']){
  get(key+'Choice').onchange=({target})=>{
    const custom=target.value==='other';
    get(key+'Other').hidden=!custom;
    fields[key].value=custom?'':target.value;
    change(draft,key,fields[key].value);
    if(custom) fields[key].focus();
    statusLine.textContent='Unsaved changes';
    refresh(false);
  };
}
get('mode').innerHTML=Object.entries(transformations).map(([name,cost])=>
  '<option value="'+name+'">'+name+' · '+cost+' LF</option>').join('');

function targetValue(input){
  return /^(part|split):/.test(input.value)?input.value:Number(input.value);
}
function classChoice(kind){
  return get(kind+'Class').value==='1'?{plusClass:1}:{};
}
function syncPurchaseClasses(){
  for(const kind of ['power','armor','weapon']){
    const picker=get(kind+'Class');
    if(picker.options){
      picker.options[0].textContent='Class '+draft.size+' · Robot';
      picker.options[1].textContent='Class '+(draft.size+1)+' · +1 Class';
    }
  }
}
function weaponList(){return weaponTypes[get('weaponCategory').value||'Melee'];}
function selectedWeaponMods(){
  return [...get('weaponMods').querySelectorAll('select,input:checked')].map(el=>el.value).filter(Boolean);
}
function drawWeaponMods(selected=[]){
  const groups=weaponOptions[get('weaponCategory').value||'Melee'];
  const label=(name,lf)=>name+' · '+scaledCost(lf,draft.size+(classChoice("weapon").plusClass||0))+' LF';
  const choices=Object.entries(groups).filter(([key])=>key!=='General').map(([key,prices])=>
    '<label>'+key+'<select data-group="'+key+'"><option value="">None</option>'+
    Object.entries(prices).map(([name,lf])=>'<option value="'+name+'" '+(selected.includes(name)?'selected':'')+'>'+label(name,lf)+'</option>').join('')+'</select></label>');
  get('weaponMods').innerHTML='<fieldset>'+choices.join('')+'</fieldset><h4>General modifications</h4>'+
    Object.entries(groups.General).map(([name,lf])=>'<label class="toggle"><input type="checkbox" value="'+name+'" '+(selected.includes(name)?'checked':'')+'>'+label(name,lf)+'</label>').join('');
}
get('weaponMods').onchange=quoteWeapon;
function weaponSelection(){
  const targets=[...get('weaponTargets').querySelectorAll(':checked')].map(targetValue);
  return {scaledRating:true,...classChoice('weapon'),weaponMods:selectedWeaponMods(),name:weaponKey(get('weaponName').value,get('weaponPoints').value),targets,
    id:draft.items.reduce((n,item)=>Math.max(n,item.id),0)+1};
}
function quoteWeapon(){
  try{
    const item=weaponSelection();
    const price=priceItems([...draft.items,item],draft.size,draft.features).at(-1);
    get('weaponQuote').textContent=price+' LF · Class '+(draft.size+(item.plusClass||0))+' · '+item.targets.length+' selected';
    get('addWeapon').disabled=false;
  }catch(error){
    get('weaponQuote').textContent=error.message;
    get('addWeapon').disabled=true;
  }
}
function weaponRatings(preserve=false){
  const previous=get("weaponPoints").value;
  drawWeaponMods(preserve===true?selectedWeaponMods():[]);
  const [,low,high]=weaponList().find(([name])=>name===get('weaponName').value)||weaponList()[0];
  const [min,max]=ratingRange(low,high,draft.size,classChoice('weapon').plusClass);
  get('weaponPoints').innerHTML=Array.from({length:max-min+1},(_,i)=>'<option>'+(min+i)+'</option>').join('');
  if(preserve===true&&previous>=min&&previous<=max)get('weaponPoints').value=previous;
  quoteWeapon();
}
get('weaponClass').onchange=()=>weaponRatings(true);
function weaponNames(){
  get('weaponName').innerHTML=weaponList().map(([name])=>'<option>'+name+'</option>').join('');
  weaponRatings();
}
get('weaponCategory').onchange=weaponNames;
get('weaponName').onchange=weaponRatings;
get('weaponPoints').onchange=get('weaponTargets').onchange=quoteWeapon;
get('addWeapon').onclick=()=>{
  const item=weaponSelection();
  updateItems([...draft.items,item]);
  get('weaponNotice').textContent=draft.items.some(i=>i.id===item.id)?'Purchased '+item.name:get('notice').textContent;
};
get('weaponRows').onclick=e=>{
  if(!e.target.dataset.id)return;
  updateItems(draft.items.filter(i=>i.id!==Number(e.target.dataset.id)));
  get('weaponNotice').textContent=get('notice').textContent;
};
weaponNames();
function drawItems(resetTargets=false){
  drawRatings();
  drawOrder();
  drawProfiles();
  drawFeatures();
  const labels=new Map([[0,'Robot']]);
  for (const item of draft.items) {
    if (Object.hasOwn(transformations,item.name)) labels.set(item.id,item.name+' #'+item.id);
  }
  for(const [id,part] of partsFor(draft.items,draft.features)) labels.set(id,part.label);
  // All names come from the validated catalog. IDs are positive integers.
  const selected=new Set(resetTargets?[]:[...get('targets').querySelectorAll(':checked')].map(targetValue));
  get('targets').innerHTML=[...labels].map(([id,name])=>
    '<label><input type="checkbox" value="'+id+'" '+((selected.size?selected.has(id):id===0)?'checked':'')+'>'+name+'</label>').join('');
  syncPurchaseClasses();
  if(resetTargets)weaponRatings(true);
  const chosen=new Set(resetTargets?[]:[...get('weaponTargets').querySelectorAll(':checked')].map(targetValue));
  get('weaponTargets').innerHTML=[...labels].map(([id,name])=>
    '<label><input type="checkbox" value="'+id+'" '+((chosen.size?chosen.has(id):id===0)?'checked':'')+'>'+name+'</label>').join('');
  get('weaponNotice').textContent='';
  quoteWeapon();
  drawPurchases(labels);
  filterPowers();
  quoteArmor();
  get('notice').textContent='';
}
function drawPurchases(labels){
  if(!labels){
    labels=new Map([[0,'Robot']]);
    for(const item of draft.items) if(Object.hasOwn(transformations,item.name)) labels.set(item.id,item.name+' #'+item.id);
    for(const [id,part] of partsFor(draft.items,draft.features)) labels.set(id,part.label);
  }
  const costs=priceItems(draft.items,draft.size,draft.features);
  const left=remainingRolls(draft);
  get('rollSummary').textContent=Number.isInteger(left)&&left>=0?left+' rerolls left · '+spentRolls(draft)+' used on transformations, powers and armor':'Check reroll counts in Programming.';
  get('weaponRows').innerHTML=draft.items.map(({name,id,targets},i)=>weaponPrices.has(name)?
    '<div class="line"><span>'+name+purchaseClassText(draft.items[i],draft.size)+modificationText(draft.items[i])+' · '+targets.map(t=>labels.get(t)).join(', ')+'</span><strong>'+costs[i]+
    ' LF</strong><button type="button" data-id="'+id+'">Remove</button></div>':'').join('')||'<p>No weapons purchased.</p>';
  get('rows').innerHTML=draft.items.map(({id,name,targets,fitting,roll},i)=>{
    if(Object.hasOwn(transformations,name)||weaponPrices.has(name)) return '';
    const details=(fitting?' · '+fitting:'')+' · '+(allModes(name)?'All modes':targets.map(t=>labels.get(t)).join(', '));
    const increase=draft.ratings.find(r=>r.id===id)?.amount||0;
    const percent=roll&&!takeIn(name)?' · '+roll.value+'%'+(increase?' + '+increase+' = '+(roll.value+increase)+'%':''):'';
    const remove=roll?'':'<button type="button" data-id="'+id+'">Remove</button>';
    const button=(powerDie(name)||takeIn(name))?'<button type="button" data-roll="'+id+'" '+(roll&&!(left>=1)?'disabled':'')+'>'+
      (roll?'Reroll':takeIn(name)?'Roll 1d8 Energon':'Roll Percentage')+'</button>':'';
    const adjust=cumulative(name)?'<button type="button" aria-label="Decrease resistance" data-adjust="'+id+'" data-step="-1" '+((draft.items[i].points||1)===1?'disabled':'')+'>−</button><button type="button" aria-label="Increase resistance" data-adjust="'+id+'" data-step="1">+</button>':'';
    return '<div class="line"><span>'+name+purchaseClassText(draft.items[i],draft.size)+armorText(draft.items[i])+details+percent+'</span><strong>'+costs[i]+' LF</strong>'+adjust+button+remove+'</div>';
  }).join('');
}
function updateItems(items,modeMessage=""){
  try {
    replaceItems(draft,items);
    drawItems();
    refresh();
    statusLine.textContent='Unsaved changes';
    get('modeNotice').textContent=modeMessage;
    get('modeNotice').className='readout';
  } catch(error) {
    const notice=get(modeMessage?'modeNotice':'notice');
    notice.textContent=error.message;
    notice.className='bad';
  }
}
function armorPurchase(){
  const name=get('armor').value;
  const targets=allModes(name)?[]:[...get('targets').querySelectorAll(':checked')].map(targetValue);
  const id=draft.items.reduce((n,item)=>Math.max(n,item.id),0)+1;
  return {id,name,targets,...classChoice("armor"),...(cumulative(name)?{points:Number(get('armorPoints').value??1)}:{})};
}
function quoteArmor(){
  const item=armorPurchase(),quote=get('armorQuote'),button=get('addArmor');
  get('armorPointBox').hidden=!cumulative(item.name);
  quote.hidden=false;
  button.disabled=false;
  button.textContent=cumulative(item.name)?'Add points':'Add armor';
  if(quote.hidden)return;
  try{
    const cost=priceItems([...draft.items,item],draft.size,draft.features).at(-1);
    if(takeIn(item.name)){
      quote.textContent=cost+' LF · Roll 1d8 Energon after purchase';
      return;
    }
    if(!cumulative(item.name)){quote.textContent=cost+' LF';return;}
    const summary=item.targets.map(t=>{
      const rank=draft.items.filter(i=>i.name===item.name&&i.plusClass===item.plusClass&&i.targets.includes(t)).reduce((n,i)=>n+(i.points||1),0);
      const label=t===0?'Robot':draft.items.find(i=>i.id===t)?.name+' #'+t;
      return (typeof t==='string'?partsFor(draft.items,draft.features).get(t).label:label)+' '+rank+' → '+(rank+item.points);
    });
    quote.textContent=cost+' LF · '+summary.join(' · ');
  }catch(error){
    quote.textContent=error.message;
    button.disabled=true;
  }
}
get('armor').onchange=()=>{get('armorPoints').value='1';quoteArmor();};
get('armorClass').onchange=get('armorPoints').oninput=quoteArmor;
get('targets').onchange=()=>{quoteArmor();filterPowers();};
function buy(name,targets,fitting,level){
  const id=draft.items.reduce((n,item)=>Math.max(n,item.id),0)+1;
  updateItems([...draft.items,{id,name,targets,...level,...(fitting?{fitting}:{})}]);
}
get('addMode').onclick=()=>{
  const name=get('mode').value;
  const id=draft.items.reduce((n,item)=>Math.max(n,item.id),0)+1;
  updateItems([...draft.items,{id,name,targets:[]}],'Added '+name+' #'+id+' for '+transformations[name]+' LF.');
};
for (const [key,catalog] of Object.entries({Power:powers,Armor:armor,Equipment:equipment})) {
  const picker=get(key.toLowerCase());
  picker.innerHTML=choices(catalog);
  get('add'+key).onclick=()=>{
    if(key==='Armor')return updateItems([...draft.items,armorPurchase()]);
    const targets=allModes(picker.value)?[]:
      [...get('targets').querySelectorAll(':checked')].map(targetValue);
    buy(picker.value,targets,key==='Equipment'?get('fitting').value:undefined,key==='Power'?classChoice('power'):{});
  };
}
get('rows').onclick=({target})=>{
  if(target.dataset.adjust){
    const id=Number(target.dataset.adjust);
    return updateItems(draft.items.map(i=>i.id===id?{...i,points:(i.points||1)+Number(target.dataset.step)}:i));
  }
  if(target.dataset.roll){
    try{
      const id=Number(target.dataset.roll);
      const value=rollPurchase(draft,id);
      drawRatings();
      syncBase();
      drawPurchases();
      refresh(false);
      statusLine.textContent='Unsaved changes';
      get('notice').textContent=draft.items.find(i=>i.id===id).name+' rolled '+value+(takeIn(draft.items.find(i=>i.id===id).name)?' Energon.':'%.');
      get('notice').className='readout';
    }catch(error){
      get('notice').className='bad';
      get('notice').textContent=error.message;
    }
    return;
  }
  if (target.dataset.id) updateItems(draft.items.filter(item=>item.id!==Number(target.dataset.id)));
};
get('action').innerHTML=Object.entries(actions).map(([action,tier])=>
  '<option value="'+action+'">'+action+' · '+tiers[tier]+'</option>').join('');
get('action').innerHTML+='<option value="Custom">Custom action</option>';
function drawMods(){
  const labels=new Map([[0,'Robot']]);
  for(const item of draft.items) if(Object.hasOwn(transformations,item.name)) labels.set(item.id,item.name+' #'+item.id);
  const selected=Number(get('modMode').value);
  get('modMode').innerHTML=[...labels].map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('');
  get('modMode').value=labels.has(selected)?selected:0;
  if (['lower','standard','superior'].some(k=>!Number.isSafeInteger(draft[k])||draft[k]<0)) {
    get('modRows').textContent='Correct the manual Minus entries to see credit allocation.';
    return;
  }
  const {rows}=modifiers(draft);
  get('modRows').innerHTML=draft.mods.map(({action,mode,points},i)=>{
    const {cost,credited}=rows[i];
    const detail=points>0?'+'+points:points+' ('+credited+' credited)';
    return '<div class="line"><span>'+escapeText(modName(draft.mods[i]))+' '+detail+' · '+labels.get(mode)+'</span><strong>'+cost+
      ' LF</strong><button type="button" data-index="'+i+'">Remove</button></div>';
  }).join('');
}
function updateMods(mods){
  try {
    modifiers({...draft,mods});
    draft.mods=mods;
    get('modError').textContent='';
    statusLine.textContent='Unsaved changes';
    refresh();
  } catch(error) {get('modError').textContent=error.message;}
}
get('addMod').onclick=()=>updateMods([...draft.mods,{action:get('action').value,
    mode:Number(get('modMode').value),points:get('points').valueAsNumber,
  ...(get('action').value==='Custom'?{custom:get('customAction').value.trim(),tier:Number(get('customTier').value)}:{}),
  ...(get('condition').value?.trim()?{condition:get('condition').value.trim()}:{})}]);
get('modRows').onclick=({target})=>{
  if(target.dataset.index!==undefined) updateMods(draft.mods.filter((_,i)=>i!==Number(target.dataset.index)));
};
function syncExtras(){
  for(const second of [false,true]){
    const pool=impressionPool(draft,null,second);
    const message=get(second?'secondImpSummary':'impSummary');
    message.textContent=pool.free+' from Morale + '+pool.paid+' bought · '+pool.used+' of '+pool.total+' assigned · '+
      (pool.left<0?(-pool.left)+' over budget':pool.left+' left');
    if(pool.values.some(n=>n>20))message.textContent+=' · Maximum 20 per rating';
    for(const [i,value] of pool.values.entries()){
      const input=fields[(second?'secondImp':'imp')+i];
      input.max=Math.min(20,Math.max(0,value+pool.left));
    }
  }
  get('secondPanel').hidden=!draft.dual;
  fields.weakness.disabled=Boolean(draft.noWeakness);
  fields.secondClose.max=fields.secondRanged.max=draft.grant;
  get('secondSummary').textContent='';
  get('extraSummary').textContent='';
}
function extraSummary(x){
  const s=x.secondCombat;
  const unused=Math.max(0,9-draft.secondInt-draft.secondMorale-draft.secondWill);
  get('secondSummary').textContent='Close '+s.close+' · Ranged '+s.ranged+' · '+unused+
    ' free mental points left · Mechanic '+(draft.secondInt*3+draft.secondMechanic)+'% · Takeover '+
    draft.takeover+'% under stress, '+Math.max(0,draft.takeover-25)+'% on transformation · '+x.secondary+' LF including activation';
  get('extraSummary').textContent='Mechanic '+(draft.intelligence*3+draft.mechanic)+'% · Extra programming and personality '+x.cost+' LF';
}
function drawRatings(){
  const eligible=draft.items.filter(i=>Object.hasOwn(transformations,i.name)||Object.hasOwn(powers,i.name));
  get('ratingTarget').innerHTML=eligible.map(i=>'<option value="'+i.id+'">'+i.name+' #'+i.id+'</option>').join('');
  get('addRating').disabled=!eligible.length;
  get('ratingRows').innerHTML=ratingRows(draft).map(row=>'<div class="line"><span>'+row.name+' #'+row.id+
    ' · '+row.type+' · '+row.start+'% → '+(row.start+row.amount)+'%</span><strong>'+row.cost+
    ' LF</strong><button data-id="'+row.id+'">Remove</button></div>').join('');
  get('ratingError').textContent='';
}
function setRatings(ratings){
  try {
    ratingRows({...draft,ratings});
    draft.ratings=ratings;
    drawRatings();
    drawOrder();
    drawPurchases();
    refresh(false);
    statusLine.textContent='Unsaved changes';
  } catch(error){ get('ratingError').textContent=error.message; }
}
get('addRating').onclick=()=>{
  const id=Number(get('ratingTarget').value);
  const item=draft.items.find(i=>i.id===id);
  if(!item) return;
  if(Object.hasOwn(transformations,item.name)&&!draft.modeRoll){
    get('ratingError').textContent='Roll transformations in Class & Structure first.';
    return;
  }
  const type=Object.hasOwn(transformations,item.name)?'Transformation':get('unaidable').checked?'Unaidable':'Power';
  setRatings([...draft.ratings,{id,type,start:get('ratingBase').valueAsNumber,amount:get('ratingAmount').valueAsNumber}]);
};
get('ratingRows').onclick=({target})=>{
  if(target.dataset.id) setRatings(draft.ratings.filter(row=>row.id!==Number(target.dataset.id)));
};
const featurePicker=get('feature');
featurePicker.innerHTML=Object.entries(features).map(([name,cost])=>
  '<option value="'+name+'">'+name+' · '+cost+' LF</option>').join('');
featurePicker.onchange=()=>{
  const name=featurePicker.value;
  get('limbBox').hidden=!['Stretching Limb','Added Limb'].includes(name);
  get('strengthBox').hidden=name!=='Strength Class Increase';
  get('vehicleBox').hidden=name!=='Vehicular Add-Ons';
  get('unitBox').hidden=name!=='Self Operating Unit';
  get('cassetteBox').hidden=name!=='Cassette Component';
  get('featureError').textContent='';
};
get('rollCassette').onclick=()=>{
  const die=()=>1+Math.floor(Math.random()*20);
  get('roll').value=die()+die();
};
function drawFeatures(){
  const modes=draft.items.filter(i=>Object.hasOwn(transformations,i.name));
  get('strengthTarget').innerHTML='<option value="0">Robot</option>'+modes.filter(i=>i.name.startsWith('Pretender Shell')).map(i=>'<option value="'+i.id+'">'+i.name+' #'+i.id+'</option>').join('');
  get('vehicle').innerHTML=modes.map(i=>'<option value="'+i.id+'">'+i.name+' #'+i.id+'</option>').join('');
  get('featureRows').innerHTML=featureRows(draft).map(({record,detail,cost},i)=>
    '<div class="line"><span>'+record.name+(draft.features[i].partId?' #'+draft.features[i].partId:'')+' · '+detail.replaceAll('&','&amp;').replaceAll('<','&lt;')+
    '</span><strong>'+cost+' LF</strong><button type="button" data-index="'+i+'">Remove</button></div>').join('');
  stats.forEach((key,i)=>fields[key].max=structuralLimits(draft.size,draft.features)[i]);
  get('featureError').textContent='';
}
function updateFeatures(rows){
  try{
    replaceFeatures(draft,rows);
    drawItems();
    refresh(false);
    statusLine.textContent='Unsaved changes';
  } catch(error){get('featureError').textContent=error.message;}
}
get('addFeature').onclick=()=>updateFeatures([...draft.features,{
  name:featurePicker.value,limb:get('limb').value,mode:Number(get(featurePicker.value==='Strength Class Increase'?'strengthTarget':'vehicle').value),
  offset:Number(get('offset').value),combine:get('combine').checked,roll:get('roll').valueAsNumber,
  body:['partMajor','partModerate','partMinor'].map(key=>get(key).valueAsNumber)
}]);
get('featureRows').onclick=({target})=>{
  if(target.dataset.index!==undefined) updateFeatures(draft.features.filter((_,i)=>i!==Number(target.dataset.index)));
};
function sheet(r){
  const b=current(draft), c=r.combat, s=r.extra.secondCombat;
  const lines=[
    (draft.finalized?"FINALIZED":"CREATION DRAFT")+(draft.actionmaster?" · Actionmaster":"") ,
    [draft.characterName||'Unnamed character',draft.faction,draft.role].filter(Boolean).join(' · '),
    [draft.player&&'Player '+draft.player,draft.race,draft.gender].filter(Boolean).join(' · '),
    'Moral weakness · '+(draft.noWeakness?'None':draft.weakness||'Unspecified'),
    'Class '+draft.size+' · Strength Class '+(draft.size+Number(draft.items.some(item=>item.name==='Split I'))+Number(draft.features.some(f=>f.name==='Strength Class Increase'&&f.mode===0))),
    'Major / Moderate / Minor · '+[b.major,b.moderate,b.minor].join(' / ')+' · Energon '+r.energon,
    'Intelligence / Morale / Willpower · '+[draft.intelligence,draft.morale,draft.willpower].join(' / '),
    (draft.finalized?'Starting Close ':'Close ')+c.close+' · Ranged '+c.ranged+' · Mechanic '+(3*draft.intelligence+draft.mechanic)+'%',
    'Campaign grant '+draft.grant+' · Starting Glory '+c.glory+' · Rerolls left '+c.remaining,
    'Languages +'+draft.languages+' · Burn +'+draft.burn+' · Impression +'+draft.impression+' · Ship XP '+draft.ship
  ];
  for(const second of draft.dual?[false,true]:[false]){
    const pool=impressionPool(draft,null,second);
    lines.push((second?'Second personality · ':'')+'Impressions · '+impressionLines(pool).map(([key,n])=>key+' '+n).join(' · '));
  }
  if(draft.dual) lines.push('',draft.secondName||'Second personality',
    'Intelligence / Morale / Willpower · '+[draft.secondInt,draft.secondMorale,draft.secondWill].join(' / '),
    'Close '+s.close+' · Ranged '+s.ranged+' · Mechanic '+(3*draft.secondInt+draft.secondMechanic)+'%',
    'Takeover '+draft.takeover+'% · Transformation '+Math.max(0,draft.takeover-25)+'%');
  const parts=partsFor(draft.items,draft.features);
  const label=id=>id===0?'Robot':parts.get(id)?.label??(draft.items.find(i=>i.id===id).name+' #'+id);
  const costs=priceItems(draft.items,draft.size,draft.features);
  if(draft.items.length) lines.push('','PURCHASES');
  draft.items.forEach(({id,name,targets},i)=>lines.push(label(id)+purchaseClassText(draft.items[i],draft.size)+modificationText(draft.items[i])+armorText(draft.items[i])+(draft.items[i].fitting?" · "+draft.items[i].fitting:"")+(allModes(name)?' · All modes':targets.length?' · '+targets.map(label).join(', '):'')+' · '+costs[i]+' LF'));
  for(const item of draft.items) if(item.roll&&!takeIn(item.name)&&!draft.ratings.some(row=>row.id===item.id))
    lines.push(item.name+' #'+item.id+' · '+item.roll.value+'%');
  for(const m of modeStats(draft)) if(m.value!==null) lines.push(m.name+' #'+m.id+' · '+m.value+'%');
  for(const row of r.extra.ratings.filter(row=>row.type!=='Transformation')) lines.push(row.name+' #'+row.id+' · '+(row.start+row.amount)+'%');
  const splits=splitLines(draft);
  if(splits.length) lines.push('','SPLIT SECTIONS',...splits);
  if(draft.features.length) lines.push('','FEATURES & COMPONENTS');
  for(const [i,f] of featureRows(draft).entries()) lines.push(f.record.name+(draft.features[i].partId?" #"+draft.features[i].partId:"")+' · '+f.detail+' · '+f.cost+' LF');
  if(draft.mods.length) lines.push('','MODIFIERS');
  for(const m of draft.mods) lines.push(label(m.mode)+' · '+modName(m)+' '+(m.points>0?'+':'')+m.points);
  lines.push('','LIFEFORCE','Budget '+b.budget+' · Other purchases '+draft.other+' · Other credits '+draft.credits+' · Minus credits '+r.minus,
    'Starting LF '+r.total);
  if(r.error) lines.push(r.error);
  get('sheetText').textContent=lines.join('\n');
}
get('printSheet').onclick=()=>window.print();
function escapeText(text){return text.replaceAll('&','&amp;').replaceAll('<','&lt;');}
get('action').onchange=()=>{get('customFields').hidden=get('action').value!=='Custom';};
function drawProfiles(){
  const parts=[...partsFor(draft.items,draft.features)].filter(([,p])=>p.parent&&draft.items.some(i=>i.id===p.parent&&i.name!=='Split I'));
  get('profiles').hidden=!parts.length;
  get('profileTarget').innerHTML=parts.map(([id,p])=>'<option value="'+id+'">'+p.label+'</option>').join('');
  showProfile();
}
function showProfile(){
  const p=draft.profiles.find(row=>row.id===get('profileTarget').value);
  get('profileName').value=p?.name||'';
  for(const key of profileFields) get('p'+key).value=p?.[key]??(mental.includes(key)?3:current(draft)[key]);
  get('profileStatus').textContent=p?'Applied to sheet.':'Apply to include these values on the sheet.';
}
get('profileTarget').onchange=showProfile;
function editProfile(clear){
  try{
    const id=get('profileTarget').value;
    const profiles=draft.profiles.filter(p=>p.id!==id);
    if(!clear) profiles.push({id,name:get('profileName').value.trim(),
      ...Object.fromEntries(profileFields.map(k=>[k,get('p'+k).valueAsNumber]))});
    draft.profiles=splitProfiles({...draft,profiles});
    showProfile();
    refresh(false);
    statusLine.textContent='Unsaved changes';
  }catch(error){get('profileStatus').textContent=error.message;}
}
get('applyProfile').onclick=()=>editProfile(false);
get('clearProfile').onclick=()=>editProfile(true);
get('actionmaster').onchange=()=>{
  draft.actionmaster=get('actionmaster').checked;
  statusLine.textContent='Unsaved changes';
  refresh(false);
};
function review(result){
  get('editor').inert=draft.finalized;
  get('actionmaster').checked=draft.actionmaster;
  get('finish').hidden=draft.finalized;
  get('editCopy').hidden=!draft.finalized;
  const issues=finishIssues(draft,result);
  get('finish').disabled=issues.length>0;
  get('reviewStatus').textContent=draft.finalized?'Finalized · Creation inputs locked.':
    issues.length?issues.join('\n'):'Ready to save a locked character as a new roster entry.';
}
get('editCopy').onclick=()=>{
  draft=restore(serialize({...draft,events:[],finalized:false}));
  populate();
  statusLine.textContent='Editable copy · unsaved';
};
get('finish').onclick=()=>{
  try{
    const completed=finalize(draft);
    const {raw,entries}=readRoster();
    if(raw!==rosterSnapshot){displayRoster(raw);throw Error('Roster changed. Review it before finalizing.');}
    if(!confirm('Save a new locked character to the roster? Existing entries stay unchanged.')) return;
    entries.push(serialize(completed));
    const updated=JSON.stringify(entries);
    localStorage.setItem(rosterKey,updated);
    displayRoster(updated,entries.length-1);
    activeRecord={index:entries.length-1,original:entries.at(-1)};
    draft=completed;
    populate();
    rosterStatus.textContent=statusLine.textContent='Finalized in roster · Quick draft unchanged.';
  }catch(error){get('reviewStatus').textContent=error.message;}
};
// Keep the open character bound to its exact roster record, independent of dropdown selection.
let activeRecord=null;
let currentUpgrades=new Map();
const eventKind=get('eventKind'),eventTarget=get('eventTarget');
function updateModeRoll(){
  const button=get('rollMode'),left=remainingRolls(draft);
  const ready=draft.items.some(i=>Object.hasOwn(transformations,i.name));
  button.textContent=draft.modeRoll?'Reroll d10':'Roll d10';
  button.disabled=draft.finalized||!ready||Boolean(draft.modeRoll&&!(left>=1));
  const result=draft.modeRoll?'Rolled '+draft.modeRoll+' · '+(80+draft.modeRoll)+'% base':ready?'First roll free':'Add a transformation first';
  get('modeRoll').textContent=result+' · '+(Number.isInteger(left)&&left>=0?left+' rerolls left':'Check Programming');
}
get('rollMode').onclick=()=>{
  try{
    rollTransformations(draft);
    drawRatings();
    drawOrder();
    drawPurchases();
    refresh(false);
    statusLine.textContent='Unsaved changes';
  }catch(error){get('modeNotice').textContent=error.message;}
};
function syncBase(){
  const mode=modeStats(draft).find(m=>m.id===Number(get('ratingTarget').value));
  const base=get('ratingBase');
  const power=draft.items.find(item=>item.id===Number(get('ratingTarget').value))?.roll;
  if(power){base.value=power.value;base.readOnly=true;}
  else if(mode){base.value=mode.start??'';base.readOnly=true;}
  else if(base.readOnly){base.readOnly=false;base.value='';}
  get('unaidable').disabled=!!mode;
  get('addRating').disabled=!get('ratingTarget').value||!!(mode&&!draft.modeRoll);
}
get('ratingTarget').onchange=syncBase;
function drawOrder(){
  updateModeRoll();
  const modes=modeStats(draft);
  get('modeOrder').innerHTML=modes.map((m,i)=>'<div class="line"><span>'+(i+1)+'. '+m.name+' #'+m.id+
    ' · '+transformations[m.name]+' LF</span><strong>'+(m.value===null?'Unrated':m.value+'%')+'</strong>'+
    '<button type="button" data-up="'+i+'" '+(i?'':'disabled')+'>Move up</button><button type="button" data-remove="'+m.id+'">Remove</button></div>').join('')||'<p>No transformations yet.</p>';
  syncBase();
}
get('modeOrder').onclick=({target})=>{
  if(target.dataset.remove){
    const id=Number(target.dataset.remove);
    updateItems(draft.items.filter(item=>item.id!==id),'Removed transformation #'+id+'.');
    return;
  }
  const n=Number(target.dataset.up);
  const items=[...draft.items];
  const ids=items.flatMap((item,i)=>Object.hasOwn(transformations,item.name)?[i]:[]);
  if(!Number.isInteger(n)||n<1||n>=ids.length)return;
  const a=ids[n],b=ids[n-1];
  [items[a],items[b]]=[items[b],items[a]];
  updateItems(items,'Transformation order updated.');
};
function drawFittings(){
  const list=fittingOptions(get('equipment').value||'');
  const options=list.includes('Internal')?['External','Internal']:['',...list];
  get('fitting').hidden=!list.length;
  get('fitting').innerHTML=options.map(f=>'<option value="'+f+'">'+(f==='Extension'?'Extension · 120 base LF':f==='Mounted'?'Mounted · 20 base LF':f||'Standard')+'</option>').join('');
}
get('equipment').onchange=drawFittings;
drawFittings();
const noAmount=['advance','journal','robot'];
function pendingEntry(){
  const kind=eventKind.value;
  const upgrade=kind==='upgrade'?currentUpgrades.get(get('upgradePower').value):null;
  return {kind,target:kind==='transform'?get('destination').value:['consume','refuel'].includes(kind)?get('energySource').value:kind==='advance'?eventTarget.value:kind==='upgrade'?get('upgradePower').value:'',date:get('eventDate').value,
    amount:upgrade?.result||noAmount.includes(kind)?1:get('eventAmount').valueAsNumber,
    note:get('eventNote').value.trim()};
}
function quoteEntry(){
  get('eventTargetBox').hidden=eventKind.value!=='advance';
  const power=eventKind.value==='upgrade';
  const selected=power&&currentUpgrades.get(get('upgradePower').value);
  get('powerBox').hidden=get('powerNote').hidden=!power;
  const transform=eventKind.value==='transform';
  get('transformBox').hidden=!transform;
  get('sourceBox').hidden=!['consume','refuel'].includes(eventKind.value);


  get('amountLabel').textContent=transform?'d100 result':power?'Intervals · one purchase':'Amount';
  get('amountBox').hidden=noAmount.includes(eventKind.value)||(power&&(!selected||!!selected.result));
  try{
    const result=progress(draft,[...draft.events,pendingEntry()]);
    get('quote').textContent=result.history.at(-1).description+' → '+result.available+' LF remaining';
    get('postEvent').disabled=!activeRecord;
  }catch(error){
    get('quote').textContent=error.message;
    get('postEvent').disabled=true;
  }
}
function showPlay(reset){
  get('play').hidden=get('playLink').hidden=!draft.finalized;
  if(!draft.finalized){activeRecord=null;return;}
  const p=progress(draft);
  const summary=p.available+' LF available · '+p.glory+' Glory · Popularity change '+p.popularity;
  const lines=[...p.targets.entries()].filter(([k])=>!stats.includes(k)).map(([,t])=>t).filter(t=>t.value!==null&&(!t.optional||t.value!==0)).map(t=>t.label+' '+t.value);
  const energy=Math.ceil(stats.reduce((n,k)=>n+p.targets.get(k).value,0)/2);
  const source=get('energySource'),oldSource=source.value;
  source.innerHTML=[...p.pools].map(([id,pool])=>'<option value="'+id+'">'+pool.label+' · '+pool.value+'</option>').join('');
  source.value=!reset&&p.pools.has(oldSource)?oldSource:'robot';
  const rated=modeStats(draft).filter(m=>p.targets.has('rating.'+m.id));
  get('destination').innerHTML=rated.length?rated.map(m=>'<option value="rating.'+m.id+'">'+m.name+' #'+m.id+' · '+p.targets.get('rating.'+m.id).value+'%</option>').join(''):'<option value="">No rated modes</option>';
  lines.push('Active mode '+p.activeMode);if(p.martial)lines.push('Martial Master (included in levels) · +2 Close, −1 Ranged · +2 Hex Dodge');
  for(const k of stats) lines.push(k+' '+p.battle.current(k)+'/'+p.targets.get(k).value); lines.push('Normal Energon '+energy);
  for(const pool of p.pools.values()) lines.push(pool.label+' Energon '+pool.value+(pool.max?'/'+pool.max:''));
  for(const [id,name] of p.upgrades) lines.push('#'+id+' · '+name);
  for(const second of draft.dual?[false,true]:[false])lines.push((second?'Second · ':'')+'Unassigned Impressions '+impressionPool(draft,p.targets,second).left);
  if(p.removed)lines.push('Moral weakness removed');
  for(const i of p.items){
    if(i.classGain||itemBenefits(i)||!draft.items.some(old=>old.id===i.id)||i.targets.length!==draft.items.find(old=>old.id===i.id)?.targets.length)
      lines.push((p.upgrades.get(i.id)||i.name)+' #'+i.id+' · C'+(draft.size+(i.plusClass||0)+(i.classGain||0))+itemBenefits(i)+armorText(i));
  }
  currentUpgrades=upgradeChoices(p,p.upgrades);
  const choices=[...currentUpgrades];
  get('upgradePower').innerHTML='<option value="">'+(choices.length?'Choose a purchase':'No eligible purchases')+'</option>'+
    choices.map(([id,opt])=>'<option value="'+id+'">'+opt.label+'</option>').join('');
  get('upgradePower').value='';
  get('campaignBalance').textContent=summary;
  get('campaignStats').textContent=lines.join(' · ');
  get('sheetText').textContent+='\n\nCURRENT CAMPAIGN\n'+summary+'\n'+lines.join(' · ');
  get('balance').textContent=p.available.toLocaleString()+' LF available';
  output.textContent=output.textContent.replace('Available LF','Starting LF')+'\nCurrent campaign balance '+p.available+' LF';
  const previous=eventTarget.value;
  const groups=new Map();
  for(const [id,t] of p.targets){
    if(id==='impression'||id==='second.impression')continue;
    const group=t.optional&&t.value===0?'New Bonuses':t.group?'Bonuses and Minuses':'Attributes and ratings';
    if(!groups.has(group)) groups.set(group,[]);
    groups.get(group).push('<option value="'+id+'">'+escapeText(t.label)+(t.value===null?'':' ('+t.value+')')+'</option>');
  }
  eventTarget.innerHTML=[...groups].map(([title,rows])=>'<optgroup label="'+title+'">'+rows.join('')+'</optgroup>').join('');
  eventTarget.value=!reset&&p.targets.has(previous)?previous:'major';
  if(reset){
    const now=new Date();
    get('eventDate').value=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
    eventKind.value='award';
    get('eventAmount').value='';
    get('eventNote').value='';
    get('eventStatus').textContent=activeRecord?'Entries save to the open character.':'Open a finalized roster entry to record transactions.';
  }
  if(typeof drawAdvancement==='function')drawAdvancement(p,reset);
  get('historyTitle').textContent='Session history · '+p.history.length+' entries';
  get('history').textContent=p.history.reverse().map(h=>h.date+' · '+h.description+' · '+h.available+' LF'+(h.note?' — '+h.note:'')).join('\n');
  quoteEntry();
}
for(const id of ['energySource','destination','upgradePower','eventKind','eventTarget','eventAmount','eventDate','eventNote']) get(id).oninput=quoteEntry;
get('postEvent').onclick=()=>recordEntry(pendingEntry());
function recordEntry(entry,status=get('eventStatus')){
  try{
    if(!activeRecord) throw Error('Open a finalized roster entry first.');
    const next={...draft,events:[...draft.events,entry]};
    const result=progress(next);
    const {index,original}=activeRecord;
    const {raw,entries}=readRoster();
    if(raw!==rosterSnapshot||entries[index]!==original) throw Error('Roster changed. Reopen the character before recording.');
    if(!confirm('Record for '+(draft.characterName||'character '+(index+1))+'? '+result.history.at(-1).description+' · '+result.available+' LF remaining.')) return;
    if(readRoster().raw!==raw) throw Error('Roster changed. Reopen the character.');
    entries[index]=serialize(next);
    const updated=JSON.stringify(entries);
    localStorage.setItem(rosterKey,updated);
    activeRecord={index,original:entries[index]};
    draft=next;
    displayRoster(updated,index);
    get('eventNote').value='';
    get('eventAmount').value='';
    refresh(false);
    showPlay(false);
    status.textContent='Saved to roster · '+result.history.at(-1).description;
  }catch(error){status.textContent=error.message;}
};
populate();
// The quick draft and roster are independent. Never overwrite a stale selection.
const rosterKey=draftKey+'.roster';
const rosterList=get('rosterList'),rosterStatus=get('rosterStatus');
let rosterSnapshot='';
function readRoster(){
  const raw=localStorage.getItem(rosterKey)??'[]';
  const entries=JSON.parse(raw);
  if(!Array.isArray(entries)||entries.some(entry=>typeof entry!=='string'))
    throw Error('Unreadable roster. Saved data has been preserved.');
  return {raw,entries};
}
function rosterTitle(json,index){
  const d=restore(json);
  return (index+1)+'. '+(d.finalized?'[Final] ':'')+(d.characterName.trim()||'Unnamed')+' · Class '+d.size+(d.player?' · '+d.player:'');
}
function displayRoster(raw,selected=0){
  const entries=JSON.parse(raw);
  const options=entries.map((json,i)=>{
    let title;
    try{title=rosterTitle(json,i);}catch{title=(i+1)+'. Unreadable character';}
    return '<option value="'+i+'">'+title.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</option>';
  });
  rosterList.innerHTML=options.join('')||'<option>No saved characters</option>';
  rosterList.value=String(Math.max(0,Math.min(selected,entries.length-1)));
  rosterSnapshot=raw;
  for(const id of ['openCharacter','updateCharacter','removeCharacter']) get(id).disabled=!entries.length;
}
function rosterAction(action){
  try{
    if(action==='newCharacter'){
      if(!confirm('Start a blank character? Unsaved edits will be lost.')) return;
      draft=newDraft();
      populate();
      statusLine.textContent='New character · unsaved';
      rosterStatus.textContent='New character ready. Save a copy to add it to the roster.';
      return;
    }
    const {raw,entries}=readRoster();
    if(raw!==rosterSnapshot){
      displayRoster(raw);
      rosterStatus.textContent='Roster refreshed. Check your selection and try again.';
      return;
    }
    let index=Number(rosterList.value);
    if(action!=='saveCopy'&&!entries[index]) throw Error('Choose a saved character.');
    if(action==='openCharacter'){
      const saved=restore(entries[index]);
      if(!confirm('Open '+rosterTitle(entries[index],index)+'? Unsaved edits will be lost.')) return;
      activeRecord={index,original:entries[index]};
      draft=saved;
      populate();
      statusLine.textContent='Opened from roster. Quick draft unchanged.';
      rosterStatus.textContent='Opened '+rosterTitle(entries[index],index);
      return;
    }
    if(action==='removeCharacter'){
      if(!confirm('Remove '+rosterTitle(entries[index],index)+' from this browser? This cannot be undone.')) return;
      entries.splice(index,1);
    }else{
      if(action==='updateCharacter'&&restore(entries[index]).finalized) throw Error('Finalized entries are locked. Save a copy instead.');
      const json=serialize(draft);
      if(action==='saveCopy') index=entries.length;
      else if(!confirm('Replace '+rosterTitle(entries[index],index)+' with the current character?')) return;
      entries[index]=json;
    }
    const updated=JSON.stringify(entries);
    localStorage.setItem(rosterKey,updated);
    displayRoster(updated,index);
    if(action==='removeCharacter'&&activeRecord){
      if(activeRecord.index===index){
        activeRecord=null;
        get('postEvent').disabled=true;
        get('eventStatus').textContent='Record removed. Open a roster entry before posting.';
      }else if(activeRecord.index>index) activeRecord.index--;
    }
    rosterStatus.textContent=action==='removeCharacter'?'Removed from roster. Current form unchanged.':'Saved '+rosterTitle(entries[index],index);
    if(action!=='removeCharacter') statusLine.textContent='Saved to roster. Quick draft unchanged.';
  }catch(error){rosterStatus.textContent='Roster action failed. '+error.message;}
}
for(const id of ['newCharacter','openCharacter','saveCopy','updateCharacter','removeCharacter'])
  get(id).onclick=()=>rosterAction(id);
try{displayRoster(readRoster().raw);}catch(error){rosterStatus.textContent=error.message;}









function filterPowers(){
  const picker=get('power'), previous=picker.value;
  const results=searchPowers(get('powerQuery').value||'',get('powerTier').value||'');
  picker.innerHTML=results.map(name=>'<option value="'+name+'">'+name+' · '+(powerTiers.get(name)||'Generic')+'</option>').join('');
  picker.value=results.includes(previous)?previous:(results[0]||'');
  picker.disabled=get('addPower').disabled=!results.length;
  const hint=get('powerHint');
  if(!results.length){hint.textContent='No matching powers. Try a different name or tier.';return;}
  const targets=[...get('targets').querySelectorAll(':checked')].map(targetValue);
  const item={name:picker.value,targets,id:draft.items.reduce((n,i)=>Math.max(n,i.id),0)+1,...classChoice('power')};
  try{
    const lf=priceItems([...draft.items,item],draft.size,draft.features).at(-1);
    hint.textContent=results.length+' matches · '+lf+' LF · Class '+(draft.size+(item.plusClass||0));
  }catch(error){hint.textContent=error.message;}
}
get('powerQuery').oninput=get('powerTier').onchange=filterPowers;
get('powerClass').onchange=get('power').onchange=filterPowers;
filterPowers();

function downloadFile(name,content){
  const url=URL.createObjectURL(new Blob([content],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download=name;
  document.body.append(link);
  try{link.click();}finally{link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
  rosterStatus.textContent='Download requested · '+name;
}
get('exportCharacter').onclick=()=>{
  try{
    const name=draft.characterName.trim().replace(/[^a-z0-9_-]+/gi,'-')||'character';
    downloadFile('Forge-v2-'+name+'.json',JSON.stringify(nativeFile(serialize(draft)),null,2));
  }catch(error){rosterStatus.textContent='Export failed. '+error.message;}
};
get('backupRoster').onclick=()=>{
  try{
    const file=packRoster(readRoster().entries,localStorage.getItem(draftKey));
    downloadFile('Forge-v2-roster-'+new Date().toISOString().slice(0,10)+'.json',file);
  }catch(error){rosterStatus.textContent='Backup failed. '+error.message;}
};
get('importFile').onclick=()=>get('filePicker').click();
get('filePicker').onchange=async event=>{
  const input=event.target,file=input.files[0];
  if(!file) return;
  try{
    const text=await file.text();
    const {raw,entries}=readRoster();
    if(raw!==rosterSnapshot){displayRoster(raw);throw Error('Roster changed. Select the file again.');}
    const source=JSON.parse(text);
    if(source?.schemaVersion && Array.isArray(source.powers) && !source.rules && !source.format){
      rosterStatus.textContent='This is a Forge V1 character. Switch to V1 and choose Import JSON to open this file. ';
      const open=document.createElement('button');
      open.type='button';
      open.textContent='Switch to V1';
      open.onclick=()=>document.querySelector('.version-switch').click();
      rosterStatus.append(open);
      return;
    }
    const {additions,skipped}=importPlan(text,entries);
    if(!additions.length){rosterStatus.textContent='All entries are already saved.';return;}
    if(!confirm('Add '+additions.length+' entries to this roster? Skip '+skipped+' exact duplicates.')) return;
    if(readRoster().raw!==raw) throw Error('Roster changed. Select the file again.');
    const updated=JSON.stringify([...entries,...additions]);
    localStorage.setItem(rosterKey,updated);
    displayRoster(updated,entries.length);
    rosterStatus.textContent='Imported '+additions.length+' · Skipped '+skipped+'. Select Open to load a character.';
  }catch(error){rosterStatus.textContent='Import failed. '+error.message;}
  finally{input.value='';}
};
