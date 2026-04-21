<script>
  import SheetHeader from '$lib/components/SheetHeader.svelte';
  import Dossier from '$lib/components/Dossier.svelte';
  import Chapters from '$lib/components/Chapters.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import { base } from '$app/paths';

  let { data } = $props();
  const p = data.path;

  const dossierItems = [
    { label: 'Race',          value: p.dossier.race },
    { label: 'Gender',        value: p.dossier.gender },
    { label: 'Class',         value: p.dossier.class },
    { label: 'Spec / Role',   value: p.dossier.role },
    { label: 'Professions',   value: p.dossier.professions },
    { label: 'Tone of Play',  value: p.dossier.tone }
  ];
</script>

<svelte:head><title>{p.name} — Playcraft Classic</title></svelte:head>

<a href={base + '/solo/'} class="inline-block font-display text-xs uppercase tracking-[0.2em] mb-3 !border-none">
  ← Back to the Register
</a>

<SheetHeader
  epithet={p.epithet}
  name={p.name}
  tagline={p.tagline}
  faction={p.faction}
/>

<Dossier items={dossierItems} difficulty={p.dossier.difficulty} />

{#if p.overview}
  <section class="my-6 max-w-3xl mx-auto text-ink-soft leading-relaxed">
    {#each p.overview as para}
      <p class="mb-3">{@html para}</p>
    {/each}
  </section>
{/if}

{#if p.howToPlay}
  <Callout type="roleplay" heading="How to Wear This Life" body={p.howToPlay} />
{/if}

<div class="ornament"></div>

<h2 class="font-display text-2xl md:text-3xl text-center mb-2">Chapters of a Life</h2>
<p class="text-center font-fell italic text-ink-muted mb-4">
  Unseal one chapter at a time. Let each be lived before the next is read.
</p>

<Chapters chapters={p.chapters} storageKey={`playcraft:solo:${p.slug}`} />

{#if p.endnote}
  <div class="ornament"></div>
  <blockquote class="max-w-2xl mx-auto">{@html p.endnote}</blockquote>
{/if}
