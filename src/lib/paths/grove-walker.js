export default {
  slug: 'grove-walker',
  name: 'The Grove-Walker',
  epithet: 'Kin of Cenarius',
  faction: 'alliance',
  summary: 'A druid of Dolanaar, apprentice to Keeper Remulos, who walks the Long Road through Kalimdor learning which of its wounds she can mend in a season and which will outlast her.',
  tagline: 'A life for the reader who wants four shapes to wear and one spirit beneath.',

  dossier: {
    race: 'Night Elf',
    gender: 'Female',
    class: 'Druid',
    role: 'Feral (Bear/Cat) leveling → Restoration for the raids',
    professions: 'Herbalism / Alchemy',
    difficulty: 5,
    tone: 'Slow to speak, four shapes to wear, one spirit beneath.'
  },

  overview: [
    'Sylrissa was a Dolanaar initiate at the age of ninety — young by the old count. Keeper Remulos chose her because she could sit still for an hour without becoming restless, and because she cried when she learned what the Horde\'s axes had done in Ashenvale. He said those were both the same quality.',
    'The path is <strong>the Druid\'s four lives</strong> — Bear for the tanking work, Cat for the open world, Travel for the roads, Aquatic for the rivers — and the one life beneath, which is the Cenarion Circle\'s slow covenant with the Emerald Dream. It is the hardest path in the book because you will have to <em>think</em> in four keybinds at once, and your reward is a year that does not feel like a year of combat at all.'
  ],

  howToPlay: '<strong>Shift with purpose.</strong> Never be humanoid in a fight. Go Cat to run, Bear to tank, Travel to travel, Aquatic to swim. Say each shift in <code>/em</code> the first three times in a new zone (<em>the world narrows to a golden line and a scent of cat</em>). Greet plants in <code>/em</code>: <em>apologises softly before picking the Sungrass</em>. Sleep under trees, not roofs, when the zone allows.',

  chapters: [
    {
      title: 'I — Dolanaar\'s Glade',
      levels: '1–12',
      paragraphs: [
        '<strong>Shadowglen</strong>\'s nightsabers and corrupted moonkin. Melithar Staghelm is a distant cousin of the Archdruid; Sylrissa bows a fraction lower for him and he notices. By 8 she is in <strong>Dolanaar</strong>, and Athridas Bearmantle asks her to slay Gnarlpine chieftain Ursangous. She does, and she kneels beside the body for a breath before skinning him.',
        'At 10 the <strong>Great Bear Spirit</strong> quest — <em>Heeding the Call</em>. She shifts for the first time. <strong>Bear Form</strong> is not a costume; it is a mood. She roars once in the glade and does not tell anyone she cried afterward.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Heeding the Call</em> — Bear Form', '<em>Denalan\'s Oaks</em>', '<em>The Relics of Wakening</em>', '<em>The Wartides</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['Herbalism in Dolanaar at 5', 'First Alchemy flask in Moonglade\'s Nighthaven', 'Embossed Leather quest chest'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"To shift is to remember that you are many. The Bear is not a borrowed shape. It is a shape you forgot."</em>' }
      ]
    },

    {
      title: 'II — Moonglade and the Cat',
      levels: '12–22',
      paragraphs: [
        '<strong>Darkshore</strong>\'s long grey beach, the Furbolg of Blackwood, Ameth\'Aran\'s ghost-work. At 16 she sits in <strong>Nighthaven</strong> for the <strong>Aquatic Form</strong> rite; at 20 she returns to Moonglade for <strong>Cat Form</strong>. Four shapes by twenty levels. She does not sleep inside an inn for the whole chapter.',
        '<strong>Stonetalon Mountains</strong> at 22 — she meets a tauren druid initiate at <strong>Sun Rock Retreat</strong>, a young Bloodhoof who greets her in Darnassian he has been practicing. They trade a flask of mageroyal-water and never speak again.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Trial of the Lake</em> — Aquatic Form 16', '<em>Body and Heart</em> — Cat Form 20', '<em>Sister and Brother</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Wildheart Vest</strong> (Tier 0 chest from SM Cathedral / Scholo drops — later)', '<strong>Earthroot Staff</strong> quest', '<strong>Druid of the Fang</strong> leather (WC)'] },
        { type: 'roleplay', heading: 'Try this', items: ['Sleep in Cat Form at the edge of a clearing once per zone. <code>/em</code> curls up.'] }
      ]
    },

    {
      title: 'III — Ashenvale\'s Wound',
      levels: '22–32',
      paragraphs: [
        '<strong>Ashenvale</strong> is the first heartbreak. The Warsong Lumber Camp. The Shrine of Aessina. The burning grove of Felfire Hill. She joins Raene Wolfrunner\'s chain against the corrupted Shadowtooth furbolg and spends three evenings at the Shrine in Travel Form, sapling-slow, carrying bundles of mageroyal to the priestess.',
        '<strong>Blackfathom Deeps</strong> at 26 with four others — she tanks as Bear, heals as humanoid, and leaves with a <strong>Strike of the Hydra</strong> she will use as an RP prop for a long time.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Shrine of Aessina</em>', '<em>Raene Wolfrunner</em> furbolg chain', '<em>Blackfathom Deeps</em> full'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Strike of the Hydra</strong> (BFD end)', '<strong>Verdant Footpads</strong> (BFD)', '<strong>Moss Agate Pendant</strong> JC commission (if she knows one)'] },
        { type: 'warning', heading: 'Resist', body: 'Do not attack the Warsong. The Kaldorei keep the long count; see the Wandering Sentinel\'s vow. Harass, map, report.' }
      ]
    },

    {
      title: 'IV — Felwood and the Cleansing',
      levels: '32–45',
      paragraphs: [
        '<strong>Felwood</strong> is the ugliest place she has ever walked. The Satyr of Jaedenar, the Fel-tainted creatures, the Timbermaw tunnels under the northern bluff. She joins the <strong>Cenarion Circle\'s Wildlands Protectors</strong> and spends a full month cleansing Cenarion Moondust at the corrupted furbolg camps. Her Alchemy kit gets its workout.',
        'At <strong>40</strong> her <strong>Travel Form</strong> is fast enough that she does not envy the mounted. She walks across Feralas and Tanaris and into Un\'Goro at 44 under her own cat-feet. She feeds her Sprite Darter (she did that quest too, yes) a petal at dusk.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Cenarion Circle</em> intro in Felwood', '<em>Timbermaw Ally</em> rep grind', '<em>Corrupted Songflower</em>', '<em>Feralas: Dire Maul prerequisites</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Wildheart Raiment</strong> pieces (Tier 0 druid)', '<strong>Idol of Brutality</strong> / <strong>Rejuvenation</strong>', '<strong>Cenarion Herbalist\'s set</strong> accessories'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"To cleanse is not to purify. It is to apologise on behalf of a world that will not."</em>' }
      ]
    },

    {
      title: 'V — Maraudon\'s Pink-Lit Glade',
      levels: '45–52',
      paragraphs: [
        '<strong>Maraudon</strong>. A druid\'s cathedral. Princess Theradras\' lost husband Zaetar\'s children are the centaur clans; her anger, her green-glass halls, her beautifully furious end. Sylrissa tanks it in Bear and will not shut up about it for weeks.',
        '<strong>Dire Maul East</strong>: the Pusillin run for the <strong>Moonkin</strong> book would be for Balance druids; she is Feral, so she skips it with a polite note. <strong>West</strong>: Prince Tortheldrin and the Shen\'dralar, who remember the old High-borne ways. <strong>North</strong> tribute runs for the Skull of Impending Doom.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Maraudon: The Scepter of Celebras</em>', '<em>Dire Maul West</em> Shen\'dralar rep', '<em>The Sprite Darter\'s Escort</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Manual of Weapon Balance</strong> (DM)', '<strong>Celestial Stave</strong> (DMW)', '<strong>Idol of Cruelty</strong>'] },
        { type: 'roleplay', heading: 'Try this', items: ['Leave a single Purple Lotus at Zaetar\'s body in Maraudon. <code>/em</code> lays the lotus.'] }
      ]
    },

    {
      title: 'VI — Silithus and the Keeper\'s Vigil',
      levels: '52–60',
      paragraphs: [
        '<strong>Cenarion Hold</strong> in <strong>Silithus</strong>. The Qiraji are waking; the Scarab Wall will break. Sylrissa stands with Kaldorei druids and Tauren shaman and even a Forsaken rare-alchemist who has traded with the Circle under Faranell\'s cover. She respecs <strong>Restoration</strong> — <strong>Nature\'s Swiftness</strong>, <strong>Improved Healing Touch</strong>, <strong>Innervate</strong> — for the 40-man.',
        'At the end of the year she returns to <strong>Moonglade</strong>. Keeper Remulos meets her at the edge of Lake Elune\'ara. He asks: <em>did you mend the world?</em> She says no. He says: <em>did you keep the vigil?</em> She says yes. He says: <em>that is what was asked</em>. She shifts to Cat and goes to sleep under a blooming moon-petal.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Cenarion Hold quartermaster</em> chain', '<em>Field Duty Papers</em>', '<em>The Twilight Prophecies</em>', '<em>The Horn of Cenarius</em> — Moonglade'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Cenarion Vestments</strong> is raid T2 — aim at <strong>Wildheart</strong> full set (Tier 0) instead', '<strong>Idol of Rejuvenation</strong>', '<strong>Bonebiter</strong> (BRD) for Feral off-spec'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"To keep vigil is to admit the wound cannot be closed. Then to sit beside it anyway."</em>' }
      ]
    }
  ],

  endnote: 'She did not mend the world. She did not fail to mend the world. She kept the vigil, and a vigil is what the world asks of a druid, even when the singing is all inward.'
};
