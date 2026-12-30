import { useId, useMemo, useState } from "react";
import { GUILD_FORGE_CONFIG, GUILD_FORGE_LEVELS } from "../data/guildForge.js";
import {
  chanceOf,
  cleanChance,
  expectedCost,
  levelsBetween,
  noFailureScales,
  slotBonusAt,
} from "../util/guildForgeCalc.js";
import { formatNumber } from "../util/divineMountainCalc.js";

const MAX_LEVEL = GUILD_FORGE_LEVELS.length;
const SLOTS = GUILD_FORGE_CONFIG.equipmentSlots;
const DEFAULTS = { from: 0, to: MAX_LEVEL, flame: false, wards: true, slots: SLOTS };

// ---------- helpers ----------

const fmt = (n) => formatNumber(n, n >= 100 ? 0 : 1);
const pct = (x) => `${formatNumber(x * 100, x < 0.1 ? 2 : 1)}%`;
const pctRound = (x) => `${formatNumber(x * 100, 0)}%`;
const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);

// ---------- small components ----------

function SelectField({ label, value, onChange, children }) {
  const id = useId();
  return (
    <div className="gf-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </div>
  );
}

function CheckField({ label, hint, checked, onChange }) {
  const id = useId();
  return (
    <label className="gf-check" htmlFor={id}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
    </label>
  );
}

function Stat({ label, value, sub }) {
  return (
    <div className="gf-stat">
      <dt>{label}</dt>
      <dd>{value}</dd>
      {sub && <p>{sub}</p>}
    </div>
  );
}

// ---------- component ----------

