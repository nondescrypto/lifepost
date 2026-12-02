/* Aspects between two charts. Transits: the sky at any moment against a birth chart,
   with tight orbs, since a transit is a passing contact. Synastry: two people's birth
   charts, with orbs between those of a transit and a single chart. */
(function (global) {
  'use strict';
  const C = global.AstroChart;
  const TRANSIT = {conjunction: 3, opposition: 3, square: 3, trine: 3, sextile: 2, quincunx: 1, small: 2};
  const SYNASTRY = {conjunction: 6, opposition: 6, square: 5, trine: 5, sextile: 4, quincunx: 2, small: 3};
  const minor = p => p.angle || p.key === 'node' || p.key === 'lilith';       // two of these together are left out
  const small = p => minor(p) || p.key === 'chiron';                          // tighter orbs
  const off = (a, b, angle) => Math.abs(Math.abs(((b - a + 540) % 360) - 180) - angle);

  // planets only: houses and angles belong to a place, the planets look the same from anywhere
  const sky = utc => C.compute({utc, lat: 0, lon: 0, timeKnown: false});

  // closest first; small = the widest orb for angles, node, Lilith and Chiron
  // maxOrb: the orb for a conjunction; the others keep their proportion to it
  function between(one, two, ORB, maxOrb = ORB.conjunction) {
    const scale = maxOrb / ORB.conjunction;
    const list = [];
    one.points.forEach(a => two.points.forEach(b => {
      if (minor(a) && minor(b) && !(a.key === 'asc' && b.key === 'asc')) return;
      for (const aspect of C.ASPECTS) {
        const orb = off(a.lon, b.lon, aspect.angle);
        if (orb <= scale * Math.min(ORB[aspect.key], small(a) || small(b) ? ORB.small : 9)) {
          list.push({a, b, aspect, orb, applying: off(C.norm(a.lon + (a.speed || 0) * .001), b.lon, aspect.angle) < orb});
          break;
        }
      }
    }));
    return list.sort((x, y) => x.orb - y.orb);
  }
  const toNatal = (now, natal, maxOrb) => between(now, natal, TRANSIT, maxOrb);      // a = transiting planet, b = birth chart
  const synastry = (one, two, maxOrb) => between(one, two, SYNASTRY, maxOrb);
  const houseOf = (lon, cusps) => cusps.findIndex((c, i) => C.norm(lon - c) < C.norm(cusps[(i + 1) % 12] - c)) + 1;

  global.Transits = {sky, toNatal, synastry, houseOf};
})(window);
