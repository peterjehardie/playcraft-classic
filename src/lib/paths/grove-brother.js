export default {
  slug: 'grove-brother',
  name: 'The Grove-Brother',
  epithet: 'Son of Cenarius',
  faction: 'alliance',
  summary: 'A Kaldorei druid of the Cenarion Circle, apprenticed late — he took the shape of the bear at a century and a half — and walks the wounded line of Kalimdor with a scholar\'s notebook and a claw.',
  tagline: 'A life for the reader who likes footnotes and roars in equal measure.',
  dossier: {
    race: 'Night Elf',
    gender: 'Male',
    class: 'Druid',
    role: 'Feral (Bear/Cat) → Restoration for raids',
    professions: 'Herbalism / Alchemy',
    difficulty: 5,
    tone: 'Studious, slow-tongued, quick-clawed.'
  },
  overview: [
    'Thenalas came to the Circle late. He was a Darnassus scribe for a century, then a Dolanaar sapling-tender for another, and only took the Bear-Rite at a hundred and fifty. Keeper Remulos calls him <em>little brother</em> with affection and <em>prodigy</em> with very little.',
    'The path is the druid\'s four shapes worn by a man who learned each one from a book first, and then in the body. He is kind to saplings, particular about his flasks, and ferocious with satyrs.'
  ],
  howToPlay: '<strong>Shift with footnoted purpose.</strong> Greet plants in <code>/em</code> before picking (<em>apologises to the Sungrass</em>). Speak Darnassian phrases at Kaldorei NPCs. In Bear-Form he roars before swinging; in Cat he is silent. Carry a small pocket-notebook; log every rare herb.',
  chapters: [
    {
      title: 'I — Dolanaar and the Bear',
      levels: '1–12',
      paragraphs: [
        '<strong>Shadowglen</strong>\'s corrupted moonkin, <strong>Dolanaar</strong>\'s Gnarlpine. At 10 the <strong>Great Bear Spirit</strong> quest sends him to Moonglade; Bear-Form arrives late-but-earned. He roars once, softly, and takes notes.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Heeding the Call</em>', '<em>Denalan\'s Oaks</em>', '<em>The Relics of Wakening</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Earthroot Staff</strong>', 'Herbalism at Dolanaar, Alchemy in Nighthaven'] }
      ]
    },
    {
      title: 'II — Darkshore and the Cat',
      levels: '12–22',
      paragraphs: [
        '<strong>Darkshore</strong>: the long beach, Ameth\'Aran\'s ghosts, Mathystra. At 16 <strong>Aquatic Form</strong>; at 20 <strong>Cat Form</strong> in Moonglade. Four shapes by twenty. He runs <strong>Blackfathom Deeps</strong> at 26 as Bear-tank, a <em>Wildheart Vest</em> dream in his notebook.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Body and Heart</em> — Cat 20', '<em>The Trial of the Lake</em> — Aquatic 16', '<em>Therylune\'s Escape</em>'] },
        { type: 'lore', heading: 'A line', body: '<em>"The Bear remembers. The Cat listens. The scribe — he was both once, and forgot."</em>' }
      ]
    },
    {
      title: 'III — Ashenvale and Felwood',
      levels: '22–40',
      paragraphs: [
        'Ashenvale\'s <strong>Shrine of Aessina</strong>, Raene\'s furbolg chain, the long cleansing of <strong>Felwood</strong>\'s satyr-camps with the Cenarion Wildlands Protectors. Thenalas logs every corrupted songflower he mends. At 40 Travel-Form is fast enough that he does not envy the mounted, and he tells himself so nightly.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Raene Wolfrunner</em> furbolg chain', '<em>Corrupted Songflower</em> Cenarion rep', '<em>Timbermaw Ally</em> grind'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Wildheart Raiment</strong> pieces', '<strong>Idol of Brutality</strong>', '<strong>Cenarion</strong> quartermaster accessories'] }
      ]
    },
    {
      title: 'IV — Maraudon and the Highborne',
      levels: '40–52',
      paragraphs: [
        '<strong>Maraudon</strong> is a druid\'s cathedral. He tanks it four times, notebook stained with Zaetar\'s green mist. <strong>Dire Maul</strong>\'s Shen\'dralar give him access to Highborne libraries he has dreamed of since Darnassus; he signs the rep-book with his scholarly hand.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Maraudon: Scepter of Celebras</em>', '<em>Shen\'dralar</em> rep', '<em>Dire Maul tribute</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Celestial Stave</strong> (DMW)', '<strong>Manual of Weapon Balance</strong>', '<strong>Idol of Cruelty</strong>'] }
      ]
    },
    {
      title: 'V — Silithus and the Vigil',
      levels: '52–60',
      paragraphs: [
        '<strong>Cenarion Hold</strong>. The Scarab Wall. The Qiraji waking. He respecs <strong>Restoration</strong> for the 40-man and keeps the notebook in his humanoid-form pack. At 60 he returns to Moonglade. Remulos receives him. The bear roars once at Lake Elune\'ara; the scribe\'s hand signs the year\'s end.'
      ],
      callouts: [
        { type: 'quest', heading: 'Quests of Note', items: ['<em>Cenarion Hold</em> quartermaster', '<em>The Horn of Cenarius</em>', '<em>Field Duty Papers</em>'] },
        { type: 'gear', heading: 'What to chase', items: ['<strong>Wildheart</strong> full set', '<strong>Bonebiter</strong> for Feral off-spec', '<strong>Idol of Rejuvenation</strong>'] },
        { type: 'lore', heading: 'A line', body: '<em>"A scribe is a druid who writes his transformations down. It is a small difference. It is also the whole difference."</em>' }
      ]
    }
  ],
  endnote: 'He was a scribe. He became a bear. Both were always in him; the Circle only asked him to wear each in turn.'
};
