export default {
  slug: 'two-captains',
  name: 'The Two Captains',
  epithet: 'Paladin and Warrior',
  faction: 'alliance',
  summary: 'A Silver Hand paladin and a Stormwind footman-captain, commissioned in the same class, who work the Alliance line as a dual-tank pair with a running argument about field-grill technique.',
  tagline: 'Plate against plate in the same trench.',
  difficulty: 2,
  characters: [
    { role: 'The Lion', name: 'Sir Cadric Lionmark', epithet: 'Silver Hand', race: 'Human', gender: 'Male', class: 'Paladin', role_spec: 'Protection → Retribution open-world', professions: 'Mining / Blacksmithing', temperament: 'Devout, patient, grills pork shoulder.' },
    { role: 'The Captain', name: 'Captain Mara Ellwyn', epithet: 'Of the Stormwind Guard', race: 'Human', gender: 'Female', class: 'Warrior', role_spec: 'Protection → Arms', professions: 'Mining / Blacksmithing', temperament: 'Loud in camp, wordless in battle, a strict grill-master.' }
  ],
  overview: [
    'Cadric and Mara graduated the same Stormwind officer class at twenty. He went into the Silver Hand; she went into the City Guard. They were re-paired at twenty-six on a Hinterlands campaign and have not worked a solo commission since.',
    'The dyad is <strong>two tanks, one trench</strong>. They argue about field-grill technique (his: slow-roast; hers: high-heat) and never about tactics. Both Prot, one Holy-flavored, one Arms-flavored; between them the party is unkillable.'
  ],
  synergy: '<strong>Blessing of Kings</strong> + <strong>Battle Shout</strong>; two tanks means off-tank + tank on boss encounters. <strong>Hand of Protection</strong> saves Mara from a hand-bleed; <strong>Intimidating Shout</strong> scatters adds for Cadric\'s Consecrate. At 50 Cadric respecs Holy for MC nights; they still grill after each raid.',
  narrativeSpine: 'They patrol the Alliance line: Elwynn, Westfall, Redridge, Duskwood, Stranglethorn. They run Scholomance and Strat as dual-tank for the guild. At 60 Cadric goes Holy; Mara goes Fury for raid DPS; the grill habit continues unchanged.',
  howToPlay: 'Every camp, a grill-argument. Mara high-heat; Cadric slow-roast. Between them someone always gets a piece of pork; RP prompt: <em>"I win tonight, Lionmark."</em> — <em>"You win everything, Captain."</em>',
  chapters: [
    { title: 'I — The Officer Class', levels: '1–14', paragraphs: ['Stormwind officer class. Northshire oath. Two commissions signed within a week of each other.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>A Threat Within</em>', '<em>Verigan\'s Fist</em> (him)', '<em>Deadmines</em>'] }] },
    { title: 'II — The Hinterlands Campaign', levels: '14–35', paragraphs: ['Redridge. Duskwood. Stranglethorn. The Hinterlands — their first shared commission. Jintha\'Alor; Aerie Peak; the grill argument begins.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Verigan\'s Fist</strong>', '<strong>Stoneraven</strong>', '<strong>Hammer of the Northern Wind</strong>'] }] },
    { title: 'III — Dual Tanks', levels: '35–52', paragraphs: ['Blackrock Depths, Scholomance, Strat Live. Two tanks, no wipes. The guild adopts them permanently.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Thorium Brotherhood</em>', '<em>Scholomance</em>', '<em>Stratholme Live</em>'] }] },
    { title: 'IV — Molten Core', levels: '52–60', paragraphs: ['Cadric Holy-respecs for MC; Mara Fury-respecs for DPS. The grill continues. At 60 they still argue about the heat.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Lawbringer</strong>', '<strong>Battlegear of Valor</strong>', '<strong>Charger</strong> (him)'] }] }
  ],
  endnote: 'The grill lives in Mara\'s Stormwind barracks quarters. Cadric brings the pork. He still thinks slow-roast. She wins every time.'
};
