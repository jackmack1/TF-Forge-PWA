// TF current 8, pp. 4–6. All money is in LF.
const classes = [
  null,
  [3000,6,8,8,16,30,36],
  [4000,10,23,30,30,70,80],
  [8000,20,55,60,60,100,150],
  [8000,40,110,120,200,500,600]
];

function ledger({budget,major,moderate,minor,other=0,credits=0,lower=0,standard=0,superior=0}) {
  const structure = 12*major + 4*(moderate+minor);
  const minus = lower*65 + standard*150 + superior*250;
  const total = budget + credits + minus - structure - other;
  const available = total;
  const error = lower+standard+superior > 5 ? 'Credit at most five Minus points across all modes.'
    : available < 1 ? 'Free up ' + (1-available) + ' LF to keep at least 1 LF available.' : '';
  return {structure,minus,total,available,error,energon:Math.ceil((major+moderate+minor)/2)};
}

// TF 8 Tables 3 and 5. Names are catalog keys. IDs distinguish repeated modes.
const transformations={
  'Alternate Robotic':400,'Booster / Console':100,Cassette:60,Combiner:200,
  'Complete Class Increase':1600,'Jet Type':200,'Power Change':600,
  'Pretender Shell I':120,'Pretender Shell II':400,'Size Increase I':400,
  'Size Increase II':800,'Size Reduction':200,'Split I':600,'Split II':800,
  'Split III':1200,Standard:100,'Standard w/ Flying':140,'Stationary Base':800,
  'Versatile Base':1600,'Weapon Type I':300,'Weapon Type II':400
};
const powers={
  'Discombobulator I':500,'Discombobulator II':1000,'Discombobulator III':1500,
  'Discombobulator IV':2000,'Master Power':4000,'Anti-Gravity':120,
  'Sound Pitch':200,Stealth:200,Superleaping:160,'Water Adaptable / Capable':120
};

