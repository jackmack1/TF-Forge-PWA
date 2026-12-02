const RULES = {
  sizes: {
    1: { budget: 750, standard: [6, 8, 8], max: [16, 30, 36] },
    2: { budget: 1000, standard: [10, 23, 30], max: [30, 70, 80] },
    3: { budget: 2000, standard: [20, 55, 60], max: [60, 100, 150] },
    4: { budget: 2000, standard: [40, 110, 120], max: [200, 500, 600] }
  },
  structuralClasses: {
    1: { standard: [6, 8, 8], max: [16, 30, 36] },
    2: { standard: [10, 23, 30], max: [30, 70, 80] },
    3: { standard: [20, 55, 60], max: [60, 100, 150] },
    4: { standard: [40, 110, 120], max: [200, 500, 600] },
    5: { standard: [150, 275, 300], max: [360, 600, 900] },
    6: { standard: [350, 500, 700], max: [800, 2000, 2400] },
    7: { standard: [750, 1900, 2100], max: null },
    8: { standard: [3500, 8500, 9000], max: null }
  },
  classMultipliers: { 1: 0.25, 2: 0.5, 3: 1, 4: 2, 5: 4, 6: 6, 7: 8, 8: 10 },
  transformations: [
    ["Alternate Robotic", 100],
    ["Booster / Console", 25],
    ["Cassette", 15],
    ["Combiner", 50],
    ["Complete Class Increase", 400],
    ["Jet Type", 50],
    ["Power Change", 150],
    ["Pretender Shell I", 30],
    ["Pretender Shell II", 100],
    ["Size Increase I", 100],
    ["Size Increase II", 200],
    ["Size Reduction", 50],
    ["Split I", 150],
    ["Split II", 200],
    ["Split III", 300],
    ["Standard", 25],
    ["Standard w/ Flying", 35],
    ["Stationary Base", 200],
    ["Versatile Base", 400],
    ["Weapon Type I", 75],
    ["Weapon Type II", 100]
  ],
  powerCosts: { I: 200, II: 300, III: 400, IV: 500 },
  powerCostOverrides: {
    "Anti-Gravity": 30,
    "Critical Hits (Edged or Physical)": 450,
    "Sound Pitch": 50,
    "Stealth": 50,
    "Superleaping": 40,
    "Water Adaptable / Capable": 30
  },
  masterPowers: [
    "Air Master",
    "Cold Master",
    "Dimension Pulls",
    "Earth Master",
    "ElectroMagnetics Master",
    "Energy Master",
    "Fire Master",
    "Light Master",
    "Magnetics Master",
    "Martial Master",
    "Mentalist",
    "Missile Master",
    "Sound Master",
    "Storm Master",
    "Technical Master",
    "Time Master",
    "Water Master"
  ],
  powersByLevel: {
    I: [
      ["2", "2 to 1 Attack Ratio (W/ 1 Weapon)", "1D6 / 1D10"],
      ["3", "2 to 1 Move Ratio", "1D6 / 1D10"],
      ["4", "Acid", "1D6 / 1D10"],
      ["5", "Anti-Gravity", "CR 1D8"],
      ["6", "Attracter", "1D6 / 1D10"],
      ["7", "Concussive Blast", "1D6 / 1D10"],
      ["8", "Crush Ray", "1D6 / 1D10"],
      ["9", "Eat (x) for Energon", "CR 1D8"],
      ["10", "Energy Constructs", "1D6 / 1D10"],
      ["11", "Energy Processing", "1D6 / 1D10"],
      ["12", "Engine Scarer", "1D6 / 1D10"],
      ["13", "Flamethrower", "1D6 / 1D10"],
      ["14", "Flight", "CR 1D8"],
      ["15", "Freeze", "1D6 / 1D10"],
      ["16", "Fuel Efficiency", "N/A"],
      ["17", "Gamma", "1D6 / 1D10"],
      ["18", "Insanity Complex 1", "N/A"],
      ["19", "Instant Transformation", "1D6 / 1D10"],
      ["20", "Intense Vibration", "1D8 / 1D10"],
      ["21-22", "Knuckle Sandwich / Superkicks", "CR 1D10"],
      ["23", "Megavision", "1D8 / 1D10"],
      ["24", "Parts Generation", "1D6 / 1D10"],
      ["25", "Power Impair", "1D6 / 1D10"],
      ["26", "Projectable Megavision", "1D6 / 1D10"],
      ["27", "Radiation", "1D6 / 1D10"],
      ["28", "Repeller", "1D6 / 1D10"],
      ["29", "Scanning", "1D6 / 1D10"],
      ["30", "Siphon", "1D6 / 1D10"],
      ["31", "Sleep Gas", "1D6 / 1D10"],
      ["32", "Sound Pitch", "1D6 / 1D10"],
      ["33", "Stealth", "1D8 / 1D10"],
      ["34", "Stun Ray", "1D6 / 1D10"],
      ["35", "Superleaping", "CR 1D10"],
      ["36", "Unbreakable Grip", "1D10 / 1D10"],
      ["37", "Vortex", "1D6 / 1D10"],
      ["38", "Water Adaptable / Capable", "N/A"],
      ["39", "X-Ray Blast", "1D6 / 1D10"]
    ],
    II: [
      ["1", "2 to 1 Attack Ratio", "1D6 / 1D10"],
      ["2", "3 to 1 Attack Ratio (W/ 1 Weapon)", "1D6 / 1D10"],
      ["3", "3 to 1 Move Ratio", "1D6 / 1D10"],
      ["4", "Accelerator", "1D6 / 1D10"],
      ["5", "Antimatter Conversion", "1D6 / 1D10"],
      ["6", "Backfire", "1D6 / 1D10"],
      ["7", "Black Blinder", "1D6 / 1D10"],
      ["8", "Blinder", "1D6 / 1D10"],
      ["9", "Body Part Blast", "1D6 / 1D10"],
      ["10", "Body Regeneration (w / condition)", "1D8 / 1D10"],
      ["11-12", "Compressor", "1D6 / 1D10"],
      ["13", "Critical Hits (Edged or Physical)", "1D6 / 1D10"],
      ["14", "Debalancer", "1D6 / 1D10"],
      ["15", "Decelerator", "1D6 / 1D10"],
      ["16", "Demolecularizer", "1D6 / 1D10"],
      ["17", "Disrupter", "1D6 / 1D10"],
      ["18", "Drone", "1D6 / 1D10"],
      ["19", "Electromagnetic Pulse", "1D6 / 1D10"],
      ["20", "Energy Suck", "1D6 / 1D10"],
      ["21", "Explosive Ball", "1D6 / 1D10"],
      ["22", "Fear", "1D6 / 1D10"],
      ["23", "Glass Gas", "1D6 / 1D10"],
      ["24", "Gravo", "1D6 / 1D10"],
      ["25", "Grease Cloud", "1D6 / 1D10"],
      ["26", "Holograms", "1D6 / 1D10"],
      ["27", "Insanity Complex 2", "N/A"],
      ["28", "Invisos", "1D6 / 1D10"],
      ["29", "Ionizer", "1D6 / 1D10"],
      ["30", "Jammer", "1D6 / 1D10"],
      ["31", "Laser Blast", "1D6 / 1D10"],
      ["32", "Lightning Pull", "1D6 / 1D10"],
      ["33", "Light Shield", "1D6 / 1D10"],
      ["34", "Light Show", "1D6 / 1D10"],
      ["35", "Long Range Communications", "CR 1D10"],
      ["36", "Magnetic Shield", "1D6 / 1D10"],
      ["37", "Magnetizer", "1D6 / 1D10"],
      ["38", "Missile Regeneration 1", "1D6 / 1D10"],
      ["39", "Nega Blast", "1D6 / 1D10"],
      ["40", "Nuclear", "1D6 / 1D10"],
      ["41", "Overdose", "1D6 / 1D10"],
      ["42", "Overloader", "1D6 / 1D10"],
      ["43", "Paralyzer Ray", "1D6 / 1D10"],
      ["44", "Particle Beam", "1D6 / 1D10"],
      ["45", "Piledriver", "1D6 / 1D10"],
      ["46", "Plasma", "1D6 / 1D10"],
      ["47", "Power Siphon", "1D6 / 1D10"],
      ["48", "Repair", "M. A. X 4"],
      ["49", "Reverse Gravity", "1D6 / 1D10"],
      ["50", "Rust Rash", "1D6 / 1D10"],
      ["51", "Sandblast", "1D6 / 1D10"],
      ["52", "Seize", "1D6 / 1D10"],
      ["53", "Shifting", "1D6 / 1D10"],
      ["54", "Smokescreen", "1D6 / 1D10"],
      ["55", "Sonic Boom", "1D6 / 1D10"],
      ["56", "Sonic Shield", "1D6 / 1D10"],
      ["57", "Sound Show", "1D6 / 1D10"],
      ["58", "Sticky Scale Blast", "1D6 / 1D10"],
      ["59", "Strength Boost", "1D6 / 1D10"],
      ["60", "Super Acid", "CR 1D10"],
      ["61", "Super Flame", "1D6 / 1D10"],
      ["62", "Thermal", "1D6 / 1D10"],
      ["63", "Torque", "1D6 / 1D10"],
      ["64", "Tracking", "1D6 / 1D10"],
      ["65", "Vaporator", "1D6 / 1D10"]
    ],
    III: [
      ["1", "3 to 1 Attack Ratio", "1D6 / 1D10"],
      ["2", "3 to 1 Move Ratio (With 2 to 1)", "1D6 / 1D10"],
      ["3", "Arc-Lightning", "1D6 / 1D10"],
      ["4", "Body Regeneration", "1D8 / 1D10"],
      ["5", "Cloning", "1D4 / 1D10"],
      ["6", "Cosmic Blast", "1D6 / 1D10"],
      ["7", "Energy Shield", "1D6 / 1D10"],
      ["8", "Force Shield", "1D6 / 1D10"],
      ["8", "Fire Fog", "1D6 / 1D10"],
      ["9", "Flame Circle", "N/A"],
      ["10", "Insanity Complex 3", "N/A"],
      ["11", "Martial Arts", "1D6 / 1D10"],
      ["12", "Maser", "1D4 / 1D10"],
      ["13", "Mind Control", "1D6 / 1D10"],
      ["14", "Missile Regeneration 2", "1D6 / 1D10"],
      ["15", "Overrider", "1D6 / 1D10"],
      ["16", "Phasing", "1D6 / 1D10"],
      ["17", "Power Suck", "1D6 / 1D10"],
      ["18", "Scrambler", "1D6 / 1D10"],
      ["19", "Shock", "1D6 / 1D10"],
      ["20", "Torture Spells", "1D6 / 1D10"]
    ],
    IV: [
      ["1", "3 to 1 Attack Ratio (With 2 to 1)", "1D6 / 1D10"],
      ["2", "Annihilation", "1D4 / 1D10"],
      ["3", "Antimatter", "1D6 / 1D10"],
      ["4", "Atom-Smasher", "1D6 / 1D10"],
      ["5", "Cerebro Shell", "1D4 / 1D10"],
      ["6", "Cloaking", "1D6 / 1D10"],
      ["7", "Gyro-Acid", "1D4 / 1D10"],
      ["8", "Gyro-Flames", "1D4 / 1D10"],
      ["9", "Insanity Complex 4", "N/A"],
      ["10", "Matrix Compatibility", "1D20"],
      ["11", "Null Ray", "1D6 / 1D10"],
      ["12", "Reprogrammer", "1D4 / 1D10"],
      ["13", "Teleportation", "1D6 / 1D10"],
      ["14", "Time Stop", "1D4 / 1D10"]
    ]
  },
  armor: [
    ["Standard Discombobulator I", 40],
    ["Standard Discombobulator II", 60],
    ["Standard Discombobulator III", 100],
    ["Standard Discombobulator IV", 160],
    ["Active Discombobulator I", 300],
    ["Active Discombobulator II", 450],
    ["Active Discombobulator III", 650],
    ["Active Discombobulator IV", 800],
    ["Active Energy Armor (1D12 Damage)", 160],
    ["1/2 Damage Armor", 600],
    ["Anti-Critical Armor", 400],
    ["Crush Resistance", 100],
    ["Deflector Shielding", 400],
    ["Discombobulator Duration Resistance I", 300],
    ["Discombobulator Duration Resistance II", 400],
    ["Explosion Resistance", 500],
    ["Flame and Heat Take-In (1D8 Energon)", 200],
    ["Ionization Resistance", 200],
    ["Impale Resistance", 150],
    ["Impenetrable", 400],
    ["Junkion Armor (All Modes)", 200, "credit"],
    ["Light Resistance", 200],
    ["Light Weapons Take-In (1D8 Energon)", 300],
    ["Magnetic Resistance", 300],
    ["Physical Resistance", 16, "cumulative"],
    ["Physical Stun Resistance", 100],
    ["Slice / Chop Resistance", 200],
    ["Sound Resistance", 300],
    ["Touch Proofing", 500],
    ["Weapon Point Resistance", 20, "cumulative"]
  ],
  offensiveDiscs: {
    I: [
      "Acid",
      "Attracter",
      "Concussive Blast",
      "Crush Ray",
      "Flamethrower",
      "Freeze",
      "Gamma",
      "Power Impair",
      "Projectable Megavision",
      "Radiation",
      "Repeller",
      "Siphon",
      "Sleep Gas",
      "Sound Pitch",
      "Stun Ray",
      "Vortex",
      "X-Ray",
      "Choice"
    ],
    II: [
      "Accelerator",
      "Backfire",
      "Black Blinder",
      "Blinder",
      "Body Part Blast",
      "Compressor",
      "Debalancer",
      "Decelerator",
      "Demolecularizer",
      "Disrupter",
      "Electromagnetic Pulse",
      "Explosive Ball",
      "Glass Gas",
      "Gravo",
      "Grease Cloud",
      "Ionizer",
      "Jammer",
      "Laser Blast",
      "Lightning Pull",
      "Magnetizer",
      "Nega Blast",
      "Nuclear",
      "Overdose",
      "Overloader",
      "Paralyzer Ray",
      "Particle Beam",
      "Plasma",
      "Reverse Gravity",
      "Sandblast",
      "Seize",
      "Sonic Boom",
      "Sticky Scale Blast",
      "Super Acid",
      "Super Flame",
      "Thermal",
      "Torque",
      "Vaporator",
      "Choice"
    ],
    III: ["Arc-Lightning", "Cosmic Blasts", "Fire Fog", "Flame Circle", "Maser", "Overrider", "Scrambler", "Shock"],
    IV: ["Annihilation", "Antimatter", "Atom-Smasher", "Gyro-Acid", "Gyro-Flames", "Null Ray"]
  },
  discKeywords: {
    Acid: ["acid", "water", "weapon"],
    Flamethrower: ["flame", "weaponry"],
    Freeze: ["molecular", "deceleration", "weapon"],
    "Super Acid": ["acid", "weaponry"],
    "Super Flame": ["flame", "weaponry"],
    "Fire Fog": ["flame", "weaponry"],
    "Flame Circle": ["flame", "weaponry"],
    "Gyro-Acid": ["acid", "weaponry"],
    "Gyro-Flames": ["flame", "weaponry"],
    "Concussive Blast": ["energy", "weapon"],
    Gamma: ["radiation"],
    Radiation: ["radiation"],
    Nuclear: ["radiation"],
    "X-Ray": ["spectrum", "energy"],
    "Laser Blast": ["energy", "weapon"],
    "Particle Beam": ["energy", "weapon"],
    Plasma: ["energy"],
    Thermal: ["molecular", "acceleration", "deceleration", "weapon"],
    "Arc-Lightning": ["electric", "energy"],
    "Lightning Pull": ["electric", "energy"],
    Shock: ["electric", "energy"],
    "Sound Pitch": ["sound", "weapon"],
    "Sonic Boom": ["sound", "weapon"],
    "Sleep Gas": ["gas"],
    "Glass Gas": ["gas"],
    "Sandblast": ["gas"],
    Vaporator: ["gas"],
    Magnetizer: ["magnetic", "weaponry"],
    "Electromagnetic Pulse": ["electromagnetic", "energy"],
    "Crush Ray": ["crush", "damage"],
    "Body Part Blast": ["body", "part"],
    "Cosmic Blasts": ["cosmic", "blast"],
    Maser: ["microwave", "energy"],
    Scrambler: ["sound", "energy"],
    "Null Ray": ["energy", "weapon"],
    Choice: ["choice"]
  },
  shields: [
    ["Energy / Force", "Energy", 300, 0, 0, 0, "1 Energon per 4 DC + 1 Energon per SR"],
    ["Light / Sound / Magnetic", "Energy", 140, 0, 0, 0, "1 Energon per 5 DC + 1 Energon per SR"],
    ["Standard", "Physical", 0, 3, 3, 10, "Physical shield"],
    ["Wing", "Physical", 0, 2, 2, 10, "Physical wing shield"]
  ],
  weapons: {
    Melee: [
      ["Axe", 15, 35, 100, 10],
      ["Ball and Chain", 15, 35, 100, 10],
      ["Bat / Club", 10, 25, 50, 8],
      ["Claw, Chopping Limb", 10, 30, 60, 8],
      ["Drill", 8, 30, 60, 10],
      ["Grappling Hook", 5, 25, 60, 10],
      ["Harpoon", 8, 25, 60, 8],
      ["Knife", 5, 15, 32, 6],
      ["Laser Torch", 5, 17, 20, 8],
      ["Saber", 5, 20, 120, 12],
      ["Spear", 10, 20, 60, 12],
      ["Sword", 10, 30, 80, 12],
      ["Whip", 10, 20, 60, 8]
    ],
    Missile: [
      ["Bomb", 15, 40, 50, 3],
      ["Grenade", 15, 30, 120, 10],
      ["Mine", 15, 40, 40, 3],
      ["Missile", 15, 35, 22, 2],
      ["Rocket", 15, 25, 160, 15, "1D8"]
    ],
    Shooting: [
      ["Blaster", 12, 30, 180, 18],
      ["Cannon", 15, 35, 280, 20],
      ["Eyebeams", 6, 10, 60, 15],
      ["Gun", 8, 15, 60, 10],
      ["Headblaster", 8, 15, 120, 20],
      ["Rifle", 16, 30, 240, 18],
      ["Targetmaster", 13, 25, 200, 22],
      ["Twin Nebulan", 0, 0, 30, 0]
    ],
    Launcher: [
      ["Grapple/Harpoon Launcher", 0, 0, 40, 0],
      ["Gyro-Inhibitor Launcher", 0, 0, 100, 0],
      ["Projectile Launcher", 0, 0, 120, 0],
      ["Standard Launcher", 0, 0, 50, 0],
      ["Twin Type Launcher", 0, 0, 75, 0],
      ["Variable Launcher", 0, 0, 90, 0]
    ]
  },
  weaponMods: {
    None: [["None", 0]],
    Missile: [
      ["None", 0],
      ["Bounce / Rebound Guidance", 15],
      ["Camera Coded Guidance", 60],
      ["Computer Guidance", 75],
      ["Discombobulator I", 50],
      ["Discombobulator II", 100],
      ["Returning", 75],
      ["Heat Seeking Guidance", 30],
      ["Laser Guidance", 50],
      ["Lock-On Guidance", 90],
      ["Shrapnel", 10],
      ["Slicing Shrapnel", 60],
      ["Voice Coded Guidance", 70]
    ],
    Shooting: [
      ["None", 0],
      ["Energy Booster", 250, "1D8"],
      ["Power Booster", 250, "1D8"],
      ["Range Booster", 200, "1D8"],
      ["Combo Booster", 400, "1D12"],
      ["Ultra Booster", 550, "3D6"],
      ["ATC Booster", 300, "1D6"],
      ["Bounce / Rebound Guidance", 175],
      ["Camera Coded Guidance", 300],
      ["Computer Guided", 400],
      ["Heat Seeking", 200],
      ["Laser Guided", 375],
      ["Lock-On", 500],
      ["Voice Coded", 275],
      ["Added Dam. In Alt.", 200],
      ["Attack Battery", 650],
      ["Available Alt Mode", 35],
      ["Automatic", 50],
      ["Change Damage Type", 100],
      ["Damage Combo", 50],
      ["Extension", 30],
      ["Independent", 350],
      ["Independent Module", 900],
      ["Mounted", 5],
      ["Returning", 75],
      ["Self-Propelled", 300],
      ["Settings", 10],
      ["Sights", 100],
      ["Discombobulator I", 250],
      ["Discombobulator II", 400],
      ["Discombobulator III", 550],
      ["Discombobulator IV", 700]
    ],
    Melee: [
      ["None", 0],
      ["Electro Powerup", 90, "1D4"],
      ["Force Powerup", 250, "1D8"],
      ["Saber Powerup", 150, "1D10"],
      ["Vibro Powerup", 90, "1D8"],
      ["Camera Coded Guidance", 300],
      ["Computer Guided", 400],
      ["Heat Seeking", 200],
      ["Laser Guided", 375],
      ["Lock-On", 500],
      ["Voice Coded", 275],
      ["Available Alt Mode", 35],
      ["Change Damage Type", 100],
      ["Extension", 30],
      ["Independent", 350],
      ["Mounted", 5],
      ["Returning", 75],
      ["Self-Propelled", 300],
      ["Settings", 10],
      ["Discombobulator I", 250],
      ["Discombobulator II", 400],
      ["Discombobulator III", 550],
      ["Discombobulator IV", 700]
    ]
  },
  equipment: [
    ["Aiming Visor", "None", 100],
    ["Boot Jets", "1D6 E. Pay", 40, "1D6"],
    ["Cassette Storage", "Max. 5", 10, "", "quantity", 5],
    ["Communicator", "Min. Intel. of 3", 20],
    ["Energon Tank (20 pts.)", "None", 50],
    ["Energon Tank (30 pts.)", "None", 80],
    ["Energon Tank (50 pts.)", "None", 120],
    ["Gyrostator", "None", 100],
    ["Jet Pack", "1D6 E. Pay / Min 2", 50, "1D6"],
    ["Magnetic Boots", "None", 40],
    ["Repair Parts (Standard)", "1D100% Parts", 30, "1D100"],
    ["Repair Parts (Technical)", "1D100% Parts", 70, "1D100"],
    ["Scanning Tricorder", "Min. Intel. of 3", 100],
    ["Scamjets", "1D10 E. Pay / Per", 100, "1D10", "quantity", 99]
  ],
  bodyFeatures: [
    ["+1 Class Struc. Stat Max", "Max. of 1", 350, "flat", 1],
    ["Added Limb", "None", 100, "quantity", 99],
    ["Cassette Component", "2D20 Structural Stats", 50, "flatRoll", 1, "2D20"],
    ["Headmaster", "See Page 96", 50, "credit", 1],
    ["Powermaster", "See Page 96", 50, "credit", 1],
    ["Self Operating Unit", "+20 Creation for combine", 80, "flat", 1],
    ["Strength Class Increase", "Max. of 1 / Robot Only", 575, "flat", 1],
    ["Stretching Limb", "Max. 2 Hexes", 80, "quantity", 2],
    ["Vehicular Add-Ons", "10 pts. Dam. / Alt. Mode", 30, "quantity", 1],
    ["Wall Climbing Capability", "None", 40, "flat", 1]
  ],
  experience: [
    ["% Increase Mechanic Ability", "Max. 10", 75, "perPoint", 10],
    ["% Increase Power", "Max. 10", 10, "perPoint", 10],
    ["% Increase Transformation", "Max. 10", 10, "perPoint", 10],
    ["% Increase Unaidable Power", "Max. 10", 100, "perPoint", 10],
    ["Additional Lifeforce", "Max. of 200 LF, 1 CP = 2 LF", 1, "lifeforce", 100],
    ["Attribute Level (Intelligence)", "Max. of 5", 200, "perPoint", 5],
    ["Attribute Level (Morale)", "Max. of 5", 200, "perPoint", 5],
    ["Attribute Level (Willpower)", "Max. of 5", 200, "perPoint", 5],
    ["Close Combat Level", "None", 250, "perPoint", 99],
    ["Dual Personality % roll for Takeover", "2D10 takeover roll", 200, "flatRoll", 1, "2D10"],
    ["Impression Point", "Max. of 50", 10, "perPoint", 50],
    ["Known Language", "Max. of Intelligence Level", 25, "perPoint", 99],
    ["No Moral Weakness", "None", 100, "flat", 1],
    ["Permanent Burn Point", "Max. 10", 30, "perPoint", 10],
    ["Ranged Combat Level", "None", 200, "perPoint", 99],
    ["Reroll", "Can't be sold back", 75, "perPoint", 99],
    ["Ship Experience", "None", 25, "perPoint", 5]
  ],
  advancements: [
    ["Access Bonus (Mode)", "Half original cost / per Bonus", 0, "manual", 1],
    ["Access Master Power (Mode)", "1,200 Lifeforce", 1200, "flat", 1],
    ["Access Power (Mode)", "300 Lifeforce", 300, "flat", 1],
    ["Acquiring a Language", "100 Lifeforce", 100, "perPoint", 99],
    ["Added Structural Stat", "40 Lifeforce", 40, "perPoint", 99],
    ["Added Structural Stat (Major)", "60 Lifeforce", 60, "perPoint", 99],
    ["Advance a Power", "700 Lifeforce", 700, "perPoint", 99],
    ["Combat Level (Across)", "500 up to 5; 1000 from 6-10; 1600 from 11-15; 2400 from 16+", 500, "manual", 99],
    ["Combat Level (Close or Range)", "300 up to 5; 600 from 6-10; 1000 from 11-15; 1500 from 16+", 300, "manual", 99],
    ["Combat Roll (Power)", "150 Lifeforce per -1", 150, "perPoint", 99],
    ["Familiarize an Item", "200 Lifeforce", 200, "flat", 1],
    ["Impression Increase", "125 Lifeforce", 125, "perPoint", 99],
    ["Intelligence / Willpower / Morale Level Increase", "500 up to 5; 800 from 6-10; 1200 from 11-15; 1500 from 16+", 500, "manual", 99],
    ["Lower Bonus Increase", "150 LF; every 5 is +100", 150, "manual", 99],
    ["Lower Minus Modification", "125 Lifeforce", 125, "perPoint", 99],
    ["Master Power Class Increase", "2,500 Lifeforce", 2500, "flat", 1],
    ["Mechanic Ability Increase", "200 LF; 500 after 50%", 200, "manual", 99],
    ["New Master Power", "4,000 Lifeforce", 4000, "flat", 1],
    ["New Power", "500 x Discombobulator Level Lifeforce", 500, "perPoint", 4],
    ["No Retaliation Negatives", "1000 Lifeforce per Power", 1000, "perPoint", 99],
    ["Permanent Burn Point Increase", "125 Lifeforce", 125, "perPoint", 99],
    ["Power Class/Duration Increase", "1000 Lifeforce", 1000, "perPoint", 99],
    ["Power Percentage Point", "25 Lifeforce; 100 over 75%", 25, "manual", 99],
    ["Power Range Increase (1 Area)", "200 Lifeforce", 200, "perPoint", 99],
    ["Removing a Moral Weakness", "300 Lifeforce", 300, "flat", 1],
    ["Ship Experience", "100 Lifeforce per Level; maximum total level 4", 100, "perPoint", 4],
    ["Standard Bonus Increase", "350 LF; every 5 is +150", 350, "manual", 99],
    ["Standard Minus Modification", "300 Lifeforce", 300, "perPoint", 99],
    ["Superior Bonus Increase", "600 LF; every 5 is +200", 600, "manual", 99],
    ["Superior Minus Modification", "500 Lifeforce", 500, "perPoint", 99],
    ["Transformation Percent Pt.", "12 Lifeforce", 12, "perPoint", 99],
    ["Unaidable Percentage Point", "125 Lifeforce", 125, "perPoint", 99]
  ],
  bonusCosts: {
    Lower: [20, 40, 70, 100, 130],
    Standard: [50, 110, 170, 230, 300],
    Superior: [100, 190, 280, 370, 460]
  },
  minusCredits: {
    Lower: [20, 40, 60, 80, 100],
    Standard: [30, 60, 80, 110, 150],
    Superior: [60, 90, 140, 190, 250]
  }
};

const STORAGE_KEY = "tf-character-forge-v1";
const CHARACTER_SCHEMA_VERSION = 22;
const form = document.querySelector("#characterForm");
const rowTemplate = document.querySelector("#rowTemplate");
const storageNotice = document.querySelector("#storageNotice");
let state = defaultCharacter();
let saved = loadSaved();

