// Character ability data.
// Edit this file to change what the character ability page shows.
// Use null for N/A or blank cells.

const makeRow = (tier) => (
  name,
  element,
  charClass,
  ability,
  cd,
  d0,
  d1,
  d2,
  d3,
  d4,
  d5
) => ({
  tier,
  name,
  element,
  charClass,
  ability,
  cd,
  d0,
  d1,
  d2,
  d3,
  d4,
  d5,
});

// Tier-specific row creators
const mythic = makeRow("Mythic");
const legendary = makeRow("Legendary");
const epic = makeRow("Epic");
const rare = makeRow("Rare");

export const characters = [

  // ---------- Mythic Characters ----------

  mythic("Lady Kasumi", "Nature", "Adventure", "Tails of Deception", "20s",
    "Evasion bonus: 20 (hero; 10 s)\nAttack speed bonus: 15% (hero; 10 s)",
    "Atk", null,
    "Evasion bonus: 20 (hero; 10 s)\nAttack speed bonus: 25% (hero; 10 s)", null,
    "Evasion bonus: 20 (hero; 10 s)\nAttack speed bonus: 35% (hero; 10 s)"),

  mythic("Lativia Lifiel", "Nature", "Finance", "Forest's Breath", "19s",
    "Heal: 15% (hero)\nDefense bonus: 35% (hero; 10 s)",
    "HP", null,
    "Heal: 15% (hero)\nDefense bonus: 80% (hero; 10 s)", null,
    "Heal: 15% (hero)\nDefense bonus: 150% (hero; 10 s)"),

  mythic("Rosalinda von Eisenthal", "Light", "Finance", "Royal Protector", "14s",
    "Damage: 900% (enemy)\nPure damage chance bonus: 15 (hero; 7 s)",
    "Atk", null,
    "Damage: 900% (enemy)\nPure damage chance bonus: 30 (hero; 7 s)", null,
    "Damage: 900% (enemy)\nPure damage chance bonus: 45 (hero; 7 s)"),

  mythic("Uzura", "Darkness", "Adventure", "Black Spot", "15s",
    "Damage: 700% (AOE)\nDefense bonus: -15% (AOE; 6 s)",
    "Def", null,
    "Damage: 700% (AOE)\nDefense bonus: -25% (AOE; 6 s)", null,
    "Damage: 700% (AOE)\nDefense bonus: -35% (AOE; 6 s)"),

  mythic("Adora", "Nature", "Production", "Gaze of Jealousy", "20s",
    "Skill critical chance bonus: 15 (hero; 8 s)\nSkill critical damage bonus: 15 (hero; 8 s)",
    "HP", null,
    "Skill critical chance bonus: 15 (hero; 8 s)\nSkill critical damage bonus: 25 (hero; 8 s)", null,
    "Skill critical chance bonus: 15 (hero; 8 s)\nSkill critical damage bonus: 35 (hero; 8 s)"),

  mythic("Mary Hell", "Darkness", "Adventure", "I'll Take It!", "20s",
    "Health cost: 80% of max HP (hero)\nAttack damage: +25% (hero; 10 s)\nAttack speed: +20% (hero; 10 s)",
    null, null,
    "Health cost: 80% of max HP (hero)\nAttack damage: +25% (hero; 10 s)\nAttack speed: +25% (hero; 10 s)", null,
    "Health cost: 80% of max HP (hero)\nAttack damage: +25% (hero; 10 s)\nAttack speed: +30% (hero; 10 s)"),

  mythic("Josephine", "Magic", "Finance", "Golden Rain", "25s",
    "Damage: 1200% (AOE)\nAttack bonus: 15% (hero; 10 s)",
    "Def", null,
    "Damage: 1200% (AOE)\nAttack bonus: 25% (hero; 10 s)", null,
    "Damage: 1200% (AOE)\nAttack bonus: 35% (hero; 10 s)"),

  mythic("Moneta", "Physical", "Finance", "Investment", "20s",
    "Damage: 900% (AOE)\nCritical damage bonus: 50 (hero; 10 s)",
    "Atk", null,
    "Damage: 900% (AOE)\nCritical damage bonus: 75 (hero; 10 s)", null,
    "Damage: 1100% (AOE)\nCritical damage bonus: 100 (hero; 10 s)"),

  mythic("Morganna", "", "", "Spit of Envy", "20s",
    "Periodic damage: 200% (AOE, 6 s)\nAll damage over time ticks twice as fast for 6 s.",
    null, null,
    "Periodic damage: 225% (AOE, 6 s)\nAll damage over time ticks twice as fast for 6 s.", null,
    "Periodic damage: 250% (AOE, 6 s)\nAll damage over time ticks twice as fast for 6 s."),


  // ---------- Legendary Characters ----------

  legendary("Annie", "Darkness", "Finance", "Hand of Fate", "12s",
    "Damage: 400% (enemy)", "Atk", null,
    "Damage: 400% (enemy)\nEvasion bonus: 10 (hero; 5 s)", null,
    "Hero pure damage chance: +5%"),

  legendary("Ariana Wolter", "Magic", "Production", "Cursed Flower", "20s",
    "75% Single target DOT per sec for 5s",
    null, null, null, null, null),

  legendary("Kamila", "Darkness", "Adventure", "Night Thirst", "16s",
    "Damage: 400% (enemy)", "Atk", null,
    "Damage: 600% (enemy)\nHeal: 15% (hero)", null,
    "Hero auto-attack lifesteal: +2%"),

  legendary("Clarissa", "Light", "Production", "Resonant Chord", "12s",
    "Damage: 300% (AOE)", "Def", null,
    "Damage: 300% (AOE)\nDefense bonus: -25% (AOE; 7 s)", null,
    "Passive HP regeneration: +0.5% of max HP"),

  legendary("Elira Noctilum", "Light", "Production", "Wing Pollen", "18s",
    "Attack bonus: 10% (hero; 10 s)", "Atk", null,
    "Attack bonus: 10% (hero; 10 s)\nAttack speed bonus: 10% (hero; 5 s)", null,
    "Hero auto-attack damage: +15%"),

  legendary("Equiria", "Magic", "Finance", "Dragon Fire", "15s",
    "Damage: 400% (AOE)", "Def", null,
    "Damage: 400% (AOE)\nAttack bonus: 20% (hero; 5 s)", null,
    "Buff duration: +20%"),

  legendary("General Vyugina", "Nature", "Finance", "Cold and slippery", "15s",
    "Damage over time: 45% (AOE; 5 s)", "Def", null,
    "Damage over time: 45% (AOE; 5 s)\nMovement speed bonus: -50% (AOE; 4 s)", null,
    "Chance to freeze the attacker when hit: +0.01%"),

  legendary("Lumiera", "Magic", "Adventure", "Singularity", "16s",
    "Damage over time: 85% (AOE; 7 s)", "Atk", null,
    "Damage over time: 85% (AOE; 7 s)\nAttack speed bonus: -15% (AOE; 7 s)", null,
    "Hero skill critical chance: +10%"),

  legendary("Miyuki", "Magic", "Production", "Talisman of Fortune", "15s",
    "Critical chance bonus: 10 (hero; 10 s)", "Atk", null,
    "Critical chance bonus: 10 (hero; 10 s)\nCritical damage bonus: 50 (hero; 10 s)", null,
    "For each point of critical chance above 100%, the hero gains +1% critical damage."),

  legendary("Ophelia", "Darkness", "Production", "Afterlife Support", "15s",
    "Critical damage bonus: 15 (hero; 4 s)", "HP", null,
    "Critical damage bonus: 15 (hero; 4 s)\nDamage block bonus: 20 (hero; 4 s)", null,
    "The hero can revive after their first death in each wave."),

  legendary("Polly", "", "", "Secret Little Gift", "20s",
    "Max HP: +20% (hero, 10 s)", null, null,
    "Max HP: +20% (hero, 10 s)\nSummons a Dwarf Mercenary for 10 s.", null,
    "Summon damage: +50%"),

  legendary("Rashuka", "Physical", "Adventure", "Mad Concert", "16s",
    "20% Def for 10s",
    null, null, null, null, null),

  legendary("Raven", "Darkness", "Production", "Wings of Darkness", "17s",
    "Damage dealt: -10% (enemy; 7 s)", "HP", null,
    "Damage dealt: -10% (enemy; 7 s)\nAttack speed: -20% (enemy; 7 s)", null,
    "Buff duration: +20%"),

  legendary("Shana", "Nature", "Adventure", "Roots of the Earth", "20s",
    "Damage over time: 150% (AOE; 3 s)", "HP", null,
    "Damage over time: 150% (AOE; 3 s)\nMovement speed bonus: -100% (AOE; 3 s)", null,
    "Hero auto-attack damage: +15%"),

  legendary("Siobhan", "Physical", "Finance", "Jackpot", "16s",
    "Damage: 200% (enemy)", "Atk", null,
    "Damage: 200% (enemy)\nCritical chance bonus: 10 (hero; 5 s)", null,
    "Hero critical chance: +10%"),

  legendary("Vendetta", "Physical", "Finance", "Spikes of War", "15s",
    "Damage over time: 130% (AOE; 3 s)", "HP", null,
    "Damage over time: 130% (AOE; 3 s)\nMovement speed bonus: -50% (AOE; 3 s)", null,
    "Hero auto-attack damage: +15%"),

  legendary("Ruby", "Physical", "Adventure", "Sadistic Pleasure", "20s",
    "Damage: 550% (enemy)", "Atk", null,
    "Damage: 550% (enemy)\nLifesteal bonus: 15 (hero; 5 s)", null,
    "Hero pure damage chance: +10%"),

  legendary("Mori", "Physical", "Production", "Strike from the Shadows", "25s",
    "Damage: 600% (enemy)", "Def", null,
    "Damage: 600% (enemy)\nDefense bonus: -30% (enemy; 5 s)", null,
    "Critical auto-attacks reduce the cooldown of a random skill by 1 s."),

  legendary("Impa", "Darkness", "Adventure", "I'm Not Doing This for You", "15s",
    "Magic shield: 10% of max HP (hero; 5 s)", "Def", null,
    "Magic shield: 10% of max HP (hero; 5 s)\nHeal: 15% of max HP (hero)", null,
    "Healing beyond max HP becomes a Magic Shield."),

  legendary("Hitoru", "Light", "Adventure", "Wolf's Howl", "20s",
    "Heal: 15% of max HP (hero)", "Def", null,
    "Heal: 15% of max HP (hero)\nDamage taken: +15% (enemy; 5 s)", null,
    "Healing on evasion: 2% of max HP (hero)"),

  legendary("Iklyt", "Physical", "Adventure", "Don't Look!", "20s",
    "Damage: 200% of the hero’s max HP (AOE)", "Def", null,
    "Damage: 200% of the hero’s max HP (AOE)\nMax HP bonus: 12% (hero; 9 s)", null,
    "Damage dealt to the Guild Boss: +50%"),


  // ---------- Epic Characters ----------

  epic("Alberta S. Kammer", "Darkness", "Finance", "Suspicious Potion", "15s",
    "Damage over time: 45% (AOE; 5 s)", "Def", null,
    "Damage over time: 45% (AOE; 5 s)\nMovement speed bonus: -50% (AOE; 4 s)", null,
    "Hero defense: +46.416%"),

  epic("Beatrice", "Light", "Adventure", "Aura of Courage", "20s",
    "Defense bonus: 15% (hero; 5 s)", "Def", null,
    "Defense bonus: 15% (hero; 5 s)\nHeal: 5% (hero)", null,
    "Hero defense: +46.416%"),

  epic("Captain Chamara", "Physical", "Adventure", "Salvo!", "10s",
    "Damage: 200% (AOE)", "Def", null,
    "Damage: 200% (AOE)\nCritical damage bonus: 15 (hero; 5 s)", null,
    "Hero damage: +25.615%"),

  epic("Doctor Flamel", "Magic", "Production", "Stimulant", "12s",
    "Damage: 250% (enemy)", "HP", null,
    "Damage: 250% (enemy)\nAttack bonus: 10% (hero; 5 s)", null,
    "Hero max HP: +46.416%"),

  epic("Mirabella", "Magic", "Adventure", "Blessing", "20s",
    "Heal: 500 (hero)", "Atk", null,
    "Heal: 500 (hero)\nHeal: 10% (hero)", null,
    "Hero damage: +25.615%"),

  epic("Passionate Kiss", "Darkness", "Adventure", "Dangerous Kiss", "13s",
    "Damage: 200% (enemy)", "HP", null,
    "Damage: 200% (enemy)\nAttack speed bonus: -10% (enemy; 5 s)", null,
    "Hero max HP: +46.416%"),

  epic("Viscosa", "Light", "Finance", "Slime Regeneration", "20s",
    "Maximum HP bonus: 10% (hero; 5 s)", "HP", null,
    "Maximum HP bonus: 10% (hero; 5 s)\nHeal: 15% (hero)", null,
    "Hero max HP: +46.416%"),


  // ---------- Starter Characters ----------

  rare("Jessie", "Magic", "Adventure", "Rain of Fire", "10s",
    "Damage: 80% (AOE)", "Atk", null,
    "Damage: 80% (AOE)\nDefense bonus: -15% (AOE; 5 s)", null, "Atk"),

  rare("Lily", "Nature", "Production", "Hail of Arrows", "12s",
    "Damage: 80% (AOE)", "Def", null,
    "Damage: 80% (AOE)\nEvasion bonus: 5 (hero; 5 s)", null, "Def"),

  rare("Liz", "Physical", "Production", "Hammer of Retribution", "10s",
    "Damage: 100% (enemy)", "Def", null,
    "Damage: 100% (enemy)\nMovement speed bonus: -20% (enemy; 4 s)", null, "Def"),

  rare("Maddie", "Light", "Production", "Heroes' Feast", "15s",
    "Defense bonus: 10% (hero; 8 s)", "Atk", null,
    "Defense bonus: 10% (hero; 8 s)\nHeal: 5% (hero)", null, "Atk"),

  rare("Nyakol", "Darkness", "Finance", "Cat's Fury", "9s",
    "Attack speed bonus: 5% (hero; 5 s)", "HP", null,
    "Attack speed bonus: 5% (hero; 5 s)\nAttack bonus: 5% (hero; 5 s)", null, "HP"),

  rare("Tara", "Nature", "Production", "Farmer's Aegis", "15s",
    "Heal: 150 (hero)", "HP", null,
    "Heal: 150 (hero)\nEvasion bonus: 10 (hero; 5 s)", null, "HP"),
];