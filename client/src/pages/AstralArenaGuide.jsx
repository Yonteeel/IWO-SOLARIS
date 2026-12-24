
export default function AstralArenaGuide() {
  return (
    <section className="page">
      <h1>Astral Arena</h1>

      <p>
        Astral Arena is a weekly, competitive PvE progression event in
        Isekai Waifu Overlord that lasts for 3 days. The objective is to
        build a team of up to 8 companions, accumulate resources,
        upgrade your Altar, and climb as many floors as possible before
        the event ends.
      </p>

      <p>Players compete on two leaderboards:</p>
      <ul>
        <li>
          <strong>Group Ranking:</strong> Compete against players in your
          assigned group.
        </li>
        <li>
          <strong>Global Ranking:</strong> Compete against players
          across the server.
        </li>
      </ul>

      <p>
        The main rewards include Divine Shards, which are used to summon
        special characters, along with event-specific rewards and
        artifacts.
      </p>

      <h2>Attempts</h2>
      <p>
        Players receive 3 free attempts every day. The estimated maximum
        is 12 free attempts, although the exact total should be confirmed
        based on the event reset schedule.
      </p>

      <h2>Getting Started</h2>
      <p>
        At the beginning of the event, you start with a limited amount
        of Runes. Make sure to claim the 20 free Runes available at
        Battle Pass Level 0 before starting your runs.
      </p>

      <p>Runes are used to recruit characters and upgrade your Altar.</p>

      <h3>Character Rune Costs</h3>
      <table>
        <thead>
          <tr>
            <th>Rarity</th>
            <th>Rune Cost</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rare</td>
            <td>5</td>
          </tr>
          <tr>
            <td>Epic</td>
            <td>10</td>
          </tr>
          <tr>
            <td>Legendary</td>
            <td>20</td>
          </tr>
          <tr>
            <td>Mythic</td>
            <td>30</td>
          </tr>
        </tbody>
      </table>

      <h3>Altar Upgrades</h3>
      <p>
        Upgrading your Altar increases the probability of obtaining
        higher-rarity characters and higher-tier items during your
        Astral Arena runs.
      </p>

      <p>
        For your first run, it is recommended to recruit as many
        different characters as possible while also investing in Altar
        upgrades. This helps you build a full team while minimizing
        duplicate characters.
      </p>

      <h2>Stages</h2>
      <p>
        Astral Arena is generally divided into two stages:
      </p>
      <ol>
        <li>Farming Stage</li>
        <li>Pushing Stage</li>
      </ol>

      <h3>Farming Stage</h3>
      <p>
        The duration of the farming stage depends heavily on your Rune
        luck. During your first few runs, prioritize collecting as many
        Runes as possible to strengthen your roster and upgrade your
        Altar.
      </p>

      <p>
        It is generally recommended to stop farming once you reach Altar
        Level 9, as the benefits of further upgrades begin to diminish.
      </p>

      <h3>Pushing Stage</h3>
      <p>
        Once you have sufficiently upgraded your Altar and recruited the
        necessary characters, you can begin using your remaining
        attempts to push as far as possible.
      </p>

      <h2>Companion Guide</h2>
      <img
        src="/assets/loadout.png"
        alt="Astral Arena companion loadout"
      />

      <p>
        In Astral Arena, you are given 8 companion slots. A general
        recommended setup is:
      </p>

      <ul>
        <li><strong>C:</strong> Class Ability</li>
        <li><strong>Slot 1:</strong> Buff/Debuff Ability</li>
        <li><strong>Slot 2:</strong> Crowd Control/Heal Ability</li>
        <li><strong>Slot 3:</strong> Flexible Slot</li>
        <li><strong>Slot 4:</strong> AoE Damage Ability</li>
        <li><strong>Slot 5:</strong> AoE Damage Ability</li>
        <li><strong>Slot 6:</strong> AoE Damage Ability</li>
        <li><strong>Slot 7:</strong> AoE Damage Ability</li>
        <li><strong>Slot 8:</strong> Single Target Ability</li>
      </ul>

      <h2>Meta Builds</h2>
      <p>
        There are currently two main meta builds in Astral Arena:
        Auto Attack and Damage Over Time (DOT).
      </p>

      <h3>1. Auto Attack Build</h3>
      <p>
        The Auto Attack build is a much more relaxed playstyle. Once
        you have enough cooldown reduction and skill damage, you can
        comfortably put the game on auto.
      </p>

      <h4>Essential Characters</h4>
      <ul>
        <li>
          <strong>Ophelia:</strong> Provides a revive and an 80% block
          chance.
        </li>
        <li>
          <strong>Kasumi:</strong> Provides an 80% dodge chance.
        </li>
      </ul>

      <h4>Strengths</h4>
      <ul>
        <li>Suitable for automated gameplay.</li>
        <li>Extremely high survivability.</li>
        <li>Less demanding ability management.</li>
      </ul>

      <h4>Weaknesses</h4>
      <p>
        Despite its high survivability, the build is not completely
        invincible. Enemy attacks can still bypass both dodge and
        block, leaving you vulnerable.
      </p>

      <p>
        <strong>Recommended for:</strong> Players who prefer a more
        casual and automated playstyle.
      </p>

      <h3>2. Damage Over Time (DOT) Build</h3>
      <p>
        The DOT build is a much more hands-on strategy that requires
        manual gameplay. The objective is to continuously cycle
        crowd control abilities, keeping enemies and bosses permanently
        stunned while damage over time gradually defeats them.
      </p>

      <h4>Essential Characters</h4>
      <ul>
        <li>Alberta</li>
        <li>Shana</li>
        <li>Vendetta</li>
      </ul>

      <h4>Strengths</h4>
      <ul>
        <li>Potentially permanent crowd control.</li>
        <li>Extremely high survivability when executed correctly.</li>
        <li>Theoretically immortal if enemies remain permanently stunned.</li>
      </ul>

      <h4>Weaknesses</h4>
      <p>
        This build requires manual gameplay, proper timing, and
        consistent ability rotation. Missing a crowd control ability
        can allow enemies to attack and potentially end your run.
      </p>

      <p>
        <strong>Recommended for:</strong> Players who prefer manual
        gameplay and want to maximize their progression through
        skillful ability management.
      </p>
    </section>
  );
}