// Tables 7 and 14. Negative prices are credits.
// Table 6 and TF 8 p. 115. Legacy tier-only purchases can be identified at advancement.
const specialPowers=[
  ['Attack Ratio 2:1 (one weapon)',1],['Move Ratio 2:1',1],
  ['Attack Ratio 2:1',2],['Attack Ratio 3:1 (one weapon)',2],['Move Ratio 3:1',2],
  ['Critical Hits (Edged)',2,'Critical Hits Both'],['Critical Hits (Physical)',2,'Critical Hits Both'],
  ['Invisos',2,'Cloaking'],['Attack Ratio 3:1',3],['Move Ratio 3:1 (with 2:1)',3],
  ['Attack Ratio 3:1 (with 2:1)',4]
];
for(const [name,tier] of specialPowers) powers[name]=tier*500;
powers.Cloaking=2000;
// TF 8 Tables 5–6 and power index (p. 68). Table 5 exceptions override tier pricing.
const powerGroups={
  I: ["Acid","Anti-Gravity","Attracter","Concussive Blast","Crush Ray","Eat (x) for Energon","Energy Constructs","Energy Processing","Engine Scarer","Flamethrower","Flight","Freeze","Fuel Efficiency","Gamma","Insanity Complex 1","Instant Transformation","Intense Vibration","Knuckle Sandwich / Superkicks","Megavision","Parts Generation","Power Impair","Projectable Megavision","Radiation","Repeller","Scanning","Siphon","Sleep Gas","Sound Pitch","Stealth","Stun Ray","Superleaping","Unbreakable Grip","Vortex","Water Adaptable / Capable","X-Ray Blast"],
  II: ["Accelerator","Antimatter Conversion","Backfire","Black Blinder","Blinder","Body Part Blast","Body Regeneration (w / condition)","Compressor","Debalancer","Decelerator","Demolecularizer","Disrupter","Drone","Electromagnetic Pulse","Energy Suck","Explosive Ball","Fear","Glass Gas","Gravo","Grease Cloud","Holograms","Insanity Complex 2","Invisos","Ionizer","Jammer","Laser Blast","Lightning Pull","Light Shield","Light Show","Long Range Communications","Magnetic Shield","Magnetizer","Missile Regeneration 1","Nega Blast","Nuclear","Overdose","Overloader","Paralyzer Ray","Particle Beam","Piledriver","Plasma","Power Siphon","Repair","Reverse Gravity","Rust Rash","Sandblast","Seize","Shifting","Smokescreen","Sonic Boom","Sonic Shield","Sound Show","Sticky Scale Blast","Strength Boost","Super Acid","Super Flame","Thermal","Torque","Tracking","Vaporator"],
  III: ["Arc-Lightning","Body Regeneration","Cloning","Cosmic Blast","Energy Shield","Force Shield","Fire Fog","Flame Circle","Insanity Complex 3","Martial Arts","Maser","Mind Control","Missile Regeneration 2","Overrider","Phasing","Power Suck","Scrambler","Shock","Torture Spells"],
  IV: ["Annihilation","Antimatter","Atom-Smasher","Cerebro Shell","Cloaking","Gyro-Acid","Gyro-Flames","Insanity Complex 4","Matrix Compatibility","Null Ray","Reprogrammer","Teleportation","Time Stop"],
  Master: ["Air Master","Cold Master","Dimension Pulls","Earth Master","ElectroMagnetics Master","Energy Master","Fire Master","Light Master","Magnetics Master","Martial Master","Mentalist","Missile Master","Sound Master","Storm Master","Technical Master","Time Master","Water Master"],
};
const powerTiers=new Map();
for(const [i,[tier,names]] of Object.entries(powerGroups).entries()){
  for(const name of names){
    powerTiers.set(name,tier);
    powers[name]??=[500,1000,1500,2000,4000][i];
  }
}
for(const [name,level] of specialPowers) powerTiers.set(name,['','I','II','III','IV'][level]);
function searchPowers(query='',tier=''){
  const words=query.trim().toLowerCase().split(/\s+/);
  return Object.keys(powers).filter(name=>(!tier||(powerTiers.get(name)||'Generic')===tier)&&
    words.every(w=>name.toLowerCase().includes(w))).sort((a,b)=>a.localeCompare(b));
}
function upgradeChoices(d,upgrades=new Map()){
  const options=new Map();
  for(const item of d.items){
    if(!Object.hasOwn(powers,item.name)) continue;
    if(item.name==='Stealth'){
      const name=upgrades.get(item.id)||'Stealth';
      if(name==='Cloaking') continue;
      const result=name==='Stealth'?'Invisos':'Cloaking';
      options.set(item.id+'|'+name,{id:item.id,name,result,label:'#'+item.id+' · '+name+' → '+result});
      continue;
    }
    if(upgrades.has(item.id)) continue;
    for(const [name,tier,result] of specialPowers){
      const generic=item.name==='Discombobulator '+['','I','II','III','IV'][tier];
      if(item.name!==name&&!generic) continue;
      const label='#'+item.id+' · '+(generic?'Identify as ':'')+name;
      options.set(item.id+'|'+name,{id:item.id,name,result,label});
    }
  }
  return options;
}
const armor={
  'Standard Armor I':160,'Standard Armor II':240,'Standard Armor III':400,'Standard Armor IV':640,
  'Active Armor I':1200,'Active Armor II':1800,'Active Armor III':2600,'Active Armor IV':3200,
  'Active Energy Armor':640,'½ Damage Armor':2400,'Anti-Critical Armor':1600,
  'Crush Resistance':400,'Deflector Shielding':1600,'Discombobulator Duration Resistance I':1200,
  'Discombobulator Duration Resistance II':1600,'Explosion Resistance':2000,
  'Flame and Heat Take-In':800,'Ionization Resistance':800,'Impale Resistance':600,
  Impenetrable:1600,'Junkion Armor':-800,'Light Resistance':800,'Light Weapons Take-In':1200,
  'Magnetic Resistance':1200,'Physical Resistance':64,'Physical Stun Resistance':400,
  'Slice / Chop Resistance':800,'Sound Resistance':1200,'Touch Proofing':2000,'Weapon Point Resistance':80
};
// TF 8 tables 9–11. Keep the rating in the catalog key for sheet and roster round trips.
const weaponTypes={
  Melee:[
    ['Axe',15,35,400,40],['Ball and Chain',15,35,400,40],['Bat / Club',10,25,200,32],
    ['Claw, Chopping Limb',10,30,250,32],['Drill',8,30,250,40],['Grappling Hook',5,25,250,40],
    ['Harpoon',8,25,250,32],['Knife',5,15,150,24],['Laser Torch',5,17,100,32],
    ['Saber',5,20,500,48],['Spear',10,20,250,48],['Sword',10,30,300,48],['Whip',10,20,250,32]
  ],
  Missile:[['Bomb',15,40,200,12],['Grenade',15,30,500,40],['Mine',15,40,150,12],
    ['Missile',15,35,100,8],['Rocket',15,25,650,60]],
  Shooting:[['Blaster',12,30,700,72],['Cannon',15,35,1100,80],['Eyebeams',6,10,250,60],
    ['Gun',8,15,250,40],['Headblaster',8,15,500,80],['Rifle',16,30,950,72],['Targetmaster',13,25,800,88]]
};
// TF 8 Tables 10 and 12. Mode charges remain in priceItems.
const discOptions={'Discombobulator I':1000,'Discombobulator II':1600,'Discombobulator III':2200,'Discombobulator IV':2800};
const guideOptions={'Camera Coded':1200,'Computer Guided':1600,'Heat Seeking':800,'Laser Guided':1500,'Lock-On':2000,'Voice Coded':1100};
const commonOptions={'Change Damage Type':400,Extension:120,Independent:1400,Mounted:20,Returning:300,'Self-Propelled':1200,Settings:40};
const weaponOptions={
  Melee:{Powerup:{Electro:360,Force:1000,Saber:600,Vibro:360},Guidance:guideOptions,General:commonOptions,Effect:discOptions},
  Shooting:{
    Booster:{Energy:1000,Power:1000,Range:800,Combo:1600,Ultra:2200,ATC:1200},
    Guidance:{'Bounce / Rebound':700,...guideOptions},
    General:{...commonOptions,'Added Damage in Alt':800,'Attack Battery':2600,Automatic:200,'Damage Combo':200,'Independent Module':3600},
    Sights:{'Sights +1':400,'Sights +2':800,'Sights +3':1200},Effect:discOptions,
    Launcher:{'Grapple/Harpoon':160,'Gyro-Inhibitor':400,Projectile:480,Standard:200,'Twin Type':300,Variable:360}
  },
  Missile:{
    Guidance:{'Bounce / Rebound':60,'Camera Coded':240,'Computer Guided':300,'Heat Seeking':120,'Laser Guided':200,'Lock-On':360,'Voice Coded':280},
    General:{Returning:300,Shrapnel:40,'Slicing Shrapnel':240},Effect:{'Discombobulator I':200,'Discombobulator II':400}
  }
};
function modificationLF(category,mods){
  if(mods===undefined)return 0;
  if(!category||!Array.isArray(mods)||new Set(mods).size!==mods.length) throw Error('Invalid weapon modifications.');
  const groups=weaponOptions[category],used=new Set();
  return mods.reduce((total,name)=>{
    const group=typeof name==='string'&&Object.keys(groups).find(key=>Object.hasOwn(groups[key],name));
    if(!group) throw Error('Unknown weapon modification.');
    if(group!=='General'&&used.has(group)) throw Error('Choose one option for '+group+'.');
    used.add(group);
    return total+groups[group][name];
  },0);
}
const modificationText=item=>item.weaponMods?.length?' · '+item.weaponMods.join(', '):'';
const classFactor=[0,0.25,0.5,1,2,4];
const purchaseClassText=(item,size)=>item.plusClass?' · Class '+(size+1)+' (+1)':'';
function ratingRange(min,max,size,plus){
  const cap=Math.floor(max*classFactor[size]);
  if(plus)return [cap+1,Math.floor(max*classFactor[size+1])];
  return [Math.ceil(min*classFactor[size]),cap];
}
const weaponPrices=new Map();
const weaponKey=(name,points)=>name+' · '+points+' pts';
for(const [category,entries] of Object.entries(weaponTypes)){
  for(const [name,min,max,base,step] of entries){
    for(let n=1;n<=max*4;n++) weaponPrices.set(weaponKey(name,n),{category,min,max,base,step,n});
  }
}
const equipment={
  'Aiming Visor':400,'Boot Jets':160,'Cassette Storage':40,Communicator:80,
  'Energon Tank (20 pts.)':200,'Energon Tank (30 pts.)':320,'Energon Tank (50 pts.)':480,
  Gyrostator:400,'Jet Pack':200,'Magnetic Boots':160,'Repair Parts (Standard)':120,
  'Repair Parts (Technical)':280,'Scanning Tricorder':400,Scramjets:400
};
const allModes=name=>name==='Aiming Visor'||name==='Junkion Armor';
const cumulative=name=>name==='Physical Resistance'||name==='Weapon Point Resistance';
function scaledCost(base,size) {
  const raw=base*classFactor[size];
  const result=Number.isInteger(raw)?raw:Math.ceil(raw/5)*5;
  if (!Number.isSafeInteger(result)) throw Error('Cost exceeds supported range.');
  return result;
}
const componentNames=new Set(['Cassette Component','Self Operating Unit','Headmaster','Powermaster']);
function partsFor(items,features) {
  const parts=new Map();
  for(const f of features) if(componentNames.has(f.name)) {
    const key='part:'+f.partId;
    if(!Number.isSafeInteger(f.partId)||f.partId<1||parts.has(key)) throw Error('Invalid component ID.');
    parts.set(key,{label:f.name+' #'+f.partId,master:['Headmaster','Powermaster'].includes(f.name)});
  }
  for(const item of items) {
    const count=itemsSplitCount(item.name);
    for(let n=1;n<=count;n++) parts.set('split:'+item.id+':'+n,{
      label:item.name+' #'+item.id+' · '+(item.name==='Split I'?'Alternate ':'Robot ')+n,
      parent:item.id,index:n,count
    });
  }
  return parts;
}
function itemsSplitCount(name){
  return name==='Split III'?3:['Split I','Split II'].includes(name)?2:0;
}
function splitLines(draft){
  const b=current(draft),lines=[];
  for(const p of partsFor(draft.items,draft.features).values()){
    if(!p.parent) continue;
    const profile=draft.profiles.find(row=>row.id==='split:'+p.parent+':'+p.index);
    if(profile){
      const total=profile.major+profile.moderate+profile.minor;
      lines.push(p.label+' · '+profile.name+' · Body '+stats.map(k=>profile[k]).join('/')+
        ' · Energon '+Math.ceil(total/2)+' · Mental '+mental.map(k=>profile[k]).join('/'));
      continue;
    }
    if(p.count===3){lines.push(p.label+' · independent stats');continue;}
    const body=stats.map(key=>p.index===1?Math.ceil(b[key]/2):Math.floor(b[key]/2));
    lines.push(p.label+' · '+body.join(' / ')+' · '+Math.ceil(body.reduce((s,n)=>s+n,0)/2)+' Energon');
  }
  return lines;
}
function fittingOptions(name){
  if(['Jet Pack','Scanning Tricorder'].includes(name)) return ['Extension','Mounted'];
  if(['Aiming Visor','Magnetic Boots'].includes(name)) return ['Extension'];
  if(name==='Communicator'||name.startsWith('Energon Tank')) return ['Internal','External'];
  return [];
}
function modeStats(d){
  const roll=d.modeRoll;
  if(!Number.isInteger(roll)||roll<0||roll>10) throw Error('Use a transformation die result from 1 to 10.');
  return d.items.filter(i=>Object.hasOwn(transformations,i.name)).map((item,index)=>{
    const rating=d.ratings.find(row=>row.id===item.id);
    const start=roll?Math.max(0,80+roll-5*index):rating?.start;
    return {...item,start,value:start===undefined?null:start+(rating?.amount||0)};
  });
}
function energyPools(d,normal){
  const pools=new Map([['robot',{label:'Robot',value:normal}]]);
  for(const item of d.items){
    const tank=/^Energon Tank \((\d+) pts\.\)$/.exec(item.name);
    if(tank) pools.set('tank.'+item.id,{label:'Tank #'+item.id+' · '+(item.fitting||'Unspecified'),value:0,max:Number(tank[1])});
  }
  return pools;
}
// TF 8 Tables 5 and 6. CR, derived scores and non-percentage powers are excluded.
const noPercent=new Set(['Anti-Gravity','Eat (x) for Energon','Flight','Fuel Efficiency',
  'Knuckle Sandwich / Superkicks','Superleaping','Water Adaptable / Capable',
  'Long Range Communications','Repair','Super Acid','Flame Circle','Matrix Compatibility',
  'Insanity Complex 1','Insanity Complex 2','Insanity Complex 3','Insanity Complex 4']);
