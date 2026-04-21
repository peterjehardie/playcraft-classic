<script>
  import Difficulty from './Difficulty.svelte';
  let { href, name, epithet, faction = null, summary = '', meta = [], difficulty = null } = $props();

  const factionClass = faction === 'alliance'
    ? 'text-alliance border-alliance'
    : faction === 'horde'
    ? 'text-horde border-horde'
    : 'text-ink-soft border-gold-dim';
  const factionLabel = faction === 'alliance' ? 'Alliance'
                     : faction === 'horde' ? 'Horde'
                     : faction ?? '';
</script>

<a
  {href}
  class="group relative block !no-underline !border !border-gold-dim/70 p-6 pt-7
         bg-gradient-to-b from-parchment-light/80 to-parchment-deep/80
         shadow-card hover:shadow-card-hover hover:-translate-y-1 transition
         !text-ink"
>
  <span class="absolute inset-[6px] border border-gold/35 pointer-events-none"></span>

  {#if faction}
    <span class="absolute top-0 right-6 -translate-y-1/2 bg-parchment px-2 py-0.5 border text-[0.65rem]
                 font-display uppercase tracking-[0.2em] {factionClass}">
      {factionLabel}
    </span>
  {/if}

  <div class="relative">
    <h3 class="font-display text-xl md:text-2xl text-ink mb-1">{name}</h3>
    {#if epithet}
      <div class="font-fell italic text-ink-muted text-sm mb-3">{epithet}</div>
    {/if}
    <p class="text-ink-soft text-[0.95rem] leading-relaxed mb-4">{summary}</p>

    {#if meta.length}
      <div class="flex flex-wrap gap-x-4 gap-y-1 mb-3 font-display text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
        {#each meta as m}<span>{@html m}</span>{/each}
      </div>
    {/if}

    <div class="flex items-center justify-between mt-2">
      {#if difficulty != null}
        <span class="font-display text-[0.7rem] uppercase tracking-[0.18em] text-gold-dim flex items-center gap-2">
          Difficulty <Difficulty value={difficulty} />
        </span>
      {/if}
      <span class="font-display text-[0.78rem] uppercase tracking-[0.18em] text-ember
                   border border-gold-dim px-3 py-1.5 bg-gold/10
                   group-hover:bg-ember group-hover:text-parchment group-hover:border-ember transition">
        Open the Life →
      </span>
    </div>
  </div>
</a>
