// Parses game effect text such as:
//   "Critical damage bonus: 15 (hero; 4 s), Damage block bonus: 20 (hero; 4 s)"
//   "15 (hero; 4 s)"      -> value and duration, no stat name
//   "(hero; 4 s)"         -> target and duration only
//
// parseEffectText(text) -> [{ label, stat, value, target, dur }]
//   label  the text before the colon (null if there is none)
//   stat   the calculator stat key (null when the label is missing or unknown)
//   value  the number (null when there is none)
//   target "hero", "enemy", ... (null when there is none)
//   dur    seconds (null when there is none)

// Lower-case label, with "bonus" removed -> stat key used by destinyEffects.js / the calculator
export const STAT_LABELS = {
  "critical damage": "critDamage",
  "critical hit damage": "critDamage",
  "critical chance": "critChance",
  "critical hit chance": "critChance",
  "skill critical damage": "skillCritDamage",
  "skill critical chance": "skillCritChance",
  "damage block": "block",
  "chance to block damage": "block",
  block: "block",
  attack: "atk",
  damage: "atk",
  "attack speed": "atkSpeed",
  defense: "def",
  evasion: "evasion",
  "max health": "maxHp",
  health: "maxHp",
  "pure damage chance": "pureChance",
  "enemy defense": "enemyDef",
  "buff duration": "buffDuration",
};

// Split on commas that are not inside parentheses.
const splitTopLevel = (text) => {
  const parts = [];
  let depth = 0;
  let cur = "";
  for (const ch of String(text)) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      parts.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  parts.push(cur);
  return parts.map((p) => p.trim()).filter(Boolean);
};

const normalizeLabel = (label) =>
  label
    .toLowerCase()
    .replace(/\bbonus\b/g, "")
    .replace(/\s+/g, " ")
    .trim();

// label? : value? (target; duration)?
const SEGMENT = /^(?:([^:()]+?)\s*:\s*)?(-?\d+(?:[.,]\d+)?)?\s*(?:\(([^)]*)\))?$/;

export function parseEffectText(text) {
  if (text == null) return [];
  return splitTopLevel(text).flatMap((segment) => {
    const m = SEGMENT.exec(segment);
    if (!m) return [];
    const [, rawLabel, rawValue, rawParen] = m;
    if (rawLabel == null && rawValue == null && rawParen == null) return [];

    let target = null;
    let dur = null;
    for (const part of (rawParen ?? "").split(";").map((p) => p.trim()).filter(Boolean)) {
      const d = /^(\d+(?:[.,]\d+)?)\s*s(?:ec(?:onds?)?)?$/i.exec(part);
      if (d) dur = Number(d[1].replace(",", "."));
      else target = part.toLowerCase();
    }

    const label = rawLabel ? rawLabel.trim() : null;
    return [
      {
        label,
        stat: label ? STAT_LABELS[normalizeLabel(label)] ?? null : null,
        value: rawValue == null ? null : Number(rawValue.replace(",", ".")),
        target,
        dur,
      },
    ];
  });
}

// Removes the raw "(hero; 4 s)" game text from a string meant for display:
//   "Critical damage bonus: 15 (hero; 4 s), Damage block bonus: 20 (hero; 4 s)" -> ""
//   "15 (hero; 4 s)" -> ""      "(hero; 4 s)" -> ""
// Other text such as "+25% spell value" is kept. Returns null when nothing is left.
export function stripEffectText(text) {
  if (text == null) return null;
  const kept = splitTopLevel(text).filter((segment) => {
    const m = SEGMENT.exec(segment);
    return !(m && m[3] != null); // drop segments that carry a "(target; duration)" part
  });
  return kept.length > 0 ? kept.join(", ") : null;
}