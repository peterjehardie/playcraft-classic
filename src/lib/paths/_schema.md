# Solo Path Data Schema

Each `src/lib/paths/<slug>.js` exports a default object shaped like this. Subagents
should produce a full, Classic-era-accurate version (Anniversary / Classic Era,
pre-TBC, no boosts, 1–60). HTML is allowed inside strings (use only: <strong>,
<em>, <code>, <br>, <a>). No scripts. Keep prose tight, literary, unromantic-but-warm.
Assume the reader knows basic MMO vocabulary.

```js
export default {
  slug: 'stalwart-footman',          // URL-safe, matches filename
  name: 'The Stalwart Footman',      // Display title
  epithet: 'Son of Northshire',      // Small subtitle under epithet
  faction: 'alliance' | 'horde',
  summary: '1–2 sentences for the card.',
  tagline: '1 sentence italic under the title on the detail page.',

  dossier: {
    race: 'Human',
    gender: 'Male',
    class: 'Warrior',
    role: 'Arms → Protection',         // spec progression
    professions: 'Mining / Blacksmithing',
    difficulty: 3,                     // 1–5
    tone: 'Stoic, dutiful, soldierly'
  },

  overview: [
    'Paragraph 1 of narrative overview (framing who this life is).',
    'Paragraph 2.'
  ],

  howToPlay: 'One paragraph of concrete RP guidance for this character (voice, habits, refusals, emotes).',

  chapters: [
    {
      title: 'I — The Boy of Northshire',
      levels: '1–5',
      paragraphs: [
        'Prose paragraph. Should have a drop-cap friendly first word.',
        'More prose — concrete sense of place, named NPCs where fitting.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['Wolves Across the Border', 'A Threat Within'] },
        { type: 'gear',  heading: 'What to chase', items: ['Worn Short Sword from Marshal McBride'] },
        { type: 'lore',  heading: 'A line to carry', body: 'Short italic pull-quote, one sentence.' },
        { type: 'warning', heading: 'Resist', body: 'One temptation to push past and one to decline.' },
        { type: 'roleplay', heading: 'Try this', items: ['One concrete RP gesture.'] }
      ]
    }
    // ... 6–8 chapters per path, covering 1-10, 10-20, 20-30, 30-40, 40-50, 50-58, 58-60 roughly
  ],

  endnote: 'Final italic blockquote sentence(s) — 1–3 sentences.'
};
```

## Content requirements

- **Accuracy**: Zones must be reachable at the chapter's level band (no lvl 15s in
  Felwood). Quests named must exist in Classic 1.12. Gear named must be obtainable
  in the era (prefer world drops, BoE craft, set items, quest rewards; avoid TBC).
- **Talents**: name the spec and 1–2 key talent thresholds (e.g., "Mortal Strike at 30").
- **Professions**: pay off the pick — mention what they craft, gather, or enable.
- **Zones**: give a clear march (Chapter 3 = Westfall → Redridge, etc.).
- **Dungeons**: name 1–2 keystone dungeons where relevant.
- **Voice**: warm, grounded, a little literary. Not "epic fantasy". Think a Wodehouse
  soldier's diary crossed with Le Guin.
- **Chapters** should have the "then this, then that" quality of a trip planner — each
  ends at a fulcrum that invites turning the page.
