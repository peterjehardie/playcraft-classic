<script>
  import Callout from '$lib/components/Callout.svelte';
  import { paths } from '$lib/paths/index.js';
  import { dyads } from '$lib/dyads/index.js';
  import { base } from '$app/paths';
</script>

<svelte:head><title>Portrait Sigils — Playcraft Classic</title></svelte:head>

<section class="py-4 text-center max-w-3xl mx-auto mb-6">
  <div class="kicker mb-2">Portrait Sigils</div>
  <h2 class="font-display text-3xl md:text-4xl mb-3">Nano Banana portrait prompts, per path.</h2>
  <p class="font-fell italic text-ink-soft text-lg">
    For every solo life and every dyad you will find a hand-written Nano Banana prompt —
    composed to match the path's race, gender, class, gear-era, and tone. Drop the prompt
    into your generator, then upload the portrait into the repository so it rides with the path.
  </p>
</section>

<Callout
  type="roleplay"
  heading="Where to find them"
  body="Prompts live as plain <code>.txt</code> files under <code>/prompts/solo/</code> and <code>/prompts/dyads/</code> at the root of the repository. They are written in Nano Banana / image-model idiom — scene, subject, styling, and WoW era references — and are safe to tweak."
/>

<div class="ornament"></div>

<h2 class="font-display text-xl md:text-2xl mb-3">Solo Prompts</h2>
<ul class="mb-8">
  {#each paths as p}
    <li>
      <a href={`${base}/prompts/solo/${p.slug}.txt`}>{p.name}</a>
      &nbsp;<span class="text-ink-muted text-sm italic">— {p.dossier.race} {p.dossier.gender} {p.dossier.class}</span>
    </li>
  {/each}
</ul>

<h2 class="font-display text-xl md:text-2xl mb-3">Dyad Prompts</h2>
<ul class="mb-8">
  {#each dyads as d}
    <li>
      <a href={`${base}/prompts/dyads/${d.slug}.txt`}>{d.name}</a>
      &nbsp;<span class="text-ink-muted text-sm italic">— {d.characters[0].class} &amp; {d.characters[1].class}</span>
    </li>
  {/each}
</ul>

<Callout
  type="lore"
  heading="Upload flow"
  body="Place generated portraits as <code>/prompts/solo/&lt;slug&gt;.png</code> or <code>/prompts/dyads/&lt;slug&gt;.png</code>. The path pages will pick them up automatically if present (a future pass of this grimoire will render them inline)."
/>
