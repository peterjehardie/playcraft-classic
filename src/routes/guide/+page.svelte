<script>
  import Callout from '$lib/components/Callout.svelte';
  import Difficulty from '$lib/components/Difficulty.svelte';

  const classRatings = [
    { cls: 'Paladin',  d: 2, line: 'Forgiving, armored, self-sustaining. The easiest hand to hold.' },
    { cls: 'Hunter',   d: 2, line: 'Pet tanks, arrows fly long. A wanderer’s kindness.' },
    { cls: 'Warrior',  d: 3, line: 'Gear-hungry and bloody early; a lion by forty.' },
    { cls: 'Priest',   d: 3, line: 'Two minds in one hood — shadow-for-solo, holy-for-kin.' },
    { cls: 'Shaman',   d: 3, line: 'Totems reward thought; windfury rewards boldness.' },
    { cls: 'Mage',     d: 3, line: 'Fragile and precise. Rewards the careful pull.' },
    { cls: 'Rogue',    d: 4, line: 'Positional, punishing, gorgeous when kept sharp.' },
    { cls: 'Warlock',  d: 4, line: 'Pet management + DoT bookkeeping. A dark accountancy.' },
    { cls: 'Druid',    d: 5, line: 'Four forms, four lives. The unforgiving darling.' }
  ];
</script>

<svelte:head><title>The Art of Play — Playcraft Classic</title></svelte:head>

<section class="py-4 text-center max-w-3xl mx-auto mb-6">
  <div class="kicker mb-2">The Art of Play</div>
  <h2 class="font-display text-3xl md:text-4xl mb-3">How to wear a life in Azeroth.</h2>
  <p class="font-fell italic text-ink-soft text-lg">
    Paths are scaffolding. This page is the technique that lets the scaffolding breathe. None of
    what follows is required. All of it has been tested by people who still remember the
    weight of a first mount.
  </p>
</section>

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl mb-3">I. The Seven House Rules</h2>
<p class="text-ink-soft mb-4">
  The grimoire assumes you will adopt most of these. If you break one, break it knowingly.
</p>

<ol class="list-decimal ml-6 space-y-3 text-ink-soft">
  <li><strong>Walk in towns.</strong> Hit the walk toggle when you enter Goldshire, Bloodhoof, or the Undercity.
    The game was designed for it. NPCs are not props; they are neighbours.</li>
  <li><strong>Name your mount, your pet, and your first weapon.</strong> Write the names down. Refer to them in
    emote-speak when they save your life.</li>
  <li><strong>Sleep under a roof.</strong> Log out only in an inn or a taverned city. Rested XP is both a
    reward and a vow: you stopped where it was safe.</li>
  <li><strong>Keep a journal.</strong> Three lines per session in the guild note, a Google doc, or a physical book.
    What happened; what it meant; what you want next. A character without a journal is a puppet.</li>
  <li><strong>Refuse a fight when your character would.</strong> Flee some you could have won. Lose for a reason
    that is not a number.</li>
  <li><strong>Talk to quest-givers.</strong> Read the quest text. Re-read it if you care. A great many of the best
    classic lines are in bodies of text you would otherwise <em>skip</em>.</li>
  <li><strong>Tip the innkeeper.</strong> Literally — drop a silver on the counter with <code>/em leaves a silver piece</code>.
    It is small. It is the whole point.</li>
</ol>

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl mb-3">II. Inner Monologue &amp; Emote Discipline</h2>
<p class="text-ink-soft mb-4">
  Classic combat has downtime. That downtime is <em>where the character lives</em>. Use it.
</p>

<div class="grid md:grid-cols-2 gap-4">
  <Callout
    type="roleplay"
    heading="The First-Drink Rule"
    body="Every time you sit to drink between pulls, write one sentence — in first person — about what just happened. Not aloud. In a notebook, or in the chat log you pipe to a file. A Paladin's sentence will read differently from a Warlock's. After twenty levels you will have a diary, and the character will have a voice."
  />
  <Callout
    type="roleplay"
    heading="The Three-Emote Minimum"
    body="At every quest handed in, perform three emotes: one physical (<code>/bow</code>, <code>/salute</code>), one verbal (<code>/say</code> a sentence), one internal (<code>/em recalls the weight of his father's crest</code>). This is absurd. Do it anyway. The character calcifies around these."
  />
</div>

<Callout
  type="warning"
  heading="On Dice-Rolls &amp; Disputes"
  body="Do not roleplay combat with other players using auto-attacks. Use <code>/roll</code>, brief prose, and mutual consent. No emote can hit a character without the other player's nod. The grimoire will not teach you mercantile PvP-RP; it will only ask you to be generous with losses."
