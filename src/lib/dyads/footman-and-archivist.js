export default {
  slug: 'footman-and-archivist',
  name: 'The Footman and the Archivist',
  epithet: 'Soldier and Mage',
  faction: 'alliance',
  summary: 'A Stormwind footman and a Wizard\'s Sanctum mage-cataloguer who met when he escorted a monograph delivery from the Cathedral to the Sanctum and stayed to carry one more.',
  tagline: 'He carried her books. She carried his letters. Neither has stopped.',
  difficulty: 3,
  characters: [
    { role: 'The Footman', name: 'Edmund Harrow', epithet: 'Son of Northshire', race: 'Human', gender: 'Male', class: 'Warrior', role_spec: 'Arms → Protection', professions: 'Mining / Blacksmithing', temperament: 'Stoic, soldierly, fond of parentheses.' },
    { role: 'The Archivist', name: 'Isolde Brennion', epithet: 'Scholar of the Wizard\'s Sanctum', race: 'Human', gender: 'Female', class: 'Mage', role_spec: 'Frost', professions: 'Tailoring / Enchanting', temperament: 'Footnote-prone, warm, loves tea.' }
  ],
  overview: [
    'Edmund Harrow delivered a sealed folio from the Cathedral of Light to the Wizard\'s Sanctum at eighteen and was asked by Isolde Brennion to wait while she read it. He waited. Four years later he is still, in a sense, waiting.',
    'The dyad is <strong>soldier-and-scholar</strong>, a working partnership that is also a slow quiet love-story. They are not married. They may never be. They keep writing to each other anyway.'
  ],
  synergy: '<strong>Arcane Intellect + Battle Shout</strong> stack; <strong>Polymorph</strong> + <strong>Sap</strong>-equivalent <strong>Intimidating Shout</strong> (Berserker Rage / Fear) for wandering packs. <strong>Frost Nova + Charge</strong> pins add chains. At 40 <strong>Teleport</strong> on cooldown saves them a four-day Menethil ferry.',
  narrativeSpine: 'They walk the Alliance human leveling line side by side as unlikely partners. He reads her footnotes aloud over campfires; she shields him from Pyrewood worgens in Silverpine. Love is implied, never stated; the dyad belongs to the unstated.',
  howToPlay: 'He reads her footnotes aloud. She polymorphs his elite quest-targets for him before he notices. No romance on-screen — only tea at inns.',
  chapters: [
    { title: 'I — The Folio', levels: '1–14', paragraphs: ['Northshire. Stormwind. The folio delivery; the wait.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>A Threat Within</em>', '<em>Mage Trainer</em> — Jennea Cannon', '<em>Deadmines</em>'] }] },
    { title: 'II — Duskwood\'s Library', levels: '14–28', paragraphs: ['Stalvan chain; Raven Hill books. He guards; she reads.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Cruel Barb</strong>', '<strong>Staff of Westfall</strong>', '<strong>Phantom Blade</strong>'] }] },
    { title: 'III — Uldaman and Dire Maul', levels: '28–48', paragraphs: ['Titan tablets. Shen\'dralar. He carries every tome; she owes him more than tea.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Uldaman</em>', '<em>Shen\'dralar rep</em>', '<em>Teleport rune quests</em>'] }] },
    { title: 'IV — The Quiet Love', levels: '48–60', paragraphs: ['Scholomance, Strat, UBRS. At 60 the monograph is published with an acknowledgment: <em>"For E.H., who carried my books."</em>'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Battlegear of Valor</strong>', '<strong>Robe of the Archmage</strong>', '<strong>Arcanite Reaper</strong>'] }] }
  ],
  endnote: 'The monograph\'s dedication still reads: for E.H., who carried my books. He still does.'
};
