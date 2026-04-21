<script>
  import Callout from './Callout.svelte';

  let {
    index = 0,
    number = 1,
    title = '',
    levels = null,
    paragraphs = [],
    callouts = [],
    locked = false,
    isLast = false,
    onReveal = () => {}
  } = $props();

  const romans = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
</script>

<section
  data-chapter-index={index}
  class="relative my-6 p-6 md:p-8 border border-gold-dim/70
         bg-gradient-to-b from-parchment-light/70 to-parchment-deep/70
         animate-ink-bloom
         {locked ? 'chapter-sealed' : ''}"
>
  <span class="absolute inset-[6px] border border-gold/30 pointer-events-none"></span>

  {#if locked}
    <div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
      <span class="seal-stamp text-lg md:text-xl">✦ &nbsp; S E A L E D &nbsp; ✦</span>
    </div>
  {/if}

  <div class="relative">
    <span class="block font-display text-[0.75rem] tracking-[0.3em] uppercase text-gold-dim mb-2">
      Chapter {romans[number - 1] ?? number} &mdash; {levels ?? ''}
    </span>
    <h2 class="font-display text-2xl md:text-3xl border-b border-dotted border-gold-dim/70 pb-2 mb-4">
      {title}
    </h2>

    {#if levels}
      <span class="inline-block font-display text-xs tracking-[0.14em] uppercase
                   text-ember bg-ember/10 border border-ember px-2 py-0.5 mb-3">
        Levels {levels}
      </span>
    {/if}

    <div class="dropcap">
      {#each paragraphs as para, pi}
        <p class="mb-3 text-ink-soft">{@html para}</p>
      {/each}
    </div>

    {#each callouts as co}
      <Callout type={co.type} heading={co.heading} body={co.body} items={co.items} />
    {/each}

    {#if !locked && !isLast}
      <button
        onclick={onReveal}
        class="block mx-auto mt-8 font-display text-[0.85rem] tracking-[0.2em] uppercase
               bg-ink text-parchment border border-gold px-6 py-2.5
               hover:bg-ember hover:border-gold-bright transition-colors relative z-10"
      >
        Turn the Page &nbsp;❯
      </button>
    {/if}

    {#if isLast && !locked}
      <div class="text-center font-fell italic text-ink-muted mt-6">
        The last chapter is written. What comes next, you write.
      </div>
    {/if}
  </div>
</section>
