<script>
  import Chapter from './Chapter.svelte';
  import Callout from './Callout.svelte';
  import { onMount } from 'svelte';

  let { chapters = [], storageKey = 'playcraft:chapters' } = $props();

  let revealed = $state(1);

  onMount(() => {
    try {
      const raw = sessionStorage.getItem(storageKey);
      const n = parseInt(raw ?? '', 10);
      if (!Number.isNaN(n) && n >= 1 && n <= chapters.length) revealed = n;
    } catch {}
  });

  function persist(v) {
    try { sessionStorage.setItem(storageKey, String(v)); } catch {}
  }

  function revealNext() {
    if (revealed < chapters.length) {
      revealed += 1;
      persist(revealed);
      // give Svelte a tick to repaint before we scroll
      queueMicrotask(() => {
        const el = document.querySelector(`[data-chapter-index="${revealed - 1}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function revealAll() {
    revealed = chapters.length;
    persist(revealed);
  }

  function reseal() {
    revealed = 1;
    persist(revealed);
    const el = document.querySelector(`[data-chapter-index="0"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
</script>

<div class="flex flex-wrap items-center justify-between gap-3 px-5 py-3 my-6
            bg-ink/5 border border-gold-dim/70">
  <span class="font-display text-[0.78rem] uppercase tracking-[0.18em] text-ink-muted">
    Chapter <strong class="text-ember">{revealed}</strong> of {chapters.length} unsealed
  </span>
  <div class="flex gap-2">
    <button
      onclick={revealAll}
      class="font-display text-[0.78rem] uppercase tracking-[0.18em] px-3 py-2
             border border-gold-dim text-ink-soft hover:bg-gold hover:text-parchment hover:border-gold transition-colors"
    >Unseal All</button>
    <button
      onclick={reseal}
      class="font-display text-[0.78rem] uppercase tracking-[0.18em] px-3 py-2
             border border-gold-dim text-ink-soft hover:bg-seal hover:text-parchment hover:border-seal transition-colors"
    >Re-seal</button>
  </div>
</div>

<div>
  {#each chapters as ch, i (i)}
    <Chapter
      index={i}
      number={i + 1}
      title={ch.title}
      levels={ch.levels}
      paragraphs={ch.paragraphs}
      callouts={ch.callouts ?? []}
      locked={i >= revealed}
      isLast={i === chapters.length - 1}
      onReveal={revealNext}
    />
  {/each}
</div>

{#if revealed >= chapters.length}
  <p class="text-center font-fell italic text-ink-muted mt-8">
    The grimoire closes softly. Your life is laid out before you — go and live it.
  </p>
{/if}
