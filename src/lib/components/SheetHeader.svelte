<script>
  let { epithet = '', name = '', tagline = '', faction = null } = $props();

  const factionClass = faction === 'alliance' ? 'text-alliance border-alliance'
                    : faction === 'horde'    ? 'text-horde border-horde'
                    : 'text-ink-soft border-gold-dim';
  const factionLabel = faction === 'alliance' ? 'Alliance'
                    : faction === 'horde' ? 'Horde' : '';
</script>

<header class="text-center py-8 border-b border-gold-dim/70 mb-6 relative">
  {#if faction}
    <span class="inline-block font-display text-[0.7rem] uppercase tracking-[0.3em] px-3 py-1 mb-3 border {factionClass}">
      {factionLabel}
    </span>
  {/if}
  {#if epithet}
    <div class="font-gothic text-xl md:text-2xl text-gold-dim tracking-wider mb-1">{epithet}</div>
  {/if}
  <h1 class="font-display text-3xl md:text-5xl mb-3">{name}</h1>
  {#if tagline}
    <p class="font-fell italic text-ink-soft text-lg max-w-2xl mx-auto">{@html tagline}</p>
  {/if}
</header>
