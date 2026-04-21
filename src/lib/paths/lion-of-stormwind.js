export default {
  slug: 'lion-of-stormwind',
  name: 'The Lion of Stormwind',
  epithet: 'Knight of the Silver Hand',
  faction: 'alliance',
  summary: 'A Stormwind-born Silver Hand paladin, raised in the shadow of the Cathedral, whose warhammer was forged from the melted-down armor of his father — who fell at Blackrock Spire.',
  tagline: 'A life for the reader who wants the Light to answer and the answer to hurt.',
  dossier: {
    race: 'Human',
    gender: 'Male',
    class: 'Paladin',
    role: 'Retribution (Two-Hand) → Protection at 50 → Holy for MC',
    professions: 'Mining / Blacksmithing → Armorsmith',
    difficulty: 2,
    tone: 'Dutiful, patient, prone to one-line prayers.'
  },
  overview: [
    'Sir Cadric\'s father was a Stormwind Marshal who fell at Upper Blackrock Spire. His mother is still in Stormwind, in the Trade District, running a small textiles shop. He carries the father\'s signet on a leather cord and keeps the mother\'s last letter folded inside his libram.',
    'The path is <strong>the debt of a son</strong>. Verigan\'s Fist at 20; the Warhorse at 40; the Consecrated Charger at 60. And at the end, a return to Blackrock Spire, with a pickup group of ten, to avenge the signet he has carried for six years.'
  ],
  howToPlay: '<strong>Press the signet to the lips before every fight.</strong> <code>/em</code>: <em>touches his father\'s signet to his lips</em>. Greet Marshals in <code>/salute</code>. Do not drink before sunset. Carry a mother\'s letter in the libram. Speak one-line prayers, aloud, at pulls: <em>"Light holds."</em>',
  chapters: [
    {
      title: 'I — The Cathedral Boy',
      levels: '1–12',
      paragraphs: [
        '<strong>Northshire Abbey</strong>. Duthorian Rall takes him at ten; Brother Sammuel trains him in the stance his father used. By 12 he is at the <strong>Cathedral of Light</strong> in Stormwind, one hand on the stone, one hand on the signet. <strong>Seal of Righteousness</strong> and <strong>Blessing of Might</strong>.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>A Threat Within</em>', '<em>Cathedral of Light</em> trainer chain', '<em>Marshal McBride</em> dispatch to Elwynn'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Worn Longsword</strong> → Elwynn quest mace', 'Mining at 5 in Goldshire'] }
      ]
    },
    {
      title: 'II — Verigan\'s Fist',
      levels: '12–25',
      paragraphs: [
        '<strong>Westfall</strong>, <strong>Redridge</strong>, <strong>Duskwood</strong>. At <strong>20</strong> the <strong>Tome of Valor</strong> from Duthorian Rall sends him into <strong>Scarlet Monastery Cathedral</strong> with four strangers. Balnazzar\'s puppet falls. He walks out with <strong>Verigan\'s Fist</strong> — two-handed, blessed, warm in the palm.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Tome of Valor</em>', '<em>Sacred Duty</em>', '<em>Honor and Duty</em>', '<em>The Legend of Stalvan</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Verigan\'s Fist</strong>', '<strong>Stoneraven</strong> alt', '<strong>Scarlet Chestpiece</strong>'] }
      ]
    },
    {
      title: 'III — The Wild Lands and the Warhorse',
      levels: '25–42',
      paragraphs: [
        '<strong>Stranglethorn</strong>\'s Grom\'gol tensions; <strong>Arathi</strong>\'s Refuge Pointe; <strong>Hinterlands</strong>\'s Wildhammer gryphon-hall. At <strong>40</strong> the <strong>Warhorse</strong> — squat, dark, Stormwind-stabled. He names it <em>Marshal</em>. It is not subtle; he does not need it to be.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Summon Warhorse</em>', '<em>Nesingwary\'s Expedition</em>', '<em>The Altar of Zul</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Warhorse</strong>', '<strong>Freezing Band</strong>', '<strong>Hammer of the Northern Wind</strong> (Scholo later)'] }
      ]
    },
    {
      title: 'IV — The Argent Dawn',
      levels: '42–54',
      paragraphs: [
        '<strong>Plaguelands</strong>. <strong>Chillwind Camp</strong>. <strong>Scholomance</strong>. <strong>Stratholme Live</strong> — Balnazzar\'s second puppet. He respecs deep <strong>Protection</strong> at 50 for dungeon tanking and joins the guild\'s raid prep. <strong>Lawbringer</strong> pieces fall at him like a careful rain.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Argent Dawn</em> rep to Revered', '<em>Stratholme Live</em> Balnazzar', '<em>Scholomance</em> full'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Lawbringer</strong> set (Tier 0)', '<strong>Consecrated Sharpening Stone</strong>', '<strong>Seal of the Dawn</strong>'] }
      ]
    },
    {
      title: 'V — Blackrock and the Signet',
      levels: '54–60',
      paragraphs: [
        'The <strong>Charger</strong> epic quest at 60. The <strong>Upper Blackrock Spire</strong> ten-man with his guild. He walks the corridor where his father fell. He drops the signet there — pressed into a masonry crack — and rides out on a consecrated warhorse and back to Stormwind and to his mother\'s shop, where he does not tell her he left it.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Blessed Charger</em>', '<em>UBRS: Rend Blackhand</em>', '<em>Onyxia Attunement</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Charger</strong>', '<strong>Judgement</strong> pieces — raid T2; use Lawbringer full for now', '<strong>Hand of Justice</strong>'] },
        { type: 'lore', heading: 'A line', body: '<em>"The Light holds. I hold. That is the whole trade."</em>' }
      ]
    }
  ],
  endnote: 'He left the signet in Blackrock Spire and a crack of masonry kept it. Some debts are paid in leaving, not in carrying.'
};
