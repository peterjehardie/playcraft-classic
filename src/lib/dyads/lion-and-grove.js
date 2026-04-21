export default {
  slug: 'lion-and-grove',
  name: 'The Lion and the Grove',
  epithet: 'Silver Hand and Kaldorei Druid',
  faction: 'alliance',
  summary: 'A Stormwind paladin and a Kaldorei druid — an Alliance-bridge pair who meet at the Cenarion Circle and walk the Long Road together as plate and living vine.',
  tagline: 'The Light over Stormwind, the Moon over Teldrassil, the same road between.',
  difficulty: 3,
  characters: [
    { role: 'The Lion', name: 'Sir Cadric Lionmark', epithet: 'Silver Hand', race: 'Human', gender: 'Male', class: 'Paladin', role_spec: 'Retribution → Holy', professions: 'Mining / Blacksmithing', temperament: 'Dutiful, patient, fascinated by Kaldorei theology.' },
    { role: 'The Grove-Ward', name: 'Sylrissa Wildleaf', epithet: 'Druid of Dolanaar', race: 'Night Elf', gender: 'Female', class: 'Druid', role_spec: 'Feral (Bear) → Restoration at 60', professions: 'Herbalism / Alchemy', temperament: 'Slow-voiced, warm once you are counted.' }
  ],
  overview: [
    'Cadric was sent to the Cenarion Circle as Stormwind\'s Silver Hand liaison at 28. Sylrissa was the druid assigned to translate his gospel questions into something the Circle could tolerate. They became friends; then comrades; then a paired mission.',
    'The dyad is <strong>two faiths, one road</strong>. He does not understand the Moon; she does not understand the Light; they meet in the middle at a fire where each holds what the other offers without needing it.'
  ],
  synergy: '<strong>Blessing of Kings + Mark of the Wild</strong> stack; <strong>Rebirth</strong> is her battle-rez; <strong>Lay on Hands</strong> his. She Bear-tanks the open-world; he holds 5-man aggro in Consecrate. At 60 he goes Holy for MC; she goes Resto.',
  narrativeSpine: 'They walk the Long Road — Darkshore, Ashenvale, Felwood\'s cleansing, Silithus. Cadric learns enough Darnassian to say grace at a Kaldorei table; Sylrissa learns enough Common to name the saints in Stormwind Cathedral.',
  howToPlay: 'He calls her <em>Grove-ward</em>; she calls him <em>Lion</em>. Grace at every meal — one line each, in their own language. He blesses her weapon; she ties a leaf at his sword-hilt.',
  chapters: [
    { title: 'I — The Cenarion Liaison', levels: '1–14', paragraphs: ['Stormwind for him; Dolanaar for her. At 14 Cadric ferries to Rut\'theran with a Cenarion dispatch; Sylrissa is waiting at the ramp.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Verigan\'s Fist</em>', '<em>Heeding the Call</em> (Bear)', '<em>Darkshore</em> run'] }] },
    { title: 'II — Ashenvale Cross-Talk', levels: '14–32', paragraphs: ['Astranaar. Felfire Hill. The Shrine of Aessina. They argue about the Warsong logging once; they never do again.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Verigan\'s Fist</strong>', '<strong>Strike of the Hydra</strong>', '<strong>Wildheart</strong> pieces'] }] },
    { title: 'III — Felwood and the Cleansing', levels: '32–48', paragraphs: ['Satyr camps. Timbermaw rep. Cenarion Circle. Cadric learns the Cenarion prayer; Sylrissa learns the Holy Anthem.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Cenarion Circle</em>', '<em>Timbermaw Ally</em>', '<em>Corrupted Songflower</em>'] }] },
    { title: 'IV — Cenarion Hold', levels: '48–60', paragraphs: ['Silithus. Scarab Wall prep. He joins the Cenarion Front as a Silver Hand volunteer; she holds the line with Resto. At 60 his Charger; her Wildheart full set.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Charger</strong>', '<strong>Wildheart</strong> full', '<strong>Lawbringer</strong>'] }] }
  ],
  endnote: 'At the end of the campaign they hold a joint grace at a Feathermoon inn. Both languages, one blessing.'
};
