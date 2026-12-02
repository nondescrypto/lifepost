/* Transits: the sky at any moment, and its aspects to a birth chart.
   Orbs are tighter than in a birth chart, since a transit is a passing contact. */
(function (global) {
  'use strict';
  const C = global.AstroChart;
  const ORB = {conjunction: 3, opposition: 3, square: 3, trine: 3, sextile: 2, quincunx: 1};
  const minor = p => p.angle || p.key === 'node' || p.key === 'lilith';       // two of these together are left out
  const small = p => minor(p) || p.key === 'chiron';                          // tighter orbs
  const off = (a, b, angle) => Math.abs(Math.abs(((b - a + 540) % 360) - 180) - angle);

  // planets only: houses and angles belong to a place, the planets look the same from anywhere
  const sky = utc => C.compute({utc, lat: 0, lon: 0, timeKnown: false});

  // a = transiting planet, b = point in the birth chart; closest first
  function toNatal(now, natal) {
    const list = [];
    now.points.forEach(a => natal.points.forEach(b => {
      if (minor(a) && minor(b)) return;
      for (const aspect of C.ASPECTS) {
        const orb = off(a.lon, b.lon, aspect.angle);
        if (orb <= Math.min(ORB[aspect.key], small(a) || small(b) ? 2 : 3)) {
          list.push({a, b, aspect, orb, applying: off(C.norm(a.lon + a.speed * .001), b.lon, aspect.angle) < orb});
          break;
        }
      }
    }));
    return list.sort((x, y) => x.orb - y.orb);
  }
  const houseOf = (lon, cusps) => cusps.findIndex((c, i) => C.norm(lon - c) < C.norm(cusps[(i + 1) % 12] - c)) + 1;

  global.Transits = {sky, toNatal, houseOf};
})(window);
