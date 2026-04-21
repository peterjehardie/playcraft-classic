/* Stub factory — produces a valid path object so the site compiles
   while subagents fill in the real content. */

export function stub({ slug, name, epithet, faction, race, gender, cls, role, professions, difficulty, tone }) {
  return {
    slug,
    name,
    epithet,
    faction,
    summary: 'Content forthcoming. This life has been drafted and is being transcribed by a scribe.',
    tagline: 'A life for the traveller who would rather walk than run.',
    dossier: {
      race,
      gender,
      class: cls,
      role,
      professions,
      difficulty,
      tone
    },
    overview: [ 'The scribe is still at the desk. Return anon.' ],
    howToPlay: 'Pending.',
    chapters: [
      {
        title: 'I — The Page is Blank',
        levels: '1–10',
        paragraphs: [ 'The ink has not yet dried on this life.' ],
        callouts: []
      }
    ],
    endnote: 'Pending.'
  };
}
