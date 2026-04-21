export default {
  slug: 'watch-and-moon-cleric',
  name: 'The Watch and the Moon-Cleric',
  epithet: 'Watchblade and Priestess of Elune',
  faction: 'alliance',
  summary: 'A Kaldorei warrior of the Watchblade order and a Priestess of Elune from the Darnassus Temple of the Moon — paired on the Long Road by command of Tyrande\'s chaplaincy.',
  tagline: 'The blade is his. The moon is hers. They share the night.',
  difficulty: 2,
  characters: [
    { role: 'The Watchblade', name: 'Orellen Duskfall', epithet: 'Of the Watchblade Order', race: 'Night Elf', gender: 'Male', class: 'Warrior', role_spec: 'Protection → Arms for open-world', professions: 'Mining / Blacksmithing', temperament: 'Dutiful, courteous, a reader of Sentinel poetry.' },
    { role: 'The Moon-Cleric', name: 'Naeris Silverbough', epithet: 'Priestess of Elune', race: 'Night Elf', gender: 'Female', class: 'Priest', role_spec: 'Holy → Shadow for solo', professions: 'Herbalism / Alchemy', temperament: 'Gentle, ceremonial, quietly fierce.' }
  ],
  overview: [
    'Naeris took her first vow at the Temple of the Moon at seventy; Orellen took the Watchblade at ninety. They were paired by Chaplain Laelan Wolfrunner on a council roll and have kept the assignment a decade past the normal term.',
    'The dyad is <strong>formal warmth</strong>. They address each other as <em>Watchblade</em> and <em>Priestess</em> in public; in private the names are softer.'
  ],
  synergy: '<strong>Power Word: Shield</strong> + <strong>Devotion Aura</strong>-free tank makes early dungeons safe. <strong>Prayer of Mending</strong> was TBC — use <strong>Renew</strong> and <strong>Prayer of Healing</strong>. <strong>Fear Ward</strong> is Dwarf-only; she works around it. <strong>Shadowform</strong> at 30 is her solo-levelling secret.',
  narrativeSpine: 'They walk the Kaldorei Long Road — Darkshore, Ashenvale, Felwood\'s cleansing — with the chaplaincy\'s blessing. They stand at Cenarion Hold. They end at the Temple of the Moon where Naeris signs her second vow.',
  howToPlay: 'Before each pull: he salutes in <code>/salute</code>, she sings a three-word Elune-hymn (RP prompt: <em>"Mother, watch us."</em>). He carries her Alchemy kit on his saddle. She keeps his mother\'s miniature in her libram.',
  chapters: [
    { title: 'I — The Temple Door', levels: '1–14', paragraphs: ['They meet in Darnassus at the Temple of the Moon. Chaplain Laelan signs the roll.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>The Relics of Wakening</em>', '<em>Priest Class trainer</em> (her)', '<em>Warrior trainer</em> (him)'] }] },
    { title: 'II — Darkshore', levels: '14–26', paragraphs: ['Ameth\'Aran ghosts; Mathystra relics; the Blackwood Furbolg\'s edge. <strong>Blackfathom Deeps</strong> with three others.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong>', '<strong>Freezing Band</strong>', '<strong>Moonsteel Broadsword</strong>'] }] },
    { title: 'III — Felwood and the Timbermaw', levels: '26–48', paragraphs: ['Satyr camps; corrupted songflowers; Timbermaw rep; she cleanses, he guards. <strong>Scholomance</strong> at 48: she dispels, he tanks; the bond is pressure-tested.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Timbermaw Ally</em>', '<em>Scholomance</em>', '<em>Corrupted Songflower</em>'] }] },
    { title: 'IV — Silithus and the Second Vow', levels: '48–60', paragraphs: ['Cenarion Hold. The Scarab Wall holds. At 60 she takes the second vow in the Temple of the Moon; he stands at her left as the Watchblade order requires.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Benediction/Anathema</strong> (her priest epic)', '<strong>Battlegear of Valor</strong> (him)', '<strong>Vestments of the Devout</strong>'] }] }
  ],
  endnote: 'The second vow is spoken. The Watchblade holds the door. The moon does not hurry, and they do not hurry it.'
};
