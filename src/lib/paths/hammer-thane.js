export default {
  slug: 'hammer-thane',
  name: 'The Hammer-Thane',
  epithet: 'Son of the Great Forge',
  faction: 'alliance',
  summary: 'A Bronzebeard warrior of the Military Ward of Ironforge, whose grandfather forged Modimus Anvilmar\'s second hammer and whose father fell at Aerie Peak.',
  tagline: 'A life for the reader who wants plate he forged himself and the calluses to prove it.',
  dossier: {
    race: 'Dwarf',
    gender: 'Male',
    class: 'Warrior',
    role: 'Arms (Mortal Strike, Two-Hand Spec) → Protection for raids',
    professions: 'Mining / Blacksmithing → Armorsmith',
    difficulty: 3,
    tone: 'Gruff, thoughtful, quick to a round, slow to an anger.'
  },
  overview: [
    'Durgan Forgebeard is a Military Ward dwarf — his father was a Wildhammer at heart but Bronzebeard by oath. He inherited a dented plate-piece from each grandfather: the chest-piece of the Forgebeard line, and a shoulder-plate from the Wildhammer side that he has never worn.',
    'The path is <strong>a smith\'s warrior</strong>. He forges every piece he wears from 20 onward — Ornate Mithril, then Enchanted Thorium for Molten Core. He ends at <strong>Ironfoe</strong> in the Emperor\'s chambers, forged-hand meets forged-weapon.'
  ],
  howToPlay: '<strong>Carry the two grandfathers.</strong> Touch the chest-piece before each pull in <code>/em</code>; never wear the Wildhammer shoulder-plate, but unwrap it at the inn-fire and look at it. Greet Bronzebeard NPCs warmly, Wildhammer with a long pause. Drink stout. Refuse the first round; accept the second.',
  chapters: [
    {
      title: 'I — Coldridge and the Hammer',
      levels: '1–12',
      paragraphs: [
        '<strong>Coldridge Valley</strong>: troggs, the cave-in, Grelin Whitebeard. By 12 he is in the <strong>Military Ward</strong> of Ironforge with his first steel. Trainer Bromos Grummner; the Hall of Arms; his first taste of <strong>Heroic Strike</strong>.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>A New Threat</em>', '<em>Senir\'s Observations</em>', '<em>Stout to Kadrell</em>'] },
        { type: 'gear', heading: 'Relics', items: ['Grandfather\'s chest-piece (vanity, re-skin later)', 'Mining + BS at 5 in Kharanos'] }
      ]
    },
    {
      title: 'II — Loch Modan and the Dam',
      levels: '12–25',
      paragraphs: [
        '<strong>Thelsamar</strong>, the <strong>Stonewrought Dam</strong>. Captain Rugelfuss\' troggs; the Bael Modan hint. <strong>Stockade</strong> at 24 — he tanks as Arms (pre-Prot) on Bloodwraith\'s side. At <strong>30</strong> <strong>Mortal Strike</strong>. His forged <strong>Silvered Bronze Breastplate</strong> is the chapter\'s first self-crafted plate.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Ironband\'s Excavation</em>', '<em>Stockade</em> group', '<em>Mortal Strike</em> trainer at 30'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Silvered Bronze Breastplate</strong> (self-BS)', '<strong>Long Musket</strong> alt', '<strong>Moonsteel Broadsword</strong>'] }
      ]
    },
    {
      title: 'III — Aerie Peak and the Father',
      levels: '25–40',
      paragraphs: [
        '<strong>Arathi</strong>\'s Refuge Pointe; <strong>The Hinterlands</strong>\'s <strong>Aerie Peak</strong>. He meets Wildhammer dwarves who knew his father\'s name. He drinks with them; he does not wear the shoulder-plate. The gryphon-riders pass it between them and do not say what they think. At 40 the <strong>Timber Wolf</strong> is his mount — plain brown, no ornament.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Wildhammer Identifier</em>', '<em>Jintha\'Alor</em>', '<em>The Altar of Zul</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Ornate Mithril</strong> (self-BS)', '<strong>Hammer of the Northern Wind</strong> (Scholo later)', '<strong>Warhorse</strong> alt']}
      ]
    },
    {
      title: 'IV — The Thorium and the Dark Iron',
      levels: '40–54',
      paragraphs: [
        '<strong>Searing Gorge</strong>, <strong>Thorium Brotherhood</strong> — Lokhtos Darkbargainer. <strong>Blackrock Depths</strong> becomes routine: the Jailbreak, the Arena, the Emperor\'s chambers. <strong>Ironfoe</strong> drops for his group on the seventh run; he lays the Forgebeard chest-piece on the ground and kneels to pick up the hammer. The grandfather-book closes.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Thorium Brotherhood</em> rep', '<em>BRD: Emperor</em> Ironfoe', '<em>Set Them Ablaze!</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Ironfoe</strong>', '<strong>Truestrike Shoulders</strong>', '<strong>Hand of Justice</strong>'] }
      ]
    },
    {
      title: 'V — The Hammer-Thane',
      levels: '54–60',
      paragraphs: [
        '<strong>Upper Blackrock Spire</strong>, <strong>Stratholme Live</strong>, <strong>Scholomance</strong>. At 60 he stands in the Military Ward in <strong>Battlegear of Valor</strong> (Tier 0) with Ironfoe at his hip and the two grandfathers folded into his legacy. The Wildhammer shoulder-plate, finally, is put on — for the first time — at the Aerie Peak gryphon-hall, in front of the riders who knew his father.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>UBRS: Rend Blackhand</em>', '<em>Onyxia Attunement</em>', '<em>Molten Core attunement</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Battlegear of Valor</strong> (Tier 0)', '<strong>Ironfoe</strong>', '<strong>Dal\'Rend\'s Sacred Charge</strong> + <strong>Tribal War Feathers</strong>'] }
      ]
    }
  ],
  endnote: 'The two grandfathers wait in the Military Ward for the visitor. He has earned the right to wear both.'
};
