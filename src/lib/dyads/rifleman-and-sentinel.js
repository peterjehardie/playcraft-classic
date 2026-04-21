export default {
  slug: 'rifleman-and-sentinel',
  name: 'The Rifleman and the Sentinel',
  epithet: 'Dwarf Hunter and Kaldorei Hunter',
  faction: 'alliance',
  summary: 'An Ironforge Explorers\' League rifleman and a Kaldorei Sentinel-archer — two hunters of very different schools who learned to shoot together through a long Dun Morogh winter.',
  tagline: 'Bullets and arrows. Bear and saber. One long ridge.',
  difficulty: 2,
  characters: [
    { role: 'The Rifleman', name: 'Thargas Ironhand', epithet: 'Of the Explorers\' League', race: 'Dwarf', gender: 'Male', class: 'Hunter', role_spec: 'Marksmanship (guns) + BM dip', professions: 'Engineering / Mining', temperament: 'Story-prone, gruff-warm, jealous of Lyenna\'s arrow-speed.' },
    { role: 'The Sentinel', name: 'Lyenna Moonwatcher', epithet: 'Archer of Astranaar', race: 'Night Elf', gender: 'Female', class: 'Hunter', role_spec: 'Marksmanship (bow)', professions: 'Skinning / Leatherworking', temperament: 'Watchful, courteous, jealous of Thargas\'s bullet-weight.' }
  ],
  overview: [
    'Thargas and Lyenna met at the Ironforge Hunter Lodge during a cross-cultural hunter-craft exchange. They argued about bullet vs. arrow for three days. They have been arguing it for six years, and shooting in unison for all of them.',
    'The dyad is <strong>two schools of the same trade</strong>. He swears by the Long Musket; she by the elven recurve. Both are right. Neither will concede.'
  ],
  synergy: 'Two <strong>Trueshot Auras</strong> do not stack, but the <strong>Mark of the Hunter</strong>-equivalent <strong>Hunter\'s Mark</strong> does. <strong>Freezing Trap</strong> + <strong>Aimed Shot</strong> is their opener; Gorm and her nightsaber swap flanks. At 40 both mount — he on Ram, she on Striped Nightsaber.',
  narrativeSpine: 'Ironforge Hunter Lodge. The Badlands. Un\'Goro\'s Devilsaurs. Rhok\'delar, completed in the same month by both. They argue the whole way.',
  howToPlay: 'Bullet vs. arrow at every campfire (one-shot rule). Gorm and nightsaber alternate flanks; both get fed at inns before either hunter. They do not share a tent; pets travel in one tent, humans in the other.',
  chapters: [
    { title: 'I — The Hunter Lodge', levels: '1–16', paragraphs: ['Ironforge Lodge. The first bullet-vs-arrow argument. The first Dun Morogh hunt together.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Tame the Beast</em> (both)', '<em>Loch Modan</em> quests', '<em>Dun Morogh</em> winter patrols'] }] },
    { title: 'II — The Badlands and Un\'Goro', levels: '16–38', paragraphs: ['Uldaman; Badlands; Un\'Goro Devilsaur farming. Gorm at one flank, nightsaber the other. Skinning day-and-night.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Devilsaur Set</strong> (both)', '<strong>Beaststalker</strong> pieces', '<strong>Ironforge Express</strong> rifle alt'] }] },
    { title: 'III — The Rhok\'delar Race', levels: '38–55', paragraphs: ['Both start Rhok\'delar at the same time. They finish within a day of each other. The bullet-vs-arrow argument is renewed at the end.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Rhok\'delar</em> (both, parallel)', '<em>Silithus Field Duty</em>', '<em>Cenarion Hold</em>'] }] },
    { title: 'IV — Cenarion Hold', levels: '55–60', paragraphs: ['Silithus front. Two quivers plus Gorm. The dyad is Cenarion Circle\'s favorite hunter-pair by reputation.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Rhok\'delar</strong> + <strong>Lok\'delar</strong>', '<strong>Giantstalker\'s</strong> pre-raid BiS', '<strong>Devilsaur</strong> full'] }] }
  ],
  endnote: 'Bullet vs. arrow is not settled. Neither is willing to settle it. That is the whole of their happiness.'
};
