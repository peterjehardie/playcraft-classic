# Dyad Path Data Schema

Each `src/lib/dyads/<slug>.js` exports a default object shaped like this. Like the
solo schema, but with two characters. HTML allowed: <strong>, <em>, <code>, <br>, <a>.

```js
export default {
  slug: 'knight-and-chaplain',
  name: 'The Knight and the Chaplain',
  epithet: 'Northshire-born, Stormwind-bound',
  faction: 'alliance',
  summary: '1–2 sentences for the card.',
  tagline: '1 sentence italic under the title.',
  difficulty: 2,

  characters: [
    {
      role: 'The Knight',
      name: 'Aldric of Northshire',   // a suggested name
      epithet: 'Sworn of the Silver Hand',
      race: 'Human',
      gender: 'Male',
      class: 'Paladin',
      role_spec: 'Protection → Holy',
      professions: 'Mining / Blacksmithing',
      temperament: 'Patient; devout; guards the cook-fire.'
    },
    {
      role: 'The Chaplain',
      name: 'Maren of the Abbey',
      epithet: 'Candle of the Light',
      race: 'Human',
      gender: 'Female',
      class: 'Priest',
      role_spec: 'Holy → Discipline',
      professions: 'Herbalism / Alchemy',
      temperament: 'Soft-spoken; iron in her spine; asks questions first.'
    }
  ],

  overview: [ 'Paragraph 1.', 'Paragraph 2.' ],

  synergy:        'Concrete mechanical synergy (1 paragraph). Explicit: "Blessing of Kings + Power Word: Fortitude stacking makes early Deadmines trivial; Lay on Hands rescues a clutch Flash Heal overrun; etc."',
  narrativeSpine: 'One paragraph: the lore arc these two live together across 1–60.',
  howToPlay:      'One paragraph: how the two should RP together — speech patterns, who leads, shared rituals.',

  chapters: [
    {
      title: 'I — Names Upon the Abbey Door',
      levels: '1–10',
      paragraphs: [ 'prose', 'prose' ],
      callouts: [
        { type: 'quest', heading: 'Shared quests', items: ['... together in Northshire / Elwynn'] },
        { type: 'gear',  heading: 'Early relics',   items: ['...'] },
        { type: 'lore',  heading: 'A scene to play', body: '...' },
        { type: 'roleplay', heading: 'Try this together', items: ['...'] }
      ]
    }
    // ... 6–7 chapters, same 1–60 cadence as solo
  ],

  endnote: 'Italic closing line(s).'
};
```

## Rules

- Both characters must be the same faction (cross-faction grouping is non-functional in Classic).
- Mechanical synergy must be real at the level it happens (no raid buffs in chapter 1).
- Name actual Classic quests and actual Classic dungeons where relevant.
- Give the pair a shared ritual (a salute, a phrase, a drink-order, a marching song).
- Voice: intimate, a little formal, two-people-who-share-a-bedroll-and-don't-have-to-say-it.
