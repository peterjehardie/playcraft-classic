export default {
  slug: 'kaldorei-circle',
  name: "The Kal'dorei Circle",
  epithet: 'Sentinel and Grove-Ward',
  faction: 'alliance',
  summary: 'A Sentinel and a Cenarion druid are sent by the Circle to walk the wounded line of Kalimdor — to see what an axe and a demon-claw leave behind, and whether a bow and a bear can tend it.',
  tagline: 'Two Kaldorei. One bow. One bear. A century of patience between them.',
  difficulty: 3,

  characters: [
    {
      role: 'The Sentinel',
      name: 'Lyressa Moonfall',
      epithet: 'Archer of Teldrassil',
      race: 'Night Elf',
      gender: 'Female',
      class: 'Hunter',
      role_spec: 'Marksmanship (Aimed Shot, Trueshot Aura)',
      professions: 'Skinning / Leatherworking',
      temperament: 'Silent marcher; reads weather and tracks; older of the two by a century.'
    },
    {
      role: 'The Grove-Ward',
      name: 'Thenarion Whisperleaf',
      epithet: 'Of the Cenarion Circle',
      race: 'Night Elf',
      gender: 'Male',
      class: 'Druid',
      role_spec: 'Feral Bear leveling → Restoration for the 40-man',
      professions: 'Herbalism / Alchemy',
      temperament: 'Bookish between battles; bear-shaped within them; the Circle\'s prodigy.'
    }
  ],

  overview: [
    'Lyressa took the silver bow at Shadowglen a century before Thenarion was born. He was Keeper Remulos\' prodigy; she was the Sentinel they assigned him as a kindness — to teach him that <em>the world is not a library</em>, and to teach herself that <em>sometimes the library wins</em>.',
    'The dyad is <strong>circle-kin</strong>. Not lovers. Something older and quieter than that word. They were bound to each other by the Cenarion oath — that together they would walk the wounded line of Kalimdor, take an honest inventory, and return with a judgment the Circle could act upon. Play them as <em>a long sentence with two voices</em>.'
  ],

  synergy: 'Pet-and-Bear tanking from level 10 makes open-world elites trivial. <strong>Trueshot Aura</strong> (Lyressa 40+) buffs Thenarion\'s Feral attack; <strong>Mark of the Wild</strong> and <strong>Thorns</strong> buff Lyressa and her cat. Classic combo: <strong>Freezing Trap + Entangling Roots</strong> double-CC locks two adds while the bear-tank handles the third. <strong>Rebirth</strong> (Feral Druid 30 talent) is the dyad\'s secret weapon — Thenarion has been quietly a 5-man battle-rez for years. <strong>Innervate</strong> from Thenarion (40) keeps Lyressa mana-full during Aimed Shot droughts. Mount-speed mismatch: her Striped Nightsaber is 60%; his Travel Form is 40% until 40 (when he can summon a saber — but Druid mount-mount came with Swift Flight in TBC; in Classic he Travel-Forms). Call this tension — she has to <em>choose</em> to slow for him.',
  narrativeSpine: 'They start as oil and water — she distrusts his bookishness, he finds her wordlessness rude. They learn to respect each other in Darkshore\'s Mathystra ruins. They become friends in Blackfathom Deeps. They argue about whether to burn the Warsong Lumber Camp to the ground (he: yes; she: no; the Circle\'s long count carries). They make peace with each other and with that argument at the Shrine of Aessina. They stand at Silithus with the Cenarion Circle\'s front when the Qiraji stir. They return to Moonglade and Thenarion sits for his <strong>Keeper</strong>\'s trial; Lyressa returns to Teldrassil and teaches Shadowglen recruits to bow a fraction lower at Melithar Staghelm.',
  howToPlay: 'Bow to Elune together at the start of every dungeon. A /kneel and silence. He always tanks in Bear; she always MM-opens with Aimed Shot on the skull. She ties a leaf of mageroyal into his Bear-form\'s belt-sash (a pre-pull RP ritual). He braids a single silver thread into her quiver. Speak softly when you speak. The silences carry the weight.',

  chapters: [
    {
      title: 'I — Shadowglen and the Prodigy',
      levels: '1–12',
      paragraphs: [
        'They meet at <strong>Shadowglen</strong>. Lyressa has done this milk-run a dozen times; Thenarion is doing it for the first time. He asks her questions about the Ban\'ethil Relics that she does not want to answer. She tames a Strider; he calls it <em>Seed</em> and she corrects him — <em>Tal\'Serar</em>.',
        'By 10 they are in <strong>Dolanaar</strong>. Thenarion shifts to <strong>Bear Form</strong> for the first time at the edge of the lake; Lyressa watches without comment. They sit together that evening; neither speaks; the silence is their first real conversation.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>The Relics of Wakening</em>', '<em>Heeding the Call</em> (Bear Form)', '<em>Tame the Beast</em>'] },
        { type: 'gear', heading: 'Early Relics', items: ['<strong>Moonsteel Broadsword</strong> / <strong>Earthroot Staff</strong>', 'Leather Embossed Vest (LW craft from her first skinnings)'] },
        { type: 'roleplay', heading: 'Try this together', items: ['Kneel to Elune at Aldrassil. Do not speak. Simply kneel. Leave.'] }
      ]
    },

    {
      title: 'II — Mathystra\'s Ruins',
      levels: '12–22',
      paragraphs: [
        '<strong>Darkshore</strong>. <strong>Ameth\'Aran</strong> and <strong>Mathystra</strong>. Sentinel Glynda Nal\'Shea sets them hunting Grimclaw threshers on the beach and recovering tablets in the ruined city. Thenarion reads the tablets aloud at every campfire; Lyressa stops him from burning himself out — <em>you read the ruins slowly, prodigy</em>.',
        'They run a <strong>Blackfathom Deeps</strong> at 24 with three others. Thenarion tanks as Bear; Lyressa off-DPS with her cat; Aku\'Mai falls faster than the guide-book said. They leave with <strong>Strike of the Hydra</strong> and a small shared silence that has become affection.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Therylune\'s Escape</em>', '<em>Buzzbox 411</em>', '<em>Remains of the Fallen</em>', '<em>Blackfathom Deeps</em> full chain'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong> (BFD boss)', '<strong>Beaststalker\'s Tunic</strong> (BFD drop)', '<strong>Wildheart Vest</strong> later'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"You read the ruins slowly, prodigy. They have the time."</em>' }
      ]
    },

    {
      title: 'III — The Warsong Disagreement',
      levels: '22–32',
      paragraphs: [
        '<strong>Ashenvale</strong>. <strong>Astranaar</strong>, Raene Wolfrunner, the corrupted Shadowtooth furbolg. And the <strong>Warsong Lumber Camp</strong>. Thenarion wants to burn it to the earth; Lyressa says no — <em>the Circle counts long</em>. They do not speak for three quests. He works the Shrine of Aessina alone; she maps the Warsong patrols alone.',
        'They reconcile at <strong>Felfire Hill</strong>. He is wrong about the lumber camp, he says; he is also right. She says both things can be true. They continue.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Raene Wolfrunner</em> chain', '<em>The Shrine of Aessina</em>', '<em>Ordanus</em>', '<em>The Felfire Hill</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Beaststalker\'s</strong> mail pieces (BFD / Stockades)', '<strong>Wildheart Bracers</strong>', '<strong>Sprite Dust</strong> from Feralas for her LW'] },
        { type: 'warning', heading: 'Resist', body: 'The temptation to win the argument. The argument is the dyad\'s only real fight of the book. Leave it unresolved for three quests at least.' }
      ]
    },

    {
      title: 'IV — The Sprite Darter and the Striped Saber',
      levels: '32–44',
      paragraphs: [
        '<strong>Feralas</strong>\'s <strong>Feathermoon Stronghold</strong>. They run <em>Freedom for All Creatures</em> for the <strong>Sprite Darter</strong> — a companion Lyressa will never sell. At <strong>40</strong> her <strong>Striped Nightsaber</strong> arrives in Dolanaar; she rides it; Thenarion keeps Travel-Form pace beside her, pretending he does not mind.',
        '<strong>Desolace</strong>\'s centaur politics, <strong>Thousand Needles</strong>\' Freewind Post, <strong>Tanaris</strong>\' Gadgetzan. At 42 they finish a <strong>Zul\'Farrak</strong> with four companions and leave with the <strong>Divino-matic Rod</strong> for a mage friend who sent them for it.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Freedom for All Creatures</em> — Sprite Darter', '<em>Striped Nightsaber</em> mount quest', '<em>Gordunni Cobalt</em>', '<em>Zul\'Farrak</em> full'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Striped Nightsaber</strong>', '<strong>Sprite Darter Hatchling</strong> pet', '<strong>Sang\'thraze the Deflector</strong> (ZF)'] },
        { type: 'roleplay', heading: 'Try this together', items: ['He Travel-Forms; she rides beside him at saber-pace, matching his stag. Neither says the mismatch aloud.'] }
      ]
    },

    {
      title: 'V — The Timbermaw',
      levels: '44–54',
      paragraphs: [
        '<strong>Felwood</strong>\'s corrupted groves; the <strong>Timbermaw Tunnel</strong> between Winterspring and Felwood. They grind <strong>Timbermaw Hold</strong> reputation together, one Deadwood Satyr at a time, one cleansed Songflower at a time. Thenarion studies the elder furbolg\'s dialect; Lyressa skinks the predators on the edges.',
        '<strong>Maraudon</strong> at 50 with three others: Thenarion tanks the green-glass halls; the Princess Theradras fight is his trial by verdict-of-Zaetar. They leave with the <strong>Celestial Stave</strong> for Thenarion and <strong>Cenarion Herbalist\'s</strong> pattern-set for Lyressa.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Timbermaw Ally</em> rep', '<em>Maraudon: The Scepter of Celebras</em>', '<em>Corrupted Songflower</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Celestial Stave</strong> (DM West)', '<strong>Wildheart Raiment</strong> pieces', '<strong>Idol of Rejuvenation</strong>'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"To cleanse is to apologise on behalf of a world that will not. We have both been that apology now."</em>' }
      ]
    },

    {
      title: 'VI — Cenarion Hold',
      levels: '54–60',
      paragraphs: [
        '<strong>Silithus</strong>. <strong>Cenarion Hold</strong> is a ring of tents and a single tower. The Qiraji stir in the sand. Lyressa strings Rhok\'delar — she finished the Hunter epic between chapters 5 and 6 — and looses a ceremonial arrow at the Scarab Wall. Thenarion respecs Restoration for the 40-man and carries her through Mana Tide\'s silences.',
        'At 60 they return to <strong>Moonglade</strong>. Keeper Remulos receives them. He asks Thenarion: <em>did you see the wound?</em> He says yes. <em>Did you try to close it?</em> He says yes. <em>Did it close?</em> He says no. <em>Then you have done the Circle\'s work</em>. Lyressa bows. Thenarion kneels. The bell in Dolanaar is rung three times at dusk, though neither of them asked for it.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Cenarion Hold quartermaster</em>', '<em>Field Duty Papers</em>', '<em>Rhok\'delar</em> (her, solo)', '<em>The Horn of Cenarius</em> (him, solo)'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Rhok\'delar</strong> + <strong>Lok\'delar</strong>', '<strong>Cenarion Reins of the Nightsaber</strong> (not Classic-era — skip)', '<strong>Wildheart</strong> full set + <strong>Beaststalker</strong> full set'] },
        { type: 'roleplay', heading: 'Try this together', items: ['She looses one arrow at the Scarab Wall. He Bear-Forms once at its base. Neither speaks. Elune knows.'] }
      ]
    }
  ],

  endnote: 'They did not mend Kalimdor. They took the inventory. The Circle now knows what is left. That is not nothing. That is, in fact, the only thing the Circle ever asks.'
};
