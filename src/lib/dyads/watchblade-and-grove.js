export default {
  slug: 'watchblade-and-grove',
  name: 'The Watchblade and the Grove-Ward',
  epithet: 'Steel and Moss',
  faction: 'alliance',
  summary: 'A Kaldorei Watchblade warrior and a Cenarion druid, old friends from the Darnassus libraries, who take the long march as a pledge to an ancient oath.',
  tagline: 'Steel before the vines. Vines through the steel.',
  difficulty: 3,
  characters: [
    { role: 'The Watchblade', name: 'Erelas Nightshade', epithet: 'Of the Watchblade Order', race: 'Night Elf', gender: 'Male', class: 'Warrior', role_spec: 'Arms → Protection', professions: 'Mining / Blacksmithing', temperament: 'Wordless in battle, a reader of Sentinel poetry.' },
    { role: 'The Grove-Ward', name: 'Sylra Dawnflower', epithet: 'Druid of Dolanaar', race: 'Night Elf', gender: 'Female', class: 'Druid', role_spec: 'Restoration → Feral open-world', professions: 'Herbalism / Alchemy', temperament: 'Gentle, slow, careful with plants even in war.' }
  ],
  overview: [
    'Erelas reads the book she chooses for him each season; Sylra plants the seed he brings back from each campaign. They took the oath together in Darnassus on a night of the Moon-Feast that neither has forgotten.',
    'The dyad is <strong>a quiet covenant</strong>. Not lovers — friends of a century. They share a tent, a tea-tin, and a book passed back and forth along the road.'
  ],
  synergy: '<strong>Mark of the Wild</strong> + <strong>Thorns</strong> on Erelas\'s plate; <strong>Rebirth</strong> as battle-rez; <strong>Innervate</strong> on the warrior\'s healer-friend during boss fights. Sylra Resto-heals while Erelas Prot-tanks 5-mans. At 60 the pair are a staple of their guild\'s Scholomance and Stratholme rosters.',
  narrativeSpine: 'They disagree about the Warsong camp (the classic Kaldorei argument — he would burn, she would wait). They reconcile on a rain-slick Feralas road. They stand together at Silithus.',
  howToPlay: 'Before every dungeon: they read one line of Kaldorei poetry aloud, taking turns. Erelas salutes; Sylra bows. She braids a leaf into his helm-strap. He carries her Alchemy flasks in his pack.',
  chapters: [
    { title: 'I — The Library Oath', levels: '1–14', paragraphs: ['<strong>Shadowglen</strong>, <strong>Dolanaar</strong>. At 12 Erelas takes the Watchblade at Darnassus; at 14 Sylra takes the Bear-Rite at Moonglade. They exchange their first book.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>The Relics of Wakening</em>', '<em>Heeding the Call</em> (Bear)'] }] },
    { title: 'II — Darkshore and the Beach', levels: '14–28', paragraphs: ['Ameth\'Aran ghosts; Mathystra relics. <strong>Blackfathom Deeps</strong>: she heals, he tanks, they emerge with <strong>Strike of the Hydra</strong> and a new chapter in the shared book.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong>', '<strong>Wildheart</strong> pieces'] }] },
    { title: 'III — Felwood and the Timbermaw', levels: '28–45', paragraphs: ['Satyr camps, corrupted songflowers; Timbermaw rep. She cleanses, he guards the edge. <strong>Maraudon</strong> at 45: Princess Theradras falls; the scepter is hers, the <strong>Celestial Stave</strong> is also hers, he carries the weight.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Cenarion Circle</em>', '<em>Timbermaw Ally</em>', '<em>Maraudon</em>'] }] },
    { title: 'IV — Silithus', levels: '45–60', paragraphs: ['The Scarab Wall. They stand in the Cenarion front. He tanks Stratholme Live for rep; she Rez-chain-heals. At 60 they re-pledge the oath in Darnassus under a Moon-Feast lantern.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Cenarion Hold</strong> set', '<strong>Battlegear of Valor</strong> (him)', '<strong>Wildheart</strong> full set (her)'] }] }
  ],
  endnote: 'The book is back on the Darnassus shelf, signed by both. A century more, they say.'
};
