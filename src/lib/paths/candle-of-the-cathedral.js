export default {
  slug: 'candle-of-the-cathedral',
  name: 'The Candle of the Cathedral',
  epithet: 'Holy-Hand of Stormwind',
  faction: 'alliance',
  summary: 'A Stormwind priest of the Cathedral of Light, raised in the Northshire Abbey kitchens, whose vocation found him while scrubbing a nave floor at fifteen.',
  tagline: 'A life for the reader who wants the Light to be bread and candles first, and miracles second.',
  dossier: {
    race: 'Human',
    gender: 'Male',
    class: 'Priest',
    role: 'Holy for group play, Shadow for solo leveling (Mind Flay, Shadow Word: Pain, Vampiric Embrace)',
    professions: 'Herbalism / Alchemy',
    difficulty: 3,
    tone: 'Kind, literate, a little prone to sermons when drunk.'
  },
  overview: [
    'Father Aldan (he is not a father — he is a deacon, strictly, until ordination) was a Northshire kitchen-boy who discovered he could Shield a bishop through a wolf-attack at twelve. The clergy paid his schooling; he has been paying it back ever since.',
    'His path is <strong>Shadow-for-the-road, Holy-for-the-company</strong>. Alone he is a dark priest of Mind Flay and Vampiric Embrace; in a dungeon he is a candle-bearer with Renew on the tank and Prayer of Healing on the pack. He ends the campaign at Light\'s Hope Chapel, ordained.'
  ],
  howToPlay: '<strong>Read aloud.</strong> Read quest text to anyone who will listen. Drink tea in inns. Bow to bishops in <code>/bow</code>. In Shadowform he will not speak in Common — only the faint <code>/em</code> of a man who has briefly borrowed the void\'s voice. Carry a candle-stub in a tin.',
  chapters: [
    {
      title: 'I — Northshire\'s Nave',
      levels: '1–12',
      paragraphs: [
        '<strong>Northshire Abbey</strong>. Brother Sammuel takes his confession weekly; Priestess Anetta teaches him Power Word: Shield before she teaches him the full Pater. By 10 he has Renew and Smite and is running messages between the Abbey and Goldshire for Lion\'s Pride regulars.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>A Threat Within</em>', '<em>Investigate Echo Ridge</em>', '<em>Priest trainer</em> class-quest chain in Stormwind Cathedral'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Acolyte\'s Robe</strong>', 'Herbalism at 5 from the Elwynn orchards'] }
      ]
    },
    {
      title: 'II — Westfall and the Bologna',
      levels: '12–25',
      paragraphs: [
        '<strong>Westfall</strong>\'s Sentinel Hill; the <strong>Deadmines</strong> at 17 — he heals a four-stranger run and the rogue says <em>good priest</em> at the end, which he keeps in his journal. At 20 the priest class chain <strong>"Holy Bologna: What the Light Won\'t Tell You"</strong> / <strong>"The Balance of Light and Shadow"</strong> unfolds; Shadowform at 30 is a rite and a rumor.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Holy Bologna</em> — Priest class quest at 20', '<em>The Balance of Light and Shadow</em> starts', '<em>The Defias Brotherhood</em> group quest'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Gypsy Staff</strong>', '<strong>Scout\'s Blade</strong> alt', 'Alchemy potions for the party'] }
      ]
    },
    {
      title: 'III — Shadowform and the Plague',
      levels: '25–40',
      paragraphs: [
        'He takes <strong>Shadowform</strong> at 30 in a little chapel in Duskwood, alone. The Void answers. He is not entirely comfortable with how comfortable he is. <strong>Scarlet Monastery Cathedral</strong> with five: he heals Holy, they clear Whitemane, he takes the <strong>Book of the Dead</strong> for a priest friend who will ask for it later.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Shadowform</em> at 30', '<em>SM Cathedral</em> four-wing run', '<em>Arathi Highlands</em> Refuge Pointe'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Robe of the Moccasin</strong> craft', '<strong>Freezing Band</strong>', '<strong>Vestments of the Devout</strong> pieces later'] }
      ]
    },
    {
      title: 'IV — The Plaguelands',
      levels: '40–52',
      paragraphs: [
        '<strong>Chillwind Camp</strong>, <strong>Argent Dawn</strong>. He runs <strong>Scholomance</strong> with his guild as the first-string healer; he dispels Curse of the Blood Plague for a rogue he will love later. <strong>Stratholme Live</strong> is Balnazzar\'s puppet; he sings the exorcism in <code>/say</code>.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Argent Dawn</em> rep chain', '<em>Scholomance</em> full', '<em>Stratholme Live</em> (Balnazzar)'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Vestments of the Devout</strong> (Tier 0 priest)', '<strong>Consecrated Sharpening Stone</strong> supply-chain', '<strong>Seal of the Dawn</strong> trinket'] }
      ]
    },
    {
      title: 'V — Benediction',
      levels: '52–60',
      paragraphs: [
        'The <strong>Benediction</strong> / <strong>Anathema</strong> epic staff chain begins at the Plaguelands and ends in Molten Core. He does both halves — Benediction for group nights, Anathema for solo shadow-weeks. At 60 he is ordained Father Aldan in the Cathedral of Light. The kitchen-boy of Northshire cooks the ordination dinner himself.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Balance of Light and Shadow</em> — Benediction/Anathema at 60', '<em>Onyxia Attunement</em>', '<em>MC Attunement</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Benediction</strong> / <strong>Anathema</strong>', '<strong>Vestments of the Devout</strong> full set', '<strong>Hibernation Crystal</strong> trinket'] }
      ]
    }
  ],
  endnote: 'He scrubs the nave floor the morning after his ordination, because habits do not un-learn themselves, and because the candle was always his to keep.'
};
