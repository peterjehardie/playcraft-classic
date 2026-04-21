export default {
  slug: 'rifleman-and-grove-kin',
  name: 'The Rifleman and the Grove-Kin',
  epithet: 'Dwarf Hunter and Kaldorei Druid',
  faction: 'alliance',
  summary: 'An Ironforge Explorers\' League rifleman and a Kaldorei druid, paired on a cross-continent dig-and-cleanse commission that neither of them expected would last a decade.',
  tagline: 'A rifle and a root. A dwarf and a grove. One dig-site at a time.',
  difficulty: 3,
  characters: [
    { role: 'The Rifleman', name: 'Thargas Ironhand', epithet: 'Of the Explorers\' League', race: 'Dwarf', gender: 'Male', class: 'Hunter', role_spec: 'Marksmanship + Beast Mastery dip', professions: 'Engineering / Mining', temperament: 'Story-prone, gruff-warm, loves a dig-site.' },
    { role: 'The Grove-Kin', name: 'Sylrissa Wildleaf', epithet: 'Druid of Dolanaar', race: 'Night Elf', gender: 'Female', class: 'Druid', role_spec: 'Feral (Bear) → Restoration at 60', professions: 'Herbalism / Alchemy', temperament: 'Slow-voiced, patient, kind to Thargas\'s bear.' }
  ],
  overview: [
    'Thargas met Sylrissa at Uldaman when an Explorers\' League dig and a Cenarion Circle cleanse converged on the same ruin. They have worked together on every boundary problem since.',
    'The dyad is <strong>dig-and-cleanse</strong>. A rifle for the trogg troubles; a druid for the earth-spirit troubles. They find both on most commissions.'
  ],
  synergy: '<strong>Mark of the Wild + Aspect of the Hawk</strong>; <strong>Bear</strong>-tank + pet-bear Gorm = double bear front line. <strong>Rebirth</strong> as battle-rez; <strong>Feign Death</strong> as aggro-dump. At 40 Thargas rides Ram; Sylrissa Travel-Forms — the speed mismatch is their oldest joke.',
  narrativeSpine: 'Dig-sites: Uldaman, the Stonewrought Dam\'s old dig, the Hinterlands troll pyramids, the Searing Gorge Thorium digs, Silithus. The cleansings: Felwood, corrupted beasts in the Badlands, the Twilight Hammer\'s dig-sabotage in Silithus.',
  howToPlay: 'Thargas tells a dig-site story at every campfire (one-per-campfire rule); Sylrissa corrects one detail gently. They share black tea; he adds whiskey, she does not. Gorm is not allowed in her tent; her Bear-form is always welcome in his.',
  chapters: [
    { title: 'I — Uldaman', levels: '1–16', paragraphs: ['Badlands. Uldaman\'s gate. They meet where the dig meets the ruin.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Uldaman</em>', '<em>Tame the Beast</em>', '<em>The Platinum Discs</em>'] }] },
    { title: 'II — Loch Modan and Darkshore', levels: '16–32', paragraphs: ['Ironband\'s Excavation for him; Darkshore\'s ruins for her. They alternate escort-work. BFD at 26.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong>', '<strong>Beaststalker</strong> pieces', '<strong>Wildheart</strong> pieces'] }] },
    { title: 'III — Searing Gorge and Felwood', levels: '32–48', paragraphs: ['Thorium Brotherhood rep; Cenarion Circle rep. Dig and cleanse, side by side, with Gorm and her Bear on opposite flanks.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Thorium Brotherhood</em>', '<em>Cenarion Circle</em>', '<em>Maraudon</em>'] }] },
    { title: 'IV — Silithus', levels: '48–60', paragraphs: ['Cenarion Hold. Twilight Hammer dig-sabotage; Thargas guns down cultists while Sylrissa heals. At 60 she respecs Resto; he completes Rhok\'delar with Gorm at every doorstep.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Rhok\'delar</strong>', '<strong>Wildheart</strong> full', '<strong>Arcanite Dragonling</strong>'] }] }
  ],
  endnote: 'Uldaman\'s floor-rubbing hangs in Thargas\'s study. He signed it; Sylrissa corrected the date. Both signatures are visible.'
};