function defaultCharacter() {
  return {
    id: crypto.randomUUID(),
    schemaVersion: CHARACTER_SCHEMA_VERSION,
    name: "",
    affiliation: "",
    subGroup: "",
    function: "",
    race: "Cybertronian",
    gender: "",
    concept: "",
    sizeClass: "3",
    customBudget: "",
    extraCpEnabled: false,
    extraCreationPoints: 0,
    characterCompleted: false,
    advancementUnlocked: false,
    creationSnapshot: null,
    rerollsUsed: 0,
    glory: 4,
    lifeforce: 100,
    intelligence: 3,
    willpower: 3,
    morale: 3,
    closeCombatLevel: 0,
    rangedCombatLevel: 0,
    major: 20,
    moderate: 55,
    minor: 60,
    transformations: [{ name: "Standard", cost: 25, percent: "", mode: "A" }],
    bonuses: [],
    minuses: [],
    powers: [],
    powerApplications: [],
    armors: [],
    armorApplications: [],
    shields: [],
    weapons: [],
    equipment: [],
    bodyFeatures: [],
    structuralComponents: [],
    experience: [],
    advancements: [],
    motto: "",
    languages: "",
    allies: "",
    enemies: "",
    moraleWeakness: "",
    specialFeatures: "",
    notes: ""
  };
}

function loadSaved() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    if (!Array.isArray(stored)) throw new Error("Saved character list is not an array.");
    return stored.map((character) => hydrateCharacter(character));
  } catch {
    showStorageNotice("Saved characters could not be loaded from this browser. Import a JSON backup if you have one.");
    return [];
  }
}

function showStorageNotice(message) {
  if (!storageNotice) return;
  storageNotice.textContent = message;
  storageNotice.hidden = false;
}

function clearStorageNotice() {
  if (!storageNotice) return;
  storageNotice.textContent = "";
  storageNotice.hidden = true;
}

function hydrateCharacter(character, options = {}) {
  const base = defaultCharacter();
  const loaded = character && typeof character === "object" ? character : {};
  const hydrated = { ...base, ...loaded };
  hydrated.id = options.newId ? crypto.randomUUID() : loaded.id || base.id;
  hydrated.schemaVersion = CHARACTER_SCHEMA_VERSION;
  hydrated.lifeforce = loaded.lifeforce == null ? 100 : numberValue(loaded.lifeforce);
  validateCampaign(hydrated);
  if (hydrated.campaign) hydrated.rerollsUsed = 0;
  hydrated.extraCpEnabled = Boolean(loaded.extraCpEnabled);
  hydrated.extraCreationPoints = hydrated.extraCpEnabled ? numberValue(loaded.extraCreationPoints) : 0;

  ["transformations", "bonuses", "minuses", "powers", "powerApplications", "armors", "armorApplications", "shields", "weapons", "equipment", "bodyFeatures", "structuralComponents", "experience", "advancements"].forEach((key) => {
    hydrated[key] = Array.isArray(loaded[key]) ? loaded[key].map((item) => ({ ...item })) : base[key];
  });
  hydrated.advancementUnlocked = Boolean(hydrated.campaign) || hasPurchasedAdvancements(hydrated);
  hydrated.creationSnapshot = loaded.creationSnapshot && typeof loaded.creationSnapshot === "object" ? structuredClone(loaded.creationSnapshot) : null;

  return prepareFinalizedAdvancement(recalculateCharacterState(hydrated));
}

function characterNeedsMigrationWarning(character) {
  return numberValue(character?.schemaVersion) < CHARACTER_SCHEMA_VERSION;
}

function warnOlderCharacterLoad() {
  alert("This character was saved with an older app/rules version. Costs and calculated fields may change when recalculated with the current code.");
}

function recalculateCharacterState(character) {
  const previousState = state;
  state = character;
  normalizeStateLists();
  normalizeArmorPartOwnership();
  normalizeStateLists();
  const recalculated = state;
  state = previousState;
  return recalculated;
}

function normalizeArmorPartOwnership() {
  const ownedArmor = new Set((state.armors || []).map((item) => `${item.purchaseClass || state.sizeClass}|${item.name}`));
  (state.armorApplications || []).forEach((item) => {
    item.possessed = ownedArmor.has(`${item.purchaseClass || state.sizeClass}|${item.armor}`) ? "Yes" : "No";
  });
  const ownedPower = new Set((state.powers || []).map((item) => `${item.purchaseClass || state.sizeClass}|${item.level || inferPowerLevel(item.name)}|${item.name}`));
  (state.powerApplications || []).forEach((item) => {
    item.possessed = ownedPower.has(`${item.purchaseClass || state.sizeClass}|${item.level || inferPowerLevel(item.power)}|${item.power}`) ? "Yes" : "No";
  });
}

function persistSaved() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    clearStorageNotice();
    return true;
  } catch {
    showStorageNotice("This browser could not save locally. Export JSON now to keep this character backed up.");
    return false;
  }
}

function field(name) {
  return form.elements[name];
}

function numberValue(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function setup() {
  const sizeSelect = field("sizeClass");
  Object.entries(RULES.sizes).forEach(([key, value]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = `Class ${key} (${value.budget} CP)`;
    sizeSelect.append(option);
  });

  form.addEventListener("input", syncFromForm);
  form.addEventListener("change", syncFromForm);
  document.querySelector("#saveCharacter").addEventListener("click", saveCurrent);
  document.querySelector("#newCharacter").addEventListener("click", startNew);
  document.querySelector("#recalcCharacter").addEventListener("click", recalcCharacter);
  document.querySelector("#printCharacter").addEventListener("click", async () => {
    renderPrintSheet();
    if (window.tfForgeDesktop?.printCharacterPdf) {
      const result = await window.tfForgeDesktop.printCharacterPdf();
      if (result?.message && !result.message.includes("opened")) alert(result.message);
      return;
    }
    window.print();
  });
  setupAppUpdates();
  document.querySelector("#exportCharacter").addEventListener("click", exportCurrent);
  document.querySelector("#importCharacter").addEventListener("change", importCharacter);
  document.querySelector("#convertCpToLf").addEventListener("click", convertRemainingCpToLf);
  document.querySelector("#characterCompleted").addEventListener("change", () => {
    state.characterCompleted = document.querySelector("#characterCompleted").checked;
    collectRows();
    state = recalculateCharacterState(state);
    render(true, true);
  });

  document.querySelectorAll("[data-add]").forEach((button) => {
    button.addEventListener("click", () => addRow(button.dataset.add));
  });

  document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => setTab(button.dataset.tab));
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  window.addEventListener("beforeprint", renderPrintSheet);

  render();
}

function setupAppUpdates() {
  const button = document.querySelector("#checkForUpdates");
  const status = document.querySelector("#updateStatus");
  if (!button || !status) return;
  if (window.tfForgeDesktop) {
    setupDesktopUpdates(button, status);
    return;
  }
  if (window.AndroidUpdate) {
    setupAndroidUpdates(button, status);
  }
}

function setupDesktopUpdates(button, status) {
  button.hidden = false;
  status.hidden = false;
  status.textContent = "Updates ready";
  window.tfForgeDesktop.onUpdateStatus((message) => {
    status.textContent = message || "";
    status.hidden = !message;
    button.disabled = message === "Checking for updates..." || message === "Downloading update...";
  });
  button.addEventListener("click", async () => {
    button.disabled = true;
    try {
      const result = await window.tfForgeDesktop.checkForUpdates();
      if (result?.message) status.textContent = result.message;
    } catch {
      status.textContent = "Update check failed.";
    } finally {
      button.disabled = false;
    }
  });
}

function setupAndroidUpdates(button, status) {
  button.hidden = false;
  status.hidden = false;
  status.textContent = "Updates ready";
  window.addEventListener("tfForgeAndroidUpdateStatus", (event) => {
    const message = event.detail?.message || "";
    status.textContent = message;
    status.hidden = !message;
    button.disabled = message === "Checking for updates..." || message === "Downloading Android update...";
  });
  button.addEventListener("click", () => {
    button.disabled = true;
    try {
      window.AndroidUpdate.checkForUpdates();
    } catch {
      status.textContent = "Android update check failed.";
      button.disabled = false;
    }
  });
}

function syncFromForm() {
  const activeName = document.activeElement?.name || "";
  const data = new FormData(form);
  for (const [key, value] of data.entries()) {
    if (!Array.isArray(state[key]) && key !== "lifeforce" && key !== "extraCpEnabled") {
      state[key] = value;
    }
  }

  ["rerollsUsed", "glory", "extraCreationPoints", "intelligence", "willpower", "morale", "closeCombatLevel", "rangedCombatLevel", "major", "moderate", "minor"].forEach((key) => {
    state[key] = numberValue(field(key).value);
  });

  state.customBudget = field("customBudget").value;
  state.extraCpEnabled = document.querySelector("#extraCpEnabled").checked;
  if (!state.extraCpEnabled) {
    state.extraCreationPoints = 0;
    field("extraCreationPoints").value = "0";
  }
  updateExtraCreationPointControl();
  state.characterCompleted = document.querySelector("#characterCompleted").checked;
  if (activeName === "sizeClass") {
    const standard = RULES.sizes[state.sizeClass].standard;
    state.major = standard[0];
    state.moderate = standard[1];
    state.minor = standard[2];
    field("major").value = state.major;
    field("moderate").value = state.moderate;
    field("minor").value = state.minor;
  }
  if (activeName === "rerollsUsed") {
    state.glory = Math.max(1, 1 + (startingRerolls() - numberValue(state.rerollsUsed)));
    field("glory").value = state.glory;
  }

  collectRows();
  if (activeName === "lifeforce") {
    state.lifeforce = Math.max(0, numberValue(field("lifeforce").value) - experienceLifeforce() + advancementLifeforceSpent());
  }
  render(false);
}

function recalcCharacter() {
  syncFromForm();
  state = recalculateCharacterState(state);
  render(true, true);
}

function updateExtraCreationPointControl() {
  const input = field("extraCreationPoints");
  if (!input) return;
  input.disabled = !state.extraCpEnabled;
  if (!state.extraCpEnabled) input.value = "0";
  updateNumberSpinner(input);
}

function collectRows() {
  ["transformations", "bonuses", "minuses", "powers", "powerApplications", "armors", "armorApplications", "shields", "equipment", "bodyFeatures", "experience", "advancements"].forEach((type) => {
    state[type] = [...document.querySelectorAll(`[data-type="${type}"]`)].map((row) => readRowValues(row, type));
  });
  const weaponRows = [...document.querySelectorAll('[data-type="weapons"]')].map((row) => readRowValues(row, "weapons", false));
  state.weapons = normalizeWeaponsWithCurrentSources(weaponRows);
  state.structuralComponents = collectStructuralComponents();
}

function preserveAdvancementMeta(row, values) {
  const previous = state.advancements?.[numberValue(row.dataset.index)];
  if (!previous) return;
  if (previous.campaignPaidLf !== undefined) values.campaignPaidLf = previous.campaignPaidLf;
  values.additionalRerollsUsed = numberValue(previous.additionalRerollsUsed);
  values.additionalRerollsAbandoned = Boolean(previous.additionalRerollsAbandoned);
  values.applied = Boolean(previous.applied);
  values.purchased = Boolean(previous.purchased);
  values.effectId = previous.effectId || "";
  values.appliedAmount = numberValue(previous.appliedAmount);
  values.appliedTarget = previous.appliedTarget || "";
  values.baseTargetValue = numberValue(previous.baseTargetValue);
}

function preserveLfPurchasedMeta(row, type, values) {
  const previous = state[type]?.[numberValue(row.dataset.index)];
  if (!previous) return;
  values.advancementPurchased = Boolean(previous.advancementPurchased);
  values.advancementSource = previous.advancementSource || "";
  if (previous.creationValue !== undefined) values.creationValue = previous.creationValue;
  if (previous.advancementNotes !== undefined) values.advancementNotes = previous.advancementNotes;
}

function readRowValues(row, type, shouldNormalize = true) {
  const values = {};
  row.querySelectorAll("[data-field]").forEach((input) => {
    const key = input.dataset.field;
    if (input.classList.contains("checkbox-grid")) {
      values[key] = [...input.querySelectorAll("input:checked")].map((checkbox) => checkbox.value);
    } else {
      values[key] = input.type === "number" ? numberValue(input.value) : input.value;
    }
  });
  preserveBasePercent(row, type, values);
  if (type === "advancements") preserveAdvancementMeta(row, values);
  if (["powers", "bonuses", "weapons", "equipment", "armors", "shields"].includes(type)) preserveLfPurchasedMeta(row, type, values);
  if (shouldNormalize) normalizeListValues(type, values);
  values.rolled = row.dataset.rolled === "true";
  values.rollResult = row.dataset.rollResult || "";
  normalizeRollState(type, values);
  preserveWeaponModifierPayCosts(row, type, values);
  return values;
}

function preserveWeaponModifierPayCosts(row, type, values) {
  if (type !== "weapons" || !values.rolled) return;
  const previous = state.weapons?.[numberValue(row.dataset.index)];
  if (!previous?.modifierPayCosts) return;
  const currentModifiers = (values.modifiers || []).join("|");
  const previousModifiers = (previous.modifiers || []).join("|");
  if (currentModifiers === previousModifiers) values.modifierPayCosts = previous.modifierPayCosts;
}

function preserveBasePercent(row, type, values) {
  if (!["powers", "transformations"].includes(type)) return;
  const previous = state[type]?.[numberValue(row.dataset.index)];
  if (!previous?.basePercent) return;
  if (numberValue(values.percent) === numberValue(previous.percent)) {
    values.basePercent = previous.basePercent;
  }
}

function normalizeListValues(type, values) {
  if (type === "transformations") normalizeTransformation(values);
  if (type === "bonuses") normalizeBonus(values);
  if (type === "minuses") values.cost = lookupRankCost(RULES.minusCredits, values.tier, Math.abs(values.value), values.cost);
  if (type === "powers") {
    values.level = values.level || inferPowerLevel(values.name);
    const match = findPower(values.level, values.name) || firstPower(values.level);
    values.purchaseClass = purchaseClassValue(values.purchaseClass);
    values.name = match.name;
    values.dice = match.dice;
    const autoPercent = mechanicMultiplierPercent(match.dice);
    if (autoPercent !== null) {
      values.basePercent = autoPercent;
      values.percent = autoPercent;
    } else {
      values.basePercent = numberValue(values.basePercent || values.percent);
      values.percent = values.basePercent;
    }
    values.advancementPurchased = Boolean(values.advancementPurchased || values.advancementSource);
    values.mode = normalizePowerMode(values.mode);
    values.baseCost = scaleCostForClass(match.cost, values.purchaseClass);
    values.cost = values.advancementPurchased ? 0 : powerModeAdjustedCost(values.baseCost, values.mode, false);
  }
  if (type === "powerApplications") normalizePowerApplication(values);
  if (type === "armors") normalizeArmor(values);
  if (type === "armorApplications") normalizeArmorApplication(values);
  if (type === "shields") normalizeShield(values);
  if (type === "weapons") normalizeWeapon(values);
  if (type === "equipment") normalizeEquipment(values);
  if (type === "bodyFeatures") normalizeBodyFeature(values);
  if (type === "experience") normalizeExperience(values);
  if (type === "advancements") normalizeAdvancement(values);
  normalizeRollState(type, values);
  return values;
}

function normalizeRollState(type, values) {
  if (type === "powers" && mechanicMultiplierPercent(values.dice) !== null) {
    values.rolled = false;
    values.rollResult = "";
  }
}

function mechanicMultiplierPercent(dice) {
  const match = String(dice || "").replace(/\s+/g, " ").toUpperCase().match(/^M\. A\. X\s*(\d+)$/);
  return match ? effectiveMechanicAbility() * Number(match[1]) : null;
}

function lookupRankCost(table, tier, value, fallback) {
  const rank = Math.max(1, Math.min(5, numberValue(value))) - 1;
  return table[tier]?.[rank] ?? numberValue(fallback);
}

function normalizeBonus(values) {
  values.name = String(values.name || "").trim();
  values.tier = values.tier || "Standard";
  values.advancementPurchased = Boolean(values.advancementPurchased || values.advancementSource);
  const creationValue = numberValue(values.creationValue);
  values.value = creationValue ? Math.max(1, numberValue(values.value) || 1) : Math.max(1, Math.min(5, numberValue(values.value) || 1));
  values.mode = String(values.mode || "R").trim() || "R";
  values.cost = values.advancementPurchased ? 0 : lookupRankCost(RULES.bonusCosts, values.tier, creationValue || values.value, values.cost);
}

