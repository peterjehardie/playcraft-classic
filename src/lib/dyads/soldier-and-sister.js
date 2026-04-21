export default {
  slug: 'soldier-and-sister',
  name: 'The Soldier and the Sister',
  epithet: 'Warrior and Priest',
  faction: 'alliance',
  summary: 'A Stormwind footman and a Cathedral-trained priestess — blood siblings, both commissioned young, who work the line as a two-person field-church.',
  tagline: 'Her prayer keeps him upright. His steel keeps her alive.',
  difficulty: 2,
  characters: [
    { role: 'The Soldier', name: 'Bran Yelverton', epithet: 'Footman of Elwynn', race: 'Human', gender: 'Male', class: 'Warrior', role_spec: 'Arms → Protection', professions: 'Mining / Blacksmithing', temperament: 'Stoic, stubborn, devoutly protective.' },
    { role: 'The Sister', name: 'Sister Beatrice Yelverton', epithet: 'Priestess of the Cathedral', race: 'Human', gender: 'Female', class: 'Priest', role_spec: 'Holy → Discipline dip', professions: 'Herbalism / Alchemy', temperament: 'Gentle, iron-willed, better with people than her brother is.' }
  ],
  overview: [
    'Bran and Beatrice are blood siblings born in Goldshire\'s Lion\'s Pride upstairs apartment. Their father was a drunk; their mother was not. When mother died they signed the muster together at fifteen and seventeen — he to the Guard, she to the Cathedral novitiate.',
    'The dyad is <strong>working siblings</strong>. Bran is the quieter of the two; Beatrice is the public face of the pair. They work the Alliance line as a two-person field-church.'
  ],
  synergy: '<strong>Power Word: Shield + Battle Shout</strong> standard pre-pull. <strong>Renew</strong> + <strong>Last Stand</strong> covers a 5-second hole. <strong>Fear Ward</strong> is Dwarf-only — Beatrice works around it in Strat UD with Dispel Magic on cooldown. At 40 Bran learns to drink her Alchemy potions on her <code>/say</code> command without asking.',
  narrativeSpine: 'They bury their mother in Goldshire at the book\'s start. They argue about the father (Beatrice: forgive; Bran: no). They reconcile at the Scarlet Monastery Cathedral where Beatrice dispels Whitemane\'s Resurrection on Bran at the last moment. At 60 she is ordained; he stands at her left.',
  howToPlay: 'She prays aloud before every pull: <em>"Light holds."</em> He answers <em>"And we, in it."</em> Never <code>/yell</code> at each other; always <code>/say</code>. She picks the inn. He pays the bill.',
  chapters: [
    { title: 'I — The Muster', levels: '1–14', paragraphs: ['Goldshire. The muster. Mother\'s burial. The father\'s absence.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>A Threat Within</em>', '<em>Holy Bologna</em> (her priest 20)', '<em>Deadmines</em>'] }] },
    { title: 'II — Westfall and Redridge', levels: '14–28', paragraphs: ['Sentinel Hill; Lakeshire\'s bridge. The Defias Brotherhood chain. SM Graveyard at 28.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Cruel Barb</strong>', '<strong>Gypsy Staff</strong>', '<strong>Scarlet Chestpiece</strong>'] }] },
    { title: 'III — The Cathedral Run', levels: '28–48', paragraphs: ['Scarlet Monastery Cathedral, Whitemane\'s Resurrection trick — Beatrice dispels at the last moment. The relationship tightens.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>SM Cathedral</em>', '<em>Scholomance</em>', '<em>Stratholme Live</em>'] }] },
    { title: 'IV — The Ordination', levels: '48–60', paragraphs: ['At 60 Beatrice is ordained Sister of the Holy Order. Bran stands at her left; the father, not invited, is not present.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Benediction/Anathema</strong>', '<strong>Battlegear of Valor</strong>', '<strong>Seal of the Dawn</strong>'] }] }
  ],
  endnote: 'Mother\'s stone at Goldshire still holds a fresh flower weekly. The father never visits.'
};
