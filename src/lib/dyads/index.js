/* Registry of dyad paths. */

import knightAndChaplain     from './knight-and-chaplain.js';
import kaldoreiCircle        from './kaldorei-circle.js';
import forsakenCabal         from './forsaken-cabal.js';
import warsongBrothers       from './warsong-brothers.js';
import earthmothersChildren  from './earthmothers-children.js';

// NE × NE (7)
import moonlitPair           from './moonlit-pair.js';
import watchbladeAndGrove    from './watchblade-and-grove.js';
import saberSworn            from './saber-sworn.js';
import watchAndMoonCleric    from './watch-and-moon-cleric.js';
import twinQuivers           from './twin-quivers.js';
import catAndBear            from './cat-and-bear.js';
import moonMarkedAndSister   from './moon-marked-and-sister.js';

// Human × Human (9)
import confessorAndKnife     from './confessor-and-knife.js';
import cathedralScholars     from './cathedral-scholars.js';
import captainAndScout       from './captain-and-scout.js';
import footmanAndArchivist   from './footman-and-archivist.js';
import brotherMarshals       from './brother-marshals.js';
import soldierAndSister      from './soldier-and-sister.js';
import lionAndSpellweaver    from './lion-and-spellweaver.js';
import knightAndShadow       from './knight-and-shadow.js';
import twoCaptains           from './two-captains.js';

// Human × NE (5)
import confessorAndSentinel  from './confessor-and-sentinel.js';
import lionAndGrove          from './lion-and-grove.js';
import lionAndBow            from './lion-and-bow.js';
import footmanAndMoonCleric  from './footman-and-moon-cleric.js';
import footmanAndGroveWard   from './footman-and-grove-ward.js';

// Dwarf × NE (4)
import riflemanAndGroveKin   from './rifleman-and-grove-kin.js';
import riflemanAndSentinel   from './rifleman-and-sentinel.js';
import hammerAndGroveKin     from './hammer-and-grove-kin.js';
import hammerAndSentinel     from './hammer-and-sentinel.js';

export const dyads = [
  // Original five
  knightAndChaplain,
  kaldoreiCircle,
  forsakenCabal,
  warsongBrothers,
  earthmothersChildren,

  // NE × NE
  moonlitPair,
  watchbladeAndGrove,
  saberSworn,
  watchAndMoonCleric,
  twinQuivers,
  catAndBear,
  moonMarkedAndSister,

  // Human × Human
  confessorAndKnife,
  cathedralScholars,
  captainAndScout,
  footmanAndArchivist,
  brotherMarshals,
  soldierAndSister,
  lionAndSpellweaver,
  knightAndShadow,
  twoCaptains,

  // Human × NE
  confessorAndSentinel,
  lionAndGrove,
  lionAndBow,
  footmanAndMoonCleric,
  footmanAndGroveWard,

  // Dwarf × NE
  riflemanAndGroveKin,
  riflemanAndSentinel,
  hammerAndGroveKin,
  hammerAndSentinel
];

export const dyadsBySlug = Object.fromEntries(dyads.map((d) => [d.slug, d]));
