/**
 * Leaderboard rewards, keyed by bracket/rank.
 */
export const LEADERBOARD_REWARDS = {
  divine_mountain_group: {
    id: "divine_mountain_group",
    label: "Divine Mountain Group Leaderboard",
    cadence: "weekly",
    tiers: {
      "1": {
        "Spirit Seal": 2500,
        "Summoning Points": 15,
        "Gem": 250,
        "An Incredible Gift": 8,
        "Skill Book": 3,
        "Divine Shard": 10,
      },
      "2": {
        "Spirit Seal": 2000,
        "Summoning Points": 10,
        "Gem": 200,
        "An Incredible Gift": 4,
        "Divine Shard": 7,
      },
      "3": {
        "Divine Shard": 5,
        "Spirit Seal": 1500,
        "Gem": 150,
        "An Incredible Gift": 2,
      },
      "4": {
        "Spirit Seal": 1000,
        "Summoning Points": 3,
        "Gem": 100,
        "A Great Gift": 3,
      },
      "5": {
        "Spirit Seal": 750,
        "Summoning Points": 2,
        "Gem": 50,
      },
      "6-15": {
        "Spirit Seal": 500,
        "Seal of Mastery": 10,
      },
    },
  },

  divine_mountain_world: {
    id: "divine_mountain_world",
    label: "Divine Mountain World Rating",
    cadence: "weekly",
    tiers: {
      "1": {
        "Spirit Seal": 5000,
        "Summoning Points": 20,
        "Gem": 300,
        "An Incredible Gift": 10,
        "Skill Book": 5,
        "Divine Shard": 20,
      },
      "2": {
        "Spirit Seal": 4000,
        "Summoning Points": 15,
        "Gem": 250,
        "An Incredible Gift": 5,
        "Divine Shard": 15,
      },
      "3": {
        "Spirit Seal": 3000,
        "Summoning Points": 10,
        "Gem": 200,
        "An Incredible Gift": 3,
        "Divine Shard": 10,
      },
      "4-15": {
        "Spirit Seal": 2000,
        "Summoning Points": 5,
        "Gem": 150,
        "A Great Gift": 5,
        "Divine Shard": 5,
      },
      "16-30": {
        "Spirit Seal": 1000,
        "Summoning Points": 3,
        "Gem": 100,
        "Divine Shard": 3,
      },
      "31-100": {
        "Spirit Seal": 500,
        "Seal of Mastery": 20,
      },
    },
  },

  astral_arena_group: {
    id: "astral_arena_group",
    label: "Astral Arena Group Leaderboard",
    cadence: "season",
    tiers: {
      "1": {
        "Divine Soul Shard": 5,
        "Summoning Points": 10,
        "Gem": 300,
        "An Incredible Gift": 5,
        "Skill Book": 10,
        "box": "200007",
      },
      "2": {
        "Divine Soul Shard": 3,
        "Summoning Points": 8,
        "Gem": 250,
        "An Incredible Gift": 3,
        "box": "200008",
      },
      "3": {
        "Divine Soul Shard": 1,
        "Summoning Points": 6,
        "Gem": 200,
        "A Great Gift": 3,
        "box": "200009",
      },
      "4": {
        "Summoning Points": 5,
        "Gem": 100,
        "A Great Gift": 2,
        "box": "200010",
      },
      "5": {
        "Summoning Points": 3,
        "Gem": 75,
        "box": "200011",
      },
      "5-10": {
        "Summoning Points": 1,
        "Gem": 50,
        "box": "200012",
      },
    },
  },

  astral_arena_global: {
    id: "astral_arena_global",
    label: "Astral Arena Global Leaderboard",
    cadence: "season",
    tiers: {
      "1": {
        "Divine Soul Shard": 5,
        "Summoning Points": 10,
        "Gem": 300,
        "An Incredible Gift": 5,
        "Skill Book": 10,
        "box": "200007",
      },
      "2": {
        "Divine Soul Shard": 3,
        "Summoning Points": 8,
        "Gem": 250,
        "An Incredible Gift": 3,
        "box": "200008",
      },
      "3": {
        "Divine Soul Shard": 1,
        "Summoning Points": 6,
        "Gem": 200,
        "A Great Gift": 3,
        "box": "200009",
      },
      "4-5": {
        "Summoning Points": 5,
        "Gem": 100,
        "A Great Gift": 2,
        "box": "200010",
      },
      "5-10": {
        "Summoning Points": 3,
        "Gem": 75,
        "box": "200011",
      },
      "10-15": {
        "Summoning Points": 1,
        "Gem": 50,
        "box": "200012",
      },
    },
  },
};