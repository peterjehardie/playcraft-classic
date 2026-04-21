export default {
  slug: 'cat-and-bear',
  name: 'The Cat and the Bear',
  epithet: 'Hunter and Grove-Ward',
  faction: 'alliance',
  summary: 'A Kaldorei hunter and a Kaldorei druid — his nightsaber and her Bear-form tank side by side like kin that know each other\'s gait.',
  tagline: 'Two shapes. Two fangs. One hunt.',
  difficulty: 3,
  characters: [
    { role: 'The Hunter', name: 'Thalios Moonrun', epithet: 'Saber-Rider of Teldrassil', race: 'Night Elf', gender: 'Male', class: 'Hunter', role_spec: 'Marksmanship with Beast Mastery support', professions: 'Skinning / Leatherworking', temperament: 'Quiet, paired to his cat.' },
    { role: 'The Grove-Ward', name: 'Aeryndra Wildleaf', epithet: 'Druid of Dolanaar', race: 'Night Elf', gender: 'Female', class: 'Druid', role_spec: 'Feral (Bear) → Restoration at 60', professions: 'Herbalism / Alchemy', temperament: 'Warm, ferocious in Bear-form, gentle otherwise.' }
  ],
  overview: [
    'Thalios met Aeryndra at a Dolanaar campfire when her Bear-form startled his cat and neither bear nor cat would let the other eat first. They have been pairing hunts since.',
    'The dyad is <strong>two shapes, one hunt</strong>. His cat pulls, her Bear tanks, he opens with Aimed Shot. The Cenarion Circle notes them on its rolls.'
  ],
  synergy: '<strong>Bear-tank + pet-cat-DPS</strong> from level 10. <strong>Mark of the Wild</strong> + <strong>Trueshot Aura</strong> double-buff. <strong>Rebirth</strong> battle-rez; <strong>Innervate</strong> on the hunter. <strong>Entangling Roots + Freezing Trap</strong> double-CC. At 40 she Travel-Forms while he rides Striped Nightsaber; the speed mismatch is a running joke.',
  narrativeSpine: 'The cat and the bear become comrades across the march. In Felwood her bear nearly dies to a satyr ambush; his cat distracts the final satyr and buys her the Rejuv window. They are bonded beyond the oath from that night.',
  howToPlay: 'Feed both pets at every inn. <code>/em</code> <em>rests a hand on the bear\'s shoulder</em> when she reverts humanoid. The cat is not allowed in the tent; the bear is always allowed. Use <code>/say</code> only for pets.',
  chapters: [
    { title: 'I — The Campfire', levels: '1–14', paragraphs: ['Shadowglen. Dolanaar. The campfire scene: cat meets bear; neither eats first. Aeryndra laughs — it is the first sound Thalios remembers from her.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Heeding the Call</em> (Bear)', '<em>Tame the Beast</em> (Cat)'] }] },
    { title: 'II — The Darkshore Beach', levels: '14–28', paragraphs: ['Threshers, ghosts, the Mathystra run. <strong>Blackfathom Deeps</strong>: she tanks, his cat second-DPS, Aku\'Mai falls; Strike of the Hydra in his pack.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong>', '<strong>Beaststalker</strong> pieces', '<strong>Wildheart</strong> pieces'] }] },
    { title: 'III — Felwood and the Ambush', levels: '28–48', paragraphs: ['The satyr ambush at Jaedenar\'s edge. Her bear wounded; his cat buys time. Rejuv, Faerie Fire, the second wind. They are bonded in that night\'s silence.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Cenarion Circle</em>', '<em>Timbermaw Ally</em>', '<em>Maraudon</em>'] }] },
    { title: 'IV — Cenarion Hold', levels: '48–60', paragraphs: ['Silithus. She heals 40-mans; he snipes Twin Emperor adds. At 60 the cat and the bear doze, both, at the Dolanaar lake.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Rhok\'delar</strong> (him)', '<strong>Wildheart</strong> full set (her)', '<strong>Cenarion Hold</strong> emissary set'] }] }
  ],
  endnote: 'At the lake at Dolanaar, at the end, both shapes asleep. The cat twitches; the bear breathes deep.'
};