function applyMultiModeBonusCosts() {
  const groups = new Map();
  (state.bonuses || []).forEach((bonus, index) => {
    const bonusName = String(bonus.name || "").trim().toLowerCase();
    const key = bonusName ? `${bonusName}|${bonus.tier || "Standard"}` : `blank:${index}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ bonus, index });
  });
  groups.forEach((entries) => {
    if (entries.length <= 1) return;
    const fullPriceEntry = entries
      .slice()
      .sort((a, b) => numberValue(b.bonus.value) - numberValue(a.bonus.value) || a.index - b.index)[0];
    entries.forEach((entry) => {
      if (entry.bonus.advancementPurchased) {
        entry.bonus.cost = 0;
        return;
      }
      const baseCost = lookupRankCost(RULES.bonusCosts, entry.bonus.tier, entry.bonus.creationValue || entry.bonus.value, entry.bonus.cost);
      entry.bonus.cost = entry.index === fullPriceEntry.index ? baseCost : Math.ceil(baseCost * 0.5);
    });
  });
}

function applyMultiModePowerCosts() {
  const groups = new Map();
  (state.powers || []).forEach((power, index) => {
    const key = [
      power.level || inferPowerLevel(power.name),
      String(power.name || "").trim().toLowerCase(),
      purchaseClassValue(power.purchaseClass)
    ].join("|");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ power, index });
  });
  groups.forEach((entries) => {
    const hasRobotMode = entries.some(({ power }) => powerIncludesRobotMode(power.mode));
    let fullPriceRobotSeen = false;
    entries.forEach(({ power }) => {
      if (power.advancementPurchased) {
        power.cost = 0;
        return;
      }
      const baseCost = numberValue(power.baseCost) || powerBaseCost(power);
      power.baseCost = baseCost;
      const robotMode = powerIncludesRobotMode(power.mode);
      const accessOnly = hasRobotMode && !robotMode;
      if (robotMode && !fullPriceRobotSeen) {
        power.cost = powerModeAdjustedCost(baseCost, power.mode, false);
        fullPriceRobotSeen = true;
        return;
      }
      power.cost = powerModeAdjustedCost(baseCost, power.mode, accessOnly);
    });
  });
}

function applyMultiModeArmorCosts() {
  const groups = new Map();
  (state.armors || []).forEach((armor, index) => {
    const key = [
      String(armor.name || "").trim().toLowerCase(),
      purchaseClassValue(armor.purchaseClass),
      numberValue(armor.rating)
    ].join("|");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ armor, index });
  });
  groups.forEach((entries) => {
    const hasRobotMode = entries.some(({ armor }) => powerIncludesRobotMode(armor.mode));
    let fullPriceRobotSeen = false;
    entries.forEach(({ armor }) => {
      if (findArmor(armor.name).costType === "credit") {
        armor.baseCost = armorBaseCost(armor);
        armor.cost = armor.baseCost;
        return;
      }
      const baseCost = numberValue(armor.baseCost) || armorBaseCost(armor);
      armor.baseCost = baseCost;
      const robotMode = powerIncludesRobotMode(armor.mode);
      const accessOnly = hasRobotMode && !robotMode;
      if (robotMode && !fullPriceRobotSeen) {
        armor.cost = powerModeAdjustedCost(baseCost, armor.mode, false);
        fullPriceRobotSeen = true;
        return;
      }
      armor.cost = powerModeAdjustedCost(baseCost, armor.mode, accessOnly);
    });
  });
}

function powerBaseCost(power) {
  const level = power.level || inferPowerLevel(power.name);
  const match = findPower(level, power.name) || firstPower(level);
  return scaleCostForClass(match.cost, power.purchaseClass);
}

function powerModeAdjustedCost(baseCost, mode, accessOnly) {
  if (accessOnly) return Math.ceil(numberValue(baseCost) * 0.25);
  if (powerIncludesRobotAndAlternateMode(mode)) return numberValue(baseCost) + Math.ceil(numberValue(baseCost) * 0.25);
  return powerIncludesRobotMode(mode) ? numberValue(baseCost) : Math.ceil(numberValue(baseCost) * 0.75);
}

function powerIncludesRobotMode(mode) {
  const normalized = String(mode || "R").trim().toUpperCase();
  return normalized === "R" || normalized === "ROBOT" || normalized === "ROBOT MODE" || normalized.startsWith("ROBOT + ");
}

function powerIncludesRobotAndAlternateMode(mode) {
  return String(mode || "").trim().toUpperCase().startsWith("ROBOT + ");
}

function powerModeOptionsForItem(item = {}) {
  const alternateModes = transformationModeOptions();
  const options = [["Robot", undefined, "Robot"]];
  alternateModes.forEach(([label, value]) => {
    options.push([`Alternate: ${label}`, undefined, value]);
  });
  alternateModes.forEach(([label, value]) => {
    options.push([`Robot + ${label}`, undefined, `Robot + ${value}`]);
  });
  const normalizedMode = normalizePowerMode(item.mode);
  if (normalizedMode && !options.some(([, , value]) => value === normalizedMode)) {
    options.push([normalizedMode, undefined, normalizedMode]);
  }
  return options;
}

function armorModeOptionsForItem(item = {}) {
  return powerModeOptionsForItem(item);
}

function transformationRuleModeOptionsForItem(item = {}) {
  return transformationRuleModesForName(item.name).map((mode) => [mode, undefined, mode]);
}

function transformationRuleModesForName(name) {
  name = canonicalTransformationName(name);
  if (name === "Split I") return ["Split I"];
  if (name === "Split II") return ["Split II"];
  if (name === "Split III") return ["Split III"];
  if (name === "Pretender Shell I") return ["Pretender Shell I"];
  if (name === "Pretender Shell II") return ["Pretender Shell II"];
  return ["Alternate Mode"];
}

function transformationModeOptions() {
  return (state.transformations || [])
    .flatMap((transformation, index) => transformationAlternateModeLabels(transformation, index).map((label) => [label, label]))
    .filter(([label]) => label);
}

function transformationAlternateModeLabels(transformation, index) {
  const mode = String(transformation.mode || "").trim();
  const description = String(transformation.description || "").trim();
  const description2 = String(transformation.description2 || "").trim();
  const description3 = String(transformation.description3 || "").trim();
  const name = String(transformation.name || "Alternate Mode").trim();
  if (name === "Pretender Shell I") return [];
  if (name === "Pretender Shell II") return [description2 || `${name} Combined Mode`];
  if (name === "Split I" || name === "Split II") return [
    splitModeLabel(name, "A", description),
    splitModeLabel(name, "B", description2)
  ];
  if (name === "Split III") return [
    splitModeLabel(name, "A", description),
    splitModeLabel(name, "B", description2),
    splitModeLabel(name, "C", description3)
  ];
  if (description) return [description];
  if (mode && mode.toUpperCase() !== "A" && mode.toUpperCase() !== "ALTERNATE MODE") return [mode];
  return [name ? `${name} ${index + 1}` : `Alternate Mode ${index + 1}`];
}

function splitModeLabel(name, suffix, description) {
  const label = `${name} ${suffix}`;
  return description ? `${label}: ${description}` : label;
}

function normalizePowerMode(mode) {
  const value = String(mode || "Robot").trim();
  const upper = value.toUpperCase();
  if (!value || upper === "R" || upper === "ROBOT MODE") return "Robot";
  if (upper === "ROBOT") return "Robot";
  if (upper === "A" || upper === "ALT" || upper === "ALTERNATE" || upper === "ALTERNATE MODE") {
    return transformationModeOptions()[0]?.[1] || "Alternate Mode";
  }
  if (upper.startsWith("ROBOT + ")) {
    const alternate = value.slice(value.indexOf("+") + 1).trim();
    return `Robot + ${normalizePowerMode(alternate)}`;
  }
  if (upper.startsWith("ALTERNATE:")) return value.slice(value.indexOf(":") + 1).trim() || value;
  return value;
}

function sizeMultiplier() {
  return classMultiplierFor(state.sizeClass);
}

function classMultiplierFor(sizeClass) {
  return RULES.classMultipliers[numberValue(sizeClass)] ?? 1;
}

function scaleCost(baseCost) {
  return scaleCostForClass(baseCost, state.sizeClass);
}

function scaleCostForClass(baseCost, sizeClass) {
  return Math.ceil(numberValue(baseCost) * classMultiplierFor(sizeClass));
}

function purchaseClassValue(value) {
  return Math.max(1, Math.min(8, numberValue(value) || numberValue(state.sizeClass) || 3));
}

function classOptions() {
  return Object.keys(RULES.classMultipliers).map((sizeClass) => [`Class ${sizeClass}`, undefined, sizeClass]);
}

function purchaseClassAllowed(sizeClass) {
  const characterClass = numberValue(state.sizeClass) || 3;
  const purchaseClass = purchaseClassValue(sizeClass);
  return purchaseClass >= Math.max(1, characterClass - 1) && purchaseClass <= Math.min(8, characterClass + 1);
}

function render(fillForm = true, forceLists = false) {
  document.querySelectorAll("[data-finalize-disabled]").forEach(control => { control.disabled = false; delete control.dataset.finalizeDisabled; });
  prepareFinalizedAdvancement(state);
  if (state.campaign) { state.characterCompleted = true; state.advancementUnlocked = true; state.rerollsUsed = 0; }
  normalizeStateLists();
  if (fillForm) {
    Object.keys(state).forEach((key) => {
      if (field(key) && !Array.isArray(state[key])) {
        field(key).value = state[key] ?? "";
      }
    });
    document.querySelector("#characterCompleted").checked = Boolean(state.characterCompleted);
    document.querySelector("#extraCpEnabled").checked = Boolean(state.extraCpEnabled);
  }

  updateExtraCreationPointControl();
  renderRows(forceLists);
  renderTotals();
  renderSaved();
  updateCreationLockControls();
  updateAdvancementTabVisibility();
  installNumberSpinners();
  renderCampaign();
  renderFinalization();
}

function creationSpendingLocked() {
  return Boolean(state.characterCompleted && hasPurchasedAdvancements(state));
}

function advancementModeActive(character = state) {
  return Boolean(character.characterCompleted && character.advancementUnlocked);
}

function advancementTabVisible(character = state) {
  return advancementModeActive(character);
}

function creationEditingLocked() {
  return creationSpendingLocked() || advancementModeActive();
}

function hasPurchasedAdvancements(character = state) {
  return (character.advancements || []).some((item) => item.purchased);
}

function updateCreationLockControls() {
  const locked = creationEditingLocked();
  const creationFieldNames = [
    "sizeClass",
    "customBudget",
    "extraCpEnabled",
    "extraCreationPoints",
    "intelligence",
    "willpower",
    "morale",
    "closeCombatLevel",
    "rangedCombatLevel",
    "major",
    "moderate",
    "minor"
  ];
  creationFieldNames.forEach((name) => {
    const input = field(name);
    if (!input) return;
    input.disabled = locked || (name === "extraCreationPoints" && !state.extraCpEnabled);
    updateNumberSpinner(input);
  });
  document.querySelectorAll("[data-add]").forEach((button) => {
    if (button.dataset.add !== "advancements") button.disabled = locked;
  });
}

function updateAdvancementTabVisibility() {
  const visible = advancementTabVisible();
  const tab = document.querySelector('[data-tab="advancements"]');
  const panel = document.querySelector('[data-panel="advancements"]');
  if (tab) tab.hidden = !visible;
  if (panel) panel.hidden = !visible;
  if (!visible && tab?.classList.contains("active")) {
    setTab("powers");
  }
}

function installNumberSpinners(root = document) {
  root.querySelectorAll('input[type="number"]').forEach((input) => {
    if (input.dataset.spinner === "false" || input.readOnly) {
      updateNumberSpinner(input);
      return;
    }
    if (input.dataset.spinnerReady === "true") {
      updateNumberSpinner(input);
      return;
    }
    const wrapper = document.createElement("div");
    wrapper.className = "number-spinner";
    const controls = document.createElement("div");
    controls.className = "spinner-controls";
    const down = document.createElement("button");
    down.type = "button";
    down.className = "spinner-button";
    down.textContent = "-";
    down.setAttribute("aria-label", "Decrease value");
    const up = document.createElement("button");
    up.type = "button";
    up.className = "spinner-button";
    up.textContent = "+";
    up.setAttribute("aria-label", "Increase value");

    input.parentNode.insertBefore(wrapper, input);
    controls.append(up, down);
    wrapper.append(input, controls);
    input.dataset.spinnerReady = "true";
    installRepeatingSpinnerButton(down, input, -1);
    installRepeatingSpinnerButton(up, input, 1);
    installNumberPickerInput(input);
    input.addEventListener("change", () => {
      input.value = String(clampNumberInput(input, numberValue(input.value)));
      updateNumberSpinner(input);
    });
    updateNumberSpinner(input);
  });
}

function installNumberPickerInput(input) {
  let startY = 0;
  let moved = false;
  let dragging = false;

  input.addEventListener("pointerdown", (event) => {
    if (input.disabled || input.readOnly || event.button !== 0) return;
    dragging = true;
    moved = false;
    startY = event.clientY;
    input.focus();
    input.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  });

  input.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const pixelsPerStep = 18;
    const delta = startY - event.clientY;
    const steps = Math.trunc(delta / pixelsPerStep);
    if (!steps) return;
    moved = true;
    const direction = steps > 0 ? 1 : -1;
    Array.from({ length: Math.abs(steps) }).forEach(() => stepNumberInput(input, direction));
    startY -= steps * pixelsPerStep;
    event.preventDefault();
  });

  const finish = (event) => {
    if (!dragging) return;
    dragging = false;
    input.releasePointerCapture?.(event.pointerId);
    event.preventDefault();
    if (!moved) openNumberPicker(input);
  };

  input.addEventListener("pointerup", finish);
  input.addEventListener("pointercancel", () => {
    dragging = false;
  });
}

function installRepeatingSpinnerButton(button, input, direction) {
  let repeatDelay = null;
  let repeatInterval = null;
  let pointerStepped = false;

  const stopRepeating = () => {
    if (repeatDelay !== null) window.clearTimeout(repeatDelay);
    if (repeatInterval !== null) window.clearInterval(repeatInterval);
    repeatDelay = null;
    repeatInterval = null;
  };

  const stepIfAvailable = () => {
    if (button.disabled || input.disabled || input.readOnly) return false;
    stepNumberInput(input, direction);
    return true;
  };

  button.addEventListener("pointerdown", (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    pointerStepped = stepIfAvailable();
    stopRepeating();
    if (!pointerStepped) return;
    button.setPointerCapture?.(event.pointerId);
    repeatDelay = window.setTimeout(() => {
      repeatInterval = window.setInterval(() => {
        if (!stepIfAvailable()) stopRepeating();
      }, 80);
    }, 350);
  });

  ["pointerup", "pointercancel", "pointerleave", "lostpointercapture", "blur"].forEach((eventName) => {
    button.addEventListener(eventName, stopRepeating);
  });

  button.addEventListener("click", (event) => {
    if (pointerStepped) {
      pointerStepped = false;
      event.preventDefault();
      return;
    }
    stepIfAvailable();
  });
}

function stepNumberInput(input, direction) {
  const step = numberValue(input.step) || 1;
  const fallback = input.value === "" ? numberInputMin(input) || 0 : numberValue(input.value);
  input.value = String(clampNumberInput(input, fallback + step * direction));
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
  updateNumberSpinner(input);
}

function clampNumberInput(input, value) {
  const min = numberInputMin(input);
  const max = numberInputMax(input);
  let next = Number.isFinite(value) ? value : min ?? 0;
  if (min !== null) next = Math.max(min, next);
  if (max !== null) next = Math.min(max, next);
  return next;
}

function numberInputMin(input) {
  if (input.min === "") return null;
  return numberValue(input.min);
}

function numberInputMax(input) {
  if (input.max === "") return null;
  return numberValue(input.max);
}

function updateNumberSpinner(input) {
  const wrapper = input.closest(".number-spinner");
  if (!wrapper) return;
  const down = wrapper.querySelector('[aria-label="Decrease value"]');
  const up = wrapper.querySelector('[aria-label="Increase value"]');
  const value = input.value === "" ? null : numberValue(input.value);
  const min = numberInputMin(input);
  const max = numberInputMax(input);
  if (down) down.disabled = input.disabled || input.readOnly || (value !== null && min !== null && value <= min);
  if (up) up.disabled = input.disabled || input.readOnly || (value !== null && max !== null && value >= max);
}

function openNumberPicker(input) {
  const options = numberPickerOptions(input);
  if (!options.length) return;
  document.querySelector(".number-picker-overlay")?.remove();
  const overlay = document.createElement("div");
  overlay.className = "number-picker-overlay";
  const sheet = document.createElement("div");
  sheet.className = "number-picker-sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  const title = document.createElement("div");
  title.className = "number-picker-title";
  title.textContent = numberPickerLabel(input);
  const list = document.createElement("div");
  list.className = "number-picker-list";

  const current = String(clampNumberInput(input, input.value === "" ? numberInputMin(input) || 0 : numberValue(input.value)));
  options.forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "number-picker-option";
    button.textContent = String(value);
    button.dataset.value = String(value);
    button.setAttribute("aria-pressed", String(String(value) === current));
    button.addEventListener("click", () => {
      input.value = String(value);
      closeNumberPicker(overlay);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      updateNumberSpinner(input);
    });
    list.append(button);
  });

  const close = document.createElement("button");
  close.type = "button";
  close.className = "number-picker-close";
  close.textContent = "Done";
  close.addEventListener("click", () => closeNumberPicker(overlay));
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeNumberPicker(overlay);
  });
  document.addEventListener("keydown", numberPickerEscapeHandler);
  sheet.append(title, list, close);
  overlay.append(sheet);
  document.body.append(overlay);
  const selected = list.querySelector('[aria-pressed="true"]');
  selected?.scrollIntoView({ block: "center" });
}

function closeNumberPicker(overlay) {
  overlay.remove();
  document.removeEventListener("keydown", numberPickerEscapeHandler);
}

function numberPickerEscapeHandler(event) {
  if (event.key !== "Escape") return;
  const overlay = document.querySelector(".number-picker-overlay");
  if (overlay) closeNumberPicker(overlay);
}

function numberPickerOptions(input) {
  const min = numberInputMin(input);
  const max = numberInputMax(input);
  const step = numberValue(input.step) || 1;
  if (min === null || max === null || max < min || step <= 0) return [];
  const count = Math.floor((max - min) / step) + 1;
  if (count > 240) return [];
  return Array.from({ length: count }, (_, index) => min + index * step);
}

function numberPickerLabel(input) {
  const label = input.closest("label");
  if (!label) return "Value";
  return [...label.childNodes]
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .map((node) => node.textContent.trim())
    .filter(Boolean)
    .join(" ") || "Value";
}

function normalizeStateLists() {
  ["transformations", "bonuses", "minuses", "powers", "powerApplications", "armors", "armorApplications", "shields", "equipment", "bodyFeatures", "experience"].forEach((type) => {
    state[type] = (state[type] || []).map((item) => normalizeListValues(type, { ...item }));
  });
  ensureDefaultTransformation();
  restoreCreationSnapshotForAdvancements();
  state.advancements = (state.advancements || []).map((item) => normalizeListValues("advancements", { ...item }));
  applyMultiModeBonusCosts();
  applyMultiModePowerCosts();
  applyMultiModeArmorCosts();
  state.weapons = normalizeWeaponsWithCurrentSources(state.weapons || []);
  reconcileStructuralComponents();
  refreshPowerApplicationTargetNames();
  refreshArmorApplicationTargetNames();
  applyAdditionalTransformationPercents();
  applyExperienceProgramming();
  applyAdvancementEffects();
}

function ensureDefaultTransformation() {
  if ((state.transformations || []).length) return;
  state.transformations = [{ name: "Standard", cost: 25, percent: "", mode: "A" }].map((item) => normalizeListValues("transformations", item));
}

function renderRows(forceLists = false) {
  const powerLevelOptions = [...Object.keys(RULES.powersByLevel).map((level) => [`Disc ${level}`, undefined, level]), ["Master", undefined, "Master"]];
  renderList("transformations", [
    inputSpec("name", "Transformation", "select", RULES.transformations),
    inputSpec("mode", "Mode", "select", transformationRuleModeOptionsForItem),
    inputSpec("description", "Description 1", "text"),
    inputSpec("description2", "Description 2", "text"),
    inputSpec("description3", "Description 3", "text"),
    inputSpec("percent", "Percent", "number"),
    inputSpec("cost", "Cost", "number")
  ], true, forceLists);
  renderList("bonuses", [
    inputSpec("name", "Bonus", "text"),
    inputSpec("tier", "Tier", "select", [["Lower"], ["Standard"], ["Superior"]]),
    inputSpec("value", "Plus", "number"),
    inputSpec("mode", "Mode", "text"),
    inputSpec("cost", "Cost", "number")
  ], false, forceLists);
  renderList("minuses", [
    inputSpec("name", "Minus", "text"),
    inputSpec("tier", "Tier", "select", [["Lower"], ["Standard"], ["Superior"]]),
    inputSpec("value", "Minus", "number"),
    inputSpec("cost", "Credit", "number")
  ], false, forceLists);
  renderList("powers", [
    inputSpec("purchaseClass", "Class", "select", classOptions()),
    inputSpec("level", "Disc Level", "select", powerLevelOptions),
    inputSpec("name", "Power", "select", powerOptionsForItem),
    inputSpec("dice", "Rolls", "text"),
    inputSpec("mode", "Mode", "select", powerModeOptionsForItem),
    inputSpec("percent", "Percent", "number"),
    inputSpec("cost", "Cost", "number")
  ], true, forceLists);
  renderList("powerApplications", [
    inputSpec("purchaseClass", "Class", "select", classOptions()),
    inputSpec("level", "Disc Level", "select", powerLevelOptions),
    inputSpec("power", "Power", "select", powerApplicationOptionsForItem),
    inputSpec("dice", "Rolls", "text"),
    inputSpec("targetType", "Part Type", "select", partTypeOptions),
    inputSpec("target", "Part", "select", partOptionsForItem),
    inputSpec("possessed", "Cost Basis", "select", [["Part only (25%)", undefined, "No"], ["Power also owned (10%)", undefined, "Yes"]]),
    inputSpec("baseCost", "Power Cost", "number"),
    inputSpec("cost", "Part Cost", "number")
  ], false, forceLists);
  renderList("armors", [
    inputSpec("purchaseClass", "Class", "select", classOptions()),
    inputSpec("name", "Armor", "select", armorOptionsForItem),
    inputSpec("discPower", "Offensive Disc.", "select", offensiveDiscOptionsForItem),
    inputSpec("mode", "Mode", "select", armorModeOptionsForItem),
    inputSpec("rating", "Rating/Pts", "number"),
    inputSpec("cost", "Cost", "number")
  ], false, forceLists);
  renderList("armorApplications", [
    inputSpec("purchaseClass", "Class", "select", classOptions()),
    inputSpec("armor", "Armor", "select", armorOptionsForItem),
    inputSpec("discPower", "Offensive Disc.", "select", armorApplicationDiscOptionsForItem),
    inputSpec("targetType", "Part Type", "select", partTypeOptions),
    inputSpec("target", "Part", "select", partOptionsForItem),
    inputSpec("possessed", "Cost Basis", "select", [["Part only (25%)", undefined, "No"], ["Armor also owned (10%)", undefined, "Yes"]]),
    inputSpec("baseCost", "Armor Cost", "number"),
    inputSpec("cost", "Part Cost", "number")
  ], false, forceLists);
  renderList("shields", [
    inputSpec("purchaseClass", "Class", "select", classOptions()),
    inputSpec("name", "Shield", "select", shieldOptionsForItem),
    inputSpec("kind", "Kind", "text"),
    inputSpec("dc", "DC", "number"),
    inputSpec("ac", "AC", "number"),
    inputSpec("sr", "SR", "number"),
    inputSpec("payCost", "Pay", "text"),
    inputSpec("cost", "Cost", "number")
  ], false, forceLists);
  renderList("weapons", [
    inputSpec("purchaseClass", "Class", "select", classOptions()),
    inputSpec("category", "Type", "select", weaponCategoryOptions()),
    inputSpec("name", "Weapon", "select", weaponOptionsForItem),
    inputSpec("targetmasterName", "Name", "text"),
    inputSpec("twinA", "Twin A", "select", twinTargetmasterOptionsForItem),
    inputSpec("twinB", "Twin B", "select", twinTargetmasterOptionsForItem),
    inputSpec("mode", "Mode", "text"),
    inputSpec("damage", "Damage", "number"),
    inputSpec("quantity", "Qty", "number"),
    inputSpec("modifiers", "Modifiers", "checkboxes", weaponModOptionsForItem),
    inputSpec("discPower", "Offensive Disc.", "select", weaponDiscOptionsForItem),
    inputSpec("payCost", "Pay", "text"),
    inputSpec("cost", "Cost", "number")
  ], true, forceLists);
  renderList("equipment", [
    inputSpec("name", "Item", "select", equipmentOptionsForItem),
    inputSpec("mode", "Mode", "text"),
    inputSpec("quantity", "Qty", "number"),
    inputSpec("extension", "Add-on", "select", equipmentExtensionOptionsForItem),
    inputSpec("requirement", "Requirement", "text"),
    inputSpec("payCost", "Pay/Parts", "text"),
    inputSpec("cost", "Cost", "number")
  ], true, forceLists);
  renderList("bodyFeatures", [
    inputSpec("name", "Feature", "select", bodyFeatureOptionsForItem),
    inputSpec("quantity", "Qty", "number"),
    inputSpec("restriction", "Restriction", "text"),
    inputSpec("result", "Result", "text"),
    inputSpec("cost", "Cost", "number")
  ], true, forceLists);
  renderList("experience", [
    inputSpec("name", "Program", "select", experienceOptionsForItem),
    inputSpec("target", "Target", "select", experienceTargetOptionsForItem),
    inputSpec("amount", "Amount", "number"),
    inputSpec("restriction", "Restriction", "text"),
    inputSpec("result", "Result", "text"),
    inputSpec("cost", "Cost", "number")
  ], true, forceLists);
  renderList("advancements", [
    inputSpec("name", "Advancement", "select", advancementOptionsForItem),
    inputSpec("target", "Target", "select", advancementTargetOptionsForItem),
    inputSpec("amount", "Amount", "number"),
    inputSpec("restriction", "Rule", "text"),
    inputSpec("additionalRerolls", "Additional Rerolls (75 LF each)", "select", [["None", undefined, "0"], ["1 (+75 LF)", undefined, "1"], ["2 (+150 LF)", undefined, "2"], ["3 (+225 LF)", undefined, "3"]]),
    inputSpec("lfCost", "LF Cost", "number")
  ], false, forceLists);
  renderStructuralComponents();
}

function inputSpec(fieldName, label, type, options = []) {
  return { fieldName, label, type, options };
}

function numberFieldLimits(type, fieldName, item = {}) {
  if (type === "advancements" && fieldName === "lfCost") {
    return { min: 0, readonly: findAdvancement(item.name).costType !== "manual" || isBonusIncreaseAdvancement(item.name) };
  }
  if (["cost", "baseCost"].includes(fieldName)) return { readonly: true };
  if (type === "weapons" && item.name === "Twin Nebulan" && fieldName === "damage") return { min: 0, max: 0, readonly: true };
  if (fieldName === "percent") return { min: 0, max: 100, noSpinner: true };
  if (type === "bonuses" && fieldName === "value") return item.creationValue || item.advancementPurchased ? { min: 1, max: 99 } : { min: 1, max: 5 };
  if (type === "minuses" && fieldName === "value") return { min: 1, max: 5 };
  if (type === "shields" && fieldName === "dc") return { min: 0, max: shieldDcMaxForClass(item.purchaseClass || state.sizeClass) };
  if (type === "shields" && fieldName === "ac") return { min: 0, max: 10 };
  if (type === "shields" && fieldName === "sr") return { min: 0, max: 8 };
  if (type === "weapons" && fieldName === "damage") {
    const weapon = findWeapon(item.category, item.name);
    return {
      min: weaponBaseDamageForClass(weapon.baseDamage, item.purchaseClass || state.sizeClass),
      max: weaponMaxDamageForClass(weapon.maxDamage, item.purchaseClass || state.sizeClass)
    };
  }
  if (fieldName === "quantity") return quantityLimits(type, item);
  if (type === "experience" && fieldName === "amount") {
    const experience = findExperience(item.name);
    const max = experience.name === "Known Language" ? effectiveIntelligence() : experience.max || 99;
    return { min: 1, max };
  }
  if (type === "advancements" && fieldName === "amount") {
    const advancement = findAdvancement(item.name);
    return { min: 1, max: advancement.costType === "flat" ? 1 : advancement.max || 99 };
  }
  if (type === "armors" && fieldName === "rating") return { min: 1, max: 99 };
  return { min: 0 };
}

function quantityLimits(type, item = {}) {
  if (type === "weapons") return { min: 1, max: 99 };
  if (type === "equipment") {
    const equipment = findEquipment(item.name);
    return equipment.costType === "quantity" ? { min: 1, max: equipment.max || 99 } : { min: 1, max: 1 };
  }
  if (type === "bodyFeatures") {
    const feature = findBodyFeature(item.name);
    return feature.costType === "quantity" ? { min: 1, max: feature.max || 99 } : { min: 1, max: 1 };
  }
  return { min: 1, max: 99 };
}

function powerOptionsForItem(item) {
  if (item.level === "Master") {
    return RULES.masterPowers.map((name) => [name, 1500, name, "1D4 / 1D10"]);
  }
  const level = item.level || "I";
  return (RULES.powersByLevel[level] || RULES.powersByLevel.I).map(([roll, name, dice]) => [
    `${roll}. ${name}`,
    powerCost(level, name),
    name,
    dice
  ]);
}

function powerApplicationOptionsForItem(item = {}) {
  return powerOptionsForItem(item);
}

function powerCost(level, name) {
  return RULES.powerCostOverrides[name] ?? RULES.powerCosts[level] ?? 0;
}

function findPower(level, name) {
  if (level === "Master") {
    return RULES.masterPowers.includes(name) ? { name, cost: 1500, dice: "1D4 / 1D10" } : null;
  }
  const match = (RULES.powersByLevel[level] || []).find((entry) => entry[1] === name);
  return match ? { roll: match[0], name: match[1], dice: match[2], cost: powerCost(level, match[1]) } : null;
}

function firstPower(level) {
  if (level === "Master") {
    return { name: RULES.masterPowers[0], cost: 1500, dice: "1D4 / 1D10" };
  }
  const [roll, name, dice] = (RULES.powersByLevel[level] || RULES.powersByLevel.I)[0];
  return { roll, name, dice, cost: powerCost(level || "I", name) };
}

function inferPowerLevel(name) {
  for (const [level, powers] of Object.entries(RULES.powersByLevel)) {
    if (powers.some((entry) => entry[1] === name)) return level;
  }
  if (RULES.masterPowers.includes(name)) return "Master";
  return "I";
}

function armorOptionsForItem() {
  return RULES.armor.map(([name, cost, costType]) => [
    costType === "cumulative" ? `${name} (${cost} first pt.)` : costType === "credit" ? `${name} (-${cost} credit)` : name,
    cost,
    name,
    costType || ""
  ]);
}

function findArmor(name) {
  const legacyNames = {
    "Discombobulator I Armor": "Standard Discombobulator I",
    "Discombobulator II Armor": "Standard Discombobulator II",
    "Discombobulator III Armor": "Standard Discombobulator III",
    "Discombobulator IV Armor": "Standard Discombobulator IV",
    "Weapon Resistance": "Weapon Point Resistance"
  };
  const normalizedName = legacyNames[name] || name;
  const match = RULES.armor.find((entry) => entry[0] === normalizedName) || RULES.armor[0];
  return { name: match[0], cost: match[1], costType: match[2] || "fixed" };
}

function armorDiscLevel(name) {
  const match = String(name || "").match(/Discombobulator\s+(I{1,3}|IV)\b/);
  return match ? match[1] : "";
}

function offensiveDiscOptionsForItem(item) {
  return offensiveDiscOptions(armorDiscLevel(item.name));
}

function armorApplicationDiscOptionsForItem(item) {
  return offensiveDiscOptions(armorDiscLevel(item.armor));
}

function offensiveDiscOptions(level) {
  const powers = RULES.offensiveDiscs[level];
  if (!powers) return [["N/A", undefined, ""]];
  return powers.map((name) => [name, undefined, name]);
}

function findTransformation(name) {
  const canonicalName = canonicalTransformationName(name);
  const match = RULES.transformations.find((entry) => entry[0] === canonicalName) || RULES.transformations[0];
  return { name: match[0], cost: match[1] };
}

function canonicalTransformationName(name) {
  const text = String(name || "").trim();
  const upper = text.toUpperCase();
  const aliases = {
    "PRETENDER SHELL 1": "Pretender Shell I",
    "PRETENDER SHELL I": "Pretender Shell I",
    "PRETENDER SHELL 2": "Pretender Shell II",
    "PRETENDER SHELL II": "Pretender Shell II",
    "SPLIT 1": "Split I",
    "SPLIT I": "Split I",
    "SPLIT 2": "Split II",
    "SPLIT II": "Split II",
    "SPLIT 3": "Split III",
    "SPLIT III": "Split III"
  };
  return aliases[upper] || text;
}

function normalizeTransformation(values) {
  const transformation = findTransformation(values.name);
  values.name = transformation.name;
  normalizeTransformationMode(values);
  values.basePercent = numberValue(values.basePercent || values.percent);
  values.cost = transformation.cost;
}

function normalizeTransformationMode(values) {
  const mode = String(values.mode || "").trim();
  const description = String(values.description || "").trim();
  const allowedModes = transformationRuleModesForName(values.name);
  if (!mode || mode.toUpperCase() === "A" || mode.toUpperCase() === "ALT" || mode.toUpperCase() === "ALTERNATE") {
    values.mode = allowedModes[0] || "Alternate Mode";
    values.description = description;
    values.description2 = String(values.description2 || "").trim();
    values.description3 = String(values.description3 || "").trim();
    return;
  }
  if (mode.toUpperCase() === "R") {
    values.mode = allowedModes[0] || "Alternate Mode";
    values.description = description;
    values.description2 = String(values.description2 || "").trim();
    values.description3 = String(values.description3 || "").trim();
    return;
  }
  const canonical = allowedModes.find((value) => value.toUpperCase() === mode.toUpperCase());
  if (canonical) {
    values.mode = canonical;
    values.description = description;
    values.description2 = String(values.description2 || "").trim();
    values.description3 = String(values.description3 || "").trim();
    return;
  }
  values.mode = allowedModes[0] || "Alternate Mode";
  values.description = description || (genericAlternateModeLabel(mode) ? "" : mode);
  values.description2 = String(values.description2 || "").trim();
  values.description3 = String(values.description3 || "").trim();
}

function genericAlternateModeLabel(mode) {
  return /^alternate mode(?:\s+\d+)?$/i.test(String(mode || "").trim());
}

function applyAdditionalTransformationPercents() {
  const base = state.transformations?.[0];
  const basePercent = numberValue(base?.basePercent || base?.percent);
  if (!basePercent) return;
  (state.transformations || []).forEach((transformation, index) => {
    if (index === 0) return;
    const percent = Math.max(0, basePercent - 5);
    transformation.basePercent = percent;
    transformation.percent = percent;
    transformation.rolled = false;
    transformation.rollResult = "";
  });
}

function collectStructuralComponents() {
  return [...document.querySelectorAll("[data-struct-key]")].map((row) => ({
    key: row.dataset.structKey,
    label: row.querySelector('[data-struct-field="label"]')?.value || "",
    major: numberValue(row.querySelector('[data-struct-field="major"]')?.value),
    moderate: numberValue(row.querySelector('[data-struct-field="moderate"]')?.value),
    minor: numberValue(row.querySelector('[data-struct-field="minor"]')?.value),
    rolled: row.dataset.rolled === "true",
    rollResult: row.dataset.rollResult || "",
    rollTotal: numberValue(row.dataset.rollTotal)
  }));
}

function reconcileStructuralComponents() {
  const previous = new Map((state.structuralComponents || []).map((component) => [component.key, component]));
  state.structuralComponents = structuralComponentDefinitions().map((definition) => normalizeStructuralComponent(definition, previous.get(definition.key)));
}

function structuralComponentDefinitions() {
  const definitions = [];
  const shellCounts = { "Pretender Shell I": 0, "Pretender Shell II": 0 };
  (state.transformations || []).forEach((transformation, index) => {
    transformation.name = canonicalTransformationName(transformation.name);
    const key = `transformation:${index}:${transformation.name}`;
    const statProfile = transformationStatProfile(transformation.name);
    if (statProfile) {
      definitions.push({
        key,
        kind: "augmentation",
        label: `${transformation.name} Stats`,
        dice: statProfile.dice,
        rollMode: "perStat",
        autoApply: true,
        transformedClass: Math.min(8, (numberValue(state.sizeClass) || 3) + statProfile.classDelta),
        strengthClass: Math.min(8, (numberValue(state.sizeClass) || 3) + (statProfile.strengthDelta || 0)),
        base: coreStructureValues(),
        costed: false
      });
    }
    if (transformation.name === "Cassette") {
      definitions.push({
        key,
        kind: "component",
        label: transformation.mode ? `Cassette: ${transformation.mode}` : `Cassette ${index + 1}`,
        dice: "2D20",
        rollMode: "pool",
        base: [0, 0, 0],
        costed: false
      });
    }
    if (transformation.name === "Pretender Shell I" || transformation.name === "Pretender Shell II") {
      shellCounts[transformation.name] += 1;
      definitions.push({
        key,
        kind: "component",
        label: pretenderShellPartLabel(transformation, shellCounts[transformation.name]),
        dice: "",
        base: coreStructureValues(),
        costed: false,
        fixed: true
      });
    }
  });
  (state.bodyFeatures || []).forEach((feature, index) => {
    const key = `bodyFeature:${index}:${feature.name}`;
    if (feature.name === "Cassette Component") {
      definitions.push({
        key,
        kind: "component",
        label: feature.resultName || `Cassette Component ${index + 1}`,
        dice: "2D20",
        rollMode: "pool",
        base: [0, 0, 0],
        costed: false
      });
    }
    if (feature.name === "Headmaster" || feature.name === "Powermaster") {
      definitions.push({
        key,
        kind: "component",
        label: feature.resultName || `${feature.name} ${index + 1}`,
        dice: "",
        base: [5, 8, 10],
        costed: true
      });
    }
    if (feature.name === "Self Operating Unit") {
      definitions.push({
        key,
        kind: "component",
        label: feature.resultName || `Self Operating Unit ${index + 1}`,
        dice: "",
        base: selfOperatingUnitStats(),
        costed: true
      });
    }
  });
  (state.weapons || []).forEach((weapon, index) => {
    if (weapon.name !== "Targetmaster") return;
    definitions.push({
      key: `weapon:${index}:Targetmaster`,
      kind: "component",
      label: targetmasterDisplayName({ ...weapon, index }),
      dice: "",
      base: [6, 8, 8],
      costed: true
    });
  });
  return definitions;
}

function pretenderShellPartLabel(transformation, count) {
  const description = String(transformation.description || "").trim();
  return description ? `${transformation.name}: ${description}` : `${transformation.name} ${count}`;
}

function transformationStatProfile(name) {
  if (name === "Complete Class Increase") return { dice: "1D30", classDelta: 1, strengthDelta: 1 };
  if (name === "Power Change") return { dice: "1D30", classDelta: 1 };
  if (name === "Size Increase II") return { dice: "2D30", classDelta: 2 };
  return null;
}

function coreStructureValues() {
  return [numberValue(state.major), numberValue(state.moderate), numberValue(state.minor)];
}

function selfOperatingUnitStats() {
  const componentClass = Math.max(1, (numberValue(state.sizeClass) || 3) - 2);
  return RULES.structuralClasses[componentClass]?.standard || RULES.structuralClasses[1].standard;
}

function normalizeStructuralComponent(definition, previous = {}) {
  const base = definition.base || [0, 0, 0];
  const rolled = Boolean(previous.rolled);
  const rollTotal = numberValue(previous.rollTotal);
  const label = definition.fixed ? definition.label : previous.label || definition.label;
  const values = definition.autoApply && rollTotal
    ? autoAppliedStructuralValues(base, rollTotal, definition.transformedClass)
    : ["major", "moderate", "minor"].map((key, index) => {
      const fallback = definition.kind === "augmentation" ? base[index] : base[index];
      return Math.max(base[index], numberValue(previous[key]) || fallback);
    });
  const maxExtra = definition.dice && rollTotal ? rollTotal : null;
  if (maxExtra !== null && !definition.autoApply) {
    const capped = definition.rollMode === "perStat"
      ? capStructuralExtrasPerStat(values, base, maxExtra)
      : capStructuralExtrasPool(values, base, maxExtra);
    values[0] = capped[0];
    values[1] = capped[1];
    values[2] = capped[2];
  }
  const extra = values.map((value, index) => Math.max(0, value - base[index]));
  return {
    ...definition,
    label,
    major: values[0],
    moderate: values[1],
    minor: values[2],
    rolled,
    rollResult: previous.rollResult || "",
    rollTotal,
    cost: definition.costed ? structuralStatCost(extra[0], extra[1], extra[2]) : 0
  };
}

function capStructuralExtrasPool(values, base, maxExtra) {
  let remaining = Math.max(0, maxExtra);
  return values.map((value, index) => {
    const extra = Math.min(Math.max(0, value - base[index]), remaining);
    remaining -= extra;
    return base[index] + extra;
  });
}

function capStructuralExtrasPerStat(values, base, maxExtra) {
  return values.map((value, index) => base[index] + Math.min(Math.max(0, value - base[index]), Math.max(0, maxExtra)));
}

function autoAppliedStructuralValues(base, rollTotal, transformedClass) {
  const max = RULES.structuralClasses[transformedClass]?.max;
  return base.map((value, index) => {
    const increased = value + numberValue(rollTotal);
    return max ? Math.min(increased, max[index]) : increased;
  });
}

function structuralStatCost(major, moderate, minor) {
  return numberValue(major) * 3 + numberValue(moderate) + numberValue(minor);
}

function normalizeArmor(values) {
  const armor = findArmor(values.name);
  const rating = armor.costType === "cumulative" ? Math.max(1, numberValue(values.rating) || 1) : values.rating;
  values.purchaseClass = purchaseClassValue(values.purchaseClass);
  values.name = armor.name;
  values.mode = normalizePowerMode(values.mode);
  const level = armorDiscLevel(armor.name);
  values.discPower = RULES.offensiveDiscs[level]?.includes(values.discPower) ? values.discPower : "";
  values.rating = armor.costType === "cumulative" ? rating : "";
  values.baseCost = armorBaseCost({ ...values, name: armor.name, rating });
  values.cost = armor.costType === "credit" ? values.baseCost : powerModeAdjustedCost(values.baseCost, values.mode, false);
}

function armorBaseCost(item) {
  const armor = findArmor(item.name);
  const rating = armor.costType === "cumulative" ? Math.max(1, numberValue(item.rating) || 1) : item.rating;
  return armor.costType === "credit"
    ? -armor.cost
    : scaleCostForClass(armor.costType === "cumulative" ? cumulativeCost(armor.cost, rating) : armor.cost, item.purchaseClass);
}

function cumulativeCost(firstPointCost, points) {
  return Array.from({ length: Math.max(0, numberValue(points)) }).reduce((sum, _, index) => sum + firstPointCost * 2 ** index, 0);
}

function updateArmorRowCost(row) {
  const values = readRowValues(row, "armors");
  applyNumberLimitsToRow(row, "armors", values);
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
  markPurchaseClassLimit(row, values.purchaseClass);
}

function partTypeOptions() {
  return [["Shield", undefined, "shields"], ["Weapon", undefined, "weapons"], ["Equipment", undefined, "equipment"], ["Part", undefined, "structuralComponents"]];
}

function partOptionsForItem(item) {
  const type = item.targetType || "shields";
  const entries = state[type] || [];
  const options = entries.map((entry, index) => [
    partOptionLabel(entry, index, type),
    undefined,
    partValue(type, index)
  ]);
  return options.length ? options : [["No parts yet", undefined, ""]];
}

function partOptionLabel(entry, index, type = "") {
  const label = entry.label || entry.name || entry.category || "Part";
  if (type === "structuralComponents" && String(label).includes(":")) return label;
  return `${label} ${index + 1}`;
}

function partValue(type, index) {
  return `${type}:${index}`;
}

function partLabel(value) {
  const [type, indexText] = String(value || "").split(":");
  const index = numberValue(indexText);
  const entry = state[type]?.[index];
  if (!entry) return "";
  return partOptionLabel(entry, index, type);
}

function normalizePowerApplication(values) {
  values.level = values.level || inferPowerLevel(values.power);
  const power = findPower(values.level, values.power) || firstPower(values.level);
  values.purchaseClass = purchaseClassValue(values.purchaseClass);
  values.level = values.level || inferPowerLevel(power.name);
  values.power = power.name;
  values.dice = power.dice;
  values.targetType = values.targetType || "shields";
  values.target = values.target || "";
  values.targetName = partLabel(values.target);
  values.possessed = powerOwnedForPart(values.power, values.level, values.purchaseClass) ? "Yes" : "No";
  values.baseCost = scaleCostForClass(power.cost, values.purchaseClass);
  values.cost = Math.ceil(values.baseCost * (values.possessed === "Yes" ? 0.1 : 0.25));
}

function refreshPowerApplicationTargetNames() {
  (state.powerApplications || []).forEach((item) => {
    item.targetName = partLabel(item.target);
  });
}

function powerOwnedForPart(powerName, level, purchaseClass) {
  const powerLevel = level || inferPowerLevel(powerName);
  const powerClass = purchaseClassValue(purchaseClass);
  return (state.powers || []).some((item) =>
    item.name === powerName
    && (item.level || inferPowerLevel(item.name)) === powerLevel
    && purchaseClassValue(item.purchaseClass) === powerClass
  );
}

function updatePowerApplicationRowCost(row) {
  const values = readRowValues(row, "powerApplications");
  applyNumberLimitsToRow(row, "powerApplications", values);
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
  markPurchaseClassLimit(row, values.purchaseClass);
}

function normalizeArmorApplication(values) {
  const armor = findArmor(values.armor);
  values.purchaseClass = purchaseClassValue(values.purchaseClass);
  values.armor = armor.name;
  const level = armorDiscLevel(armor.name);
  values.discPower = RULES.offensiveDiscs[level]?.includes(values.discPower) ? values.discPower : "";
  values.targetType = values.targetType || "shields";
  values.target = values.target || "";
  values.targetName = partLabel(values.target);
  values.possessed = armorOwnedForPart(values.armor, values.purchaseClass) ? "Yes" : "No";
  values.baseCost = armor.costType === "credit" ? -armor.cost : scaleCostForClass(armor.cost, values.purchaseClass);
  values.cost = armor.costType === "credit" ? -armor.cost : Math.ceil(values.baseCost * (values.possessed === "Yes" ? 0.1 : 0.25));
}

function refreshArmorApplicationTargetNames() {
  (state.armorApplications || []).forEach((item) => {
    item.targetName = partLabel(item.target);
  });
}

function armorOwnedForPart(armorName, purchaseClass) {
  const armor = findArmor(armorName);
  const armorClass = purchaseClassValue(purchaseClass);
  return (state.armors || []).some((item) => item.name === armor.name && purchaseClassValue(item.purchaseClass) === armorClass);
}

function updateArmorApplicationRowCost(row) {
  const values = readRowValues(row, "armorApplications");
  applyNumberLimitsToRow(row, "armorApplications", values);
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
  markPurchaseClassLimit(row, values.purchaseClass);
}

function updatePowerRowCost(row) {
  const values = readRowValues(row, "powers");
  applyNumberLimitsToRow(row, "powers", values);
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
  const index = numberValue(row.dataset.index);
  if (state.powers?.[index]) {
    state.powers[index] = values;
    applyMultiModePowerCosts();
    const costInput = row.querySelector('[data-field="cost"]');
    if (costInput) costInput.value = state.powers[index].cost;
  }
  markPurchaseClassLimit(row, values.purchaseClass);
}

function applyNumberLimitsToRow(row, type, item) {
  row.querySelectorAll('input[type="number"][data-field]').forEach((input) => {
    const limits = numberFieldLimits(type, input.dataset.field, item);
    if (limits.min !== undefined) input.min = String(limits.min);
    if (limits.max !== undefined) {
      input.max = String(limits.max);
    } else {
      input.removeAttribute("max");
    }
    if (limits.readonly) input.readOnly = true;
    if (limits.noSpinner) input.dataset.spinner = "false";
    updateNumberSpinner(input);
  });
}

function refreshPartPicker(row, targetType) {
  const partSelect = row.querySelector('[data-field="target"]');
  if (!partSelect) return;
  replaceSelectOptions(partSelect, partOptionsForItem({ targetType }));
}

function refreshArmorDiscPicker(row, armorName) {
  const select = row.querySelector('[data-field="discPower"]');
  if (!select) return;
  replaceSelectOptions(select, offensiveDiscOptions(armorDiscLevel(armorName)));
}

function refreshArmorApplicationDiscPicker(row, armorName) {
  const select = row.querySelector('[data-field="discPower"]');
  if (!select) return;
  replaceSelectOptions(select, offensiveDiscOptions(armorDiscLevel(armorName)));
}

function shieldOptionsForItem() {
  return RULES.shields.map(([name, kind, baseCost]) => [
    baseCost ? `${name} (${baseCost})` : name,
    baseCost,
    name,
    kind
  ]);
}

function findShield(name) {
  const match = RULES.shields.find((entry) => entry[0] === name) || RULES.shields[0];
  return {
    name: match[0],
    kind: match[1],
    baseCost: match[2],
    dcCost: match[3],
    acFirstCost: match[4],
    srCost: match[5],
    payRule: match[6]
  };
}

function normalizeShield(values) {
  const shield = findShield(values.name);
  const dc = Math.max(0, numberValue(values.dc));
  const ac = shield.kind === "Physical" ? Math.max(0, Math.min(10, numberValue(values.ac))) : 0;
  const sr = Math.max(0, Math.min(8, numberValue(values.sr)));
  values.purchaseClass = purchaseClassValue(values.purchaseClass);
  const dcMax = shieldDcMaxForClass(values.purchaseClass);
  values.name = shield.name;
  values.kind = shield.kind;
  values.dc = Math.min(dcMax, dc);
  values.ac = ac;
  values.sr = sr;
  values.payCost = shield.kind === "Energy" ? shield.payRule : "";
  values.cost = scaleCostForClass(shield.kind === "Energy"
    ? shield.baseCost
    : values.dc * shield.dcCost + cumulativeCost(shield.acFirstCost, ac) + sr * shield.srCost,
    values.purchaseClass);
}

function shieldDcMaxForClass(purchaseClass) {
  return Math.ceil(50 * classMultiplierFor(purchaseClassValue(purchaseClass)));
}

function updateShieldRowCost(row) {
  const values = readRowValues(row, "shields");
  applyNumberLimitsToRow(row, "shields", values);
  markPurchaseClassLimit(row, values.purchaseClass);
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
}

function equipmentOptionsForItem() {
  return RULES.equipment.map(([name, requirement, cost, roll]) => [
    roll ? `${name} (${cost}, ${roll})` : name,
    cost,
    name,
    roll || ""
  ]);
}

function findEquipment(name) {
  const match = RULES.equipment.find((entry) => entry[0] === name) || RULES.equipment[0];
  return {
    name: match[0],
    requirement: match[1],
    cost: match[2],
    roll: match[3] || "",
    costType: match[4] || "single",
    max: match[5] || 1
  };
}

function equipmentExtensionOptionsForItem(item) {
  const equipment = findEquipment(item.name);
  if (equipmentExtensionBlocked(equipment.name)) {
    return [["None", 0, "None"]];
  }
  const label = equipmentInternalLabel(equipment.name);
  return [["None", 0, "None"], [label, 30, label]];
}

function equipmentExtensionBlocked(name) {
  return ["Cassette Storage", "Repair Parts (Standard)", "Repair Parts (Technical)"].includes(name);
}

function equipmentInternalLabel(name) {
  return ["Energon Tank (20 pts.)", "Energon Tank (30 pts.)", "Energon Tank (50 pts.)", "Communicator"].includes(name)
    ? "Internal"
    : "Extension";
}

function normalizeEquipment(values) {
  const item = findEquipment(values.name);
  const quantity = item.costType === "quantity" ? Math.max(1, numberValue(values.quantity) || 1) : 1;
  const extensionLabel = equipmentInternalLabel(item.name);
  const extension = equipmentExtensionBlocked(item.name) ? "None" : values.extension === extensionLabel ? extensionLabel : "None";
  values.name = item.name;
  values.quantity = quantity;
  values.extension = extension;
  values.requirement = item.requirement;
  values.rollDice = item.roll;
  values.cost = scaleCost(item.cost * quantity + (extension === "None" ? 0 : 30));
}

function updateEquipmentRowCost(row) {
  const values = readRowValues(row, "equipment");
  applyNumberLimitsToRow(row, "equipment", values);
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
}

function bodyFeatureOptionsForItem() {
  return RULES.bodyFeatures.map(([name, restriction, cost, costType]) => [
    costType === "credit" ? `${name} (-${scaleCost(cost)} credit)` : `${name} (${scaleCost(cost)})`,
    cost,
    name,
    restriction
  ]);
}

function findBodyFeature(name) {
  const match = RULES.bodyFeatures.find((entry) => entry[0] === name) || RULES.bodyFeatures[0];
  return {
    name: match[0],
    restriction: match[1],
    cost: match[2],
    costType: match[3],
    max: match[4],
    roll: match[5] || ""
  };
}

function normalizeBodyFeature(values) {
  const feature = findBodyFeature(values.name);
  const quantity = feature.costType === "quantity" ? Math.max(1, Math.min(feature.max || 99, numberValue(values.quantity) || 1)) : 1;
  values.name = feature.name;
  values.quantity = quantity;
  values.restriction = feature.restriction;
  values.rollDice = feature.roll;
  values.cost = feature.costType === "credit" ? -scaleCost(feature.cost) : scaleCost(feature.cost * quantity);
}

function updateBodyFeatureRowCost(row) {
  const values = readRowValues(row, "bodyFeatures");
  applyNumberLimitsToRow(row, "bodyFeatures", values);
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
}

function experienceOptionsForItem() {
  return RULES.experience.map(([name, restriction, cost]) => [
    `${name} (${cost})`,
    cost,
    name,
    restriction
  ]);
}

function findExperience(name) {
  const match = RULES.experience.find((entry) => entry[0] === name) || RULES.experience[0];
  return {
    name: match[0],
    restriction: match[1],
    cost: match[2],
    costType: match[3],
    max: match[4],
    roll: match[5] || ""
  };
}

function advancementOptionsForItem() {
  return RULES.advancements.map(([name, restriction, cost]) => [
    `${name} (${cost || "set LF"})`,
    undefined,
    name,
    restriction
  ]);
}

function findAdvancement(name) {
  const match = RULES.advancements.find((entry) => entry[0] === name) || RULES.advancements[0];
  return {
    name: match[0],
    restriction: match[1],
    cost: match[2],
    costType: match[3],
    max: match[4]
  };
}

function advancementTargetOptionsForItem(item) {
  if (item.name === "Access Bonus (Mode)") return bonusTargetOptions({ allowNew: false });
  if (isBonusIncreaseAdvancement(item.name)) return bonusTargetOptions();
  if (isMinusModificationAdvancement(item.name)) return minusTargetOptions();
  if (["Access Power (Mode)", "Access Master Power (Mode)", "Advance a Power", "Combat Roll (Power)", "Master Power Class Increase", "No Retaliation Negatives", "Power Class/Duration Increase", "Power Percentage Point", "Power Range Increase (1 Area)", "Unaidable Percentage Point"].includes(item.name)) {
    return powerTargetOptions();
  }
  if (item.name === "Combat Level (Across)") return [["Close + Ranged", undefined, "stat:combat:both"]];
  if (item.name === "Combat Level (Close or Range)") return combatLevelTargetOptions();
  if (item.name === "Familiarize an Item") return familiarItemTargetOptions();
  if (item.name === "Intelligence / Willpower / Morale Level Increase") return mentalStatTargetOptions();
  if (item.name === "Transformation Percent Pt.") return transformationTargetOptions();
  if (item.name === "Acquiring a Language") return experienceAdvancementTargetOptions("Known Language");
  if (item.name === "Ship Experience") return experienceAdvancementTargetOptions("Ship Experience");
  if (item.name === "Impression Increase") return experienceAdvancementTargetOptions("Impression Point");
  if (item.name === "Mechanic Ability Increase") return experienceAdvancementTargetOptions("% Increase Mechanic Ability");
  if (item.name === "Permanent Burn Point Increase") return experienceAdvancementTargetOptions("Permanent Burn Point");
  if (item.name === "Removing a Moral Weakness") return experienceAdvancementTargetOptions("No Moral Weakness");
  if (item.name === "Added Structural Stat" || item.name === "Added Structural Stat (Major)") return structuralStatTargetOptions(item.name);
  return [["N/A", undefined, ""]];
}

function bonusTargetOptions({ allowNew = true } = {}) {
  const options = (state.bonuses || []).map((bonus, index) => [
    `${bonus.name || "Bonus"} +${numberValue(bonus.value) || 0} (${bonus.tier || "Standard"} : ${bonus.mode || "R"})`,
    undefined,
    `bonuses:${index}`
  ]);
  const existing = options.length ? [["Select existing bonus", undefined, ""], ...options] : [];
  return allowNew ? [["*NEW Bonus*", undefined, "new:bonus"], ...existing] : existing.length ? existing : [["No bonuses yet", undefined, ""]];
}

function minusTargetOptions() {
  const options = (state.minuses || []).map((minus, index) => [
    `${minus.name || "Minus"} -${Math.abs(numberValue(minus.value)) || 0} (${minus.tier || "Standard"})`,
    undefined,
    `minuses:${index}`
  ]);
  return options.length ? [["Select minus", undefined, ""], ...options] : [["No minuses yet", undefined, ""]];
}

function isBonusIncreaseAdvancement(name) {
  return ["Lower Bonus Increase", "Standard Bonus Increase", "Superior Bonus Increase"].includes(name);
}

function isMinusModificationAdvancement(name) {
  return ["Lower Minus Modification", "Standard Minus Modification", "Superior Minus Modification"].includes(name);
}

function isRepeatableTargetAdvancement(name) {
  return isBonusIncreaseAdvancement(name) || isMinusModificationAdvancement(name);
}

function experienceTargetOptionsForItem(item) {
  if (item.name === "% Increase Power" || item.name === "% Increase Unaidable Power") {
    return powerTargetOptions();
  }
  if (item.name === "% Increase Transformation") {
    return transformationTargetOptions();
  }
  return [["N/A", undefined, ""]];
}

function powerTargetOptions() {
  const options = (state.powers || []).map((power, index) => [
    `${power.name || "Power"} ${index + 1}`,
    undefined,
    `powers:${index}`
  ]);
  return options.length ? options : [["No powers yet", undefined, ""]];
}

function transformationTargetOptions() {
  const options = (state.transformations || []).map((transformation, index) => [
    `${transformation.name || "Transformation"} ${index + 1}`,
    undefined,
    `transformations:${index}`
  ]);
  return options.length ? options : [["No transformations yet", undefined, ""]];
}

function experienceAdvancementTargetOptions(name) {
  const options = (state.experience || [])
    .map((entry, index) => ({ entry, index }))
    .filter(({ entry }) => entry.name === name)
    .map(({ entry, index }) => [
      `${entry.name} ${index + 1}${entry.targetName ? `: ${entry.targetName}` : ""}`,
      undefined,
      `experience:${index}`
    ]);
  return [[`*NEW ${name}*`, undefined, `new:experience:${name}`], ...options];
}

function structuralStatTargetOptions(name) {
  if (name === "Added Structural Stat") {
    return [
      ["Moderate", undefined, "stat:moderate"],
      ["Minor", undefined, "stat:minor"]
    ];
  }
  if (name === "Added Structural Stat (Major)") {
    return [["Major", undefined, "stat:major"]];
  }
  return [
    ["Major", undefined, "stat:major"],
    ["Moderate", undefined, "stat:moderate"],
    ["Minor", undefined, "stat:minor"]
  ];
}

function combatLevelTargetOptions() {
  return [
    ["Close Combat", undefined, "stat:combat:close"],
    ["Ranged Combat", undefined, "stat:combat:ranged"]
  ];
}

function mentalStatTargetOptions() {
  return [
    ["Intelligence", undefined, "stat:mental:intelligence"],
    ["Willpower", undefined, "stat:mental:willpower"],
    ["Morale", undefined, "stat:mental:morale"]
  ];
}

function familiarItemTargetOptions() {
  const groups = [
    ["weapons", "Weapon", state.weapons || []],
    ["equipment", "Equipment", state.equipment || []],
    ["armors", "Armor", state.armors || []],
    ["shields", "Shield", state.shields || []]
  ];
  const options = groups.flatMap(([key, label, items]) => items.map((entry, index) => [
    `${label}: ${entry.name || `${label} ${index + 1}`}`,
    undefined,
    `${key}:${index}`
  ]));
  return options.length ? [["Select item", undefined, ""], ...options] : [["No items yet", undefined, ""]];
}

function normalizeExperience(values) {
  const item = findExperience(values.name);
  const max = item.name === "Known Language" ? effectiveIntelligence() : item.max || 99;
  const amount = item.costType === "flat" || item.costType === "flatRoll" ? 1 : Math.max(1, Math.min(max, numberValue(values.amount) || 1));
  values.name = item.name;
  values.target = validExperienceTarget(item.name, values.target);
  values.targetName = experienceTargetName(values.target);
  values.amount = amount;
  values.restriction = item.restriction;
  values.rollDice = item.roll;
  values.result = item.costType === "lifeforce" ? `${amount * 2} LF` : values.result || "";
  values.cost = item.costType === "lifeforce" ? amount : item.cost * amount;
}

function normalizeAdvancement(values) {
  const item = findAdvancement(values.name);
  values.name = item.name;
  values.purchased = Boolean(values.purchased);
  values.restriction = item.restriction;
  values.target = validAdvancementTarget(item.name, values.target);
  values.effectId = values.effectId || crypto.randomUUID();
  const amount = normalizedAdvancementAmount(item, values);
  values.amount = amount;
  values.additionalRerolls = item.name === "New Power" ? Math.max(0, Math.min(3, Math.floor(numberValue(values.additionalRerolls)))) : 0;
  values.additionalRerollsUsed = Math.max(0, Math.min(values.additionalRerolls, Math.floor(numberValue(values.additionalRerollsUsed))));
  if (values.purchased && Number.isSafeInteger(values.campaignPaidLf) && values.campaignPaidLf >= 0) {
    values.lfCost = values.campaignPaidLf;
    return;
  }
  if (item.name === "Access Bonus (Mode)") {
    values.lfCost = Math.ceil(bonusTargetCreationCost(values.target) * 0.5);
  } else if (item.name === "Combat Level (Across)") {
    values.lfCost = tieredAdvancementCostFromLevel(500, [1000, 1600, 2400], amount, currentCombatLevelForAdvancement(values.target));
  } else if (item.name === "Combat Level (Close or Range)") {
    values.lfCost = tieredAdvancementCostFromLevel(300, [600, 1000, 1500], amount, currentCombatLevelForAdvancement(values.target));
  } else if (item.name === "Intelligence / Willpower / Morale Level Increase") {
    values.lfCost = tieredAdvancementCost(500, [800, 1200, 1500], amount);
  } else if (item.name === "Mechanic Ability Increase") {
    values.lfCost = mechanicAbilityIncreaseCost(amount);
  } else if (item.name === "Power Percentage Point") {
    values.lfCost = powerPercentagePointCost(values.target, amount, 25, 100);
  } else if (isBonusIncreaseAdvancement(item.name)) {
    values.lfCost = bonusIncreaseLifeforceCost(item.name, bonusIncreaseBaseValue(values), amount);
  } else if (item.costType === "flat") {
    values.lfCost = item.cost;
  } else if (item.costType === "perPoint") {
    values.lfCost = item.cost * amount + values.additionalRerolls * 75;
  } else {
    values.lfCost = Math.max(0, numberValue(values.lfCost) || item.cost || 0);
  }
}

function normalizedAdvancementAmount(item, values) {
  if (item.name === "Ship Experience" && values.purchased) return Math.max(1, Math.floor(numberValue(values.amount) || 1));
  if (item.costType === "flat") return 1;
  if (isBonusIncreaseAdvancement(item.name)) {
    return Math.max(1, Math.min(item.max || 99, numberValue(values.amount) || 1));
  }
  return Math.max(1, Math.min(item.max || 99, numberValue(values.amount) || 1));
}

function tieredAdvancementCost(baseCost, tierCosts, amount) {
  return tieredAdvancementCostFromLevel(baseCost, tierCosts, amount, 0);
}

function tieredAdvancementCostFromLevel(baseCost, tierCosts, amount, currentLevel = 0) {
  return Array.from({ length: Math.max(1, numberValue(amount) || 1) }, (_, index) => {
    const level = numberValue(currentLevel) + index + 1;
    if (level <= 5) return baseCost;
    if (level <= 10) return tierCosts[0];
    if (level <= 15) return tierCosts[1];
    return tierCosts[2];
  }).reduce((sum, cost) => sum + cost, 0);
}

function currentCombatLevelForAdvancement(target) {
  const parts = String(target || "").split(":");
  const close = numberValue(state.closeCombatLevel) + experienceAmount("Close Combat Level");
  const ranged = numberValue(state.rangedCombatLevel) + experienceAmount("Ranged Combat Level");
  if (parts[0] === "stat" && parts[1] === "combat" && parts[2] === "close") return close;
  if (parts[0] === "stat" && parts[1] === "combat" && parts[2] === "ranged") return ranged;
  return Math.max(close, ranged);
}

function mechanicAbilityIncreaseCost(amount) {
  const start = effectiveMechanicAbility() + 1;
  return Array.from({ length: Math.max(1, numberValue(amount) || 1) }, (_, index) => (start + index > 50 ? 500 : 200))
    .reduce((sum, cost) => sum + cost, 0);
}

function powerPercentagePointCost(target, amount, baseCost, highCost) {
  const basePercent = powerTargetPercent(target);
  return Array.from({ length: Math.max(1, numberValue(amount) || 1) }, (_, index) => (basePercent + index + 1 > 75 ? highCost : baseCost))
    .reduce((sum, cost) => sum + cost, 0);
}

function powerTargetPercent(target) {
  const [type, indexText] = String(target || "").split(":");
  const index = numberValue(indexText);
  const power = type === "powers" ? state.powers?.[index] : null;
  return power ? numberValue(power.basePercent || power.percent) : 0;
}

function bonusTargetCreationCost(target) {
  const [type, indexText] = String(target || "").split(":");
  const index = numberValue(indexText);
  const bonus = type === "bonuses" ? state.bonuses?.[index] : null;
  return bonus ? lookupRankCost(RULES.bonusCosts, bonus.tier, bonus.creationValue || bonus.value, bonus.cost) : 0;
}

function bonusIncreaseBaseValue(item) {
  if (!isBonusIncreaseAdvancement(item.name) || !item.target) return 0;
  if (item.appliedTarget === item.target && numberValue(item.baseTargetValue)) return numberValue(item.baseTargetValue);
  return bonusTargetValue(item.target);
}

function bonusTargetValue(target) {
  const [type, indexText] = String(target || "").split(":");
  const index = numberValue(indexText);
  return type === "bonuses" && state.bonuses?.[index] ? numberValue(state.bonuses[index].value) : 0;
}

function bonusIncreaseLifeforceCost(name, baseValue, increaseAmount) {
  const tiers = {
    "Lower Bonus Increase": { base: 150, everyFive: 100 },
    "Standard Bonus Increase": { base: 350, everyFive: 150 },
    "Superior Bonus Increase": { base: 600, everyFive: 200 }
  };
  const tier = tiers[name] || tiers["Lower Bonus Increase"];
  const start = Math.max(1, numberValue(baseValue) + 1);
  const count = Math.max(1, numberValue(increaseAmount) || 1);
  return Array.from({ length: count }, (_, index) => {
    const bonusLevel = start + index;
    return tier.base + Math.floor((bonusLevel - 1) / 5) * tier.everyFive;
  })
    .reduce((sum, cost) => sum + cost, 0);
}

function validAdvancementTarget(name, target) {
  const [type, indexText] = String(target || "").split(":");
  const index = numberValue(indexText);
  if (name === "Access Bonus (Mode)" && type === "bonuses" && state.bonuses?.[index]) return target;
  if (isBonusIncreaseAdvancement(name) && target === "new:bonus") return target;
  if (isBonusIncreaseAdvancement(name) && type === "bonuses" && state.bonuses?.[index]) return target;
  if (isMinusModificationAdvancement(name) && type === "minuses" && state.minuses?.[index]) return target;
  if (["Access Power (Mode)", "Access Master Power (Mode)", "Advance a Power", "Power Percentage Point", "Unaidable Percentage Point", "Power Class/Duration Increase", "Power Range Increase (1 Area)", "Combat Roll (Power)", "Master Power Class Increase", "No Retaliation Negatives"].includes(name) && type === "powers" && state.powers?.[index]) return target;
  if (name === "Combat Level (Across)" && target === "stat:combat:both") return target;
  if (name === "Combat Level (Close or Range)" && type === "stat" && indexText === "combat" && ["close", "ranged"].includes(String(target || "").split(":")[2])) return target;
  if (name === "Familiarize an Item" && ["weapons", "equipment", "armors", "shields"].includes(type) && state[type]?.[index]) return target;
  if (name === "Intelligence / Willpower / Morale Level Increase" && type === "stat" && indexText === "mental" && ["intelligence", "willpower", "morale"].includes(String(target || "").split(":")[2])) return target;
  if (name === "Transformation Percent Pt." && type === "transformations" && state.transformations?.[index]) return target;
  if (name === "Added Structural Stat" && type === "stat" && ["moderate", "minor"].includes(indexText)) return target;
  if (name === "Added Structural Stat (Major)" && type === "stat" && indexText === "major") return target;
  if (isExperienceAdvancement(name) && type === "new" && indexText === "experience") return target;
  if (isExperienceAdvancement(name) && type === "experience" && state.experience?.[index]) return target;
  return "";
}

function validExperienceTarget(name, target) {
  const [type, indexText] = String(target || "").split(":");
  const index = numberValue(indexText);
  if ((name === "% Increase Power" || name === "% Increase Unaidable Power") && type === "powers" && state.powers?.[index]) return target;
  if (name === "% Increase Transformation" && type === "transformations" && state.transformations?.[index]) return target;
  return "";
}

function experienceTargetName(target) {
  const [type, indexText] = String(target || "").split(":");
  const index = numberValue(indexText);
  const entry = state[type]?.[index];
  return entry ? `${entry.name || type} ${index + 1}` : "";
}

function updateExperienceRowCost(row) {
  const values = readRowValues(row, "experience");
  applyNumberLimitsToRow(row, "experience", values);
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
}

function updateAdvancementRowCost(row) {
  setRowFieldHidden(row, "additionalRerolls", row.querySelector('[data-field="name"]').value !== "New Power");
  const values = readRowValues(row, "advancements");
  applyNumberLimitsToRow(row, "advancements", values);
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
}

function updateBonusRows() {
  const rows = [...document.querySelectorAll('[data-type="bonuses"]')];
  state.bonuses = rows.map((row) => readRowValues(row, "bonuses"));
  applyMultiModeBonusCosts();
  rows.forEach((row, index) => {
    const bonus = state.bonuses[index];
    if (!bonus) return;
    applyNumberLimitsToRow(row, "bonuses", bonus);
    Object.entries(bonus).forEach(([key, value]) => {
      const input = row.querySelector(`[data-field="${key}"]`);
      if (input) input.value = value;
    });
  });
}

function applyExperienceProgramming() {
  (state.experience || []).forEach((item) => {
    const [type, indexText] = String(item.target || "").split(":");
    const index = numberValue(indexText);
    if (type === "powers" && (item.name === "% Increase Power" || item.name === "% Increase Unaidable Power")) {
      const power = state.powers?.[index];
      if (power) power.percent = Math.min(100, numberValue(power.basePercent || power.percent) + numberValue(item.amount));
    }
    if (type === "transformations" && item.name === "% Increase Transformation") {
      const transformation = state.transformations?.[index];
      if (transformation) transformation.percent = Math.min(100, numberValue(transformation.basePercent || transformation.percent) + numberValue(item.amount));
    }
  });
}

function restoreCreationSnapshotForAdvancements() {
  if (!hasPurchasedAdvancements(state)) return;
  if (!state.creationSnapshot) {
    state.creationSnapshot = createCreationSnapshot();
  }
  const advancements = state.advancements || [];
  const generatedPowers = new Map((state.powers || [])
    .filter((item) => item.advancementPurchased && item.advancementSource)
    .map((item) => [item.advancementSource, { ...item }]));
  const generatedBonuses = new Map((state.bonuses || [])
    .filter((item) => item.advancementPurchased && item.advancementSource)
    .map((item) => [item.advancementSource, { ...item }]));
  const snapshot = state.creationSnapshot;
  applyCreationSnapshot(snapshot);
  ensureDefaultTransformation();
  state.advancements = advancements.map((item) => ({
    ...item,
    applied: false,
    appliedAmount: 0,
    appliedTarget: "",
    baseTargetValue: 0,
    generatedPower: generatedPowers.get(item.effectId) || null,
    generatedBonus: generatedBonuses.get(item.effectId) || null
  }));
}

function createCreationSnapshot() {
  const bonuses = (state.bonuses || []).filter((item) => !item.advancementPurchased).map(stripAdvancementFields);
  (state.advancements || []).forEach((item) => {
    if (!isBonusIncreaseAdvancement(item.name) || !numberValue(item.baseTargetValue)) return;
    const [type, indexText] = String(item.target || "").split(":");
    const index = numberValue(indexText);
    if (type === "bonuses" && bonuses[index]) bonuses[index].value = numberValue(item.baseTargetValue);
  });
  return {
    sizeClass: state.sizeClass,
    customBudget: state.customBudget,
    extraCpEnabled: state.extraCpEnabled,
    extraCreationPoints: state.extraCreationPoints,
    intelligence: state.intelligence,
    willpower: state.willpower,
    morale: state.morale,
    closeCombatLevel: state.closeCombatLevel,
    rangedCombatLevel: state.rangedCombatLevel,
    major: state.major,
    moderate: state.moderate,
    minor: state.minor,
    transformations: (state.transformations || []).map((item) => ({ ...item })),
    bonuses,
    minuses: (state.minuses || []).map((item) => ({ ...item })),
    powers: (state.powers || []).filter((item) => !item.advancementPurchased).map(stripAdvancementFields),
    powerApplications: (state.powerApplications || []).map((item) => ({ ...item })),
    armors: (state.armors || []).map((item) => ({ ...item })),
    armorApplications: (state.armorApplications || []).map((item) => ({ ...item })),
    shields: (state.shields || []).map((item) => ({ ...item })),
    weapons: (state.weapons || []).map((item) => ({ ...item })),
    equipment: (state.equipment || []).map((item) => ({ ...item })),
    bodyFeatures: (state.bodyFeatures || []).map((item) => ({ ...item })),
    structuralComponents: (state.structuralComponents || []).map((item) => ({ ...item })),
    experience: (state.experience || []).map((item) => ({ ...item }))
  };
}

function applyCreationSnapshot(snapshot = {}) {
  [
    "sizeClass",
    "customBudget",
    "extraCpEnabled",
    "extraCreationPoints",
    "intelligence",
    "willpower",
    "morale",
    "closeCombatLevel",
    "rangedCombatLevel",
    "major",
    "moderate",
    "minor"
  ].forEach((key) => {
    if (snapshot[key] !== undefined) state[key] = snapshot[key];
  });
  [
    "transformations",
    "bonuses",
    "minuses",
    "powers",
    "powerApplications",
    "armors",
    "armorApplications",
    "shields",
    "weapons",
    "equipment",
    "bodyFeatures",
    "structuralComponents",
    "experience"
  ].forEach((key) => {
    if (Array.isArray(snapshot[key])) state[key] = snapshot[key].map((item) => ({ ...item }));
  });
}

function stripAdvancementFields(item) {
  const copy = { ...item };
  delete copy.advancementPurchased;
  delete copy.advancementSource;
  delete copy.creationValue;
  return copy;
}

function refreshCreationSnapshotForSave() {
  if (state.advancementUnlocked && state.creationSnapshot) {
    state.creationSnapshot = structuredClone(state.creationSnapshot);
    return;
  }
  state.creationSnapshot = createCreationSnapshot();
}

function applyAdvancementEffects() {
  let powersChanged = false;
  let bonusesChanged = false;
  let minusesChanged = false;
  let transformationsChanged = false;
  let experienceChanged = false;
  (state.advancements || []).forEach((item) => {
    if (!item.purchased) return;
    if (item.applied && !isRepeatableTargetAdvancement(item.name)) return;
    if (item.name === "New Power") {
      addAdvancedPower(item);
      item.applied = true;
      powersChanged = true;
    } else if (item.name === "New Master Power") {
      addAdvancedPower(item, "Master");
      item.applied = true;
      powersChanged = true;
    } else if (item.name === "Access Bonus (Mode)") {
      bonusesChanged = applyTargetNoteAdvancement(item, "bonuses", "Mode access purchased") || bonusesChanged;
    } else if (isBonusIncreaseAdvancement(item.name)) {
      bonusesChanged = applyBonusIncrease(item) || bonusesChanged;
    } else if (isMinusModificationAdvancement(item.name)) {
      minusesChanged = applyMinusModification(item) || minusesChanged;
    } else if (item.name === "Transformation Percent Pt.") {
      transformationsChanged = applyTransformationPercentIncrease(item) || transformationsChanged;
    } else if (item.name === "Added Structural Stat" || item.name === "Added Structural Stat (Major)") {
      applyStructuralStatIncrease(item);
    } else if (["Access Power (Mode)", "Access Master Power (Mode)", "Advance a Power", "Combat Roll (Power)", "Master Power Class Increase", "No Retaliation Negatives", "Power Class/Duration Increase", "Power Percentage Point", "Power Range Increase (1 Area)", "Unaidable Percentage Point"].includes(item.name)) {
      powersChanged = applyPowerAdvancement(item) || powersChanged;
    } else if (item.name === "Combat Level (Across)" || item.name === "Combat Level (Close or Range)" || item.name === "Intelligence / Willpower / Morale Level Increase") {
      experienceChanged = applyStatAdvancement(item) || experienceChanged;
    } else if (item.name === "Familiarize an Item") {
      applyFamiliarizeItem(item);
    } else if (isExperienceAdvancement(item.name)) {
      experienceChanged = applyExperienceAdvancement(item) || experienceChanged;
    }
  });
  if (transformationsChanged) {
    state.transformations = (state.transformations || []).map((transformation) => normalizeListValues("transformations", { ...transformation }));
  }
  if (bonusesChanged) {
    state.bonuses = (state.bonuses || []).map((bonus) => normalizeListValues("bonuses", { ...bonus }));
    applyMultiModeBonusCosts();
  }
  if (minusesChanged) {
    state.minuses = (state.minuses || []).map((minus) => normalizeListValues("minuses", { ...minus }));
  }
  if (experienceChanged) {
    state.experience = (state.experience || []).map((entry) => normalizeListValues("experience", { ...entry }));
  }
}

function applyTargetNoteAdvancement(item, expectedType, note) {
  const [type, indexText] = String(item.target || "").split(":");
  const index = numberValue(indexText);
  if (type !== expectedType || !state[type]?.[index]) return false;
  const target = state[type][index];
  const addition = `${item.name}: ${note}`;
  const nextNotes = appendAdvancementNote(target.advancementNotes, addition);
  if (target.advancementNotes === nextNotes && item.applied) return false;
  target.advancementNotes = nextNotes;
  item.applied = true;
  item.appliedAmount = Math.max(1, numberValue(item.amount) || 1);
  item.appliedTarget = item.target;
  return true;
}

function addAdvancedPower(item, forcedLevel = "") {
  if (item.generatedPower) {
    state.powers.push({ ...item.generatedPower });
    return;
  }
  const level = forcedLevel || ["I", "II", "III", "IV"][Math.max(1, Math.min(4, numberValue(item.amount) || 1)) - 1];
  const match = firstPower(level);
  state.powers.push(normalizeListValues("powers", {
    purchaseClass: String(numberValue(state.sizeClass) || 3),
    level,
    name: match.name,
    dice: match.dice,
    mode: "R",
    percent: "",
    cost: 0,
    advancementPurchased: true,
    advancementSource: item.effectId,
    rolled: false,
    rollResult: ""
  }));
}

function addAdvancedBonus(item) {
  if (item.generatedBonus) {
    state.bonuses.push({ ...item.generatedBonus });
    return;
  }
  const tier = bonusIncreaseTier(item.name);
  state.bonuses.push({
    name: "New Bonus",
    tier,
    value: Math.max(1, numberValue(item.amount) || 1),
    mode: "R",
    cost: 0,
    advancementPurchased: true,
    advancementSource: item.effectId
  });
}

function applyBonusIncrease(item) {
  const [type, indexText] = String(item.target || "").split(":");
  if (item.target === "new:bonus") {
    addAdvancedBonus(item);
    item.applied = true;
    item.appliedAmount = Math.max(1, numberValue(item.amount) || 1);
    item.appliedTarget = item.target;
    item.baseTargetValue = 0;
    return true;
  }
  const index = numberValue(indexText);
  if (type !== "bonuses" || !state.bonuses?.[index]) return false;
  if (item.appliedTarget && item.appliedTarget !== item.target) return false;
  const bonus = state.bonuses[index];
  bonus.creationValue = numberValue(bonus.creationValue) || Math.min(5, numberValue(bonus.value) || 1);
  const base = numberValue(item.baseTargetValue) || bonusIncreaseBaseValue(item);
  item.baseTargetValue = base;
  const increase = Math.max(1, numberValue(item.amount) || 1);
  const desired = base + increase;
  const current = numberValue(bonus.value) || base;
  if (desired === current && item.applied) return false;
  bonus.value = Math.max(1, desired);
  item.applied = true;
  item.appliedAmount = increase;
  item.appliedTarget = item.target;
  return true;
}

function bonusIncreaseTier(name) {
  return name.includes("Lower") || name.includes("Lesser") ? "Lower" : name.includes("Superior") ? "Superior" : "Standard";
}

function applyMinusModification(item) {
  const [type, indexText] = String(item.target || "").split(":");
  const index = numberValue(indexText);
  if (type !== "minuses" || !state.minuses?.[index]) return false;
  if (item.appliedTarget && item.appliedTarget !== item.target) return false;
  const amount = Math.max(1, numberValue(item.amount) || 1);
  const delta = amount - numberValue(item.appliedAmount);
  if (delta <= 0) return false;
  const minus = state.minuses[index];
  minus.value = Math.max(0, Math.abs(numberValue(minus.value)) - delta);
  if (minus.value <= 0) state.minuses.splice(index, 1);
  item.applied = true;
  item.appliedAmount = amount;
  item.appliedTarget = item.target;
  return true;
}

function applyTransformationPercentIncrease(item) {
  const [type, indexText] = String(item.target || "").split(":");
  const index = numberValue(indexText);
  const transformation = type === "transformations" ? state.transformations?.[index] : null;
  if (!transformation) return false;
  const amount = Math.max(1, numberValue(item.amount) || 1);
  const base = item.appliedTarget === item.target && numberValue(item.baseTargetValue)
    ? numberValue(item.baseTargetValue)
    : numberValue(transformation.basePercent || transformation.percent);
  transformation.basePercent = base;
  transformation.percent = Math.min(100, base + amount);
  item.applied = true;
  item.appliedAmount = amount;
  item.appliedTarget = item.target;
  item.baseTargetValue = base;
  return true;
}

function applyPowerAdvancement(item) {
  const [type, indexText] = String(item.target || "").split(":");
  const index = numberValue(indexText);
  const power = type === "powers" ? state.powers?.[index] : null;
  if (!power) return false;
  const amount = Math.max(1, numberValue(item.amount) || 1);
  if (item.name === "Power Percentage Point" || item.name === "Unaidable Percentage Point" || item.name === "Combat Roll (Power)") {
    const base = item.appliedTarget === item.target && numberValue(item.baseTargetValue)
      ? numberValue(item.baseTargetValue)
      : numberValue(power.basePercent || power.percent);
    power.basePercent = base;
    power.percent = Math.min(100, base + amount);
    item.baseTargetValue = base;
  } else if (item.name === "Advance a Power") {
    power.advancementNotes = appendAdvancementNote(power.advancementNotes, `Advanced +${amount}`);
  } else if (item.name === "Access Power (Mode)" || item.name === "Access Master Power (Mode)") {
    power.advancementNotes = appendAdvancementNote(power.advancementNotes, `${item.name}: mode access purchased`);
  } else if (item.name === "Master Power Class Increase") {
    power.advancementNotes = appendAdvancementNote(power.advancementNotes, `Master Power Class +${amount}`);
  } else if (item.name === "No Retaliation Negatives") {
    power.advancementNotes = appendAdvancementNote(power.advancementNotes, "No retaliation negatives");
  } else if (item.name === "Power Class/Duration Increase") {
    power.advancementNotes = appendAdvancementNote(power.advancementNotes, `Class/Duration +${amount}`);
  } else if (item.name === "Power Range Increase (1 Area)") {
    power.advancementNotes = appendAdvancementNote(power.advancementNotes, `Range +${amount} area`);
  }
  item.applied = true;
  item.appliedAmount = amount;
  item.appliedTarget = item.target;
  return true;
}

function appendAdvancementNote(notes, addition) {
  const parts = String(notes || "").split(";").map((part) => part.trim()).filter(Boolean);
  if (!parts.includes(addition)) parts.push(addition);
  return parts.join("; ");
}

function applyStructuralStatIncrease(item) {
  const [, statName] = String(item.target || "").split(":");
  const fieldName = ["major", "moderate", "minor"].includes(statName) ? statName : (item.name === "Added Structural Stat (Major)" ? "major" : "minor");
  const amount = Math.max(1, numberValue(item.amount) || 1);
  state[fieldName] = numberValue(state[fieldName]) + amount;
  item.applied = true;
  item.appliedAmount = amount;
  item.appliedTarget = item.target || `stat:${fieldName}`;
}

function applyStatAdvancement(item) {
  const parts = String(item.target || "").split(":");
  const amount = Math.max(1, numberValue(item.amount) || 1);
  if (item.name === "Combat Level (Across)") {
    addOrIncreaseAdvancementExperience("Close Combat Level", amount, item);
    addOrIncreaseAdvancementExperience("Ranged Combat Level", amount, item, "ranged");
    item.applied = true;
    item.appliedAmount = amount;
    item.appliedTarget = item.target;
    return true;
  }
  if (item.name === "Combat Level (Close or Range)") {
    const stat = parts[2];
    const experienceName = stat === "close" ? "Close Combat Level" : stat === "ranged" ? "Ranged Combat Level" : "";
    if (!experienceName) return false;
    addOrIncreaseAdvancementExperience(experienceName, amount, item);
    item.applied = true;
    item.appliedAmount = amount;
    item.appliedTarget = item.target;
    return true;
  }
  if (item.name === "Intelligence / Willpower / Morale Level Increase") {
    const stat = parts[2];
    const experienceName = {
      intelligence: "Attribute Level (Intelligence)",
      willpower: "Attribute Level (Willpower)",
      morale: "Attribute Level (Morale)"
    }[stat];
    if (!experienceName) return false;
    addOrIncreaseAdvancementExperience(experienceName, amount, item);
    item.applied = true;
    item.appliedAmount = amount;
    item.appliedTarget = item.target;
    return true;
  }
  return false;
}

function addOrIncreaseAdvancementExperience(name, amount, item, suffix = "") {
  const source = suffix ? `${item.effectId}:${suffix}` : item.effectId;
  const existing = (state.experience || []).find((entry) => entry.advancementSource === source);
  if (existing) {
    existing.amount = amount;
    return existing;
  }
  const entry = {
    name,
    target: "",
    amount,
    restriction: "",
    result: "",
    cost: 0,
    advancementPurchased: true,
    advancementSource: source
  };
  state.experience.push(entry);
  return entry;
}

function applyFamiliarizeItem(item) {
  const [type, indexText] = String(item.target || "").split(":");
  const index = numberValue(indexText);
  if (!["weapons", "equipment", "armors", "shields"].includes(type) || !state[type]?.[index]) return false;
  const target = state[type][index];
  target.advancementNotes = appendAdvancementNote(target.advancementNotes, "Familiarized");
  item.applied = true;
  item.appliedAmount = 1;
  item.appliedTarget = item.target;
  return true;
}

function isExperienceAdvancement(name) {
  return [
    "Acquiring a Language",
    "Ship Experience",
    "Impression Increase",
    "Mechanic Ability Increase",
    "Permanent Burn Point Increase",
    "Removing a Moral Weakness"
  ].includes(name);
}

function applyExperienceAdvancement(item) {
  const name = experienceNameForAdvancement(item.name);
  if (!name) return false;
  const [type, indexText] = String(item.target || "").split(":");
  const amount = item.name === "Removing a Moral Weakness" ? 1 : Math.max(1, numberValue(item.amount) || 1);
  const existingIndex = type === "experience" ? numberValue(indexText) : -1;
  const existing = state.experience?.[existingIndex];
  if (existing && existing.name === name) {
    existing.amount = numberValue(existing.amount || 1) + amount;
  } else {
    state.experience.push({
      name,
      target: "",
      amount,
      restriction: "",
      result: "",
      cost: 0,
      advancementPurchased: true,
      advancementSource: item.effectId
    });
  }
  item.applied = true;
  item.appliedAmount = amount;
  item.appliedTarget = item.target;
  return true;
}

function experienceNameForAdvancement(name) {
  return {
    "Acquiring a Language": "Known Language",
    "Ship Experience": "Ship Experience",
    "Impression Increase": "Impression Point",
    "Mechanic Ability Increase": "% Increase Mechanic Ability",
    "Permanent Burn Point Increase": "Permanent Burn Point",
    "Removing a Moral Weakness": "No Moral Weakness"
  }[name] || "";
}

function experienceAmount(name) {
  return (state.experience || [])
    .filter((item) => item.name === name)
    .reduce((sum, item) => sum + numberValue(item.amount || 1), 0);
}

function effectiveIntelligence() {
  return numberValue(state.intelligence) + experienceAmount("Attribute Level (Intelligence)");
}

function effectiveMorale() {
  return numberValue(state.morale) + experienceAmount("Attribute Level (Morale)");
}

function effectiveWillpower() {
  return numberValue(state.willpower) + experienceAmount("Attribute Level (Willpower)");
}

function effectiveMechanicAbility() {
  return effectiveIntelligence() * 3 + experienceAmount("% Increase Mechanic Ability");
}

function refreshEquipmentExtensionPicker(row, name) {
  const extensionSelect = row.querySelector('[data-field="extension"]');
  if (!extensionSelect) return;
  replaceSelectOptions(extensionSelect, equipmentExtensionOptionsForItem({ name }));
}

function refreshExperienceTargetPicker(row, name) {
  const targetSelect = row.querySelector('[data-field="target"]');
  if (!targetSelect) return;
  replaceSelectOptions(targetSelect, experienceTargetOptionsForItem({ name }));
}

function refreshAdvancementTargetPicker(row, name) {
  const targetSelect = row.querySelector('[data-field="target"]');
  if (!targetSelect) return;
  replaceSelectOptions(targetSelect, advancementTargetOptionsForItem({ name }));
}

function weaponCategoryOptions() {
  return Object.keys(RULES.weapons).map((name) => [name, undefined, name]);
}

function weaponOptionsForItem(item) {
  const category = normalizeWeaponCategory(item.category);
  const purchaseClass = purchaseClassValue(item.purchaseClass);
  return (RULES.weapons[category] || RULES.weapons.Shooting)
    .filter(([name]) => name !== "Twin Nebulan" || availableTargetmasters(item).length >= 2)
    .map(([name, baseDamage, maxDamage, baseCost, addedCost]) => [
    weaponOptionLabel(name, baseDamage, maxDamage, purchaseClass),
    baseCost,
    name,
    `${baseDamage}|${maxDamage}|${addedCost}`
  ]);
}

function weaponOptionLabel(name, baseDamage, maxDamage, purchaseClass) {
  if (name === "Twin Nebulan") return "Twin Nebulan (+30 merge)";
  if (!numberValue(baseDamage) && !numberValue(maxDamage)) return name;
  return `${name} (${weaponBaseDamageForClass(baseDamage, purchaseClass)}-${weaponMaxDamageForClass(maxDamage, purchaseClass)})`;
}

function twinTargetmasterOptionsForItem(item, fieldName) {
  if (item.name !== "Twin Nebulan") return [["N/A", undefined, ""]];
  const counterpart = fieldName === "twinA" ? item.twinB : item.twinA;
  const currentValue = fieldName === "twinA" ? item.twinA : item.twinB;
  const blocked = usedTargetmasterIndexes(item.index, counterpart ? [counterpart] : []);
  const options = availableTargetmasters(item).map((weapon) => [
    `${blocked.has(String(weapon.index)) && String(weapon.index) !== String(currentValue) ? "[used] " : ""}${targetmasterDisplayName(weapon)}: ${weapon.damage || 0} dmg`,
    undefined,
    String(weapon.index),
    "",
    blocked.has(String(weapon.index)) && String(weapon.index) !== String(currentValue)
  ]);
  return options.length ? options : [["Need Targetmasters", undefined, ""]];
}

function availableTargetmasters(item = {}) {
  const current = item.index !== undefined ? numberValue(item.index) : state.weapons?.indexOf(item);
  return (state.weapons || [])
    .map((weapon, index) => ({ ...weapon, index }))
    .filter((weapon) => weapon.index !== current && weapon.name === "Targetmaster");
}

function usedTargetmasterIndexes(currentTwinIndex, currentTwinValues = []) {
  const currentValues = new Set(currentTwinValues.map((value) => String(value)).filter(Boolean));
  const used = new Set();
  (state.weapons || []).forEach((weapon, index) => {
    if (weapon.name !== "Twin Nebulan" || numberValue(currentTwinIndex) === index) return;
    [weapon.twinA, weapon.twinB].forEach((value) => {
      const normalized = String(value || "");
      if (normalized) used.add(normalized);
    });
  });
  currentValues.forEach((value) => {
    if (value) used.add(value);
  });
  return used;
}

function targetmasterDisplayName(weapon) {
  return String(weapon.targetmasterName || "").trim() || `Targetmaster ${numberValue(weapon.index) + 1}`;
}

function weaponModOptionsForItem(item) {
  const category = item.category || "Shooting";
  return weaponModifierRows(category).filter(([name]) => name !== "None").map(([name, cost, payDice]) => [
    payDice ? `${name} (${cost}, ${payDice} pay)` : name,
    cost,
    name,
    payDice || ""
  ]);
}

function weaponModifierRows(category) {
  category = normalizeWeaponCategory(category);
  if (category === "Launcher") return launcherModifierRows();
  return RULES.weaponMods[category] || RULES.weaponMods.None;
}

function launcherModifierRows() {
  const blockedPatterns = [
    /booster/i,
    /bounce|rebound/i,
    /added dam/i,
    /returning/i,
    /damage combo/i,
    /automatic/i,
    /discombobulator/i,
    /^settings$/i,
    /^launcher:/i
  ];
  return (RULES.weaponMods.Shooting || []).filter(([name]) => !blockedPatterns.some((pattern) => pattern.test(name)));
}

function weaponDiscOptionsForItem(item) {
  if (item.name === "Twin Nebulan") {
    const info = twinNebulanDiscInfo(item);
    return info.power ? [[`${info.power}${info.powerClass ? ` (Class ${info.powerClass})` : ""}`, undefined, info.power]] : [["N/A", undefined, ""]];
  }
  return offensiveDiscOptions(weaponDiscLevelForItem(item));
}

function weaponDiscLevelForItem(item) {
  if (item.name === "Twin Nebulan") return twinNebulanDiscInfo(item).level;
  return weaponDiscLevel(item.modifiers, item.modifier);
}

function weaponDiscLevel(modifiers, legacyModifier) {
  const names = normalizeModifierNames(modifiers, legacyModifier);
  const levels = names.map(discombobulatorModifierLevel).filter(Boolean);
  if (!levels.length) return "";
  return discLevelRoman(levels.reduce((max, level) => Math.max(max, discLevelNumber(level)), 0));
}

function discombobulatorModifierLevel(name) {
  const match = String(name || "").match(/^Discombobulator\s+(I{1,3}|IV)$/);
  return match ? match[1] : "";
}

function discLevelNumber(level) {
  return { I: 1, II: 2, III: 3, IV: 4 }[level] || 0;
}

function discLevelRoman(number) {
  return { 1: "I", 2: "II", 3: "III", 4: "IV" }[number] || "";
}

function twinNebulanDiscInfo(item = {}) {
  const sources = twinNebulanSources(item);
  const discs = sources.map(targetmasterDiscInfo).filter((disc) => disc.level);
  if (!discs.length) return { level: "", power: "", powerClass: "", upgraded: false, sourceClass: "", classMismatch: false };
  const highest = discs.reduce((best, disc) => discLevelNumber(disc.level) > discLevelNumber(best.level) ? disc : best, discs[0]);
  const similar = discs.length >= 2 && shareDiscKeyword(discs[0].power, discs[1].power);
  const sourceClasses = sources.map((source) => purchaseClassValue(source.purchaseClass));
  const uniqueClasses = uniqueValues(sourceClasses);
  const sourceClass = uniqueClasses[0] || purchaseClassValue(item.purchaseClass);
  const powerClass = Math.min(8, sourceClass + (similar ? 1 : 0));
  return {
    level: highest.level,
    power: highest.power,
    powerClass,
    upgraded: similar,
    sourceClass,
    classMismatch: uniqueClasses.length > 1
  };
}

function twinNebulanSources(item = {}) {
  const seen = new Set();
  return [targetmasterByIndex(item.twinA), targetmasterByIndex(item.twinB)].filter((source) => {
    if (!source || seen.has(source.index)) return false;
    seen.add(source.index);
    return true;
  });
}

function targetmasterDiscInfo(item) {
  const level = weaponDiscLevel(item.modifiers, item.modifier);
  return { level, power: item.discPower || "" };
}

function shareDiscKeyword(firstPower, secondPower) {
  const first = new Set(discKeywordsForPower(firstPower));
  return discKeywordsForPower(secondPower).some((keyword) => first.has(keyword));
}

function discKeywordsForPower(power) {
  const explicit = RULES.discKeywords[power];
  if (explicit) return explicit.filter((keyword) => keyword !== "offensive");
  return String(power || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((word) => word && word !== "offensive");
}

function findWeapon(category, name) {
  category = normalizeWeaponCategory(category);
  const table = RULES.weapons[category] || RULES.weapons.Shooting;
  const match = table.find((entry) => entry[0] === name) || table[0];
  return {
    name: match[0],
    baseDamage: match[1],
    maxDamage: match[2],
    baseCost: match[3],
    addedCost: match[4],
    payDice: match[5] || ""
  };
}

function findWeaponMod(category, name) {
  category = normalizeWeaponCategory(category);
  const table = weaponModifierRows(category);
  const match = table.find((entry) => entry[0] === name) || table[0];
  return { name: match[0], cost: match[1], payDice: match[2] || "" };
}

function normalizeWeaponsWithCurrentSources(weapons) {
  const originalWeapons = state.weapons || [];
  const normalized = (weapons || []).map((item, index) => {
    const values = { ...item, index };
    const weapon = findWeapon(values.category || "Shooting", values.name);
    if (weapon.name !== "Twin Nebulan") normalizeWeapon(values);
    return values;
  });
  state.weapons = normalized;
  const completed = normalized.map((item) => {
    if (item.name !== "Twin Nebulan") return item;
    const values = { ...item };
    normalizeWeapon(values);
    return values;
  });
  state.weapons = originalWeapons;
  return completed.map((item) => {
    const values = { ...item };
    delete values.index;
    return values;
  });
}

function normalizeWeapon(values) {
  values.category = normalizeWeaponCategory(values.category);
  const weapon = findWeapon(values.category, values.name);
  values.purchaseClass = purchaseClassValue(values.purchaseClass);
  if (weapon.name === "Twin Nebulan") {
    normalizeTwinNebulanWeapon(values, weapon);
    return;
  }
  const modifierNames = normalizeModifierNames(values.modifiers, values.modifier);
  const modifiers = modifierNames.map((name) => findWeaponMod(values.category, name)).filter((modifier) => modifier.name !== "None");
  const damage = normalizeWeaponDamage(weapon, values.purchaseClass, values.damage);
  const quantity = Math.max(1, numberValue(values.quantity) || 1);
  const baseCost = weaponClassCost(weapon, values.purchaseClass, damage);
  const modifierCost = modifiers.reduce((sum, modifier) => sum + modifier.cost, 0);
  const payDice = [weapon.payDice, ...modifiers.map((modifier) => modifier.payDice)].filter(Boolean);
  const discLevel = weaponDiscLevel(modifiers.map((modifier) => modifier.name), values.modifier);
  values.name = weapon.name;
  values.targetmasterName = weapon.name === "Targetmaster" ? String(values.targetmasterName || "").trim() : "";
  values.damage = damage;
  values.quantity = quantity;
  values.modifiers = modifiers.map((modifier) => modifier.name);
  values.effectiveDiscLevel = discLevel;
  values.twinA = "";
  values.twinB = "";
  values.discPower = RULES.offensiveDiscs[discLevel]?.includes(values.discPower) ? values.discPower : "";
  delete values.modifier;
  values.payDice = payDice.join(" + ");
  values.cost = values.category === "Missile"
    ? (baseCost + scaleCostForClass(modifierCost, values.purchaseClass)) * quantity
    : baseCost + scaleCostForClass(modifierCost, values.purchaseClass);
}

function normalizeWeaponCategory(category) {
  return category === "Edged" ? "Melee" : category || "Shooting";
}

function normalizeTwinNebulanWeapon(values, weapon) {
  values.category = "Shooting";
  values.name = weapon.name;
  values.targetmasterName = "";
  values.quantity = 1;
  const blocked = usedTargetmasterIndexes(values.index, []);
  const targetmasters = availableTargetmasters(values).filter((targetmaster) => !blocked.has(String(targetmaster.index)));
  const selectedFirst = targetmasterByIndex(values.twinA);
  const first = selectedFirst && !blocked.has(String(selectedFirst.index)) ? selectedFirst : targetmasters[0];
  const selectedSecond = targetmasterByIndex(values.twinB);
  const second = selectedSecond && selectedSecond.index !== first?.index
    && !blocked.has(String(selectedSecond.index))
    ? selectedSecond
    : targetmasters.find((item) => item.index !== first?.index);
  values.twinA = first ? String(first.index) : "";
  values.twinB = second ? String(second.index) : "";
  const sources = [first, second].filter(Boolean);
  const mergedModifiers = uniqueValues(sources.flatMap((item) => item.modifiers || []));
  const discInfo = twinNebulanDiscInfo({ twinA: values.twinA, twinB: values.twinB, modifiers: mergedModifiers });
  values.purchaseClass = discInfo.sourceClass || purchaseClassValue(values.purchaseClass);
  values.damage = sources.length === 2 ? Math.max(...sources.map((item) => numberValue(item.damage))) + 1 : 0;
  values.modifiers = mergedModifiers;
  values.effectiveDiscLevel = discInfo.level;
  values.discPower = discInfo.power || "";
  values.payDice = "";
  values.payCost = "";
  values.cost = sources.length === 2 ? weapon.baseCost : 0;
  delete values.modifier;
}

function targetmasterByIndex(index) {
  if (index === "" || index === undefined || index === null) return null;
  const weapon = state.weapons?.[numberValue(index)];
  return weapon?.name === "Targetmaster" ? { ...weapon, index: numberValue(index) } : null;
}

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function weaponBaseDamageForClass(baseDamage, sizeClass) {
  return Math.ceil(numberValue(baseDamage) * classMultiplierFor(sizeClass));
}

function weaponMaxDamageForClass(maxDamage, sizeClass) {
  return Math.ceil(numberValue(maxDamage) * classMultiplierFor(sizeClass));
}

function normalizeWeaponDamage(weapon, purchaseClass, value) {
  const characterClass = numberValue(state.sizeClass) || 3;
  const minimumClass = purchaseClass > characterClass ? characterClass : purchaseClass;
  const minimumDamage = weaponBaseDamageForClass(weapon.baseDamage, minimumClass);
  const maximumDamage = weaponMaxDamageForClass(weapon.maxDamage, purchaseClass);
  return Math.max(minimumDamage, Math.min(numberValue(value) || minimumDamage, maximumDamage));
}

function weaponClassCost(weapon, purchaseClass, damage) {
  const characterClass = numberValue(state.sizeClass) || 3;
  if (purchaseClass <= characterClass) {
    const baseDamage = weaponBaseDamageForClass(weapon.baseDamage, purchaseClass);
    const baseCost = scaleCostForClass(weapon.baseCost, purchaseClass);
    return baseCost + Math.max(0, damage - baseDamage) * scaleCostForClass(weapon.addedCost, purchaseClass);
  }
  const characterBaseDamage = weaponBaseDamageForClass(weapon.baseDamage, characterClass);
  const characterMaxDamage = weaponMaxDamageForClass(weapon.maxDamage, characterClass);
  const baseCost = scaleCostForClass(weapon.baseCost, characterClass);
  const characterClassDamage = Math.max(0, Math.min(damage, characterMaxDamage) - characterBaseDamage);
  const purchaseClassDamage = Math.max(0, damage - characterMaxDamage);
  return baseCost
    + characterClassDamage * scaleCostForClass(weapon.addedCost, characterClass)
    + purchaseClassDamage * scaleCostForClass(weapon.addedCost, purchaseClass);
}

function normalizeModifierNames(modifiers, legacyModifier) {
  if (Array.isArray(modifiers)) return modifiers.filter(Boolean);
  if (typeof modifiers === "string" && modifiers.trim()) return modifiers.split("|").filter(Boolean);
  if (legacyModifier && legacyModifier !== "None") return [legacyModifier];
  return [];
}

function renderList(type, specs, canRoll = false, force = false) {
  const list = document.querySelector(`#${type}`);
  const rows = state[type] || [];
  if (!force && document.activeElement && list.contains(document.activeElement)) {
    return;
  }
  list.replaceChildren(...rows.map((item, index) => buildRow(type, specs, item, index, canRoll)));
}

function buildRow(type, specs, item, index, canRoll = false) {
  const row = rowTemplate.content.firstElementChild.cloneNode(true);
  row.dataset.type = type;
  row.dataset.index = String(index);
  row.dataset.rolled = item.rolled ? "true" : "false";
  row.dataset.rollResult = item.rollResult || "";
  const fields = row.querySelector(".row-fields");
  specs.forEach((spec) => {
    const label = document.createElement("label");
    label.textContent = spec.label;
    label.dataset.fieldWrap = spec.fieldName;
    const input = spec.type === "select" ? document.createElement("select") : document.createElement("input");
    input.dataset.field = spec.fieldName;
    if (spec.type === "checkboxes") {
      const group = buildCheckboxGroup(type, spec, item, row);
      label.append(group);
      fields.append(label);
      return;
    }
    if (spec.type === "number") {
      input.type = "number";
      input.step = "1";
      const limits = numberFieldLimits(type, spec.fieldName, item);
      if (limits.min !== undefined) input.min = String(limits.min);
      if (limits.max !== undefined) input.max = String(limits.max);
      if (limits.readonly) {
        input.readOnly = true;
        input.dataset.spinner = "false";
      }
      if (limits.noSpinner) input.dataset.spinner = "false";
    }
    if (spec.type === "select") {
      const optionList = typeof spec.options === "function" ? spec.options({ ...item, index }, spec.fieldName) : spec.options;
      optionList.forEach(([labelText, cost, value, dice, disabled]) => {
        const optionCost = optionCostValue(type, spec.fieldName, cost, item);
        const option = document.createElement("option");
        option.value = value ?? labelText;
        option.textContent = optionCost === undefined ? labelText : `${labelText} (${optionCost})`;
        option.dataset.cost = optionCost ?? "";
        option.dataset.dice = dice ?? "";
        option.disabled = Boolean(disabled);
        if (disabled) option.className = "option-unavailable";
        input.append(option);
      });
      input.addEventListener("change", () => {
        if (rollChangingField(type, spec.fieldName)) clearRowRoll(row);
        if (type === "powers" && spec.fieldName === "level") {
          refreshPowerPicker(row, input.value);
        }
        if (type === "powerApplications" && spec.fieldName === "level") {
          refreshPowerApplicationPicker(row, input.value);
        }
        if (type === "powerApplications" && spec.fieldName === "targetType") {
          refreshPartPicker(row, input.value);
        }
        if (type === "transformations" && spec.fieldName === "name") {
          refreshTransformationModePicker(row, input.value);
        }
        if (type === "weapons" && spec.fieldName === "category") {
          refreshWeaponPicker(row, input.value);
        }
        if (type === "weapons" && spec.fieldName === "purchaseClass") {
          refreshWeaponClassDisplays(row);
        }
        if (type === "weapons" && ["name", "twinA", "twinB"].includes(spec.fieldName)) {
          refreshTwinTargetmasterPickers(row);
          refreshWeaponDiscPicker(row);
          updateWeaponConditionalFields(row);
        }
        if (type === "equipment" && spec.fieldName === "name") {
          refreshEquipmentExtensionPicker(row, input.value);
        }
        if (type === "experience" && spec.fieldName === "name") {
          refreshExperienceTargetPicker(row, input.value);
        }
        if (type === "advancements" && spec.fieldName === "name") {
          refreshAdvancementTargetPicker(row, input.value);
          updateAdvancementRowCost(row);
        }
        if (type === "advancements" && spec.fieldName === "target") {
          updateAdvancementRowCost(row);
        }
        if (type === "shields" && spec.fieldName === "name") {
          refreshShieldFields(row);
        }
        if (type === "armors" && spec.fieldName === "name") {
          refreshArmorDiscPicker(row, input.value);
        }
        if (type === "armorApplications" && spec.fieldName === "armor") {
          refreshArmorApplicationDiscPicker(row, input.value);
        }
        if (type === "armorApplications" && spec.fieldName === "targetType") {
          refreshPartPicker(row, input.value);
        }
        const selected = input.selectedOptions[0];
        const costInput = row.querySelector('[data-field="cost"]');
        if (costInput && selected.dataset.cost) {
          costInput.value = selected.dataset.cost;
        }
        const diceInput = row.querySelector('[data-field="dice"]');
        if (diceInput && selected.dataset.dice) {
          diceInput.value = selected.dataset.dice;
        }
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
      });
      if (type === "weapons" && ["twinA", "twinB"].includes(spec.fieldName)) {
        input.addEventListener("focus", () => {
          refreshTwinTargetmasterPickers(row);
        });
      }
    }
    if (type === "weapons") {
      input.addEventListener("input", () => {
        updateWeaponRowCost(row);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        updateWeaponRowCost(row);
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
        if (weaponNeedsForcedRecalc(spec.fieldName, input.value, row)) {
          state = recalculateCharacterState(state);
          render(true, true);
        }
      });
    }
    if (type === "powers") {
      input.addEventListener("input", () => {
        updatePowerRowCost(row);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        if (rollChangingField(type, spec.fieldName)) clearRowRoll(row);
        updatePowerRowCost(row);
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
      });
    }
    if (type === "powerApplications") {
      input.addEventListener("input", () => {
        updatePowerApplicationRowCost(row);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        updatePowerApplicationRowCost(row);
        syncFromForm();
      });
    }
    if (type === "transformations") {
      input.addEventListener("input", () => {
        updateTransformationRow(row);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        if (rollChangingField(type, spec.fieldName)) clearRowRoll(row);
        updateTransformationRow(row);
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
      });
    }
    if (type === "armors") {
      input.addEventListener("input", () => {
        updateArmorRowCost(row);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        updateArmorRowCost(row);
        syncFromForm();
      });
    }
    if (type === "armorApplications") {
      input.addEventListener("input", () => {
        updateArmorApplicationRowCost(row);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        updateArmorApplicationRowCost(row);
        syncFromForm();
      });
    }
    if (type === "shields") {
      input.addEventListener("input", () => {
        updateShieldRowCost(row);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        updateShieldRowCost(row);
        syncFromForm();
      });
    }
    if (type === "equipment") {
      input.addEventListener("input", () => {
        updateEquipmentRowCost(row);
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        if (rollChangingField(type, spec.fieldName)) clearRowRoll(row);
        updateEquipmentRowCost(row);
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
      });
    }
    if (type === "bodyFeatures") {
      input.addEventListener("input", () => {
        updateBodyFeatureRowCost(row);
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        if (rollChangingField(type, spec.fieldName)) clearRowRoll(row);
        updateBodyFeatureRowCost(row);
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
      });
    }
    if (type === "experience") {
      input.addEventListener("input", () => {
        updateExperienceRowCost(row);
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        if (rollChangingField(type, spec.fieldName)) clearRowRoll(row);
        updateExperienceRowCost(row);
        refreshRowRollControls(row, type, index, canRoll);
        syncFromForm();
      });
    }
    if (type === "advancements") {
      input.addEventListener("input", () => {
        updateAdvancementRowCost(row);
        syncFromForm();
      });
      input.addEventListener("change", () => {
        updateAdvancementRowCost(row);
        syncFromForm();
      });
    }
    if (type === "bonuses") {
      input.addEventListener("input", () => {
        updateBonusRows();
        syncFromForm();
      });
      input.addEventListener("change", () => {
        updateBonusRows();
        syncFromForm();
      });
    }
    input.value = item[spec.fieldName] ?? "";
    if (spec.type === "select" && input.value !== String(item[spec.fieldName] ?? "") && input.options.length) {
      input.value = input.options[0].value;
    }
    label.append(input);
    fields.append(label);
  });
  if (type === "transformations") updateTransformationConditionalFields(row);
  row.querySelector(".remove-row").addEventListener("click", () => {
    document.activeElement?.blur();
    const removed = state[type][index];
    if (state.campaign && type === "advancements" && removed?.purchased) { alert("Purchased campaign upgrades are retained to preserve the LF ledger."); return; }
    state[type].splice(index, 1);
    if (type === "advancements" && removed?.purchased) {
      if (!hasPurchasedAdvancements(state) && state.creationSnapshot) {
        applyCreationSnapshot(state.creationSnapshot);
        ensureDefaultTransformation();
      }
      state = recalculateCharacterState(state);
    }
    render(false, true);
  });
  if (type === "advancements") setRowFieldHidden(row, "additionalRerolls", item.name !== "New Power");
  applyAdvancementPurchaseControls(row, type, item, index);
  applyCreationRowLock(row, type, item);
  if (["powers", "powerApplications", "armors", "armorApplications", "shields", "weapons"].includes(type)) {
    markPurchaseClassLimit(row, item.purchaseClass);
  }
  if (type === "weapons") {
    updateWeaponConditionalFields(row);
    refreshWeaponModifierDisplay(row, item);
    markWeaponDamageLimit(row, item);
  }
  refreshRowRollControls(row, type, index, canRoll, item);
  return row;
}

function applyAdvancementPurchaseControls(row, type, item, index) {
  if (type !== "advancements") return;
  const actions = row.querySelector(".row-actions") || row;
  const purchase = document.createElement("button");
  purchase.type = "button";
  purchase.className = item.purchased ? "purchase-advancement purchased" : "purchase-advancement";
  purchase.textContent = item.purchased ? "Purchased" : "Purchase";
  purchase.disabled = Boolean(item.purchased) || (item.name === "Ship Experience" && experienceAmount("Ship Experience") >= 4);
  if (!item.purchased && item.name === "Ship Experience" && experienceAmount("Ship Experience") >= 4) purchase.title = "Ship Experience is already at the maximum level of 4.";
  purchase.addEventListener("click", () => {
    collectRows();
    if (!state.advancements?.[index]) return;
    if (!campaignBeforePurchase(state.advancements[index])) return;
    if (!state.creationSnapshot || !hasPurchasedAdvancements(state)) {
      state.creationSnapshot = createCreationSnapshot();
    }
    unlockAdvancement(false);
    state.advancements[index].purchased = true;
    if (state.campaign) {
      const item = state.advancements[index];
      item.campaignPaidLf = numberValue(item.lfCost);
      campaignRecord("Standard purchase", -numberValue(item.lfCost), item.name, `${item.target || ""}; amount ${item.amount}${item.additionalRerolls ? `; ${item.additionalRerolls} power-only rerolls (${item.additionalRerolls * 75} LF included)` : ""}`);
    }
    render(true, true);
    if (state.campaign) saveCurrent();
  });
  actions.append(purchase);
  if (!item.purchased) return;
  if (state.campaign) row.querySelector(".remove-row").disabled = true;
  row.querySelectorAll("[data-field]").forEach((input) => {
    input.disabled = true;
    if (input.type === "number") input.dataset.spinner = "false";
    if (input.classList.contains("checkbox-grid")) {
      input.querySelectorAll("input").forEach((checkbox) => {
        checkbox.disabled = true;
      });
    }
  });
}

function applyCreationRowLock(row, type, item) {
  if (!creationEditingLocked() || !creationRowSpendsCreationPoints(type, item)) return;
  row.querySelectorAll("[data-field]").forEach((input) => {
    input.disabled = true;
    if (input.type === "number") input.dataset.spinner = "false";
    if (input.classList.contains("checkbox-grid")) {
      input.querySelectorAll("input").forEach((checkbox) => {
        checkbox.disabled = true;
      });
    }
  });
  const remove = row.querySelector(".remove-row");
  if (remove) remove.disabled = true;
}

function creationRowSpendsCreationPoints(type, item = {}) {
  if (type === "advancements") return false;
  if ((type === "powers" || type === "bonuses") && item.advancementPurchased) return false;
  return ["transformations", "bonuses", "minuses", "powers", "powerApplications", "armors", "armorApplications", "shields", "weapons", "equipment", "bodyFeatures", "experience"].includes(type);
}

function renderStructuralComponents() {
  const container = document.querySelector("#structuralComponents");
  if (!container) return;
  const components = state.structuralComponents || [];
  if (!components.length) {
    container.replaceChildren();
    return;
  }
  const heading = document.createElement("h3");
  heading.textContent = "Structural Components";
  container.replaceChildren(heading, ...components.map((component, index) => buildStructuralComponentRow(component, index)));
}

function buildStructuralComponentRow(component, index) {
  const row = document.createElement("div");
  row.className = "structural-component-row";
  row.dataset.structKey = component.key;
  row.dataset.rolled = component.rolled ? "true" : "false";
  row.dataset.rollResult = component.rollResult || "";
  row.dataset.rollTotal = String(component.rollTotal || 0);

  const nameLabel = document.createElement("label");
  nameLabel.textContent = component.fixed ? "Component" : "Name";
  const nameInput = document.createElement("input");
  nameInput.dataset.structField = "label";
  nameInput.value = component.label || "";
  nameInput.readOnly = Boolean(component.fixed || creationSpendingLocked());
  nameInput.addEventListener("input", () => {
    state.structuralComponents = collectStructuralComponents();
  });
  nameLabel.append(nameInput);
  row.append(nameLabel);

  ["major", "moderate", "minor"].forEach((key, statIndex) => {
    const label = document.createElement("label");
    label.textContent = key[0].toUpperCase() + key.slice(1);
    const input = document.createElement("input");
    input.type = "number";
    input.step = "1";
    input.min = String(component.base?.[statIndex] || 0);
    if (component.fixed || component.autoApply || creationSpendingLocked()) input.readOnly = true;
    if (component.dice && component.rollTotal && !component.autoApply) input.max = String((component.base?.[statIndex] || 0) + component.rollTotal);
    if (component.dice && !component.rollTotal) input.readOnly = true;
    input.dataset.structField = key;
    input.value = component[key] || 0;
    input.addEventListener("input", () => {
      state.structuralComponents = collectStructuralComponents();
      reconcileStructuralComponents();
      render(false, true);
    });
    label.append(input);
    row.append(label);
    updateNumberSpinner(input);
  });

  const meta = document.createElement("span");
  meta.className = "structural-component-meta";
  meta.textContent = structuralComponentMeta(component);
  row.append(meta);

  if (component.dice) {
    const roll = document.createElement("button");
    roll.type = "button";
    roll.className = component.rolled ? "roll-button rolled" : "roll-button";
    roll.textContent = component.rolled ? "Reroll" : "Roll";
    roll.disabled = rollButtonDisabled(component);
    roll.title = rollButtonTitle(component);
    roll.addEventListener("click", () => rollStructuralComponent(index));
    row.append(roll);
  }
  return row;
}

function structuralComponentMeta(component) {
  const parts = [];
  if (component.dice) {
    const label = component.autoApply ? `+${component.rollTotal} across` : component.rollMode === "perStat" ? `+${component.rollTotal} each` : `Pool ${component.rollTotal}`;
    parts.push(component.rollTotal ? label : `Roll ${component.dice}`);
  }
  if (component.transformedClass) parts.push(`Mode C${component.transformedClass}`);
  const max = component.transformedClass ? RULES.structuralClasses[component.transformedClass]?.max : null;
  if (max) parts.push(`Max ${max.join(" / ")}`);
  if (component.strengthClass) parts.push(`Strength C${component.strengthClass}`);
  if (component.rollResult) parts.push(component.rollResult);
  if (component.cost) parts.push(`${component.cost} CP`);
  if (component.kind === "augmentation") parts.push("adds to base stats");
  return parts.join(" | ");
}

function rollStructuralComponent(index) {
  if (state.finalizedAt) return;
  collectRows();
  reconcileStructuralComponents();
  if (!rollGateOpen()) return;
  const component = state.structuralComponents?.[index];
  if (!component) return;
  const alreadyRolled = Boolean(component.rolled);
  if (alreadyRolled) {
    if (!buildIsComplete() || rerollsRemaining() <= 0) return;
    state.rerollsUsed = Math.min(startingRerolls(), numberValue(state.rerollsUsed) + 1);
    state.glory = Math.max(1, 1 + rerollsRemaining());
  }
  const result = rollStructuralDice(component.dice);
  if (!result) return;
  component.rolled = true;
  component.rollResult = result.label;
  component.rollTotal = result.total;
  field("rerollsUsed").value = state.rerollsUsed;
  field("glory").value = state.glory;
  reconcileStructuralComponents();
  render(true, true);
}

function rollStructuralDice(dice) {
  const match = String(dice || "").toUpperCase().match(/^(\d+)D(\d+)$/);
  if (!match) return null;
  const count = Number(match[1]);
  const sides = Number(match[2]);
  const rolls = Array.from({ length: count }, () => rollDie(sides));
  return {
    total: rolls.reduce((sum, roll) => sum + roll, 0),
    label: `${dice}: ${rolls.join(", ")}`
  };
}

function optionCostValue(type, fieldName, cost, item = {}) {
  if (cost === undefined) return undefined;
  if (type === "transformations" && fieldName === "name") return cost;
  if (type === "powers" && fieldName === "name") return scaleCostForClass(cost, purchaseClassValue(item.purchaseClass));
  if (type === "powerApplications" && fieldName === "power") return scaleCostForClass(cost, purchaseClassValue(item.purchaseClass));
  if (type === "armors" && fieldName === "name") return scaleCostForClass(cost, purchaseClassValue(item.purchaseClass));
  if (type === "armorApplications" && fieldName === "armor") return scaleCostForClass(cost, purchaseClassValue(item.purchaseClass));
  if (type === "shields" && fieldName === "name") return scaleCostForClass(cost, purchaseClassValue(item.purchaseClass));
  if (type === "weapons" && fieldName === "modifiers") return scaleCostForClass(cost, purchaseClassValue(item.purchaseClass));
  return cost;
}

function rollChangingField(type, fieldName) {
  if (type === "transformations") return ["name", "mode"].includes(fieldName);
  if (type === "powers") return ["level", "name", "dice"].includes(fieldName);
  if (type === "weapons") return ["category", "name", "modifiers"].includes(fieldName);
  if (type === "equipment") return ["name"].includes(fieldName);
  if (type === "bodyFeatures") return ["name"].includes(fieldName);
  if (type === "experience") return ["name"].includes(fieldName);
  return false;
}

function clearRowRoll(row) {
  row.dataset.rolled = "false";
  row.dataset.rollResult = "";
}

function refreshTransformationModePicker(row, name) {
  const modeSelect = row.querySelector('[data-field="mode"]');
  if (modeSelect) {
    const options = transformationRuleModeOptionsForItem({ name });
    replaceSelectOptions(modeSelect, options);
    const firstMode = options[0]?.[2] ?? options[0]?.[0] ?? "";
    if (![...modeSelect.options].some((option) => option.value === modeSelect.value)) modeSelect.value = firstMode;
    if (firstMode && !transformationRuleModesForName(name).includes(modeSelect.value)) modeSelect.value = firstMode;
  }
  updateTransformationConditionalFields(row);
}

function updateTransformationRow(row) {
  const index = numberValue(row.dataset.index);
  const values = readRowValues(row, "transformations");
  if (state.transformations?.[index]) state.transformations[index] = values;
  updateTransformationConditionalFields(row);
  reconcileStructuralComponents();
  refreshTransformationDependentPickers();
  renderStructuralComponents();
  renderTotals();
}

function refreshTransformationDependentPickers() {
  document.querySelectorAll('[data-type="powers"] [data-field="mode"], [data-type="armors"] [data-field="mode"]').forEach((select) => {
    replaceSelectOptions(select, powerModeOptionsForItem({ mode: select.value }));
  });
  document.querySelectorAll('[data-type="powerApplications"]').forEach((row) => {
    const targetType = row.querySelector('[data-field="targetType"]')?.value || "shields";
    if (targetType === "structuralComponents") {
      refreshPartPicker(row, targetType);
      updatePowerApplicationRowCost(row);
    }
  });
  document.querySelectorAll('[data-type="armorApplications"]').forEach((row) => {
    const targetType = row.querySelector('[data-field="targetType"]')?.value || "shields";
    if (targetType === "structuralComponents") {
      refreshPartPicker(row, targetType);
      updateArmorApplicationRowCost(row);
    }
  });
}

function updateTransformationConditionalFields(row) {
  const name = canonicalTransformationName(row.querySelector('[data-field="name"]')?.value || "");
  const descriptorCount = transformationDescriptorCount(name);
  const labels = transformationDescriptorLabels(name);
  setRowFieldLabel(row, "description", labels[0] || "Description");
  setRowFieldLabel(row, "description2", labels[1] || "Description 2");
  setRowFieldLabel(row, "description3", labels[2] || "Description 3");
  setRowFieldHidden(row, "description", descriptorCount < 1);
  setRowFieldHidden(row, "description2", descriptorCount < 2);
  setRowFieldHidden(row, "description3", descriptorCount < 3);
}

function transformationDescriptorCount(name) {
  if (name === "Split I" || name === "Split II") return 2;
  if (name === "Split III") return 3;
  if (name === "Pretender Shell II") return 2;
  return 1;
}

function transformationDescriptorLabels(name) {
  if (name === "Split I" || name === "Split II") return [`${name} A Description`, `${name} B Description`];
  if (name === "Split III") return ["Split III A Description", "Split III B Description", "Split III C Description"];
  if (name === "Pretender Shell I") return ["Shell Description"];
  if (name === "Pretender Shell II") return ["Shell Description", "Combined Mode Description"];
  return ["Description"];
}

function setRowFieldLabel(row, fieldName, text) {
  const wrapper = row.querySelector(`[data-field-wrap="${fieldName}"]`);
  if (!wrapper) return;
  const textNode = [...wrapper.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
  if (textNode) {
    textNode.nodeValue = text;
  } else {
    wrapper.insertBefore(document.createTextNode(text), wrapper.firstChild);
  }
}

function weaponNeedsForcedRecalc(fieldName, value, row) {
  if (fieldName === "name" && value === "Twin Nebulan") return true;
  if (["twinA", "twinB"].includes(fieldName)) {
    return row.querySelector('[data-field="name"]')?.value === "Twin Nebulan";
  }
  return false;
}

function refreshShieldFields(row) {
  updateShieldRowCost(row);
}

function refreshWeaponPicker(row, category) {
  const weaponSelect = row.querySelector('[data-field="name"]');
  const modifierGroup = row.querySelector('[data-field="modifiers"]');
  const purchaseClass = row.querySelector('[data-field="purchaseClass"]')?.value;
  if (weaponSelect) replaceSelectOptions(weaponSelect, weaponOptionsForItem({ category, purchaseClass }));
  if (modifierGroup) replaceCheckboxOptions(modifierGroup, weaponModOptionsForItem({ category, purchaseClass }), [], "weapons", "modifiers", { purchaseClass });
  refreshWeaponDiscPicker(row);
  const weapon = findWeapon(category, weaponSelect?.value);
  const damageInput = row.querySelector('[data-field="damage"]');
  const quantityInput = row.querySelector('[data-field="quantity"]');
  if (damageInput) damageInput.value = weapon.baseDamage;
  if (quantityInput) quantityInput.value = quantityInput.value || "1";
  updateWeaponRowCost(row);
  updateWeaponConditionalFields(row);
}

function refreshWeaponClassDisplays(row) {
  const category = row.querySelector('[data-field="category"]')?.value || "Shooting";
  const purchaseClass = row.querySelector('[data-field="purchaseClass"]')?.value;
  const weaponSelect = row.querySelector('[data-field="name"]');
  const modifierGroup = row.querySelector('[data-field="modifiers"]');
  const selectedWeapon = weaponSelect?.value;
  const selectedModifiers = [...row.querySelectorAll('[data-field="modifiers"] input:checked')].map((checkbox) => checkbox.value);
  if (weaponSelect) {
    replaceSelectOptions(weaponSelect, weaponOptionsForItem({ category, purchaseClass }));
    if ([...weaponSelect.options].some((option) => option.value === selectedWeapon)) weaponSelect.value = selectedWeapon;
  }
  if (modifierGroup) {
    replaceCheckboxOptions(modifierGroup, weaponModOptionsForItem({ category, purchaseClass }), selectedModifiers, "weapons", "modifiers", { purchaseClass });
  }
  updateWeaponRowCost(row);
}

function buildCheckboxGroup(type, spec, item, row) {
  const group = document.createElement("div");
  group.className = "checkbox-grid";
  group.dataset.field = spec.fieldName;
  const selected = new Set(normalizeModifierNames(item.modifiers, item.modifier));
  const isTwinNebulanModifiers = type === "weapons" && spec.fieldName === "modifiers" && item.name === "Twin Nebulan";
  const optionList = isTwinNebulanModifiers
    ? [...selected].map((name) => [name, undefined, name])
    : typeof spec.options === "function" ? spec.options(item) : spec.options;
  replaceCheckboxOptions(group, optionList, selected, type, spec.fieldName, { ...item, readOnly: isTwinNebulanModifiers });
  group.addEventListener("change", () => {
    if (type === "weapons") {
      clearRowRoll(row);
      updateWeaponRowCost(row);
      refreshWeaponDiscPicker(row);
      refreshRowRollControls(row, type, Number(row.dataset.index), true);
      syncFromForm();
    }
  });
  return group;
}

function replaceCheckboxOptions(group, options, selected, type = "", fieldName = "", item = {}) {
  const selectedSet = selected instanceof Set ? selected : new Set(selected || []);
  const readOnly = Boolean(item.readOnly);
  const visibleOptions = readOnly
    ? options.filter(([, , value]) => selectedSet.has(value))
    : options;
  group.classList.toggle("checkbox-grid-readonly", readOnly);
  if (readOnly && !visibleOptions.length) {
    const empty = document.createElement("div");
    empty.className = "checkbox-option readonly-empty";
    empty.textContent = "No inherited modifiers";
    group.replaceChildren(empty);
    return;
  }
  group.replaceChildren(...visibleOptions.map(([labelText, cost, value, dice]) => {
    const optionCost = optionCostValue(type, fieldName, cost, item);
    const label = document.createElement("label");
    label.className = readOnly ? "checkbox-option readonly-option" : "checkbox-option";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = value ?? labelText;
    input.dataset.cost = optionCost ?? "";
    input.dataset.dice = dice ?? "";
    input.checked = selectedSet.has(input.value);
    input.disabled = readOnly;
    const span = document.createElement("span");
    span.textContent = readOnly || optionCost === undefined ? labelText : `${labelText} (${optionCost})`;
    label.append(input, span);
    return label;
  }));
}

function replaceSelectOptions(select, options) {
  const previousValue = select.value;
  select.replaceChildren(...options.map(([labelText, cost, value, dice, disabled]) => {
    const option = document.createElement("option");
    option.value = value ?? labelText;
    option.textContent = cost === undefined ? labelText : `${labelText} (${cost})`;
    option.dataset.cost = cost ?? "";
    option.dataset.dice = dice ?? "";
    option.disabled = Boolean(disabled);
    if (disabled) option.className = "option-unavailable";
    return option;
  }));
  if ([...select.options].some((option) => option.value === previousValue)) select.value = previousValue;
}

function updateWeaponRowCost(row) {
  const values = readRowValues(row, "weapons");
  for (const [key, value] of Object.entries(values)) {
    const input = row.querySelector(`[data-field="${key}"]`);
    if (input) input.value = value;
  }
  refreshWeaponModifierDisplay(row, values);
  refreshTwinTargetmasterPickers(row);
  updateWeaponConditionalFields(row);
  markPurchaseClassLimit(row, values.purchaseClass);
  markWeaponDamageLimit(row, values);
}

function refreshWeaponModifierDisplay(row, values) {
  const group = row.querySelector('[data-field="modifiers"]');
  if (!group) return;
  if (values.name === "Twin Nebulan") {
    const inherited = normalizeModifierNames(values.modifiers, values.modifier);
    replaceCheckboxOptions(
      group,
      inherited.map((name) => [name, undefined, name]),
      inherited,
      "weapons",
      "modifiers",
      { ...values, readOnly: true }
    );
    return;
  }
  if (group.classList.contains("checkbox-grid-readonly")) {
    replaceCheckboxOptions(group, weaponModOptionsForItem(values), values.modifiers || [], "weapons", "modifiers", values);
  }
}

function markPurchaseClassLimit(row, purchaseClass) {
  const input = row.querySelector('[data-field="purchaseClass"]');
  if (!input) return;
  const exceeded = !purchaseClassAllowed(purchaseClass);
  input.classList.toggle("stat-limit-exceeded", exceeded);
  input.toggleAttribute("aria-invalid", exceeded);
  const characterClass = numberValue(state.sizeClass) || 3;
  input.title = exceeded ? `Must be within 1 class of Size Class ${characterClass}` : "";
}

function markWeaponDamageLimit(row, values) {
  const input = row.querySelector('[data-field="damage"]');
  if (!input) return;
  if (values.name === "Twin Nebulan") {
    input.min = "0";
    input.removeAttribute("max");
    input.classList.remove("stat-limit-exceeded");
    input.title = "Twin Nebulan damage is calculated from the selected Targetmasters.";
    updateNumberSpinner(input);
    return;
  }
  const weapon = findWeapon(values.category, values.name);
  const minDamage = weaponBaseDamageForClass(weapon.baseDamage, values.purchaseClass);
  const maxDamage = weaponMaxDamageForClass(weapon.maxDamage, values.purchaseClass);
  input.min = String(minDamage);
  input.max = String(maxDamage);
  input.classList.toggle("stat-limit-exceeded", numberValue(input.value) > maxDamage);
  input.title = `Class ${values.purchaseClass} maximum damage: ${maxDamage}`;
  updateNumberSpinner(input);
}

function refreshWeaponDiscPicker(row) {
  const select = row.querySelector('[data-field="discPower"]');
  if (!select) return;
  const modifiers = [...row.querySelectorAll('[data-field="modifiers"] input:checked')].map((checkbox) => checkbox.value);
  const item = {
    name: row.querySelector('[data-field="name"]')?.value || "",
    purchaseClass: row.querySelector('[data-field="purchaseClass"]')?.value || state.sizeClass,
    modifiers,
    twinA: row.querySelector('[data-field="twinA"]')?.value || "",
    twinB: row.querySelector('[data-field="twinB"]')?.value || ""
  };
  replaceSelectOptions(select, weaponDiscOptionsForItem(item));
}

function refreshTwinTargetmasterPickers(row) {
  const values = {
    index: numberValue(row.dataset.index),
    name: row.querySelector('[data-field="name"]')?.value || "",
    twinA: row.querySelector('[data-field="twinA"]')?.value || "",
    twinB: row.querySelector('[data-field="twinB"]')?.value || ""
  };
  ["twinA", "twinB"].forEach((fieldName) => {
    const select = row.querySelector(`[data-field="${fieldName}"]`);
    if (!select) return;
    replaceSelectOptions(select, twinTargetmasterOptionsForItem(values, fieldName));
  });
}

function updateWeaponConditionalFields(row) {
  const weaponName = row.querySelector('[data-field="name"]')?.value || "";
  setRowFieldHidden(row, "targetmasterName", weaponName !== "Targetmaster");
  setRowFieldHidden(row, "twinA", weaponName !== "Twin Nebulan");
  setRowFieldHidden(row, "twinB", weaponName !== "Twin Nebulan");
  const purchaseClass = row.querySelector('[data-field="purchaseClass"]');
  if (purchaseClass) {
    purchaseClass.disabled = weaponName === "Twin Nebulan";
    purchaseClass.title = weaponName === "Twin Nebulan" ? "Twin Nebulan Class is derived from the selected Targetmasters." : "";
  }
}

function setRowFieldHidden(row, fieldName, hidden) {
  const wrapper = row.querySelector(`[data-field-wrap="${fieldName}"]`);
  if (!wrapper) return;
  wrapper.hidden = hidden;
}

function refreshRowRollControls(row, type, index, canRoll, values = readRowValues(row, type)) {
  row.querySelectorAll(".roll-status, .roll-button, .abandon-rerolls").forEach((element) => element.remove());
  if (!canRoll) return;
  const removeButton = row.querySelector(".remove-row");
  if (!removeButton) return;
  const actionContainer = removeButton.parentNode || row;
  if (values.rollResult || rollIsRequired(type, values, index)) {
    const status = document.createElement("span");
    status.className = values.rolled ? "roll-status rolled" : "roll-status";
    status.textContent = values.rollResult ? `Result: ${values.rollResult}` : "Not rolled";
    actionContainer.insertBefore(status, removeButton);
  }
  if (type === "powers" && powerRerollsRemaining(values) > 0) {
    const abandon = document.createElement("button");
    abandon.type = "button";
    abandon.className = "abandon-rerolls";
    abandon.textContent = "Abandon Additional Rerolls";
    abandon.title = "Keep the current result and forfeit unused rerolls without an LF refund.";
    abandon.disabled = finalizedPowerLocked(values);
    abandon.onclick = () => abandonPowerRerolls(index);
    actionContainer.insertBefore(abandon, removeButton);
  }
  if (rollIsRequired(type, values, index)) {
    actionContainer.insertBefore(buildRollButton(type, values, index), removeButton);
  }
}

function buildRollButton(type, item, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = rollButtonClass(item, type);
  button.textContent = rollButtonLabel(item, type);
  button.title = rollButtonTitle(item, type);
  button.disabled = rollButtonDisabled(item, type);
  button.addEventListener("click", () => rollItem(type, index));
  return button;
}

function powerRerollPurchase(item) {
  if (!item?.advancementPurchased || !item.advancementSource) return null;
  return (state.advancements || []).find(purchase => purchase.purchased && purchase.name === "New Power" && purchase.effectId === item.advancementSource) || null;
}

function powerRerollsRemaining(item) {
  const purchase = powerRerollPurchase(item);
  return purchase && !purchase.additionalRerollsAbandoned ? Math.max(0, numberValue(purchase.additionalRerolls) - numberValue(purchase.additionalRerollsUsed)) : 0;
}

function canUsePowerReroll(type, item) {
  return type === "powers" && state.characterCompleted && item?.rolled && powerRerollsRemaining(item) > 0;
}

function rollButtonClass(item, type) {
  if (canUsePowerReroll(type, item)) return "roll-button rolled";
  if (item.rolled && rerollsRemaining() <= 0) return "roll-button spent";
  if (item.rolled) return "roll-button rolled";
  return "roll-button";
}

function rollButtonLabel(item, type) {
  if (canUsePowerReroll(type, item)) return `Reroll (${powerRerollsRemaining(item)} for this power)`;
  if (item.rolled && rerollsRemaining() <= 0) return "Locked";
  if (item.rolled) return "Reroll";
  return "Roll";
}

function initialAdvancementPowerRoll(type, item) {
  return type === "powers" && Boolean(state.characterCompleted && item?.advancementPurchased && !item.rolled);
}

function rollButtonTitle(item, type) {
  if (canUsePowerReroll(type, item)) return "Spend one purchased reroll for this power only.";
  if (initialAdvancementPowerRoll(type, item)) return "Roll this LF-purchased power. Its first roll does not spend a reroll.";
  const blocker = rollGateBlocker();
  if (blocker) return blocker;
  if (!item.rolled) return "Roll this creation value.";
  if (!buildIsComplete()) return "Rerolls unlock once all required creation rolls are finished.";
  if (rerollsRemaining() <= 0) return "No rerolls remain.";
  return "Reroll this value and spend 1 reroll.";
}

function rollButtonDisabled(item, type) {
  if (state.finalizedAt && (type !== "powers" || finalizedPowerLocked(item))) return true;
  if (canUsePowerReroll(type, item)) return false;
  if (initialAdvancementPowerRoll(type, item)) return false;
  if (!rollGateOpen()) return true;
  if (!item.rolled) return false;
  return !buildIsComplete() || rerollsRemaining() <= 0;
}

function rollIsRequired(type, item, index) {
  if (type === "transformations") return index === 0 || state.transformations?.[0] === item;
  if (type === "powers") return item.dice && item.dice !== "N/A" && mechanicMultiplierPercent(item.dice) === null;
  if (type === "weapons") return Boolean(item.payDice);
  if (type === "equipment") return Boolean(item.rollDice);
  if (type === "bodyFeatures") return Boolean(item.rollDice);
  if (type === "experience") return Boolean(item.rollDice);
  return false;
}

function rollItem(type, index) {
  if (state.finalizedAt && (type !== "powers" || finalizedPowerLocked(state.powers?.[index]))) return;
  collectRows();
  const item = state[type]?.[index];
  const usePowerReroll = canUsePowerReroll(type, item);
  if (!item || (!initialAdvancementPowerRoll(type, item) && !usePowerReroll && !rollGateOpen())) return;
  const alreadyRolled = Boolean(item.rolled);
  if (alreadyRolled && !usePowerReroll) {
    if (!buildIsComplete() || rerollsRemaining() <= 0) return;
    state.rerollsUsed = Math.min(startingRerolls(), numberValue(state.rerollsUsed) + 1);
    state.glory = Math.max(1, 1 + rerollsRemaining());
  }

  const result = type === "transformations" ? rollTransformation(index) : type === "weapons" ? rollWeapon(item) : type === "equipment" ? rollEquipment(item) : type === "bodyFeatures" ? rollBodyFeature(item) : type === "experience" ? rollExperience(item) : rollPower(item);
  if (!result) return;
  if (usePowerReroll) {
    const purchase = powerRerollPurchase(item);
    purchase.additionalRerollsUsed = numberValue(purchase.additionalRerollsUsed) + 1;
  }
  item.rolled = true;
  item.rollResult = result.label;
  if (result.percent !== undefined) {
    item.percent = result.percent;
    if (type === "powers" || type === "transformations") item.basePercent = result.percent;
  }
  if (result.payCost !== undefined) item.payCost = result.payCost;
  if (result.modifierPayCosts !== undefined) item.modifierPayCosts = result.modifierPayCosts;
  if (result.parts !== undefined) item.payCost = result.parts;
  if (result.result !== undefined) item.result = result.result;
  field("rerollsUsed").value = state.rerollsUsed;
  field("glory").value = state.glory;
  document.activeElement?.blur();
  render();
  if (state.campaign) saveCurrent();
}

function rollTransformation(index) {
  const die = rollDie(10);
  const percent = Math.max(0, 80 + die);
  return { percent, label: `1D10 ${die}` };
}

function rollPower(item) {
  const parsed = parsePowerDice(item.dice);
  if (!parsed) return null;
  return parsed;
}

function rollWeapon(item) {
  const parts = weaponPayRollParts(item);
  if (parts.length) {
    const rolls = parts.map((part) => ({ ...part, roll: parsePayDice(part.dice) })).filter((part) => part.roll);
    if (rolls.length !== parts.length) return null;
    return {
      payCost: rolls.reduce((sum, part) => sum + numberValue(part.roll.payCost), 0),
      modifierPayCosts: Object.fromEntries(rolls.filter((part) => part.kind === "modifier").map((part) => [part.name, part.roll.payCost])),
      label: rolls.map((part) => `${part.name}: ${part.roll.label}`).join(" + ")
    };
  }
  const parsed = parsePayDice(item.payDice);
  if (!parsed) return null;
  return parsed;
}

function weaponPayRollParts(item) {
  const weapon = findWeapon(item.category, item.name);
  const parts = [];
  if (weapon.payDice) parts.push({ kind: "weapon", name: weapon.name, dice: weapon.payDice });
  normalizeModifierNames(item.modifiers, item.modifier)
    .map((name) => findWeaponMod(item.category, name))
    .filter((modifier) => modifier.name !== "None" && modifier.payDice)
    .forEach((modifier) => parts.push({ kind: "modifier", name: modifier.name, dice: modifier.payDice }));
  return parts;
}

function rollEquipment(item) {
  const dice = item.rollDice || item.dice || item.payDice;
  const parsed = dice === "1D100" ? parsePartsDice(dice) : parsePayDice(dice);
  if (!parsed) return null;
  return parsed;
}

function rollBodyFeature(item) {
  if (item.rollDice === "2D20") {
    const first = rollDie(20);
    const second = rollDie(20);
    const total = first + second;
    return { result: `${total} structural pts`, label: `2D20: ${first}, ${second}` };
  }
  return parsePayDice(item.rollDice);
}

function rollExperience(item) {
  if (item.rollDice === "2D10") {
    const first = rollDie(10);
    const second = rollDie(10);
    const high = Math.max(first, second) * 10;
    const low = Math.min(first, second) * 10;
    return { result: `${high}% / ${low}%`, label: `2D10: ${first}, ${second}` };
  }
  return parsePayDice(item.rollDice);
}

function parsePartsDice(dice) {
  const roll = rollDie(100);
  return { parts: `${roll}%`, label: `${dice}: ${roll}%` };
}

function parsePowerDice(dice) {
  const normalized = String(dice).replace(/\s+/g, " ").toUpperCase();
  const percentMatch = normalized.match(/^1D(\d+)\s*\/\s*1D10$/);
  if (percentMatch) {
    const tens = rollDie(Number(percentMatch[1]));
    const onesRoll = rollDie(10);
    const ones = onesRoll === 10 ? 0 : onesRoll;
    return { percent: tens * 10 + ones, label: `${dice}: ${tens}, ${onesRoll}` };
  }
  const crMatch = normalized.match(/^CR\s+1D(\d+)$/);
  if (crMatch) {
    const roll = rollDie(Number(crMatch[1]));
    return { percent: roll, label: `${dice}: ${roll}` };
  }
  const multiplierMatch = normalized.match(/^M\. A\. X\s*(\d+)$/);
  if (multiplierMatch) {
    const percent = mechanicMultiplierPercent(dice);
    return { percent, label: `${dice}: ${percent}%` };
  }
  const singleMatch = normalized.match(/^1D(\d+)$/);
  if (singleMatch) {
    const roll = rollDie(Number(singleMatch[1]));
    return { percent: roll, label: `${dice}: ${roll}` };
  }
  return null;
}

function parsePayDice(dice) {
  const parts = String(dice).split("+").map((part) => part.trim()).filter(Boolean);
  if (parts.length > 1) {
    const rolls = parts.map(parseSinglePayDice).filter(Boolean);
    if (rolls.length !== parts.length) return null;
    return {
      payCost: rolls.reduce((sum, roll) => sum + roll.payCost, 0),
      label: rolls.map((roll) => roll.label).join(" + ")
    };
  }
  return parseSinglePayDice(dice);
}

function parseSinglePayDice(dice) {
  const normalized = String(dice).replace(/\s+/g, "").toUpperCase();
  const singleMatch = normalized.match(/^1D(\d+)$/);
  if (singleMatch) {
    const roll = rollDie(Number(singleMatch[1]));
    return { payCost: roll, label: `${dice}: ${roll}` };
  }
  const multiMatch = normalized.match(/^(\d+)D(\d+)$/);
  if (multiMatch) {
    const count = Number(multiMatch[1]);
    const sides = Number(multiMatch[2]);
    const rolls = Array.from({ length: count }, () => rollDie(sides));
    return { payCost: rolls.reduce((sum, roll) => sum + roll, 0), label: `${dice}: ${rolls.join(", ")}` };
  }
  return null;
}

function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

function rerollsRemaining() {
  return Math.max(0, startingRerolls() - numberValue(state.rerollsUsed));
}

function buildIsComplete() {
  return rollGateOpen() && requiredRollsComplete();
}

function rollGateOpen() {
  return rollGateBlocker() === "";
}

function rollGateBlocker() {
  const calc = calculations();
  if (calc.remaining !== 0) return `Rolls unlock when remaining Creation Points are 0. Current remaining: ${calc.remaining}.`;
  if (!state.characterCompleted) return "Rolls unlock once Character Complete is checked.";
  return "";
}

function requiredRollsComplete() {
  const listRollsComplete = ["transformations", "powers", "weapons", "equipment", "bodyFeatures", "experience"].every((type) =>
    (state[type] || []).every((item, index) => !rollIsRequired(type, item, index) || item.rolled)
  );
  const structuralRollsComplete = (state.structuralComponents || []).every((component) => !component.dice || component.rolled);
  return listRollsComplete && structuralRollsComplete;
}

function refreshPowerPicker(row, level) {
  const powerSelect = row.querySelector('[data-field="name"]');
  if (!powerSelect) return;
  const purchaseClass = purchaseClassValue(row.querySelector('[data-field="purchaseClass"]')?.value);
  const options = powerOptionsForItem({ level });
  powerSelect.replaceChildren(...options.map(([labelText, cost, value, dice]) => {
    const optionCost = scaleCostForClass(cost, purchaseClass);
    const option = document.createElement("option");
    option.value = value ?? labelText;
    option.textContent = cost === undefined ? labelText : `${labelText} (${optionCost})`;
    option.dataset.cost = optionCost ?? "";
    option.dataset.dice = dice ?? "";
    return option;
  }));
  const selected = powerSelect.selectedOptions[0];
  const diceInput = row.querySelector('[data-field="dice"]');
  const costInput = row.querySelector('[data-field="cost"]');
  if (selected && diceInput) diceInput.value = selected.dataset.dice || "";
  if (selected && costInput) costInput.value = selected.dataset.cost || "0";
}

function refreshPowerApplicationPicker(row, level) {
  const powerSelect = row.querySelector('[data-field="power"]');
  if (!powerSelect) return;
  const purchaseClass = purchaseClassValue(row.querySelector('[data-field="purchaseClass"]')?.value);
  const options = powerApplicationOptionsForItem({ level });
  powerSelect.replaceChildren(...options.map(([labelText, cost, value, dice]) => {
    const optionCost = scaleCostForClass(cost, purchaseClass);
    const option = document.createElement("option");
    option.value = value ?? labelText;
    option.textContent = cost === undefined ? labelText : `${labelText} (${optionCost})`;
    option.dataset.cost = optionCost ?? "";
    option.dataset.dice = dice ?? "";
    return option;
  }));
  const selected = powerSelect.selectedOptions[0];
  const diceInput = row.querySelector('[data-field="dice"]');
  const baseCostInput = row.querySelector('[data-field="baseCost"]');
  if (selected && diceInput) diceInput.value = selected.dataset.dice || "";
  if (selected && baseCostInput) baseCostInput.value = selected.dataset.cost || "0";
}

function addRow(type) {
  if (state.finalizedAt && type !== "advancements") return;
  if (type === "advancements" && !state.characterCompleted) return;
  if (type !== "advancements" && creationEditingLocked()) return;
  collectRows();
  if (type === "advancements") unlockAdvancement(false);
  const defaults = {
    transformations: { name: "Standard", mode: "A", percent: "", cost: 25 },
    bonuses: { name: "", tier: "Standard", value: 1, mode: "R", cost: 50 },
    minuses: { name: "", tier: "Standard", value: 1, cost: 30 },
    powers: { purchaseClass: String(numberValue(state.sizeClass) || 3), level: "I", name: "2 to 1 Attack Ratio (W/ 1 Weapon)", dice: "1D6 / 1D10", mode: "R", percent: "", cost: 200 },
    powerApplications: { purchaseClass: String(numberValue(state.sizeClass) || 3), level: "I", power: "2 to 1 Attack Ratio (W/ 1 Weapon)", dice: "1D6 / 1D10", targetType: "shields", target: "", possessed: "No", baseCost: 200, cost: 50 },
    armors: { purchaseClass: String(numberValue(state.sizeClass) || 3), name: "Standard Discombobulator I", discPower: "Acid", mode: "R", rating: "", cost: 40 },
    armorApplications: { purchaseClass: String(numberValue(state.sizeClass) || 3), armor: "Standard Discombobulator I", discPower: "Acid", targetType: "shields", target: "", possessed: "No", baseCost: 40, cost: 10 },
    shields: { purchaseClass: String(numberValue(state.sizeClass) || 3), name: "Energy / Force", kind: "Energy", dc: 0, ac: 0, sr: 0, payCost: "1 Energon per 4 DC + 1 Energon per SR", cost: 300 },
    weapons: { purchaseClass: String(numberValue(state.sizeClass) || 3), category: "Shooting", name: "Blaster", mode: "R", damage: 12, quantity: 1, modifiers: [], discPower: "", payCost: "", cost: 180 },
    equipment: { name: "Aiming Visor", mode: "R", quantity: 1, extension: "None", requirement: "None", payCost: "", cost: 100 },
    bodyFeatures: { name: "+1 Class Struc. Stat Max", quantity: 1, restriction: "Max. of 1", result: "", cost: 350 },
    experience: { name: "% Increase Mechanic Ability", target: "", amount: 1, restriction: "Max. 10", result: "", cost: 75 },
    advancements: { name: "Acquiring a Language", target: "", amount: 1, restriction: "100 Lifeforce", lfCost: 100 }
  };
  state[type].push(defaults[type]);
  render();
}

function unlockAdvancement(shouldRender = true) {
  if (!state.characterCompleted) return;
  collectRows();
  state.advancementUnlocked = true;
  state.rerollsUsed = Math.min(startingRerolls(), numberValue(state.rerollsUsed));
  if (!state.campaign) state.glory = Math.max(1, 1 + rerollsRemaining());
  if (form?.elements?.rerollsUsed) form.elements.rerollsUsed.value = state.rerollsUsed;
  if (form?.elements?.glory) form.elements.glory.value = state.glory;
  if (shouldRender) render(true, true);
}

function setTab(name) {
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === name));
  document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === name));
}

