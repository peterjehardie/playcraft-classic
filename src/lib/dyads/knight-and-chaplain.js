export default {
  slug: 'knight-and-chaplain',
  name: 'The Knight and the Chaplain',
  epithet: 'Northshire-born, Stormwind-bound',
  faction: 'alliance',
  summary: 'They took their vows on the same day in Northshire Abbey. They arrive at Light\'s Hope Chapel five years later, changed — she with grey in her braid, he with a scar he will not name.',
  tagline: 'Two people who share a bedroll and do not have to say it.',
  difficulty: 2,

  characters: [
    {
      role: 'The Knight',
      name: 'Aldric of Northshire',
      epithet: 'Sworn of the Silver Hand',
      race: 'Human',
      gender: 'Male',
      class: 'Paladin',
      role_spec: 'Protection (1–60) → Holy for 40-mans',
      professions: 'Mining / Blacksmithing → Armorsmith',
      temperament: 'Patient; devout; guards the cook-fire; takes first watch.'
    },
    {
      role: 'The Chaplain',
      name: 'Maren of the Abbey',
      epithet: 'Candle of the Light',
      race: 'Human',
      gender: 'Female',
      class: 'Priest',
      role_spec: 'Holy (1–60) → Discipline dip for raid utility',
      professions: 'Herbalism / Alchemy',
      temperament: 'Soft-spoken; iron in her spine; asks questions first; reads quest texts aloud.'
    }
  ],

  overview: [
    'They grew up in the shadow of Northshire Abbey\'s bell. Aldric\'s father was the smithy-master; Maren\'s aunt was the herb-mistress. They took the Light together — he for the Silver Hand, she for the Cathedral — on the same grey morning. The vow was spoken in antiphon; they have been living in antiphon since.',
    'The dyad is <strong>covenantal</strong>, not romantic. They share a bedroll the way siblings do on a cold march, and a cup the way soldiers do after a battle. The meaning is in the unsaid. Play them so the player at the keyboard can feel the weight of an oath that <em>neither would break first</em>, not because they cannot, but because they will not embarrass the other.'
  ],

  synergy: 'Power Word: Shield + Blessing of Kings stacks early and make Deadmines trivial at 18. In the mid-game, Maren\'s <strong>Prayer of Healing</strong> + Aldric\'s <strong>Consecration</strong> + <strong>Devotion Aura</strong> make 5-man AoE pulls safe when no-one else could; Aldric\'s <strong>Blessing of Wisdom</strong> keeps Maren casting across long fights, and <strong>Blessing of Salvation</strong> at 40 lets her dare Holy Nova. In the late game, Aldric <strong>Lay on Hands</strong>-es <em>her</em> once per dungeon at the moment a Flash Heal would not arrive; she, in turn, uses <strong>Divine Spirit</strong> (if she dips Disc) on him before the pull and <strong>Inner Fire</strong> to flat-heal him through stuns. <strong>Note</strong>: Maren is Human; <em>Fear Ward is Dwarf-only in Classic</em>. Strat UD is consequently punishing. They work around it.',
  narrativeSpine: 'They begin as two Northshire apprentices. They disagree for the first time in Duskwood about whether the Night Watch is right to shoot on sight (he says yes; she, no). They are separated in Stranglethorn when a Nesingwary hunt goes wrong and Aldric is believed dead for three days; Maren does not weep in public. They reconcile over Argent Dawn work in Western Plaguelands. They end at Light\'s Hope Chapel where the covenant is old enough to be quiet.',
  howToPlay: 'Speak in antiphon. He says the first line; she says the second. Before every dungeon they exchange <em>the Northshire blessing</em>: he says <em>"The Light holds"</em>; she says <em>"And we, in it."</em> He always tanks. She always heals. They never pug. They carry a single dented pewter tea-tin between them — his forging, her brewing — and it is passed at the end of every inn-sit from his hand to hers.',

  chapters: [
    {
      title: 'I — Names Upon the Abbey Door',
      levels: '1–10',
      paragraphs: [
        '<strong>Northshire Abbey</strong>. Brother Sammuel takes Maren\'s confession; Brother Joshua drills Aldric on the Scarlet stance. Marshal McBride sends them both out together for the wolf-work in the woods east of the chapel. They return at dusk. She is crying without sound; he is not cleaning his sword until she is done.',
        'By 10 they are in <strong>Goldshire</strong>, sleeping in the attic-room above the Lion\'s Pride. He apprentices to the smith at Elwynn\'s eastern fork for <strong>Mining + Blacksmithing</strong>. She takes <strong>Herbalism + Alchemy</strong> on a walk through the orchards beyond Maclure\'s vineyard. They exchange the tea-tin for the first time.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>A Threat Within</em>', '<em>Wolves Across the Border</em>', '<em>Kobold Camp Cleanup</em>', '<em>Investigate Echo Ridge</em>'] },
        { type: 'gear', heading: 'Early Relics', items: ['Northshire-issue <strong>Worn Short Sword</strong> (his) / <strong>Acolyte\'s Robe</strong> (hers)', 'Dented pewter tea-tin — vanity'] },
        { type: 'roleplay', heading: 'Try this together', items: ['Light two candles in Northshire\'s nave before leaving Elwynn. One blown out by each.'] },
        { type: 'lore', heading: 'The Antiphon', body: '<em>"The Light holds. / And we, in it."</em>' }
      ]
    },

    {
      title: 'II — Deadmines and the First Dungeon',
      levels: '10–18',
      paragraphs: [
        '<strong>Westfall</strong>. Gryan Stoutmantle\'s militia; the People\'s front. They run <strong>The Deadmines</strong> at 17 with three strangers. Aldric tanks with Devotion Aura and Seal of Righteousness; Maren Shields the next pull\'s first hit and Renews the rogue who cannot stop over-pulling. They meet a Dwarf hunter on the way in and buy his round of ale on the way out.',
        'End of Deadmines: <strong>Cruel Barb</strong> for Aldric. Maren reads the <em>Unsent Letter</em> to him in bed at the Sentinel Hill inn; they both cry, quietly, at different lines.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>The Defias Brotherhood</em> full chain', '<em>The Hammer May Fall</em>', '<em>Red Leather Bandanas</em>'] },
        { type: 'gear', heading: 'Early Relics', items: ['<strong>Cruel Barb</strong> for the Knight', '<strong>Scout\'s Blade</strong> stave or <strong>Gypsy Staff</strong> for the Chaplain'] },
        { type: 'roleplay', heading: 'Try this together', items: ['Read an unsent letter aloud. Between you. In the inn. One of you will cry first.'] }
      ]
    },

    {
      title: 'III — The Duskwood Disagreement',
      levels: '22–30',
      paragraphs: [
        '<strong>Duskwood</strong>. Commander Althea Ebonlocke\'s <strong>Night Watch</strong> patrols are ruthless. Aldric calls them <em>doing what a garrison does</em>. Maren calls them <em>what the Scarlet Crusade called itself</em>. They fight about it, quietly, at Raven Hill, at Darkshire, at Tranquil Gardens Cemetery. The <strong>Stalvan Mistmantle</strong> chain unfolds around them as they do not speak to each other for three quests.',
        'They reconcile at the <strong>Scarlet Monastery Cathedral</strong> in a pickup group: he takes a crit to the face holding Whitemane at bay; her Flash Heal arrives late; Lay on Hands rescues both of them. They leave with <strong>Verigan\'s Fist</strong> for him (paladin epic at 20 concludes here) and with her first <strong>Priestly Aurora</strong> healing-rhythm. The antiphon is back.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>The Legend of Stalvan</em> 14-part chain', '<em>The Night Watch</em>', '<em>Tome of Valor</em> — SM Cathedral (paladin 20 epic)'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Verigan\'s Fist</strong> (paladin epic at 20)', '<strong>Lavishly Jeweled Ring</strong> (SM)', '<strong>Robe of Apprenticeship</strong> → Priest class robe'] },
        { type: 'warning', heading: 'Resist', body: 'Do not let the disagreement be solved quickly. Let it last three quests. The reconciliation is earned.' }
      ]
    },

    {
      title: 'IV — Stranglethorn and the Three Days Apart',
      levels: '30–42',
      paragraphs: [
        '<strong>Stranglethorn Vale</strong>. <strong>Nesingwary\'s Expedition</strong>. A panther hunt goes wrong at the <strong>Vile Reef</strong>; Aldric is missing for three days. Maren does not weep at the campfire. She works. She brews six potions, cleans ten sets of pan, and prays at the foot of her bedroll every night.',
        'He walks into camp on the fourth day with a broken rib and a scar on his left brow he will not name. They exchange the tea-tin without speaking. At <strong>40</strong> his <strong>Warhorse</strong> is blessed in Stormwind; hers is a palomino from the Elwynn stables. They ride north to the <strong>Hinterlands</strong> together.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Nesingwary\'s Expedition</em>', '<em>Summon Warhorse</em> (paladin 40)', '<em>Wildhammer Identifier</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Stoneraven</strong> (SM Cathedral)', '<strong>Freezing Band</strong>', '<strong>Warhorse\'s Reins</strong>'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"Do not ask him where the scar is from. Ask him where it goes to."</em>' }
      ]
    },

    {
      title: 'V — The Argent Dawn',
      levels: '42–54',
      paragraphs: [
        '<strong>Western Plaguelands</strong>\'s <strong>Chillwind Camp</strong>. Argent Dawn emissary Leonid Barthalomew the Revered gives them their first Argent Dawn Valor Token. They run <strong>Scholomance</strong> end to end as Aldric tanks and Maren dispels. They begin the <strong>Consecrated Sharpening Stone</strong> supply-chain for the guild.',
        '<strong>Eastern Plaguelands</strong>, <strong>Light\'s Hope Chapel</strong>. They sleep under the chapel\'s eaves for a full night. Aldric lights Maren\'s candle with his, a habit that will outlast the campaign. They are recognised now: he as an <em>officer</em> of the Silver Hand; she as a <em>chaplain of the fifth order</em>.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>Argent Dawn</em> rep chain (Leonid Barthalomew)', '<em>Scholomance</em> full', '<em>Tyr\'s Hand</em> chain'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Lawbringer</strong> pieces (Tier 0 paladin)', '<strong>Vestments of the Devout</strong> (Tier 0 priest)', '<strong>Seal of the Dawn</strong> trinket (pair: one each)'] },
        { type: 'roleplay', heading: 'Try this together', items: ['Sleep under Light\'s Hope\'s eaves for a full in-game night. Do not enter the chapel. Wake, exchange the tea-tin, walk in.'] }
      ]
    },

    {
      title: 'VI — Stratholme and the Baron',
      levels: '54–60',
      paragraphs: [
        '<strong>Stratholme Live</strong> is the paladin\'s gauntlet; Aldric fights Balnazzar\'s puppet for the second time in his life. <strong>Stratholme UD</strong> is the priest\'s vindication — no Fear Ward, human Maren has to Mass Dispel (TBC only; in Classic, just Dispel Magic on cooldown) and she does so with grim grace. <strong>Upper Blackrock Spire</strong> ten-man runs on Sunday nights.',
        'At 58 Aldric finishes the <strong>Blessed Charger</strong>. At 60 Maren earns the <strong>Benediction</strong> — the priest epic staff — from the four-part quest that begins at the Plaguelands and ends in Molten Core. They ride into the Cathedral of Light with a Charger under him and Benediction in her hand, and the Northshire bell rings for a third time the way it has for them twice before.'
      ],
      callouts: [
        { type: 'quest', heading: 'Shared Quests', items: ['<em>The Blessed Charger</em>', '<em>Balance of Light and Shadow</em> — Priest epic Benediction chain (60)', '<em>Onyxia Attunement</em>', '<em>Baron 45-minute run</em>'] },
        { type: 'gear', heading: 'Relics', items: ['<strong>Benediction</strong> / <strong>Anathema</strong> (priest epic)', '<strong>Charger</strong> mount', '<strong>Lawbringer + Vestments of the Devout</strong> full sets'] },
        { type: 'lore', heading: 'The Antiphon', body: '<em>"The Light holds. / And we, in it. Still."</em>' }
      ]
    }
  ],

  endnote: 'They did not marry. They did not have to. The antiphon is older than the question.'
};
