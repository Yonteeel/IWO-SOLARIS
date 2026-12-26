import { useState } from "react";
import relics from "../data/relics";
import "./Artifact.css";

// Files in client/public are loaded by URL
const sheet = "/Relics/relics.png";
const christmasSheet = "/Relics/christmas_gift.png";

const RARITIES = [
  { key: "Poor Quality", color: "#6b7280" },
  { key: "Common", color: "#a8b0bd" },
  { key: "Uncommon", color: "#2e9e57" },
  { key: "Rare", color: "#2f7de1" },
  { key: "Epic", color: "#8e44d6" },
  { key: "Legendary", color: "#d9a514" },
  { key: "Mythic", color: "#e8551f" },
  { key: "Holy", color: "#c77ddb" },
  { key: "Divine", color: "#7f9cf0" },
  { key: "Eternal", color: "#c4143c" },
];

// The stat each artifact's number changes
const STATS = {
  "Compass of Haste": "Attack Speed",
  "Feather of Truth": "Max HP Restored",
  "Hero's Goblet": "Bonus Crit Damage",
  "Horn of Overflow": "Radius",
  "Mirror of Fates": "Skill Refresh Chance",
  "Mystic Pipe": "Damage to Attacker",
  "Spark of Divinity": "Splash Damage",
  "Wings of Dawn": "Current HP Damage",
  "Christmas Gift": "Max HP to Attack Damage",
};

// Column order in the image sheet, left to right.
// Rows follow the RARITIES order, top to bottom.
const ICONS = [
  "Compass of Haste",
  "Feather of Truth",
  "Hero's Goblet",
  "Horn of Overflow",
  "Mirror of Fates",
  "Mystic Pipe",
  "Spark of Divinity",
  "Wings of Dawn",
];

function RelicIcon({ name, rarity }) {
  const col = ICONS.indexOf(name);
  const row = RARITIES.findIndex((r) => r.key === rarity);

  const isChristmas = name === "Christmas Gift";

  // No picture for this one yet
  if (col === -1 && !isChristmas) {
    return <div className="artifacts-icon artifacts-icon-missing" aria-hidden="true">🎁</div>;
  }

  return (
    <div
      className="artifacts-icon"
      role="img"
      aria-label={`${name}, ${rarity}`}
      style={{
        backgroundImage: `url(${isChristmas ? christmasSheet : sheet})`,
        backgroundPosition: `${isChristmas ? 0 : (col / 7) * 100}% ${(row / 9) * 100}%`,
        // the Christmas sheet is a single column
        backgroundSize: isChristmas ? "100% 1000%" : undefined,
      }}
    />
  );
}

export default function Artifact() {
  const [rarity, setRarity] = useState("Poor Quality");
  const color = RARITIES.find((r) => r.key === rarity).color;

  return (
    <section className="page artifacts" style={{ "--rarity": color }}>
      <h1>Artifacts</h1>
      <p className="artifacts-sub">Pick a rarity to compare every artifact at that level.</p>

      <div className="artifacts-filter" role="group" aria-label="Rarity">
        {RARITIES.map((r) => (
          <button
            key={r.key}
            type="button"
            className="artifacts-chip"
            style={{ "--chip": r.color }}
            aria-pressed={rarity === r.key}
            onClick={() => setRarity(r.key)}
          >
            {r.key}
          </button>
        ))}
      </div>

      <ul className="artifacts-grid">
        {Object.entries(relics).map(([name, tiers]) => {
          const relic = tiers[rarity];
          if (!relic) return null;

          return (
            <li key={name} className="artifacts-card">
              <RelicIcon name={name} rarity={rarity} />
              <span className="artifacts-badge">{rarity}</span>
              <h2>{name}</h2>
              <p className="artifacts-value">
                {relic.value}
                {relic.unit === "%" && "%"}
                <small> {STATS[name]}</small>
              </p>
              <p>{relic.description}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}