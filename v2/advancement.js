'use strict';
if(typeof window!=='undefined'){
  const category=get('advKind'),target=get('advTarget'),mode=get('advMode'),score=get('advScore');
  const note=get('advNote'),status=get('advStatus'),date=get('advDate'),submit=get('advBuy');
  let state,rows=[],modes;
  function options(node,pairs,keep){
    const old=node.value;
    node.replaceChildren(...pairs.map(([key,label])=>new Option(label,key)));
    if(keep&&pairs.some(([key])=>String(key)===old))node.value=old;
  }
  const rates={
    major:'60',structure:'40',mental:'500 / 800 / 1,200 / 1,500',across:'500 / 1,000 / 1,600 / 2,400',
    combat:'300 / 600 / 1,000 / 1,500',mechanic:'200 through 50%, then 500',languages:'100',impression:'Assign unused points free, then 130 LF per point',burn:'130',ship:'100',
    weakness:'300',familiar:'200',armor:'Table 7 by class and mode',accessBonus:'Half the original bonus cost',
    bonus0:'150, then +100 every five points',bonus1:'350, then +150 every five points',bonus2:'600, then +200 every five points',
    minus0:'130',minus1:'300',minus2:'500',newPower:'500 × discipline level',newMaster:'4,000',upgrade:'700 per interval',
    accessPower:'300',accessMaster:'1,200',combatRoll:'150 per −1',retaliation:'1,000 per power',powerClass:'1,000',
    masterClass:'2,500',range:'200 per area',percent:'30 through 75%, then 100',unaidable:'130',transformation:'12'
  };
  options(category,Object.entries(table21));
  window.drawAdvancement=(p,reset)=>{
    state=p;
    modes=tableModes(p.items);
    if(reset){
      date.value=get('eventDate').value;
      status.textContent='';
      category.value='major';
    }
    note.value='';
    score.value='';
    get('advBalance').textContent=p.available.toLocaleString()+' LF available';
    get('advHistory').textContent=p.history.filter(h=>h.change<0).slice().reverse().map(h=>h.date+' · '+h.description+(h.note?' · '+h.note:'')).join('\n')||'No LF spent yet.';
    choose(!reset);
  };
  function choose(keep=false){
    const op=category.value;
    get('advRate').textContent='LF cost · '+rates[op]+(['mental','across','combat'].includes(op)?' for levels 1–5 / 6–10 / 11–15 / 16+':'');
    rows=[];
    const push=(key,label,extra={})=>rows.push({key,label,...extra});
    const levels={major:['major'],structure:['moderate','minor'],mental,combat:['close','ranged'],across:['across'],mechanic:['mechanic'],languages:['languages'],burn:['burn'],ship:['ship'],impression:impressionNames.map((_,i)=>'imp'+i)};
    for(const [key,t] of state.targets){
      const name=key.replace(/^second\./,'');
      let eligible=levels[op]?.includes(name);
      if(t.unassigned&&!t.value)continue;
      if(t.group){
        const access=t.value>=0&&[...state.targets.values()].some(o=>o.group===t.group&&o.value>t.value);
        eligible=op===(access?'accessBonus':(t.value<0?'minus':'bonus')+t.tier);
      }
      if(eligible)push(key,t.label+(t.value===null?'':' · '+t.value),{kind:'advance'});
    }
    if(op==='upgrade')for(const [key,opt] of upgradeChoices(state,state.upgrades))push(key,opt.label,{kind:'upgrade',intervals:!opt.result});
    if(op==='weakness'&&!state.removed&&!draft.noWeakness&&draft.weakness.trim())push('weakness',draft.weakness);
    if(op==='armor')for(const name of Object.keys(armor))if(armor[name]>0)push(name,name,{modes:[...modes],input:takeIn(name)?'Energon roll · 1–8':''});
    if(op==='newMaster'||op==='newPower')for(const name of searchPowers('')){
      if(isMasterPower(name)!==(op==='newMaster'))continue;
      const die=powerDie(name);
      push(name,name+' · '+tablePowerCost(name)+' LF',{modes:[...modes],input:die?'Rolled percentage · '+(die===10?'1–100':'10–'+(die*10+9)):''});
    }
    for(const item of state.items){
      const {id,name}=item;
      const label=(state.upgrades.get(id)||name)+' #'+id;
      const power=Object.hasOwn(powers,name),master=isMasterPower(name);
      const rating=state.targets.get('rating.'+id);
      const rateType=rating?.rateType||draft.ratings.find(row=>row.id===id)?.type;
      if(op==='familiar'&&!power&&!modes.has(id)&&!item.familiar)push(id,label);
      if(op==='transformation'&&modes.has(id)||power&&powerDie(name)&&
         (op==='percent'&& !['Unaidable','unaidable'].includes(rateType)||op==='unaidable'&& !['Power','percent'].includes(rateType))){
        push(id,label+(rating?' · '+rating.value+'%':''),{input:rating?'':'GM-approved starting percentage'});
      }
      if(!power)continue;
      if(op===(master?'accessMaster':'accessPower')){
        const missing=[...modes].filter(([k])=>!item.targets.includes(k));
        if(missing.length)push(id,label,{modes:missing});
      }
      if(op===(master?'masterClass':'powerClass'))push(id,label+' · Class '+(draft.size+(item.plusClass||0)+(item.classGain||0)),{modes:master?[['class','Class +1']]:[['class','Class +1'],['duration','Duration +1']]});
      if(op==='range'||op==='combatRoll'||op==='retaliation'&&!item.retaliation)push(id,label+itemBenefits(item));
    }
    options(target,rows.map(r=>[r.key,r.label]),keep);
    target.disabled=!rows.length;
    if(!rows.length)target.add(new Option('No eligible targets',''));
    selectRow();
  }
  function selectRow(){
    const row=rows[target.selectedIndex];
    if(category.value==='impression'&&row){
      const pool=impressionPool(draft,state.targets,row.key.startsWith('second.'));
      get('advRate').textContent=pool.left+' unused Impression points · '+(pool.left?'Assign free':'Next point costs 130 LF')+' · Maximum 20 per rating';
    }
    options(mode,row?.modes||[]);
    get('advModeBox').hidden=!row?.modes;
    get('advModeLabel').textContent=['masterClass','powerClass'].includes(category.value)?'Increase':'Mode';
    get('advScoreBox').hidden=!(row?.input||row?.intervals);
    get('advScoreLabel').textContent=row?.input||'Intervals · one purchase';
    score.value=row?.intervals?'1':'';
    quote();
  }
  function entry(){
    const row=rows[target.selectedIndex];
    if(!activeRecord)throw Error('Open a finalized character from the roster to record advancements.');
    if(!row)throw Error('No eligible target for this character. '+({
      accessBonus:'A bonus must be higher in another mode.',weakness:'No remaining moral weakness.',
      upgrade:'Requires a power with a defined upgrade.',accessPower:'Requires an owned power missing from another mode.',
      accessMaster:'Requires an owned master power missing from another mode.'
    }[category.value]||'Check current purchases and mode assignments.'));
    if(row.input&&!Number.isInteger(score.valueAsNumber))throw Error('Enter '+row.input.toLowerCase()+'.');
    const selected=row.modes?.[mode.selectedIndex]?.[0];
    return {kind:row.kind||'table21',target:row.kind?row.key:JSON.stringify([category.value,row.key,selected,score.valueAsNumber]),
      amount:row.intervals?score.valueAsNumber:1,note:note.value.trim(),date:date.value};
  }
  function quote(){
    submit.disabled=true;
    try{
      const next=progress(draft,[...draft.events,entry()]);
      const h=next.history.at(-1);
      get('advQuote').textContent=h.description+' · '+next.available.toLocaleString()+' LF remaining';
      submit.textContent=h.change===0?'Assign point':'Spend '+(-h.change).toLocaleString()+' LF';
      submit.disabled=!activeRecord;
    }catch(e){get('advQuote').textContent=e.message;submit.textContent='Confirm advancement';}
  }
  category.onchange=()=>choose();
  target.onchange=selectRow;
  mode.onchange=date.oninput=score.oninput=quote;
  submit.onclick=()=>{try{recordEntry(entry(),status);}catch(e){status.textContent=e.message;}};
  if(draft.finalized)drawAdvancement(progress(draft),true);
}


