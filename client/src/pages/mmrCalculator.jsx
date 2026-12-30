import { useEffect, useId, useMemo, useState } from "react";
import { characters } from "../data/characters/character.js";
import CharacterCell from "../components/CharacterCell.jsx";
import { formatNumber } from "../util/divineMountainCalc.js";

// girl score = (stars + 1) x weight
// total      = (sum of all girl scores) x (1 + 0.02 x rebirths)
const TIERS = [
  { name: "Mythic", weight: 70 },
  { name: "Legendary", weight: 25 },
  { name: "Epic", weight: 8 },
  { name: "Rare", weight: 2 },
];
const PIP_STARS = 5; // stars drawn on a card. Stars above this show as +1, +2... beside them.
const MAX_STARS = 99; // the + button stops here
const REBIRTH_BONUS = 0.02;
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

// Remembers your picks between visits. Anything that fails to load is just ignored.
const validNames = new Set(characters.map((c) => c.name));
function loadSaved() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!data) return null;
    const owned = Object.fromEntries(
      Object.entries(data.owned ?? {})
        .filter(([name, stars]) => validNames.has(name) && Number.isFinite(stars))
        .map(([name, stars]) => [name, clampStars(stars)])
    );
    return { owned, rebirths: String(data.rebirths ?? "0") };
  } catch {
    return null;
  }
}

// ---------- small components ----------

// Round box to type a star count (2 digits). The draft keeps what you type, even an empty box,
// until you leave the field, then it shows the real value again.
function StarInput({ name, stars, onSet }) {
  const [draft, setDraft] = useState(null);
  const change = (text) => {
    const digits = text.replace(/\D/g, "").slice(0, 2);
    if (digits === "") {
      setDraft("");
      return;
    }
    const n = clampStars(digits);
    setDraft(String(n));
    onSet(n);
  };
  return (
    <input
      className="mm-star-input"
      value={draft ?? String(stars)}
      onChange={(e) => change(e.target.value)}
      onFocus={(e) => e.target.select()}
      onBlur={() => setDraft(null)}
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      inputMode="numeric"
      maxLength={2}
      autoComplete="off"
      title="Type the star count"
      aria-label={`${name} stars`}
    />
  );
}

function CharacterCard({ name, weight, stars, onToggle, onStars, onSetStars }) {
  const owned = stars != null;
  return (
    <div className={`mm-card${owned ? " is-owned" : ""}`}>
      <button type="button" className="mm-card-main" aria-pressed={owned} onClick={onToggle}>
        <CharacterCell name={name} />
        <span className="mm-status">{owned ? "Owned" : "Tap if you own her"}</span>
      </button>

      {owned && (
        <div className="mm-card-foot">
          <div className="mm-stepper">
            <button
              type="button"
              aria-label={`Remove a star from ${name}`}
              disabled={stars <= 0}
              onClick={() => onStars(-1)}
            >
              &minus;
            </button>
            <span className="mm-rating" role="img" aria-label={`${stars} stars`}>
              <span className="mm-pips" aria-hidden="true">
                {Array.from({ length: PIP_STARS }, (_, i) => (
                  <span key={i} className={i < stars ? "is-on" : undefined}>&#9733;</span>
                ))}
              </span>
              {stars > PIP_STARS && <span className="mm-extra">+{stars - PIP_STARS}</span>}
            </span>
            <button
              type="button"
              aria-label={`Add a star to ${name}`}
              disabled={stars >= MAX_STARS}
              onClick={() => onStars(1)}
            >
              +
            </button>
          </div>
          <div className="mm-card-edit">
            <StarInput name={name} stars={stars} onSet={onSetStars} />
            <p className="mm-points">
              <strong>{fmt((stars + 1) * weight)}</strong> pts
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- component ----------

export default function MmrCalculator() {
  // owned: { "Character name": stars }. A name that is missing means you don't have her.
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
      else next[name] = 0;
      return next;
    });
  const changeStars = (name, delta) =>
    setOwned((prev) => ({ ...prev, [name]: clampStars((prev[name] ?? 0) + delta) }));
  const setStars = (name, n) => setOwned((prev) => ({ ...prev, [name]: clampStars(n) }));

  // mode: "own" keeps the stars you already set, "max" sets every girl to 5 stars, "clear" removes them.
  const bulk = (tier, mode) =>
    setOwned((prev) => {
      const next = { ...prev };
      for (const c of characters.filter((x) => x.tier === tier)) {
        if (mode === "clear") delete next[c.name];
        else if (mode === "max") next[c.name] = PIP_STARS;
        else if (!(c.name in next)) next[c.name] = 0;
      }
      return next;
    });

  const reset = () => {
    setOwned({});
    setRebirths("0");
  };

  const rebirthCount = parseRebirths(rebirths);

  const { perTier, girlTotal, multiplier, total, ownedCount } = useMemo(() => {
    const perTier = TIERS.map(({ name, weight }) => {
      const list = characters.filter((c) => c.tier === name);
      const have = list.filter((c) => c.name in owned);
      const score = have.reduce((t, c) => t + (owned[c.name] + 1) * weight, 0);
      return { name, weight, count: list.length, owned: have.length, score };
    });
    const girlTotal = perTier.reduce((t, x) => t + x.score, 0);
    const multiplier = 1 + REBIRTH_BONUS * rebirthCount;
    return {
      perTier,
      girlTotal,
      multiplier,
      total: round2(girlTotal * multiplier),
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
        Tap each girl you own, then set her stars. Your MMR score updates as you go.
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
                      stars={owned[c.name]}
                      onToggle={() => toggle(c.name)}
                      onStars={(delta) => changeStars(c.name, delta)}
                      onSetStars={(n) => setStars(c.name, n)}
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
            <p className="mm-total" aria-live="polite">{fmt(total)}</p>
            <p className="mm-formula">
              {fmt(girlTotal)} girl score &times; {formatNumber(multiplier, 2)} rebirth bonus
            </p>

            <div className="mm-field">
              <label htmlFor={rebirthId}>Rebirths</label>
              <input
                id={rebirthId}
                value={rebirths}
                onChange={(e) => setRebirths(e.target.value)}
                inputMode="numeric"
                autoComplete="off"
              />
              <small>Each rebirth adds {formatNumber(REBIRTH_BONUS * 100, 0)}% to the total.</small>
            </div>

            <table className="mm-table">
              <thead>
                <tr><th>Tier</th><th>Owned</th><th>Score</th></tr>
              </thead>
              <tbody>
                {perTier.map((t) => (
                  <tr key={t.name} data-tier={t.name}>
                    <th scope="row">{t.name}</th>
                    <td>{t.owned}/{t.count}</td>
                    <td>{fmt(t.score)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Total</th>
                  <td>{ownedCount}/{characters.length}</td>
                  <td>{fmt(girlTotal)}</td>
                </tr>
              </tfoot>
            </table>

            <button type="button" className="mm-reset" onClick={reset} disabled={!hasChanges}>
              Reset all
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}