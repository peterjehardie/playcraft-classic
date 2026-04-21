export default {
  slug: 'moonlit-pair',
  name: 'The Moonlit Pair',
  epithet: 'Druid and Sentinel-Archer',
  faction: 'alliance',
  summary: 'A Kaldorei druid and a Sentinel hunter, circle-kin raised in neighbouring groves, who walk Kalimdor with a pet cat, a tamed cat, and a tent they share.',
  tagline: 'Two Kaldorei. One nightsaber. One moon-mark. A century of patience.',
  difficulty: 3,
  characters: [
    { role: 'The Druid', name: 'Thenalas Whisperleaf', epithet: 'Circle-Kin of Remulos', race: 'Night Elf', gender: 'Male', class: 'Druid', role_spec: 'Feral (Bear) → Restoration at 60', professions: 'Herbalism / Alchemy', temperament: 'Scholarly, slow-tongued, roars when he must.' },
    { role: 'The Sentinel', name: 'Lyenna Moonwatcher', epithet: 'Archer of Astranaar', race: 'Night Elf', gender: 'Female', class: 'Hunter', role_spec: 'Marksmanship', professions: 'Skinning / Leatherworking', temperament: 'Wordless in combat, warm by the fire.' }
  ],
  overview: [
    'They grew up a grove apart in Teldrassil — Thenalas at Dolanaar\'s Oracle Tree, Lyenna at Ban\'ethil. The Circle paired them for the long walk; the pairing was perfunctory; they have made it into something else.',
    'The dyad is <strong>wordless-warm</strong>. Not lovers. Not siblings. Two people who fall asleep back-to-back in the same tent because the wind is easier that way.'
  ],
  synergy: 'Bear-tank + pet-cat makes open-world elites trivial from 10. <strong>Trueshot Aura</strong> (40+) buffs Thenalas\'s Feral attack; <strong>Mark of the Wild</strong> + <strong>Thorns</strong> buff Lyenna. <strong>Rebirth</strong> (druid Feral 30-pt) is a battle-rez; <strong>Innervate</strong> (druid 40) keeps her mana-full. Double-CC: <strong>Freezing Trap + Entangling Roots</strong>.',
  narrativeSpine: 'They argue once, in Ashenvale, about burning the Warsong camp (he: yes; she: no; her long count wins). They reconcile at Aessina\'s shrine. They stand at Silithus together with the Cenarion Circle at the Scarab Wall.',
  howToPlay: 'They bow to Elune at every dungeon entrance. She ties a leaf of mageroyal into his Bear-form\'s belt-sash; he braids a silver thread into her quiver. Speak rarely; let the silence carry.',
  chapters: [
    {
      title: 'I — Shadowglen\'s Grove',
      levels: '1–14',
      paragraphs: [
        'They meet at <strong>Shadowglen</strong>. She tames a strider; he shifts Bear at 10. By 14 they are walking the Darkshore road together.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared', items: ['<em>The Relics of Wakening</em>', '<em>Heeding the Call</em> (Bear)', '<em>Tame the Beast</em>'] },
        { type: 'roleplay', heading: 'Try this', items: ['Kneel at Aldrassil together. Do not speak.'] }
      ]
    },
    {
      title: 'II — Ashenvale and the Argument',
      levels: '20–32',
      paragraphs: [
        'The <strong>Warsong Lumber Camp</strong> disagreement — three quests of silence, reconciliation at the <strong>Shrine of Aessina</strong>.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared', items: ['<em>Raene Wolfrunner</em>', '<em>Shrine of Aessina</em>', '<em>Blackfathom Deeps</em>'] },
        { type: 'warning', heading: 'Resist', body: 'The temptation to win the argument. Three quests of silence are the right answer.' }
      ]
    },
    {
      title: 'III — The Sprite Darter',
      levels: '32–46',
      paragraphs: [
        '<strong>Feralas</strong>\'s <em>Freedom for All Creatures</em> for the Sprite Darter. At 40 Lyenna\'s <strong>Striped Nightsaber</strong>; Thenalas walks beside her in Travel Form without saying the mismatch.'
      ],
      callouts: [
        { type: 'gear', heading: 'Relics', items: ['<strong>Striped Nightsaber</strong>', '<strong>Sprite Darter Hatchling</strong>', '<strong>Wildheart</strong> + <strong>Beaststalker</strong> pieces'] }
      ]
    },
    {
      title: 'IV — Cenarion Hold',
      levels: '46–60',
      paragraphs: [
        '<strong>Silithus</strong>. He respecs Resto for the 40-man; she finishes <strong>Rhok\'delar</strong>. One ceremonial arrow at the Scarab Wall; one bear-roar at its base. Elune knows.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared', items: ['<em>Cenarion Hold</em>', '<em>Rhok\'delar</em> (her)', '<em>The Horn of Cenarius</em> (him)'] }
      ]
    }
  ],
  endnote: 'The tent, still. The wind, still easier back-to-back.'
};
