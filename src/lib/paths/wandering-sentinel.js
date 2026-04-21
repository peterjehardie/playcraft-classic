export default {
  slug: 'wandering-sentinel',
  name: 'The Wandering Sentinel',
  epithet: 'Daughter of the Moon',
  faction: 'alliance',
  summary: 'A Kaldorei rangerguard is loaned out of Teldrassil to see how the wider world sounds, and walks it at a saber\'s pace from Darkshore to Silithus.',
  tagline: 'A life for the reader who wants to walk quietly and arrive correctly.',

  dossier: {
    race: 'Night Elf',
    gender: 'Female',
    class: 'Hunter',
    role: 'Marksmanship (Aimed Shot → Trueshot Aura)',
    professions: 'Skinning / Leatherworking',
    difficulty: 2,
    tone: 'Watchful, patient, long of memory.'
  },

  overview: [
    'Lyressa was raised in Dolanaar and took the silver bow at <strong>Shadowglen</strong>. She is not impatient; she is not untender. She simply has a longer horizon than the Easterners — a war she could give a century to, if the gods asked.',
    'The path is <strong>Kalimdor-first</strong>. Where another path might ferry east at 20, this one stays. Darkshore, Ashenvale, Stonetalon, Desolace, Feralas, Un\'Goro, Silithus. She will see the Horde\'s axes in the Warsong Lumber Camp and will not raise her bow because the Sentinels keep the long count. This is a story about <em>patience as courage</em>.'
  ],

  howToPlay: '<strong>Tame deliberately.</strong> Your first cat is <em>not</em> a panther of convenience — it is the Strider you walked past three times before you understood why you kept looking at it. Name it aloud. Feed it at every inn, not just when it is starving. Skin what you kill, thank the carcass in <code>/em</code>, and carry the leather rather than vendor it unless it is copper weight. Move at walk-pace in groves.',

  chapters: [
    {
      title: 'I — Under the Boughs of Shal\'Aran',
      levels: '1–10',
      paragraphs: [
        'You wake in <strong>Shadowglen</strong>. Sentinel Shyela has work: corrupted nightsabers, corrupt moonkin, the Relics of Wakening at <strong>Ban\'ethil Barrow Den</strong>. You tame your first beast in Dolanaar\'s hills — a strider, because it is what the first lessons want. You log out that first night under Aldrassil\'s light.',
        'Teldrassil is still young and sick, and Staghelm\'s pride built it; the elders mutter. Lyressa does not mutter. She pays the ferry at Rut\'theran and walks down the ramp at <strong>Auberdine</strong> with sea-spray in her hair.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Relics of Wakening</em> — Ban\'ethil', '<em>Teldrassil: Passing Awareness</em>', '<em>Tame the Beast</em> — hunter class quest at 10'] },
        { type: 'gear', heading: 'What to chase', items: ['Leather quest greens — Ameth\'Aran run', 'Skinning learned at 5 in Dolanaar'] },
        { type: 'roleplay', heading: 'Try this', items: ['Bow to Elune in Aldrassil before leaving. A <code>/kneel</code> and one line spoken.'] }
      ]
    },

    {
      title: 'II — The Long Beach of Darkshore',
      levels: '10–20',
      paragraphs: [
        '<strong>Darkshore</strong> smells of salt and loss. Ameth\'Aran and Bashal\'Aran are haunted by the dead of a kingdom the Easterners do not remember. You hunt threshers on the beach, burn moonstalker corpses, and walk Mathystra\'s ruins at dusk retrieving tablets for Sentinel Glynda Nal\'Shea.',
        'By 18 you have Skinning 150 and the first hides to cure. You meet the Furbolg in the north — the <strong>Blackwood</strong> are not yet corrupted here, only frightened. Your first lesson in Kaldorei patience: you leave them to themselves.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Cliffspring River</em>', '<em>Buzzbox 411</em>', '<em>Therylune\'s Escape</em>', '<em>Remains of the Fallen</em> in Ameth\'Aran'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Moonsteel Broadsword</strong> melee for 3rd weapon slot', 'First LW item: <strong>Embossed Leather Vest</strong>', 'Deep Sea Rod if you mean to fish'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"We do not forget what we could not save. We build beside it."</em>' }
      ]
    },

    {
      title: 'III — The Logging Roads of Ashenvale',
      levels: '19–28',
      paragraphs: [
        '<strong>Astranaar</strong> becomes home. You drink moon-fruit tea with Raene Wolfrunner and sign up for the corrupted-furbolg campaign — the Shadowtooth in their druidic rage. Moonshrine Ruins, Sanctuary of Malorne, the Shrine of Aessina. The <strong>Warsong Lumber Camp</strong> is a gut-punch.',
        'You do not attack the Warsong. The Sentinels count long. You harass, you map, you report. This is the chapter where Lyressa learns the kind of war her people are actually fighting: not for land, but for memory.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Raene Wolfrunner</em> — the corrupted furbolg chain', '<em>Ordanus</em>', '<em>The Shrine of Aessina</em>', '<strong>Blackfathom Deeps</strong> (24–34)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Strike of the Hydra</strong> — BFD endboss', '<strong>Jade Serpentblade</strong> LW craft (if you dabble)', '<strong>Beaststalker Tunic</strong> drops in BFD'] },
        { type: 'warning', heading: 'Resist', body: 'The Warsong are a provocation. Do not gank. The path is not a revenge fantasy.' }
      ]
    },

    {
      title: 'IV — The Saddle of the Striped Frostsaber',
      levels: '28–38',
      paragraphs: [
        'At 40 your <strong>Striped Nightsaber</strong> is waiting in Dolanaar — a white-and-charcoal cat Lord Dawnstrider sells for ninety gold you have <em>earned</em>. Work Thousand Needles\' flats, Stonetalon\'s ridges, Desolace\'s centaur clans. You meet the Kolkar and the Magram and learn they are not one thing; you meet the Maraudine and learn some are.',
        '<strong>Feralas</strong> calls you west. <strong>Feathermoon Stronghold</strong> is Kaldorei outpost and pride. You run the <strong>Sprite Darter</strong> chain and leave with a familiar that will follow you forever — the rare pet that is the path\'s quiet reward.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Wavethrashing</em>', '<em>Orphans of Shaol\'watha</em>', '<em>Gordunni Cobalt</em>', '<em>Freedom for all Creatures</em> — Sprite Darter companion'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Striped Nightsaber</strong> at 40', '<strong>Beaststalker\'s Armor</strong> pieces from Blackfathom / Razorfen', '<strong>Wolfshead Helm</strong> — LW craft'] },
        { type: 'roleplay', heading: 'Try this', items: ['Feed the Darter before every sleep. Name it. It is worth nothing mechanically and everything otherwise.'] }
      ]
    },

    {
      title: 'V — Devilsaur Country',
      levels: '38–50',
      paragraphs: [
        '<strong>Un\'Goro Crater</strong> is primordial and ridiculous. Devilsaurs pace the northern ridge; tar beasts hiss in the southern bowls. You and a single tank-friend or a second hunter farm <strong>Devilsaur Leather</strong> for the <strong>Devilsaur Set</strong> — the armor you will wear into 60 and beyond.',
        '<strong>Tanaris</strong> and <strong>Badlands</strong> give Zul\'Farrak and Uldaman. You tame a <strong>Broken Tooth</strong> in the Badlands if you can — spawn-camp the cat for the 1.0-speed bite. At 45 you are Marksmanship-deep; at 48 your Aimed Shot is a two-second execute that ends elites at range.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>A Land Filled With Hatred</em>', '<em>Fiora Longears</em>', '<em>Expedition Salvation</em> — Un\'Goro', '<strong>Zul\'Farrak</strong> (44-54) — the Troll Compound'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Devilsaur Leggings + Gauntlets</strong> (LW self-craft)', '<strong>Sang\'thraze the Deflector</strong> (ZF)', '<strong>Smolderweb Egg</strong> for the spider pet'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The oldest places have the shortest memories. The Crater does not know us yet."</em>' }
      ]
    },

    {
      title: 'VI — Rhok\'delar',
      levels: '50–60',
      paragraphs: [
        'Your Hunter class quest at 60 — the epic for <strong>Rhok\'delar, the Longbow of the Ancient Keepers</strong> — is the defining rite of this path. It sends you to four corners of the world to best Demons of the Elder Gods: in Azshara, in the Hinterlands, in Duskwood, in the Burning Steppes. You do it alone. You do it under-armored. You do it with your first real cold sweat.',
        'By the time you stand at <strong>Cenarion Hold</strong> in Silithus with your silver bow strung and the Qiraji dust in your teeth, you are a Sentinel in a way Shyela at Shadowglen would recognise. <strong>Winterspring</strong>, <strong>Everlook</strong>, the <strong>Timbermaw</strong> rep grind, the <strong>Rivendark</strong> nightsaber mount if you get the quest — these are your settling-down years. You earn them.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Rhok\'delar & Lok\'delar</em> — Hunter Epic', '<em>The Essence of Purity</em>', '<em>Cenarion Hold rep</em>', '<em>Everlook Courier</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Rhok\'delar</strong> + <strong>Lok\'delar</strong>', '<strong>Dragonstalker\'s</strong> is raid — skip.', 'Pre-raid BiS: <strong>Giantstalker\'s Armor</strong> from BWL-set dungeon drops'] },
        { type: 'roleplay', heading: 'Try this', items: ['When Rhok\'delar is yours, loose a single arrow at dusk off the ramp of Rut\'theran. She does not need to hit anything. She needs to be loosed.'] }
      ]
    }
  ],

  endnote: 'The war is a thousand years long. She was loaned to it for a season. Tell it well.'
};
