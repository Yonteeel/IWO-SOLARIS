// Stat effects that come with a companion's destiny (D0-D5).
//
// Every effect is a SECONDARY buff: it does not grow with the companion's level. Only
// spell-value Destiny % and the Skill Damage stat raise it:
// listed value x (1 + (spell-value Destiny % + Skill Damage %) / 100).
// Never raised: enemyDef, buffDuration and spellValue (caps, durations and the spell sum itself).
//
//   timed(stat, seconds, tiers, opts)  a buff that lasts `seconds`
//   permanent(stat, tiers, opts)       a permanent destiny bonus
//   spell(tiers)                       Destiny % added into the spell value sum (not a buff)
//
// opts = { flat: true } keeps one effect fully flat (not even Skill Damage raises it).
//
// tiers = { destinyLevel: value }. The value starts at that destiny level. When one effect has
// several tiers (an upgrade, like 15 -> 25 -> 35), the highest tier reached is used, not the sum.
// Separate effects add together.
//
// stat names: atk (attack/damage), def, atkSpeed, maxHp (multiply the stat);
//             critChance, critDamage, skillCritChance, skillCritDamage, evasion,
//             pureChance, block (add percentage points);
//             buffDuration (adds to the duration buff);
//             enemyDef (lowers enemy defense, capped at -50%);
//             spellValue (added into the spell value sum, see spell()).
//
// Left out because there is no stat to change: heals, shields, movement speed, lifesteal,
// auto-attack damage, regen, revive and other special rules.
// Also left out: damage upgrades (Camila D3, Moneta D5).

// Stats that never scale: they are caps, durations or part of the spell sum itself.
import { parseEffectText } from "../../util/effectText.js";

const FLAT_STATS = new Set(["enemyDef", "buffDuration", "spellValue"]);
const scalesFor = (stat, opts) => !opts.flat && !FLAT_STATS.has(stat);

const timed = (stat, dur, tiers, opts = {}) => ({ stat, dur, tiers, scales: scalesFor(stat, opts) });
const permanent = (stat, tiers, opts = {}) => ({ stat, dur: null, tiers, scales: scalesFor(stat, opts) });
const spell = (tiers) => ({ stat: "spellValue", dur: null, tiers, scales: false });

// Build effects from game text, for the destiny level that unlocks them:
//   ...fromText("Damage block bonus: 20 (hero; 4 s)", 3)
// A duration in the text makes it a timed buff, no duration makes it permanent.
// Parts with no known stat or no value, and effects that target the enemy, are skipped.
const fromText = (text, destiny, opts = {}) =>
  parseEffectText(text)
    .filter((e) => e.stat && e.value != null && e.target !== "enemy")
    .map((e) =>
      e.dur != null
        ? timed(e.stat, e.dur, { [destiny]: e.value }, opts)
        : permanent(e.stat, { [destiny]: e.value }, opts)
    );

// Every character gets these, on top of their own effects below.
// Skill power = spell-value Destiny %. Only D2 and D4 give it, and the two add together:
// D2 gives +25%, D4 gives +50% more, so a total of +75% from D4 on (D3 and D5 add nothing new).
const COMMON_EFFECTS = [spell({ 2: 25 }), spell({ 4: 50 })];

export const destinyEffects = {
  // Mythic: the second effect exists at D0 and gets upgraded at D3 and D5
  "Lady Kasumi": [timed("atkSpeed", 10, { 0: 15, 3: 25, 5: 35 })],
  "Lativia Lifiel": [timed("def", 10, { 0: 35, 3: 80, 5: 150 })],
  "Rosalinda von Eisenthal": [timed("pureChance", 7, { 0: 15, 3: 30, 5: 45 })],
  Adora: [timed("skillCritDamage", 8, { 0: 15, 3: 25, 5: 35 })],
  Josephine: [timed("atk", 10, { 0: 15, 3: 25, 5: 35 })],
  Moneta: [timed("critDamage", 10, { 0: 50, 3: 75, 5: 100 })],

  // Legendary
  Annie: [timed("evasion", 5, { 3: 10 }), permanent("pureChance", { 5: 5 })],
  Clarissa: [timed("enemyDef", 7, { 3: 25 })], // her D2 +25 is the common skill power above
  "Elira Noctilum": [timed("atkSpeed", 5, { 3: 10 })],
  Equiria: [timed("atk", 5, { 3: 20 }), permanent("buffDuration", { 5: 20 })],
  Iklyt: [timed("maxHp", 9, { 3: 12 })],
  Lumiera: [permanent("skillCritChance", { 5: 10 })],
  Miyuki: [timed("critDamage", 10, { 3: 50 })],
  Mori: [timed("enemyDef", 5, { 3: 30 })],
  Ophelia: [timed("block", 4, { 3: 20 })],
  Raven: [permanent("buffDuration", { 5: 20 })],
  Ruby: [permanent("pureChance", { 5: 10 })],
  Siobhan: [timed("critChance", 5, { 3: 10 }), permanent("critChance", { 5: 10 })],

  // Orphie (needs an entry in skillScaling.js too).
  Orphie: [
    ...fromText("Critical damage bonus: 15 (hero; 4 s)", 1),
    ...fromText("Damage block bonus: 20 (hero; 4 s)", 3),
  ],

  // Epic
  "Alberta S. Kammer": [permanent("def", { 5: 46.416 })],
  Beatrice: [permanent("def", { 5: 46.416 })],
  "Captain Chamara": [timed("critDamage", 5, { 3: 15 }), permanent("atk", { 5: 25.615 })],
  "Doctor Flamel": [timed("atk", 5, { 3: 10 }), permanent("maxHp", { 5: 46.416 })],
  Mirabella: [permanent("atk", { 5: 25.615 })],
  "Passionate Kiss": [permanent("maxHp", { 5: 46.416 })],
  Viscosa: [permanent("maxHp", { 5: 46.416 })],

  // Rare
  Lily: [timed("evasion", 5, { 3: 5 })],
  Nyakol: [timed("atk", 5, { 3: 5 })],
  Tara: [timed("evasion", 5, { 3: 10 })],
};

// The effects in force at a destiny level: [{ stat, dur, value, scales }]
export const destinyEffectsAt = (name, destiny) =>
  [...COMMON_EFFECTS, ...(destinyEffects[name] ?? [])].flatMap(({ stat, dur, tiers, scales }) => {
    const reached = Object.keys(tiers).map(Number).filter((t) => t <= destiny);
    if (reached.length === 0) return [];
    return [{ stat, dur, value: tiers[Math.max(...reached)], scales }];
  });