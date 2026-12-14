'use strict';
if(typeof window!=='undefined'){
  function renderPaper(blank=false){
    const d=draft,r=calculate(d),p=d.finalized?progress(d):null;
    const portrait=get('printPortrait');
    const withPicture=blank||Boolean(d.portrait);
    get('paper').classList.toggle('with-picture',withPicture);
    portrait.hidden=blank||!d.portrait;
    if(!portrait.hidden&&portrait.getAttribute('src')!==d.portrait)portrait.src=d.portrait;
    const targets=p?.targets??advancementTargets(d,r);
    const val=k=>targets.get(k)?.value;
    const sheet=k=>get('sheet'+k);
    const more=new Map(),ctx=document.createElement('canvas').getContext('2d');
    function add(section,text){
      if(blank||!text)return;
      if(!more.has(section))more.set(section,[]);
      more.get(section).push(text);
    }
    function field(k,text,width){
      let value=blank?'':String(text??'');
      ctx.font='bold 11px Arial';
      if(width&&ctx.measureText(value).width>width){
        add('Character details',k.replace(/([a-z])([A-Z])/g,'$1 $2')+' · '+value);
        value='See notes';
      }
      sheet(k).textContent=value;
    }
    function list(k,rows,count,width){
      const lines=[];
      ctx.font='bold 10px Arial';
      for(const [index,text] of (blank?[]:rows).entries()){
        let line='';
        const parts=[];
        for(const word of text.split(/\s+/)){
          const test=line?line+' '+word:word;
          if(line&&ctx.measureText(test).width>width){parts.push(line);line=word;}
          else line=test;
        }
        parts.push(line);
        if(more.has(k)||lines.length+parts.length>(index===rows.length-1?count:count-1)||parts.some(x=>ctx.measureText(x).width>width))add(k,text);
        else lines.push(...parts);
      }
      if(more.has(k)){
        lines.push('Continued in notes');
      }
      sheet(k).replaceChildren(...Array.from({length:count},(_,i)=>{
        const row=document.createElement('div');
        row.className='sheet-list-line';
        row.textContent=lines[i]||'';
        return row;
      }));
    }
    field('Name',d.characterName,121);
    field('Affiliation',d.faction,104);
    field('Function',d.role,107);
    const maximum=stats.reduce((sum,k)=>sum+val(k),0);
    for(const k of stats)field(k[0].toUpperCase()+k.slice(1),p?p.battle.current(k)+' / '+val(k):val(k));
    field('MaxEnergon',maximum);
    field('NormalEnergon',Math.ceil(maximum/2));
    field('Current',p?.pools.get('robot').value??r.energon);
    for(const [k,id] of Object.entries({Intelligence:'intelligence',Willpower:'willpower',Morale:'morale',CloseCombat:'close',RangedCombat:'ranged',ShipExperience:'ship'}))field(k,val(id));
    field('StrengthClass',d.size+Number(d.items.some(i=>i.name==='Split I'))+Number(d.features.some(f=>f.name==='Strength Class Increase'&&f.mode===0)));
    field('SizeClass',d.size);
    field('Burn',2*val('willpower')+val('morale')+val('burn'));
    field('Mechanic',val('mechanic')+'%');
    field('Lifeforce',p?.available??r.available);
    field('Glory',p?.glory??r.combat.glory);
    field('Popularity',p?.popularity??0);
    field('Languages',val('languages')?'+'+val('languages')+' known':'');
    field('MoraleWeakness',p?.removed||d.noWeakness?'None':d.weakness,233);
    field('SpecialFeatures',[d.player&&'Player '+d.player,d.race,d.gender,d.actionmaster&&'Actionmaster'].filter(Boolean).join(' · '),238);
    const plus=[],minus=[],modes=[],power=[],arms=[],gear=[],outfit=[];
    for(const t of targets.values())if(t.group&&t.value)(t.value>0?plus:minus).push(t.label+' '+(t.value>0?'+':'')+t.value);
    const names=new Map([[0,'Robot']]);
    for(const item of d.items)if(Object.hasOwn(transformations,item.name))names.set(item.id,item.name+' #'+item.id);
    for(const [key,part] of partsFor(d.items,d.features))names.set(key,part.label);
    for(const item of p?.items??d.items){
      const {id,name}=item;
      const rating=val('rating.'+id);
      const percent=rating==null?'':' · '+rating+'%';
      if(Object.hasOwn(transformations,name)){modes.push(names.get(id)+percent);continue;}
      const access=allModes(name)?'All modes':item.targets.map(t=>names.get(t)).join(', ');
      const title=p?.upgrades.get(id)||name;
      const line=title+armorText(item)+percent+(item.fitting?' · '+item.fitting:'')+' · C'+(d.size+(item.plusClass||0)+(item.classGain||0))+' · '+access+modificationText(item)+itemBenefits(item);
      (weaponPrices.has(name)?arms:Object.hasOwn(armor,name)?outfit:Object.hasOwn(powers,name)?power:gear).push(line);
    }
    for(const f of featureRows(d))gear.push(f.record.name+' · '+f.detail);
    for(const second of d.dual?[false,true]:[false]){
      const pool=impressionPool(d,targets,second);
      const labels=['Ambition','Fast Talk','Finesse','Intimidation','Trust'];
      const scores=pool.values.map((n,i)=>labels[i]+' '+n);
      const lines=['Impressions · '+scores.slice(0,3).join(' · '),scores.slice(3).join(' · ')+' · Unassigned '+pool.left];
      if(second)for(const line of lines)add('Second personality',line);
      else sheet('Impressions').textContent=blank?'Impressions · Ambition ___   Fast Talk ___   Finesse ___\nIntimidation ___   Trust ___   Unassigned ___':lines.join('\n');
    }
    if(d.dual){
      const prefix='second.';
      add('Second personality',(d.secondName||'Secondary')+' · Takeover '+d.takeover+'%');
      add('Second personality',['intelligence','morale','willpower','close','ranged','mechanic'].map(k=>k+' '+val(prefix+k)).join(' · '));
    }
    for(const text of splitLines(d))add('Split sections',text);
    list('Bonuses',plus,6,208);list('Minuses',minus,3,208);
    list('Transformations',modes,withPicture?5:7,289);
    list('Powers',power,withPicture?15:30,withPicture?390:346);
    list('Weapons',arms,9,348);list('Armors',outfit,9,348);list('Equipment',gear,12,348);
    const extra=get('continuation');
    extra.replaceChildren();
    function append(tag,text){
      const node=document.createElement(tag);node.textContent=text;extra.append(node);
    }
    if(more.size)append('h1',(d.characterName||'Character')+' · Notes');
    for(const [heading,entries] of more){
      append('h2',heading);
      for(const text of entries)append('p',text);
    }
  }
  window.addEventListener('beforeprint',()=>renderPaper(get('paper').hasAttribute('data-blank')));
  get('savePDF').onclick=async()=>{
    const status=get('pdfStatus');
    if(get('printSheet').disabled){status.textContent='Resolve the character sheet errors first.';return;}
    try{
      renderPaper();
      if(draft.portrait)await get("printPortrait").decode();
      if(!window.forgePDF){
        status.textContent='Choose Save as PDF in the print dialog. Use Letter paper and turn off headers and footers.';
        window.print();
        return;
      }
      get('savePDF').disabled=true;
      const saved=await window.forgePDF.save(draft.characterName);
      status.textContent=saved?'PDF saved to '+saved:'Save canceled.';
    }catch(error){status.textContent='PDF export failed. '+error.message;}
    finally{get('savePDF').disabled=false;}
  };
}







