export function stub({ slug, name, epithet, faction, a, b, difficulty }) {
  return {
    slug, name, epithet, faction,
    summary: 'Content forthcoming.',
    tagline: 'Two characters, one story.',
    difficulty,
    characters: [ a, b ],
    overview: [ 'Pending scribal work.' ],
    synergy: 'Pending.',
    narrativeSpine: 'Pending.',
    howToPlay: 'Pending.',
    chapters: [
      {
        title: 'I — The Page is Blank',
        levels: '1–10',
        paragraphs: [ 'The ink has not yet dried on this bond.' ],
        callouts: []
      }
    ],
    endnote: 'Pending.'
  };
}
