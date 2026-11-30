/* Bazi (Four Pillars of Destiny). Year and month pillars follow the solar terms
   (the Sun's position, from the ephemeris); the day pillar follows the unbroken
   60-day cycle; the hour pillar follows the two-hour branches of local time. */
(function (global) {
  'use strict';
  const A = global.Astronomy, norm = global.AstroChart.norm;

  const STEMS = [
    {ch:'甲', py:'Jiǎ',  el:0, yang:true},  {ch:'乙', py:'Yǐ',   el:0, yang:false},
    {ch:'丙', py:'Bǐng', el:1, yang:true},  {ch:'丁', py:'Dīng', el:1, yang:false},
    {ch:'戊', py:'Wù',   el:2, yang:true},  {ch:'己', py:'Jǐ',   el:2, yang:false},
    {ch:'庚', py:'Gēng', el:3, yang:true},  {ch:'辛', py:'Xīn',  el:3, yang:false},
    {ch:'壬', py:'Rén',  el:4, yang:true},  {ch:'癸', py:'Guǐ',  el:4, yang:false}
  ];
  // main element and hidden stems (main qi first)
  const BRANCHES = [
    {ch:'子', py:'Zǐ',   animal:'Rat',     el:4, hidden:[9]},
    {ch:'丑', py:'Chǒu', animal:'Ox',      el:2, hidden:[5, 9, 7]},
    {ch:'寅', py:'Yín',  animal:'Tiger',   el:0, hidden:[0, 2, 4]},
    {ch:'卯', py:'Mǎo',  animal:'Rabbit',  el:0, hidden:[1]},
    {ch:'辰', py:'Chén', animal:'Dragon',  el:2, hidden:[4, 1, 9]},
    {ch:'巳', py:'Sì',   animal:'Snake',   el:1, hidden:[2, 4, 6]},
    {ch:'午', py:'Wǔ',   animal:'Horse',   el:1, hidden:[3, 5]},
    {ch:'未', py:'Wèi',  animal:'Goat',    el:2, hidden:[5, 3, 1]},
    {ch:'申', py:'Shēn', animal:'Monkey',  el:3, hidden:[6, 8, 4]},
    {ch:'酉', py:'Yǒu',  animal:'Rooster', el:3, hidden:[7]},
    {ch:'戌', py:'Xū',   animal:'Dog',     el:2, hidden:[4, 7, 3]},
    {ch:'亥', py:'Hài',  animal:'Pig',     el:4, hidden:[8, 0]}
  ];
  const ELEMENTS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  const TEN_GODS = [['Friend', 'Rob Wealth'], ['Eating God', 'Hurting Officer'], ['Indirect Wealth', 'Direct Wealth'],
                    ['Seven Killings', 'Direct Officer'], ['Indirect Resource', 'Direct Resource']];
  const DAY_MASTERS = [
    'The tall tree: upright, principled and growing steadily upward. Leads by example and keeps its word.',
    'Flowers and vines: graceful, adaptable and persistent. Finds a way around obstacles rather than through them.',
    'The sun: warm, generous and expressive. Shines on everyone and is hard to ignore.',
    'The candle flame: perceptive, gentle and quietly intense. Lights up what it focuses on.',
    'The mountain: stable, dependable and protective. Slow to move, and hard to shake.',
    'The garden soil: nurturing, practical and accommodating. Cultivates people and projects.',
    'Raw ore or the axe: decisive, direct and resilient. Values fairness and cuts to the point.',
    'Jewellery: refined, precise and sensitive. Values quality and is polished by pressure.',
    'The ocean or great river: expansive, resourceful and clever. Always moving, hard to contain.',
    'Rain and dew: intuitive, imaginative and quiet. Seeps into everything and nourishes it.'
  ];

  const sunLon = ms => A.SunPosition(A.MakeTime(new Date(ms))).elon;
  // instant near `guessMs` when the Sun reaches `target` degrees
  function sunAt(target, guessMs) {
    let t = guessMs;
    for (let i = 0; i < 20; i++) {
      const diff = ((target - sunLon(t) + 540) % 360) - 180;
      if (Math.abs(diff) < 1e-7) break;
      t += diff / 0.9856 * 86400000;
    }
    return t;
  }

  const cycleIndex = (s, b) => ((6 * s - 5 * b) % 60 + 60) % 60;           // position in the 60 jiazi
  const pillar = i => ({stem: ((i % 10) + 10) % 10, branch: ((i % 12) + 12) % 12, index: ((i % 60) + 60) % 60});
  const tenGod = (dm, s) => {
    const rel = (STEMS[s].el - STEMS[dm].el + 5) % 5;
    return TEN_GODS[rel][STEMS[s].yang === STEMS[dm].yang ? 0 : 1];
  };

  // equation of time, minutes (good to well under a minute)
  function equationOfTime(ms) {
    const d = new Date(ms), start = Date.UTC(d.getUTCFullYear(), 0, 0);
    const B = 2 * Math.PI * ((ms - start) / 86400000 - 81) / 364;
    return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  }

  /* opts: {utc, offsetMin, lon, timeKnown, trueSolar, ziAt23, sex: 'm'|'f'|''} */
  function compute(o) {
    const utcMs = o.utc.getTime();
    // the wall-clock time used for the day and hour pillars
    let localMs = utcMs + o.offsetMin * 60000, correction = 0;
    if (o.trueSolar && o.timeKnown) {
      correction = (o.lon * 4 - o.offsetMin) + equationOfTime(utcMs);   // minutes
      localMs = utcMs + (o.offsetMin + correction) * 60000;
    }
    const local = new Date(localMs);
    const h = local.getUTCHours();

    // year and month from the Sun's longitude at the actual instant
    const lam = sunLon(utcMs);
    const monthIdx = Math.floor(norm(lam - 315) / 30);                   // 0 = Tiger month, starting at Lichun
    let year = new Date(utcMs + 8 * 3600000).getUTCFullYear();           // calendar year in China
    if (monthIdx >= 10 && new Date(utcMs + 8 * 3600000).getUTCMonth() < 3) year -= 1;   // Jan before Lichun
    const yStem = ((year - 4) % 10 + 10) % 10, yBranch = ((year - 4) % 12 + 12) % 12;
    const mStem = ((yStem % 5) * 2 + 2 + monthIdx) % 10, mBranch = (monthIdx + 2) % 12;

    // day: count days from 1949-10-01, a Jiazi day
    let dayMs = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
    const lateZi = o.timeKnown && h === 23;
    if (lateZi && o.ziAt23) dayMs += 86400000;                           // day turns over at 23:00
    const dayNum = Math.round((dayMs - Date.UTC(1949, 9, 1)) / 86400000);
    const day = pillar(dayNum);

    let hour = null;
    if (o.timeKnown) {
      const hb = Math.floor((h + 1) / 2) % 12;
      // in the late-Zi school the day stays, but the hour takes the next day's stems
      const stemDay = lateZi && !o.ziAt23 ? (day.stem + 1) % 10 : day.stem;
      const hs = ((stemDay % 5) * 2 + hb) % 10;
      hour = pillar(cycleIndex(hs, hb));
    }
    const yearP = pillar(cycleIndex(yStem, yBranch)), monthP = pillar(cycleIndex(mStem, mBranch));

    const dm = day.stem;
    const pillars = [['Year', yearP], ['Month', monthP], ['Day', day], ['Hour', hour]].map(([name, p]) => p && Object.assign({name}, p, {
      stemGod: name === 'Day' ? 'Day Master' : tenGod(dm, p.stem),
      hidden: BRANCHES[p.branch].hidden.map(s => ({stem: s, god: tenGod(dm, s)}))
    }));

    // element balance: the eight visible characters, then hidden stems at reduced weight
    const visible = [0, 0, 0, 0, 0], withHidden = [0, 0, 0, 0, 0];
    pillars.filter(Boolean).forEach(p => {
      visible[STEMS[p.stem].el]++; visible[BRANCHES[p.branch].el]++;
      withHidden[STEMS[p.stem].el] += 1;
      BRANCHES[p.branch].hidden.forEach((s, i) => { withHidden[STEMS[s].el] += [1, 0.5, 0.3][i]; });
    });

    // luck pillars need the direction, which depends on sex and year polarity
    let luck = null;
    if (o.sex === 'm' || o.sex === 'f') {
      const forward = (STEMS[yStem].yang) === (o.sex === 'm');
      const boundary = forward ? norm(315 + 30 * (monthIdx + 1)) : norm(315 + 30 * monthIdx);
      const guess = utcMs + (forward ? norm(boundary - lam) : -norm(lam - boundary)) / 0.9856 * 86400000;
      const termMs = sunAt(boundary, guess);
      const days = Math.abs(termMs - utcMs) / 86400000;
      const startAge = days / 3;                                          // 3 days = 1 year
      const birthYear = new Date(utcMs + o.offsetMin * 60000).getUTCFullYear();
      luck = {forward, startAge, pillars: Array.from({length: 8}, (_, k) => {
        const p = pillar(monthP.index + (forward ? k + 1 : -(k + 1)));
        const age = startAge + 10 * k;
        return Object.assign(p, {age, year: birthYear + Math.floor(age), god: tenGod(dm, p.stem)});
      })};
    }

    return {pillars, dayMaster: dm, visible, withHidden, luck, correction, local, animal: BRANCHES[yBranch].animal,
      yearElement: ELEMENTS[STEMS[yStem].el], yearYang: STEMS[yStem].yang};
  }

  global.Bazi = {compute, STEMS, BRANCHES, ELEMENTS, DAY_MASTERS, tenGod, equationOfTime};
})(typeof window !== 'undefined' ? window : globalThis);
