export default {
  slug: 'gnomish-archivist',
  name: 'The Gnomish Archivist',
  epithet: 'Spindleshank of the Library',
  faction: 'alliance',
  summary: 'A child of Gnomeregan\'s fall, raised among the stacks of the Hall of Explorers, who found it easier to polymorph a kobold than to forgive Mekgineer Thermaplugg — and ends her long year with an archive of her own in Tinker Town.',
  tagline: 'A life for the reader who loves a footnote, a frost-crystal, and a well-named sheep.',

  dossier: {
    race: 'Gnome',
    gender: 'Female',
    class: 'Mage',
    role: 'Frost (Frostbite, Shatter-combo, Ice Block)',
    professions: 'Tailoring / Enchanting',
    difficulty: 3,
    tone: 'Chatty, brilliant, given to footnotes and side-notes.'
  },

  overview: [
    'Pipina Brassbolt was eight when Mekgineer Thermaplugg flooded Gnomeregan with radioactive slurry and her mother locked her in a crate. The Explorers\' League dug her out three days later. She has been loud and bright-eyed and indoors-preferring ever since.',
    'Her path is <strong>a cartography of the written word</strong>. She teleports where a warrior marches; she disenchants a dropped epic with a tsk of regret because <em>the shards are worth more to a smith who actually needs them</em>. She ends the great year by opening a tiny, very-well-organised archive in Tinker Town and charging one copper admission.'
  ],

  howToPlay: '<strong>Footnote your speech.</strong> Add asides in parentheses. <code>/em</code> sneezes into a handkerchief and <em>blames the dust on the Hall\'s catalogue-drawers</em>. Always name your sheep. <em>Mr. Fletcher</em> is the canonical name — use it unless the NPC is a woman, in which case <em>Ms. Fletcher</em>. Refuse to pay full price at the Auction House; negotiate in whispers and <code>/em</code> grumbles about markups. Carry a small tin of nib-ink.',

  chapters: [
    {
      title: 'I — Coldridge and the Crate',
      levels: '1–12',
      paragraphs: [
        '<strong>Coldridge Valley</strong> is cold because there is a draft where the cave ceiling broke. Grelin Whitebeard\'s trogg-cuffing is fun the first hour; by the second she has written a short monograph titled <em>On the Aesthetic Poverty of Trogg Dentistry</em>. Kharanos at 10.',
        'At the <strong>Hall of Mysteries</strong> in Ironforge, Jennea Cannon accepts her as a first-circle apprentice. <strong>Arcane Missiles</strong>, <strong>Frostbolt</strong>, <strong>Polymorph</strong>. She names her first sheep. Mr. Fletcher.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Coldridge Valley</em> starter chain', '<em>Supplies from Ironforge</em>', '<em>Meet with Jennea Cannon</em>', '<em>Polymorph: Pig</em> is TBC — stick to sheep'] },
        { type: 'gear', heading: 'What to chase', items: ['Tailoring 1 → 75 on bolts of Linen', 'Enchanting at 5 in the Tinker Town barracks', 'Apprentice\'s Robe (quest)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"A footnote is a small window. Some rooms only have them."</em>' }
      ]
    },

    {
      title: 'II — Loch Modan and the First Tomes',
      levels: '12–20',
      paragraphs: [
        '<strong>Thelsamar</strong> in <strong>Loch Modan</strong>. Prospector Ironband\'s expedition has tomes she will not hand back without reading first. She befriends the <strong>Gnomeregan refugees</strong> working the dam — Fizzcrank\'s cousin, an old engineer who still cries when he hears Thermaplugg\'s name.',
        'At 18 she takes the tram to Stormwind to study in the <strong>Wizard\'s Sanctum</strong> under Archmage Malin. She gets her first <strong>Teleport: Stormwind</strong> rune. The teleport rune is a cartographer\'s joy: it is a <em>named place</em> folded into a single word.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Ironband\'s Excavation</em>', '<em>A New Threat</em> (Dun Morogh refugee chain)', '<em>First Teleport Rune</em> at 20'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Linen Robe</strong> → <strong>Woolen Robe</strong> (self-tailored)', '<strong>Staff of Westfall</strong> (Deadmines end)', 'First Enchanting: <em>Minor Impact</em> on your own wand'] },
        { type: 'roleplay', heading: 'Try this', items: ['Keep a pocket catalogue of every quest-giver\'s hand — a line per person. Annotate with adjectives. Do not show anyone.'] }
      ]
    },

    {
      title: 'III — Duskwood and the Dead Library',
      levels: '20–30',
      paragraphs: [
        '<strong>Duskwood</strong>. Yes, that Duskwood — she goes because the library at <strong>Raven Hill</strong> has books no other library has, and she comes back with a sheaf of Stalvan Mistmantle\'s schoolmaster ledgers under her robe. She polymorphs two worgen, screams once, and remembers it later as <em>an unscheduled data-collection event</em>.',
        '<strong>Deadmines</strong> completed; <strong>Stockade</strong> cleared for the Hogger Papers. At 25 the <strong>Scarlet Monastery Library</strong> with a five-person group becomes essential — the books themselves are quest items. Houndmaster Loksey falls; Arcanist Doan falls. She takes a rubbing of the Cathedral\'s floor-seal with charcoal and rice paper.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Legend of Stalvan</em> (14-part chain)', '<em>The Scarlet Monastery: Library</em>', '<em>Cruentus: A Sinister Tome</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Phantom Blade</strong> (SM Armory)', '<strong>Manual of Scribes</strong> (tailoring pattern)', '<strong>Robes of Insight</strong> (world drop dream)'] },
        { type: 'warning', heading: 'Resist', body: 'Do not let the Night Watch into the Raven Hill library. They will burn what they do not understand.' }
      ]
    },

    {
      title: 'IV — Teleports and the Arcane Intellect Trade',
      levels: '30–40',
      paragraphs: [
        'At 30 the <strong>Stormwind</strong>, <strong>Ironforge</strong>, <strong>Darnassus</strong> teleport runes are complete. At 40 the <strong>Portal</strong> versions follow — she will charge twenty silver for a Darnassus port and lean against a pillar with her ink-stained thumb in her mouth while the buyer steps through.',
        '<strong>Arathi Highlands</strong>, <strong>Hillsbrad</strong> skirmishes, <strong>Desolace</strong> cenarion-circle commissions. The <strong>Uldaman</strong> run at 36 is the chapter\'s pivot — she finds <strong>titan tablets</strong> and her life\'s second thesis begins to draft itself. She rides a <strong>Grey Mechanostrider</strong>, a gift from a Gnomeregan great-uncle who stayed behind in Tinker Town.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Portals of the Teleporter</em> (40)', '<em>The Platinum Discs</em> — Uldaman', '<em>Dark Iron Key</em> chain', '<em>The Mithril Order</em> (no — skip; mage-applicable alt)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Magister\'s Tunic</strong> / <strong>Gloves</strong> (Tier 0 drops)', '<strong>Mechanostrider</strong>', 'Enchanting: <em>Enchant Weapon — Lesser Striking</em> (for friends)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"A portal is the archive\'s favourite sentence: one word that contains a room."</em>' }
      ]
    },

    {
      title: 'V — The Shen\'dralar',
      levels: '40–50',
      paragraphs: [
        '<strong>Dire Maul</strong> West. <strong>Prince Tortheldrin</strong> and the Highborne library. Pipina has waited her whole education for this. She works the Shen\'dralar reputation grind with three patient friends, reads in the Athenaeum under Eldreth ghost-light, and buys the <strong>Codex of Defense</strong>-style tomes to resell to adventurers at Stormwind Auction House at 15% margin.',
        '<strong>Tanaris</strong> and <strong>Un\'Goro</strong> for Sungrass reagents for her own craft. <strong>Feralas</strong> for <strong>Feathermoon</strong> herbals. At 48 she dons the <strong>Magister\'s Mantle</strong> and <strong>Sash</strong>, and for the first time she looks — in her own footnote — <em>the part</em>.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Shen\'dralar Ancient</em> rep grind', '<em>The Eldreth Row</em>', '<em>Ironband Sends Word</em>', '<em>Maiden of Virtue prerequisites</em> are TBC — skip'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Magister\'s Crown</strong> + <strong>Leggings</strong>', '<strong>Truefaith Vestments</strong> (Tailor craft)', '<strong>Azora\'s Will</strong> (UBRS)'] },
        { type: 'roleplay', heading: 'Try this', items: ['Take a rubbing of the Athenaeum floor. Hang it in your Tinker Town room.'] }
      ]
    },

    {
      title: 'VI — The Archmage\'s Robe',
      levels: '50–60',
      paragraphs: [
        '<strong>Scholomance</strong> and <strong>Stratholme</strong> for tomes, drops, and reputation. <strong>Winterspring</strong>\'s frost-wyrm valleys for <strong>Arcanite</strong> (via her transmutes — arranged with an alchemist friend). At 60 the <strong>Robe of the Archmage</strong> is tailored by her own hand — Mooncloth, Arcanite, a Living Essence, and the quiet satisfaction of having earned the pattern.',
        'The very last act: she goes back to <strong>Gnomeregan</strong>. She stands in the corridor where Thermaplugg\'s pipe broke and she does not weep. She lays a single enchanted rose (<em>Enchant Weapon — Lesser Striking</em> applied to a stem for a joke) on the floor. She takes the tram home and opens her archive. Admission one copper.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Scholomance: Blood of Innocents</em>', '<em>The Emerald Prison</em> (if the Wyrmrest pre-reqs are in era)', '<em>Onyxia\'s Attunement</em> if raiding', '<em>Silithus Cenarion Hold</em> emissary'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Robe of the Archmage</strong> (Tailor craft)', '<strong>Staff of Jordan</strong> (BS-smith commission)', '<strong>Briarwood Reed</strong>', 'Pre-raid BiS: <strong>Azuresong Mageblade</strong> (MC)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The archive is the city\'s memory. Without it the city keeps repeating itself, and that is, I think, quite rude."</em>' }
      ]
    }
  ],

  endnote: 'She has not forgiven Thermaplugg. She has, however, filed him. Some rooms only have footnote-sized windows.'
};
