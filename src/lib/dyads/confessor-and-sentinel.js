export default {
  slug: 'confessor-and-sentinel',
  name: 'The Confessor and the Sentinel',
  epithet: 'Stormwind Priest and Kaldorei Hunter',
  faction: 'alliance',
  summary: 'A Stormwind priest and a Kaldorei Sentinel-hunter, paired by the Alliance chaplaincy on an old Theramore-to-Stormwind courier route that became a lifelong friendship.',
  tagline: 'She speaks Darnassian to him. He speaks Common to her. The silence in between is theirs.',
  difficulty: 3,
  characters: [
    { role: 'The Confessor', name: 'Father Aldan Brixley', epithet: 'Candle of the Cathedral', race: 'Human', gender: 'Male', class: 'Priest', role_spec: 'Holy → Shadow for solo', professions: 'Herbalism / Alchemy', temperament: 'Kind, literate, learning Darnassian slowly.' },
    { role: 'The Sentinel', name: 'Lyenna Moonwatcher', epithet: 'Archer of Astranaar', race: 'Night Elf', gender: 'Female', class: 'Hunter', role_spec: 'Marksmanship', professions: 'Skinning / Leatherworking', temperament: 'Watchful, courteous, fond of quiet humans.' }
  ],
  overview: [
    'The Alliance chaplaincy paired them for a Theramore-to-Stormwind dispatch route at 18. Aldan learned enough Darnassian to recite the Elune prayer; Lyenna learned enough Common to tease him about his Latin declensions.',
    'The dyad is <strong>cross-cultural courtesy</strong>. They do not understand each other\'s homeworlds and they love that about each other.'
  ],
  synergy: '<strong>Power Word: Shield + Aspect of the Hawk</strong> makes Aimed Shot safe from aggro splash; <strong>Renew</strong> covers her pet. <strong>Freezing Trap + Fear</strong> double-CC. At 40 Aldan hearths; Lyenna ferries — the ferry-mismatch is a running joke.',
  narrativeSpine: 'They dispatch between Theramore and Stormwind. They run SM Cathedral for the Book of the Dead. They stand at Cenarion Hold together — the Stormwind chaplaincy sends Aldan as a visible Alliance priest; Lyenna is his Sentinel escort.',
  howToPlay: 'Greetings: <em>"Ishnu-alah"</em> (her) — <em>"Light be with you"</em> (him). Prayers: she recites Elune; he recites the Litany. Never in the same language at the same time.',
  chapters: [
    { title: 'I — The Theramore Dispatch', levels: '1–14', paragraphs: ['She comes to Stormwind on the dispatch; they meet at the Cathedral. The first dispatch back, they ride together as far as Menethil.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Holy Bologna</em>', '<em>Tame the Beast</em>', '<em>Deadmines</em>'] }] },
    { title: 'II — Duskwood and Ashenvale', levels: '14–32', paragraphs: ['Stalvan chain for him; Astranaar run for her; they cross paths at Menethil Harbor every three weeks. They run BFD and SM Cathedral in the same months.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong>', '<strong>Stoneraven</strong>', '<strong>Beaststalker</strong> pieces'] }] },
    { title: 'III — The Cross-Cultural Work', levels: '32–48', paragraphs: ['Stranglethorn, Feralas, Un\'Goro. They walk the Long Road and the Booty Bay ferry back and forth. Lyenna teaches him to loose a bow; he teaches her to brew tea.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Sprite Darter</em>', '<em>Devilsaur Leather</em>', '<em>Feathermoon</em>'] }] },
    { title: 'IV — Cenarion Hold', levels: '48–60', paragraphs: ['Silithus. The Stormwind chaplaincy sends Aldan as public Alliance priest; Lyenna as visible Sentinel escort. At 60 Benediction for him; Rhok\'delar for her.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Benediction</strong>', '<strong>Rhok\'delar</strong>', '<strong>Striped Nightsaber</strong>'] }] }
  ],
  endnote: '<em>Ishnu-alah.</em> — <em>Light be with you.</em> Never at the same time. That, too, is a covenant.'
};
