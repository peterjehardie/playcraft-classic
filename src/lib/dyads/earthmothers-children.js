export default {
  slug: 'earthmothers-children',
  name: "The Earthmother's Children",
  epithet: 'Grove-Warder and Storm-Caller of Bloodhoof',
  faction: 'horde',
  summary: 'Two tauren of the Bloodhoof, long-engaged and slow-moving, asked by Cairne\'s council to walk the wounded places of Kalimdor and return with a judgment — and, if the Earthmother consents, a third Asking.',
  tagline: 'They do not say "I love you." They say "Earthmother keep you" and mean it.',
  difficulty: 3,

  characters: [
    {
      role: 'The Grove-Warder',
      name: 'Weaves-the-Wind',
      epithet: 'Druid of the Bloodhoof',
      race: 'Tauren',
      gender: 'Female',
      class: 'Druid',
      role_spec: 'Restoration for dungeons/raid, Feral Bear for open-world',
      professions: 'Herbalism / Alchemy',
      temperament: 'Gentle, slow-voiced; tends injured beasts even in war.'
    },
    {
      role: 'The Storm-Caller',
      name: 'Thundersong',
      epithet: 'Shaman of Mulgore',
      race: 'Tauren',
      gender: 'Male',
      class: 'Shaman',
      role_spec: 'Enhancement primary (Two-Hand, Stormstrike, Windfury) → Resto for 40-mans',
      professions: 'Mining / Blacksmithing',
      temperament: 'Stoic, patient as rain; a quiet singer of old songs.'
    }
  ],

  overview: [
    'They grew up across the same campfire circle in <strong>Bloodhoof Village</strong>. Their mothers were cousins; their fathers hunted kodo together. They have been long-engaged since their Rite of Vision — two years now — and they have only twice asked the Earthmother\'s blessing of the two cousins needed. The blessing is asked three times, one at each passing of a long season. This is the story of the third season.',
    'The dyad is <strong>a slow romance</strong>, a pilgrimage with a private task. Cairne\'s council has asked them to walk the wounded places of Kalimdor and return with a judgment: can the Horde be the Earthmother\'s people, or is it merely another axe? They walk. They grieve. They heal what they can. They fall in love, quietly, a second time in Un\'Goro. They are wed on Thunder Bluff\'s high plateau at the campaign\'s dawn.'
  ],

  synergy: '<strong>Lightning Bolt + Moonfire</strong> trivialises plains pulls from level 1. At 10 <strong>Healing Stream Totem</strong> + <strong>Rejuvenation</strong> drop downtime to zero. Weaves-the-Wind Bear-tanks; Thundersong melee-DPS as Enhancement; <strong>Windfury Weapon</strong> (30+) on Thundersong\'s stormhammer is the Classic combo. <strong>Mark of the Wild</strong> + <strong>Strength of Earth Totem</strong> stack on both; Thundersong gets Enhancement\'s <strong>Two-Handed Weapon Spec</strong> (5% crit). At 40 Weaves-the-Wind gets <strong>Innervate</strong> and hands it to Thundersong in boss fights; Thundersong\'s <strong>Mana Tide</strong> (Resto 40-pt, at 60 respec) gives Weaves-the-Wind endless Healing Touch in raid. <strong>Ancestral Spirit</strong> (resurrection) + <strong>Rebirth</strong> (Feral talent) means the dyad has two battle-rezzes in a 5-man — a rare combination. <strong>Grounding Totem</strong> eats the polymorph that would chain-break their pull.',
  narrativeSpine: 'They leave Bloodhoof with Cairne\'s blessing but without the Earthmother\'s third. They walk the Barrens, Stonetalon, Ashenvale, Desolace, Feralas, Un\'Goro, Silithus, Winterspring. They grieve the Stonetalon logging scars. They heal a broken beast in Feralas together and fall in love again in the doing of it. They stand at the Cenarion Hold in Silithus with the Circle when the Qiraji stir. They return to Thunder Bluff. Cairne Bloodhoof himself gives the third Asking on the plateau at sunrise. The drums begin. The campaign ends.',
  howToPlay: 'Slow. Reverent. Plainspoken. They do not say <em>I love you</em>; they say <strong>"Earthmother keep you"</strong> and mean it. Before every dungeon they kneel together at a small cairn of stones at the entrance; she lays her hand on the topmost stone, he lays his hand over hers. A new-moon ritual: hair-braiding at the inn fire, one braid each, silver thread shared. Thundersong does the cooking. Weaves-the-Wind does the gathering. Thundersong does not hunt what he has not named in her hearing. Weaves-the-Wind does not pick herbs without apologising in <code>/em</code>.',

  chapters: [
    {
      title: 'I — Camp Narache and the Two Cousins',
      levels: '1–12',
      paragraphs: [
        '<strong>Camp Narache</strong>\'s cooking fires. They already know each other. Seikwa teaches them both, at different hours, the hunt of the Bristleback. That evening they meet by the central fire with a shared bowl and <em>the first Asking</em> is done between them and their mothers: the Earthmother consents once. They bow.',
        'By 10 they are in <strong>Bloodhoof Village</strong>. Weaves-the-Wind takes her first <strong>Bear Form</strong> at the edge of Stonebull Lake; Thundersong drops his first Earth Totem. They do not touch in public. They touch the cairn-stone between them. It is the same thing.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>The Hunt Begins</em>', '<em>Rites of the Earthmother</em>', '<em>Call of Earth</em>', '<em>Heeding the Call</em> (Bear Form)'] },
        { type: 'gear', heading: 'Early Relics', items: ['Small cairn-stone (vanity; they carry it between them)', 'Leather vest + Mail shirt quest starters'] },
        { type: 'roleplay', heading: 'Try this together', items: ['Kneel at a small cairn of stones. Hand on top stone. Hand over hand. <code>/em</code>: "Earthmother keep you."'] }
      ]
    },

    {
      title: 'II — The Wailing and the Wife',
      levels: '12–24',
      paragraphs: [
        '<strong>The Barrens</strong>. Crossroads. Mankrik\'s Wife. Thundersong sings a Darkspear-tauren cross-hymn Zul\'rajin would recognise. <strong>Wailing Caverns</strong> at 17: Weaves-the-Wind tanks as Bear, Thundersong flexes Enhancement and off-heals. The druid-of-the-fang set drops for her.',
        'At 20 <strong>Stonetalon Mountains</strong>\' <strong>Call of Water</strong> quest. They see the Horde\'s axes in the logged groves. Thundersong sits on a stump and does not speak for an hour. Weaves-the-Wind lays a Purple Lotus on the stump. They move on.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Lost in Battle</em> — Mankrik\'s Wife', '<em>Wailing Caverns</em> full', '<em>Call of Water</em> — Sun Rock Retreat', '<em>Kayneth Stillwind</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Druid of the Fang</strong> leather (WC)', '<strong>Glowing Lizardscale Cloak</strong> (WC)', '<strong>Totemic Bracers</strong> (early)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Earthmother rasps in the Barrens. She weeps in Stonetalon. The volume is the lesson."</em>' }
      ]
    },

    {
      title: 'III — Razorfen and the Air',
      levels: '22–34',
      paragraphs: [
        '<strong>Razorfen Kraul</strong> at 26 for Thundersong\'s <strong>Call of Air</strong>. Quilboar stink, Agamaggan\'s hatred. Weaves-the-Wind Bear-tanks through the tunnels; Thundersong emerges with the Air totem and with a quiet thrum in his chest that does not go away for three weeks.',
        '<strong>Thousand Needles</strong>, <strong>Feralas</strong>\' Camp Mojache, <strong>Desolace</strong>\'s centaur politics. At <strong>30</strong> Thundersong\'s <strong>Windfury Weapon</strong> on his stormhammer means Weaves-the-Wind can pull elites he Stormstrikes down in one-point-seven seconds. The <strong>second Asking</strong> of the Earthmother is done at a Thousand Needles oasis under starlight. She consents again.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Razorfen Kraul</em> full — Call of Air', '<em>Freewind Post</em> chain', '<em>Feralas: Druids of the Plain</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Totemic Shoulderpads</strong>', '<strong>Agamaggan\'s Clutch</strong> belt (RFK)', '<strong>Windfury Totem</strong> trainer at 30'] },
        { type: 'roleplay', heading: 'Try this together', items: ['The second Asking. Oasis. Starlight. Hands clasped over a small cairn. <code>/em</code>: they ask.'] }
      ]
    },

    {
      title: 'IV — The Broken Beast',
      levels: '34–46',
      paragraphs: [
        '<strong>Feralas</strong>. A <strong>sprite darter hatchling</strong>\'s mother has been killed by a Horde scout — one Weaves-the-Wind knows the face of. She weeps. Thundersong builds a small pyre and sings the tauren rite over a sprite darter. They nurse the hatchling for two weeks at Camp Mojache. They release it on the third morning. They fall in love again in the doing of it.',
        '<strong>Un\'Goro Crater</strong>. Weaves-the-Wind gathers <strong>Sungrass</strong>, <strong>Blindweed</strong>, <strong>Ghost Mushroom</strong>. Thundersong mines <strong>Arcanite Ore</strong> for a new stormhammer-head. They run <strong>Maraudon</strong> with three others: Weaves-the-Wind tanks Princess Theradras; Thundersong Chain-Lightnings the Cyclonian outer court. Celebras\' scepter, Zaetar\'s pile of bones. The princess falls.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Freedom for all Creatures</em> — Sprite Darter', '<em>Un\'Goro\'s Sungrass</em>', '<em>Maraudon: The Scepter of Celebras</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Celestial Stave</strong> (DMW)', '<strong>Cenarion Leggings</strong> (Cenarion Circle rep)', '<strong>Dark Iron Pulverizer</strong> (BRD — his)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"To fall in love the second time is the harder act. The first was easy — there was hope. The second is chosen."</em>' }
      ]
    },

    {
      title: 'V — Cenarion Hold, Twilight, and the Timbermaw',
      levels: '46–57',
      paragraphs: [
        '<strong>Silithus</strong>. Cenarion Hold. They stand with Kaldorei druids and Kaldorei sentinels and a Forsaken alchemist who trades with the Circle under Faranell\'s cover. They fight Twilight cultists together. They grind <strong>Cenarion Circle</strong> reputation to Revered. The Qiraji stir. The Scarab Wall holds — for now.',
        '<strong>Winterspring</strong> and <strong>Timbermaw Hold</strong>. They share tauren tea with the elder furbolg; the elder sings a cross-clan hymn Weaves-the-Wind\'s mother used to sing. Thundersong cries — a small tight cry, tusks pressed together. Weaves-the-Wind holds his hand. The Timbermaw elder notices and pretends not to.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Cenarion Circle</em> rep to Revered', '<em>Timbermaw Hold Ally</em>', '<em>Field Duty Papers</em>', '<em>Twilight Prophecies</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Cenarion Hold</strong> quartermaster pieces', '<strong>Wildheart</strong> pieces for her', '<strong>Totemic</strong> pieces for him (Tier 0 druid and shaman dungeon sets)'] },
        { type: 'roleplay', heading: 'Try this together', items: ['At the Timbermaw fire, speak the cross-clan hymn aloud. <code>/em</code>: they sing it softly.'] }
      ]
    },

    {
      title: 'VI — The Third Asking',
      levels: '57–60',
      paragraphs: [
        'They return to <strong>Thunder Bluff</strong> at the spring\'s first warm morning. The bridges hum in the wind. <strong>Cairne Bloodhoof</strong> himself stands on the central rise. Archdruid Hamuul Runetotem is at his left; Elder Saltongue at his right. They ask the third Asking. The Earthmother consents. The drums begin — soft at first, then the whole plateau, then the whole of Mulgore below.',
        'They are married at sunrise. They stand, they kneel, they press foreheads to the cairn they have carried since Camp Narache. Thundersong respecs <strong>Restoration</strong> for the Molten Core night he will raid the next week. Weaves-the-Wind respecs Restoration for the same. The campaign ends as the drums continue — a long, long rhythm, the rhythm they will dance to for the rest of their lives.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>The Third Asking</em> (played in-character, not a game quest)', '<em>Onyxia\'s Attunement</em>', '<em>Molten Core attunement</em>', '<em>Anniversary Quest</em> if in Anniversary era'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Cenarion Vestments</strong> — raid T2 — dream', '<strong>Earthshaker</strong> (MC drop — dream)', '<strong>Wildheart / Totemic</strong> full sets now complete (Tier 0)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Earthmother consented. The drums know it. We have known it since Camp Narache, and we were patient."</em>' }
      ]
    }
  ],

  endnote: 'The dyad\'s first word was patience. The last word, it turns out, is also patience. In between is a wedding, a Scarab Wall, a sprite darter hatchling, and a cairn-stone that has been on both continents.'
};
