export default {
  slug: 'brother-marshals',
  name: 'The Brother-Marshals',
  epithet: 'Warrior and Paladin',
  faction: 'alliance',
  summary: 'A Stormwind warrior-captain and a Silver Hand paladin — brother and sister, both commissioned — who walk the line together as working Marshals of the King.',
  tagline: 'Two commissions. One house. One oath, twice sworn.',
  difficulty: 2,
  characters: [
    { role: 'The Captain', name: 'Captain Edwyn Marrowfield', epithet: 'Of the Stormwind Guard', race: 'Human', gender: 'Male', class: 'Warrior', role_spec: 'Protection → Arms open-world', professions: 'Mining / Blacksmithing → Armorsmith', temperament: 'Older-brother voice, keeps the cook-fire.' },
    { role: 'The Paladin', name: 'Dame Alessa Marrowfield', epithet: 'Silver Hand', race: 'Human', gender: 'Female', class: 'Paladin', role_spec: 'Retribution → Holy at 50', professions: 'Herbalism / Alchemy', temperament: 'Young-sister voice, quicker to anger, quicker to forgive.' }
  ],
  overview: [
    'The Marrowfield siblings were orphaned at Blackrock Spire and raised by their aunt, a Stormwind Guard sergeant. Edwyn took the Guard\'s commission at eighteen; Alessa took the Silver Hand\'s two years later. They serve together when the Crown can arrange it.',
    'The dyad is <strong>working siblings</strong>. They bicker, they back each other, they share a Stormwind apartment they keep too clean.'
  ],
  synergy: '<strong>Blessing of Kings</strong> + <strong>Battle Shout</strong> stack. <strong>Hand of Protection</strong> rescues Edwyn from elite focus; <strong>Lay on Hands</strong> saves Alessa from the hit she was going to take regardless. At 50 she respecs Holy; he respecs Protection; they run Scholomance/Strat as the guild\'s tank-and-healer.',
  narrativeSpine: 'They work the Elwynn-Westfall-Redridge-Duskwood-Stranglethorn line. They bury their aunt in Goldshire at 42 — she dies of old age — and the dyad grows up in that week. They end at UBRS avenging the parents they only barely remember.',
  howToPlay: 'She calls him <em>Ed</em>; he calls her <em>Ally</em>. Salute the aunt\'s gravestone at Goldshire every time you pass. No speaking during Lay on Hands — it is a silent grace.',
  chapters: [
    { title: 'I — Northshire and the Oath', levels: '1–14', paragraphs: ['The Abbey. The Cathedral of Light. Two commissions signed within two years. The aunt\'s blessing.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>A Threat Within</em>', '<em>Verigan\'s Fist</em> setup (Alessa)', '<em>Tome of Valor</em> (Alessa)'] }] },
    { title: 'II — Westfall and Redridge', levels: '14–28', paragraphs: ['Sentinel Hill; Lakeshire\'s bridge. Deadmines then Stockade. The sibling banter becomes the guild\'s favorite sound.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Cruel Barb</strong>', '<strong>Verigan\'s Fist</strong>', '<strong>Stoneraven</strong>'] }] },
    { title: 'III — Goldshire and the Aunt', levels: '28–48', paragraphs: ['The aunt dies in Goldshire. The burial. The next week of the campaign is grief-quiet. They come back stronger.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Warhorse</em> (Alessa)', '<em>Stranglethorn / Arathi</em>', '<em>Scholomance</em>'] }] },
    { title: 'IV — Upper Blackrock Spire', levels: '48–60', paragraphs: ['The Spire, at last. Rend Blackhand. The Marrowfield siblings stand together in the east corridor where their parents fell. No words. Just the Light.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Battlegear of Valor</strong>', '<strong>Lawbringer</strong>', '<strong>Charger</strong>'] }] }
  ],
  endnote: 'The aunt\'s stone at Goldshire is never without a fresh flower. Neither sibling will admit which of them brings it.'
};
