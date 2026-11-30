/* Vedic (Jyotish) chart: sidereal positions with the Lahiri (Chitrapaksha) ayanamsa,
   whole-sign houses, mean Rahu/Ketu, nakshatras, navamsa (D9) and Vimshottari dashas.
   Builds on chart.js for the tropical positions and the ascendant. */
(function (global) {
  'use strict';
  const A = global.Astronomy, AC = global.AstroChart, norm = AC.norm;

  const RASHI = ['Mesha','Vrishabha','Mithuna','Karka','Simha','Kanya','Tula','Vrishchika','Dhanu','Makara','Kumbha','Meena'];
  const NAKSHATRAS = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha',
    'Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha',
    'Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
  const DASHA = [['Ketu',7],['Venus',20],['Sun',6],['Moon',10],['Mars',7],['Rahu',18],['Jupiter',16],['Saturn',19],['Mercury',17]];
  const NAK_ARC = 360 / 27, PADA_ARC = NAK_ARC / 4, YEAR_MS = 365.2425 * 86400000;

  const GRAHAS = [
    {key:'sun', name:'Sun', short:'Su', sanskrit:'Surya'}, {key:'moon', name:'Moon', short:'Mo', sanskrit:'Chandra'},
    {key:'mars', name:'Mars', short:'Ma', sanskrit:'Mangala'}, {key:'mercury', name:'Mercury', short:'Me', sanskrit:'Budha'},
    {key:'jupiter', name:'Jupiter', short:'Ju', sanskrit:'Guru'}, {key:'venus', name:'Venus', short:'Ve', sanskrit:'Shukra'},
    {key:'saturn', name:'Saturn', short:'Sa', sanskrit:'Shani'}, {key:'rahu', name:'Rahu', short:'Ra', sanskrit:'Rahu'},
    {key:'ketu', name:'Ketu', short:'Ke', sanskrit:'Ketu'}
  ];
  // sign indices (0 = Aries): exaltation, debilitation, own signs
  const DIGNITY = {
    sun:{ex:0, deb:6, own:[4]}, moon:{ex:1, deb:7, own:[3]}, mars:{ex:9, deb:3, own:[0,7]}, mercury:{ex:5, deb:11, own:[2,5]},
    jupiter:{ex:3, deb:9, own:[8,11]}, venus:{ex:11, deb:5, own:[1,6]}, saturn:{ex:6, deb:0, own:[9,10]}
  };

  // Lahiri ayanamsa: 23°15'00.658" at 1956 Mar 21 (less nutation), carried forward by
  // general precession (IAU 2006), plus nutation in longitude for the true value.
  function ayanamsa(time) {
    const p = T => 5028.796195 * T + 1.1054348 * T * T;
    const T = time.tt / 36525, T0 = (2435553.5 - 2451545.0) / 36525;
    const mean = 23.250182778 - 0.004658035 + (p(T) - p(T0)) / 3600;
    return mean + A.e_tilt(time).dpsi / 3600;
  }
  function meanNode(time) {
    const T = time.tt / 36525;
    return norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T * T * T / 467441 - T * T * T * T / 60616000);
  }

  function nakshatraOf(lon) {
    const i = Math.floor(lon / NAK_ARC);
    return {index: i, name: NAKSHATRAS[i], pada: Math.floor((lon - i * NAK_ARC) / PADA_ARC) + 1, lord: DASHA[i % 9][0],
      fraction: (lon - i * NAK_ARC) / NAK_ARC};
  }
  const navamsaSign = lon => Math.floor(lon / (30 / 9)) % 12;

  function dignityOf(key, sign) {
    const d = DIGNITY[key];
    if (!d) return '';
    if (d.ex === sign) return 'Exalted';
    if (d.deb === sign) return 'Debilitated';
    if (d.own.includes(sign)) return 'Own sign';
    return '';
  }

  function dashas(moonLon, birth) {
    const nak = nakshatraOf(moonLon), start = nak.index % 9;
    const out = [];
    // the first period has already partly elapsed at birth
    let t = birth.getTime() - nak.fraction * DASHA[start][1] * YEAR_MS;
    for (let k = 0; k < 9; k++) {
      const [lord, years] = DASHA[(start + k) % 9];
      const s = t, e = t + years * YEAR_MS;
      const subs = [];
      let u = s;
      for (let j = 0; j < 9; j++) {
        const [sl, sy] = DASHA[(start + k + j) % 9];
        const len = years * sy / 120 * YEAR_MS;
        subs.push({lord: sl, start: new Date(u), end: new Date(u + len)});
        u += len;
      }
      out.push({lord, years, start: new Date(s), end: new Date(e), subs});
      t = e;
    }
    return out;
  }

  function compute(tropical) {
    const time = A.MakeTime(tropical.utc);
    const ayan = ayanamsa(time);
    const sid = lon => norm(lon - ayan);
    const trop = k => tropical.points.find(p => p.key === k);
    const rahu = sid(meanNode(time));

    const grahas = GRAHAS.map(g => {
      let lon, retro = false;
      if (g.key === 'rahu') { lon = rahu; retro = true; }
      else if (g.key === 'ketu') { lon = norm(rahu + 180); retro = true; }
      else { const p = trop(g.key); lon = sid(p.lon); retro = p.retro; }
      const sign = Math.floor(lon / 30);
      return Object.assign({}, g, {lon, sign, deg: lon - sign * 30, retro, nak: nakshatraOf(lon),
        navamsa: navamsaSign(lon), dignity: dignityOf(g.key, sign)});
    });

    let lagna = null;
    if (tropical.angles) {
      const lon = sid(tropical.angles.asc), sign = Math.floor(lon / 30);
      lagna = {lon, sign, deg: lon - sign * 30, nak: nakshatraOf(lon), navamsa: navamsaSign(lon)};
      grahas.forEach(g => { g.house = (g.sign - sign + 12) % 12 + 1; });
    }
    const moon = grahas[1];
    return {ayanamsa: ayan, grahas, lagna, dashas: dashas(moon.lon, tropical.utc), utc: tropical.utc};
  }

  global.Vedic = {compute, ayanamsa, nakshatraOf, RASHI, NAKSHATRAS, GRAHAS, DASHA};
})(typeof window !== 'undefined' ? window : globalThis);
