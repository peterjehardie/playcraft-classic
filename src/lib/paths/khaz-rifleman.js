export default {
  slug: 'khaz-rifleman',
  name: 'The Rifleman of Khaz Modan',
  epithet: 'Blunderbuss of the Explorers\' League',
  faction: 'alliance',
  summary: 'A Bronzebeard Ironforge-born hunter, commissioned to the Explorers\' League, paired with a Dun Morogh bear he tamed at the age of nineteen and has not replaced.',
  tagline: 'A life for the reader who likes gunpowder and dig-sites in equal portions.',
  dossier: {
    race: 'Dwarf',
    gender: 'Male',
    class: 'Hunter',
    role: 'Marksmanship (Aimed Shot) with Beast Mastery dip for the bear',
    professions: 'Engineering / Mining (gunpowder and bullets)',
    difficulty: 2,
    tone: 'Gruff-warm, story-prone, loves a dig-site.'
  },
  overview: [
    'Thargas Ironhand tamed his bear <em>Gorm</em> at nineteen in the Dun Morogh snowpack and spent eight years as a Loch Modan prospectors\' escort. At twenty-seven he took the Explorers\' League commission. The path is a grand tour of every dig-site in the Eastern Kingdoms and a dungeon-round of the dwarven instances.',
    'He is a <strong>rifle-hunter</strong>. Engineering is not an aesthetic — it is the ammunition-chain. Bullets, scopes, and the occasional Gnomish Sapper Charge.'
  ],
  howToPlay: '<strong>Carry the bear\'s name in your speech.</strong> <code>/em</code> feeds Gorm at every inn. Tell a dig-site story at every campfire — real or invented. Shoulder the rifle, never the bow (Marksmanship still works with guns). Greet Prospectors in <code>/salute</code>. Carry a small tin of black powder.',
  chapters: [
    {
      title: 'I — Coldridge and the Bear',
      levels: '1–12',
      paragraphs: [
        '<strong>Coldridge Valley</strong>\'s troggs; <strong>Kharanos</strong>\'s Thunderbrew Distillery. At 10 he tames <strong>Gorm</strong>, a Dun Morogh bear with a white chest-stripe. By 12 he is at the <strong>Hall of Explorers</strong> in Ironforge, signing for his first <strong>Explorers\' League</strong> commission.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Tame the Beast</em> — Gorm', '<em>A New Threat</em>', '<em>Explorers\' League</em> intro'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Blunderbuss</strong> quest reward (Coldridge)', 'Mining + Engineering at 5 in Kharanos'] }
      ]
    },
    {
      title: 'II — Loch Modan and the Dam',
      levels: '12–25',
      paragraphs: [
        '<strong>Thelsamar</strong>, <strong>Stonewrought Dam</strong>. Prospector Ironband\'s dig-site; Captain Rugelfuss; the Bael Modan approach (he scouts, does not engage). At 20 he picks up <strong>Aimed Shot</strong> and joins a five-man <strong>Stockade</strong> run as the dwarf with the good stories.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Ironband\'s Excavation</em>', '<em>Bael Modan</em> scouting', '<em>Stockade</em> group quest chain'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Long Musket</strong> quest (Loch Modan)', '<strong>Leather Vest of the Eagle</strong> early', '<strong>Gnomish Net-o-Matic</strong> (Engineering)'] }
      ]
    },
    {
      title: 'III — Wetlands and Dun Algaz',
      levels: '25–38',
      paragraphs: [
        '<strong>Wetlands</strong>\'s Menethil Harbor. Lorilei Guddlefish; the Ironforge ferry; the Dragonmaw scouts; the crashed gryphon. At 30 <strong>Beast Mastery</strong> dip for Gorm — Ferocious Inspiration, Unleashed Fury — then back to Marksmanship. <strong>Uldaman</strong> at 38 for the ancient-dwarf dig-site that Thargas has been quoting in bars for a decade.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Uldaman</em> full chain', '<em>Menethil Harbor</em> Wetlands', '<em>Beast Mastery</em> pet talents'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Iron Counterweight</strong> scope', '<strong>The Platinum Discs</strong> quest', '<strong>Beaststalker</strong> pieces from Uldaman'] }
      ]
    },
    {
      title: 'IV — The Badlands and the Thorium',
      levels: '38–52',
      paragraphs: [
        '<strong>Badlands</strong>\'s Kargath dispatches; <strong>Searing Gorge</strong>\'s <strong>Thorium Brotherhood</strong>. He runs gunpowder to Lokhtos Darkbargainer and is paid in Dark Iron recipes. <strong>Zul\'Farrak</strong> with four; <strong>Blackrock Depths</strong> for the Emperor run (he kites adds from the ramp with Gorm on growl).'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Thorium Brotherhood</em> rep', '<em>Zul\'Farrak</em>', '<em>BRD: Emperor</em> run'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Dwarven Hand Cannon</strong>', '<strong>Devilsaur Set</strong> optional (LW alt)', '<strong>Mithril Mechanical Dragonling</strong>'] }
      ]
    },
    {
      title: 'V — Rhok\'delar and the Retired Explorer',
      levels: '52–60',
      paragraphs: [
        'The <strong>Rhok\'delar</strong> epic at 60 — four Demons, four zones, alone. He completes it with Gorm on every doorstep. At 60 he retires to the Hall of Explorers and writes the first page of a book he has been drafting since Uldaman: <em>On the Etymology of the Titan Vault Codes.</em>'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Rhok\'delar & Lok\'delar</em>', '<em>Onyxia Attunement</em>', '<em>UBRS</em> for the Beaststalker / Giantstalker drops'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Rhok\'delar</strong> + <strong>Lok\'delar</strong>', '<strong>Giantstalker\'s Armor</strong> pre-raid pieces', '<strong>Arcanite Dragonling</strong> (Engineering)'] }
      ]
    }
  ],
  endnote: 'He and Gorm are still at the Hall of Explorers when you visit. Ask him about Uldaman and bring a stout.'
};
