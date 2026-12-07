/* Birth chart calculations.
   Planet positions come from astronomy-engine (infra/lib/astronomy-engine-*.min.js),
   a VSOP87/ELP-based ephemeris that runs in the browser; everything else here
   (angles, houses, nodes, Lilith, aspects, time zones) is computed locally.
   Longitudes are tropical, measured on the true ecliptic of date. */
(function (global) {
  'use strict';
  const A = global.Astronomy;
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const norm = x => ((x % 360) + 360) % 360;
  const sin = x => Math.sin(x * D2R), cos = x => Math.cos(x * D2R), tan = x => Math.tan(x * D2R);
  const asin = x => Math.asin(Math.max(-1, Math.min(1, x))) * R2D;
  const atan2 = (y, x) => Math.atan2(y, x) * R2D;

  const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
  const ELEMENTS = ['Fire','Earth','Air','Water'];
  const MODES = ['Cardinal','Fixed','Mutable'];

  const BODIES = [
    {key:'sun',     name:'Sun',        glyph:'☉'},
    {key:'moon',    name:'Moon',       glyph:'☽'},
    {key:'mercury', name:'Mercury',    glyph:'☿', body:'Mercury'},
    {key:'venus',   name:'Venus',      glyph:'♀', body:'Venus'},
    {key:'mars',    name:'Mars',       glyph:'♂', body:'Mars'},
    {key:'jupiter', name:'Jupiter',    glyph:'♃', body:'Jupiter'},
    {key:'saturn',  name:'Saturn',     glyph:'♄', body:'Saturn'},
    {key:'uranus',  name:'Uranus',     glyph:'♅', body:'Uranus'},
    {key:'neptune', name:'Neptune',    glyph:'♆', body:'Neptune'},
    {key:'pluto',   name:'Pluto',      glyph:'♇', body:'Pluto'},
    {key:'chiron',  name:'Chiron',     glyph:'⚷'},     // needs chiron.js
    {key:'node',    name:'North Node', glyph:'☊'},
    {key:'lilith',  name:'Lilith',     glyph:'⚸'}
  ];

  const ASPECTS = [
    {key:'conjunction', name:'Conjunction', angle:0,   orb:8, glyph:'☌', kind:'neutral'},
    {key:'opposition',  name:'Opposition',  angle:180, orb:8, glyph:'☍', kind:'hard'},
    {key:'trine',       name:'Trine',       angle:120, orb:7, glyph:'△', kind:'soft'},
    {key:'square',      name:'Square',      angle:90,  orb:7, glyph:'□', kind:'hard'},
    {key:'sextile',     name:'Sextile',     angle:60,  orb:5, glyph:'⚹', kind:'soft'},
    {key:'quincunx',    name:'Quincunx',    angle:150, orb:3, glyph:'⚻', kind:'minor'}
  ];

  /* ---------- planets ---------- */
  function lunarArgs(T) {            // Meeus, Astronomical Algorithms ch. 47
    return {
      D:  297.8501921 + 445267.1114034 * T - 0.0018819 * T*T + T*T*T / 545868 - T*T*T*T / 113065000,
      M:  357.5291092 + 35999.0502909 * T - 0.0001536 * T*T + T*T*T / 24490000,
      Mp: 134.9633964 + 477198.8675055 * T + 0.0087414 * T*T + T*T*T / 69699 - T*T*T*T / 14712000,
      F:  93.2720950 + 483202.0175233 * T - 0.0036539 * T*T - T*T*T / 3526000 + T*T*T*T / 863310000
    };
  }
  function longitudeOf(b, time) {
    const T = time.tt / 36525;
    switch (b.key) {
      case 'sun':  return A.SunPosition(time).elon;
      case 'moon': return A.EclipticGeoMoon(time).lon;
      case 'chiron': return global.Chiron.lon(time);
      case 'node': {                 // true node (Meeus ch. 47)
        const {D, M, Mp, F} = lunarArgs(T);
        const mean = 125.0445479 - 1934.1362891 * T + 0.0020754 * T*T + T*T*T / 467441 - T*T*T*T / 60616000;
        return norm(mean - 1.4979 * sin(2*D - 2*F) - 0.1500 * sin(M) + 0.1226 * sin(2*D) + 0.1176 * sin(2*F) - 0.0801 * sin(2*Mp - 2*F));
      }
      case 'lilith':                 // mean lunar apogee (Black Moon Lilith)
        return norm(83.3532465 + 4069.0137287 * T - 0.0103200 * T*T - T*T*T / 80053 + T*T*T*T / 18999000 + 180);
      default:
        return A.Ecliptic(A.GeoVector(A.Body[b.body], time, true)).elon;
    }
  }

  /* ---------- angles and houses ---------- */
  // Ecliptic degree rising on the eastern horizon when the RAMC is `ramc`.
  function ascendant(ramc, lat, eps) {
    return norm(atan2(cos(ramc), -(sin(ramc) * cos(eps) + tan(lat) * sin(eps))));
  }
  // The Vertex: where the prime vertical meets the ecliptic in the west, found as the "ascendant"
  // of the opposite meridian at the co-latitude (as in the Swiss Ephemeris). In the tropics it can fall in the east.
  function vertex(ramc, lat, eps) {
    return ascendant(ramc + 180, lat >= 0 ? 90 - lat : -90 - lat, eps);
  }
  function midheaven(ramc, eps) { return norm(atan2(sin(ramc), cos(ramc) * cos(eps))); }
  const raToLon = (ra, eps) => norm(atan2(sin(ra), cos(ra) * cos(eps)));
  const decOf = (lon, eps) => asin(sin(eps) * sin(lon));

  function placidus(ramc, lat, eps) {
    // Cusps 11, 12, 2, 3 trisect each point's own diurnal / nocturnal semi-arc.
    const spec = {11: [30, 1/3], 12: [60, 2/3], 2: [120, 2/3], 3: [150, 1/3]};
    const out = {};
    for (const h of [11, 12, 2, 3]) {
      const [base, k] = spec[h];
      let lon = raToLon(ramc + base, eps);
      for (let i = 0; i < 60; i++) {
        const x = tan(lat) * tan(decOf(lon, eps));
        if (Math.abs(x) >= 1) return null;            // polar latitudes: no Placidus solution
        const ad = asin(x);
        const ra = h > 10 ? ramc + k * (90 + ad) : ramc + 180 - k * (90 - ad);
        const next = raToLon(ra, eps);
        if (Math.abs(((next - lon + 540) % 360) - 180) < 1e-7) { lon = next; break; }
        lon = next;
      }
      out[h] = lon;
    }
    return out;
  }
  function koch(ramc, lat, eps, mc) {
    const x = tan(lat) * tan(decOf(mc, eps));
    if (Math.abs(x) >= 1) return null;
    const ad3 = asin(x) / 3;
    // each cusp is the degree rising at the given oblique ascension
    const rising = oa => ascendant(oa - 90, lat, eps);
    return {11: rising(ramc + 30 - 2*ad3), 12: rising(ramc + 60 - ad3), 2: rising(ramc + 120 + ad3), 3: rising(ramc + 150 + 2*ad3)};
  }
  function porphyry(asc, mc) {
    const a = norm(asc - mc), b = norm(mc + 180 - asc);
    return {11: norm(mc + a/3), 12: norm(mc + 2*a/3), 2: norm(asc + b/3), 3: norm(asc + 2*b/3)};
  }

  function houses(system, ramc, lat, eps, asc, mc) {
    if (system === 'whole') { const s = Math.floor(asc / 30) * 30; return {system, cusps: Array.from({length: 12}, (_, i) => norm(s + 30 * i))}; }
    if (system === 'equal') return {system, cusps: Array.from({length: 12}, (_, i) => norm(asc + 30 * i))};
    let q = system === 'placidus' ? placidus(ramc, lat, eps) : system === 'koch' ? koch(ramc, lat, eps, mc) : porphyry(asc, mc);
    let used = system, note = '';
    if (!q) { q = porphyry(asc, mc); used = 'porphyry'; note = 'Placidus and Koch houses cannot be drawn this close to the poles, so Porphyry houses are shown.'; }
    const c = [];
    c[0] = asc; c[1] = q[2]; c[2] = q[3]; c[3] = norm(mc + 180);
    c[4] = norm(q[11] + 180); c[5] = norm(q[12] + 180); c[6] = norm(asc + 180);
    c[7] = norm(q[2] + 180); c[8] = norm(q[3] + 180); c[9] = mc; c[10] = q[11]; c[11] = q[12];
    return {system: used, cusps: c, note};
  }
  function houseOf(lon, cusps) {
    for (let i = 0; i < 12; i++) {
      const a = cusps[i], b = cusps[(i + 1) % 12];
      if (norm(lon - a) < norm(b - a)) return i + 1;
    }
    return 12;
  }

  /* ---------- time zones ---------- */
  // Offset (minutes east of UTC) that an IANA zone used at a UTC instant;
  // the browser's tz database carries the historical rules, DST included.
  function zoneOffset(tz, utcMs) {
    const parts = new Intl.DateTimeFormat('en-US', {timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric',
      day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric'}).formatToParts(new Date(utcMs));
    const v = Object.fromEntries(parts.map(p => [p.type, +p.value]));
    const asUtc = Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute, v.second);
    return Math.round((asUtc - Math.floor(utcMs / 1000) * 1000) / 60000);
  }
  function localToUtc(y, mo, d, h, mi, tz) {
    const wall = Date.UTC(y, mo - 1, d, h, mi);
    let off = zoneOffset(tz, wall);
    let t = wall - off * 60000;
    const off2 = zoneOffset(tz, t);
    if (off2 !== off) { off = off2; t = wall - off * 60000; }
    return {utc: new Date(t), offset: off};
  }

  /* ---------- the chart ---------- */
  function signOf(lon) {
    const s = Math.floor(norm(lon) / 30);
    return {index: s, name: SIGNS[s], element: ELEMENTS[s % 4], mode: MODES[s % 3], deg: norm(lon) - 30 * s};
  }

  function compute({utc, lat, lon, houseSystem = 'placidus', timeKnown = true, orb = 8}) {
    const time = A.MakeTime(utc);
    const later = A.MakeTime(new Date(utc.getTime() + 86400000));
    const points = BODIES.filter(b => b.key !== 'chiron' || global.Chiron).map(b => {
      const l = longitudeOf(b, time);
      const speed = ((longitudeOf(b, later) - l + 540) % 360) - 180;   // degrees per day
      return Object.assign({}, b, {lon: l, speed, retro: speed < 0 && b.key !== 'node' && b.key !== 'lilith', sign: signOf(l)});
    });
    const chart = {utc, lat, lon, timeKnown, points, angles: null, houses: null};

    if (timeKnown) {
      const eps = A.e_tilt(time).tobl;
      const ramc = norm(A.SiderealTime(time) * 15 + lon);
      const asc = ascendant(ramc, lat, eps), mc = midheaven(ramc, eps);
      const vx = vertex(ramc, lat, eps);
      chart.angles = {asc, mc, dsc: norm(asc + 180), ic: norm(mc + 180), vx, ramc, eps};
      chart.houses = houses(houseSystem, ramc, lat, eps, asc, mc);
      points.forEach(p => { p.house = houseOf(p.lon, chart.houses.cusps); });
      points.push({key: 'asc', name: 'Ascendant', glyph: 'AC', lon: asc, sign: signOf(asc), angle: true},
                  {key: 'mc',  name: 'Midheaven', glyph: 'MC', lon: mc,  sign: signOf(mc),  angle: true},
                  {key: 'vertex', name: 'Vertex', glyph: 'Vx', lon: vx, sign: signOf(vx), angle: true, house: houseOf(vx, chart.houses.cusps)});
    }
    chart.aspects = aspects(points, orb);
    return chart;
  }

  // maxOrb is the orb for a conjunction between planets; every other orb keeps its proportion to it
  function aspects(points, maxOrb = 8) {
    const list = [];
    const small = p => p.angle || ['node', 'lilith', 'chiron'].includes(p.key);       // tighter orbs
    const luminary = p => p.key === 'sun' || p.key === 'moon';
    for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
      const a = points[i], b = points[j];
      if (a.angle && b.angle) continue;
      if ((a.key === 'node' && b.key === 'lilith') || (a.key === 'lilith' && b.key === 'node')) continue;
      const sep = Math.abs(((b.lon - a.lon + 540) % 360) - 180);
      for (const asp of ASPECTS) {
        const orb = (asp.orb + (luminary(a) || luminary(b) ? 2 : 0) - (small(a) || small(b) ? 3 : 0)) * maxOrb / 8;
        const diff = Math.abs(sep - asp.angle);
        if (diff <= orb) { list.push({a, b, aspect: asp, orb: diff}); break; }
      }
    }
    return list;
  }

  function fmtDeg(x, withSec) {
    const totalSec = Math.round(x * 3600);
    let d = Math.floor(totalSec / 3600), m = Math.floor((totalSec % 3600) / 60), s = totalSec % 60;
    return withSec ? `${d}°${String(m).padStart(2, '0')}′${String(s).padStart(2, '0')}″` : `${d}°${String(m).padStart(2, '0')}′`;
  }
  function fmtPos(lon) {         // e.g. 14°07′ in sign; never shows 30°00′
    const totalMin = Math.floor(norm(lon) * 60);
    const s = Math.floor(totalMin / 1800), rest = totalMin - s * 1800;
    return {sign: s, text: `${Math.floor(rest / 60)}°${String(rest % 60).padStart(2, '0')}′`};
  }

  global.AstroChart = {compute, aspects, localToUtc, zoneOffset, signOf, fmtDeg, fmtPos, norm, SIGNS, ELEMENTS, MODES, BODIES, ASPECTS,
    _internal: {ascendant, vertex, midheaven, placidus, koch, porphyry, houses, longitudeOf}};
})(typeof window !== 'undefined' ? window : globalThis);
