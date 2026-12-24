import { useState } from "react";
import { runeUpgradeData } from "../data/astraArenaAlter";
import { altarLevelOdds } from "../data/astralArenaGirlAlter";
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

export default function Altar() {
  const [selectedLevel, setSelectedLevel] = useState("All");
  const showAll = selectedLevel === "All";
  const level = Number(selectedLevel);

  const upgrades = showAll
    ? runeUpgradeData
    : runeUpgradeData.filter((item) => item.level === level);

  // For one upgrade, show the level before and after so you can compare
  const characterRows = showAll
    ? altarLevelOdds
    : altarLevelOdds.filter((item) => item.level === level || item.level === level + 1);

  return (
    <section className="page altar">
      <h1>Altar</h1>

      <div className="tier-filter">
        <label htmlFor="level-filter">Upgrade: </label>
        <select
          id="level-filter"
          value={selectedLevel}
          onChange={(e) => setSelectedLevel(e.target.value)}
        >
          <option value="All">All</option>
          {runeUpgradeData.map((item) => (
            <option key={item.level} value={item.level}>
              {item.level} → {item.nextLevel}
            </option>
          ))}
        </select>
      </div>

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
            {characterRows.map((item) => (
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
            {upgrades.map((item) => (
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
    </section>
  );
}