/>

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl mb-3">III. Difficulty — What Each Class Asks of You</h2>
<p class="text-ink-soft mb-4">
  Difficulty here is not the <em>hardest pull</em>; it is the cost of <em>ordinary play</em>. A hunter with
  no pet is a dead hunter; a Druid with wrong form is a dead druid. Read the grain of the class.
</p>

<table class="w-full border-collapse my-4 text-[0.98rem]">
  <thead>
    <tr class="border-b-2 border-gold">
      <th class="text-left py-2 pr-4 font-display uppercase text-xs tracking-[0.15em] text-gold-dim">Class</th>
      <th class="text-left py-2 pr-4 font-display uppercase text-xs tracking-[0.15em] text-gold-dim">Difficulty</th>
      <th class="text-left py-2 pr-4 font-display uppercase text-xs tracking-[0.15em] text-gold-dim">What it asks</th>
    </tr>
  </thead>
  <tbody>
    {#each classRatings as r}
      <tr class="border-b border-gold-dim/40">
        <td class="py-2 pr-4 font-semibold">{r.cls}</td>
        <td class="py-2 pr-4"><Difficulty value={r.d} /></td>
        <td class="py-2 pr-4 text-ink-soft">{r.line}</td>
      </tr>
    {/each}
  </tbody>
</table>

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl mb-3">IV. Naming Your Character</h2>
<div class="grid md:grid-cols-2 gap-4">
  <Callout
    type="lore"
    heading="Alliance"
    items={[
      '<strong>Humans</strong> — Arthurian/Anglo-Saxon (Aldric, Cedric, Isolde, Maren).',
      '<strong>Dwarves</strong> — Scots-Norse, clan-first (Brann Stoneforge, Maela Darkhammer).',
      '<strong>Night Elves</strong> — elvish-sylvan, often nature or moon compounds (Lyressa, Thenarion, Starwhisper).',
      '<strong>Gnomes</strong> — punning, gear-themed (Fizzlespark, Twinkletoggle, Brassbolt).'
    ]}
  />
  <Callout
    type="warning"
    heading="Horde"
    items={[
      '<strong>Orcs</strong> — guttural, clan or victory-referent (Grom, Dreka’Thok, Karg Bloodwar).',
      '<strong>Undead</strong> — half-remembered human, often archaic or Gothic (Mordaunt Wither, Velanne Gravecrow).',
      '<strong>Tauren</strong> — two-part descriptive (Thundersong, Bloodhoof, Weaves-the-Wind).',
      '<strong>Trolls</strong> — apostrophes and a soft lilt (Zul’rajin, Mai’jin, Ven’jara).'
    ]}
  />
</div>

<p class="text-ink-soft mt-4">
  <strong>One rule:</strong> do not choose a name you cannot say aloud. You will say it aloud.
</p>

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl mb-3">V. When a Character's Story is Over</h2>
<p class="text-ink-soft">
  Most classic RP characters die off-screen, forgotten, because their player moved to another expansion.
  Give yours an ending instead. You will know the story is over when one of these is true:
</p>
<ul class="text-ink-soft">
  <li>The quest log has nothing they would accept.</li>
  <li>The world no longer asks anything new of them.</li>
  <li>They have become, at last, the sort of person the first chapter dreamed of.</li>
</ul>
<p class="text-ink-soft mt-3">
  When one of those is true, <strong>retire them</strong>. Write the final journal entry. Take a screenshot
  at the spot where they began. Log out inside the inn at Northshire, or on the summit of
  Thunder Bluff, or on the quiet roof of the Apothecarium. Leave the character in the world
  asleep — not deleted. They are not a resource to be recycled. They are a person you made.
</p>

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl mb-3">VI. A Small Kit for Your Desk</h2>
<div class="grid md:grid-cols-2 gap-4">
  <Callout
    type="default"
    heading="Addons worth the slot"
    items={[
      '<strong>Total RP 3 (Classic)</strong> — character sheets, descriptions, first impressions.',
      '<strong>MyRolePlay</strong> — lighter alternative; broader compatibility.',
      '<strong>Questie</strong> — optional. Turn <em>off</em> the icons for a first playthrough; turn <em>on</em> only the level filter.',
      '<strong>Narcissus</strong> — screenshots that remember who you were.'
    ]}
  />
  <Callout
    type="default"
    heading="Things on the desk, not on the screen"
    items={[
      'A small notebook for journal lines.',
      'A candle or lamp, if you can. The game was made in rooms that had them.',
      'A pen of a weight you like. You will sign your character’s name in it.',
      'Water. Not just coffee. Not just beer.'
    ]}
  />
</div>

<blockquote class="max-w-2xl mx-auto mt-8">
  Roleplaying Classic is not harder than retail. It is <em>slower</em>. Let the slowness be the point.
  The world was built to be walked through. Walk.
</blockquote>
