export default {
  slug: 'stalwart-footman',
  name: 'The Stalwart Footman',
  epithet: 'Son of Northshire',
  faction: 'alliance',
  summary: 'A village boy who signs the muster roll and walks out of Elwynn with a borrowed tabard, and returns six years later wearing plate he forged himself.',
  tagline: 'A life for the reader who wants to know what a Stormwind soldier feels at the end of his watch.',

  dossier: {
    race: 'Human',
    gender: 'Male',
    class: 'Warrior',
    role: 'Arms (1–60) → Protection for the raids',
    professions: 'Mining / Blacksmithing → Armorsmith',
    difficulty: 3,
    tone: 'Stoic, dutiful, a son of the parish who became a man at the muster.'
  },

  overview: [
    'The Stalwart Footman is a life of <strong>service before glory</strong>. You are not a hero when you begin; you are a farm-boy with a wooden practice sword and a mother who would rather you stayed. The path is the slow earning of the title <em>soldier</em>, then <em>veteran</em>, then — only at the end — <em>knight</em>.',
    'The rhythm is the rhythm of the King\'s army: muster, march, hold, march, come home changed. Your professions are not decoration. You will dig the ore, you will forge the links, you will mend the helm that saved you at Lakeshire. The Stormwind Armorers are the quiet order behind the Silver Hand; you are one of them.'
  ],

  howToPlay: 'Salute officers (<code>/salute</code>). When a quest sends you into a duel with an elite, <em>try to finish it</em> before asking for help — the refusal to call is the character. Keep one piece of ore from every zone you mine in (journal them). Call your mount <em>Old Blanchy</em> for the first twenty levels, whatever it actually is. Do not run in towns. Eat bread and drink water at the end of every fight instead of the best food you own; he is a man who will not waste.',

  chapters: [
    {
      title: 'I — The Boy Who Signed the Roll',
      levels: '1–10',
      paragraphs: [
        'You begin at <strong>Northshire Abbey</strong> on a grey morning, the smell of incense and damp stone in your nose. Marshal McBride wants the wolves thinned; Brother Sammuel wants the Defias flushed from the woodline. You do both, and go to bed with a blister on your palm that will not heal until Redridge.',
        'By level 8 you have traded the worn short sword for something steel. Hogger is a rumour out past Stonecairn Lake — leave him for another day, or go with three Goldshire strangers and lose, and that loss can be your first journal page.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>A Threat Within</em> — Northshire', '<em>Wolves Across the Border</em>', '<em>Kobold Camp Cleanup</em>', '<em>Protect the Frontier</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['Worn Short Sword → <strong>Old Crusty</strong> (practice blade) → Elwynn quest greens', 'Pick up <strong>Mining</strong> from Matt the Miller in Goldshire at 5'] },
        { type: 'roleplay', heading: 'Try this', items: ['Sign the muster roll in a <code>/em</code> — once, in Northshire, for the record.', 'Pay for your first ale at Lion\'s Pride with a <code>/em drops a copper on the bar</code>.'] }
      ]
    },

    {
      title: 'II — The Hammer May Fall',
      levels: '10–20',
      paragraphs: [
        '<strong>Westfall</strong> is a grief. The Stone Cairn farms are empty; the People\'s Militia is fifteen men and a barking dog. You run Sentinel Hill\'s messages, hunt gnolls in Moonbrook, and follow Gryan Stoutmantle\'s quiet rage into the tunnels beneath the lumber mill.',
        'The <strong>Deadmines</strong> end this chapter. You bring back the dagger of Edwin VanCleef to Stoutmantle, and later you carry out a <strong>Cruel Barb</strong> that will be the sword on your hip for fifteen levels. You sleep a night in Sentinel Hill watching the orange glow of the Westfall sky, and you write three lines.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Defias Brotherhood</em> — full chain to Deadmines', '<em>Red Leather Bandanas</em>', '<em>The People\'s Militia</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Cruel Barb</strong> — end of Deadmines chain', 'Smelting Copper → Bronze in Goldshire for skilling Blacksmithing'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Brotherhood will not be named here. Only remembered."</em> — Gryan Stoutmantle' }
      ]
    },

    {
      title: 'III — The Line at Lakeshire',
      levels: '17–25',
      paragraphs: [
        '<strong>Redridge Mountains</strong>. The bridge at Lakeshire is half-burned and Magistrate Solomon cannot keep the Blackrock orcs off the masonry. You swear to Marshal Marris. You kill Tharil\'zun in his cave, you disrupt the bonfire on Alther\'s Mill, and you watch the bridge rebuilt stone by stone.',
        'You pick up <strong>Blacksmithing</strong> in earnest — your first hammer-fall on a bronze bar is its own rite. Tumi at the smithy in Lakeshire teaches you. She charges in copper; you pay her in an extra ore load every week.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Tharil\'zun</em>', '<em>Solomon\'s Law</em>', '<em>The Bridge in Lakeshire</em>', '<em>Lakeshire Blacksmith</em> — profession intro'] },
        { type: 'gear', heading: 'What to chase', items: ['Silvered Bronze Breastplate (BS craft)', 'Lakeshire quest greens — the shoulders especially'] },
        { type: 'warning', heading: 'Resist', body: 'You are not ready for the Blackrock caves at 19. Retreat is a virtue he has not learned; let this be where he learns it.' }
      ]
    },

    {
      title: 'IV — The Long Shadow of Duskwood',
      levels: '22–30',
      paragraphs: [
        '<strong>Duskwood</strong> teaches the footman that not every enemy bleeds. Stalvan Mistmantle\'s house is boarded; the Night Watch of Darkshire are men who have not slept in a week. Commander Althea Ebonlocke will have you walking Raven Hill\'s graveyard by moonlight and handing her back a carved wolf from the hand of a dead witch.',
        'End this chapter in <strong>Scarlet Monastery Graveyard</strong> with a company of five, not alone. The Scarlet zealots are a mirror and a warning; Ironspine and Interrogator Vishas will teach you that the Light your Paladin friends swear by is an axe in the wrong hands.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Legend of Stalvan</em> — 14-part chain', '<em>The Night Watch</em>', '<em>Scarlet Monastery: Graveyard</em> run'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Assassination Blade</strong> (SM Cathedral later)', '<strong>Scarlet Chestpiece</strong> drops from Armory / Cathedral'] },
        { type: 'roleplay', heading: 'Try this', items: ['Bury an enemy in Raven Hill. Mark the grave with a cairn. Return a season later.'] }
      ]
    },

    {
      title: 'V — Nesingwary\'s Ledger',
      levels: '30–40',
      paragraphs: [
        'You ship south out of Menethil Harbor and step onto the planks of <strong>Grom\'gol Base Camp</strong>\'s neighbour — <strong>Booty Bay</strong>, where the footman learns that the King\'s coin is one of many. Nesingwary\'s camp gives you purpose and teeth; the Bloodsail give you enemies who do not follow rules you recognise. Stranglethorn is where the boy ends.',
        'Past forty you pick up the <strong>Scarlet Monastery Cathedral</strong> run with a pickup group of five; the Whitemane fight at its end is where you first feel like a veteran. <strong>Mortal Strike</strong> at 30 has reshaped your hand — you no longer need the swing-luck of a drunken apprentice.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Nesingwary\'s Expedition</em> — full chain', '<em>The Bloodsail Buccaneers</em>', '<em>In Defense of Grom\'gol</em>', '<em>Mortal Strike</em> trainer at 30'] },
        { type: 'gear', heading: 'What to chase', items: ['Whitemane\'s Chapeau (vanity)', '<strong>Stoneraven</strong> (SM Cathedral)', 'Mithril Spurs crafted for yourself'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The King pays. The King does not always pay well. Hume pays today in rum, and it is honest rum."</em> — Hemet Nesingwary' }
      ]
    },

    {
      title: 'VI — The Wildhammer Oath',
      levels: '40–50',
      paragraphs: [
        'You ride your first <strong>warhorse</strong> — a squat dark rounsey from the Stormwind stables, and your father\'s mother\'s name on the tack. The Hinterlands open up. Aerie Peak is a cousin-court to Stormwind, and the Wildhammer gryphon-riders drink with you until you cannot see. You kill trolls at <strong>Jintha\'alor</strong>, and you mend your plate by the fire.',
        'Tanaris, Badlands, Searing Gorge — you meet the <strong>Thorium Brotherhood</strong> and learn that dwarves of every color forge for the King sometimes, and sometimes not. By 50 you wear a <strong>Mithril Coif</strong> you forged yourself and a belt you won in LBRS. The veteran is here.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Altar of Zul</em>', '<em>Jintha\'Alor</em>', '<em>Thorium Brotherhood</em> rep intro'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Mithril Coif</strong> + <strong>Ornate Mithril</strong> set (self-forged)', '<strong>Hammer of the Northern Wind</strong> (Scholomance later)', 'Freezing Band (quest)'] },
        { type: 'roleplay', heading: 'Try this', items: ['Drink with the Wildhammer in Aerie Peak until <code>/yell</code>-able. He is allowed one night.'] }
      ]
    },

    {
      title: 'VII — The Knight of Blackrock',
      levels: '50–60',
      paragraphs: [
        'The final chapter is <strong>Blackrock Mountain</strong>. You run <strong>Blackrock Depths</strong> a dozen times — for the Attunement, for <strong>Ironfoe</strong>, for <strong>Truestrike Shoulders</strong>, for <strong>Hand of Justice</strong>. Lord Incendius, Emperor Dagran Thaurissan, the Lyceum — you know them all. You are on first-name terms with Lokhtos Darkbargainer, who remembers that you bring him thorium.',
        'Then the <strong>Plaguelands</strong>. You stand at Light\'s Hope Chapel with the Argent Dawn and see the Scarlet Crusade\'s successors and their ruin. Stratholme Live. Scholomance. Upper Blackrock Spire. In the last act, you receive your commission — <em>Knight of Stormwind</em> — and you give away your first sword to a Northshire boy on the way home.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Blackrock Depths</em> Attunement to MC', '<em>The Rise of the Machines</em>', '<em>Argent Dawn</em> rep', 'UBRS for the Baron\'s head'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Truestrike Shoulders</strong>, <strong>Ironfoe</strong>, <strong>Hand of Justice</strong>, <strong>Whitesoul Helm</strong>', 'Pre-raid BiS: <strong>Lionheart Helm</strong>, <strong>Dragon\'s Blood Cape</strong>, <strong>Black Dragonscale</strong> accessories'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"I kept the oath. That is all a man can claim."</em>' },
        { type: 'roleplay', heading: 'Try this', items: ['Return to Northshire. Hand your first sword to the boy who is standing where you stood.'] }
      ]
    }
  ],

  endnote: 'He is not a hero. He is a man who showed up. That is rarer.'
};
