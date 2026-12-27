// Turns class passive text into stat changes. Written for the wording in classSkills.js:
//   "25% Atk Spd"  "10% Atk Dmg"  "20% Crit Chance"  "100% Crit Dmg"  "30% Skill Crit Rate"
//   "25% Skill Dmg"  "25% CDR"  "20% Def"  "20% Hp"  "10% True Dmg"  "100% Def Return Dmg"
//
// parsePassives(list) -> { effects: [{ stat, mode, value, pct }], unparsed: [text, ...] }
// applyPassives(stats, effects) -> new stats ("stats" are the parsed numbers from the calculator)

// [keyword, stat key, how it combines]
//   mult   = a % multiplies the stat (a flat number adds to it)
//   add    = adds percentage points (10% -> 0.1)
//   defpct = Return Damage += that % of your final Defense
// Longer keywords come first so "skill dmg" wins over "dmg" and "atk spd" over "atk".
const KEYWORDS = [
  ["def return dmg", "returnDamage", "defpct"],
  ["skill critical damage", "skillCritDamage", "add"],
  ["skill crit damage", "skillCritDamage", "add"],
  ["skill critical chance", "skillCritChance", "add"],
  ["skill crit chance", "skillCritChance", "add"],
  ["skill crit rate", "skillCritChance", "add"],
  ["skill crit dmg", "skillCritDamage", "add"],
  ["critical hit chance", "critChance", "add"],
  ["critical damage", "critDamage", "add"],
  ["critical chance", "critChance", "add"],
  ["crit damage", "critDamage", "add"],
  ["crit chance", "critChance", "add"],
  ["crit rate", "critChance", "add"],
  ["crit dmg", "critDamage", "add"],
  ["chance to block damage", "block", "add"],
  ["chance for double attack", "doubleAttack", "add"],
  ["chance for pure damage", "pureChance", "add"],
  ["pure damage chance", "pureChance", "add"],
  ["double attack", "doubleAttack", "add"],
  ["ignore defense", "ignoreDef", "add"],
  ["attack speed", "atkSpeed", "mult"],
  ["skill damage", "skillDamage", "add"],
  ["damage block", "block", "add"],
  ["true damage", "pureChance", "add"],
  ["attack damage", "damage", "mult"],
  ["max health", "health", "mult"],
  ["atk spd", "atkSpeed", "mult"],
  ["atk dmg", "damage", "mult"],
  ["skill dmg", "skillDamage", "add"],
  ["true dmg", "pureChance", "add"],
  ["max hp", "health", "mult"],
  ["evasion", "evasion", "add"],
  ["cooldown", "cooldown", "add"],
  ["defense", "defense", "mult"],
  ["health", "health", "mult"],
  ["attack", "damage", "mult"],
  ["damage", "damage", "mult"],
  ["block", "block", "add"],
  ["cdr", "cooldown", "add"],
  ["atk", "damage", "mult"],
  ["def", "defense", "mult"],
  ["hp", "health", "mult"],
].sort((a, b) => b[0].length - a[0].length);

// Stats where "add" means percentage points.
const POINT_STATS = new Set([
  "skillCritDamage", "skillCritChance", "block", "doubleAttack", "pureChance", "critChance",
  "critDamage", "ignoreDef", "skillDamage", "evasion", "cooldown",
]);

const NUMBER = /([+-]?\d+(?:[.,]\d+)?)\s*(%)?/;

// Not hero stats: heals, shields, enemy effects, and summons or notes in brackets / with "?".
const SKIP = /[()?]|\b(enemy|enemies|heal|regen|shield|revive|lifesteal|movement|skelly|ghost|sakuya)\b/;

function parseSegment(segment) {
  const text = segment.toLowerCase();
  if (SKIP.test(text)) return null;
  const hit = KEYWORDS.find(([word]) => new RegExp(`\\b${word}\\b`).test(text));
  const m = NUMBER.exec(text);
  if (!hit || !m) return null;
  const [, stat, mode] = hit;
  return { stat, mode, value: Number(m[1].replace(",", ".")), pct: m[2] === "%" };
}

export function parsePassives(list) {
  const effects = [];
  const unparsed = [];
  for (const item of list ?? []) {
    const segments = String(item).split(/[;,]/).map((s) => s.trim()).filter(Boolean);
    for (const segment of segments) {
      const e = parseSegment(segment);
      if (e) effects.push(e);
      else unparsed.push(segment);
    }
  }
  return { effects, unparsed };
}

// Same rules as the companion buffs: % attack / defense / attack speed / health multiply,
// chances and crit damage add points. A flat number on a multiply stat is added as is.
export function applyPassives(stats, effects) {
  const out = { ...stats };
  for (const { stat, mode, value, pct } of effects) {
    if (mode === "defpct") continue; // needs the final Defense, handled below
    if (mode === "mult" && pct) out[stat] = out[stat] * (1 + value / 100);
    else if (POINT_STATS.has(stat)) out[stat] = out[stat] + value / 100;
    else out[stat] = out[stat] + value;
  }
  for (const { stat, mode, value } of effects) {
    if (mode === "defpct") out[stat] = out[stat] + (out.defense * value) / 100;
  }
  return out;
}