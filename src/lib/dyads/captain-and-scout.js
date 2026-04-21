export default {
  slug: 'captain-and-scout',
  name: 'The Captain and the Scout',
  epithet: 'Warrior and Rogue',
  faction: 'alliance',
  summary: 'A Stormwind footman-captain and a People\'s Militia scout, whose partnership began at Sentinel Hill and was codified by a field commission in Westfall.',
  tagline: 'Steel front. Shadow flank. Militia field-book dog-eared at page 42.',
  difficulty: 3,
  characters: [
    { role: 'The Captain', name: 'Captain Roderic Aldwyn', epithet: 'Of the Elwynn Muster', race: 'Human', gender: 'Male', class: 'Warrior', role_spec: 'Arms → Protection', professions: 'Mining / Blacksmithing', temperament: 'Practical, loud in camp, silent in charge.' },
    { role: 'The Scout', name: 'Brielle Dain', epithet: 'People\'s Militia Scout', race: 'Human', gender: 'Female', class: 'Rogue', role_spec: 'Combat Swords + Improved Sap', professions: 'Engineering / Mining', temperament: 'Clipped, wry, chews spent cordite-straw.' }
  ],
  overview: [
    'Brielle was a Moonbrook farmer\'s daughter who taught herself to track in the Westfall dust. Roderic was the Stormwind officer dispatched to rebuild Sentinel Hill\'s militia. She refused the commission; he gave it anyway. They have worked the People\'s Militia as a pair since.',
    'The dyad is <strong>militia-field-book</strong>. He signs the dispatches; she signs the field-book. The field-book is the one both of them read at night.'
  ],
  synergy: '<strong>Sap + Charge</strong> splits a pull of two; <strong>Blade Flurry</strong> + <strong>Cleave</strong> clears three-target packs; <strong>Feint</strong> and <strong>Demoralizing Shout</strong> drop aggro balance. <strong>Engineering Sapper Charges</strong> pre-pull open BRD trash. At 40 <strong>Charger</strong>-alt warhorse + <strong>Timber Wolf</strong>-equivalent for her (Stormwind stables).',
  narrativeSpine: 'They rebuild the Sentinel Hill line. They work the Duskwood Night Watch (reluctantly). They stand at BRD\'s Emperor chamber. At 60 Roderic offers her the sergeant\'s commission; she accepts and adds it to the field-book.',
  howToPlay: 'He says the thing loudly; she says the thing quietly thirty seconds later. Before every dungeon: he reads the mission aloud from the field-book; she corrects one footnote. She never salutes; he never asks her to.',
  chapters: [
    { title: 'I — Sentinel Hill', levels: '1–14', paragraphs: ['Elwynn, Westfall. The Stone Cairn farms. Gryan Stoutmantle signs them both onto the People\'s Militia.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>The Defias Brotherhood</em>', '<em>The People\'s Militia</em>', '<em>Deadmines</em>'] }] },
    { title: 'II — Duskwood and the Night Watch', levels: '14–28', paragraphs: ['Stalvan chain. Night Watch patrols — they disagree about patrol protocol; Brielle wins.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Cruel Barb</strong>', '<strong>Stoneraven</strong>', '<strong>Phantom Blade</strong>'] }] },
    { title: 'III — The Wild Lands', levels: '28–48', paragraphs: ['Stranglethorn, Arathi, Hinterlands. Thorium Brotherhood rep. <strong>Blackrock Depths</strong>: Sap the Emperor\'s priest; Charge the Emperor.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Thorium Brotherhood</em>', '<em>BRD: Emperor</em>', '<em>The Hinterlands</em>'] }] },
    { title: 'IV — The Sergeant\'s Commission', levels: '48–60', paragraphs: ['UBRS, Strat, Scholo. At 60 the sergeant\'s commission is signed by Mathias Shaw. Brielle pastes it into the field-book at page 42.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Battlegear of Valor</strong>', '<strong>Shadowcraft</strong>', '<strong>Dal\'Rend\'s Sacred Charge</strong>'] }] }
  ],
  endnote: 'The field-book sits on a shelf in Sentinel Hill. Page 42 still opens by itself.'
};
