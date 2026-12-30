// Expected-cost maths for the guild forge. Reads the level table from data/guildForge.js.
//
// Wards:    a failed attempt keeps your level but uses up `wardsOnFailure` wards.
// No wards: a failed attempt resets the slot to level 0, so you climb again from the start.
// Every attempt costs `dragonScalesPerAttempt`, whether it works or not.

import { GUILD_FORGE_LEVELS } from "../data/guildForge.js";

export const chanceOf = (level, flame) =>
  flame ? level.flameUpgradeChance : level.normalUpgradeChance;

// The levels you pass through going from `from` to `to`.
export const levelsBetween = (from, to) =>
  GUILD_FORGE_LEVELS.filter((l) => l.targetLevel > from && l.targetLevel <= to);

// Bonus a slot has at a level (level 0 has none).
export const slotBonusAt = (level) =>
  level <= 0 ? 0 : GUILD_FORGE_LEVELS.find((l) => l.targetLevel === level)?.slotBonus ?? 0;

// Dragon scales if no attempt ever fails.
export const noFailureScales = (from, to) =>
  levelsBetween(from, to).reduce((t, l) => t + l.dragonScalesPerAttempt, 0);

// Chance that every attempt on the way succeeds.
export const cleanChance = (from, to, flame) =>
  levelsBetween(from, to).reduce((t, l) => t * chanceOf(l, flame), 1);

// With wards every level is its own little problem: 1 / chance attempts on average.
function withWards(from, to, flame) {
  let scales = 0;
  let wards = 0;
  let attempts = 0;
  for (const l of levelsBetween(from, to)) {
    const p = chanceOf(l, flame);
    scales += l.dragonScalesPerAttempt / p;
    wards += (l.wardsOnFailure * (1 - p)) / p;
    attempts += 1 / p;
  }
  return { scales, wards, attempts };
}

// Without wards a failure sends you back to level 0. Write the cost from level s as
// E(s) = a(s) + b(s) * E(0) and solve for E(0) first, then read off E(from).
function withoutWards(from, to, flame) {
  const steps = GUILD_FORGE_LEVELS.filter((l) => l.targetLevel <= to); // steps[s] is level s + 1
  const chain = (costOf) => {
    const a = [];
    const b = [];
    a[to] = 0;
    b[to] = 0;
    for (let s = to - 1; s >= 0; s -= 1) {
      const p = chanceOf(steps[s], flame);
      a[s] = costOf(steps[s]) + p * a[s + 1];
      b[s] = p * b[s + 1] + (1 - p);
    }
    const fromZero = a[0] / (1 - b[0]);
    return a[from] + b[from] * fromZero;
  };
  return {
    scales: chain((l) => l.dragonScalesPerAttempt),
    wards: 0,
    attempts: chain(() => 1),
  };
}

// { scales, wards, attempts } expected to go from `from` to `to` on ONE slot.
export function expectedCost(from, to, flame, wards) {
  if (to <= from) return { scales: 0, wards: 0, attempts: 0 };
  return wards ? withWards(from, to, flame) : withoutWards(from, to, flame);
}