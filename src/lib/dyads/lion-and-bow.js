export default {
  slug: 'lion-and-bow',
  name: 'The Lion and the Bow',
  epithet: 'Silver Hand and Kaldorei Hunter',
  faction: 'alliance',
  summary: 'A Stormwind paladin and a Kaldorei Sentinel-hunter — a cross-cultural dispatch pair who became the Alliance chaplaincy\'s favourite road-team.',
  tagline: 'Plate from Stormwind. Bow from Teldrassil. One horizon.',
  difficulty: 2,
  characters: [
    { role: 'The Lion', name: 'Sir Cadric Lionmark', epithet: 'Silver Hand', race: 'Human', gender: 'Male', class: 'Paladin', role_spec: 'Retribution → Protection → Holy', professions: 'Mining / Blacksmithing', temperament: 'Dutiful, patient, learning Darnassian vocatives.' },
    { role: 'The Sentinel', name: 'Lyenna Moonwatcher', epithet: 'Archer of Astranaar', race: 'Night Elf', gender: 'Female', class: 'Hunter', role_spec: 'Marksmanship', professions: 'Skinning / Leatherworking', temperament: 'Watchful, wry, fond of stubborn humans.' }
  ],
  overview: [
    'Cadric rode escort on Lyenna\'s first Theramore-to-Stormwind dispatch and stayed at her table for three more. The chaplaincy marked them as a pair and put them on the Long Road together.',
    'The dyad is <strong>the long ride</strong>. Plate and bow at the same horizon, language mismatch filled by gestures and careful pauses.'
  ],
  synergy: '<strong>Blessing of Might + Aspect of the Hawk</strong> is the opener; <strong>Hand of Protection</strong> saves her pet from focus; <strong>Freezing Trap</strong> lets him Consecrate cleanly. At 40 Warhorse + Striped Nightsaber ride side by side.',
  narrativeSpine: 'They ride the Alliance Long Road from Stormwind to Astranaar to Cenarion Hold. They argue about Verigan\'s Fist (is it a relic or a weapon? she: weapon; he: both). They reconcile over a shared fire and a Feralas morning.',
  howToPlay: 'He salutes; she bows. Before every mount, she strokes her saber\'s jaw; he touches his Warhorse\'s mane. Ride abreast, never in single file.',
  chapters: [
    { title: 'I — The Dispatch Escort', levels: '1–14', paragraphs: ['Stormwind for him; Shadowglen for her. At 14 he escorts her dispatch to Theramore.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Verigan\'s Fist</em> setup', '<em>Tame the Beast</em>', '<em>Deadmines</em>'] }] },
    { title: 'II — The SM Cathedral', levels: '14–32', paragraphs: ['SM Cathedral with three others. Verigan\'s Fist for him; Beaststalker pieces for her. They ride out together.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Verigan\'s Fist</strong>', '<strong>Beaststalker</strong> pieces', '<strong>Stoneraven</strong>'] }] },
    { title: 'III — Feralas and Un\'Goro', levels: '32–48', paragraphs: ['Feathermoon. Devilsaur hunts. Sprite Darter. At 40 both are mounted — he on Warhorse, she on Striped Nightsaber.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Summon Warhorse</em>', '<em>Striped Nightsaber</em>', '<em>Sprite Darter</em>'] }] },
    { title: 'IV — Silithus', levels: '48–60', paragraphs: ['Cenarion Hold. Cadric volunteers for the Cenarion front; Lyenna completes Rhok\'delar. At 60 the Charger and the silver longbow ride the Long Road one last time.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Charger</strong>', '<strong>Rhok\'delar</strong>', '<strong>Lawbringer</strong>'] }] }
  ],
  endnote: 'Plate and bow, still the same horizon. She rides half a length ahead; he never pulls even.'
};
