export default {
  slug: 'twin-quivers',
  name: 'The Twin Quivers',
  epithet: 'Two Sentinels, Two Bows',
  faction: 'alliance',
  summary: 'Two Kaldorei hunters — a male and female Sentinel-archer pair — who were competitive archers at Dolanaar\'s summer games and chose to keep competing.',
  tagline: 'Two bows. One wager that will outlast the campaign.',
  difficulty: 2,
  characters: [
    { role: 'The Elder Archer', name: 'Shalorion Starfall', epithet: 'Moon-Marked of Teldrassil', race: 'Night Elf', gender: 'Male', class: 'Hunter', role_spec: 'Marksmanship', professions: 'Skinning / Leatherworking', temperament: 'Laconic, paired to his saber Elunaris.' },
    { role: 'The Younger Archer', name: 'Mirelna Dawnleaf', epithet: 'Archer of Dolanaar', race: 'Night Elf', gender: 'Female', class: 'Hunter', role_spec: 'Marksmanship with Beast Mastery dip', professions: 'Skinning / Leatherworking', temperament: 'Fiercely competitive, warm once you are counted.' }
  ],
  overview: [
    'They were Dolanaar summer-game competitors. Shalorion won the arrow-through-the-ring contest at eighty; Mirelna beat his mark a decade later. They keep a running tally that has outlasted two campaigns.',
    'The dyad is <strong>a lifelong wager</strong> — who hits cleaner, who tames the finer cat, who can Aimed-Shot the opener from the greater range. Play them with warmth, with teasing, with a kept notebook of marks.'
  ],
  synergy: '<strong>Trueshot Aura</strong> (40+) stacks for both; two cats of different talent builds cover tanking and DPS. <strong>Misdirect</strong> is TBC — use <strong>Feign Death</strong> to pass aggro between pets. <strong>Aspect of the Pack</strong> for group-run; <strong>Aspect of the Cheetah</strong> for solo.',
  narrativeSpine: 'The wager continues from Shadowglen to Silithus. They lose a tame in Un\'Goro and call a truce for a week. At Rhok\'delar they complete the epic separately and then compare arrows.',
  howToPlay: 'Keep an in-character tally book. Every named kill scored with a mark. One shared rule: no ganking, no padding — only honest shots. Greet Sentinels with a competitive grin.',
  chapters: [
    { title: 'I — The Summer Games', levels: '1–14', paragraphs: ['Shadowglen. Dolanaar. They meet at Sentinel Shyela\'s archery butts. First tally: Shalorion +2.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Tame the Beast</em> (both)', '<em>The Relics of Wakening</em>'] }] },
    { title: 'II — Darkshore Threshers', levels: '14–28', paragraphs: ['Beach threshers, Mathystra. Mirelna closes the tally to +1.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Beaststalker</strong> mail pieces', '<strong>Ravenwood Bow</strong> x2', '<strong>Wolfshead Helm</strong>'] }] },
    { title: 'III — Feralas and Un\'Goro', levels: '28–48', paragraphs: ['Sprite Darters tamed; Striped Nightsabers mounted; <strong>Devilsaur Set</strong> crafted. Mirelna takes the tally lead in Un\'Goro.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Freedom for All Creatures</em>', '<em>Striped Nightsaber</em>', '<em>Devilsaur Leather</em> farming'] }] },
    { title: 'IV — Rhok\'delar', levels: '48–60', paragraphs: ['Both complete the hunter epic. The tally at the end: tied. They call it forever.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Rhok\'delar</strong> + <strong>Lok\'delar</strong> (both)', '<strong>Giantstalker\'s</strong> pieces', '<strong>Devilsaur Set</strong> full'] }] }
  ],
  endnote: 'The tally closes at tied. They say <em>the next campaign settles it</em>. Nobody believes either of them.'
};
