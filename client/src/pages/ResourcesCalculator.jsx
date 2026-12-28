import { useId, useMemo, useState } from "react";
import { BATTLE_PASSES } from "../data/resource/battlePass.js";
import { LEADERBOARD_REWARDS } from "../data/resource/eventLeaderboard.js";
import { QUEST_MILESTONE_REWARDS } from "../data/resource/task.js";
import { DUNGEON_REWARDS } from "../data/resource/dungeon.js";
import { formatNumber } from "../util/divineMountainCalc.js";

// How many days one cycle of each source lasts. Change these if the game changes.
const QUEST_DAYS = { daily: 1, weekly: 7, monthly: 30 };
const PASS_DAYS = { normal: 27, weekly_divine_mountain: 7, astral_arena: 7 };
const BOARD_DAYS = 7; // every leaderboard pays out weekly (Astral Arena too)
const DAY_PRESETS = [7, 27, 30];
const DEFAULT_DAYS = "30";
// What the daily check-in gives, once a day.
const DAILY_CHECK_IN = { "Summoning Points": 1, Hammer: 50, "Pet Ticket": 1 };
// true: guaranteedRewards are given for EACH key used. false: once per day if you run the dungeon at all.
const DUNGEON_REWARD_PER_KEY = true;
// Every full 100 levels adds +1 to each guaranteed reward: levels 1-100 = +0, 101-200 = +1, 201-300 = +2.
const DUNGEON_LEVEL_STEP = 100;

// ---------- helpers ----------

const fmt = (n) => formatNumber(n, Number.isInteger(n) ? 0 : 2);

// Add one reward table into a running { item: amount } map.
// A "box" entry holds a box id, not an amount, so it counts as one "Box <id>".
function addItems(target, items) {
  for (const [name, value] of Object.entries(items)) {
    const key = name === "box" ? `Box ${value}` : name;
    const amount = name === "box" ? 1 : value;
    target[key] = (target[key] ?? 0) + amount;
  }
  return target;
}

const dungeonLevel = (v) => Math.max(1, Math.floor(Number(v)) || 1);
const levelBonus = (level) => Math.floor((level - 1) / DUNGEON_LEVEL_STEP);

const itemsText = (items) =>
  Object.entries(items)
    .map(([name, amount]) => `${name} ${fmt(amount)}`)
    .join(", ");

// A quest chest at N points also gives every lower chest, so add them all up.
function questItems(quest, reached) {
  const total = {};
  for (const [points, items] of Object.entries(quest.milestones)) {
    if (Number(points) <= reached) addItems(total, items);
  }
  return total;
}

// ---------- small components ----------

function SelectField({ label, value, onChange, children }) {
  const id = useId();
  return (
    <div className="res-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </div>
  );
}

