import { useState } from "react";
import { runeUpgradeData } from "../data/astraArenaAlter";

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

export default function Altar() {
  const [selectedLevel, setSelectedLevel] = useState("All");

  const data =
    selectedLevel === "All"
      ? runeUpgradeData
      : runeUpgradeData.filter((item) => item.level === Number(selectedLevel));

  const formatOdd = (value) => (value > 0 ? `${value.toFixed(2)}%` : "—");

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

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Upgrade</th>
              <th>Runes</th>
              <th>Total Runes</th>
              {RARITIES.map((r) => (
                <th key={r.key}>{r.label}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.level}>
                <td>
                  {item.level} → {item.nextLevel}
                </td>
                <td>{item.runes.toLocaleString()}</td>
                <td>{item.totalRunes.toLocaleString()}</td>
{RARITIES.map((r) => (
  <td key={r.key} className={item.odds[r.key] > 0 ? undefined : "altar-none"}>
    {formatOdd(item.odds[r.key])}
  </td>
))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}