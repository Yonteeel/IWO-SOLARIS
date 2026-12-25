import { useState } from "react";
import relics from "../data/relics";
import "./Artifact.css";

const RARITIES = [
  { key: "Poor Quality", color: "#6b7280" },
  { key: "Common", color: "#a8b0bd" },
  { key: "Uncommon", color: "#2e9e57" },
  { key: "Rare", color: "#2f7de1" },
  { key: "Epic", color: "#8e44d6" },
  { key: "Legendary", color: "#f28c1b" },
  { key: "Mythic", color: "#d9363e" },
  { key: "Holy", color: "#e6c229" },
  { key: "Divine", color: "#1bb5c8" },
  { key: "Eternal", color: "#d6409f" },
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