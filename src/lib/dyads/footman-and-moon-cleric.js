export default {
  slug: 'footman-and-moon-cleric',
  name: 'The Footman and the Moon-Cleric',
  epithet: 'Stormwind Warrior and Kaldorei Priest',
  faction: 'alliance',
  summary: 'A Stormwind footman and a Kaldorei Priestess of Elune — paired by the Alliance chaplaincy as a visible sign that Stormwind steel and Kaldorei prayer walk the same road.',
  tagline: 'She prays in Darnassian. He fights in Common. The Light does not mind.',
  difficulty: 2,
  characters: [
    { role: 'The Footman', name: 'Edmund Harrow', epithet: 'Son of Northshire', race: 'Human', gender: 'Male', class: 'Warrior', role_spec: 'Arms → Protection', professions: 'Mining / Blacksmithing', temperament: 'Stoic, dutiful, learning Darnassian vocatives.' },
    { role: 'The Moon-Cleric', name: 'Naeris Silverbough', epithet: 'Priestess of Elune', race: 'Night Elf', gender: 'Female', class: 'Priest', role_spec: 'Holy → Discipline dip', professions: 'Herbalism / Alchemy', temperament: 'Ceremonial, gentle, quietly fierce.' }
  ],
  overview: [
    'Edmund signed the Cathedral\'s Alliance-bridge roster at twenty-two and was paired with Naeris Silverbough at twenty-three. He speaks three words of Darnassian; she speaks Common like a Stormwind native. It has been enough.',
    'The dyad is <strong>cross-cultural prayer</strong>. He goes to the Cathedral of Light; she goes to the Temple of the Moon; they walk the Long Road in between.'
  ],
  synergy: '<strong>Power Word: Shield + Battle Shout</strong> standard pre-pull. <strong>Renew</strong> for between-fights. <strong>Holy Nova</strong> + <strong>Cleave</strong> is an AoE pack combo. <strong>Fear Ward</strong> is Dwarf-only; Naeris dispels on cooldown in Strat UD.',
  narrativeSpine: 'Alliance Long Road from Northshire to Cenarion Hold. They bury a fallen Sentinel at Felwood in a rite half-Light-half-Moon — Edmund chants in Latin, Naeris in Darnassian — and the Sentinel\'s saber kneels at both of them.',
  howToPlay: 'Graces at meals, both languages. Edmund bows to the Temple of the Moon when passing; Naeris kneels at the Cathedral of Light when passing. Neither attends the other\'s service, out of courtesy.',
  chapters: [
    { title: 'I — The Alliance-Bridge Roster', levels: '1–14', paragraphs: ['Stormwind / Darnassus. They sign the roster. First dispatch to Menethil Harbor together.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>A Threat Within</em>', '<em>Holy Bologna</em> (her)', '<em>Deadmines</em>'] }] },
    { title: 'II — Darkshore and the Beach', levels: '14–28', paragraphs: ['Ameth\'Aran ghosts; Blackfathom Deeps. He tanks; she heals. The Kaldorei-Stormwind understanding tightens.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong>', '<strong>Gypsy Staff</strong>', '<strong>Stoneraven</strong>'] }] },
    { title: 'III — Felwood\'s Burial', levels: '28–48', paragraphs: ['A fallen Sentinel at Felwood. The joint rite. Both languages. The saber kneels at both of them.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Timbermaw Ally</em>', '<em>Cenarion Circle</em>', '<em>Scholomance</em>'] }] },
    { title: 'IV — Silithus', levels: '48–60', paragraphs: ['Cenarion Hold. Edmund tanks the Twin Emperor adds; Naeris Holy-heals. At 60 Benediction for her; Battlegear of Valor for him.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Benediction</strong>', '<strong>Battlegear of Valor</strong>', '<strong>Seal of the Dawn</strong>'] }] }
  ],
  endnote: 'The fallen Sentinel\'s name is on two rolls — Cathedral and Temple. Edmund and Naeris added it together.'
};
