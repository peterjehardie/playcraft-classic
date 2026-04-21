export default {
  slug: 'forsaken-apothecary',
  name: 'The Forsaken Apothecary',
  epithet: 'Rosebud of the Dark Lady',
  faction: 'horde',
  summary: 'A woman who died in Lordaeron City, rose under Arthas, broke free with Sylvanas, and now mixes the plagues her former self would have wept to touch.',
  tagline: 'A life for the reader who likes the smell of rue and cold candle-wax.',

  dossier: {
    race: 'Undead',
    gender: 'Female',
    class: 'Warlock',
    role: 'Affliction (1–59) → SM/Ruin for raid',
    professions: 'Herbalism / Alchemy',
    difficulty: 4,
    tone: 'Acid-witty, precise, allergic to sentiment.'
  },

  overview: [
    'Velanne remembers the taste of the fig-cake her mother made. She does not remember her mother\'s name. That is how it goes with the Forsaken: the <em>sensory</em> outlasts the <em>ledgerly</em>, and a good apothecary has to be both.',
    'Her path is a pilgrimage of <strong>vengeance that completes itself</strong>. The Scarlet Crusade. Southshore. Scarlet Monastery. Caer Darrow. Scholomance. Stratholme. By the time she stands at Light\'s Hope Chapel with the Argent Dawn, she does not raise her hand — not because she has forgiven, but because the ledger is <em>closed</em>, and she is surprised to discover that this is not the same as <em>emptied</em>.'
  ],

  howToPlay: '<strong>Speak dryly, in short sentences.</strong> Laugh rarely — and when you do, make it a single <code>/em</code>: <em>lets out a dry amused breath through the stitched jaw</em>. Keep an in-character ledger of grudges. Greet the Royal Apothecary Society with full names. Refuse to sit at inns; lean on doorframes instead. Always Soulstone your allies, always. It is her one softness.',

  chapters: [
    {
      title: 'I — Waking in Deathknell',
      levels: '1–10',
      paragraphs: [
        'You wake under rubble in <strong>Deathknell</strong> with Undertaker Mordo\'s mallet inches from your skull. Shadow Priest Sarvis has work — scavengers, scarlet scouts, a rose in your hand from a villager you killed before you remembered villagers. The Imp you summon here — <strong>Wiptik</strong>, if you like — is your first friend who is not a mirror.',
        'You leave Deathknell at 7 or 8, through Brightwater Lake, into <strong>Brill</strong>. The Tirisfal air smells of moss and old wood-smoke. Apothecary Johaan at Brill is the first of your order. He calls you <em>little rosebud</em>.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Rude Awakening</em>', '<em>Imp-guard Trophy</em>', '<em>A Putrid Task</em>', '<em>Proof of Demise</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['Apothecary\'s robe from Johaan — Brill', 'Herbalism + Alchemy trainers in Undercity'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"Death is a solvent. What dissolves cleanly was never love."</em>' }
      ]
    },

    {
      title: 'II — Silverpine and the Voidwalker',
      levels: '10–20',
      paragraphs: [
        '<strong>Silverpine Forest</strong>. The Dalar Dawnweaver chain in the <strong>Sepulcher</strong> asks for a reagent hunt that ends with your first <strong>Voidwalker</strong> (<em>Enslave the Soul</em>) — a squat smokestack that soaks hits while you DoT. From 14 on, pair with the Sepulcher\'s dispatches against the <strong>Rot Hide Gnolls</strong> and the Pyrewood worgen.',
        'At 20 the Succubus chain: <em>Devourer of Souls</em>. The Blackrock-adjacent Dalar sends you into <strong>Shadowfang Keep</strong> for Wolf Master Nandos\' pendant. Seduction is a tool you will use more than the text allows. You pivot to Affliction: Improved Corruption, Suppression, Curse of Agony.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Dalar Dawnweaver</em> Voidwalker chain', '<em>Devourer of Souls</em> Succubus chain', '<em>Shadowfang Keep</em> (14–21)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Duskwoven Robe</strong> — quest', '<strong>Meteor Shard</strong> (SFK)', 'First flasks from Alchemy — Lesser Healing Potion, Swim Speed'] },
        { type: 'warning', heading: 'Resist', body: 'Do not tame pets with affection. They are on a leash; remember that even when they are witty.' }
      ]
    },

    {
      title: 'III — Tarren Mill and the Southshore Line',
      levels: '20–30',
      paragraphs: [
        '<strong>Hillsbrad Foothills</strong>. High Executor Darthalia in <strong>Tarren Mill</strong> wants Southshore blood — Yetis\' pelts, Dun Garok ghosts, and a militia captain\'s head for a <em>teaching</em>. This is the chapter where the war is loudest and least philosophical. You do what is asked, and you do not pretend the asking is just.',
        'Head north to <strong>Arathi Highlands</strong> at 28 — <strong>Hammerfall</strong>\'s orcs will pay you in ogres\' teeth for work in Stromgarde. Your Felhunter trainer chain at 30 sends you into Shadowfang Keep a second time for a wolf\'s heart. <em>Devouring Plague</em> is now yours; Scarlet Crusaders\' Blessings evaporate under its tongue.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Battle of Hillsbrad</em> (long chain, Tarren Mill)', '<em>Witherbark Cages</em>', '<em>Devouring Plague</em> Felhunter chain at 30'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Dalaran Wizard\'s Robe</strong> (world drop Hillsbrad)', '<strong>Robe of the Void</strong> (rare world drop, dream item)', 'Alchemy: Elixir of Agility for allies'] },
        { type: 'roleplay', heading: 'Try this', items: ['Carry a dried flower in your pouch. Do not name its species. Refuse to explain it.'] }
      ]
    },

    {
      title: 'IV — Scarlet Monastery',
      levels: '30–40',
      paragraphs: [
        'You return to <strong>Scarlet Monastery</strong> not as scout but as inquisitor. The Graveyard, the Library, the Armory, the Cathedral — all four wings, some of them twice. Houndmaster Loksey calls you witch; you like it. <strong>Scarlet Commander Mograine</strong> falls to a group you scarcely know. At Whitemane you feel something that is almost — the word is <em>satisfaction</em>, but not quite.',
        '<strong>Stranglethorn</strong> in these levels is herbs and trolls — Grom\'gol, <strong>Zul\'Gurub</strong> a rumour to the south. You gather <strong>Purple Lotus</strong> in the vine-overgrown temple approaches and learn that the jungle\'s alchemy is unlike the Plaguelands\'. You sell to Master Apothecary Faranell at cost. He smiles — a thing you have not yet mastered.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Mograine\'s Ashes</em>', '<em>Commander Ashlam Valorfist</em> SM letters', '<em>Purple Lotus</em> gathering (Faranell)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Whitemane\'s Chapeau</strong> (vanity)', '<strong>Phantom Blade</strong> (SM Armory)', '<strong>Felheart Robes</strong> (Tier 0) from Scholomance drops later'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Light does not discriminate. Only its wielders do."</em>' }
      ]
    },

    {
      title: 'V — The Alchemy of Un\'Goro',
      levels: '40–50',
      paragraphs: [
        '<strong>Un\'Goro Crater</strong> is where Velanne becomes, at last, good at her craft. The herbs that grow here — <strong>Sungrass</strong>, <strong>Blindweed</strong>, <strong>Ghost Mushroom</strong>, <strong>Gromsblood</strong> — do not grow elsewhere. You spend two weeks in Tanaris at the <strong>Gadgetzan</strong> inn, walking the Crater by day, transmuting by night: <strong>Elixir of the Sages</strong>, <strong>Greater Arcane Elixir</strong>.',
        '<strong>Maraudon</strong> and <strong>Zul\'Farrak</strong> for dungeon gear. Faranell sends a sealed box to Caer Darrow; you carry it. You are now an apothecary in fact and not only in title. Your Felhunter eats Mages for sport.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Apes of Un\'Goro</em>', '<em>Nothing But The Truth</em> — ZF', 'Alchemy Transmute recipes — Earthstorm, Primal Mana'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Azora\'s Will</strong> (UBRS)', '<strong>Briarwood Reed</strong>', '<strong>Felheart Bracers + Sash</strong> (Scholo / BRD drops)'] },
        { type: 'warning', heading: 'Resist', body: 'Faranell\'s boxes. Ask what is in one, once. Accept the first refusal as the real answer.' }
      ]
    },

    {
      title: 'VI — The Ledger Closes',
      levels: '50–60',
      paragraphs: [
        '<strong>Caer Darrow</strong> and <strong>Scholomance</strong>. You walk the corridors that made you. Darkmaster Gandling is a man you might have known in life; you do not remember, and you do not ask Faranell. You pivot to <strong>SM/Ruin</strong> — Soul Link, Demonic Sacrifice, Ruin — for the raid-cabal you reluctantly join. At 60 you stand in the Undercity\'s Royal Quarter and Sylvanas passes; you bow a fraction and you are counted.',
        '<strong>Stratholme</strong>\'s Baron run. <strong>Eastern Plaguelands</strong>. Light\'s Hope Chapel. You see paladins consecrating your old street. You raise no hand. This is not forgiveness. It is the discovery that the ledger was always going to close this way, and you turn around and go home to the transmute table, because the ledger\'s closing does not <em>end</em> you. It shocks you with how ordinary the next day is.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Scholomance: The Blood of Innocents</em>', '<em>Baron\'s 45-minute run</em>', '<em>Argent Dawn</em> rep for Consecrated Sharpening Stone supply', '<em>Onyxia Attunement</em> (if she raids)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Felheart Raiment</strong> full set (Tier 0)', '<strong>Robe of the Archmage</strong> (Tailor dream)', '<strong>Hazza\'rah\'s Charm of Destruction</strong> if ZG'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"Closed is not empty. Empty takes longer."</em>' }
      ]
    }
  ],

  endnote: 'She is not alive. She is, however, <em>present</em>. That is a different word, and for some people it is the better one.'
};