function calculations() {
  const size = RULES.sizes[state.sizeClass] || RULES.sizes[3];
  const sizeClass = numberValue(state.sizeClass) || 3;
  const structuralMaxClass = Math.min(8, sizeClass + (bodyFeaturePurchased("+1 Class Struc. Stat Max") ? 1 : 0));
  const structureLimits = RULES.structuralClasses[structuralMaxClass] || RULES.structuralClasses[sizeClass] || RULES.structuralClasses[3];
  const strengthClass = Math.min(8, sizeClass + (bodyFeaturePurchased("Strength Class Increase") ? 1 : 0));
  const baseBudget = numberValue(state.customBudget) || size.budget;
  const budget = baseBudget + (state.extraCpEnabled ? numberValue(state.extraCreationPoints) : 0);
  const major = numberValue(state.major);
  const moderate = numberValue(state.moderate);
  const minor = numberValue(state.minor);
  const creationStructure = creationStructuralValues();
  const structureCost = creationStructure.major * 3 + creationStructure.moderate + creationStructure.minor;
  const maxEnergon = major + moderate + minor;
  const normalEnergon = Math.ceil(maxEnergon / 2);
  const lifeforceSpent = advancementLifeforceSpent();
  const lifeforceTotal = numberValue(state.lifeforce) + experienceLifeforce() - lifeforceSpent;
  const mentalTotal = numberValue(state.intelligence) + numberValue(state.willpower) + numberValue(state.morale);
  const effectiveInt = effectiveIntelligence();
  const effectiveWill = effectiveWillpower();
  const effectiveMor = effectiveMorale();
  const baseCloseCombat = numberValue(state.closeCombatLevel);
  const baseRangedCombat = numberValue(state.rangedCombatLevel);
  const effectiveCloseCombat = baseCloseCombat + experienceAmount("Close Combat Level");
  const effectiveRangedCombat = baseRangedCombat + experienceAmount("Ranged Combat Level");
  const combatLevelTotal = baseCloseCombat + baseRangedCombat;
  const totalRerolls = startingRerolls();
  const itemSpend = ["transformations", "bonuses", "powers", "powerApplications", "armors", "armorApplications", "shields", "weapons", "equipment", "bodyFeatures", "structuralComponents", "experience"]
    .flatMap((key) => state[key] || [])
    .reduce((sum, item) => sum + creationSpendCost(item), 0);
  const minusCredit = (state.minuses || []).reduce((sum, item) => sum + numberValue(item.cost), 0);
  const spent = structureCost + itemSpend - minusCredit;
  const rerollsLeft = Math.max(0, totalRerolls - numberValue(state.rerollsUsed));
  const warnings = [];

  if (mentalTotal !== 9) warnings.push(["bad", "Mental attributes must total 9 starting points."]);
  if ([state.intelligence, state.willpower, state.morale].some((value) => numberValue(value) < 1)) warnings.push(["bad", "Intelligence, Willpower, and Morale each need at least 1 point."]);
  if (combatLevelTotal !== 6) warnings.push(["bad", "Close and Ranged Combat Levels must spend exactly 6 starting points."]);
  if ([state.closeCombatLevel, state.rangedCombatLevel].some((value) => numberValue(value) < 0)) warnings.push(["bad", "Combat Levels cannot be below 0."]);
  if (major < size.standard[0] || moderate < size.standard[1] || minor < size.standard[2]) warnings.push(["bad", "Structural stats are below the standard minimum for this size class."]);
  if (structureLimits.max && (major > structureLimits.max[0] || moderate > structureLimits.max[1] || minor > structureLimits.max[2])) warnings.push(["bad", "Structural stats exceed the maximum for this size class."]);
  const invalidPurchaseClasses = ["powers", "powerApplications", "armors", "armorApplications", "shields", "weapons"].some((key) =>
    (state[key] || []).some((item) => !purchaseClassAllowed(item.purchaseClass))
  );
  if (invalidPurchaseClasses) warnings.push(["bad", "Powers, weapons, shields, and armors must be within 1 class of the character's Size Class."]);
  if ((state.transformations || []).length === 0) warnings.push(["bad", "Characters normally need at least one transformation unless the GM allows Actionmasters."]);
  if (spent > budget) warnings.push(["bad", "Creation Point spend is over budget."]);
  if (numberValue(state.rerollsUsed) > totalRerolls) warnings.push(["bad", "Rerolls used cannot exceed available rerolls."]);
  if (experienceAmount("Known Language") > effectiveInt) warnings.push(["bad", "Known Language purchases cannot exceed Intelligence level."]);
  if ((state.weapons || []).some((item) => item.name === "Twin Nebulan" && twinNebulanSources(item).length < 2)) warnings.push(["bad", "Twin Nebulan requires two purchased Targetmasters."]);
  if ((state.weapons || []).some((item) => item.name === "Twin Nebulan" && twinNebulanDiscInfo(item).classMismatch)) warnings.push(["bad", "Twin Nebulan Targetmasters must be the same Class."]);
  if (!moraleWeaknessSatisfied()) warnings.push(["bad", "Morale Weakness is required unless No Moral Weakness is purchased in Experience."]);
  if (remainingValue(spent, budget) === 0 && !state.characterCompleted) warnings.push(["warn", "Check Character Complete to unlock creation rolls."]);
  if (!requiredRollsComplete()) warnings.push(["warn", "Required creation rolls are not all finished yet."]);
  if (lifeforceTotal < 0) warnings.push(["bad", "Lifeforce advancement spending exceeds available Lifeforce."]);
  if ((state.minuses || []).reduce((sum, item) => sum + Math.abs(numberValue(item.value)), 0) > 5) warnings.push(["warn", "Only 5 total points of minuses can grant Creation Point credit."]);

  return {
    budget,
    structureCost,
    maxEnergon,
    normalEnergon,
    mentalTotal,
    combatLevelTotal,
    intelligence: effectiveInt,
    willpower: effectiveWill,
    morale: effectiveMor,
    mechanic: effectiveMechanicAbility(),
    burn: effectiveWill * 2 + effectiveMor + experienceAmount("Permanent Burn Point"),
    closeCombat: effectiveCloseCombat,
    rangedCombat: effectiveRangedCombat,
    lifeforceTotal,
    lifeforceSpent,
    impression: experienceAmount("Impression Point"),
    knownLanguages: experienceAmount("Known Language"),
    shipExperience: experienceAmount("Ship Experience"),
    totalRerolls,
    strengthClass,
    structuralMaxClass,
    structureMax: structureLimits.max,
    rerollsLeft,
    spent,
    remaining: budget - spent,
    warnings
  };
}

