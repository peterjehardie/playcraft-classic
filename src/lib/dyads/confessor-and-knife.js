export default {
  slug: 'confessor-and-knife',
  name: 'The Confessor and the Knife',
  epithet: 'Priest and Rogue',
  faction: 'alliance',
  summary: 'A Stormwind priest who hears the confessions of the city\'s quieter agents, and a SI:7 rogue who is one of them — an uncomfortable pairing that becomes a trusted one.',
  tagline: 'He hears. She acts. Stormwind does not ask about the rest.',
  difficulty: 4,
  characters: [
    { role: 'The Confessor', name: 'Father Aldan Brixley', epithet: 'Candle of the Cathedral', race: 'Human', gender: 'Male', class: 'Priest', role_spec: 'Holy → Shadow for solo', professions: 'Herbalism / Alchemy', temperament: 'Kind, literate, allergic to cant.' },
    { role: 'The Knife', name: 'Ysabel Thorne', epithet: 'Of the SI:7', race: 'Human', gender: 'Female', class: 'Rogue', role_spec: 'Combat Swords + Improved Sap', professions: 'Engineering / Mining', temperament: 'Clipped, dry, a reader of horticultural journals.' }
  ],
  overview: [
    'Ysabel confesses once a month in the Cathedral\'s south confessional — Aldan\'s booth. She does not always tell the truth, and he does not always ask for it. Mathias Shaw approved the arrangement on the condition that the priest never know anyone\'s real name.',
    'The dyad is <strong>an uncomfortable trust</strong>. He heals her when she comes home bleeding; she extracts him from the one Stranglethorn expedition that goes wrong. They do not speak of either thing outside the confessional.'
  ],
  synergy: '<strong>Sap + Power Word: Shield</strong> opener trivialises Deadmines and Stockade pulls. <strong>Vanish</strong> + <strong>Fade</strong> is an escape combo. <strong>Fear</strong> on caster adds; <strong>Blind</strong> on runners. At 40 her <strong>Blade Flurry</strong> and his <strong>Holy Nova</strong> clear AoE packs together.',
  narrativeSpine: 'They meet in the confessional. They work together for the first time on a Defias double-agent job at 15. They save each other in Scholomance. At 60 he hears her last confession before a Blackrock Spire job and does not tell Shaw what was said.',
  howToPlay: 'In public: <em>Father</em> and <em>Madam</em>. In private: quick clipped Common. She knocks three times at the confessional door. He answers <em>Come in, child</em> in Common Latin-flavor Stormwind clergy tone.',
  chapters: [
    { title: 'I — The Confessional', levels: '1–14', paragraphs: ['Northshire and Elwynn for him; the Stormwind canals and the Rogue trainer for her. They meet for the first time in Stormwind at 12.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Defias Brotherhood</em>', '<em>Rogue trainer Poisons at 20</em>', '<em>Deadmines</em>'] }] },
    { title: 'II — The Double-Agent', levels: '14–28', paragraphs: ['A Defias double-agent in Westfall. She extracts, he heals. Stockade at 24.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Cruel Barb</strong>', '<strong>Gypsy Staff</strong>', '<strong>Thrash Blade</strong> (SM Armory later)'] }] },
    { title: 'III — Stranglethorn', levels: '28–48', paragraphs: ['Booty Bay errands. Bloodsail receipts. A Stranglethorn expedition goes wrong; she extracts him from it without Mathias\'s sanction.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Baron Revilgaz</em>', '<em>Bloodsail</em> chain', '<em>Scarlet Monastery</em>'] }] },
    { title: 'IV — Scholomance and the Last Confession', levels: '48–60', paragraphs: ['Scholomance full. Balnazzar\'s puppet at Strat Live. At 60 she confesses the one truth she has never told Shaw; Aldan does not repeat it.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Benediction/Anathema</strong>', '<strong>Shadowcraft</strong> full set', '<strong>Seal of the Dawn</strong>'] }] }
  ],
  endnote: 'The south confessional is closed on Sundays. On Mondays it opens. She knocks three times.'
};
