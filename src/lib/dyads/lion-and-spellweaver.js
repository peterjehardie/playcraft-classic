export default {
  slug: 'lion-and-spellweaver',
  name: 'The Lion and the Spellweaver',
  epithet: 'Paladin and Mage',
  faction: 'alliance',
  summary: 'A Silver Hand paladin and a Stormwind mage — childhood friends from the Mage Quarter, whose partnership is half-practised-combat-drill, half-shared-library.',
  tagline: 'Plate and robes at the same door of the same Cathedral.',
  difficulty: 2,
  characters: [
    { role: 'The Lion', name: 'Sir Cadric Lionmark', epithet: 'Knight of the Silver Hand', race: 'Human', gender: 'Male', class: 'Paladin', role_spec: 'Retribution → Protection → Holy', professions: 'Mining / Blacksmithing', temperament: 'Dutiful, patient, quiet in the library.' },
    { role: 'The Spellweaver', name: 'Isolde Brennion', epithet: 'Scholar of the Wizard\'s Sanctum', race: 'Human', gender: 'Female', class: 'Mage', role_spec: 'Frost', professions: 'Tailoring / Enchanting', temperament: 'Footnote-prone, loves tea, tolerates Cadric\'s one-line prayers.' }
  ],
  overview: [
    'Cadric and Isolde were upstairs neighbors in Stormwind\'s Mage Quarter as children. He kept a wooden sword; she kept a wooden wand. Neither outgrew their training pose. They have been paired on commissions since his knighthood.',
    'The dyad is <strong>plate-and-robes together at the same door</strong>. She polymorphs his targets when he is late; he Blesses her wand-arm when he is early.'
  ],
  synergy: '<strong>Blessing of Kings</strong> + <strong>Arcane Intellect</strong>; <strong>Polymorph</strong> for CC; <strong>Hand of Protection</strong> saves her from Scarlet focus. At 40 Teleport covers their ferry-days. At 50 Cadric respecs Protection; Isolde\'s <strong>Ice Block</strong> and <strong>Frost Nova</strong> cover his aggro gaps.',
  narrativeSpine: 'They work the Alliance line as childhood-friends-now-commissioned. Verigan\'s Fist chain together at 20. Scholomance scholar-work for Isolde\'s thesis. Balnazzar at Strat Live. At 60 Cadric earns the Charger; Isolde crafts him the Arcanum of Protection libram.',
  howToPlay: 'Address each other by first name — always. She tuts at his grammar; he tuts at her tea habit (<em>five cups a day, Isolde</em>). Quiet affection; never publicly demonstrated.',
  chapters: [
    { title: 'I — The Mage Quarter', levels: '1–14', paragraphs: ['Stormwind. The Cathedral steps. They ride to Northshire together for their respective trainings.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>A Threat Within</em>', '<em>Jennea Cannon Mage trainer</em>', '<em>Deadmines</em>'] }] },
    { title: 'II — Verigan\'s Fist', levels: '14–28', paragraphs: ['Tome of Valor; SM Cathedral group; Verigan\'s Fist for Cadric. Isolde polymorphs Mograine\'s attendants; he takes the boss head-on.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Verigan\'s Fist</strong>', '<strong>Staff of Westfall</strong>', '<strong>Scarlet Chestpiece</strong>'] }] },
    { title: 'III — Scholarship and Travel', levels: '28–48', paragraphs: ['Uldaman. Dire Maul. Shen\'dralar rep. Isolde\'s thesis chapter on titan etymology written at Cadric\'s campfire.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Uldaman</em>', '<em>Shen\'dralar rep</em>', '<em>Stranglethorn</em>'] }] },
    { title: 'IV — The Charger and the Libram', levels: '48–60', paragraphs: ['Cadric\'s Charger. Isolde\'s Robe of the Archmage. They ride to the Wizard\'s Sanctum together — he on the Charger, she on a Blue Mechanostrider — and she presents him an Arcanum of Protection libram she crafted.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Charger</strong>', '<strong>Robe of the Archmage</strong>', '<strong>Lawbringer</strong>'] }] }
  ],
  endnote: 'The Arcanum of Protection is on Cadric\'s libram-belt still. Isolde signs it in a footnote only he has read.'
};
