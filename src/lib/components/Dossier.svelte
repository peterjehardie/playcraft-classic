<script>
  import Difficulty from './Difficulty.svelte';
  let { items = [], difficulty = null } = $props();
</script>

<section class="relative my-6 p-6 md:p-8 bg-gold/5 border border-gold-dim/70 grid gap-3 gap-x-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
  <span class="absolute -top-0.5 -left-0.5 w-4 h-4 border-t-2 border-l-2 border-gold"></span>
  <span class="absolute -bottom-0.5 -right-0.5 w-4 h-4 border-b-2 border-r-2 border-gold"></span>

  {#each items as { label, value }}
    <div class="flex flex-col">
      <span class="font-display text-[0.7rem] tracking-[0.2em] uppercase text-gold-dim">{label}</span>
      <span class="text-ink font-semibold text-base md:text-lg">{@html value}</span>
    </div>
  {/each}

  {#if difficulty != null}
    <div class="flex flex-col">
      <span class="font-display text-[0.7rem] tracking-[0.2em] uppercase text-gold-dim">Difficulty</span>
      <span class="text-ink font-semibold text-base md:text-lg">
        <Difficulty value={difficulty} />
      </span>
    </div>
  {/if}
</section>