function creationStructuralValues() {
  if (state.creationSnapshot && hasPurchasedStructuralAdvancements()) {
    return {
      major: numberValue(state.creationSnapshot.major),
      moderate: numberValue(state.creationSnapshot.moderate),
      minor: numberValue(state.creationSnapshot.minor)
    };
  }
  return {
    major: numberValue(state.major),
    moderate: numberValue(state.moderate),
    minor: numberValue(state.minor)
  };
}

function hasPurchasedStructuralAdvancements(character = state) {
  return (character.advancements || []).some((item) => item.purchased && (item.name === "Added Structural Stat" || item.name === "Added Structural Stat (Major)"));
}

function creationSpendCost(item) {
  return item?.advancementPurchased ? 0 : numberValue(item?.cost);
}

function remainingValue(spent, budget) {
  return budget - spent;
}

function moraleWeaknessSatisfied() {
  return Boolean(String(state.moraleWeakness || "").trim()) || (state.experience || []).some((item) => item.name === "No Moral Weakness");
}

function bodyFeaturePurchased(name) {
  return (state.bodyFeatures || []).some((item) => item.name === name && numberValue(item.quantity || 1) > 0);
}

function experienceLifeforce() {
  return (state.experience || [])
    .filter((item) => item.name === "Additional Lifeforce")
    .reduce((sum, item) => sum + numberValue(item.amount) * 2, 0);
}

