export default {
  slug: 'earthspeaker',
  name: 'The Earthspeaker',
  epithet: 'Spirit-touched of Mulgore',
  faction: 'horde',
  summary: 'A young Tauren shaman who first hears the Earthmother in the Mulgore wind, and spends a year discovering she sounds different in the places the world has been wounded.',
  tagline: 'A life for the reader who wants the earth to be a person and to be treated like one.',

  dossier: {
    race: 'Tauren',
    gender: 'Male',
    class: 'Shaman',
    role: 'Enhancement (1–59) → Restoration for the 40-man',
    professions: 'Herbalism / Alchemy',
    difficulty: 3,
    tone: 'Grave, slow-speaking, respectful of wind and bone.'
  },

  overview: [
    'Runs-Through-Wind was born in <strong>Bloodhoof Village</strong> under a thunderhead that did not break. The elders called it an omen; his mother called it rain she was owed. He took the name <em>Thundersky</em> at the Rite of Vision and set out with a two-handed stormhammer across his back.',
    'The path is an <strong>audit of the world</strong>. The Earthmother is everywhere, but the volume differs. In <strong>Mulgore</strong> she is a hymn. In the <strong>Barrens</strong> she rasps. In <strong>Stonetalon</strong>, where the Horde\'s axes have felled ancient groves, she weeps. In <strong>Silithus</strong>, at the end, she whispers. This life is the work of learning to hear at each volume.'
  ],

  howToPlay: '<strong>Speak slowly.</strong> Long pauses. Short sentences. When you drop a totem, say its name in <code>/em</code> (<em>plants the Earthbind totem</em>). Greet elders before quest-givers. Do not spend ore or herbs at vendors unless she is a Tauren; save for the crafters of your clan. Carry a single braid-token from your mother — a bead, a feather. Lose it only once, on purpose, in Un\'Goro, to leave a piece of Mulgore in the oldest place.',

  chapters: [
    {
      title: 'I — The Rite of Vision',
      levels: '1–10',
      paragraphs: [
        '<strong>Camp Narache</strong>\'s cooking fires are small and efficient. Seikwa sends you against the Bristleback; you return with tusks and a first lightning-bolt on your fingertips. By 8 you are in <strong>Bloodhoof Village</strong>; Cairne Bloodhoof walks past you once, nods once. You bow so low your horns brush the grass.',
        'At 10 the Wind Rider carries you to <strong>Thunder Bluff</strong>. You meet Archdruid Hamuul Runetotem. The Rite of Vision is simple: <em>listen</em>. You listen. The Earthmother says your name. You do not tell anyone.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Hunt Begins</em>', '<em>Rites of the Earthmother</em>', '<em>Preparation for Ceremony</em>', '<em>Call of Earth</em> — Earth Totem class quest'] },
        { type: 'gear', heading: 'What to chase', items: ['Leather + mail quest greens from Bloodhoof', 'Herbalism at 5, Alchemy in the Lower Rise, Thunder Bluff'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Earthmother speaks always. The trick is being quiet for her."</em>' }
      ]
    },

    {
      title: 'II — The Barrens and the Wailing',
      levels: '10–20',
      paragraphs: [
        'The <strong>Crossroads</strong>, the <strong>Oasis</strong>, the long grass-country. Mankrik lost his wife; you help him find her — a moment the whole of the Barrens remembers in its bones. <strong>Wailing Caverns</strong> at 17 with four others: you step into Mutanus\' dream and come out with a shard of <strong>Sleeping Vision</strong> you cannot explain.',
        'At 20 in <strong>Stonetalon Mountains</strong>, the <strong>Vision of the Lake</strong> — your Water Totem quest — sends you to the shores of a lake that is half-scarred by Horde logging. The Earthmother\'s voice there is broken. You tell Cairne. He does not speak for a long time.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Lost in Battle</em> — Mankrik\'s Wife', '<em>Call of Water</em> — Sun Rock Retreat', '<em>Wailing Caverns</em> full chain'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Druid of the Fang</strong> leather (WC drops, stat-synergy for Enh)', 'Herbalism 100 — Briarthorn in the Barrens'] },
        { type: 'roleplay', heading: 'Try this', items: ['At the Crossroads inn, pay for another Tauren\'s meal in a <code>/em</code>. Refuse their thanks.'] }
      ]
    },

    {
      title: 'III — Razorfen and the Wind',
      levels: '20–30',
      paragraphs: [
        '<strong>Razorfen Kraul</strong> at 26 for the <strong>Rage of Soul</strong> — your <strong>Air Totem</strong> class quest. The Quilboar stink; the air under the thorn-roof is thick. You emerge with the totem in your hand like a living coal. Back in Thunder Bluff the four totems are finally a quartet.',
        '<strong>Thousand Needles</strong>\' canyons, <strong>Desolace</strong>\'s centaur clans, and a walk into <strong>Ashenvale</strong> where you will not lift your hammer against the Kaldorei Sentinels because the Earthmother does not want that noise. You trade herbs with Silverwind Refuge\'s Shaman — a Kaldorei druid — in wordless exchange twice, and never tell the Warsong boys.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Call of Air</em> — Razorfen Kraul', '<em>Freedom for All Centaur</em>', '<em>Gizlock\'s Hypotheses</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Agamaggan\'s Clutch</strong> belt (RFK)', '<strong>Totemic Pauldrons</strong> (RFK)', 'Alchemy: Lesser Invisibility, Free Action'] },
        { type: 'warning', heading: 'Resist', body: 'Do not join a Warsong gank in Ashenvale. The Sentinels are not the wound he came to find.' }
      ]
    },

    {
      title: 'IV — Windfury',
      levels: '30–40',
      paragraphs: [
        '<strong>Windfury Weapon</strong> is yours at 30. Thundersky\'s stormhammer sings a second time per swing, and the Barrens boars — long since trivial — become comic. <strong>Dustwallow Marsh</strong>, <strong>Stranglethorn Vale</strong> (cross-faction tension with Grom\'gol), <strong>Desolace</strong>\'s centaur politics.',
        '<strong>Zul\'Farrak</strong> at 44 with a full group. You tank as Enhancement-bear-adjacent — more precisely, you <em>hold the line</em> in front of the cleric while Grounding Totem sucks the next polymorph. The Hydromancer\'s doom. The stairs. The gong.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Call of Fire</em> — Fire Plume, Un\'Goro', '<em>The Giant Guardian Gizmo</em>', '<strong>Zul\'Farrak</strong> (44-54)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Windshear Cape</strong> (DM quest)', '<strong>Sang\'thraze the Deflector</strong> (ZF)', 'Alchemy: Free Action Potion, Greater Mana'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"When the hammer sings twice, thank the wind and not the smith."</em>' }
      ]
    },

    {
      title: 'V — Un\'Goro and the Old World',
      levels: '40–50',
      paragraphs: [
        '<strong>Un\'Goro Crater</strong> is where the Earthmother\'s voice becomes oldest. You gather <strong>Sungrass</strong>, <strong>Blindweed</strong>, <strong>Ghost Mushroom</strong>. You lose a braid-token here on purpose — a gift. You join a <strong>Blackrock Depths</strong> run for the <strong>Ribbly\'s Cage</strong> key and come out with the <strong>Dark Iron Pulverizer</strong>, a two-hander that fits your hand.',
        'The <strong>Burning Steppes</strong>\' Flame Crest camp. <strong>Winterspring</strong>\'s Everlook. Timbermaw Hold rep — you share Tauren tea with the elder Furbolg and they speak of an old cousin-sung that even your mother did not remember. You are learning that the <em>Horde</em> is not the Earthmother\'s name. Only one of her borrowed words.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Linken\'s Sword</em> (chain)', '<em>Meet with Fangore</em>', '<em>Timbermaw Ally</em> rep grind'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Dark Iron Pulverizer</strong> (BRD smith)', '<strong>Totemic Mantle</strong> (Tier 0 shoulders)', '<strong>Zulian Stone Axe</strong> (ZG later)'] },
        { type: 'roleplay', heading: 'Try this', items: ['Drop a braid-token in the volcano pool of Un\'Goro. A single <code>/em</code>: <em>gives back what he was lent</em>.'] }
      ]
    },

    {
      title: 'VI — Cenarion Hold',
      levels: '50–60',
      paragraphs: [
        '<strong>Silithus</strong>. Cenarion Hold. The Qiraji awaken. You stand shoulder to shoulder with Kaldorei druids you would have passed at a Stonetalon campfire in the earlier chapters — but the Earthmother does not care about tabards here. You respec <strong>Restoration</strong> for the 40-man; Mana Tide Totem becomes your new hymn.',
        '<strong>Scholomance</strong>, <strong>Stratholme</strong>, <strong>Upper Blackrock Spire</strong>. You end the campaign on Thunder Bluff\'s edge at moonrise with your stormhammer across your knees and a cup of cold water between your hooves. The Earthmother does not say your name again. She does not need to. You know what it is.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Cenarion Hold</em> quartermaster chain', '<em>Hive Twins</em>', '<em>Field Duty Papers</em>', 'Resto respec (Nature\'s Swiftness + Mana Tide)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>The Earthshaker</strong> (MC boss drop — dream)', '<strong>Totemic Raiment</strong> (Tier 0 full)', '<strong>Gift of the Elven Magi</strong> (EPL quest)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Horde is the word. The Earthmother is the song. One is a tool. The other is the tool\'s maker."</em>' }
      ]
    }
  ],

  endnote: 'The wind he was born under did not break. Sixty years later it still has not. This is a life about being patient enough to let it.'
};
