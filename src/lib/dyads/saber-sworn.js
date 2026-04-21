export default {
  slug: 'saber-sworn',
  name: 'The Saber-Sworn',
  epithet: 'Watchblade and Archer',
  faction: 'alliance',
  summary: 'A Kaldorei warrior and a Kaldorei hunter, sworn to the same Sentinel captain, who share a saber-kin bond — their mounts are litter-mates from a single Moonglade queen.',
  tagline: 'Two sabers. Two riders. One oath.',
  difficulty: 2,
  characters: [
    { role: 'The Watchblade', name: 'Shandris Greenleaf', epithet: 'Warrior of the Vigil', race: 'Night Elf', gender: 'Male', class: 'Warrior', role_spec: 'Arms → Protection', professions: 'Mining / Blacksmithing', temperament: 'Quiet, dependable, a steady hand on the reins.' },
    { role: 'The Archer', name: 'Mylenna Swiftarrow', epithet: 'Sentinel of Ashenvale', race: 'Night Elf', gender: 'Female', class: 'Hunter', role_spec: 'Marksmanship', professions: 'Skinning / Leatherworking', temperament: 'Watchful, dry-witted, loyal to her saber.' }
  ],
  overview: [
    'Their mounts are litter-mates — two nightsabers born to the same Moonglade queen. The bond is older than their oath to each other, and that is as it should be for Kaldorei.',
    'The dyad is <strong>straight-backed soldiering</strong>. A Sentinel pair in all but the letter of the name. They speak Darnassian to each other and Common to everyone else.'
  ],
  synergy: '<strong>Hunter Mark</strong> + <strong>Sunder Armor</strong> stack for pet-and-warrior rage-building. <strong>Freezing Trap</strong> when Shandris is mid-charge; <strong>Rapid Fire</strong> when he has aggro. At 40 both mount on their litter-kin — Striped Nightsabers. They ride as one file through Ashenvale.',
  narrativeSpine: 'They patrol the Warsong front together from 22 to 35. They nearly lose one of their sabers to a satyr at Felfire Hill; the healing is shared; the saber survives, thinner but alive.',
  howToPlay: 'Before mounting, each presses forehead to saber. A <code>/em</code> gesture each time, no exceptions. Greet Sentinels in <code>/salute</code>. Never outpace each other on the road.',
  chapters: [
    { title: 'I — The Litter-Mates', levels: '1–14', paragraphs: ['<strong>Shadowglen</strong>. They meet the sabers at Dolanaar — two brother-cubs. Keeper Dawnstrider marks them for the pair.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>The Relics of Wakening</em>', '<em>Tame the Beast</em>'] }] },
    { title: 'II — The Warsong Front', levels: '22–35', paragraphs: ['Astranaar, Splintertree reconnaissance, the Warsong Lumber Camp. She scouts, he holds the line. They nearly lose a saber at Felfire Hill; she heals it with Kaldorei herb-magic and his Bear-friend\'s Rejuv from a third-party druid.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Raene Wolfrunner</em>', '<em>Shrine of Aessina</em>', '<em>The Saber\'s Mending</em> (RP rite)'] }] },
    { title: 'III — Feralas and the Mount', levels: '35–48', paragraphs: ['<strong>Feathermoon</strong>. Striped Nightsabers for both. They ride out of Dolanaar for the first time as a mounted pair; the book closes a page.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Striped Nightsabers</strong> (both)', '<strong>Sprite Darter Hatchling</strong>', '<strong>Wolfshead Helm</strong> (her LW)'] }] },
    { title: 'IV — Silithus', levels: '48–60', paragraphs: ['Cenarion Hold. He tanks the Twin Emperors\' pre-adds; she snipes. The oath holds.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Cenarion Hold</em>', '<em>UBRS</em> ten-man', '<em>Rhok\'delar</em> (her)'] }] }
  ],
  endnote: 'Two sabers in the Dolanaar pen at the end. Both brushed. Both fed. Both named.'
};
