export default {
  slug: 'long-vigil',
  name: 'The Long Vigil',
  epithet: 'Watchblade of Darnassus',
  faction: 'alliance',
  summary: 'A Kaldorei warrior of the Sentinels\' brother-order, trained in moonglaive and greatsword, who walks the long war at a century\'s patience.',
  tagline: 'A life for the reader who wants steel that remembers.',
  dossier: {
    race: 'Night Elf',
    gender: 'Male',
    class: 'Warrior',
    role: 'Arms (Mortal Strike at 30) → Protection for dungeons',
    professions: 'Mining / Blacksmithing',
    difficulty: 3,
    tone: 'Wordless in battle, courteous elsewhere, a reader of Sentinel poetry.'
  },
  overview: [
    'Erelas took the Watchblade oath a century before the Sundering hit the old maps. He has fought satyrs, naga, the Horde\'s Warsong, and once — briefly — himself, after Illidan\'s name was passed between Kaldorei with shame.',
    'The path is <strong>the long count in a single year</strong>. He will not gank. He will not yell. He will move through the world at saber-pace and end the great campaign at Silithus in plate he forged from his own Darkshore ore.'
  ],
  howToPlay: '<strong>Walk in groves.</strong> Greet Sentinel NPCs with <code>/salute</code>; greet druids with a half-bow. Do not shout. In dungeons tank as Defensive Stance with a greatsword in reserve; in the open world fight with a two-handed blade in Berserker. Carry a single pressed moonflower in a small wooden case.',
  chapters: [
    {
      title: 'I — Shadowglen and the Watchblade',
      levels: '1–12',
      paragraphs: [
        '<strong>Shadowglen</strong>: Melithar Staghelm sends him against corrupted moonkin. Dolanaar: Athridas Bearmantle tests his greatsword against Gnarlpine. By 12 he has pledged to the Watchblade order in <strong>Darnassus</strong> and received a pressed moonflower from the order-elder, to be returned to her at the campaign\'s end.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Relics of Wakening</em>', '<em>Ursangous</em>', '<em>Tyrande\'s Favor</em> (Darnassus introduction)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Moonsteel Broadsword</strong>', 'Mining + BS in Dolanaar'] }
      ]
    },
    {
      title: 'II — Darkshore and the Blackwood',
      levels: '12–25',
      paragraphs: [
        '<strong>Darkshore</strong>\'s threshers and moonstalker; <strong>Ameth\'Aran</strong>\'s ghosts, <strong>Bashal\'Aran</strong>. He learns to walk with the Sentinels as a guard, not a lead. <strong>Blackfathom Deeps</strong> at 26 — Defensive Stance works; he tanks Aku\'Mai and leaves with <strong>Strike of the Hydra</strong> sheathed at his hip.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Buzzbox 411</em>', '<em>Remains of the Fallen</em>', '<em>Blackfathom Deeps</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong>', '<strong>Stinging Mail</strong> BS craft'] }
      ]
    },
    {
      title: 'III — The Warsong Vigil',
      levels: '25–40',
      paragraphs: [
        '<strong>Ashenvale</strong>. The <strong>Warsong Lumber Camp</strong>. He does not gank. He does not yell. He maps, harasses, reports. At 30 <strong>Mortal Strike</strong> is his. At <strong>40</strong> the <strong>Striped Nightsaber</strong> — ninety gold he has earned in Feralas\' Feathermoon deliveries — is under him, and Stonetalon\'s blue ridges open ahead.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Raene Wolfrunner</em>', '<em>Shrine of Aessina</em>', '<em>Striped Nightsaber</em>'] },
        { type: 'warning', heading: 'Resist', body: 'The temptation to fight Warsong grunts one-on-one. The vigil is long. Harass, map, report.' }
      ]
    },
    {
      title: 'IV — Maraudon, Sunken, Dire Maul',
      levels: '40–52',
      paragraphs: [
        '<strong>Maraudon</strong> at 45 with four friends: he Protects as bear-warrior equivalent and the Princess Theradras falls. <strong>Sunken Temple</strong> and <strong>Dire Maul North</strong> for the tribute run. At 48 he wears <strong>Ornate Mithril</strong> he forged himself, and a cloak spun in Feathermoon.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Maraudon</em>', '<em>Dire Maul North</em> tribute', '<em>Sunken Temple</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Ornate Mithril</strong> (self-BS)', '<strong>Blade of Eternal Darkness</strong> (UBRS later)', '<strong>The Lobotomizer</strong> (ST)'] }
      ]
    },
    {
      title: 'V — Silithus and the Moonflower',
      levels: '52–60',
      paragraphs: [
        '<strong>Cenarion Hold</strong>. He stands with Sentinels and druids and a Forsaken he does not speak to. He runs <strong>Stratholme Live</strong> and <strong>UBRS</strong> for the approach to Molten Core. At 60 he returns the pressed moonflower to the Watchblade elder in Darnassus. She places it in the order\'s book. The vigil is kept.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Cenarion Hold</em>', '<em>Onyxia Attunement</em>', '<em>UBRS</em> ten-man'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Battlegear of Valor</strong> (Tier 0 warrior)', '<strong>Dal\'Rend\'s Sacred Charge</strong> + <strong>Tribal War Feathers</strong>', '<strong>Hand of Justice</strong>'] }
      ]
    }
  ],
  endnote: 'He fought without yelling and returned a moonflower. The Kaldorei recognize this as the higher victory.'
};
