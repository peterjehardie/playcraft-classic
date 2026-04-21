<script>
  import { page } from '$app/stores';
  import { base } from '$app/paths';
  const links = [
    { href: base + '/',        label: 'Foreword' },
    { href: base + '/solo/',   label: 'Solo Paths' },
    { href: base + '/dyads/',  label: 'Dyads' },
    { href: base + '/guide/',  label: 'Art of Play' },
    { href: base + '/prompts/',label: 'Portrait Sigils' }
  ];
  function isActive(href, path) {
    const home = base + '/';
    if (href === home) return path === home || path === base;
    return path.startsWith(href);
  }
</script>

<header class="text-center pt-6 md:pt-10 pb-6 border-b border-double border-gold-dim/70 mb-10">
  <div class="font-gothic text-gold-dim text-sm tracking-[0.45em] uppercase mb-2">✦ &nbsp; ✦ &nbsp; ✦</div>
  <h1 class="font-display text-4xl md:text-6xl tracking-wider text-ink">
    <a href={base + '/'} class="no-underline !border-none text-ink hover:text-ember transition-colors">Playcraft Classic</a>
  </h1>
  <div class="font-fell italic text-ink-muted mt-2 text-base md:text-lg">
    A Roleplayer's Grimoire for Vanilla Azeroth
  </div>
</header>

<nav class="flex flex-wrap justify-center gap-x-8 gap-y-2 py-3 px-4 mb-8
            border-y border-gold-dim/60 bg-gold/5
            font-display text-xs md:text-sm uppercase tracking-[0.22em]">
  {#each links as { href, label }}
    {@const active = isActive(href, $page.url.pathname)}
    <a
      {href}
      class="no-underline !border-none px-1 py-0.5 transition-colors relative {active ? 'text-ember' : 'text-ink-soft hover:text-ember'}"
    >
      {label}
      {#if active}
        <span class="absolute left-1/2 -translate-x-1/2 -bottom-1 w-1.5 h-1.5 bg-gold rotate-45"></span>
      {/if}
    </a>
  {/each}
</nav>