const d8Percent=new Set(['Intense Vibration','Megavision','Stealth','Body Regeneration (w / condition)','Body Regeneration']);
const d4Percent=new Set(['Cloning','Maser','Annihilation','Cerebro Shell','Gyro-Acid','Gyro-Flames','Reprogrammer','Time Stop','Master Power']);
function powerDie(name){
  if(!Object.hasOwn(powers,name)||noPercent.has(name)) return 0;
  if(name==='Unbreakable Grip') return 10;
  if(powerTiers.get(name)==='Master'||d4Percent.has(name)) return 4;
  return d8Percent.has(name)?8:6;
}
function rollTransformations(d,random=Math.random){
  if(d.finalized||!modeStats(d).length)throw Error('Add a transformation before rolling.');
  if(d.modeRoll&&!(remainingRolls(d)>=1))throw Error('No rerolls left. Buy more in Programming.');
  const result=1+Math.floor(random()*10);
  if(d.modeRoll)d.modeRerolls=(d.modeRerolls??0)+1;
  d.modeRoll=result;
  return result;
}
function spentRolls(d){
  return d.items.reduce((sum,item)=>sum+(item.roll?.spent||0),d.modeRerolls??0);
}
function remainingRolls(d){
  if(![d.paidRerolls,d.usedRerolls].every(v=>Number.isSafeInteger(v)&&v>=0)) return NaN;
  return 3+d.paidRerolls-d.usedRerolls-spentRolls(d);
}
const takeIn=name=>name==='Flame and Heat Take-In'||name==='Light Weapons Take-In';
function armorText(item){
  if(cumulative(item.name)) return ' · '+(item.points||1)+' pt'+(item.points>1?'s':'');
  if(takeIn(item.name)) return ' · '+(item.roll?.value||'1d8')+' Energon';
  return '';
}
function validateRoll(item){
  if(item.roll===undefined) return;
  const sides=powerDie(item.name);
  const {value,spent}=item.roll||{};
  if(takeIn(item.name)){
    if(!Number.isInteger(value)||value<1||value>8||!Number.isSafeInteger(spent)||spent<0)
      throw Error('Invalid Take-In roll or reroll count.');
    return;
  }
  if(!sides||!Number.isInteger(value)||value<(sides===10?1:10)||value>(sides===10?100:sides*10+9)||
    !Number.isSafeInteger(spent)||spent<0) throw Error('Invalid power percentage or reroll count.');
}
function rollPercentage(d,id,random=Math.random){
  return rollPurchase(d,id,random,false);
}
function rollPurchase(d,id,random=Math.random,allowArmor=true){
  const item=d.items.find(i=>i.id===id);
  const sides=item&&powerDie(item.name);
  const armorRoll=allowArmor&&item&&takeIn(item.name);
  if(d.finalized||(!sides&&!armorRoll)) throw Error('This purchase cannot roll a percentage.');
  if(item.roll&&!(remainingRolls(d)>=1)) throw Error('No rerolls left. Buy more in Programming.');
  const value=armorRoll?1+Math.floor(random()*8):sides===10?1+Math.floor(random()*100):
    (1+Math.floor(random()*sides))*10+Math.floor(random()*10);
  const roll={value,spent:item.roll?item.roll.spent+1:0};
  validateRoll({...item,roll});
  item.roll=roll;
  const rating=d.ratings.find(row=>row.id===id);
  if(rating) rating.start=value;
  return value;
}
function priceItems(items,size,features=[]) {

  if (!Array.isArray(items)) throw Error('Invalid purchases.');
  const ids=new Set([0]), modes=new Set([0]), counts=new Map();
  for (const item of items) {
    if (!Number.isSafeInteger(item?.id) || item.id<=0 || ids.has(item.id) ||
        typeof item.name!=='string' || !Array.isArray(item.targets))
      throw Error('Invalid purchase or duplicate ID.');
    if(item.fitting!==undefined&&!fittingOptions(item.name).includes(item.fitting)) throw Error('Invalid equipment fitting.');
    if(item.scaledRating!==undefined&&(item.scaledRating!==true||!weaponPrices.has(item.name)))throw Error('Invalid rating scale.');
    if(item.plusClass!==undefined&&(item.plusClass!==1||
      !(Object.hasOwn(powers,item.name)||Object.hasOwn(armor,item.name)||weaponPrices.has(item.name))))
      throw Error('Invalid +1 Class purchase.');
    if(item.points!==undefined&&(!cumulative(item.name)||!Number.isInteger(item.points)||item.points<1||item.points>40))
      throw Error('Choose a whole number of resistance points from 1 to 40.');
    validateRoll(item);
    ids.add(item.id);
    if (Object.hasOwn(transformations,item.name)) {
      if (item.targets.length) throw Error('A transformation cannot target another mode.');
      modes.add(item.id);
      const count=(counts.get(item.name)||0)+1;
      counts.set(item.name,count);
      const limit={'Pretender Shell I':4,'Pretender Shell II':2}[item.name];
      if (count>limit) throw Error(item.name+' allows up to '+limit+' shells.');
    }
  }
  const parts=partsFor(items,features);
  const ranks=new Map();
    return items.map(item=>{
    let total=0;
    for(let n=0;n<(item.points||1);n++) total+=pricePoint(item);
    if(!Number.isSafeInteger(total)) throw Error('Cost exceeds supported range.');
    return total;
  });
  function pricePoint({id,name,targets,fitting,weaponMods,plusClass=0,scaledRating}){
    const level=size+plusClass;
    const addOns=modificationLF(weaponPrices.get(name)?.category,weaponMods);
    const option=fitting==="Mounted"?20:fitting==="Extension"?120:0;
    if (modes.has(id)) return transformations[name];
    const gear=Object.hasOwn(equipment,name);
    const weapon=weaponPrices.get(name);
    if (!weapon && !gear && !Object.hasOwn(armor,name) && !Object.hasOwn(powers,name))
      throw Error('Unknown purchase.');
    const count=(counts.get(name)||0)+1;
    counts.set(name,count);
    if (name==='Cassette Storage' && count>5) throw Error('Maximum five cassette spaces.');
    if (name==='Junkion Armor' && count>1) throw Error('Junkion Armor already covers all modes.');
    if (allModes(name)) {
      if (targets.length) throw Error('All modes are included automatically.');
      return scaledCost(gear?equipment[name]+option:armor[name],level);
    }
    if (!targets.length || targets.some(t=>!modes.has(t)&&!parts.has(t)) || new Set(targets).size!==targets.length)
      throw Error('Select at least one valid mode. Remove dependent purchases before deleting a mode.');
    const selected=targets.filter(t=>parts.has(t));
    if(gear&&selected.length) throw Error('Select modes only for equipment.');
    if(selected.some(t=>targets.includes(parts.get(t).parent))) throw Error('Select either a whole split mode or its individual sections.');
    if(weapon){
      const {min,max,base,step,n}=weapon;
      const [low,high]=plusClass||scaledRating?ratingRange(min,max,size,plusClass):[min,max];
      if(n<low||n>high) throw Error('Rating outside this purchase class. Choose '+low+'–'+high+' points.');
      const cap=Math.floor(max*classFactor[size]);
      // TF 8 p. 4 charges the original tier through its cap before the higher tier.
      const price=plusClass
        ? (base+(cap-Math.ceil(min*classFactor[size]))*step)*classFactor[size]/classFactor[level]+(n-cap)*step
        : base+(n-low)*step;
      const extra=targets.length-1;
      if(weapon.category==='Shooting') return scaledCost(price+addOns+140*extra,level);
      return scaledCost((price+addOns)*((targets.includes(0)?1:0.75)+0.25*extra),level);
    }
    if(selected.length&&Object.hasOwn(armor,name)&&selected.some(t=>parts.get(t).master)){
      if(targets.length!==1) throw Error('Buy Headmaster or Powermaster armor separately from other targets.');
      const owned=items.some(i=>i.name===name&&(i.plusClass||0)===plusClass&&i.targets.some(t=>modes.has(t)));
      let base=armor[name];
      if(cumulative(name)){
        const key=level+'|'+name+'|'+targets[0],rank=ranks.get(key)||0;
        ranks.set(key,rank+1);
        base*=2**rank;
      }
      return scaledCost(base/(owned?10:4),level);
    }
    if (gear) return scaledCost(equipment[name]+option+140*(targets.length-1),level);
    const base=armor[name]??powers[name];
    if (cumulative(name)) {
      // Each mode advances independently. Charge full price for Robot or
      // 75% for the first Alternate, then 25% for each additional mode.
      const ordered=[...targets].sort((a,b)=>typeof a===typeof b?(typeof a==="number"?a-b:a.localeCompare(b)):typeof a==="number"?-1:1);
      const price=ordered.reduce((sum,target,index)=>{
        const key=level+'|'+name+'|'+target;
        const rank=ranks.get(key)||0;
        ranks.set(key,rank+1);
        if (rank>=40) throw Error('Resistance exceeds the supported calculation range.');
        const rate=target===0?1:index===0?0.75:0.25;
        return sum+base*2**rank*rate;
      },0);
      return scaledCost(price,level);
    }
    const quarters=(targets.includes(0)?4:3)+targets.length-1;
    return scaledCost(base*quarters/4,level);
  }
}
// TF 8 pp. 5, 13 and 114. Only the Close share is stored.
const campaignDefaults={grant:6,freeClose:3,paidClose:0,paidRanged:0,paidRerolls:0,usedRerolls:0,
  languages:0,ship:0,burn:0};
