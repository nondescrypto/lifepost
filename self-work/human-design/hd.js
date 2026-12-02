/* Human Design calculations, built on the astrology ephemeris (chart.js).
   Personality = the moment of birth. Design = the moment the Sun stood 88° of
   arc earlier (about 88 days before birth). Each of the 13 positions in both
   charts maps onto one of the 64 gates of the Rave Mandala. */
(function (global) {
  'use strict';
  const A = global.Astronomy, AC = global.AstroChart;
  const norm = AC.norm;

  // Gate order around the wheel, starting at 2°00' Aquarius (302° tropical).
  const WHEEL_START = 302, GATE_ARC = 360 / 64, LINE_ARC = GATE_ARC / 6;
  const GATE_ORDER = [41,19,13,49,30,55,37,63,22,36,25,17,21,51,42,3,27,24,2,23,8,20,16,35,45,12,15,52,39,53,62,56,
                      31,33,7,4,29,59,40,64,47,6,46,18,48,57,32,50,28,44,1,43,14,34,9,5,26,11,10,58,38,54,61,60];

  const CENTERS = {
    head:   {name: 'Head',         gates: [64, 61, 63]},
    ajna:   {name: 'Ajna',         gates: [47, 24, 4, 17, 43, 11]},
    throat: {name: 'Throat',       gates: [62, 23, 56, 35, 12, 45, 33, 8, 31, 20, 16]},
    g:      {name: 'G',            gates: [1, 13, 25, 46, 2, 15, 10, 7]},
    heart:  {name: 'Heart',        gates: [21, 40, 26, 51]},
    spleen: {name: 'Spleen',       gates: [48, 57, 44, 50, 32, 28, 18]},
    sacral: {name: 'Sacral',       gates: [5, 14, 29, 59, 9, 3, 42, 27, 34]},
    solar:  {name: 'Solar Plexus', gates: [36, 22, 37, 6, 49, 55, 30]},
    root:   {name: 'Root',         gates: [53, 60, 52, 19, 39, 41, 58, 38, 54]}
  };
  const CENTER_OF = {};
  for (const [k, c] of Object.entries(CENTERS)) c.gates.forEach(g => { CENTER_OF[g] = k; });

  const CHANNELS = [[1,8],[2,14],[3,60],[4,63],[5,15],[6,59],[7,31],[9,52],[10,20],[10,34],[10,57],[11,56],[12,22],[13,33],
    [16,48],[17,62],[18,58],[19,49],[20,34],[20,57],[21,45],[23,43],[24,61],[25,51],[26,44],[27,50],[28,38],[29,46],[30,41],
    [32,54],[34,57],[35,36],[37,40],[39,55],[42,53],[47,64]];

  const MOTORS = ['sacral', 'heart', 'solar', 'root'];

  // The 13 activations, in the order a bodygraph lists them.
  const POINTS = [
    {key: 'sun', name: 'Sun', glyph: '☉'}, {key: 'earth', name: 'Earth', glyph: '⊕'},
    {key: 'node', name: 'North Node', glyph: '☊'}, {key: 'snode', name: 'South Node', glyph: '☋'},
    {key: 'moon', name: 'Moon', glyph: '☽'}, {key: 'mercury', name: 'Mercury', glyph: '☿'},
    {key: 'venus', name: 'Venus', glyph: '♀'}, {key: 'mars', name: 'Mars', glyph: '♂'},
    {key: 'jupiter', name: 'Jupiter', glyph: '♃'}, {key: 'saturn', name: 'Saturn', glyph: '♄'},
    {key: 'uranus', name: 'Uranus', glyph: '♅'}, {key: 'neptune', name: 'Neptune', glyph: '♆'},
    {key: 'pluto', name: 'Pluto', glyph: '♇'}
  ];

  function gateOf(lon) {
    const x = norm(lon - WHEEL_START);
    const i = Math.floor(x / GATE_ARC);
    return {gate: GATE_ORDER[i], line: Math.floor((x - i * GATE_ARC) / LINE_ARC) + 1};
  }

  const sunLon = date => A.SunPosition(A.MakeTime(date)).elon;

  // The instant before birth when the Sun was exactly 88° behind its birth position.
  function designDate(birth) {
    const target = norm(sunLon(birth) - 88);
    let t = birth.getTime() - 88 * 1.0146 * 86400000;      // the Sun moves a little under 1° a day
    for (let i = 0; i < 20; i++) {
      const diff = ((target - sunLon(new Date(t)) + 540) % 360) - 180;
      if (Math.abs(diff) < 1e-7) break;
      t += diff / 0.9856 * 86400000;
    }
    return new Date(t);
  }

  function activations(date) {
    const time = A.MakeTime(date);
    const lon = {};
    AC.BODIES.forEach(b => { if (b.key !== 'lilith' && b.key !== 'chiron') lon[b.key] = AC._internal.longitudeOf(b, time); });
    lon.earth = norm(lon.sun + 180);
    lon.snode = norm(lon.node + 180);
    return POINTS.map(p => Object.assign({}, p, {lon: lon[p.key]}, gateOf(lon[p.key])));
  }

  function compute(birthUtc) {
    const design = designDate(birthUtc);
    const pers = activations(birthUtc), des = activations(design);

    // which gates are switched on, and by which side
    const gates = {};
    const mark = (list, side) => list.forEach(a => { (gates[a.gate] = gates[a.gate] || {p: false, d: false})[side] = true; });
    mark(pers, 'p'); mark(des, 'd');

    const channels = CHANNELS.filter(([a, b]) => gates[a] && gates[b])
      .map(([a, b]) => ({gates: [a, b], centers: [CENTER_OF[a], CENTER_OF[b]]}));
    const defined = new Set(channels.flatMap(c => c.centers));

    // connected groups of defined centres
    const adj = {};
    channels.forEach(({centers: [x, y]}) => { (adj[x] = adj[x] || new Set()).add(y); (adj[y] = adj[y] || new Set()).add(x); });
    const reach = start => { const seen = new Set([start]), stack = [start];
      while (stack.length) for (const n of adj[stack.pop()] || []) if (!seen.has(n)) { seen.add(n); stack.push(n); }
      return seen; };
    const groups = [], seen = new Set();
    defined.forEach(c => { if (!seen.has(c)) { const g = reach(c); g.forEach(x => seen.add(x)); groups.push(g); } });

    const throatGroup = defined.has('throat') ? reach('throat') : new Set();
    const motorToThroat = MOTORS.some(m => throatGroup.has(m));
    const sacral = defined.has('sacral');

    let type;
    if (!defined.size) type = 'Reflector';
    else if (sacral) type = motorToThroat ? 'Manifesting Generator' : 'Generator';
    else type = motorToThroat ? 'Manifestor' : 'Projector';

    const STRATEGY = {'Generator': 'To respond', 'Manifesting Generator': 'To respond, then inform',
      'Manifestor': 'To inform', 'Projector': 'Wait for the invitation', 'Reflector': 'Wait a lunar cycle'};
    const SIGNATURE = {'Generator': ['Satisfaction', 'Frustration'], 'Manifesting Generator': ['Satisfaction', 'Frustration and anger'],
      'Manifestor': ['Peace', 'Anger'], 'Projector': ['Success', 'Bitterness'], 'Reflector': ['Surprise', 'Disappointment']};

    const has = (a, b) => channels.some(c => c.gates.includes(a) && c.gates.includes(b));
    let authority;
    if (type === 'Reflector') authority = 'Lunar';
    else if (defined.has('solar')) authority = 'Emotional (Solar Plexus)';
    else if (sacral) authority = 'Sacral';
    else if (defined.has('spleen')) authority = 'Splenic';
    else if (defined.has('heart')) authority = has(21, 45) ? 'Ego Manifested' : 'Ego Projected';
    else if (defined.has('g') && throatGroup.has('g')) authority = 'Self-Projected';
    else authority = 'Mental (none inner)';

    const DEF = ['None', 'Single Definition', 'Split Definition', 'Triple Split Definition', 'Quadruple Split Definition'];
    const pSun = pers[0], dSun = des[0];
    const profile = `${pSun.line}/${dSun.line}`;
    const angle = {'1/3': 'Right Angle', '1/4': 'Right Angle', '2/4': 'Right Angle', '2/5': 'Right Angle', '3/5': 'Right Angle',
      '3/6': 'Right Angle', '4/6': 'Right Angle', '4/1': 'Juxtaposition', '5/1': 'Left Angle', '5/2': 'Left Angle',
      '6/2': 'Left Angle', '6/3': 'Left Angle'}[profile] || '';

    return {birth: birthUtc, design, personality: pers, designActs: des, gates, channels, defined, type,
      strategy: STRATEGY[type], signature: SIGNATURE[type], authority, profile,
      definition: DEF[Math.min(groups.length, 4)],
      cross: {angle, gates: [pSun.gate, pers[1].gate, dSun.gate, des[1].gate]}};
  }

  global.HumanDesign = {compute, gateOf, designDate, CENTERS, CENTER_OF, CHANNELS, POINTS, GATE_ORDER};
})(typeof window !== 'undefined' ? window : globalThis);
