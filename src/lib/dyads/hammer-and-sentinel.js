export default {
  slug: 'hammer-and-sentinel',
  name: 'The Hammer-Thane and the Sentinel',
  epithet: 'Dwarf Warrior and Kaldorei Hunter',
  faction: 'alliance',
  summary: 'An Ironforge Military Ward warrior and a Kaldorei Sentinel-archer — a cross-continent dispatch pair who discovered they each liked the other\'s marching song.',
  tagline: 'Steel and arrow. Dun Morogh stone and Teldrassil leaf.',
  difficulty: 2,
  characters: [
    { role: 'The Hammer-Thane', name: 'Durgan Forgebeard', epithet: 'Of the Military Ward', race: 'Dwarf', gender: 'Male', class: 'Warrior', role_spec: 'Arms → Protection', professions: 'Mining / Blacksmithing → Armorsmith', temperament: 'Gruff, thoughtful, learning a Darnassian marching verse.' },
    { role: 'The Sentinel', name: 'Lyenna Moonwatcher', epithet: 'Archer of Astranaar', race: 'Night Elf', gender: 'Female', class: 'Hunter', role_spec: 'Marksmanship', professions: 'Skinning / Leatherworking', temperament: 'Watchful, warm in camp, learning a Dwarven stanza.' }
  ],
  overview: [
    'They met in Menethil Harbor ferry-queue at 19 and compared marching songs. Durgan\'s was a Bronzebeard drinking chant; Lyenna\'s was a Kaldorei night-march. They have sung each other\'s songs at every campfire since.',
    'The dyad is <strong>two songs, one fire</strong>. Play them warm. They like each other\'s cultures and show it by singing off-key in both languages.'
  ],
  synergy: '<strong>Hunter\'s Mark + Sunder Armor</strong>; <strong>Feign Death</strong> aggro-dump; <strong>Intimidating Shout</strong> fear-break; <strong>Freezing Trap</strong> pre-pull CC. At 40 both mount — he on Ram, she on Striped Nightsaber. The marching tempos match surprisingly well.',
  narrativeSpine: 'Dispatch work from Menethil to Auberdine to Theramore. Hinterlands Wildhammer campaign; Aerie Peak roster. BRD and Strat Live. At 60 Silithus, where they sing the two songs in joint at a Cenarion Hold fire.',
  howToPlay: 'A verse of each song at every fire. Durgan learns one more word of Darnassian per week; Lyenna one more of Dwarven. Greet each other\'s elder NPCs with the appropriate gesture (he bows to Tyrande\'s priestesses; she salutes Ironforge Guards).',
  chapters: [
    { title: 'I — Menethil Ferry', levels: '1–14', paragraphs: ['Ironforge to Menethil; Auberdine to Menethil. They meet in the ferry queue. The first song-swap.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>A Threat Within</em>', '<em>Tame the Beast</em>', '<em>Deadmines</em>'] }] },
    { title: 'II — Hinterlands Wildhammer', levels: '14–35', paragraphs: ['Aerie Peak. Jintha\'Alor. The gryphon-hall drinks. Both verses sung at the same table.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Beaststalker</strong> pieces', '<strong>Hammer of the Northern Wind</strong>', '<strong>Stoneraven</strong>'] }] },
    { title: 'III — BRD and the Thorium', levels: '35–52', paragraphs: ['Blackrock Depths Emperor runs. Thorium Brotherhood rep. Lyenna snipes adds from the ramp; Durgan holds the Emperor. Ironfoe drops at their 11th attempt.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>BRD: Emperor</em>', '<em>Thorium Brotherhood</em>', '<em>Strat Live</em>'] }] },
    { title: 'IV — Cenarion Hold', levels: '52–60', paragraphs: ['Silithus. The joint fire-song at Cenarion Hold. At 60 Ironfoe for him; Rhok\'delar for her.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Ironfoe</strong>', '<strong>Rhok\'delar</strong>', '<strong>Battlegear of Valor</strong>'] }] }
  ],
  endnote: 'Two marching songs, now one fire-song. Both sung off-key. Neither corrected.'
};
