<script>
  import PathCard from '$lib/components/PathCard.svelte';
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Playcraft Classic — A Roleplayer's Grimoire for Azeroth</title>
</svelte:head>

<section class="py-6 md:py-10 text-center max-w-3xl mx-auto">
  <div class="kicker mb-4">Levels 1 &mdash; 60 · For the Roleplayer's Soul</div>
  <p class="font-fell italic text-xl md:text-2xl leading-relaxed text-ink-soft">
    This grimoire is for the traveller who would not merely <em>beat</em> Azeroth, but <em>inhabit</em> it —
    who wishes their footman to earn his sword in Elwynn, their sentinel to learn patience
    beneath the boughs of Teldrassil, and their dyads to find one another in the crucible
    of the Old World before the Dark Portal cracks.
  </p>
</section>

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl text-center mb-6">How to Read This Book</h2>

<div class="grid md:grid-cols-2 gap-6 mb-8">
  <div class="border-l-[3px] border-alliance bg-alliance/5 p-5">
    <h4 class="font-display uppercase tracking-[0.14em] mb-2 text-sm">Paths, not Builds</h4>
    <p class="text-ink-soft">
      Each <strong>path</strong> is a hand-crafted life — race, class, gender, professions,
      zone march, landmark quests, heirloom gear, talent spine, and a tone of play.
      Paths are tuned to the rhythms of <em>Classic Era / Anniversary</em>: no flight paths
      handed freely, no boosts, no heirlooms pawned from the future.
    </p>
  </div>
  <div class="border-l-[3px] border-gold bg-gold/5 p-5">
    <h4 class="font-display uppercase tracking-[0.14em] mb-2 text-sm">Chapters are Sealed</h4>
    <p class="text-ink-soft">
      Every path unfolds as <strong>chapters of a life</strong>, sealed until the wayfarer
      is ready. Read one, live one, <em>then</em> break the next seal. You may also unseal
      the whole grimoire if your stomach is strong for spoilers, or re-seal it when you
      wish to forget and rediscover.
    </p>
  </div>
</div>

<div class="grid md:grid-cols-2 gap-6 mb-8">
  <div class="border-l-[3px] border-ember bg-ember/5 p-5">
    <h4 class="font-display uppercase tracking-[0.14em] mb-2 text-sm">Difficulty is a Lens, not a Wall</h4>
    <p class="text-ink-soft">
      Each class carries a <strong>difficulty rating</strong> — one pip (beginner) to five pips
      (unforgiving). A rating is not a barrier; a Druid at five pips simply rewards patience
      the way a Paladin at two rewards boldness. Choose the lens you want to play through.
    </p>
  </div>
  <div class="border-l-[3px] border-gold-bright bg-gold-bright/5 p-5">
    <h4 class="font-display uppercase tracking-[0.14em] mb-2 text-sm">Solo and Dyad</h4>
    <p class="text-ink-soft">
      <strong>Solo paths</strong> are complete lives, walkable alone. <strong>Dyad paths</strong> are
      lore-married pairs — two characters whose classes, lineages, and roads were designed
      to <em>mesh</em>, mechanically and narratively, from first quest to Molten Core's gate.
    </p>
  </div>
</div>

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl text-center mb-2">Enter the Grimoire</h2>
<p class="text-center font-fell italic text-ink-muted mb-6 max-w-2xl mx-auto">
  Begin with a solo path if you are alone at the hearth, or a dyad if there are two of you at
  the table. The Art of Play will teach you how to wear the life once you have chosen it.
</p>

<div class="grid md:grid-cols-3 gap-6 mb-8">
  <PathCard
    href={base + '/solo/'}
    name="Eight Solo Lives"
    epithet="For the lone wanderer"
    summary="From the Stalwart Footman of Elwynn to the Forsaken Apothecary of the Undercity — eight fully-mapped lives from first sword to sixtieth breath."
  />
  <PathCard
    href={base + '/dyads/'}
    name="Five Bonded Dyads"
    epithet="For the pair at the hearth"
    summary="The Knight and the Chaplain. The Kal'dorei Circle. The Forsaken Cabal. The Warsong Brothers. The Earthmother's Children."
  />
  <PathCard
    href={base + '/guide/'}
    name="The Art of Play"
    epithet="Technique, tone &amp; temperance"
    summary="Walking speed. First-person inner monologue. The rule of the rested inn. How to know when a character's story has truly ended."
  />
</div>

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl text-center mb-4">A Few Vows Before You Begin</h2>
<blockquote class="max-w-2xl mx-auto">
  Walk — do not run — through Goldshire the first time. Read the signs at every crossroad.
  Name your horse. Lose at least one fight you could have won, because pride would not let
  you flee. Write a journal, even if it is only three lines by candlelight. Tip the
  innkeeper. Bury the first orc you fell beside. Do not log out in an open field; find a roof.
</blockquote>
<p class="text-center font-fell italic text-ink-muted mt-6">The grimoire turns now. Choose.</p>