function advancementLifeforceSpent() {
  return (state.advancements || [])
    .filter((item) => item.purchased)
    .reduce((sum, item) => sum + numberValue(item.lfCost), 0) + campaignCustomSpent();
}

function startingRerolls() {
  if (state.campaign) return 0;
  return 3 + experienceAmount("Reroll");
}

function renderTotals() {
  const calc = calculations();
  const lfMode = advancementModeActive();
  const lifeforceAvailable = numberValue(state.lifeforce) + experienceLifeforce();
  document.querySelector("#budgetPointsLabel").textContent = lfMode ? "LF Total" : "Budget";
  document.querySelector("#budgetPoints").textContent = lfMode ? lifeforceAvailable : calc.budget;
  document.querySelector("#spentPoints").textContent = lfMode ? calc.lifeforceTotal : calc.spent;
  document.querySelector("#spentPointsLabel").textContent = lfMode ? "Lifeforce" : "spent";
  document.querySelector("#remainingPointsLabel").textContent = lfMode ? "LF Spent" : "Remaining";
  document.querySelector("#remainingPoints").textContent = lfMode ? calc.lifeforceSpent : calc.remaining;
  document.querySelector("#headerPointTotal").textContent = lfMode ? `${calc.lifeforceTotal} Lifeforce` : `${calc.spent}/${calc.budget} Pts Spent`;
  document.querySelector("#structureCost").textContent = calc.structureCost;
  document.querySelector("#normalEnergon").textContent = calc.normalEnergon;
  document.querySelector("#maxEnergon").textContent = calc.maxEnergon;
  document.querySelector("#mentalTotal").textContent = calc.mentalTotal;
  document.querySelector("#combatLevelTotal").textContent = calc.combatLevelTotal;
  document.querySelector("#effectiveMental").textContent = `${calc.intelligence} / ${calc.willpower} / ${calc.morale}`;
  document.querySelector("#effectiveCombat").textContent = `${calc.closeCombat} / ${calc.rangedCombat}`;
  document.querySelector("#mechanicAbility").textContent = `${calc.mechanic}%`;
  document.querySelector("#burnPoints").textContent = calc.burn;
  document.querySelector("#strengthClassDisplay").textContent = calc.strengthClass;
  document.querySelector("#structureMaxDisplay").textContent = calc.structureMax ? calc.structureMax.join(" / ") : "None";
  document.querySelector("#rerollsLeft").textContent = calc.rerollsLeft;
  document.querySelector("#rerollsTotal").textContent = calc.totalRerolls;
  const gloryInput = field("glory");
  gloryInput.readOnly = !(state.characterCompleted && state.advancementUnlocked);
  if (gloryInput.readOnly) {
    state.glory = Math.max(1, 1 + calc.rerollsLeft);
  }
  gloryInput.value = state.glory;
  updateNumberSpinner(gloryInput);
  const lifeforceInput = field("lifeforce");
  lifeforceInput.readOnly = !state.characterCompleted;
  lifeforceInput.value = calc.lifeforceTotal;
  updateNumberSpinner(lifeforceInput);
  markStructuralLimit("major", state.major, calc.structureMax?.[0]);
  markStructuralLimit("moderate", state.moderate, calc.structureMax?.[1]);
  markStructuralLimit("minor", state.minor, calc.structureMax?.[2]);
  document.querySelector("#warningCount").textContent = calc.warnings.length;
  document.querySelector("#convertCpToLf").disabled = lfMode || calc.remaining <= 0 || additionalLifeforceCpAvailable() <= 0;
  document.querySelectorAll('[data-add="advancements"]').forEach((button) => {
    button.disabled = !state.characterCompleted;
  });
  const warnings = document.querySelector("#warnings");
  warnings.replaceChildren(...calc.warnings.map(([level, text]) => {
    const div = document.createElement("div");
    div.className = `warning ${level === "bad" ? "bad" : ""}`;
    div.textContent = text;
    return div;
  }));
}