const campaignKeys=Object.keys(campaignDefaults);
function combatPrice(start,count) {
  let cost=0;
  for(let n=1;n<=count;n++){
    const destination=start+n;
    cost+=destination<=5?150:destination<=10?300:destination<=15?500:750;
  }
  return cost;
}
function campaign(draft) {
  const {grant,freeClose,paidClose,paidRanged,paidRerolls,usedRerolls,languages,ship,burn}=draft;
  for(const key of campaignKeys) {
    if (!Number.isSafeInteger(draft[key])||draft[key]<0||draft[key]>Math.floor(Number.MAX_SAFE_INTEGER/1000))
      throw Error('Use non-negative whole numbers for campaign and programming fields.');
  }
  if(freeClose>grant) throw Error('Split only the levels granted by the campaign.');
  if(paidClose>5||paidRanged>5) throw Error('Buy at most 5 levels per combat type.');
  if(remainingRolls(draft)<0) throw Error('Rerolls used exceed the free and purchased rolls.');
  if(languages>draft.intelligence) throw Error('Purchased languages cannot exceed Intelligence.');
  if(ship>4||burn>10) throw Error('Ship Experience caps at 4 and Burn Point purchases at 10.');
  const freeRanged=grant-freeClose;
  const closeCost=combatPrice(freeClose,paidClose),rangedCost=combatPrice(freeRanged,paidRanged);
  const remaining=remainingRolls(draft);
  return {freeRanged,close:freeClose+paidClose,ranged:freeRanged+paidRanged,closeCost,rangedCost,
    remaining,glory:1+remaining,cost:closeCost+rangedCost+paidRerolls*150+50*(languages+ship)+65*burn};
}
const extraDefaults={dual:0,secondName:'',secondInt:3,secondMorale:3,secondWill:3,secondClose:3,
  secondPaidClose:0,secondPaidRanged:0,takeover:0,mechanic:0,secondMechanic:0,impression:0,noWeakness:0};
// TF 8 p.18 and Tables 16/21. Paid points supplement the Morale allowance.
const impressionNames=["Ambition / Greed","Fast Talk / Manipulation","Finesse / Charm","Intimidation / Goad","Trust / Sincerity"];
function impressionPool(d,targets,second=false){
  const prefix=second?'second.':'';
  const currentValue=(key,fallback)=>targets?.get(prefix+key)?.value??fallback;
  const free=2*currentValue('morale',second?d.secondMorale:d.morale);
  const paid=currentValue('impression',second?d.secondImpression:d.impression);
  const values=impressionNames.map((_,i)=>currentValue('imp'+i,d[(second?'secondImp':'imp')+i]));
  const total=free+paid,used=values.reduce((n,v)=>n+v,0);
  return {free,paid,values,total,used,left:total-used};
}
function impressionLines(pool){
  return impressionNames.map((name,i)=>[name,pool.values[i]]).concat([['Unassigned',pool.left]]);
}
for(let i=0;i<impressionNames.length;i++){
  extraDefaults['imp'+i]=0;
  extraDefaults['secondImp'+i]=0;
}
extraDefaults.secondImpression=0;

const extraKeys=Object.keys(extraDefaults);

function ratingCost(type,start,amount) {
  if (!Number.isInteger(start)||start<0||start>100||!Number.isInteger(amount)||amount<0||amount>10)
    throw Error('Use a starting percentage from 0 to 100 and up to 10 additional points.');
  let cost=0;
  for(let i=1;i<=amount;i++){
    const destination=start+i;
    if(type==='Mechanic') cost+=destination<=50?100:250;
    else if(type==='Power') cost+=destination<=75?15:50;
    else if(type==='Unaidable') cost+=65;
    else if(type==='Transformation') cost+=6;
    else throw Error('Unknown rating.');
  }
  return cost;
}
function ratingRows(draft) {
  if(!Array.isArray(draft.ratings)) throw Error('Invalid programming list.');
  const seen=new Set();
  return draft.ratings.map(({id,type,start,amount})=>{
    const item=draft.items.find(row=>row.id===id);
    if(!item||seen.has(id)) throw Error('Remove existing rating programming before changing or deleting this purchase.');
    seen.add(id);
    const valid=Object.hasOwn(transformations,item.name)?type==='Transformation':
      Object.hasOwn(powers,item.name)&&['Power','Unaidable'].includes(type);
    if(!valid||amount<1) throw Error('Choose a power or transformation and buy 1–10 points.');
    if(item.roll) start=item.roll.value;
    if(type==='Transformation'&&draft.modeRoll) start=modeStats(draft).find(m=>m.id===id).start;
    return {id,type,start,amount,cost:ratingCost(type,start,amount),name:item.name};
  });
}

function extras(draft) {
  if(typeof draft.secondName!=='string'||draft.secondName.length>100) throw Error('Invalid second name.');
  for(const key of extraKeys) if(key!=='secondName'&&(!Number.isSafeInteger(draft[key])||draft[key]<0))
    throw Error('Enter whole non-negative programming values.');
  if(draft.dual>1||draft.noWeakness>1||draft.impression>50||draft.takeover>100)
    throw Error('Check programming options. Impression caps at 50 and takeover at 100%.');
  for(const secondary of [false,true]){
    const pool=impressionPool(draft,null,secondary);
    if(pool.paid>50||pool.values.some(n=>n>20))throw Error('Maximum 20 per Impression and 50 purchased points.');
    if(pool.left<0)throw Error((secondary?'Second personality · ':'')+'Remove '+(-pool.left)+' Impression points or increase the allowance.');
  }
  const second={...draft,...campaignDefaults,items:[],grant:draft.grant,freeClose:draft.secondClose,
    intelligence:draft.secondInt,morale:draft.secondMorale,willpower:draft.secondWill,
    paidClose:draft.secondPaidClose,paidRanged:draft.secondPaidRanged};
  const secondCombat=campaign(second);
  const secondMental=profileCost(second);
  const secondary=400+65*draft.secondImpression+secondMental+secondCombat.cost+ratingCost('Mechanic',second.intelligence*3,draft.secondMechanic);
  const ratings=ratingRows(draft);
  const cost=ratings.reduce((n,row)=>n+row.cost,0)+ratingCost('Mechanic',draft.intelligence*3,draft.mechanic)
    +65*draft.impression+150*draft.noWeakness+(draft.dual?secondary:0);
  return {cost,secondary,secondCombat,secondMental,ratings};
}
const identity=['characterName','player','faction','role','race','gender','weakness'];
const mental=['intelligence','morale','willpower'];
const actions={Initiative:0,Movement:0,Observation:0,Aim:1,Block:1,Ram:1,Attack:2,Dodge:2,Physical:2};
const tiers=['Lower','Standard','Superior'];

function profileCost(draft) {
  for (const key of identity) {
    if (typeof draft[key]!=='string'||draft[key].length>100) throw Error('Invalid identity field.');
  }
  for (const key of mental) {
    if (!Number.isInteger(draft[key])||draft[key]<1||draft[key]>5)
      throw Error('Each mental attribute must be between 1 and 5.');
  }
  return Math.max(0,draft.intelligence+draft.morale+draft.willpower-9)*250;
}

