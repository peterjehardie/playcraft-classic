export default {
  slug: 'footman-and-grove-ward',
  name: 'The Footman and the Grove-Ward',
  epithet: 'Stormwind Warrior and Kaldorei Druid',
  faction: 'alliance',
  summary: 'A Stormwind footman and a Kaldorei druid — an Alliance-bridge pair who walk the Long Road together as plate-and-living-vine, learning each other\'s rhythms.',
  tagline: 'He guards the camp. She tends the grove. The fire warms both of them.',
  difficulty: 3,
  characters: [
    { role: 'The Footman', name: 'Edmund Harrow', epithet: 'Son of Northshire', race: 'Human', gender: 'Male', class: 'Warrior', role_spec: 'Arms → Protection', professions: 'Mining / Blacksmithing', temperament: 'Stoic, dutiful, a steady camp-cook.' },
    { role: 'The Grove-Ward', name: 'Sylrissa Wildleaf', epithet: 'Druid of Dolanaar', race: 'Night Elf', gender: 'Female', class: 'Druid', role_spec: 'Feral (Bear) → Restoration at 60', professions: 'Herbalism / Alchemy', temperament: 'Slow-voiced, patient, a gentle cook-fire steward.' }
  ],
  overview: [
    'Edmund is the Stormwind-side of the Alliance-bridge roster; Sylrissa is the Cenarion-side. They walk the Long Road. He feels small around a druid; she feels small around plate. They feed each other soup to compensate.',
    'The dyad is <strong>cook-fire-comradeship</strong>. Not lovers. Something older and warmer than that — two soldiers who have eaten the same soup for six years.'
  ],
  synergy: '<strong>Mark of the Wild + Battle Shout</strong>; <strong>Rebirth</strong> battle-rez. She Bear-tanks the open-world; he Prot-tanks 5-mans. <strong>Thorns</strong> on his plate; <strong>Demoralizing Shout</strong> on caster adds. At 60 she goes Resto; he stays Prot; the guild keeps them.',
  narrativeSpine: 'Alliance Long Road. They bury a stranger in Duskwood. They cleanse a songflower at Felwood. They stand at Silithus. The soup never changes.',
  howToPlay: 'Edmund cooks; Sylrissa gathers. Soup at every camp — never changed. Greet each other with a silent nod at dawn, a single word at dusk. Take turns on first watch.',
  chapters: [
    { title: 'I — The Long Road', levels: '1–14', paragraphs: ['Stormwind / Dolanaar. They meet at Menethil Harbor for the first dispatch.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>A Threat Within</em>', '<em>Heeding the Call</em> (Bear)', '<em>Deadmines</em>'] }] },
    { title: 'II — Darkshore and Ashenvale', levels: '14–32', paragraphs: ['Ameth\'Aran; Astranaar. BFD at 26 with three others. They learn each other\'s quiet.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong>', '<strong>Wildheart</strong> pieces', '<strong>Stoneraven</strong>'] }] },
    { title: 'III — Felwood and the Soup', levels: '32–48', paragraphs: ['Satyr camps. Corrupted songflowers. Timbermaw rep. The soup recipe stabilises; neither will change it again.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Cenarion Circle</em>', '<em>Timbermaw Ally</em>', '<em>Maraudon</em>'] }] },
    { title: 'IV — Silithus', levels: '48–60', paragraphs: ['Cenarion Hold. She Resto-heals the 40-man; he Prot-tanks the 5-man work. At 60 the soup is still the soup.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Battlegear of Valor</strong>', '<strong>Wildheart</strong> full', '<strong>Cenarion Vestments</strong> dream'] }] }
  ],
  endnote: 'The soup is not a metaphor. It is a soup. It is the best soup either has had.'
};
