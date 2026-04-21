export default {
  slug: 'knight-and-shadow',
  name: 'The Knight and the Shadow',
  epithet: 'Paladin and Rogue',
  faction: 'alliance',
  summary: 'A Silver Hand paladin and a SI:7 rogue — partners on a Crown commission that sends them into places the paladin is not supposed to see and the rogue is not supposed to be seen in.',
  tagline: 'The Light goes in through the front. The knife goes in through the back. Same errand.',
  difficulty: 3,
  characters: [
    { role: 'The Knight', name: 'Sir Cadric Lionmark', epithet: 'Silver Hand', race: 'Human', gender: 'Male', class: 'Paladin', role_spec: 'Protection → Retribution open-world', professions: 'Mining / Blacksmithing', temperament: 'Dutiful, quiet, slow to reprimand.' },
    { role: 'The Shadow', name: 'Ysabel Thorne', epithet: 'SI:7 Scout', race: 'Human', gender: 'Female', class: 'Rogue', role_spec: 'Combat Swords + Imp Sap', professions: 'Engineering / Mining', temperament: 'Clipped, dry, allergic to sermons.' }
  ],
  overview: [
    'Mathias Shaw paired them on a Scarlet Crusade double-agent case at 28 and the pairing became permanent. Cadric does the public audience work; Ysabel does the quiet work. They trust each other more than either trusts Shaw.',
    'The dyad is <strong>front-and-back of the same errand</strong>. The knight is the audience; the rogue is the knife. Play them as old soldiers who do not quite forgive each other for the jobs they have done.'
  ],
  synergy: '<strong>Sap + Hand of Protection</strong>: she opens, he takes the focus, she re-vanishes. <strong>Blessing of Kings</strong> + <strong>Adrenaline Rush</strong> is a boss-opener. <strong>Divine Shield</strong> is her ejector-seat when things go wrong. At 40 both mount: Cadric on Warhorse, Ysabel on a stabled grey.',
  narrativeSpine: 'They run Scarlet cells in Tirisfal (Horde-adjacent), Scholomance under Argent Dawn cover, and Balnazzar\'s puppet at Strat Live. They argue about when the Light is being instrumentalised; Cadric thinks it is not; Ysabel reminds him.',
  howToPlay: 'He calls her <em>Madam Thorne</em> in public and <em>Ysabel</em> in private. She calls him <em>Sir Lionmark</em> in public and <em>Cadric</em> in private. Before any dungeon: he Blesses her weapon; she checks his saddle strap.',
  chapters: [
    { title: 'I — The Commission', levels: '1–14', paragraphs: ['Stormwind. The Cathedral and the SI:7 briefing-room. Two trainings, no overlap until Mathias signs the Scarlet double-agent case.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Deadmines</em>', '<em>Poisons</em> trainer (her)', '<em>Verigan\'s Fist</em> (him)'] }] },
    { title: 'II — The Scarlet Case', levels: '14–28', paragraphs: ['SM Cathedral run with the group. She Saps Mograine\'s attendant; he smites Mograine. The double-agent is flipped.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Verigan\'s Fist</strong>', '<strong>Shadowcraft</strong> pieces (later)', '<strong>Phantom Blade</strong>'] }] },
    { title: 'III — The Argent Work', levels: '28–48', paragraphs: ['Plaguelands. Scholomance. The Blood of Innocents chain. Ysabel unlocks the doors Cadric cannot bless open.'], callouts: [{ type: 'quest', heading: 'Shared', items: ['<em>Argent Dawn</em> rep', '<em>Scholomance</em>', '<em>Baron 45-minute run</em>'] }] },
    { title: 'IV — Blackrock', levels: '48–60', paragraphs: ['UBRS, Rend Blackhand. At 60 Cadric has the Charger; Ysabel has a Shadowcraft full-set. Mathias signs them both a commendation; neither of them cares.'], callouts: [{ type: 'gear', heading: 'Relics', items: ['<strong>Charger</strong>', '<strong>Shadowcraft</strong> full', '<strong>Dal\'Rend\'s Sacred Charge</strong>'] }] }
  ],
  endnote: 'The commendation is in a drawer. They do not frame them. The drawer is in Cadric\'s Mage Quarter apartment because Ysabel does not have one.'
};
