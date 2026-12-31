import { useEffect, useId, useMemo, useState } from "react";
import { characters } from "../data/characters/character.js";
import CharacterCell from "../components/CharacterCell.jsx";
import { formatNumber } from "../util/divineMountainCalc.js";

// Destiny is the star: D0 = 0 stars, D1 = 1 star and so on.
// Formula 1 (by stars):  girl score = (stars + 1) x weight
// Formula 2 (by copies): girl score = (every copy she is worth) x weight   (NOT CONFIRMED)
//   copies = 1 (the girl herself) + copies spent making her stars + spare copies
// total = (sum of all girl scores) x (1 + 0.02 x rebirths)
const TIERS = [
  { name: "Mythic", weight: 70 },
  { name: "Legendary", weight: 25 },
  { name: "Epic", weight: 8 },
  { name: "Rare", weight: 2 },
];
const PIP_STARS = 5; // stars drawn on a card. Stars above this show as +1, +2... beside them.
const MAX_STARS = 99; // the star + button stops here
const MAX_COPIES = 99; // spare copies stop here
const REBIRTH_BONUS = 0.02;

// Copies a star costs, by the destiny level it makes: [from D, to D, copies per star].
// Your table: D6 = 1, D7-8 = 2, D9-10 = 3, D11-12 = 4, D13-16 = 5, D17+ = 10.
// D1 to D5 are not in your table, so they are assumed to cost 1 copy each (like D6).
const COPY_COST = [
  [1, 6, 1],
  [7, 8, 2],
  [9, 10, 3],
  [11, 12, 4],
  [13, 16, 5],
  [17, Infinity, 10],
];

const FILTERS = [
  ["all", "All"],
  ["owned", "Owned"],
  ["missing", "Missing"],
];
const STORAGE_KEY = "mmrCalculator";

// ---------- helpers ----------

const clampStars = (n) => Math.min(MAX_STARS, Math.max(0, Math.floor(Number(n)) || 0));
const parseRebirths = (text) => Math.max(0, Math.floor(Number(String(text).replace(",", "."))) || 0);
const fmt = (n) => formatNumber(n, Number.isInteger(n) ? 0 : 2);
const round2 = (n) => Math.round(n * 100) / 100;

// Copies needed to make the star at destiny level `level`.
const costOf = (level) => COPY_COST.find(([from, to]) => level >= from && level <= to)?.[2] ?? 1;
// Copies spent to get from D0 up to `stars`.
const spentCopies = (stars) => {
  let total = 0;
  for (let level = 1; level <= stars; level += 1) total += costOf(level);
  return total;
};
// Spare copies are copies that haven't made a star. You can hold more than the next star costs:
// they are not turned into stars, they just count in the copy formula.
const clampSpare = (n) => Math.min(MAX_COPIES, Math.max(0, Math.floor(Number(n)) || 0));
const normalize = (e) => ({ stars: clampStars(e.stars), copies: clampSpare(e.copies) });
// Every copy she is worth: the girl herself + copies spent on stars + spare copies.
const copiesCounted = (e) => 1 + spentCopies(e.stars) + e.copies;

const starScore = (entry, weight) => (entry.stars + 1) * weight;
const copyScore = (entry, weight) => copiesCounted(entry) * weight;

const rangeText = (from, to) => (from === to ? `D${from}` : to === Infinity ? `D${from}+` : `D${from}-${to}`);

// Remembers your picks between visits. Anything that fails to load is just ignored.
const validNames = new Set(characters.map((c) => c.name));
function loadSaved() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!data) return null;
    const owned = {};
    for (const [name, value] of Object.entries(data.owned ?? {})) {
      if (!validNames.has(name)) continue;
      // older saves stored just the star number
      const entry = typeof value === "number" ? { stars: value, copies: 0 } : value;
      if (!entry || !Number.isFinite(entry.stars)) continue;
      owned[name] = normalize(entry);
    }
    return { owned, rebirths: String(data.rebirths ?? "0") };
  } catch {
    return null;
  }
}

// ---------- small components ----------

