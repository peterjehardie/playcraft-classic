<script>
  import PathCard from '$lib/components/PathCard.svelte';
  import { paths } from '$lib/paths/index.js';
  import { base } from '$app/paths';
</script>

<svelte:head><title>Solo Paths — Playcraft Classic</title></svelte:head>

<section class="py-4 text-center max-w-3xl mx-auto mb-6">
  <div class="kicker mb-2">The Register of Solo Lives</div>
  <h2 class="font-display text-3xl md:text-4xl mb-3">Eight lives, walked alone.</h2>
  <p class="font-fell italic text-ink-soft text-lg">
    Each is a hand-mapped life from first quest to sixtieth breath — race, class, gender,
    professions, zone march, landmark quests, heirloom gear, a talent spine, and a tone of play.
    Pick the one whose silhouette feels like yours.
  </p>
</section>

<div class="ornament"></div>

<div class="grid md:grid-cols-2 gap-6">
  {#each paths as p}
    <PathCard
      href={base + '/solo/' + p.slug + '/'}
      name={p.name}
      epithet={p.epithet}
      faction={p.dossier?.faction ?? p.faction}
      summary={p.summary}
      meta={[
        `${p.dossier.race} ${p.dossier.gender}`,
        p.dossier.class,
        p.dossier.professions
      ]}
      difficulty={p.dossier.difficulty}
    />
  {/each}
</div>
