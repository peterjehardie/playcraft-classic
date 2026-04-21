<script>
  import SheetHeader from '$lib/components/SheetHeader.svelte';
  import Dossier from '$lib/components/Dossier.svelte';
  import Chapters from '$lib/components/Chapters.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import Difficulty from '$lib/components/Difficulty.svelte';
  import { base } from '$app/paths';

  let { data } = $props();
  const d = data.dyad;
</script>

<svelte:head><title>{d.name} — Playcraft Classic</title></svelte:head>

<a href={base + '/dyads/'} class="inline-block font-display text-xs uppercase tracking-[0.2em] mb-3 !border-none">
  ← Back to the Ledger
</a>

<SheetHeader
  epithet={d.epithet}
  name={d.name}
  tagline={d.tagline}
  faction={d.faction}
/>

<div class="grid md:grid-cols-2 gap-5 my-4">
  {#each d.characters as c, i}
    <div class="relative p-5 md:p-6 bg-gold/5 border border-gold-dim/70">
      <span class="absolute -top-0.5 -left-0.5 w-4 h-4 border-t-2 border-l-2 border-gold"></span>
      <span class="absolute -bottom-0.5 -right-0.5 w-4 h-4 border-b-2 border-r-2 border-gold"></span>
      <div class="font-gothic text-xl text-gold-dim mb-1">{c.role}</div>
      <h3 class="font-display text-2xl mb-2">{c.name}</h3>
      {#if c.epithet}<div class="font-fell italic text-ink-muted mb-3">{c.epithet}</div>{/if}
      <dl class="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 text-[0.95rem]">
        <dt class="font-display uppercase text-[0.7rem] tracking-[0.18em] text-gold-dim self-center">Race / Gender</dt>
        <dd>{c.race} &middot; {c.gender}</dd>
        <dt class="font-display uppercase text-[0.7rem] tracking-[0.18em] text-gold-dim self-center">Class</dt>
        <dd>{c.class}</dd>
        <dt class="font-display uppercase text-[0.7rem] tracking-[0.18em] text-gold-dim self-center">Spec / Role</dt>
        <dd>{c.role_spec}</dd>
        <dt class="font-display uppercase text-[0.7rem] tracking-[0.18em] text-gold-dim self-center">Professions</dt>
        <dd>{c.professions}</dd>
        {#if c.temperament}
          <dt class="font-display uppercase text-[0.7rem] tracking-[0.18em] text-gold-dim self-center">Temperament</dt>
          <dd>{c.temperament}</dd>
        {/if}
      </dl>
    </div>
  {/each}
</div>

<section class="relative my-5 p-5 bg-gold/5 border border-gold-dim/70">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <span class="font-display uppercase text-[0.72rem] tracking-[0.2em] text-gold-dim">Dyad Difficulty</span>
    <Difficulty value={d.difficulty} />
  </div>
</section>

{#if d.overview}
  <section class="my-5 max-w-3xl mx-auto text-ink-soft leading-relaxed">
    {#each d.overview as para}<p class="mb-3">{@html para}</p>{/each}
  </section>
{/if}

{#if d.synergy}
  <Callout type="gear" heading="Mechanical Synergy" body={d.synergy} />
{/if}
{#if d.narrativeSpine}
  <Callout type="lore" heading="The Narrative Spine" body={d.narrativeSpine} />
{/if}
{#if d.howToPlay}
  <Callout type="roleplay" heading="How to Wear This Bond" body={d.howToPlay} />
{/if}

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl text-center mb-2">Chapters of a Bond</h2>
<p class="text-center font-fell italic text-ink-muted mb-4">
  Unseal one chapter at a time. Live it together before the next is read aloud.
</p>

<Chapters chapters={d.chapters} storageKey={`playcraft:dyad:${d.slug}`} />

{#if d.endnote}
  <div class="ornament"></div>
  <blockquote class="max-w-2xl mx-auto">{@html d.endnote}</blockquote>
{/if}