export default function GuildForgeCalculator() {
  const [from, setFrom] = useState(DEFAULTS.from);
  const [to, setTo] = useState(DEFAULTS.to);
  const [flame, setFlame] = useState(DEFAULTS.flame);
  const [wards, setWards] = useState(DEFAULTS.wards);
  const [slots, setSlots] = useState(DEFAULTS.slots);

  // Keep the target above the current level.
  const chooseFrom = (v) => {
    const n = Number(v);
    setFrom(n);
    if (to <= n) setTo(n + 1);
  };
  const chooseTo = (v) => {
    const n = Number(v);
    setTo(n);
    if (from >= n) setFrom(n - 1);
  };

  const reset = () => {
    setFrom(DEFAULTS.from);
    setTo(DEFAULTS.to);
    setFlame(DEFAULTS.flame);
    setWards(DEFAULTS.wards);
    setSlots(DEFAULTS.slots);
  };
  const changed =
    from !== DEFAULTS.from ||
    to !== DEFAULTS.to ||
    flame !== DEFAULTS.flame ||
    wards !== DEFAULTS.wards ||
    slots !== DEFAULTS.slots;

  const { steps, perSlot, clean, minScales, compare } = useMemo(() => {
    const steps = levelsBetween(from, to);
    const perSlot = expectedCost(from, to, flame, wards);
    const compare = [false, true].flatMap((useFlame) =>
      [true, false].map((useWards) => ({
        flame: useFlame,
        wards: useWards,
        ...expectedCost(from, to, useFlame, useWards),
        clean: cleanChance(from, to, useFlame),
      }))
    );
    return {
      steps,
      perSlot,
      clean: cleanChance(from, to, flame),
      minScales: noFailureScales(from, to),
      compare,
    };
  }, [from, to, flame, wards]);

  return (
    <div className="page page-xl gf-page">
      <h1>Guild Forge Calculator</h1>
      <p className="dash-sub">
        Expected Dragon Scales and wards to forge your gear. Patch {GUILD_FORGE_CONFIG.patch}.
      </p>
      <div className="gf-toolbar">
        <button type="button" className="gf-reset" onClick={reset} disabled={!changed}>
          Reset
        </button>
      </div>

      <div className="gf-grid gf-grid-2">
        <div className="gf-card">
          <h2>Setup</h2>
          <SelectField label="Current level" value={String(from)} onChange={chooseFrom}>
            {range(0, MAX_LEVEL - 1).map((l) => (
              <option key={l} value={l}>Level {l}</option>
            ))}
          </SelectField>
          <SelectField label="Target level" value={String(to)} onChange={chooseTo}>
            {range(1, MAX_LEVEL).map((l) => (
              <option key={l} value={l}>Level {l}</option>
            ))}
          </SelectField>
          <SelectField label="Slots to forge" value={String(slots)} onChange={(v) => setSlots(Number(v))}>
            {range(1, SLOTS).map((n) => (
              <option key={n} value={n}>{n} slot{n > 1 ? "s" : ""}{n === SLOTS ? " (all)" : ""}</option>
            ))}
          </SelectField>
          <CheckField
            label="Use flame"
            hint="Higher upgrade chance on every level"
            checked={flame}
            onChange={setFlame}
          />
          <CheckField
            label="Use wards"
            hint="A failure keeps your level. Without wards it resets to level 0."
            checked={wards}
            onChange={setWards}
          />
        </div>

        <div className="gf-card">
          <h2>Expected Cost</h2>
          <p className="gf-hint">
            Average over many tries, from level {from} to level {to} on {slots} slot{slots > 1 ? "s" : ""}.
          </p>
          <dl className="gf-stats">
            <Stat
              label="Dragon Scales"
              value={fmt(perSlot.scales * slots)}
              sub={`${fmt(perSlot.scales)} per slot`}
            />
            <Stat
              label="Wards"
              value={wards ? fmt(perSlot.wards * slots) : "None"}
              sub={wards ? `${fmt(perSlot.wards)} per slot` : "A failure resets to level 0"}
            />
            <Stat
              label="Attempts"
              value={fmt(perSlot.attempts * slots)}
              sub={`${fmt(perSlot.attempts)} per slot`}
            />
            <Stat
              label="No-failure run"
              value={pct(clean)}
              sub={`${fmt(minScales * slots)} scales if nothing fails`}
            />
            <Stat
              label="Slot bonus"
              value={`${pctRound(slotBonusAt(from))} to ${pctRound(slotBonusAt(to))}`}
              sub={`Affects ${GUILD_FORGE_CONFIG.rules.slotBonusAffects.join(", ")}`}
            />
          </dl>
        </div>
      </div>

      <div className="gf-card">
        <h2>Compare Ways To Forge</h2>
        <p className="gf-hint">The same {slots} slot{slots > 1 ? "s" : ""}, level {from} to {to}, four ways.</p>
        <div className="gf-table-wrap">
          <table className="gf-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Dragon Scales</th>
                <th>Wards</th>
                <th>Attempts</th>
              </tr>
            </thead>
            <tbody>
              {compare.map((c) => (
                <tr key={`${c.flame}-${c.wards}`} className={c.flame === flame && c.wards === wards ? "is-current" : undefined}>
                  <th scope="row">
                    {c.flame ? "Flame" : "Normal"}, {c.wards ? "with wards" : "no wards"}
                  </th>
                  <td>{fmt(c.scales * slots)}</td>
                  <td>{c.wards ? fmt(c.wards * slots) : "-"}</td>
                  <td>{fmt(c.attempts * slots)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="gf-card">
        <h2>Level By Level</h2>
        <p className="gf-hint">
          {wards
            ? "Each level is tried until it works. Expected values are for one slot."
            : "Without wards the levels depend on each other, so only the fixed numbers are shown."}
        </p>
        <div className="gf-table-wrap">
          <table className="gf-table">
            <thead>
              <tr>
                <th>Level</th>
                <th>Scales per try</th>
                <th>Chance</th>
                <th>Wards if failed</th>
                <th>Slot bonus</th>
                {wards && (
                  <>
                    <th>Expected tries</th>
                    <th>Expected scales</th>
                    <th>Expected wards</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {steps.map((l) => {
                const p = chanceOf(l, flame);
                return (
                  <tr key={l.targetLevel}>
                    <th scope="row">{l.targetLevel}</th>
                    <td>{l.dragonScalesPerAttempt}</td>
                    <td>{pctRound(p)}</td>
                    <td>{l.wardsOnFailure}</td>
                    <td>{pctRound(l.slotBonus)}</td>
                    {wards && (
                      <>
                        <td>{fmt(1 / p)}</td>
                        <td>{fmt(l.dragonScalesPerAttempt / p)}</td>
                        <td>{fmt((l.wardsOnFailure * (1 - p)) / p)}</td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}