function renderPrintSheet() {
  collectRows();
  normalizeStateLists();
  const calc = calculations();
  const set = (id, value) => {
    const element = document.querySelector(`#${id}`);
    if (element) element.textContent = value ?? "";
  };

  set("sheetName", state.name);
  set("sheetAffiliation", state.affiliation);
  set("sheetFunction", state.function);
  set("sheetMajor", state.major);
  set("sheetModerate", state.moderate);
  set("sheetMinor", state.minor);
  set("sheetMaxEnergon", calc.maxEnergon);
  set("sheetNormalEnergon", calc.normalEnergon);
  set("sheetIntelligence", calc.intelligence);
  set("sheetWillpower", calc.willpower);
  set("sheetMorale", calc.morale);
  set("sheetStrengthClass", sheetStrengthClassText(calc));
  set("sheetSizeClass", state.sizeClass);
  set("sheetBurn", calc.burn);
  set("sheetCloseCombat", calc.closeCombat);
  set("sheetRangedCombat", calc.rangedCombat);
  set("sheetLifeforce", calc.lifeforceTotal);
  set("sheetMechanic", `${calc.mechanic}%`);
  set("sheetGlory", state.glory);
  set("sheetPopularity", state.popularity ?? "");
  set("sheetMotto", state.motto);
  set("sheetLanguages", languagesSheetText(calc));
  set("sheetAllies", state.allies);
  set("sheetEnemies", state.enemies);
  set("sheetMoraleWeakness", state.moraleWeakness);
  set("sheetSpecialFeatures", sheetSpecialFeaturesText());
  fillAdjustedStructureLines();

  fillSheetLines("sheetBonuses", state.bonuses, bonusSheetText, 6);
  fillSheetLines("sheetMinuses", state.minuses, minusSheetText, 3);
  fillSheetLines("sheetTransformations", state.transformations, transformationSheetText, 7);
  set("sheetShipExperience", calc.shipExperience);
  fillSheetLines("sheetPowers", [...(state.powers || []), ...(state.powerApplications || [])], powerSheetText, 30);
  fillSheetLines("sheetWeapons", state.weapons, weaponSheetText, 9);
  fillSheetLines("sheetArmors", [...(state.armors || []), ...(state.armorApplications || [])], armorSheetText, 9);
  fillSheetLines("sheetEquipment", [
    ...(state.shields || []),
    ...(state.equipment || []),
    ...(state.bodyFeatures || []),
    ...(state.experience || []).filter(item => item.name !== "Ship Experience" && !item.advancementPurchased)
  ], equipmentSheetText, 12);
}

