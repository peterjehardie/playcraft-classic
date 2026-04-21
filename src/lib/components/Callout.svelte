<script>
  let { type = 'default', heading = null, body = null, items = null } = $props();

  const borderClass = {
    default: 'border-l-gold bg-gold/8',
    lore:    'border-l-alliance bg-alliance/8',
    warning: 'border-l-ember bg-ember/8',
    quest:   'border-l-gold-bright bg-gold/6',
    gear:    'border-l-seal bg-seal/8',
    roleplay:'border-l-gold-dim bg-gold-dim/8'
  };
  const klass = borderClass[type] ?? borderClass.default;
</script>

<aside class="my-5 pl-5 pr-5 py-4 border-l-[3px] {klass}" style="background-color: rgba(176,136,58,0.07);">
  {#if heading}
    <h4 class="font-display uppercase tracking-[0.14em] text-ink text-sm mb-2">{heading}</h4>
  {/if}
  {#if body}
    <p class="mb-0 text-ink-soft leading-relaxed">{@html body}</p>
  {/if}
  {#if items && items.length}
    <ul class="mb-0 mt-1">
      {#each items as it}
        <li class="text-ink-soft">{@html it}</li>
      {/each}
    </ul>
  {/if}
</aside>
