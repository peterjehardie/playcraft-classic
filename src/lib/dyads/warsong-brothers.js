export default {
  slug: 'warsong-brothers',
  name: 'The Warsong Brothers',
  epithet: 'Axe and Storm, sworn of the Gulch',
  faction: 'horde',
  summary: 'An orc outrider and a Darkspear stormspeaker who met on opposite sides of a Warsong Gulch flag-run and woke up in the same field-hospital tent. They have fought together since.',
  tagline: 'Two soldiers. One axe. One stormhammer. Lok\'tar ogar is not a song; it is a job.',
  difficulty: 3,

  characters: [
    {
      role: 'The Outrider',
      name: 'Grommar Bloodwar',
      epithet: 'Of the Warsong Clan',
      race: 'Orc',
      gender: 'Male',
      class: 'Warrior',
      role_spec: 'Arms (Mortal Strike) leveling → Protection for 5-mans, Fury-Prot for raids',
      professions: 'Mining / Blacksmithing',
      temperament: 'Loud in camp, wordless in battle; keeps his axe cleaner than his plate.'
    },
    {
      role: 'The Stormspeaker',
      name: "Zul'rajin",
      epithet: 'Of the Darkspear',
      race: 'Troll',
      gender: 'Male',
      class: 'Shaman',
      role_spec: 'Enhancement (Two-Hand, Stormstrike, Windfury) → Resto for 40-mans',
      professions: 'Herbalism / Alchemy',
      temperament: 'Laughs at storms; sings the loa under his breath.'
    }
  ],

  overview: [
    'They were not born brothers. They met on opposite sides of a <strong>Warsong Gulch</strong> flag-run at level 19 — Grommar chasing the flag, Zul\'rajin defending it with Lightning Bolts from a ridge. They both died on the Alliance-side ramp within a second of each other. They woke up in the same field-hospital tent in Orgrimmar\'s Valley of Honor. Eitrigg signed their shared discharge. They have been together since.',
    'The dyad is <strong>comradely</strong>, not romantic. Warband-brothers; tent-mates; men who shave each other\'s topknots with a dagger. Loud, warm, and useful. They will make you laugh. They will also break your nose if you make a joke about the Darkspear\'s tusks in Zul\'rajin\'s hearing.'
  ],

  synergy: '<strong>Windfury Weapon</strong> (Zul\'rajin 30+) on Grommar\'s two-handed axe is the defining Classic combo — extra attacks, extra Rage, extra Mortal Strikes. <strong>Healing Stream + Mana Spring</strong> totems keep both topped between pulls. <strong>Grounding Totem</strong> eats the first Polymorph in battleground skirmishes. <strong>Bloodrage → Battle Shout</strong> from Grommar buffs Zul\'rajin\'s Stormstrike by 10%+. <strong>Earthbind Totem</strong> kites alliance runners for Grommar to Hamstring. In the late game Zul\'rajin pivots to Restoration for 40-mans — <strong>Chain Heal</strong> and <strong>Mana Tide Totem</strong> — but the open-world combo stays Enh: Grommar Charges, Zul\'rajin Stormstrikes, packs die in four seconds. At 60 they duo world bosses-adjacent elites no other 2-man can (Reavers of the Blackrock clan, the world-dragon patrol in Duskwallow).',
  narrativeSpine: 'They meet as enemies in WSG. They wake up comrades. They ride out of Orgrimmar with a shared <em>first</em> job: a Warsong Outrider contract in Ashenvale. They fight Sentinels at the Warsong Lumber Camp; they grieve a boy drummer who does not come back from a patrol; they fight Bloodsail at Grom\'gol; they stand in Alterac Valley through an endless winter; they end at Orgrimmar\'s gate as <strong>Warlords of the Warsong</strong>, having seen that <em>Lok\'tar ogar</em> is mostly neither victory nor death — it is mostly the tending of wounded tuskarr by torchlight and the burying of drummer boys.',
  howToPlay: 'Loud. Warm. <strong>Tap and tap.</strong> Before every fight, Grommar taps his axe-head to Zul\'rajin\'s stormhammer; Zul\'rajin murmurs a loa-blessing; both say <strong>"Lok\'tar"</strong> — not yelled. Grommar\'s speech is short; Zul\'rajin\'s is rhythmic but not caricatured — he uses a <em>softly musical</em> cadence, not a joke one. Share bedrolls in the cold. Share tobacco. Argue about who cooks. Grommar cannot cook.',

  chapters: [
    {
      title: 'I — The Gulch and the Field Tent',
      levels: '1–10',
      paragraphs: [
        'Grommar comes of age at <strong>Valley of Trials</strong>; Zul\'rajin at the <strong>Echo Isles</strong>. They do not know each other. At 19 they meet in the queue for <strong>Warsong Gulch</strong> — on opposite sides of the flag-run, by accident of bracket-population. They kill each other within a second on the Alliance-side ramp and wake up in the same field tent with Eitrigg signing their discharge.',
        'They ride out of Orgrimmar together the next dawn with a shared contract: a Warsong Outrider\'s commission in Ashenvale. Grommar taps his axe to Zul\'rajin\'s stormhammer for the first time. <em>Lok\'tar.</em>'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Warsong Gulch</em> intro battleground at 19 (same bracket)', '<em>Eitrigg\'s Discharge Papers</em>', '<em>The Warsong Outriders</em> — Ashenvale commission'] },
        { type: 'gear', heading: 'Early Relics', items: ['<strong>Warsong Tabard</strong> (WSG quartermaster)', 'Plain two-handed axe (Grommar\'s forge)', 'Carved wooden storm totem (Zul\'rajin\'s herbalist-craft)'] },
        { type: 'roleplay', heading: 'Try this together', items: ['Tap and tap. Before every pull. Every single one. <code>/em</code> axe-head to stormhammer.'] }
      ]
    },

    {
      title: 'II — The Splintertree Month',
      levels: '10–22',
      paragraphs: [
        '<strong>Ashenvale</strong>\'s <strong>Splintertree Post</strong>. Sergra Darkthorn knows Grommar\'s clan; she likes him. The Warsong Lumber Camp is a half-day\'s march north. Grommar Charges; Zul\'rajin\'s Lightning Bolt is his opener; Kaldorei Sentinels fall in threes. At night they drink Darkthorn\'s plum wine and Zul\'rajin sings a Darkspear song Grommar has learned the chorus to.',
        'By 22 they run <strong>Blackfathom Deeps</strong> with three others. Grommar tanks in Arms — he is not yet Prot — and holds aggro with Sunder spam and a prayer. <strong>Stormstrike</strong> is not yet Zul\'rajin\'s (that is 40-talent); he Stormfury-equivalent-rages with a two-hander. Aku\'Mai falls. <strong>Strike of the Hydra</strong> for Grommar.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Splintertree Post</em> chain', '<em>Sergra Darkthorn\'s</em> Warsong dispatches', '<em>Warsong Runners</em>', '<em>Blackfathom Deeps</em> full'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Strike of the Hydra</strong> (BFD)', '<strong>Call of Water</strong> totem (shaman class 20)', '<strong>Warsong Vestments</strong> scout kit'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Sentinels are women who count long. Do not insult them. Kill them cleanly. Move on."</em>' }
      ]
    },

    {
      title: 'III — Windfury',
      levels: '22–35',
      paragraphs: [
        'At <strong>30</strong> Zul\'rajin learns <strong>Windfury Weapon</strong>. He imbues Grommar\'s two-hander that evening at a little fire south of Ratchet. Grommar\'s next swing at dawn hits three times. He laughs — a big, dry-throated laugh — for the first time since his brother died in the Warchief\'s vigil.',
        '<strong>Stranglethorn</strong> at 32 for the Grom\'gol contracts. Bloodsail buccaneers. Panther pelts for Nesingwary (Grommar\'s mining pays for Grommar\'s axes; Zul\'rajin\'s herbalism pays for Zul\'rajin\'s wine). At 34 they run <strong>Razorfen Downs</strong> for Shaman class gear; Zul\'rajin earns <strong>Totemic Pauldrons</strong>.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Windfury Weapon</em> trainer (his)', '<em>Nesingwary\'s Expedition</em>', '<em>Razorfen Downs</em> full', '<em>Call of Air</em> — Razorfen Kraul'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Totemic Pauldrons</strong> (RFD)', '<strong>Bloodrazor</strong> or <strong>Sang\'thraze</strong> alt-weps', '<strong>Lei of the Lifegiver</strong> necklace (ZF later)'] },
        { type: 'roleplay', heading: 'Try this together', items: ['At the fire south of Ratchet, <code>/em</code> the first Windfury imbue. Speak the loa name aloud. Do not laugh until Grommar does.'] }
      ]
    },

    {
      title: 'IV — The Tauren and the Trench',
      levels: '35–47',
      paragraphs: [
        '<strong>Desolace</strong>, <strong>Dustwallow</strong>, <strong>Tanaris</strong>. Cross-clan work with the Bloodhoof and Sen\'jin. At 40 Grommar\'s <strong>Timber Wolf</strong> mount and Zul\'rajin\'s <strong>Raptor</strong> are stabled at the Valley of Honor; they ride side by side through the Barrens in the early morning. Grommar learns <strong>Mortal Strike</strong> at 30 (he is catching up the book here — it happened in the last chapter, actually — but the talent-spine matters for this one: Impale + Tactical Mastery + two-handed spec).',
        'They run <strong>Zul\'Farrak</strong>. Zul\'rajin has complicated feelings about a Troll compound; he does not joke about them. Grommar does not ask. They leave with <strong>Carrot on a Stick</strong> (vanity) and <strong>Bloodsoaked Pauldrons</strong> for Zul\'rajin.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Ribbly\'s Crew</em>', '<em>Forging the Shaft</em>', '<em>Troll Temper</em>', '<em>Zul\'Farrak</em> full'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Bloodsoaked Pauldrons</strong>', '<strong>Carrot on a Stick</strong>', '<strong>Warsong Marshal\'s Plate</strong> pieces (WSG quartermaster)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"A troll compound is a grave one has not dug. You do not joke on the grave."</em>' }
      ]
    },

    {
      title: 'V — Alterac Winter',
      levels: '47–58',
      paragraphs: [
        '<strong>Alterac Valley</strong> opens at 51. They spend three months there. Drek\'Thar knows Grommar by name; the Frostwolves adopt him. Zul\'rajin is the unit\'s field-healer; he respecs deeper Enhancement and back twice before settling on a Hybrid build that none of the raiders will approve of. Stormpike bannermares, Stormpike commanders, the bunker-snow and the frozen huts.',
        'They return to <strong>Blackrock Depths</strong> with a pickup group of five for the Emperor run. <strong>Ironfoe</strong> drops. Grommar pries it out of the Emperor\'s chest-piece and laughs. At 58 they finish <strong>Blackrock Depths</strong> attunement for Molten Core.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Alterac Valley</em> commissions (Frostwolf rep)', '<em>Blackrock Depths</em> full', '<em>Onyxia\'s Attunement</em>', '<em>Molten Core attunement</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Ironfoe</strong>', '<strong>Frostwolf Battle-Standard</strong>', '<strong>Stormpike Bannermare</strong> (alt mount)'] },
        { type: 'warning', heading: 'Resist', body: 'Do not camp enemy graveyards in AV. The character is the work, not the bully.' }
      ]
    },

    {
      title: 'VI — Lok\'tar',
      levels: '58–60',
      paragraphs: [
        '<strong>Upper Blackrock Spire</strong> with ten. Rend Blackhand, Warchief Rend, falls to Grommar\'s Mortal Strike and Zul\'rajin\'s Chain Heal (he respecced the night before). They ride back through Kargath and Morgan\'s Vigil with Rend\'s standard on Grommar\'s saddle. Nefarian\'s lieutenants on the flanks hiss; they ignore them.',
        'At the gate of Orgrimmar Warchief Thrall\'s herald meets them. They are <strong>Warlords of the Warsong</strong>. The rank is given and the drums beat. Grommar does not weep. Zul\'rajin sings under his breath. That evening they drink on the roof of the Valley of Honor tavern and Grommar says, for the first time: <em>lok\'tar, brother</em>. Zul\'rajin answers: <em>ogar, brother</em>. Then: <em>neither</em>. They laugh. The mountain hears them.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>UBRS: Rend Blackhand</em>', '<em>Warlord\'s Command</em> set up', '<em>Onyxia\'s Lair</em> (as raid)'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Dal\'Rend\'s Sacred Charge</strong> + <strong>Dal\'Rend\'s Tribal Guardian</strong> (UBRS)', '<strong>The Eye of Rend</strong> (helm)', '<strong>Stormpike\'s Elemental Mastery</strong> accessories (rep)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"Lok\'tar. Ogar. Neither. It is mostly neither. That is the secret the drums do not say."</em>' }
      ]
    }
  ],

  endnote: 'They are not brothers by blood. They are brothers by the field-hospital tent, and that is, in fact, the more reliable bond. It has borders you can see.'
};
