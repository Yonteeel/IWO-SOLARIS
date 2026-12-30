import { characters } from "../data/characters/character.js";
import CharacterCell from "../components/CharacterCell.jsx";

// Character tier sorting order
const TIER_ORDER = {
  Mythic: 1,
  Legendary: 2,
  Epic: 3,
  Rare: 4,
};

function parseCooldownSeconds(cd) {
  if (!cd) return null;
  const match = String(cd).match(/([\d.]+)\s*s/i);
  return match ? parseFloat(match[1]) : null;
}

function stripEffectTags(value) {
  if (!value) return null;

  const cleaned = String(value)
    // Remove parenthetical tags containing durations or targets like "(hero; 10 s)", "(AOE; 5 s)", "(enemy; 7 s)", "(hero, 10 s)"
    .replace(
      /\s*\((?:[^)]*?\b(?:hero|enemy|aoe)\b[^)]*|\d+(?:\.\d+)?\s*s(?:\s*,\s*\d+(?:\.\d+)?\s*s)?)\)/gi,
      ""
    )
    // Remove trailing "for X s" / "for Xs" phrasing
    .replace(/\s+for\s+\d+(?:\.\d+)?\s*s\.?/gi, "")
    // Clean up extra spaces per line
    .split("\n")
    .map((line) => line.replace(/[ \t]{2,}/g, " ").trim())
    .join("\n")
    .trim();

  return cleaned || null;
}

function getEffectSummary(character) {
  const texts = [
    character.d0,
    character.d1,
    character.d2,
    character.d3,
    character.d4,
    character.d5,
  ]
    .filter(Boolean)
    .join("\n");

  const lower = texts.toLowerCase();

  // Detect debuff signals: negative modifiers on enemies/AOE, damage taken increases, freeze/slow
  const hasDebuff =
    /(?:defense|attack|movement|attack speed)\s*bonus:\s*-\d+/i.test(texts) ||
    /damage dealt:\s*-\d+/i.test(texts) ||
    /damage taken:\s*\+\d+/i.test(texts) ||
    /freeze/i.test(lower);

  // Detect buff signals: heals, shields, revives, positive bonuses/casts
  const hasBuff =
    /\b(?:heal|magic shield|healing|revive|summons)\b/i.test(lower) ||
    /(?:chance|damage|defense|attack|speed|hp|duration|lifesteal)\s*(?:bonus)?:\s*(?:\+?\d|convert|for each)/i.test(
      lower
    );

  let type = "None";
  if (hasBuff && hasDebuff) type = "Both";
  else if (hasDebuff) type = "Debuff";
  else if (hasBuff) type = "Buff";

  // Extract durations in seconds (e.g., "5 s", "10s")
  const cdSec = parseCooldownSeconds(character.cd);
  const durations = [...texts.matchAll(/(\d+(?:\.\d+)?)\s*s\b/gi)].map((m) =>
    parseFloat(m[1])
  );

  let uptime = "—";
  if (cdSec && durations.length > 0) {
    const maxDur = Math.max(...durations);
    const pct = Math.min(100, Math.round((maxDur / cdSec) * 100));
    const uniqueDurs = [...new Set(durations)];
    uptime =
      uniqueDurs.length > 1
        ? `${pct}% (max ${maxDur}s)`
        : `${pct}% (${maxDur}s)`;
  }

  return { type, uptime };
}

export default function Character() {
  // Sort characters by tier while preserving their original order within each tier
  const sortedCharacters = [...characters].sort(
    (a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier]
  );

  return (
    <div className="character-page">
      <div className="character-table-wrapper">
        <table className="character-table">
          {/* Table Headers */}
          <thead>
            <tr>
              <th>Character</th>
              <th>Tier</th>
              <th>Element</th>
              <th>Class</th>
              <th>Ability</th>
              <th>Cooldown</th>
              <th>Type / Uptime</th>
              <th>D0</th>
              <th>D1</th>
              <th>D2</th>
              <th>D3</th>
              <th>D4</th>
              <th>D5</th>
            </tr>
          </thead>

          {/* Character Data */}
          <tbody>
            {sortedCharacters.map((character) => {
              const { type, uptime } = getEffectSummary(character);
              const dCells = [
                character.d0,
                character.d1,
                character.d2,
                character.d3,
                character.d4,
                character.d5,
              ].map((cell) => stripEffectTags(cell) ?? "—");

              return (
                <tr key={character.name}>
                  {/* Character Image and Name */}
                  <td>
                    <CharacterCell name={character.name} />
                  </td>

                  {/* Character Tier */}
                  <td>
                    <span
                      className={`tier-badge tier-${character.tier.toLowerCase()}`}
                    >
                      {character.tier}
                    </span>
                  </td>

                  {/* Character Element */}
                  <td>
                    {character.element ? (
                      <span
                        className={`element-badge element-${character.element.toLowerCase()}`}
                      >
                        {character.element}
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>

                  {/* Character Class */}
                  <td>
                    {character.charClass ? (
                      <span
                        className={`class-badge class-${character.charClass.toLowerCase()}`}
                      >
                        {character.charClass}
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>

                  {/* Ability Information */}
                  <td>{character.ability ?? "—"}</td>
                  <td>{character.cd ?? "—"}</td>

                  {/* Effect Type & Uptime */}
                  <td>
                    <span className={`effect-badge effect-${type.toLowerCase()}`}>
                      {type}
                    </span>
                    <div className="effect-uptime">{uptime}</div>
                  </td>

                  {/* Character Upgrades (D0 = base value) */}
                  {dCells.map((val, idx) => (
                    <td key={idx}>{val}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}