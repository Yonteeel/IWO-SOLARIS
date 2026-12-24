import { useState } from "react";
import { runeUpgradeData } from "../data/astraArenaAlter";
import { altarLevelOdds } from "../data/astraarenagirlater";
import "./Altar.css";

const RARITIES = [
  { key: "poor", label: "Poor quality" },
  { key: "common", label: "Common" },
  { key: "uncommon", label: "Uncommon" },
  { key: "rare", label: "Rare" },
  { key: "epic", label: "Epic" },
  { key: "legendary", label: "Legendary" },
  { key: "mythic", label: "Mythic" },
  { key: "holy", label: "Holy" },
  { key: "divine", label: "Divine" },
  { key: "eternal", label: "Eternal" },
];

const CHARACTER_RARITIES = RARITIES.filter((r) =>
  ["rare", "epic", "legendary", "mythic"].includes(r.key)
);

const VIEWS = [
  { key: "characters", label: "Character odds" },
  { key: "upgrades", label: "Upgrade cost" },
  { key: "both", label: "Both" },
];

export default function Altar() {
  const [view, setView] = useState("both");

  return (
    <section className="page altar">
      <h1>Altar</h1>

      <div className="chips" role="group" aria-label="Choose tables">
        {VIEWS.map((v) => (
          <button
            key={v.key}
            type="button"
            className="chip"
            aria-pressed={view === v.key}
            onClick={() => setView(v.key)}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className={view === "both" ? "altar-panels altar-split" : "altar-panels"}>
        {view !== "upgrades" && (
          <div>
            <h2>Character odds</h2>
            <div className="table-container altar-characters">
              <table>
                <thead>
                  <tr>
                    <th>Altar Level</th>
                    {CHARACTER_RARITIES.map((r) => (
                      <th key={r.key} className={`r-${r.key}`}>{r.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {altarLevelOdds.map((item) => (
                    <tr key={item.level}>
                      <td>{item.level}</td>
                      {CHARACTER_RARITIES.map((r) => {
                        const value = item.odds[r.key];
                        return (
                          <td
                            key={r.key}
                            className={`r-${r.key}${value > 0 ? "" : " altar-none"}`}
                            style={{ "--pct": `${value}%` }}
                          >
                            {value > 0 ? `${value}%` : "—"}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {view !== "characters" && (
          <div>
            <h2>Upgrade costs and item odds</h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Upgrade</th>
                    <th>Runes</th>
                    <th>Total Runes</th>
                    {RARITIES.map((r) => (
                      <th key={r.key} className={`r-${r.key}`}>{r.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {runeUpgradeData.map((item) => (
                    <tr key={item.level}>
                      <td>{item.level} → {item.nextLevel}</td>
                      <td>{item.runes.toLocaleString()}</td>
                      <td>{item.totalRunes.toLocaleString()}</td>
                      {RARITIES.map((r) => {
                        const value = item.odds[r.key];
                        return (
                          <td key={r.key} className={`r-${r.key}${value > 0 ? "" : " altar-none"}`}>
                            {value > 0 ? `${value.toFixed(2)}%` : "—"}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}