// TF 8 pp. 6 and 114. Reprice after edits so row order cannot lower Bonus costs.
function modName(row) {
  return (row.action==='Custom'?row.custom:row.action)+(row.condition?' · '+row.condition:'');
}
function modKey(row) {
  return JSON.stringify([row.action==='Custom'?row.custom:row.action,row.condition||'']).toLowerCase();
}
function modTier(row) {
  if(row.condition!==undefined&&(typeof row.condition!=='string'||row.condition.length>100))
    throw Error('Use a condition of 100 characters or less.');
  if(row.action!=='Custom') return actions[row.action];
  if(typeof row.custom!=='string'||!row.custom.trim()||row.custom!==row.custom.trim()||row.custom.length>60||
    ![0,1,2].includes(row.tier)||Object.keys(actions).some(a=>a.toLowerCase()===row.custom.toLowerCase()))
    throw Error('Choose a distinct custom action name and a GM-approved tier.');
  return row.tier;
}
const profileFields=['major','moderate','minor','intelligence','morale','willpower'];
function splitProfiles(draft){
  const parts=partsFor(draft.items,draft.features);
  const seen=new Set();
  if(!Array.isArray(draft.profiles)) throw Error('Invalid split profiles.');
  return draft.profiles.map(p=>{
    const part=parts.get(p?.id);
    if(!part?.parent||seen.has(p.id)||!draft.items.some(i=>i.id===part.parent&&['Split II','Split III'].includes(i.name)))
      throw Error('Clear linked profiles before removing this split.');
    seen.add(p.id);
    if(typeof p.name!=='string'||!p.name.trim()||p.name.length>60) throw Error('Enter a robot name.');
    validateFields(p,profileFields);
    if(mental.some(k=>p[k]<1||p[k]>5)||p.major+p.moderate+p.minor<1)
      throw Error('Enter positive total structure and mental scores from 1 to 5.');
    return {id:p.id,name:p.name,...Object.fromEntries(profileFields.map(k=>[k,p[k]]))};
  });
}
function finishIssues(draft,r=calculate(draft)){
  const issues=[];
  if(r.error) issues.push(r.error);
  if(!draft.actionmaster&&!draft.items.some(i=>Object.hasOwn(transformations,i.name)))
    issues.push('Add a transformation or record GM approval for an Actionmaster.');
  if(draft.intelligence+draft.morale+draft.willpower<9) issues.push('Allocate all nine free mental points.');
  if(draft.dual&&draft.secondInt+draft.secondMorale+draft.secondWill<9) issues.push('Allocate nine points to the second personality.');
  if(stats.some((key,i)=>current(draft)[key]<classes[draft.size][i+1])) issues.push('Meet the standard structural minimums for this class.');
  const profiles=splitProfiles(draft);
  for(const item of draft.items){
    const count=profiles.filter(p=>p.id.startsWith('split:'+item.id+':')).length;
    if((item.name==='Split III'&&count!==3)||(item.name==='Split II'&&count===1))
      issues.push('Complete all independent robot profiles for '+item.name+' #'+item.id+'.');
  }
  return issues;
}
function finalize(draft){
  const issues=finishIssues(draft);
  if(issues.length) throw Error(issues.join(' '));
  return restore(serialize({...draft,finalized:true}));
}
function modifiers(draft) {
  const modes=new Set([0,...draft.items.filter(i=>Object.hasOwn(transformations,i.name)).map(i=>i.id)]);
  const seen=new Set(), highest=new Map(), prices=new Map();
  if (!Array.isArray(draft.mods)) throw Error('Invalid modifier list.');
  for (const row of draft.mods) {
    if (!row || typeof row.action!=='string'||(!Object.hasOwn(actions,row.action)&&row.action!=="Custom")||!modes.has(row.mode))
      throw Error('Select an existing mode. Remove dependent modifiers before deleting a mode.');
    if (!Number.isSafeInteger(row.points)||!row.points||Math.abs(row.points)>10000)
      throw Error('Enter a nonzero whole modifier within ±10,000.');
    const tier=modTier(row), group=modKey(row);
    if(prices.has(group)&&prices.get(group)!==tier) throw Error('Keep the same tier across modes.');
    prices.set(group,tier);
    const key=group+'|'+row.mode;
    if (seen.has(key)) throw Error('Remove the existing modifier for this action and mode first.');
    seen.add(key);
    if (row.points>0 && row.points>(highest.get(modKey(row))?.points||0)) highest.set(group,row);
  }
  let remaining=Math.max(0,5-draft.lower-draft.standard-draft.superior);
  let bonus=0,credit=0;
  const rows=draft.mods.map(row=>{
    const {action,points}=row, tier=modTier(row);
    if (points<0) {
      const credited=Math.min(remaining,-points);
      remaining-=credited;
      const cost=-credited*[65,150,250][tier];
      credit-=cost;
      return {cost,credited};
    }
    const bands=Math.floor(points/5);
    const extra=5*bands*(bands-1)/2+bands*(points%5);
    const full=points*[150,350,600][tier]+extra*[100,150,200][tier];
    const cost=highest.get(modKey(row))===row?full:full/2;
    bonus+=cost;
    return {cost};
  });
  return {rows,bonus,credit};
}
// TF 8 Tables 15 and 17, pp. 87 and 93. Charges do not scale with class.
const features={
  'Structural Stat Increase':1400,'Added Limb':400,'Cassette Component':200,
  Headmaster:-200,Powermaster:-200,'Self Operating Unit':320,
  'Strength Class Increase':2300,'Stretching Limb':320,'Vehicular Add-Ons':120,'Wall Climbing Capability':160
};
function hasFeature(draft,name){
  return draft.features.some(f=>f.name===name);
}
function structuralLimits(size,rows=[]){
  const tier=size+Number(rows.some(f=>f.name==='Structural Stat Increase'));
  return tier===5?[360,600,900]:classes[tier].slice(4);
}
function featureRows(draft){
  if(!Array.isArray(draft.features)) throw Error('Invalid feature list.');
  const used=new Set();
  return draft.features.map(f=>{
    if(typeof f?.name!=='string'||!Object.hasOwn(features,f.name)) throw Error('Unknown body feature.');
    const name=f.name;
    let cost=features[name],detail='All modes',body=null,key=name,record={name};
    if(name==='Cassette Component'){
      if(!Array.isArray(f.body)||f.body.length!==3||!f.body.every(n=>Number.isInteger(n)&&n>=0)||
        !Number.isInteger(f.roll)||f.roll<2||f.roll>40||f.body.reduce((a,b)=>a+b,0)!==f.roll)
        throw Error('Divide the 2d20 total among Major, Moderate and Minor.');
      body=[...f.body];
      record={name,body,roll:f.roll};
      detail='2d20 total '+f.roll;
      key=null;
    } else if(name==='Headmaster'||name==='Powermaster'){
      body=[5,8,10];
      detail='Class 1 · Strength 1';
    } else if(name==='Self Operating Unit'){
      if(![1,2].includes(f.offset)||typeof f.combine!=='boolean') throw Error('Check unit class and Combine.');
      cost=(f.offset===1?640:320)+(f.combine?80:0);
      const size=draft.size-f.offset;
      detail=(size>0?'Class '+size:'Below Class 1 · GM review')+(f.combine?' · Combine':'');
      if(size>0) body=classes[size].slice(1,4);
      record={name,offset:f.offset,combine:f.combine};
      key=null;
    } else if(name==='Added Limb'||name==='Stretching Limb'){
      if(typeof f.limb!=='string'||!f.limb.trim()||f.limb.length>60) throw Error('Name the limb.');
      record={name,limb:f.limb.trim()};
      detail=record.limb+(name==='Stretching Limb'?' · 2 hexes':'');
      key=name+'|'+record.limb.toLowerCase();
    } else if(name==='Vehicular Add-Ons'){
      const mode=draft.items.find(i=>i.id===f.mode&&Object.hasOwn(transformations,i.name));
      if(!mode) throw Error('Vehicular Add-Ons require an Alternate Mode. Remove the feature before removing its mode.');
      detail=mode.name+' #'+mode.id;
      record={name,mode:mode.id};
      key=name+'|'+mode.id;
    } else if(name==='Strength Class Increase'){
      const target=f.mode===undefined?0:f.mode;
      const shell=draft.items.find(i=>i.id===target&&['Pretender Shell I','Pretender Shell II'].includes(i.name));
      if(target!==0&&!shell) throw Error('Remove the Strength increase before deleting its Pretender Shell.');
      record={name,mode:target};
      key=name+'|'+target;
      detail=shell?shell.name+' #'+target+' · Robot Strength +1':'Robot · Strength Class '+(draft.size+1);
    }
    else if(name==='Structural Stat Increase') detail='Maximum '+structuralLimits(draft.size,draft.features).join(' / ');
    if(key&&used.has(key)) throw Error('That feature is already applied.');
    if(key) used.add(key);
    if(body) detail+=' · '+body.join(' / ')+' · '+Math.ceil(body.reduce((a,b)=>a+b,0)/2)+' Energon';
    return {record,detail,cost};
  });
}
function replaceFeatures(draft,features){
  const rows=featureRows({...draft,features});
  if(hasFeature(draft,'Structural Stat Increase')&&!features.some(f=>f.name==='Structural Stat Increase')){
    draft.builds.forEach((b,i)=>validateBuild(b,i+1,features));
  }
  let next=1;
  for(const f of features) if(Number.isSafeInteger(f.partId)) next=Math.max(next,f.partId+1);
  const records=rows.map(({record},i)=>componentNames.has(record.name)?
    {...record,partId:features[i].partId===undefined?next++:features[i].partId}:record);
  priceItems(draft.items,draft.size,records);
  draft.features=records;
}
function replaceItems(draft,items) {
  for(const prev of draft.items){
    if(!prev.roll) continue;
    const next=items.find(i=>i.id===prev.id);
    if(!next||next.name!==prev.name||next.plusClass!==prev.plusClass||next.roll?.value!==prev.roll.value||next.roll?.spent!==prev.roll.spent)
      throw Error('Rolled purchases cannot be removed or replaced.');
  }
  splitProfiles({...draft,items});
  featureRows({...draft,items});
  modifiers({...draft,items});
  ratingRows({...draft,items});
  priceItems(items,draft.size,draft.features);
  draft.items=items.map(({id,name,targets,fitting,roll,weaponMods,points,plusClass,scaledRating})=>({id,name,targets:[...targets],...(scaledRating?{scaledRating}:{}),...(plusClass?{plusClass}:{}),...(points?{points}:{}),...(weaponMods?.length?{weaponMods:[...weaponMods]}:{}),...(fitting?{fitting}:{}),...(roll?{roll:{value:roll.value,spent:roll.spent}}:{})}));
}
const draftKey = 'tf-character-forge-v2.tf8.creation.1';
const stats = ['major','moderate','minor'];
const shared = ['other','credits','lower','standard','superior'];

function defaults(size) {
  const [budget,major,moderate,minor] = classes[size];
  return {budget,major,moderate,minor};
}

function newDraft() {
  return {modeRoll:0,modeRerolls:0,portrait:'',accent:'',events:[],profiles:[],actionmaster:false,finalized:false,...extraDefaults,features:[],ratings:[],...campaignDefaults,items:[],mods:[],size:3,intelligence:3,morale:3,willpower:3,...Object.fromEntries(identity.map(k=>[k,""])), builds:classes.slice(1).map((_,i)=>defaults(i+1)),
    ...Object.fromEntries(shared.map(key=>[key,0]))};
}

function current(draft) {
  return draft.builds[draft.size-1];
}

