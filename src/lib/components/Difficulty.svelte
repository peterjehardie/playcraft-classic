<script>
  let { value = 3, max = 5, label = null } = $props();
</script>

<span class="inline-flex items-center gap-1 align-middle" title={label ?? `${value} of ${max}`}>
  {#each Array(max) as _, i}
    <span
      class="w-2 h-2 rotate-45 border
             {i < value ? 'bg-ember border-ember' : 'bg-parchment-shadow border-gold-dim/70'}"
    ></span>
  {/each}
</span>
