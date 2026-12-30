// Updated guild forge: all 20 levels (Patch 2.38.1, 25 Dec 2026, Config adm4)
// Excluded: "From level 1 to N (no failures: normal/flame)"
// Added: slotBonusPerLevel (1% at level 1, 2% at level 2, ..., 20% at level 20)

export const GUILD_FORGE_CONFIG = {
  patch: "2.38.1",
  date: "2026-12-25",
  config: "adm4",
  equipmentSlots: 9,
  flameBonusPoints: 15,
  totalDragonScalesToLevel20NoFailures: 390,
  rules: {
    withoutWardsResetsToLevel: 0,
    wardsPreserveLevelOnFailure: true,
    startFromLevel0NormalCumulativeMultiplier: 0.9,
    startFromLevel0FlameCumulativeMultiplier: 1.0,
    slotBonusAffects: ["Damage", "HP", "Defense"],
  },
};

export const GUILD_FORGE_LEVELS = [
  { targetLevel: 1, dragonScalesPerAttempt: 10, normalUpgradeChance: 0.90, flameUpgradeChance: 1.00, slotBonus: 0.01, slotBonusPerLevel: 0.01, wardsOnFailure: 1 },
  { targetLevel: 2, dragonScalesPerAttempt: 11, normalUpgradeChance: 0.88, flameUpgradeChance: 1.00, slotBonus: 0.03, slotBonusPerLevel: 0.02, wardsOnFailure: 1 },
  { targetLevel: 3, dragonScalesPerAttempt: 12, normalUpgradeChance: 0.86, flameUpgradeChance: 1.00, slotBonus: 0.05, slotBonusPerLevel: 0.03, wardsOnFailure: 1 },
  { targetLevel: 4, dragonScalesPerAttempt: 13, normalUpgradeChance: 0.84, flameUpgradeChance: 0.99, slotBonus: 0.07, slotBonusPerLevel: 0.04, wardsOnFailure: 1 },
  { targetLevel: 5, dragonScalesPerAttempt: 14, normalUpgradeChance: 0.82, flameUpgradeChance: 0.97, slotBonus: 0.09, slotBonusPerLevel: 0.05, wardsOnFailure: 1 },
  { targetLevel: 6, dragonScalesPerAttempt: 15, normalUpgradeChance: 0.79, flameUpgradeChance: 0.94, slotBonus: 0.12, slotBonusPerLevel: 0.06, wardsOnFailure: 1 },
  { targetLevel: 7, dragonScalesPerAttempt: 16, normalUpgradeChance: 0.76, flameUpgradeChance: 0.91, slotBonus: 0.15, slotBonusPerLevel: 0.07, wardsOnFailure: 1 },
  { targetLevel: 8, dragonScalesPerAttempt: 17, normalUpgradeChance: 0.73, flameUpgradeChance: 0.88, slotBonus: 0.18, slotBonusPerLevel: 0.08, wardsOnFailure: 1 },
  { targetLevel: 9, dragonScalesPerAttempt: 18, normalUpgradeChance: 0.71, flameUpgradeChance: 0.86, slotBonus: 0.21, slotBonusPerLevel: 0.09, wardsOnFailure: 2 },
  { targetLevel: 10, dragonScalesPerAttempt: 19, normalUpgradeChance: 0.68, flameUpgradeChance: 0.83, slotBonus: 0.25, slotBonusPerLevel: 0.10, wardsOnFailure: 2 },
  { targetLevel: 11, dragonScalesPerAttempt: 20, normalUpgradeChance: 0.65, flameUpgradeChance: 0.80, slotBonus: 0.29, slotBonusPerLevel: 0.11, wardsOnFailure: 3 },
  { targetLevel: 12, dragonScalesPerAttempt: 21, normalUpgradeChance: 0.61, flameUpgradeChance: 0.76, slotBonus: 0.34, slotBonusPerLevel: 0.12, wardsOnFailure: 3 },
  { targetLevel: 13, dragonScalesPerAttempt: 22, normalUpgradeChance: 0.58, flameUpgradeChance: 0.73, slotBonus: 0.39, slotBonusPerLevel: 0.13, wardsOnFailure: 3 },
  { targetLevel: 14, dragonScalesPerAttempt: 23, normalUpgradeChance: 0.55, flameUpgradeChance: 0.70, slotBonus: 0.44, slotBonusPerLevel: 0.14, wardsOnFailure: 3 },
  { targetLevel: 15, dragonScalesPerAttempt: 24, normalUpgradeChance: 0.52, flameUpgradeChance: 0.67, slotBonus: 0.50, slotBonusPerLevel: 0.15, wardsOnFailure: 3 },
  { targetLevel: 16, dragonScalesPerAttempt: 25, normalUpgradeChance: 0.49, flameUpgradeChance: 0.64, slotBonus: 0.56, slotBonusPerLevel: 0.16, wardsOnFailure: 3 },
  { targetLevel: 17, dragonScalesPerAttempt: 26, normalUpgradeChance: 0.45, flameUpgradeChance: 0.60, slotBonus: 0.63, slotBonusPerLevel: 0.17, wardsOnFailure: 5 },
  { targetLevel: 18, dragonScalesPerAttempt: 27, normalUpgradeChance: 0.42, flameUpgradeChance: 0.57, slotBonus: 0.72, slotBonusPerLevel: 0.18, wardsOnFailure: 5 },
  { targetLevel: 19, dragonScalesPerAttempt: 28, normalUpgradeChance: 0.38, flameUpgradeChance: 0.53, slotBonus: 0.84, slotBonusPerLevel: 0.19, wardsOnFailure: 7 },
  { targetLevel: 20, dragonScalesPerAttempt: 29, normalUpgradeChance: 0.35, flameUpgradeChance: 0.50, slotBonus: 1.00, slotBonusPerLevel: 0.20, wardsOnFailure: 12 },
];