function change(draft,key,value) {
  if (key === 'size' && Number.isInteger(value) && classes[value]) draft.size=value;
  else if(key==="grant") {
    if(value!==draft.grant) draft.secondClose=draft.freeClose=Math.ceil(value/2);
    draft.grant=value;
  }
  else if (extraKeys.includes(key)||campaignKeys.includes(key)||shared.includes(key)||identity.includes(key)||mental.includes(key)) draft[key]=value;
  else if (Object.hasOwn(current(draft),key)) current(draft)[key]=value;
  else throw Error('Unknown creation field or class.');
}

function validateFields(source,keys) {
  for (const key of keys) {
    const value=source?.[key];
    if (!Number.isSafeInteger(value) || value<0 || value>Math.floor(Number.MAX_SAFE_INTEGER/32))
      throw Error('Enter a non-negative whole number for '+key+'.');
  }
}

function validateBuild(build,size,rows=[]) {
  validateFields(build,['budget',...stats]);
  stats.forEach((key,i)=>{
    const max=structuralLimits(size,rows)[i];
    if (build[key]>max) throw Error('Class '+size+' '+key+' maximum is '+max+'.');
  });
}

function calculate(draft) {
  validateFields(draft,shared);
  const featureCost=featureRows(draft).reduce((sum,row)=>sum+row.cost,0);
  validateBuild(current(draft),draft.size,draft.features);
  const itemized=priceItems(draft.items,draft.size,draft.features).reduce((a,b)=>a+b,0);
  if (!Number.isSafeInteger(itemized+draft.other)) throw Error("Total exceeds supported range.");
  const programming=profileCost(draft);
  const combat=campaign(draft);
  const extra=extras(draft);
  const {bonus,credit}=modifiers(draft);
  const result=ledger({...draft,...current(draft),other:draft.other+itemized+programming+bonus+combat.cost+extra.cost+featureCost,credits:draft.credits+credit});
  return {...result,minus:result.minus+credit,itemized,programming,bonus,combat,extra,featureCost};
}

