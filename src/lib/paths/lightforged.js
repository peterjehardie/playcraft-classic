export default {
  slug: 'lightforged',
  name: 'The Lightforged',
  epithet: 'Hammer of the Mountain',
  faction: 'alliance',
  summary: 'A child of Gnomeregan\'s fall, raised in the Mystic Ward of Ironforge, who took the oaths of the Silver Hand and ends his march with a consecrated Charger and a mended hammer.',
  tagline: 'A life for the reader who wants the Light to be a thing a dwarf hums while he works.',

  dossier: {
    race: 'Dwarf',
    gender: 'Male',
    class: 'Paladin',
    role: 'Retribution (1–58) → Holy for the raids (with Holy Shock)',
    professions: 'Mining / Blacksmithing → Armorsmith',
    difficulty: 2,
    tone: 'Gruff, devout, famously generous with ale.'
  },

  overview: [
    'Bromdar Goldlock was four years old when Gnomeregan fell and the miners of Dun Morogh opened their houses. He remembers a kind gnome woman who carried him out of a flooded tunnel. He does not remember her name. The Silver Hand calls this sort of thing a <em>kindness-debt</em>, and he was raised to repay it in hammer-strokes.',
    'His path is <strong>the long patience of a blacksmith paladin</strong>. The Light is what you use to hold the hammer steady; the hammer is what you use to keep the Light honest. He is not a man given to mercy-rhetoric. He is a man given to <em>showing up</em>.'
  ],

  howToPlay: '<strong>Hum while riding.</strong> Actual songs — <em>The Miner\'s Daughter</em>, <em>The Ballad of Modimus Anvilmar</em>. Greet every dwarf NPC by name. Carry a dented pewter tankard and never drink from anything else. When you cast Lay on Hands, <code>/em</code>: <em>rests the gauntleted hand on the shoulder, quiet.</em> Buy the first round at any inn. Refuse to use the teleporter in Ironforge when the tram works; the tram works.',

  chapters: [
    {
      title: 'I — Coldridge Morning',
      levels: '1–12',
      paragraphs: [
        '<strong>Coldridge Valley</strong> in winter. Grelin Whitebeard sends you to cuff troggs. Senir Whitebeard gives you a mead-cask to deliver to a fellow at Anvilmar. By 10 you are in <strong>Kharanos</strong>, drinking at the Thunderbrew Distillery with the miners, and your first trainer at the Mystic Ward teaches you <strong>Seal of Righteousness</strong> and the first Blessing of Might.',
        '<strong>Frostmane</strong> trolls in the south ranges. The <strong>Gnomeregan</strong> refugee camps on your route — you drop a <em>silver piece</em> in the cup of the gnome woman who does not know you. She blesses you anyway.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>A New Threat</em>', '<em>Stout to Kadrell</em>', '<em>The Troll Cave</em>', '<em>Supplies from Ironforge</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['Smithing/Mining at 5 in Kharanos', 'Thunderbrew-branded tankard (vendor; vanity)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"A dwarf pays his debts and his rounds. Same book."</em>' }
      ]
    },

    {
      title: 'II — Loch Modan and the Tome of Valor',
      levels: '12–22',
      paragraphs: [
        '<strong>Thelsamar</strong>, <strong>Loch Modan</strong>. Bears and troggs; the Stonewrought Dam. Prospectors work under Captain Rugelfuss, and you run their errands into the troll-sundered ruins. At <strong>20</strong> the paladin chain begins in earnest: the <strong>Tome of Valor</strong> quest from the Cathedral of Light in Stormwind. You take the ferry from Menethil Harbor for the first time. You get seasick.',
        'The Tome sends you to the <strong>Scarlet Monastery Cathedral</strong>. With four allies you put Balnazzar\'s puppet down and claim <strong>Verigan\'s Fist</strong> — a two-handed blessed mace that will be your weapon into the early forties. You take it home to Ironforge and light a candle at the Hall of Mysteries.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Tome of Valor</em> — Duthorian Rall, Cathedral of Light', '<em>Sacred Duty</em>', '<em>The Attack!</em> (SM Cathedral group quest)', '<em>Honor and Duty</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Verigan\'s Fist</strong> (paladin class quest 20)', '<strong>Plate Armor Kit</strong> + <strong>Silvered Bronze Shoulders</strong> (BS)', 'First <strong>Dwarven Mild</strong>'] },
        { type: 'roleplay', heading: 'Try this', items: ['Light a real candle on the desk when you receive Verigan\'s Fist in-game. Blow it out only at logout.'] }
      ]
    },

    {
      title: 'III — The Wildhammer Road',
      levels: '22–35',
      paragraphs: [
        '<strong>Wetlands</strong>. <strong>Menethil Harbor</strong> and Lorilei Guddlefish and Captain Stoutfist. The Dragonmaw orcs in the eastern hills; the crashed gryphon; the long march to <strong>Dun Algaz</strong>. At 30 you ferry over to the <strong>Arathi Highlands</strong> and stand with <strong>Refuge Pointe</strong> against the Syndicate and the Boulderfist.',
        'At <strong>40</strong> the <strong>Warhorse</strong> quest — a short rite for a dark squat rounsey. You name him after your father. The <strong>Hinterlands</strong> open; Aerie Peak, Wildhammer dwarves drunk on gryphon-milk ale, a week of Witherbark camps and Jintha\'Alor. Your first blessing on a stranger who does not thank you.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Summon Warhorse</em> — paladin 40 quest', '<em>Wildhammer Identifier</em>', '<em>The Altar of Zul</em>', '<em>Jintha\'Alor</em> chain'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Brilliant Mail</strong> (BS craft 195+)', '<strong>Burning War Axe</strong> alt-wep', '<strong>Hammer of the Northern Wind</strong> (Scholo later)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Wildhammer fly. The Bronzebeard forge. The Dark Iron remember. We are still all dwarves."</em>' }
      ]
    },

    {
      title: 'IV — The Thorium Brotherhood',
      levels: '35–48',
      paragraphs: [
        '<strong>Searing Gorge</strong> is black-lunged country. The Thorium Brotherhood are Dark Iron renegades and they make the best steel on the continent — you <em>will</em> work for them. Lokhtos Darkbargainer in the Grim Guzzler knows every smith by the callous of their thumb. You bring him thorium. He pays in recipes.',
        '<strong>Badlands</strong>\'s Kargath. <strong>Burning Steppes</strong>\'s Morgan\'s Vigil. You fight the <strong>Blackrock</strong> on Blackrock Mountain\'s flanks and you stand at the Ruins of Thaurissan with the Flame Crest scouts. At 48 you wear <strong>Ornate Mithril</strong> you forged from your own ore.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Thorium Brotherhood</em> rep (Lokhtos Darkbargainer)', '<em>Set Them Ablaze!</em>', '<em>The Rise of the Machines</em>', '<em>Stave of the Ancients</em> paladin 50 chain'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Ornate Mithril</strong> set (self-BS)', '<strong>Ironfoe</strong> (BRD Emperor drop — dream for Ret variant)', '<strong>Freezing Band</strong> quest ring'] },
        { type: 'roleplay', heading: 'Try this', items: ['Buy a round at the Grim Guzzler in the Detention Block. Ragnaros\'s people drink here too; pretend you don\'t know.'] }
      ]
    },

    {
      title: 'V — Stratholme Live',
      levels: '48–55',
      paragraphs: [
        'The <strong>Epic Charger</strong> quest at 60 starts now — four dungeons, one Scarlet commander, one paladin\'s moral conscience. You carry messages to Lord Grayson Shadowbreaker and to Arcanist Doan\'s ghost. In <strong>Stratholme Live</strong>\'s Scarlet Bastion you fight Balnazzar\'s puppet for a second time, a decade older than the first.',
        'You ride out of the Bastion with a <strong>consecrated warhorse</strong>. On the road home you pass a Northshire boy on the Elwynn bridge heading south. You do not stop him. You bless him in <code>/em</code> and keep riding.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Divination</em> — Charger chain start', '<em>Redemption</em>', '<em>The Work of Grimand Elmore</em>', '<em>Judgement Set</em> pre-req (Lawbringer pieces)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Lawbringer Set</strong> (Tier 0 from Strat/Scholo/BRD/UBRS)', '<strong>Consecrated Sharpening Stone</strong> (Argent Dawn)', '<strong>Hammer of the Grand Crusader</strong> (UBRS Leoroxx)'] },
        { type: 'warning', heading: 'Resist', body: 'Do not skip the Baron run for the epic mount at the Dead-Man\'s-Chest speed. Walk the 45 minutes once for the shape of the city.' }
      ]
    },

    {
      title: 'VI — The Charger',
      levels: '55–60',
      paragraphs: [
        'You ride the <strong>Stormpike Bannermare</strong> into <strong>Alterac Valley</strong> a dozen times. You tank <strong>Blackrock Depths</strong> for the hundredth time and the Emperor falls. You respec <strong>Holy</strong> with <strong>Holy Shock</strong> (1.11 patch) and join the guild\'s Molten Core nights, standing behind Majordomo Executus with a libram strapped to your vambrace.',
        'In the last act you lead a squad of four into <strong>Stratholme Undead</strong> for the <strong>Charger</strong> rite. Baron Rivendare falls; a mithril statuette of the Silver Hand is fitted to your saddle-horn. You ride back into Ironforge under the bronze light of the forge-towers and buy a round for the house. The song the dwarves sing that night is older than the Silver Hand.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Blessed Charger</em> — final', '<em>The Ancient Stave</em> completion', '<em>Argent Dawn rep</em>', '<em>Onyxia\'s Attunement</em> if raiding'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Lightforge Raiment</strong> / <strong>Judgement</strong> transmog future — stay Lawbringer for now', '<strong>Ramstein\'s Lightning Bolts</strong> (Strat)', '<strong>Seal of the Dawn</strong> trinket'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Light is warm. The hammer is honest. These are the two halves of a day\'s work."</em>' }
      ]
    }
  ],

  endnote: 'He was raised by a gnome woman whose name he does not remember. He repaid that debt a thousand times over, and he will not tell you he did.'
};
