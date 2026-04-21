/* Registry of dyad paths. */

import knightAndChaplain  from './knight-and-chaplain.js';
import kaldoreiCircle     from './kaldorei-circle.js';
import forsakenCabal      from './forsaken-cabal.js';
import warsongBrothers    from './warsong-brothers.js';
import earthmothersChildren from './earthmothers-children.js';

export const dyads = [
  knightAndChaplain,
  kaldoreiCircle,
  forsakenCabal,
  warsongBrothers,
  earthmothersChildren
];

export const dyadsBySlug = Object.fromEntries(dyads.map((d) => [d.slug, d]));