function fillSheetLines(id, items, formatter, minimumRows) {
  const container = document.querySelector(`#${id}`);
  if (!container) return;
  const rows = (items || []).map(formatter).filter(Boolean);
  while (rows.length < minimumRows) rows.push("");
  container.replaceChildren(...rows.map((text) => {
    const line = document.createElement("div");
    line.className = "sheet-list-line";
    line.textContent = text;
    return line;
  }));
}

function fillAdjustedStructureLines() {
  const container = document.querySelector("#sheetAdjustedStructure");
  if (!container) return;
  const rows = adjustedStructureSheetLines();
  container.hidden = rows.length === 0;
  container.replaceChildren(...rows.map((text) => {
    const line = document.createElement("div");
    line.className = "sheet-adjusted-line";
    line.textContent = text;
    return line;
  }));
}

function adjustedStructureSheetLines() {
  return (state.structuralComponents || [])
    .filter((component) => component.kind === "augmentation")
    .map((component) => {
      const stats = [component.major, component.moderate, component.minor].map(numberValue).join(" / ");
      const modeClass = component.transformedClass ? `C${component.transformedClass}` : "";
      const strength = component.strengthClass ? `STR ${component.strengthClass}` : "";
      const details = [modeClass, strength].filter(Boolean).join(" : ");
      return `${component.label || "Adjusted Structure"}: ${stats}${details ? ` (${details})` : ""}`;
    });
}

function sheetStrengthClassText(calc) {
  const base = numberValue(calc.strengthClass);
  const modeClasses = uniqueValues((state.structuralComponents || [])
    .filter((component) => component.kind === "augmentation" && component.strengthClass)
    .map((component) => numberValue(component.strengthClass))
    .filter((value) => value && value !== base));
  return modeClasses.length ? `${base}/${modeClasses.join("/")}` : base;
}

function sheetSpecialFeaturesText() {
  return [
    String(state.specialFeatures || "").trim(),
    ...(state.campaign?.items || []).filter(item => !item.removedAt).map(item => `${item.name} (${item.lfCost} LF): ${item.description || ""} ${item.effects || ""}`),
    splitDestroyedPartPenaltyText()
  ].filter(Boolean).join("; ");
}

function splitDestroyedPartPenaltyText() {
  const splitNames = new Set((state.transformations || []).map((item) => item.name));
  if (splitNames.has("Split III")) {
    return "Split III Destroyed Part Penalty: if one part is destroyed unrepairably, survivors lose 500 Lifeforce or 1 Mental Attribute per destroyed part (user's choice).";
  }
  if (splitNames.has("Split I") || splitNames.has("Split II")) {
    return "Split Destroyed Part Penalty: if one part is destroyed unrepairably, the survivor loses 500 Lifeforce or 1 Mental Attribute (user's choice).";
  }
  return "";
}

function bonusSheetText(item) {
  const mode = item.mode ? ` : ${item.mode}` : "";
  return appendSheetNotes(`${item.name || "Bonus"} (${item.tier || ""} +${numberValue(item.value) || ""}${mode})`, item);
}

function minusSheetText(item) {
  return `${item.name || "Minus"} (${item.tier || ""} -${Math.abs(numberValue(item.value)) || ""})`;
}

function transformationSheetText(item) {
  const name = item.name || "";
  const mode = transformationSheetModeText(item, name);
  const percent = item.percent ? `${item.percent}%` : "";
  const label = mode ? `${name}${mode.startsWith(":") ? mode : ` ${mode}`}` : name;
  return [label, percent].filter(Boolean).join(" ");
}

function transformationSheetModeText(item, name = "") {
  const mode = String(item.mode || "").trim();
  const description = String(item.description || "").trim();
  const description2 = String(item.description2 || "").trim();
  const description3 = String(item.description3 || "").trim();
  if (name === "Split I" || name === "Split II") {
    return `: ${[splitModeLabel(name, "A", description), splitModeLabel(name, "B", description2)].join("; ")}`;
  }
  if (name === "Split III") {
    return `: ${[splitModeLabel(name, "A", description), splitModeLabel(name, "B", description2), splitModeLabel(name, "C", description3)].join("; ")}`;
  }
  if (name === "Pretender Shell I") {
    return `: ${description || "Shell"}`;
  }
  if (name === "Pretender Shell II") {
    return `: Shell: ${description || "Shell"}; Mode: ${description2 || "Combined alternate mode"}`;
  }
  if (mode && description && mode === name) return `: ${description}`;
  if (mode && description) return `${mode}: ${description}`;
  if (mode === name) return "";
  return description || mode;
}

function powerSheetText(item) {
  const name = item.power || item.name || "";
  const targetName = item.power ? partLabel(item.target) || item.targetName || "" : "";
  const target = targetName ? ` -> ${targetName}` : "";
  const detail = item.power ? applicationPartDetail(item.targetType) : item.mode || "";
  return appendSheetNotes(`${name}${target} (C${item.purchaseClass || state.sizeClass} : ${detail} : ${item.cost || 0}) ${item.percent ? `${item.percent}%` : ""}`.trim(), item);
}

function languagesSheetText(calc) {
  const base = String(state.languages || "").trim();
  const purchased = calc.knownLanguages ? `+${calc.knownLanguages} known` : "";
  return [base, purchased].filter(Boolean).join(", ");
}

function weaponSheetText(item) {
  const sheetModifiers = weaponSheetModifiers(item);
  const modifiers = sheetModifiers.length ? `, ${sheetModifiers.join(", ")}` : "";
  const label = item.name === "Targetmaster" && item.targetmasterName ? `${item.name}: ${item.targetmasterName}` : item.name || "";
  return appendSheetNotes(`${label} ${item.damage ? `${item.damage} dmg` : ""}${modifiers} (C${item.purchaseClass || state.sizeClass} : ${item.mode || ""})`.trim(), item);
}

function weaponSheetModifiers(item) {
  const modifiers = item.modifiers || [];
  if (item.name === "Twin Nebulan") {
    const nonDiscModifiers = modifiers.filter((modifier) => !discombobulatorModifierLevel(modifier)).map((modifier) => weaponModifierSheetText(item, modifier));
    const discText = twinNebulanSheetDiscText(item);
    return discText ? [...nonDiscModifiers, discText] : nonDiscModifiers;
  }
  return uniqueValues(modifiers.map((modifier) => weaponModifierSheetText(item, modifier)).filter(Boolean));
}

function weaponModifierSheetText(item, modifier) {
  const payCost = item.modifierPayCosts?.[modifier];
  const discLevel = discombobulatorModifierLevel(modifier);
  const name = discLevel ? weaponDiscSheetText(item, discLevel) : modifier;
  return payCost !== undefined && payCost !== "" ? `${name} (${payCost})` : name;
}

function weaponDiscSheetText(item, discLevel) {
  const power = item.discPower || "";
  return power ? power : `Discombobulator ${discLevel}`;
}

function twinNebulanSheetDiscText(item) {
  const info = twinNebulanDiscInfo(item);
  if (!info.power) return "";
  return `${info.power}${info.powerClass ? ` (Class ${info.powerClass})` : ""}`;
}

function armorSheetText(item) {
  const name = armorSheetName(item);
  const targetName = partLabel(item.target) || item.targetName || "";
  const target = targetName ? ` -> ${targetName}` : "";
  const detail = armorSheetDetail(item);
  return appendSheetNotes(`${name}${target} (C${item.purchaseClass || state.sizeClass} : ${detail})`.trim(), item);
}

function armorSheetName(item) {
  const name = item.armor || item.name || "";
  const level = armorDiscLevel(name);
  return level && item.discPower ? `${name}: ${item.discPower}` : name;
}

function armorSheetDetail(item) {
  if (item.armor) return applicationPartDetail(item.targetType);
  const mode = String(item.mode || "R").trim();
  return mode && mode.toUpperCase() !== "R" ? `Alternate: ${mode}` : "R";
}

function applicationPartDetail(targetType) {
  return targetType === "structuralComponents" ? "Part" : `Part: ${armorPartTypeLabel(targetType)}`;
}

function armorPartTypeLabel(targetType) {
  if (targetType === "weapons") return "Weapon";
  if (targetType === "equipment") return "Equipment";
  if (targetType === "structuralComponents") return "Part";
  return "Shield";
}

function equipmentSheetText(item) {
  if (item.sheetType === "advancement") return advancementSheetText(item);
  const qty = numberValue(item.quantity) > 1 ? ` x${item.quantity}` : "";
  const result = item.result ? ` - ${item.result}` : "";
  const target = item.targetName ? ` -> ${item.targetName}` : "";
  const amount = item.amount && item.name ? ` +${item.amount}` : "";
  return appendSheetNotes(`${item.name || item.armor || ""}${qty}${amount}${target}${result}`.trim(), item);
}

function appendSheetNotes(text, item) {
  const notes = String(item.advancementNotes || "").trim();
  return notes ? `${text} [${notes}]` : text;
}

function advancementSheetText(item) {
  const amount = numberValue(item.amount) > 1 ? ` x${item.amount}` : "";
  const target = item.target ? ` - ${item.target}` : "";
  const rerolls = item.additionalRerolls ? `; power rerolls ${item.additionalRerollsAbandoned ? 0 : item.additionalRerolls - numberValue(item.additionalRerollsUsed)}/${item.additionalRerolls}${item.additionalRerollsAbandoned ? " (abandoned)" : ""}` : "";
  return `LF: ${item.name || "Advancement"}${amount}${target} (${numberValue(item.lfCost)} LF)${rerolls}`;
}

function markStructuralLimit(name, value, max) {
  const input = field(name);
  if (max !== undefined) {
    input.max = String(max);
  } else {
    input.removeAttribute("max");
  }
  const exceeded = max !== undefined && numberValue(value) > max;
  input.classList.toggle("stat-limit-exceeded", exceeded);
  input.toggleAttribute("aria-invalid", exceeded);
  input.title = exceeded ? `Exceeds class maximum of ${max}` : "";
  updateNumberSpinner(input);
}

function convertRemainingCpToLf() {
  collectRows();
  const calc = calculations();
  if (calc.remaining <= 0) return;
  const availableCp = additionalLifeforceCpAvailable();
  if (availableCp <= 0) return;
  const cpToConvert = Math.min(calc.remaining, availableCp);
  const existing = additionalLifeforceEntry();
  if (existing) {
    existing.amount = numberValue(existing.amount) + cpToConvert;
  } else {
    state.experience.push({
      name: "Additional Lifeforce",
      amount: cpToConvert,
      restriction: "Max. of 200 LF, 1 CP = 2 LF",
      result: `${cpToConvert * 2} LF`,
      cost: cpToConvert
    });
  }
  render(true, true);
}

function additionalLifeforceEntry() {
  return (state.experience || []).find((item) => item.name === "Additional Lifeforce");
}

function additionalLifeforceCpAvailable() {
  const maxCp = findExperience("Additional Lifeforce").max || 100;
  return Math.max(0, maxCp - numberValue(additionalLifeforceEntry()?.amount));
}

function renderSaved() {
  const list = document.querySelector("#savedList");
  if (!saved.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No saved characters yet.";
    list.replaceChildren(empty);
    return;
  }

  list.replaceChildren(...saved.map((character) => {
    const item = document.createElement("article");
    item.className = "saved-character";
    const label = document.createElement("div");
    label.innerHTML = `<strong>${escapeHtml(character.name || "Unnamed")}</strong><small>Class ${escapeHtml(character.sizeClass || "?")} ${escapeHtml(character.affiliation || "")}</small>`;
    const actions = document.createElement("div");
    actions.className = "header-actions";
    const load = document.createElement("button");
    load.type = "button";
    load.textContent = "Load";
    load.addEventListener("click", () => {
      if (characterNeedsMigrationWarning(character)) warnOlderCharacterLoad();
      state = hydrateCharacter(character);
      render(true, true);
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      const previousSaved = saved;
      saved = saved.filter((entry) => entry.id !== character.id);
      if (!persistSaved()) {
        saved = previousSaved;
      }
      renderSaved();
    });
    actions.append(load, remove);
    item.append(label, actions);
    return item;
  }));
}

function saveCurrent() {
  collectRows();
  state = recalculateCharacterState(state);
  refreshCreationSnapshotForSave();
  state.schemaVersion = CHARACTER_SCHEMA_VERSION;
  state.updatedAt = new Date().toISOString();
  const previousSaved = saved;
  saved = [...saved];
  const index = saved.findIndex((entry) => entry.id === state.id);
  if (index >= 0) {
    saved[index] = structuredClone(state);
  } else {
    saved.unshift(structuredClone(state));
  }
  const persisted = persistSaved();
  if (!persisted) saved = previousSaved;
  renderSaved();
  return persisted;
}

function startNew() {
  state = defaultCharacter();
  render();
}

function exportCurrent() {
  collectRows();
  state = recalculateCharacterState(state);
  refreshCreationSnapshotForSave();
  state.schemaVersion = CHARACTER_SCHEMA_VERSION;
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  const safeName = (state.name || "transformer-character").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
  link.href = URL.createObjectURL(blob);
  link.download = `${safeName}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function importCharacter(event) {
  const [file] = event.target.files;
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!imported || Array.isArray(imported) || typeof imported !== "object" || typeof imported.name !== "string" || !Array.isArray(imported.transformations)) throw new Error("Not a Forge character");
      if (characterNeedsMigrationWarning(imported)) warnOlderCharacterLoad();
      state = hydrateCharacter(imported, { newId: true });
      render(true, true);
    } catch {
      alert("That JSON file could not be imported.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

if (window.__TF_CHARACTER_FORGE_TEST_MODE__) {
  window.tfForgeTest = {
    rollButtonDisabled,
    rollButtonTitle,
    defaultCharacter,
    hydrateCharacter,
    recalculateCharacterState,
    createCreationSnapshot,
    applyCreationSnapshot,
    calculations,
    sheetSpecialFeaturesText,
    creationSpendingLocked,
    advancementModeActive,
    advancementTabVisible,
    creationEditingLocked,
    hasPurchasedAdvancements,
    unlockAdvancement,
    advancementTargetOptionsForItem,
    armorSheetText,
    powerSheetText,
    transformationSheetText,
    transformationModeOptions,
    transformationRuleModeOptionsForItem,
    partOptionsForItem,
    partTypeOptions,
    getState: () => state,
    setState: (nextState) => {
      state = nextState;
      return state;
    }
  };
} else {
  setup();
}
