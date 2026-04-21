export default {
  slug: 'trickster-of-orgrimmar',
  name: 'The Trickster of Orgrimmar',
  epithet: 'The Shadow of Ragefire',
  faction: 'horde',
  summary: 'An orc who was never the biggest fighter in his grunt brood and learned to move between the drum-beats. The Horde\'s quieter work found him.',
  tagline: 'A life for the reader who wants to be the one who sees without being seen.',

  dossier: {
    race: 'Orc',
    gender: 'Male',
    class: 'Rogue',
    role: 'Combat Swords (Sword Spec, Blade Flurry, Adrenaline Rush) with a dip into Improved Sap',
    professions: 'Engineering / Mining (gadgets supplement the knives)',
    difficulty: 4,
    tone: 'Sly, quiet, grins with his eyes.'
  },

  overview: [
    'Grokka\'s father was a grunt. His uncle was a grunt. His brothers are grunts. He is not. He is the thin orc at the edge of every camp whose job the drummers don\'t sing about, because his job needs the silences between drums. He wears Warsong red only when he must.',
    'The path is <strong>the Horde\'s quiet side</strong>: the lock, the scout, the clean excision. You will run Ragefire Chasm as a rite, learn poisons at 20, break into Stromgarde for papers, slip into the Searing Gorge with a Thorium Brotherhood code-word, and spend nights on the roofs of Booty Bay listening for a language your officers won\'t repeat in daylight.'
  ],

  howToPlay: '<strong>Smile with the eyes. Not the mouth.</strong> Walk in Orgrimmar\'s Drag. Keep your hood up at vendors and <code>/em</code> paying — never <code>/say</code>. Pick every lockbox you find, even the ones that give nothing. Name your throwing dagger. Never enter combat with a drawn weapon — always Stealth first, even when pointless. Tip barmaids with an extra silver and a finger laid beside your lip.',

  chapters: [
    {
      title: 'I — Valley of Trials',
      levels: '1–10',
      paragraphs: [
        '<strong>Valley of Trials</strong> is where orcs are measured. Grokka is measured and found adequate, not impressive, and that\'s as he wanted it. Gornek sends him against the boars and the Burning Blade initiates; he finishes every fight with a backstab, not a charge.',
        'By 10 he is in <strong>Orgrimmar</strong>. The <strong>Cleft of Shadow</strong> is his real trainer-ground; Rogue master Gest calls him <em>knife-quiet</em> and shows him Sap. At 12 the first <strong>Ragefire Chasm</strong> run with four strangers, one of whom is a Forsaken warlock he will owe a favor to forever.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Your Place in the World</em>', '<em>The Shattered Hand</em>', '<em>Ragefire Chasm</em> (13-18)', '<em>Pick Pocket</em> trainer line'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Worn Dagger</strong> → <strong>Cruel Barb</strong> (SFK) → Barbaric Iron Breastplate', 'Engineering at 5 from Tanaris later (pick up Mining first)'] },
        { type: 'roleplay', heading: 'Try this', items: ['Walk the Drag at least once in-sheath, hood up. <code>/em</code> nods at nobody in particular.'] }
      ]
    },

    {
      title: 'II — The Barrens\' Long Grass',
      levels: '10–20',
      paragraphs: [
        '<strong>Ratchet</strong> teaches him that the Horde\'s edges are porous. Baron Revilgaz\'s agents move goods across factions; Grokka learns gold\'s grammar. <strong>Wailing Caverns</strong> runs. <strong>Shadowfang Keep</strong> across the sea at 17 — a favor for an Undercity friend. He returns with <strong>Meteor Shard</strong>.',
        'At <strong>20</strong> the <strong>Poisons</strong> chain sends him into the Stockade — well, no; into Ravenholdt for the Horde version of the trade (use the <em>Klannoc Macleod</em>-equivalent). He emerges with Instant Crippling and Mind-Numbing recipes. He will never voluntarily be without poison from this hour onward.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Mission: Possible But Not Probable</em> — Poisons trainer at 20', '<em>The Zhevra</em>', '<em>Wailing Caverns</em> full chain', '<em>Shadowfang Keep</em> (14–21)'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Meteor Shard</strong> (SFK)', '<strong>Ravenwood Bow</strong> (WC) for the quiver', '<strong>Shadow Crafter\'s Tunic</strong> quest reward'] },
        { type: 'warning', heading: 'Resist', body: 'Do not boast in Orgrimmar about a SFK clear. The silence is the character.' }
      ]
    },

    {
      title: 'III — The Splintertree Months',
      levels: '20–30',
      paragraphs: [
        '<strong>Splintertree Post</strong> in Ashenvale is his home base for a season. Sergra Darkthorn\'s scouts need a man who can move through a Sentinel line without triggering Stealth Detection — that is him. He counts nightsaber patrols, poisons a Warsong captain who was selling rations to the Bloodsail, and slips back to Splintertree under a moon he does not shoot at.',
        'At 25 he picks up <strong>Engineering</strong> at Gadgetzan. <strong>Blackfathom Deeps</strong> if the group is Horde-leaning, then <strong>Razorfen Kraul</strong>. By 30 he has <strong>Blade Flurry</strong> and the two short swords look right on his hips at last.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Splintertree Post</em> quest chain', '<em>A Dark Threat Looms</em>', '<em>Dabbling in the Demonic</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Shadowfang</strong> off-hand (if SFK drops)', '<strong>Gnomish Net-o-Matic</strong> + <strong>Sapper Charge</strong> (Engineering)', '<strong>Thrash Blade</strong> (SM Armory)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"A good blade is wasted on a loud man."</em>' }
      ]
    },

    {
      title: 'IV — Booty Bay\'s Terrace',
      levels: '30–42',
      paragraphs: [
        '<strong>Stranglethorn Vale</strong> is rogue country. Grom\'gol\'s dispatches and <strong>Booty Bay</strong>\'s quiet commissions are the chapter\'s meat. Baron Revilgaz has you running the Bloodsail\'s counting-house receipts through his office; Fleet Master Seahorn slips you a letter for Nat Pagle. Nesingwary\'s camp hires you for panther pelts. You eat well.',
        'At <strong>40</strong> your <strong>Timber Wolf</strong> mount — the plain brown one, not the black — is in the Valley of Honor. You ride him through Orgrimmar at dusk without a tabard. At 42 you finish the <strong>Sunken Temple</strong> at the top of the level range and leave with <strong>Assassination Blade</strong>.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>A Bijou for Zanza</em>', '<em>Baron Revilgaz</em> Bloodsail chain', '<em>Scarlet Diversions</em>', '<em>Ribbly\'s Crew</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Assassination Blade</strong> (Sunken Temple)', '<strong>Gyrochronatom-augmented Engineering helm</strong> (craft)', '<strong>Shadowcraft</strong> chest (Scholo)'] },
        { type: 'roleplay', heading: 'Try this', items: ['Buy a small caged moth from the Booty Bay auctioneer. Release it with a <code>/em</code> on the terrace at sunset.'] }
      ]
    },

    {
      title: 'V — The Dark Iron Keys',
      levels: '42–55',
      paragraphs: [
        'You are on first-name terms with <strong>Lokhtos Darkbargainer</strong> at the Grim Guzzler. You pick his locks professionally and he pays you in Dark Iron recipes. <strong>Blackrock Depths</strong> becomes routine — the Jailbreak, the Arena, the Emperor\'s chamber. <strong>Maraudon</strong> and <strong>Dire Maul East</strong> for the gnomish engineering libram.',
        'You earn <strong>Shadowcraft</strong> piece by piece — boots, gloves, head, bracers — from the usual dungeon crawl (Strat, Scholo, DM). You never tell your father you are a <em>Blade of the Warchief</em>; he would not believe you, and if he did, he would be disappointed.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Lokhtos Darkbargainer</em> — BRD rep chain', '<em>A Taste of Flame</em>', '<em>Dire Maul tribute run</em>', '<em>The Key to Searing Gorge</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Shadowcraft</strong> full set (Tier 0)', '<strong>Perdition\'s Blade</strong> (MC raid — dream)', '<strong>Dal\'Rend\'s Sacred Charge</strong> + <strong>Tribal War Feathers</strong> combo (UBRS)'] },
        { type: 'warning', heading: 'Resist', body: 'Do not take the bigger contract from the Syndicate just because the bag is heavier. Character is what you say no to.' }
      ]
    },

    {
      title: 'VI — The Blade of the Warchief',
      levels: '55–60',
      paragraphs: [
        '<strong>Upper Blackrock Spire</strong> ten-man runs under a sun you do not see because you are still in the caves. <strong>Dal\'Rend\'s Sacred Charge</strong> at last; the Sword Spec macro sings. <strong>Stratholme</strong> Baron runs. <strong>Eastern Plaguelands</strong> Argent Dawn sanctioned breaks into Scarlet strongholds. Alterac Valley ambushes.',
        'At the end of the year a small sealed envelope is slipped under your door in the Cleft of Shadow. You are recognised. You do not open it in front of anyone. You are — you always were — the knife that holds the Warchief\'s door.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>The Real Enemy</em>', '<em>Dal\'Rend\'s Sacred Charge</em> + <em>Tribal War Feathers</em> UBRS combo', '<em>Argent Dawn Plaguelands</em> rep', '<em>Onyxia\'s Attunement</em> if raiding'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Dal\'Rend\'s Sacred Charge</strong> + <strong>Tribal War Feathers</strong> (UBRS)', '<strong>Field Repair Bot</strong> (Eng craft)', '<strong>Master Thief\'s Gloves</strong> (drop)'] },
        { type: 'lore', heading: 'A line to carry', body: '<em>"The Warchief is a voice. The knife that keeps the door closed is a whisper. The door is a language."</em>' }
      ]
    }
  ],

  endnote: 'He will not be remembered. That is what he was for. He made the Horde quieter than it should have been, in places where quiet was the needed mercy.'
};