// Round box to type a 2-digit number. The draft keeps what you type, even an empty box,
// until you leave the field, then it shows the real value again.
function CountInput({ label, value, clamp, onSet, disabled = false }) {
  const [draft, setDraft] = useState(null);
  const change = (text) => {
    const digits = text.replace(/\D/g, "").slice(0, 2);
    if (digits === "") {
      setDraft("");
      return;
    }
    const n = clamp(digits);
    setDraft(String(n));
    onSet(n);
  };
  return (
    <input
      className="mm-star-input"
      value={draft ?? String(value)}
      onChange={(e) => change(e.target.value)}
      onFocus={(e) => e.target.select()}
      onBlur={() => setDraft(null)}
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      inputMode="numeric"
      maxLength={2}
      disabled={disabled}
      autoComplete="off"
      title={label}
      aria-label={label}
    />
  );
}

function CharacterCard({ name, weight, entry, onToggle, onStars, onSetStars, onCopies, onSetCopies }) {
  const owned = entry != null;
  const need = owned ? costOf(entry.stars + 1) : 1; // copies the next star costs
  const enough = owned && entry.copies >= need;
  return (
    <div className={`mm-card${owned ? " is-owned" : ""}`}>
      <button type="button" className="mm-card-main" aria-pressed={owned} onClick={onToggle}>
        <CharacterCell name={name} />
        <span className="mm-status">{owned ? "Owned" : "Tap if you own her"}</span>
      </button>

      {owned && (
        <div className="mm-card-foot">
          <div className="mm-block">
            <p className="mm-block-label">
              Stars <span className="mm-dbadge">D{entry.stars}</span>
            </p>
            <div className="mm-stepper">
              <button
                type="button"
                aria-label={`Remove a star from ${name}`}
                disabled={entry.stars <= 0}
                onClick={() => onStars(-1)}
              >
                &minus;
              </button>
              <span className="mm-rating" role="img" aria-label={`${entry.stars} stars`}>
                <span className="mm-pips" aria-hidden="true">
                  {Array.from({ length: PIP_STARS }, (_, i) => (
                    <span key={i} className={i < entry.stars ? "is-on" : undefined}>&#9733;</span>
                  ))}
                </span>
                {entry.stars > PIP_STARS && <span className="mm-extra">+{entry.stars - PIP_STARS}</span>}
              </span>
              <button
                type="button"
                aria-label={`Add a star to ${name}`}
                disabled={entry.stars >= MAX_STARS}
                onClick={() => onStars(1)}
              >
                +
              </button>
            </div>
            <div className="mm-card-edit">
              <CountInput
                label={`${name} stars`}
                value={entry.stars}
                clamp={clampStars}
                onSet={onSetStars}
              />
            </div>
          </div>

          <div className="mm-block">
            <p className="mm-block-label">
              Spare copies{" "}
              <span className={`mm-dbadge${enough ? " is-over" : ""}`}>
                {entry.copies}/{need}
              </span>
            </p>
            <div className="mm-stepper mm-stepper-copy">
              <button
                type="button"
                aria-label={`Remove a spare copy of ${name}`}
                disabled={entry.copies <= 0}
                onClick={() => onCopies(-1)}
              >
                &minus;
              </button>
              <CountInput
                label={`${name} spare copies`}
                value={entry.copies}
                clamp={clampSpare}
                onSet={onSetCopies}
              />
              <button
                type="button"
                aria-label={`Add a spare copy of ${name}`}
                disabled={entry.copies >= MAX_COPIES}
                onClick={() => onCopies(1)}
              >
                +
              </button>
            </div>
            <p className="mm-points">
              Next star needs {need} {need === 1 ? "copy" : "copies"}.
              {enough && " You have enough, but they still count as copies."}
            </p>
          </div>

          <div className="mm-card-score" title="Star formula / copy formula">
            <p>
              <strong>{fmt(starScore(entry, weight))}</strong> pt
              <small>stars</small>
            </p>
            <span aria-hidden="true">/</span>
            <p>
              <strong>{fmt(copyScore(entry, weight))}</strong> pt
              <small>copies</small>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- component ----------

export default function MmrCalculator() {
  // owned: { "Character name": { stars, copies } }. A name that is missing means you don't have her.
  const [owned, setOwned] = useState(() => loadSaved()?.owned ?? {});
  const [rebirths, setRebirths] = useState(() => loadSaved()?.rebirths ?? "0");
  const [query, setQuery] = useState("");
  const [show, setShow] = useState("all");
  const rebirthId = useId();
  const searchId = useId();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ owned, rebirths }));
    } catch {
      // storage can be blocked or full, the calculator still works without it
    }
  }, [owned, rebirths]);

  const toggle = (name) =>
    setOwned((prev) => {
      const next = { ...prev };
      if (name in next) delete next[name];
      else next[name] = { stars: 0, copies: 0 };
      return next;
    });
  const edit = (name, fn) =>
    setOwned((prev) => (prev[name] ? { ...prev, [name]: normalize(fn(prev[name])) } : prev));
  const changeStars = (name, delta) => edit(name, (e) => ({ ...e, stars: e.stars + delta }));
  const setStars = (name, n) => edit(name, (e) => ({ ...e, stars: n }));
  const changeCopies = (name, delta) => edit(name, (e) => ({ ...e, copies: e.copies + delta }));
  const setCopies = (name, n) => edit(name, (e) => ({ ...e, copies: n }));

  // mode: "own" adds girls you don't have yet, "max" sets every girl to 5 stars, "clear" removes them.
  const bulk = (tier, mode) =>
    setOwned((prev) => {
      const next = { ...prev };
      for (const c of characters.filter((x) => x.tier === tier)) {
        if (mode === "clear") delete next[c.name];
        else if (mode === "max") next[c.name] = normalize({ copies: 0, ...next[c.name], stars: PIP_STARS });
        else if (!(c.name in next)) next[c.name] = { stars: 0, copies: 0 };
      }
      return next;
    });

  const reset = () => {
    setOwned({});
    setRebirths("0");
  };

  const rebirthCount = parseRebirths(rebirths);

  const { perTier, multiplier, starTotal, copyTotal, starGirls, copyGirls, ownedCount } = useMemo(() => {
    const perTier = TIERS.map(({ name, weight }) => {
      const list = characters.filter((c) => c.tier === name);
      const have = list.filter((c) => c.name in owned);
      return {
        name,
        count: list.length,
        owned: have.length,
        stars: have.reduce((t, c) => t + starScore(owned[c.name], weight), 0),
        copies: have.reduce((t, c) => t + copyScore(owned[c.name], weight), 0),
      };
    });
    const starGirls = perTier.reduce((t, x) => t + x.stars, 0);
    const copyGirls = perTier.reduce((t, x) => t + x.copies, 0);
    const multiplier = 1 + REBIRTH_BONUS * rebirthCount;
    return {
      perTier,
      multiplier,
      starGirls,
      copyGirls,
      starTotal: round2(starGirls * multiplier),
      copyTotal: round2(copyGirls * multiplier),
      ownedCount: perTier.reduce((t, x) => t + x.owned, 0),
    };
  }, [owned, rebirthCount]);

  const needle = query.trim().toLowerCase();
  const visible = (c) => {
    if (needle && !c.name.toLowerCase().includes(needle)) return false;
    if (show === "owned") return c.name in owned;
    if (show === "missing") return !(c.name in owned);
    return true;
  };
  const anyVisible = characters.some((c) => TIERS.some((t) => t.name === c.tier) && visible(c));

  const hasChanges = ownedCount > 0 || rebirths !== "0";

  return (
    <div className="page page-xl mm-page">
      <h1>MMR Calculator</h1>
      <p className="dash-sub">
        Tap each girl you own, then set her stars (destiny) and any spare copies. Both MMR formulas update as you go.
      </p>

      <div className="mm-layout">
        <section className="mm-main" aria-label="Characters">
          <div className="mm-toolbar">
            <div className="mm-search">
              <label htmlFor={searchId} className="mm-sr">Search characters</label>
              <input
                id={searchId}
                type="search"
                placeholder="Search by name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
              />
            </div>
            <div className="mm-segment" role="group" aria-label="Show characters">
              {FILTERS.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={show === key ? "is-active" : undefined}
                  aria-pressed={show === key}
                  onClick={() => setShow(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {TIERS.map(({ name: tier, weight }) => {
            const list = characters.filter((c) => c.tier === tier && visible(c));
            if (list.length === 0) return null;
            const stat = perTier.find((t) => t.name === tier);
            return (
              <div key={tier} className="mm-tier" data-tier={tier}>
                <div className="mm-tier-head">
                  <h2>{tier}</h2>
                  <span className="mm-tier-meta">
                    {stat.owned}/{stat.count} owned &middot; weight {weight}
                  </span>
                  <div className="mm-tier-actions">
                    <button type="button" onClick={() => bulk(tier, "own")}>Own all</button>
                    <button type="button" onClick={() => bulk(tier, "max")}>{PIP_STARS} stars</button>
                    <button type="button" onClick={() => bulk(tier, "clear")}>Clear</button>
                  </div>
                </div>
                <div className="mm-grid">
                  {list.map((c) => (
                    <CharacterCard
                      key={c.name}
                      name={c.name}
                      weight={weight}
                      entry={owned[c.name]}
                      onToggle={() => toggle(c.name)}
                      onStars={(delta) => changeStars(c.name, delta)}
                      onSetStars={(n) => setStars(c.name, n)}
                      onCopies={(delta) => changeCopies(c.name, delta)}
                      onSetCopies={(n) => setCopies(c.name, n)}
                    />
                  ))}
                </div>
              </div>
            );
          })}

          {!anyVisible && <p className="mm-empty">No characters match.</p>}
        </section>

        <aside className="mm-side" aria-label="Your MMR">
          <div className="mm-summary">
            <h2>Your MMR</h2>

            <div className="mm-totals">
              <div className="mm-total-box">
                <p className="mm-total-label">By stars</p>
                <p className="mm-total" aria-live="polite">{fmt(starTotal)}</p>
                <p className="mm-formula">
                  {fmt(starGirls)} &times; {formatNumber(multiplier, 2)}
                </p>
              </div>
              <div className="mm-total-box is-alt">
                <p className="mm-total-label">
                  By copies <span className="mm-tag">Unconfirmed</span>
                </p>
                <p className="mm-total" aria-live="polite">{fmt(copyTotal)}</p>
                <p className="mm-formula">
                  {fmt(copyGirls)} &times; {formatNumber(multiplier, 2)}
                </p>
              </div>
            </div>

            <div className="mm-field">
              <label htmlFor={rebirthId}>Rebirths</label>
              <input
                id={rebirthId}
                value={rebirths}
                onChange={(e) => setRebirths(e.target.value)}
                inputMode="numeric"
                autoComplete="off"
              />
              <small>Each rebirth adds {formatNumber(REBIRTH_BONUS * 100, 0)}% to both totals.</small>
            </div>

            <table className="mm-table">
              <thead>
                <tr><th>Tier</th><th>Owned</th><th>Stars</th><th>Copies</th></tr>
              </thead>
              <tbody>
                {perTier.map((t) => (
                  <tr key={t.name} data-tier={t.name}>
                    <th scope="row">{t.name}</th>
                    <td>{t.owned}/{t.count}</td>
                    <td>{fmt(t.stars)}</td>
                    <td>{fmt(t.copies)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Total</th>
                  <td>{ownedCount}/{characters.length}</td>
                  <td>{fmt(starGirls)}</td>
                  <td>{fmt(copyGirls)}</td>
                </tr>
              </tfoot>
            </table>

            <details className="mm-how">
              <summary>How copies are counted</summary>
              <p>
                Stars are destiny levels: D0 is 0 stars, D1 is 1 star. The star formula is
                (stars + 1) &times; weight. The copy formula counts every copy a girl is worth: the
                girl herself, the copies spent on her stars, and her spare copies. Spare copies can go over
                what the next star costs. They are not turned into stars, they just add to the copy total.
              </p>
              <ul>
                {COPY_COST.map(([from, to, cost]) => (
                  <li key={from}>
                    {rangeText(from, to)}: {cost} {cost === 1 ? "copy" : "copies"} per star
                  </li>
                ))}
              </ul>
            </details>

            <button type="button" className="mm-reset" onClick={reset} disabled={!hasChanges}>
              Reset all
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}