// Rebuild from allowed inputs only. Derived LF is never trusted or persisted.
function restore(json) {
  const data=JSON.parse(json);
  if (data?.version!==2 || data.rules!=='TF8' || !Array.isArray(data.builds) || data.builds.length!==4)
    throw Error('Expected a Forge v2 TF 8 creation draft.');
  const draft=newDraft();
  change(draft,'size',data.size);
  if(Object.hasOwn(data,'portrait')){
    if(typeof data.portrait!=='string'||data.portrait.length>100000||
       (data.portrait!==''&&!/^data:image\/webp;base64,UklGR[A-Za-z0-9+/]+={0,2}$/.test(data.portrait)))
      throw Error('Invalid embedded portrait.');
    draft.portrait=data.portrait;
  }
  if(Object.hasOwn(data,'accent')){
    if(typeof data.accent!=='string'||(data.accent!==''&&!/^#[0-9a-f]{6}$/i.test(data.accent)))
      throw Error('Invalid faction color.');
    draft.accent=data.accent;
  }
  if(Object.hasOwn(data,"modeRoll")) draft.modeRoll=data.modeRoll;
  if(Object.hasOwn(data,'modeRerolls'))draft.modeRerolls=data.modeRerolls;
  if(!Number.isSafeInteger(draft.modeRerolls)||draft.modeRerolls<0||(!draft.modeRoll&&draft.modeRerolls))
    throw Error('Invalid transformation reroll count.');
  modeStats(draft);
  const purchases=data.items===undefined?[]:data.items;
  if(!Array.isArray(purchases)) throw Error('Invalid purchases.');
  if(Object.hasOwn(data,'features')){
    const staging={...draft,items:purchases};
    replaceFeatures(staging,data.features);
    draft.features=staging.features;
  }
  replaceItems(draft,purchases);
  for (const key of [...identity,...mental,...campaignKeys,...extraKeys]) if (Object.hasOwn(data,key)) draft[key]=data[key];
  profileCost(draft);
  campaign(draft);
  if (!Object.hasOwn(data,"secondClose")) draft.secondClose=Math.ceil(draft.grant/2);
  if (Object.hasOwn(data,"ratings")) draft.ratings=ratingRows({...draft,ratings:data.ratings}).map(({id,type,start,amount})=>({id,type,start,amount}));
  extras(draft);
  if (Object.hasOwn(data,'mods')) {
    modifiers({...draft,mods:data.mods});
    draft.mods=data.mods.map(({action,mode,points,custom,tier,condition})=>({action,mode,points,
      ...(action==='Custom'?{custom,tier}:{}),...(condition?{condition}:{})}));
  }

  validateFields(data,shared);
  for (const key of shared) change(draft,key,data[key]);
  data.builds.forEach((build,i)=>{
    validateBuild(build,i+1,draft.features);
    for (const key of Object.keys(draft.builds[i])) draft.builds[i][key]=build[key];
  });
  if(Object.hasOwn(data,'profiles')) draft.profiles=splitProfiles({...draft,profiles:data.profiles});
  for(const k of ['actionmaster','finalized']){
    if(Object.hasOwn(data,k)&&typeof data[k]!=='boolean') throw Error('Invalid creation status.');
    draft[k]=data[k]===true;
  }
  if(Object.hasOwn(data,'events')){
    if(!Array.isArray(data.events)||(!draft.finalized&&data.events.length)) throw Error('Invalid campaign history.');
    draft.events=data.events.map(({kind,target,amount,date,note})=>({kind,target,amount,date,note}));
    if(draft.events.length) progress(draft);
  }
  if(draft.finalized&&finishIssues(draft).length) throw Error('Invalid finalized character.');
  return draft;
}

// TF 8 pp. 19, 21 and 115. Replay approved events over the locked creation record.
function advancementTargets(d,r){
  const b=current(d);
  const targets=new Map();
  function add(id,label,value,price,cap=Infinity){
    targets.set(id,{label,value,price,cap});
  }
  for(const key of stats) add(key,key,b[key],key==='major'?60:40);
  add('ship','Ship Experience',d.ship,100,4);
  add('languages','Languages',d.languages,100);
  add('burn','Permanent Burn points',d.burn,130);
  // Preserve the aggregate target for old journal entries.
  add('impression','Extra Impression points',d.impression,130);
  if(d.dual)add('second.impression','Second · Extra Impression points',d.secondImpression,130);
  for(const secondary of d.dual?[false,true]:[false]){
    const prefix=secondary?'second.':'';
    const pool=impressionPool(d,null,secondary);
    impressionNames.forEach((name,i)=>{
      const key=prefix+'imp'+i;
      add(key,(secondary?'Second · ':'')+name,pool.values[i],130,20);
      targets.get(key).impressionSide=secondary;
    });
  }
  function personality(prefix,label,scores,levels,mechanic){
    mental.forEach((key,i)=>add(prefix+key,label+key,scores[i],[500,800,1200,1500]));
    add(prefix+'close',label+'Close',levels.close,[300,600,1000,1500]);
    add(prefix+'ranged',label+'Ranged',levels.ranged,[300,600,1000,1500]);
    add(prefix+'across',label+'Across',null,[500,1000,1600,2400]);
    add(prefix+'mechanic',label+'Mechanic %',scores[0]*3+mechanic,n=>n<=50?200:500);
  }
  personality('',d.dual?'Primary · ':'',mental.map(k=>d[k]),r.combat,d.mechanic);
  if(d.dual) personality('second.', 'Second · ',[d.secondInt,d.secondMorale,d.secondWill],r.extra.secondCombat,d.secondMechanic);
  for(const item of d.items){
    if(item.roll&&!takeIn(item.name)) add('rating.'+item.id,item.name+' #'+item.id+' %',item.roll.value,n=>n<=75?30:100);
  }
  for(const row of r.extra.ratings){
    add('rating.'+row.id,row.name+' #'+row.id+' %',row.start+row.amount,
      row.type==='Transformation'?12:row.type==='Unaidable'?130:n=>n<=75?30:100);
  }
  for(const mode of modeStats(d)){
    if(mode.value!==null) add('rating.'+mode.id,mode.name+' #'+mode.id+' %',mode.value,12);
  }
  const occupied=new Set();
  d.mods.forEach((row,i)=>{
    const mode=row.mode===0?'Robot':d.items.find(item=>item.id===row.mode).name+' #'+row.mode;
    const tier=modTier(row);
    const price=next=>next<=0?[130,300,500][tier]:
      [150,350,600][tier]+Math.floor((next-1)/5)*[100,150,200][tier];
    add('modifier.'+i,modName(row)+' · '+mode,row.points,price);
    targets.get('modifier.'+i).tier=tier;
    targets.get('modifier.'+i).mode=row.mode;
    targets.get('modifier.'+i).group=modKey(row);
    if(!row.condition) occupied.add(row.mode+'|'+row.action);
  });
  const modes=[[0,'Robot'],...d.items.filter(i=>Object.hasOwn(transformations,i.name)).map(i=>[i.id,i.name+' #'+i.id])];
  for(const [id,mode] of modes) for(const [action,tier] of Object.entries(actions)){
    if(occupied.has(id+'|'+action)) continue;
    const key='bonus.'+id+'.'+action;
    add(key,action+' · '+mode,0,next=>[150,350,600][tier]+Math.floor((next-1)/5)*[100,150,200][tier]);
    targets.get(key).tier=tier;
    targets.get(key).mode=id;
    targets.get(key).optional=true;
    targets.get(key).group=modKey({action});
  }
  // Keep separately credited Minuses distinct from named actions.
  tiers.forEach((label,tier)=>{
    const n=d[label.toLowerCase()];
    if(!n)return;
    const id='credit.'+tier;
    add(id,label+' Minus · unassigned',-n,[130,300,500][tier],0);
    Object.assign(targets.get(id),{group:id,tier,unassigned:true});
  });
  // A conditional or custom bonus may also be extended to another mode.
  d.mods.forEach((row,index)=>{
    const source=targets.get('modifier.'+index);
    if(!row.condition&&row.action!=='Custom')return;
    for(const [mode,label] of modes){
      if([...targets.values()].some(t=>t.group===source.group&&t.mode===mode))continue;
      const key='access.'+index+'.'+mode;
      add(key,modName(row)+' · '+label,0,source.price);
      Object.assign(targets.get(key),{tier:source.tier,group:source.group,mode,optional:true});
    }
  });
  return targets;
}
// TF 8 Table 21. Extra purchases live only in the replayed campaign.
const table21={
  major:'Major structural point',structure:'Moderate or Minor structural point',mental:'Intelligence, Willpower or Morale',
  across:'Combat level · Across',combat:'Combat level · Close or Ranged',mechanic:'Mechanic ability',
  languages:'Acquire a language',impression:'Impression increase',burn:'Permanent Burn point',ship:'Ship experience',
  weakness:'Remove moral weakness',familiar:'Familiarize an item',armor:'Armor · Table 7',
  accessBonus:'Access bonus in another mode',bonus0:'Lower bonus increase',bonus1:'Standard bonus increase',bonus2:'Superior bonus increase',
  minus0:'Lower minus modification',minus1:'Standard minus modification',minus2:'Superior minus modification',
  newPower:'New power',newMaster:'New master power',upgrade:'Advance a power',
  accessPower:'Access power in another mode',accessMaster:'Access master power in another mode',
  combatRoll:'Combat roll · Power −1',retaliation:'No retaliation negatives',powerClass:'Power class or duration increase',
  masterClass:'Master power class increase',range:'Power range · 1 area',
  percent:'Power percentage point',unaidable:'Unaidable percentage point',transformation:'Transformation percentage point'
};
function tableModes(items){
  return new Map([[0,'Robot'],...items.filter(i=>Object.hasOwn(transformations,i.name)).map(i=>[i.id,i.name+' #'+i.id])]);
}
function isMasterPower(name){return name==='Master Power'||powerTiers.get(name)==='Master';}
function tablePowerCost(name){
  if(isMasterPower(name))return 4000;
  const tier=powerTiers.get(name)||name.replace('Discombobulator ','');
  return 500*['','I','II','III','IV'].indexOf(tier);
}
function itemBenefits(i){
  return [i.name==='Martial Master'&&'+2 Close, −1 Ranged, +2 Hex Dodge',i.familiar&&'Familiar',i.retaliation&&'No retaliation negatives',i.duration&&'Duration +'+i.duration,
    i.range&&'Range +'+i.range,i.combatRoll&&'Combat roll −'+i.combatRoll].filter(Boolean).map(s=>' · '+s).join('');
}
function tablePurchase(d,state,target){
  if(typeof target!=='string')throw Error('Choose an advancement.');
  const args=JSON.parse(target);
  if(!Array.isArray(args)||typeof args[0]!=='string'||!Object.hasOwn(table21,args[0]))throw Error('Unknown Table 21 entry.');
  const [op,key,mode,roll]=args;
  const {items,targets,upgrades}=state,modes=tableModes(items);
  const item=items.find(i=>i.id===key);
  const power=item&&Object.hasOwn(powers,item.name);
  const master=power&&isMasterPower(item.name);
  const title=item&&(upgrades.get(key)||item.name)+' #'+key;
  function result(cost,label){
    if(!Number.isSafeInteger(cost)||cost<=0)throw Error('Invalid advancement cost.');
    return {cost,description:table21[op]+' · '+label+' · '+cost+' LF'};
  }
  if(op==='weakness'&&!state.removed&&!d.noWeakness&&d.weakness.trim()){
    state.removed=true;
    return result(300,d.weakness);
  }
  if(op==='familiar'&&item&&!power&&!modes.has(key)&&!item.familiar){
    item.familiar=true;
    return result(200,title);
  }
  if(['newPower','newMaster','armor'].includes(op)){
    const suit=op==='armor';
    if(typeof key!=='string'||!Object.hasOwn(suit?armor:powers,key)||!modes.has(mode)||
      (!suit&&isMasterPower(key)!==(op==='newMaster'))||key==='Junkion Armor')throw Error('Choose an eligible purchase and mode.');
    const id=items.reduce((n,i)=>Math.max(n,i.id),0)+1;
    const next={id,name:key,targets:[mode]};
    const cost=suit?priceItems([...items,next],d.size,d.features).at(-1):tablePowerCost(key);
    if(powerDie(key)||takeIn(key)){
      next.roll={value:roll,spent:0};
      validateRoll(next);
      if(!suit)targets.set('rating.'+id,{label:key+' #'+id+' %',value:roll,price:n=>n<=75?30:100,cap:Infinity});
    }
    items.push(next);
    return result(cost,key+' #'+id+' · '+modes.get(mode)+(next.roll?' · '+roll+(suit?' Energon':'%'):''));
  }
  if(power){
    if(op===(master?'accessMaster':'accessPower')&&modes.has(mode)&&!item.targets.includes(mode)){
      item.targets.push(mode);
      return result(master?1200:300,title+' → '+modes.get(mode));
    }
    if(op==='retaliation'&&!item.retaliation){item.retaliation=true;return result(1000,title);}
    if(op==='combatRoll'||op==='range'){
      item[op]=(item[op]||0)+1;
      return result(op==='range'?200:150,title+itemBenefits(item));
    }
    if(op==='powerClass'&&!master&&mode==='duration'){
      item.duration=(item.duration||0)+1;
      return result(1000,title+' · Duration +'+item.duration);
    }
    if(op===(master?'masterClass':'powerClass')&&mode==='class'){
      item.classGain=(item.classGain||0)+1;
      return result(master?2500:1000,title+' · Class '+(d.size+(item.plusClass||0)+item.classGain));
    }
  }
  if(['unaidable','percent','transformation'].includes(op)&&item){
    const id='rating.'+key;
    if(op==='transformation'?!modes.has(key):!power||!powerDie(item.name))throw Error('Choose an eligible rating.');
    const t=targets.get(id);
    const original=d.ratings.find(row=>row.id===key);
    if(original&&op!=='transformation'&&(original.type==='Unaidable')!==(op==='unaidable'))throw Error('Use the existing rating type.');
    if(t?.rateType&&t.rateType!==op)throw Error('Use the existing rating type.');
    const start=t?t.value:roll;
    if(!Number.isInteger(start)||start<0||(!t&&start>100))throw Error('Enter the GM-approved starting percentage.');
    const value=start+1;
    const price=op==='transformation'?12:op==='unaidable'?130:(n=>n<=75?30:100);
    targets.set(id,{label:title+' %',value,price,cap:Infinity,rateType:op});
    return result(typeof price==='function'?price(value):price,title+' · '+start+'% → '+value+'%');
  }
  throw Error('No eligible target for this advancement.');
}

// Host combat state is derived from the journal, never written into creation stats.
const conditions=['Stunned','Nulled','Ionizing','Blinded','Immobilized','Prone','Unconscious','Cog damaged'];
function battleState(targets,robot){
  const damage={major:0,moderate:0,minor:0},effects=new Map();
  let round=1,deathcount=0,death='',secondary=false;
  const current=key=>targets.get(key).value-damage[key];
  const status=()=>death||(deathcount?'Deathcount · '+deathcount+' rounds left · −9 d20 · −45% · no Energon spending':'Operational');
  const restored=()=>robot.value>0&&stats.every(k=>current(k)>0);
  function energyChanged(){
    if(!death&&!deathcount&&!robot.value) deathcount=targets.get(secondary?'second.willpower':'willpower').value;
    if(restored()) deathcount=0;
    return status();
  }
  function apply(kind,key,n,dual){
    if(kind==='personality'){
      if(!dual) throw Error('No second personality.');
      secondary=!secondary;
      return secondary?'Second personality in control':'Primary personality in control';
    }
    if(kind==='round'){
      if(n!==1) throw Error('Advance one round at a time.');
      round++;
      for(const [name,left] of effects) if(left===1) effects.delete(name);else effects.set(name,left-1);
      if(deathcount&&--deathcount===0) death='Non-repairable death';
      return 'Round '+round+' · '+status();
    }
    if(kind==='condition'||kind==='clear'){
      if(!conditions.includes(key)) throw Error('Choose a combat condition.');
      if(kind==='clear'){
        if(!effects.delete(key)) throw Error('That condition is not active.');
        return key+' cleared';
      }
      effects.set(key,n);
      return key+' · '+n+' rounds';
    }
    if(kind==='revive'){
      if(death!=='Repairable death'||!restored()) throw Error('Restore Energon and all three stats above zero before confirming revival.');
      death='';
      return 'Revival confirmed by GM';
    }
    if(!stats.includes(key)) throw Error('Choose Major, Moderate or Minor.');
    if(death==='Non-repairable death') throw Error('Non-repairable death. No structural changes allowed.');
    if(kind==='damage'){
      damage[key]+=n;
      if(current(key)<=-targets.get('major').value) death='Non-repairable death';
      else if(deathcount) death='Repairable death';
      else if(!death&&current(key)<=0) deathcount=targets.get(secondary?'second.willpower':'willpower').value;
      if(death) deathcount=0;
    }else{
      if(n>damage[key]) throw Error('Only '+damage[key]+' damage to repair on '+key+'.');
      damage[key]-=n;
      if(restored()) deathcount=0;
    }
    return key+' '+kind+' '+n+' · '+current(key)+' left · '+status();
  }
  return {current,apply,energyChanged,status,effects,damage,get round(){return round;},get deathcount(){return deathcount;},
    get death(){return death;},get secondary(){return secondary;}};
}
function progress(d,events=d.events){
  if(!d.finalized||!Array.isArray(events)) throw Error('Campaign entries require a finalized character.');
  const r=calculate(d),targets=advancementTargets(d,r),history=[];
  const upgrades=new Map(),pools=energyPools(d,r.energon);
  const battle=battleState(targets,pools.get('robot'));
  const items=d.items.map(i=>({...i,targets:[...i.targets]}));
  const state={items,targets,upgrades,removed:false};
  let activeMode='Robot',activeId=0;
  let available=r.available,glory=r.combat.glory,popularity=0;
  for(const entry of events){
    const {kind,target,amount,note,date}=entry;
    if(typeof note!=='string'||note.length>200||typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||
      !Number.isSafeInteger(amount)||Math.abs(amount)>1e9||!amount) throw Error('Enter a date and a nonzero whole amount.');
    if(kind!=='popularity'&&amount<0) throw Error('Use a positive amount.');
    const before=available;
    let description;
    if(['damage','repair','condition','clear','round','revive','personality'].includes(kind)){
      description=battle.apply(kind,target,amount,d.dual);
    }else if(kind==='consume'||kind==='refuel'){
      if(kind==='consume'&&(battle.deathcount||battle.death)) throw Error('Energon spending is unavailable during Deathcount or death.');
      const pool=pools.get(target);
      if(!pool) throw Error('Choose an Energon source.');
      const value=pool.value+(kind==='consume'?-amount:amount);
      if(value<0) throw Error('Not enough Energon in this source.');
      if(value>pool.max) throw Error('Tank capacity exceeded.');
      pool.value=value;
      description=pool.label+' · '+(kind==='consume'?'Spent ':'Added ')+amount+' Energon · '+value+' left'+(target==='robot'?' · '+battle.energyChanged():'');
    }else if(kind==='transform'){
      const mode=modeStats(d).find(i=>'rating.'+i.id===target);
      if(!mode||!targets.has(target)||amount>100) throw Error('Choose a rated mode and enter a d100 result from 1 to 100.');
      if(battle.death) throw Error('Cannot transform while dead.');
      const chance=targets.get(target).value-(battle.deathcount?45:0);
      const label=mode.name+' #'+mode.id;
      if(activeMode===label) throw Error('Already in that mode.');
      const success=amount<99&&amount<=chance;
      if(success){activeMode=label;activeId=mode.id;}
      description=label+' · rolled '+amount+' vs '+chance+'% · '+(success?'Success':amount>=99?'Critical failure · GM checks Cog':'Failed');
    }else if(kind==='robot'){
      if(activeMode==='Robot') throw Error('Already in Robot Mode.');
      activeMode='Robot';activeId=0;
      description='Returned to Robot Mode · GM confirmed';
    }else if(kind==='award'){available+=amount;description='LF award +'+amount;}
    else if(kind==='spend'){available-=amount;description='LF spent '+amount;}
    else if(kind==='glory'){glory+=amount;description='Glory +'+amount;}
    else if(kind==='popularity'){popularity+=amount;description='Popularity '+(amount>0?'+':'')+amount;}
    else if(kind==='journal'){description='Session note';if(!note.trim()) throw Error('Enter a session note.');}
    else if(kind==='table21'){
      if(amount!==1)throw Error('Choose one advancement per entry.');
      const purchase=tablePurchase(d,state,target);
      description=purchase.description;
      available-=purchase.cost;
    }
    else if(kind==='upgrade'){
      const choice=upgradeChoices({items},upgrades).get(target);
      if(!choice) throw Error('Select an eligible power from this character.');

      if(choice.result&&amount!==1) throw Error('Choose exactly one upgrade for this power.');
      const after=choice.result||choice.name.replace(/(\d+):1/,(_,n)=>(Number(n)+amount)+':1');
      available-=700*amount;
      upgrades.set(choice.id,after);
      const rating=targets.get('rating.'+choice.id);
      if(rating) rating.label=after+' #'+choice.id+' %';
      description='#'+choice.id+' · '+choice.name+' → '+after+' · '+700*amount+' LF';
    }
    else {
      const t=targets.get(target);
      if(!t) throw Error('Choose an advancement target.');
      if(kind==='advance'&&amount===1){
        const prefix=target.startsWith('second.')?'second.':'';
        const across=target===prefix+'across';
        const close=targets.get(prefix+'close'),ranged=targets.get(prefix+'ranged');
        const next=(across?Math.max(close.value,ranged.value):t.value)+1;
        if(next>t.cap) throw Error(t.label+' is already at its maximum.');
        let price=Array.isArray(t.price)?t.price[Math.min(3,Math.floor((next-1)/5))]:
          typeof t.price==='function'?t.price(next):t.price;
        const access=t.group&&next>0&&[...targets.values()].some(other=>other!==t&&other.group===t.group&&other.value>=next);
        if(access) price/=2;
        if(t.impressionSide!==undefined){
          const pool=impressionPool(d,targets,t.impressionSide);
          if(pool.left>0)price=0;
          else targets.get(prefix+'impression').value++;
        }
        available-=price;
        if(across){close.value++;ranged.value++;}
        else t.value=next;
        if(target===prefix+'intelligence') targets.get(prefix+'mechanic').value+=3;
        description=t.label+' +1'+(price===0?' · assigned from available points':'')+(access?' · mode access':'')+' · '+price+' LF';
      }else throw Error('Invalid campaign transaction.');
    }
    if(available<1||!Number.isSafeInteger(available)) throw Error('Keep at least 1 LF available. Short by '+(1-available)+' LF.');
    history.push({date,note,description,change:available-before,available});
  }
  // Apply mode benefits once after replay so saved advancement costs stay intact.
  const martial=items.some(i=>i.name==='Martial Master'&&i.targets.includes(activeId));
  if(martial){
    for(const prefix of d.dual?['','second.']:['']){
      targets.get(prefix+'close').value+=2;
      targets.get(prefix+'ranged').value-=1;
    }
  }
  return {...state,history,pools,activeMode,martial,battle,available,total:available,glory,popularity};
}
function serialize(draft) {
  const json=JSON.stringify({...draft,version:2,rules:'TF8'});
  restore(json);
  return json;
}

// Native v2 files only. Rebuild every record before an import can touch storage.
function nativeFile(json){return JSON.parse(serialize(restore(json)));}
function packRoster(entries,quick){
  if(!entries.length&&!quick) throw Error('Save a character or quick draft first.');
  return JSON.stringify({format:'forge-v2-roster',version:2,rules:'TF8',
    characters:entries.map(nativeFile),quick:quick?nativeFile(quick):null},null,2);
}
function importPlan(text,existing){
  const file=JSON.parse(text);
  let records=[file];
  if(file?.format==='forge-v2-roster'){
    if(file.version!==2||file.rules!=='TF8'||!Array.isArray(file.characters))
      throw Error('Expected a v2 TF 8 roster backup.');
    records=[...file.characters];
    if(file.quick!=null) records.push(file.quick);
  }
  if(!records.length) throw Error('This backup is empty.');
  const known=new Set(existing.map(json=>JSON.stringify(restore(json))));
  const additions=[];
  for(const record of records){
    const restored=restore(JSON.stringify(record));
    const key=JSON.stringify(restored);
    if(!known.has(key)) additions.push(serialize(restored));
    known.add(key);
  }
  return {additions,skipped:records.length-additions.length};
}
if (typeof module !== 'undefined') module.exports={impressionPool,rollTransformations,powerDie,rollPercentage,rollPurchase,remainingRolls,modeStats,fittingOptions,packRoster,importPlan,searchPowers,upgradeChoices,progress,finishIssues,finalize,splitProfiles,partsFor,splitLines,featureRows,replaceFeatures,ratingCost,modifiers,priceItems,replaceItems,classes,ledger,newDraft,change,calculate,restore,serialize,draftKey};
