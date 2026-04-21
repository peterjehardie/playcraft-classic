export default {
  slug: 'forsaken-cabal',
  name: 'The Forsaken Cabal',
  epithet: 'Deathstalker and Apothecary',
  faction: 'horde',
  summary: 'A Deathstalker and a Royal Apothecary — two Forsaken who lived within a mile in Lordaeron and died without knowing each other. In undeath they run Sylvanas\'s quieter errands, and close a very long ledger.',
  tagline: 'Two people who chose to remember. Most Forsaken chose forgetting.',
  difficulty: 4,

  characters: [
    {
      role: 'The Deathstalker',
      name: 'Mordaunt Wither',
      epithet: 'Knife of the Dark Lady',
      race: 'Undead',
      gender: 'Male',
      class: 'Rogue',
      role_spec: 'Hemo-Sub (daggers, Preparation, Ghostly Strike)',
      professions: 'Engineering / Mining',
      temperament: 'Quiet to the point of rudeness; obsessive about locks and cousins.'
    },
    {
      role: 'The Apothecary',
      name: 'Velanne Gravecrow',
      epithet: 'Plague-Scholar of Brill',
      race: 'Undead',
      gender: 'Female',
      class: 'Warlock',
      role_spec: 'Affliction (1–59) → SM/Ruin for raid',
      professions: 'Herbalism / Alchemy',
      temperament: 'Dry, clever, keeps a running ledger of slights.'
    }
  ],

  overview: [
    'They lived within a mile in Lordaeron City. They did not know each other. Mordaunt was a cobbler\'s apprentice who moonlighted as a forger; Velanne was a priestess-in-training who pretended to enjoy prayer. Arthas\' rite took them both, and Sylvanas\' breaking freed them. They met in an Undercity debriefing room and have worked at adjacent desks ever since.',
    'The dyad is <strong>a shared forensic project</strong>. They do the Deathstalkers\' quieter work — the one-knife contracts, the poisoned courier\'s cup, the confession retrieved from a Scarlet chaplain in the hour before his dawn patrol. Their story is not a love story. It is an audit. The audit closes.'
  ],

  synergy: '<strong>Sap + Fear</strong> trivialises any pull of two from level 10 onward. <strong>Voidwalker</strong> (Velanne at 10) soaks while Mordaunt picks locks on dungeon chests. At 20 Velanne\'s <strong>Succubus</strong> Seduction adds a second CC; Mordaunt\'s <strong>Improved Sap</strong> adds a third. <strong>Felhunter</strong> (30) devours Scarlet Crusader Blessings as Mordaunt stabs the blessed-down paladin; the combo ends most Scarlet Monastery pulls in ten seconds. <strong>Curse of Exhaustion</strong> lets Mordaunt <strong>Sprint + Preparation</strong> to any runner. <strong>Gnomish Net-o-Matic</strong> on Velanne\'s cast-bar saves her from interrupts; <strong>Goblin Sapper Charges</strong> open Stratholme trash packs while Velanne Fears the rest. At 60 she respecs SM/Ruin and Shadowbolts the Baron down while Mordaunt Hemo-kites the adds.',
  narrativeSpine: 'They meet in an Undercity debriefing room. Their first job: a Scarlet zealot in Brill. They learn they work well together — <em>well</em> is perhaps the wrong word for what it is; <em>efficient without friction</em>. Through Silverpine, Hillsbrad, Arathi, Stranglethorn they audit the Scarlet Crusade\'s foot-soldiers. Through Scarlet Monastery they audit its officer class. Through Scholomance they audit the necromancers who <em>made</em> them. Through Stratholme they stand at Baron Rivendare\'s throne. They audit him. At Light\'s Hope Chapel, which their ledger has been pointing at from chapter one, they do not raise their weapons. They turn around. They go back to the Undercity. Velanne writes the final report on parchment she made herself from a river-reed in Tirisfal.',
  howToPlay: 'Speak in the clipped, ledger-style of bureaucratic murder. Greet each other by last name: <em>Gravecrow</em>, <em>Wither</em>. Before a contract, share a single thimble of embalming fluid — a small crystal glass she brews; he drinks half, then she. Say: <em>"We remember what we were. We remember what they did. We remember."</em> Mordaunt\'s answer is a nod, never a word. They sign their reports together in the same red ink.',

  chapters: [
    {
      title: 'I — Two Desks Adjacent',
      levels: '1–12',
      paragraphs: [
        '<strong>Deathknell</strong>: Mordaunt and Velanne wake separately in the crypts, are tested separately by Shadow Priest Sarvis, and meet — quite unremarkably — at a shared debriefing table in the <strong>Undercity</strong>\'s Apothecarium. Mordaunt is there to be issued a lockbox; Velanne is there to sign for her first cauldron of reagents.',
        'Their first contract together: <strong>Brill</strong>. A Scarlet informant is running a cipher-ring. Mordaunt picks his locks; Velanne Fears the wife; the cipher-book comes out intact and in Faranell\'s office by morning. They exchange thimbles of embalming fluid for the first time and do not speak about it.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>A Putrid Task</em>', '<em>Proof of Demise</em>', '<em>Vital Supplies</em>', '<em>The Executor in the Field</em>'] },
        { type: 'gear', heading: 'Early Relics', items: ['<strong>Apprentice\'s Knife</strong> / <strong>Acolyte\'s Robe</strong>', 'A pair of small crystal thimbles — vanity, vendored nowhere, hand-made'] },
        { type: 'roleplay', heading: 'Try this together', items: ['Share a thimble at the end of a contract. Three words spoken. The remembered trinity.'] }
      ]
    },

    {
      title: 'II — Silverpine and Shadowfang',
      levels: '12–22',
      paragraphs: [
        '<strong>Silverpine</strong>. The <strong>Sepulcher</strong>\'s dispatcher, High Executor Hadrec, sends them into the Rot Hide camps. Mordaunt Saps the sentry at the fence; Velanne\'s Voidwalker soaks the second patrol; they are in and out with the cipher-ring and the Rot Hide captain\'s ear before moonrise. They laugh — a single <em>dry amused breath</em> each — once, in unison.',
        '<strong>Shadowfang Keep</strong> at 17 with three Horde strangers. Mordaunt handles the locks on every door; Velanne Enslaves Wolf Master Nandos\' wolf for thirty seconds and Fears it back. Nandos falls. <strong>Meteor Shard</strong> for Mordaunt, <strong>Duskwoven Robe</strong> for Velanne.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Dalar Dawnweaver</em> Voidwalker chain (hers)', '<em>Silverpine Forest</em> Rot Hide quests', '<em>Shadowfang Keep</em> full', '<em>Poisons</em> trainer at 20 (his)'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Meteor Shard</strong> (SFK)', '<strong>Duskwoven Robe</strong>', '<strong>Feet of the Lynx</strong> (Ravenholdt alt)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Forsaken memory is a filing cabinet. We do not add to the archive in duplicate."</em>' }
      ]
    },

    {
      title: 'III — The Southshore Audit',
      levels: '22–32',
      paragraphs: [
        '<strong>Hillsbrad</strong>. High Executor Darthalia in <strong>Tarren Mill</strong> has a list. The Southshore militia officers, named. Mordaunt and Velanne work the list over four evenings. The ethics of it is not clean; they do not pretend it is. They keep the list in a ledger they do not show Darthalia: a duplicate, annotated. Names. Marks against each. <em>Auditable.</em>',
        '<strong>Scarlet Monastery Graveyard</strong> at 30. Mordaunt Saps Interrogator Vishas; Velanne\'s Felhunter (30 chain) devours his Paladin-kin\'s Blessings. The Graveyard falls. They keep going: Library, Armory, Cathedral — three chapters of the audit, compressed into two nights.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Battle of Hillsbrad</em> full chain', '<em>Devouring Plague</em> Felhunter chain (hers)', '<em>Scarlet Monastery</em>\'s four wings'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Phantom Blade</strong> (SM Armory)', '<strong>Robe of Apprenticeship</strong> upgrade', '<strong>Whitemane\'s Chapeau</strong> (vanity)'] },
        { type: 'warning', heading: 'Resist', body: 'Do not let the list become personal. Auditable work is clean work. Do not add names that are not on the list just because they have faces.' }
      ]
    },

    {
      title: 'IV — Stranglethorn and Faranell\'s Box',
      levels: '32–44',
      paragraphs: [
        '<strong>Stranglethorn Vale</strong>. Master Apothecary Faranell sends a sealed box to <strong>Grom\'gol</strong>. Velanne carries it; Mordaunt guards her shadow. They do not ask what is in it. They deliver it. On the boat back to Menethil a Bloodsail cutter fires a warning shot; Mordaunt Engineering-net-gadgets the captain off the rigging and Velanne Fears the bosun; the cutter gives way.',
        '<strong>Zul\'Farrak</strong> at 44. The Sergeant Bly chain — they take the alliance route for thieves-and-killers because the loot is better and because a Forsaken on a pyramid in the Tanaris sun is a thing both of them enjoy in silence. <strong>Sang\'thraze</strong> for him; <strong>Big Bronze Bombs</strong> for both of them.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Faranell\'s Courier</em>', '<em>Troll Temper</em>', '<em>Zul\'Farrak</em> full — Sergeant Bly route'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Sang\'thraze the Deflector</strong>', '<strong>Briarwood Reed</strong>', '<strong>Field Repair Bot 74A</strong> (his Engineering craft)'] },
        { type: 'roleplay', heading: 'Try this together', items: ['Do not ask what is in Faranell\'s box. In character, only. Ever. Let the refusal to ask be a vow they keep even to each other.'] }
      ]
    },

    {
      title: 'V — Scholomance and the Makers',
      levels: '44–55',
      paragraphs: [
        '<strong>Caer Darrow</strong>. <strong>Scholomance</strong>. This is the chapter neither will write a report about. They walk the corridors that made them. Darkmaster Gandling is a man Velanne remembers from her priestly novitiate (he ran the rhetoric class — she remembers the way he chewed his lip). Mordaunt nods; does not ask; she is grateful he does not ask.',
        'Scholomance falls. <strong>Felheart</strong> pieces for Velanne; <strong>Shadowcraft</strong> pieces for Mordaunt. They respec in the Apothecarium that week — she to SM/Ruin, he leans deeper Sub with Preparation. The audit sharpens.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Scholomance: The Blood of Innocents</em>', '<em>Imbued Plate of the Chromatic Flight</em>', '<em>Argent Dawn</em> rep chain'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Felheart Raiment</strong> pieces', '<strong>Shadowcraft</strong> pieces', '<strong>Rune of Opening</strong> — chest-opener Engineering'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"We remember what we were. That is the oldest thing we can say to each other."</em>' }
      ]
    },

    {
      title: 'VI — Light\'s Hope',
      levels: '55–60',
      paragraphs: [
        '<strong>Stratholme Undead</strong>. Baron Rivendare at the end of his long hallway. Velanne SM/Ruin-Shadowbolts him; Mordaunt Hemo-kites his adds. He falls. They do not take his head. They take his ring, and Velanne adds his name to the ledger. <em>Auditable.</em>',
        'The ledger\'s last name is written at the bottom: a single line. <em>Light\'s Hope Chapel.</em> They ride there. They stand at the edge of the consecrated ground. They do not raise their weapons. Velanne closes the ledger. They ride back to the Undercity in silence. The audit is complete. The two thimbles are exchanged one last time at her desk. Neither is drunk. The embalming fluid stays at the bottom.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Stratholme: The Baron\'s 45-minute run</em>', '<em>Onyxia Attunement</em>', '<em>Argent Dawn</em> final Plaguelands sweep'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Felheart</strong> full set (Tier 0)', '<strong>Shadowcraft</strong> full set (Tier 0)', '<strong>Seal of the Dawn</strong> trinket'] },
        { type: 'roleplay', heading: 'Try this together', items: ['At Light\'s Hope Chapel, stand at the edge of the consecrated ground. Do not step onto it. Close an in-character ledger. Ride home in silence.'] }
      ]
    }
  ],

  endnote: 'The ledger closes. Closed is not empty. They return to their desks and begin a new one, with fresh paper, and a first line that says: <em>Pending.</em>'
};
