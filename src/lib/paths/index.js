/* Registry of solo paths — each entry imports the full sheet from its own file.
   The order here is the order they appear in the Solo Paths register. */

import stalwartFootman      from './stalwart-footman.js';
import wanderingSentinel    from './wandering-sentinel.js';
import forsakenApothecary   from './forsaken-apothecary.js';
import earthspeaker         from './earthspeaker.js';
import lightforged          from './lightforged.js';
import tricksterOfOrgrimmar from './trickster-of-orgrimmar.js';
import gnomishArchivist     from './gnomish-archivist.js';
import groveWalker          from './grove-walker.js';
import groveBrother         from './grove-brother.js';
import longVigil            from './long-vigil.js';
import moonMarked           from './moon-marked.js';
import candleOfTheCathedral from './candle-of-the-cathedral.js';
import lionOfStormwind      from './lion-of-stormwind.js';
import khazRifleman         from './khaz-rifleman.js';
import hammerThane          from './hammer-thane.js';

export const paths = [
  stalwartFootman,
  wanderingSentinel,
  forsakenApothecary,
  earthspeaker,
  lightforged,
  tricksterOfOrgrimmar,
  gnomishArchivist,
  groveWalker,
  groveBrother,
  longVigil,
  moonMarked,
  candleOfTheCathedral,
  lionOfStormwind,
  khazRifleman,
  hammerThane
];

export const pathsBySlug = Object.fromEntries(paths.map((p) => [p.slug, p]));
