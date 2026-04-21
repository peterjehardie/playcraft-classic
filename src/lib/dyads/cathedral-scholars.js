export default {
  slug: 'cathedral-scholars',
  name: 'The Cathedral Scholars',
  epithet: 'Priest and Archmage',
  faction: 'alliance',
  summary: 'A Stormwind priest and a Stormwind mage who met over a disputed footnote in the Wizard\'s Sanctum library and have been arguing footnotes since.',
  tagline: 'They disagree about bibliographies. On the field they are unison.',
  difficulty: 3,
  characters: [
    { role: 'The Priest', name: 'Father Aldan Brixley', epithet: 'Candle of the Cathedral', race: 'Human', gender: 'Male', class: 'Priest', role_spec: 'Holy → Shadow for solo', professions: 'Herbalism / Alchemy', temperament: 'Kind, literate, prone to sermons when drunk.' },
    { role: 'The Archmage', name: 'Isolde Brennion', epithet: 'Scholar of the Wizard\'s Sanctum', race: 'Human', gender: 'Female', class: 'Mage', role_spec: 'Frost (Shatter-combo, Ice Block)', professions: 'Tailoring / Enchanting', temperament: 'Dry-witted, footnote-prone, fond of tea.' }
  ],
  overview: [
    'Isolde caught Aldan miscrediting a Stalvan Mistmantle translation in the Cathedral of Light\'s public library. He apologised in writing. She kept the letter. They have been friends, and professional sparring partners, since.',
    'The dyad is <strong>a scholarly friendship with claws</strong>. They argue footnotes at inns; they fight in unison at pulls.'
  ],
  synergy: '<strong>Power Word: Fortitude</strong> + <strong>Arcane Intellect</strong> stack; <strong>Polymorph</strong> for CC; <strong>Shackle Undead</strong> (priest) for Plaguelands. <strong>Prayer of Healing</strong> covers her while she Frost-Novas. At 40 they hand out Teleport + Mend Dispel to their guild. At 50 they run <strong>Dire Maul</strong>\'s Shen\'dralar rep together.',
  narrativeSpine: 'They catalogue the Duskwood tomes, the Scarlet Monastery Library, the Dire Maul Athenaeum, and finally the Scholomance papers that name Gandling. They end with a co-authored monograph Isolde ghosts and Aldan signs.',
  howToPlay: 'Address each other as <em>Father</em> and <em>Madam</em>. Tea at every inn. She polymorphs his targets for him as a joke; he Shields her as a reply.',
  chapters: [
    { title: 'I — The Footnote', levels: '1–14', paragraphs: ['Stormwind Cathedral library. The footnote dispute. The letter of apology she keeps.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Mage and Priest trainer</em>', '<em>Deadmines</em>', '<em>Stockade</em>'] }] },
    { title: 'II — Duskwood Tomes', levels: '14–28', paragraphs: ['Stalvan chain. Raven Hill library raid. Scarlet Monastery Library at 28.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Staff of Westfall</strong>', '<strong>Phantom Blade</strong> (SM Armory)', '<strong>Robes of Insight</strong> (world drop dream)'] }] },
    { title: 'III — The Shen\'dralar', levels: '28–48', paragraphs: ['Dire Maul West rep grind. The Athenaeum rubbings. Uldaman titan tablets. Their monograph begins in the margins of tea-stained inn receipts.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Shen\'dralar rep</em>', '<em>Uldaman</em>', '<em>Teleport and Portal runes</em>'] }] },
    { title: 'IV — Scholomance and the Monograph', levels: '48–60', paragraphs: ['Scholomance. Gandling\'s papers. The co-authored monograph, published at 60 — <em>"On the Scarlet Crusade\'s Late Cataloguing Habits"</em> — signed by the priest, ghosted by the mage.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Benediction/Anathema</strong>', '<strong>Robe of the Archmage</strong>', '<strong>Magister\'s Crown</strong>'] }] }
  ],
  endnote: 'The monograph sits on two shelves: Cathedral Library and Wizard\'s Sanctum. Both copies are signed.'
};