function ResetButton({ onClick, disabled, label, all = false }) {
  return (
    <button
      type="button"
      className={`res-reset${all ? " res-reset-all" : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
    >
      {all ? "Reset all" : "Reset"}
    </button>
  );
}

function CheckField({ label, checked, onChange }) {
  const id = useId();
  return (
    <label className="res-check" htmlFor={id}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

function NumberField({ label, value, onChange }) {
  const id = useId();
  return (
    <div className="res-field res-field-level">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        inputMode="numeric"
      />
    </div>
  );
}

// ---------- component ----------

export default function ResourceCalculator() {
  // Nothing is selected at the start.
  const [days, setDays] = useState(DEFAULT_DAYS);
  const [quests, setQuests] = useState({});
  const [passes, setPasses] = useState({});
  const [boards, setBoards] = useState({});
  const [checkIn, setCheckIn] = useState(false);
  const [dungeons, setDungeons] = useState({});
  const [levels, setLevels] = useState({});

  const setIn = (setter) => (key, value) => setter((prev) => ({ ...prev, [key]: value }));
  const setQuest = setIn(setQuests);
  const setPassTrack = (key, track, checked) =>
    setPasses((prev) => ({ ...prev, [key]: { ...(prev[key] ?? {}), [track]: checked } }));
  const setBoard = setIn(setBoards);
  const setDungeon = setIn(setDungeons);
  const setLevel = setIn(setLevels);

  // Reset one card, or everything.
  const resetQuests = () => setQuests({});
  const resetPasses = () => setPasses({});
  const resetBoards = () => setBoards({});
  const resetDaily = () => {
    setCheckIn(false);
    setDungeons({});
    setLevels({});
  };
  const resetDays = () => setDays(DEFAULT_DAYS);
  const resetAll = () => {
    resetQuests();
    resetPasses();
    resetBoards();
    resetDaily();
    resetDays();
  };

  const hasQuests = Object.values(quests).some((v) => v !== "");
  const hasPasses = Object.values(passes).some((v) => v.free || v.premium);
  const hasBoards = Object.values(boards).some((v) => v !== "");
  const hasDaily =
    checkIn ||
    Object.values(dungeons).some((v) => v !== "0") ||
    Object.values(levels).some((v) => v !== "1");
  const hasDays = days !== DEFAULT_DAYS;

  const span = Math.max(0, Number(String(days).replace(",", ".")) || 0);

  // Every reward source the player picked: { id, label, days, items } (items are per cycle).
  const sources = useMemo(() => {
    const list = [];

    for (const [key, quest] of Object.entries(QUEST_MILESTONE_REWARDS)) {
      const reached = quests[key];
      if (reached == null || reached === "") continue;
      list.push({
        id: `quest-${key}`,
        label: `${quest.label} (chest ${reached})`,
        days: QUEST_DAYS[key],
        items: questItems(quest, Number(reached)),
      });
    }

    if (checkIn) {
      list.push({ id: "daily-check-in", label: "Daily check-in", days: 1, items: { ...DAILY_CHECK_IN } });
    }

    for (const [key, dungeon] of Object.entries(DUNGEON_REWARDS)) {
      const keys = Number(dungeons[key] ?? 0);
      if (!keys) continue;
      const level = dungeonLevel(levels[key]);
      const bonus = levelBonus(level);
      const times = DUNGEON_REWARD_PER_KEY ? keys : 1;
      const items = {};
      for (const [name, amount] of Object.entries(dungeon.guaranteedRewards)) {
        items[name] = (amount + bonus) * times;
      }
      list.push({
        id: `dungeon-${key}`,
        label: `${dungeon.label} (level ${level}, ${keys} key${keys > 1 ? "s" : ""} a day)`,
        days: 1,
        items,
      });
    }

    for (const [key, pass] of Object.entries(BATTLE_PASSES)) {
      const track = passes[key] ?? {};
      if (!track.free && !track.premium) continue;
      const items = {};
      if (track.free) addItems(items, pass.free);
      if (track.premium) addItems(items, pass.premium);
      const tracks = [track.free && "free", track.premium && "premium"].filter(Boolean).join(" + ");
      list.push({
        id: `pass-${key}`,
        label: `${pass.label} (${tracks})`,
        days: PASS_DAYS[key] ?? 7,
        items,
      });
    }

    for (const [key, board] of Object.entries(LEADERBOARD_REWARDS)) {
      const tier = boards[key];
      if (tier == null || tier === "") continue;
      list.push({
        id: `board-${key}`,
        label: `${board.label} (rank ${tier})`,
        days: BOARD_DAYS,
        items: addItems({}, board.tiers[tier]),
      });
    }

    return list;
  }, [quests, passes, boards, checkIn, dungeons, levels]);

  // Average income per day for each item, summed over every source.
  const totals = useMemo(() => {
    const perDay = {};
    for (const s of sources) {
      for (const [name, amount] of Object.entries(s.items)) {
        perDay[name] = (perDay[name] ?? 0) + amount / s.days;
      }
    }
    return Object.entries(perDay)
      .map(([name, rate]) => ({ name, rate }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [sources]);

  return (
    <div className="page page-xl res-page">
      <h1>Resource Calculator</h1>
      <p className="dash-sub">
        Pick what you do in the game. Totals are your average income from every source you choose.
      </p>
      <div className="res-toolbar">
        <ResetButton
          all
          label="Reset everything"
          onClick={resetAll}
          disabled={!(hasQuests || hasPasses || hasBoards || hasDaily || hasDays)}
        />
      </div>

      <section className="res-shell">
        <div className="res-grid res-grid-cards">
          <div className="res-card">
            <div className="res-card-head">
              <h2>Quests</h2>
              <ResetButton label="Reset quests" onClick={resetQuests} disabled={!hasQuests} />
            </div>
            <p className="res-hint">
              Pick the highest chest you usually finish. Reaching a chest also gives all the lower ones.
            </p>
            {Object.entries(QUEST_MILESTONE_REWARDS).map(([key, quest]) => (
              <SelectField
                key={key}
                label={`${quest.label} (every ${QUEST_DAYS[key]} day${QUEST_DAYS[key] > 1 ? "s" : ""})`}
                value={quests[key] ?? ""}
                onChange={(v) => setQuest(key, v)}
              >
                <option value="">None</option>
                {Object.keys(quest.milestones).map((points) => (
                  <option key={points} value={points}>Chest at {points} points</option>
                ))}
              </SelectField>
            ))}
          </div>

          <div className="res-card">
            <div className="res-card-head">
              <h2>Daily</h2>
              <ResetButton label="Reset daily" onClick={resetDaily} disabled={!hasDaily} />
            </div>
            <p className="res-hint">
              The daily check-in gives {itemsText(DAILY_CHECK_IN)} a day. Pick how many keys you
              spend in each dungeon every day and your dungeon level. Every {DUNGEON_LEVEL_STEP} levels adds
              +1 to each guaranteed reward (level {DUNGEON_LEVEL_STEP + 1} = +1).
            </p>
            <CheckField label="Daily check-in (every day)" checked={checkIn} onChange={setCheckIn} />
            {Object.entries(DUNGEON_REWARDS).map(([key, dungeon]) => (
              <div key={key} className="res-dungeon">
                <SelectField
                  label={`${dungeon.label} (${dungeon.keysPerDay} keys a day)`}
                  value={dungeons[key] ?? "0"}
                  onChange={(v) => setDungeon(key, v)}
                >
                  {Array.from({ length: dungeon.keysPerDay + 1 }, (_, n) => (
                    <option key={n} value={String(n)}>
                      {n === 0 ? "Not running" : `${n} key${n > 1 ? "s" : ""} a day`}
                    </option>
                  ))}
                </SelectField>
                <NumberField label="Level" value={levels[key] ?? "1"} onChange={(v) => setLevel(key, v)} />
              </div>
            ))}
          </div>

          <div className="res-card">
            <div className="res-card-head">
              <h2>Battle Passes</h2>
              <ResetButton label="Reset battle passes" onClick={resetPasses} disabled={!hasPasses} />
            </div>
            <p className="res-hint">Tick the tracks you claim. Premium rewards are added on top of the free ones.</p>
            {Object.entries(BATTLE_PASSES).map(([key, pass]) => (
              <div key={key} className="res-check-group">
                <p className="res-check-title">
                  {pass.label} (every {PASS_DAYS[key] ?? 7} days)
                </p>
                <div className="res-checks">
                  <CheckField
                    label="Free track"
                    checked={!!passes[key]?.free}
                    onChange={(v) => setPassTrack(key, "free", v)}
                  />
                  <CheckField
                    label="Premium track"
                    checked={!!passes[key]?.premium}
                    onChange={(v) => setPassTrack(key, "premium", v)}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="res-card">
            <div className="res-card-head">
              <h2>Leaderboards</h2>
              <ResetButton label="Reset leaderboards" onClick={resetBoards} disabled={!hasBoards} />
            </div>
            <p className="res-hint">Pick the rank you usually finish at. All of them pay out weekly.</p>
            {Object.entries(LEADERBOARD_REWARDS).map(([key, board]) => (
              <SelectField
                key={key}
                label={board.label}
                value={boards[key] ?? ""}
                onChange={(v) => setBoard(key, v)}
              >
                <option value="">Not taking part</option>
                {Object.keys(board.tiers).map((tier) => (
                  <option key={tier} value={tier}>Rank {tier}</option>
                ))}
              </SelectField>
            ))}
          </div>
        </div>

        <div className="res-grid res-grid-2">
          <div className="res-card">
            <div className="res-card-head">
              <h2>Total Resources</h2>
              <ResetButton label="Reset days to count" onClick={resetDays} disabled={!hasDays} />
            </div>
            <div className="res-days">
              <div className="res-field res-field-days">
                <label htmlFor="resource-days">Days to count</label>
                <input
                  id="resource-days"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  autoComplete="off"
                  inputMode="decimal"
                />
              </div>
              <div className="res-chips" role="group" aria-label="Quick day counts">
                {DAY_PRESETS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`res-chip${span === d ? " is-active" : ""}`}
                    onClick={() => setDays(String(d))}
                  >
                    {d} days
                  </button>
                ))}
              </div>
            </div>
            <p className="res-hint">27 days is one normal battle pass.</p>
            <div className="res-table-wrap">
              <table className="res-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Per day</th>
                    <th>Per week</th>
                    <th className="res-strong">Over {fmt(span)} days</th>
                  </tr>
                </thead>
                <tbody>
                  {totals.length === 0 && (
                    <tr>
                      <td colSpan={4} className="res-left">
                        Pick a quest chest, battle pass or leaderboard rank to see totals.
                      </td>
                    </tr>
                  )}
                  {totals.map((t) => (
                    <tr key={t.name}>
                      <th scope="row" className="res-left">{t.name}</th>
                      <td>{fmt(t.rate)}</td>
                      <td>{fmt(t.rate * 7)}</td>
                      <td className="res-strong">{fmt(t.rate * span)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="res-card">
            <h2>By Source</h2>
            <p className="res-hint">What one full cycle of each source gives you.</p>
            <div className="res-table-wrap">
              <table className="res-table">
                <thead>
                  <tr><th>Source</th><th>Cycle</th><th className="res-left">Rewards per cycle</th></tr>
                </thead>
                <tbody>
                  {sources.length === 0 && (
                    <tr><td colSpan={3} className="res-left">Nothing selected yet.</td></tr>
                  )}
                  {sources.map((s) => (
                    <tr key={s.id}>
                      <th scope="row" className="res-left">{s.label}</th>
                      <td>{s.days} {s.days === 1 ? "day" : "days"}</td>
                      <td className="res-left">{itemsText(s.items)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}