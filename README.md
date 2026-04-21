# playcraft-classic

A roleplayer's grimoire for Classic World of Warcraft — eight solo lives and five bonded dyads, each a hand-mapped path from level 1 to 60, with progressive chapter-reveal, era-accurate questing and gearing, and Nano Banana portrait prompts per character.

Built with **SvelteKit + Tailwind**, statically generated.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in ./build
npm run preview  # preview the built site
```

## Structure

```
src/
  app.html, app.css
  lib/
    components/     # Chapter, Dossier, Nav, PathCard, Callout, ...
    paths/<slug>.js # 8 solo paths (data modules)
    dyads/<slug>.js # 5 bonded dyads (data modules)
  routes/
    +page.svelte              # Foreword / landing
    solo/+page.svelte         # Register of solo paths
    solo/[slug]/+page.svelte  # Solo detail with chapter reveal
    dyads/+page.svelte        # Ledger of dyads
    dyads/[slug]/+page.svelte # Dyad detail
    guide/+page.svelte        # The Art of Play
    prompts/+page.svelte      # Portrait Sigils index
static/
  prompts/solo/<slug>.txt     # Nano Banana prompts per solo
  prompts/dyads/<slug>.txt    # Nano Banana prompts per dyad
```

## Philosophy

- **Paths are lives, not builds.** Each is race, gender, class, spec progression, professions, zone march, landmark quests, talent spine, gear touchstones, and a tone of play.
- **Chapters are sealed.** Detail pages start with one chapter unsealed. The reader "Turns the Page" to unseal the next, or "Unseals All" for spoilers. Progress is kept per-session.
- **Classic-accurate.** Tuned to Classic Era / Anniversary (1.12). No TBC+ content. No boosts, no heirlooms, no mercy.

## Portraits

Prompts are plain-text files under `static/prompts/`. Paste into Nano Banana (or any image model), generate, and drop the rendered PNG alongside the prompt file. The site will be extended to render these inline in a future pass.
