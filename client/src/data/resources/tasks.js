JavaScript
/**
 * Milestone/point-threshold rewards for daily, weekly, and monthly quests.
 */
export const QUEST_MILESTONE_REWARDS = {
  daily: {
    id: "daily",
    label: "Daily Quests",
    cadence: "daily",
    milestones: {
      30: {
        "Gem": 5,
        "A Little Gift": 1,
      },
      60: {
        "Magic Dust": 60,
        "Gem": 5,
        "A Little Gift": 1,
      },
      100: {
        "Magic Dust": 50,
        "Gem": 10,
        "A Little Gift": 2,
      },
    },
  },

  weekly: {
    id: "weekly",
    label: "Weekly Quests",
    cadence: "weekly",
    milestones: {
      30: {
        "Gem": 10,
        "A Great Gift": 1,
      },
      60: {
        "Gem": 10,
        "Summoning Points": 1,
      },
      80: {
        "Gem": 10,
        "Skill Book": 1,
      },
      100: {
        "An Incredible Gift": 1,
        "Golden Magic Dust": 1,
        "Gem": 25,
        "Summoning Points": 1,
      },
    },
  },

  monthly: {
    id: "monthly",
    label: "Monthly Quests",
    cadence: "monthly",
    milestones: {
      20: {
        "Gem": 20,
        "Hammer": 500,
      },
      40: {
        "Gem": 30,
        "Hammer": 750,
      },
      60: {
        "Gem": 50,
        "Summoning Points": 2,
        "Skill Book": 1,
      },
      80: {
        "Gem": 50,
        "Golden Magic Dust": 5,
        "Pet Ticket": 5,
      },
      100: {
        "Gem": 100,
        "Summon Ticket": 3,
        "An Incredible Gift": 3,
        "Skill Book": 2,
      },
    },
  },
};