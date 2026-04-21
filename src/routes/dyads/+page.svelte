<script>
  import PathCard from '$lib/components/PathCard.svelte';
  import { dyads } from '$lib/dyads/index.js';
  import { base } from '$app/paths';
</script>

<svelte:head><title>Dyads — Playcraft Classic</title></svelte:head>

<section class="py-4 text-center max-w-3xl mx-auto mb-6">
  <div class="kicker mb-2">The Ledger of Bonded Pairs</div>
  <h2 class="font-display text-3xl md:text-4xl mb-3">Two, bound by story and by steel.</h2>
  <p class="font-fell italic text-ink-soft text-lg">
    Five partnerships designed to <em>mean</em> something. Class, race, gender, and zone are
    chosen so that each pair meshes — mechanically in combat, narratively in conversation.
    Choose one you will play with someone you trust to stay at your side for sixty levels.
  </p>
</section>

<div class="ornament"></div>

<div class="grid md:grid-cols-2 gap-6">
  {#each dyads as d}
    <PathCard
      href={base + '/dyads/' + d.slug + '/'}
      name={d.name}
      epithet={d.epithet}
      faction={d.faction}
      summary={d.summary}
      meta={[
        `${d.characters[0].race} ${d.characters[0].class} · ${d.characters[1].race} ${d.characters[1].class}`
      ]}
      difficulty={d.difficulty}
    />
  {/each}
</div>
