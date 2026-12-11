/* System design for a place: look the place up, fill in its sun, wind, rain and winter cold from NASA POWER's
   25-year monthly averages (and, in the United States, the depth to water in nearby USGS wells), then size
   electricity, water, food and the home, and bring them together on one page.
   What leaves the browser: the typed name goes to Open-Meteo's place search; the chosen coordinates go to
   NASA POWER, and in the US to the USGS Water Data API. Everything typed stays in this browser. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id), KEY = 'system-design-place-1';
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const IDS = ['pl-ppl', 'en-sunavg', 'sd-sun', 'sd-panel', 'sd-days', 'en-wind', 'en-turb', 'en-hub', 'en-head', 'en-flow', 'en-fuel', 'en-price',
    'sy-lpd', 'sy-gl', 'sy-rain', 'sy-dry', 'wa-extra', 'we-type', 'we-depth', 'we-flow', 'we-pump', 'sy-m2',
    'sh-room', 'sh-kit', 'sh-live', 'sh-bath', 'sy-floors', 'sy-ins', 'sh-hdd'];
  const r = (v, n = 0) => isFinite(v) ? v.toLocaleString('en', {maximumFractionDigits: n, minimumFractionDigits: 0}) : '–';
  const r1 = v => r(v, v < 10 ? 1 : 0);
  const num = (id, d = 0) => { const e = $(id); const v = parseFloat(e && e.value); return isFinite(v) && v >= 0 ? v : d; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  // metric first, and imperial beside it, so anyone can read them
  const sq = m2 => `${r(m2)} m² (${r(m2 * 10.764)} ft²)`;
  const area = m2 => m2 >= 10000 ? `${r(m2 / 10000, 2)} hectares (${r(m2 / 4047, 1)} acres)` : m2 >= 2000 ? `${r(m2)} m² (${r(m2 / 4047, 2)} acres)` : sq(m2);
  const len = m => `${r(m)} m (${r(m * 3.281)} ft)`;
  const vol = m3 => `${r(m3, m3 < 10 ? 1 : 0)} m³ (${r(Math.round(m3 * 264.17 / 10) * 10)} gallons)`;
  const ha = h => `${r(h, 1)} ha (${r(h * 2.471, 1)} acres)`;

  /* ---------- what we keep ---------- */
  let st = {place: null, clim: null, wells: null, gas: {}, heat: {}};
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) { IDS.forEach(id => { if (s.v && s.v[id] != null && $(id)) $(id).value = s.v[id]; }); Object.assign(st, s.st || {}); }
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({v: Object.fromEntries(IDS.map(id => [id, $(id).value])), st})); } catch (e) {} };

  /* ---------- the place: search, then climate ---------- */
  const q = $('pl-q'), list = $('pl-list');
  let found = [], act = -1, timer = null, ctl = null;
  if (st.place) q.value = st.place.label;
  function showList() {
    list.innerHTML = found.map((p, i) => `<li role="option" aria-selected="${i === act}" data-i="${i}">${esc(p.name)}<small>${esc(p.region)}</small></li>`).join('');
    list.hidden = !found.length; q.setAttribute('aria-expanded', String(!!found.length));
  }
  const closeList = () => { found = []; act = -1; showList(); };
  async function search(text) {
    const m = text.match(/^\s*(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)\s*$/);           // "12.0, 79.8" works too
    if (m) { found = [{name: `${(+m[1]).toFixed(3)}, ${(+m[2]).toFixed(3)}`, region: 'Coordinates', lat: +m[1], lon: +m[2], cc: ''}]; act = 0; showList(); return; }
    if (ctl) ctl.abort(); ctl = new AbortController();
    try {
      const res = await fetch('https://geocoding-api.open-meteo.com/v1/search?count=8&language=en&format=json&name=' + encodeURIComponent(text), {signal: ctl.signal});
      const d = await res.json();
      found = (d.results || []).map(p => ({name: p.name, region: [p.admin1, p.country].filter(Boolean).join(', '), lat: p.latitude, lon: p.longitude, cc: p.country_code || ''}));
      act = found.length ? 0 : -1; showList();
    } catch (e) { if (e.name !== 'AbortError') { $('pl-sum').textContent = 'The place search could not be reached. Type coordinates, like 12.0, 79.8, or fill in the numbers below by hand.'; } }
  }
  q.addEventListener('input', () => { clearTimeout(timer); const t = q.value.trim(); if (t.length < 2) return closeList(); timer = setTimeout(() => search(t), 280); });
  q.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!found.length) return; e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % found.length; showList(); }
    else if (e.key === 'Enter') { e.preventDefault(); if (!list.hidden && found[act]) choose(found[act]); else if (pending) apply(); }
    else if (e.key === 'Escape') closeList();
  });
  list.addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li) { e.preventDefault(); choose(found[+li.dataset.i]); } });
  q.addEventListener('blur', () => setTimeout(closeList, 150));

  /* Choosing from the list only selects a place; Fill in (or Enter once chosen) looks up its climate and writes
     its numbers into every view, over whatever was there. Until then, nothing changes. */
  let pending = null;
  const go = $('pl-go');
  function choose(p) {
    closeList();
    pending = {label: p.region === 'Coordinates' ? p.name : `${p.name}, ${p.region}`, lat: p.lat, lon: p.lon, cc: p.cc};
    q.value = pending.label; go.disabled = false; go.classList.add('ready');
    $('pl-sum').innerHTML = `<b>${esc(pending.label)}</b>Press <i>Fill in from this place</i> to set its sun, wind, rain and winters in every view.`;
  }
  async function apply() {
    const p = pending || st.place; if (!p) return;
    pending = null; go.classList.remove('ready'); go.disabled = true; go.textContent = 'Filling in…';
    st.place = p; st.clim = null; st.wells = null;
    $('pl-sum').textContent = 'Looking up the climate…'; save();
    await climate(); wells(); calc();
    go.textContent = 'Fill in from this place'; go.disabled = false;
  }
  go.addEventListener('click', apply);
  async function climate() {
    const {lat, lon} = st.place;
    try {
      const url = `https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=ALLSKY_SFC_SW_DWN,WS10M,PRECTOTCORR,T2M&community=RE&longitude=${lon.toFixed(3)}&latitude=${lat.toFixed(3)}&format=JSON`;
      const d = await (await fetch(url)).json(), P = d.properties.parameter;
      const m = k => MON.map(x => P[k][x.toUpperCase()]);
      st.clim = {sun: m('ALLSKY_SFC_SW_DWN'), wind: m('WS10M'), rain: m('PRECTOTCORR'), temp: m('T2M'), range: (d.header && d.header.range) || ''};
      fill();
    } catch (e) { $('pl-sum').textContent = 'NASA&rsquo;s climate service could not be reached. The numbers below are typical ones: change them to suit your place.'.replace('&rsquo;', '’'); }
    save();
  }
  const climSum = c => {
    const mm = c.rain.map((x, i) => x * DAYS[i]), yr = mm.reduce((a, b) => a + b, 0);
    // heating degree days from monthly means, by Hitchin's formula, which counts the cold days hidden in a mild month's average
    // a heating season is the months whose average falls below 10 °C (50 °F): cold for long enough to need heat, not a cold night.
    // In those months, heating degree days count how far below about 15.5 °C the home would fall, by Hitchin's formula for monthly means.
    const cold = c.temp.map(x => x < 10);
    const hdd = c.temp.reduce((t, x, i) => { if (!cold[i]) return t; const d = 15.5 - x; return t + DAYS[i] * (Math.abs(d) < 1e-6 ? 1 / .71 : d / (1 - Math.exp(-.71 * d))); }, 0);
    const season = monthsText(cold);
    let dry = 0, run = 0; for (let i = 0; i < 24; i++) { run = mm[i % 12] < 30 ? run + 1 : 0; dry = Math.max(dry, Math.min(run, 12)); }
    const avg = a => a.reduce((x, y) => x + y, 0) / 12;
    return {mm, yr, hdd, season, nCold: cold.filter(Boolean).length, dry, sunAvg: avg(c.sun), sunMin: Math.min(...c.sun), wind: avg(c.wind), tMin: Math.min(...c.temp), tMax: Math.max(...c.temp)};
  };
  // the cold months as a span: "Dec–Feb", wrapping round the year end, or a list if they are broken
  function monthsText(on) {
    if (!on.some(Boolean)) return '';
    if (on.every(Boolean)) return 'all year';
    const start = on.findIndex((x, i) => x && !on[(i + 11) % 12]), runs = [];
    for (let k = 0, i = start; k < 12; k++, i = (i + 1) % 12) {
      if (on[i] && !on[(i + 11) % 12]) runs.push([i, i]); else if (on[i]) runs[runs.length - 1][1] = i;
    }
    return runs.map(([a, b]) => a === b ? MON[a] : MON[a] + '–' + MON[b]).join(', ');
  }
  const F = c => Math.round(c * 9 / 5 + 32);
  function fill() {                                          // a new place overwrites the climate numbers; they stay editable
    const c = climSum(st.clim);
    $('en-sunavg').value = c.sunAvg.toFixed(1); $('sd-sun').value = c.sunMin.toFixed(1); $('en-wind').value = c.wind.toFixed(1);
    $('sy-rain').value = Math.round(c.yr); $('sy-dry').value = c.dry; $('sh-hdd').value = Math.round(c.hdd / 50) * 50;
    st.filled = st.place.label; st.hddFrom = st.place.label;
  }

  /* the depth to water in nearby USGS monitoring wells, for US places */
  async function wells() {
    const box = $('we-usgs');
    if (!st.place || st.place.cc !== 'US') { box.hidden = true; return; }
    box.hidden = false; box.textContent = 'Looking for nearby USGS wells…';
    const {lat, lon} = st.place, dy = .3, dx = .3 / Math.cos(lat * Math.PI / 180);
    try {
      const url = `https://api.waterdata.usgs.gov/ogcapi/v0/collections/latest-field-measurements/items?f=json&parameter_code=72019&limit=400&bbox=${(lon - dx).toFixed(3)},${(lat - dy).toFixed(3)},${(lon + dx).toFixed(3)},${(lat + dy).toFixed(3)}`;
      const d = await (await fetch(url)).json();
      const km = (a, b) => Math.hypot((a - lat) * 111, (b - lon) * 111 * Math.cos(lat * Math.PI / 180));
      const w = (d.features || []).map(f => ({m: parseFloat(f.properties.value) * .3048, y: +String(f.properties.time).slice(0, 4), km: km(f.geometry.coordinates[1], f.geometry.coordinates[0])}))
        .filter(x => isFinite(x.m) && x.m >= 0).sort((a, b) => a.km - b.km);
      const recent = w.filter(x => x.y >= 2000), use = (recent.length >= 5 ? recent : w).slice(0, 15);
      if (!use.length) { st.wells = {n: 0}; }
      else {
        const s = use.map(x => x.m).sort((a, b) => a - b), med = s[Math.floor(s.length / 2)];
        st.wells = {n: use.length, all: w.length, med, lo: s[0], hi: s[s.length - 1], far: use[use.length - 1].km, y0: Math.min(...use.map(x => x.y)), y1: Math.max(...use.map(x => x.y))};
        $('we-depth').value = Math.round(med);
      }
    } catch (e) { st.wells = {err: true}; }
    save(); calc();
  }
  function wellBox() {
    const box = $('we-usgs'), w = st.wells;
    if (!st.place || st.place.cc !== 'US' || !w) { box.hidden = !(st.place && st.place.cc === 'US'); return; }
    box.hidden = false;
    box.innerHTML = w.err ? 'The USGS well data could not be reached just now.'
      : !w.n ? 'No USGS monitoring wells with water levels lie within about 30 km. Ask the state water agency or a local driller.'
      : `<b>Nearby wells, USGS.</b> In the ${w.n} monitoring wells nearest you, within ${r(w.far)} km (${r(w.far * .621)} miles), the water lies <b>${len(w.med)}</b> below the ground at the middle, from ${len(w.lo)} to ${len(w.hi)} (last readings ${w.y0 === w.y1 ? w.y0 : w.y0 + '–' + w.y1}). The middle depth is filled in above. Monitoring wells often tap deeper aquifers than a house well; a local driller knows best.`;
  }

  /* ---------- energy ---------- */
  const FUEL = {   // litres (or m³) for each kWh from a small generator near three quarters load; kWh of energy in each unit; kg CO2 each
    diesel: {per: .35, unit: 'litres', u1: 'litre', co2: 2.68}, petrol: {per: .6, unit: 'litres', u1: 'litre', co2: 2.31},
    propane: {per: .75, unit: 'litres', u1: 'litre', co2: 1.51}, gas: {per: .45, unit: 'm³', u1: 'm³', co2: 1.93}};
  function usage() {
    const bill = parseFloat($('sd-bill').value), a = parseFloat($('sd-now').textContent), b = parseFloat($('sd-then').textContent);
    const now = bill > 0 ? bill / 30.4 : a > 0 ? a : 865 / 30.4, ratio = a > 0 && b >= 0 ? b / a : 1;
    return {now, then: now * ratio, ratio, src: bill > 0 ? 'bill' : a > 0 ? 'list' : 'example'};
  }
  const hubWind = () => num('en-wind', 4) * Math.pow(Math.max(5, num('en-hub', 18)) / 10, 1 / 7);   // open ground, a seventh-power profile
  const turbYear = v => 1.6 * Math.pow(num('en-turb', 3), 2) * Math.pow(v, 3);                          // kWh a year, after US DOE's small-wind rule
  function sizing(kwh) {
    const pw = num('sd-panel', 400) / 1000, sa = num('en-sunavg', 4.5), sm = num('sd-sun', 3), days = num('sd-days', 2);
    const pYear = sa && pw ? Math.ceil(kwh / (sa * pw * .75) - 1e-9) : 0, pDark = sm && pw ? Math.ceil(kwh / (sm * pw * .75) - 1e-9) : 0;
    const v = hubWind(), ty = turbYear(v), turbines = ty > 0 ? Math.ceil(kwh * 365 / ty - 1e-9) : Infinity;
    const hydro = 9.81 * num('en-head') * num('en-flow') * .5 * 24 / 1000;   // kWh a day
    const bat = kwh * days / .8 / .9;
    return {pYear, pDark, pw, v, ty, turbines, hydro, bat};
  }
  function energy() {
    const u = usage(), yr = u.now * 365, yrT = u.then * 365;
    $('en-use').innerHTML = `<b>${r1(u.now)} kWh a day</b>${r(yr)} kWh a year${u.src === 'example' ? ', the example home' : u.src === 'list' ? ', from your list' : ''}${u.ratio < .995 ? `; after your choices, ${r1(u.then)} kWh a day` : ''}`;

    // in oil: crude holds about 10.7 kWh a litre; an oil-fired power station turns about 35% of it into electricity
    const oilIn = yr / 10.7, oilBurn = oilIn / .35;
    $('en-oil-cards').innerHTML = [
      ['The energy it holds', `${r(oilIn)} litres`, `of oil hold as much energy as your year of electricity: ${r(oilIn / 159, 1)} barrels.`],
      ['Burned to make it', `${r(oilBurn)} litres`, `in an oil-fired power station, which turns only about a third of the oil into electricity: ${r(oilBurn / 159, 1)} barrels a year.`],
      ['Into the air', `${r(oilBurn * 3 / 1000, 1)} tonnes`, `of CO₂ a year from burning that oil, about 3 kg a litre.`]
    ].map(([h, b, p]) => `<section class="section stat"><h3>${h}</h3><b>${b}</b><p>${p}</p></section>`).join('');

    // a generator on site, charging a battery near three quarters of its rating
    const fk = $('en-fuel').value, F = FUEL[fk], price = parseFloat($('en-price').value);
    $('en-price-l').textContent = 'Price a ' + F.u1;
    const day = u.then * 1.1 * F.per, kw = Math.max(2, Math.ceil(u.then / 4 / .75)), hours = u.then * 1.1 / (kw * .75);
    st.gen = {fk, day, kw, hours};
    $('en-gen-out').innerHTML = `<b>${r1(day)} ${F.unit} a day</b>${r(day * 365)} ${F.unit} a year${price > 0 ? `, about ${r(day * 365 * price)} a year at your price` : ''}, and ${r(day * 365 * F.co2 / 1000, 1)} tonnes of CO₂.
      A ${kw} kW generator would run about ${r1(hours)} hours a day, ${r(hours * 365)} hours a year: an oil change every few weeks, and ${fk === 'diesel' ? `a diesel engine&rsquo;s life in about ${r(20000 / (hours * 365))} years` : `a new engine every ${r((fk === 'petrol' ? 2000 : 5000) / (hours * 365), 1)} years or so`}.`;

    // making it yourself
    const A = sizing(u.now), B = sizing(u.then), peak = window.SDPeak || {now: 0, then: 0}, gen = FUEL[fk];
    const pan = S => `${S.pYear} panels (${r1(S.pYear * S.pw)} kW, about ${r(S.pYear * S.pw * 5)} m²)`;
    const dark = S => `${S.pDark} panels (${r(S.pDark * S.pw * 5)} m²)`;
    const tur = S => S.v < 3.5 ? 'Too little wind' : isFinite(S.turbines) ? `${S.turbines} turbine${S.turbines === 1 ? '' : 's'}` : '–';
    const rows = [
      ['Energy a day', r1(u.now) + ' kWh', r1(u.then) + ' kWh', u.ratio < .995 ? `${r(100 - u.ratio * 100)}% less, from your list` : 'Trim it in the list above'],
      ['Solar, the year round', pan(A), pan(B), `At ${r1(num('en-sunavg', 4.5))} sun hours a day; short in winter`],
      ['Solar, even the darkest month', dark(A), dark(B), `At ${r1(num('sd-sun', 3))} sun hours; summer then has plenty to spare`],
      ['Battery', r1(A.bat) + ' kWh', r1(B.bat) + ' kWh', `${r1(num('sd-days', 2))} days without sun, using 80% of it`],
      ['Wind', tur(A), tur(B), A.v < 3.5 ? `About ${r1(A.v)} m/s at ${r(num('en-hub', 18))} m: look to sun or water` : `Each about ${r(A.ty)} kWh a year, at ${r1(A.v)} m/s on a ${r(num('en-hub', 18))} m tower`],
      ['Stream', A.hydro ? `${r(Math.min(999, A.hydro / u.now * 100))}% of it` : '–', A.hydro ? `${r(Math.min(999, A.hydro / u.then * 100))}% of it` : '–', A.hydro ? `${r1(A.hydro)} kWh a day, day and night` : 'Add a fall and a dry-season flow, if you have a stream'],
      ['Generator', `${r(u.now * 1.1 * gen.per * 365)} ${gen.unit} a year`, `${r(u.then * 1.1 * gen.per * 365)} ${gen.unit} a year`, `Of ${fk === 'gas' ? 'natural gas' : fk}, charging the battery`],
      ['If all ran at once', peak.now ? r1(peak.now / 1000) + ' kW' : '–', peak.then ? r1(peak.then / 1000) + ' kW' : '–', 'The most an inverter could face, from the list']];
    $('sd-size').innerHTML = rows.map(c => `<tr><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td><td class="dim">${c[3]}</td></tr>`).join('');

    // month by month, for the after-choices load: panels sized for the year, and turbines sized for the year
    const fig = $('en-months-fig');
    if (!st.clim) { fig.hidden = true; } else {
      fig.hidden = false;
      const c = st.clim, sa = num('en-sunavg', 4.5), scale = sa / (c.sun.reduce((a, b) => a + b, 0) / 12 || 1);
      const solar = c.sun.map(x => B.pYear * B.pw * .75 * x * scale);
      const wAvg = c.wind.reduce((a, b) => a + b, 0) / 12, wscale = num('en-wind', 4) / (wAvg || 1);
      const turbs = B.v < 3.5 || !isFinite(B.turbines) ? 0 : B.turbines;
      const wind = c.wind.map(x => turbs * turbYear(x * wscale * Math.pow(Math.max(5, num('en-hub', 18)) / 10, 1 / 7)) / 365);
      $('en-months').innerHTML = chart([{name: `Solar, ${B.pYear} panels`, c: '#d1a24e', v: solar}].concat(turbs ? [{name: `Wind, ${turbs} turbine${turbs === 1 ? '' : 's'}`, c: '#8fa6c9', v: wind}] : []), u.then, 'kWh a day', 'your use');
      const sShort = MON.filter((_, i) => solar[i] < u.then * .98), bShort = MON.filter((_, i) => solar[i] + (wind[i] || 0) < u.then * .98);
      $('en-months-cap').textContent = 'Month by month, each source sized for the year on its own. '
        + (!sShort.length ? 'The sun alone covers every month.'
          : `Solar alone falls short in ${sShort.join(', ')}. ` + (turbs ? (bShort.length ? `With the wind beside it, only ${bShort.join(', ')} still fall short.` : 'With the wind beside it, every month is covered, with plenty to spare.') : 'A bigger array, a stream or a generator fills the gap.'));
    }
    return {u, A, B};
  }

  /* a small month-by-month bar chart: series side by side, and a dashed line for the need */
  function chart(series, need, unit, needName) {
    const W = 640, H = 230, L = 44, T = 14, B = 34, iw = W - L - 12, ih = H - T - B;
    const max = Math.max(need * 1.15, ...series.flatMap(s => s.v)) || 1;
    const y = v => T + ih - v / max * ih, gw = iw / 12, bw = Math.min(18, (gw - 6) / series.length);
    let g = '';
    [0, .5, 1].forEach(f => { const v = max * f; g += `<line x1="${L}" x2="${W - 12}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(242,239,233,.12)"/><text class="ax" x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${r1(v)}</text>`; });
    MON.forEach((m, i) => {
      const x0 = L + i * gw + (gw - bw * series.length) / 2;
      series.forEach((s, k) => { const v = s.v[i]; g += `<rect x="${x0 + k * bw}" y="${y(v)}" width="${bw - 1}" height="${Math.max(0, T + ih - y(v))}" fill="${s.c}" opacity=".85"><title>${m}: ${s.name}, ${r1(v)} ${unit}</title></rect>`; });
      g += `<text class="ax" x="${L + i * gw + gw / 2}" y="${H - B + 16}" text-anchor="middle">${m}</text>`;
    });
    g += `<line x1="${L}" x2="${W - 12}" y1="${y(need)}" y2="${y(need)}" stroke="var(--paper)" stroke-dasharray="5 4"/><text x="${W - 14}" y="${y(need) - 6}" text-anchor="end">${needName}, ${r1(need)}</text>`;
    const key = series.map(s => `<tspan fill="${s.c}">■</tspan> ${s.name}`).join('   ');
    return `<svg class="mchart" viewBox="0 0 ${W} ${H + 18}" role="img" aria-label="${esc(series.map(s => s.name).join(' and '))}, month by month, against ${needName}">${g}<text x="${L}" y="${H + 12}">${key}  (${unit})</text></svg>`;
  }

  /* ---------- the home ---------- */
  function home() {
    const P = Math.max(1, Math.round(num('pl-ppl', 4)));
    const rooms = P * num('sh-room', 10), floor = rooms + num('sh-kit', 12) + num('sh-live', 16) + num('sh-bath', 8);
    const foot = floor / num('sy-floors', 1), roof = foot * 1.15;
    $('sy-house').innerHTML = `<b>${sq(floor)}</b>${P} rooms of ${sq(num('sh-room', 10))}, a ${sq(num('sh-kit', 12))} kitchen, ${sq(num('sh-live', 16))} shared and ${sq(num('sh-bath', 8))} of bathroom and the rest; a ${sq(foot)} footprint with about ${sq(roof)} of roof`;
    const c = st.clim && climSum(st.clim);
    $('sh-hdd-note').textContent = st.hddFrom ? `From ${st.hddFrom}` : 'Your own figure; or fill in from a place above';
    const hdd = num('sh-hdd', 2500), U = num('sy-ins', .9), heat = floor * U * hdd * 24 / 1000;
    const when = c && c.season ? ` Your heating season: ${c.season}, ${c.nCold} month${c.nCold === 1 ? '' : 's'} averaging below 10 °C (50 °F).` : '';
    $('sh-heat').innerHTML = hdd < 100 ? `<b>No heating needed</b>${c ? `No month at ${esc(st.place.label)} averages below 10 °C (50 °F); the coldest is about ${r(c.tMin)} °C (${F(c.tMin)} °F). ` : ''}Here the shell&rsquo;s work is to keep heat out: shade, airflow, light colours and thick walls.`
      : `<b>${r(heat)} kWh of heat a year</b>about ${r(heat / floor)} kWh for each m² (${r1(heat / floor / 10.764)} for each ft²), in a winter of ${r(hdd)} degree days.${when}`;
    [...$('sh-ins').children].forEach(b => { const q = floor * +b.dataset.m * hdd * 24 / 1000;
      b.querySelector('.est').textContent = hdd < 100 ? 'No heating needed' : `${r(q)} kWh a year · ${r1(q / 3000)} t of wood`; });
    // fuels: energy in each unit, how much of it reaches the room, CO2 each, the unit
    const FU = [['wood', 'Firewood, dry', 4000, .75, 0, 'tonnes', 'tonne'], ['pellet', 'Wood pellets', 4800, .85, 0, 'tonnes', 'tonne'], ['oil', 'Heating oil', 10, .85, 2.68, 'litres', 'litre'],
      ['propane', 'Propane', 7.08, .9, 1.51, 'litres', 'litre'], ['gas', 'Natural gas', 10.4, .9, 1.93, 'm³', 'm³'], ['elec', 'Electric heaters', 1, 1, .4, 'kWh', 'kWh'], ['hp', 'Heat pump', 1, 3, .4, 'kWh', 'kWh']];
    const body = $('sh-fuels'), keep = document.activeElement && document.activeElement.dataset.fuel;
    body.innerHTML = FU.map(([k, n, e, eff, co2, unit, u1]) => {
      const amt = heat / (e * eff), pr = parseFloat(st.heat[k]);
      const extra = k === 'wood' ? ` <span class="dim">(about ${r(amt * 2.2, 1)} stacked m³, ${r(amt * 2.2 / 3.62, 1)} cords, from ${ha(amt / 3)} of woodlot)</span>` : k === 'hp' ? ' <span class="dim">(at three units of heat for each of electricity)</span>' : '';
      return `<tr><td>${n}</td><td>${r(amt, amt < 10 ? 1 : 0)} ${unit}${extra}</td><td><input type="number" min="0" step="any" data-fuel="${k}" value="${isFinite(pr) ? pr : ''}" placeholder="a ${u1}" aria-label="Price for a ${u1} of ${n}"></td><td>${isFinite(pr) && pr > 0 ? r(amt * pr) : '–'}</td><td>${co2 ? r(amt * co2 / 1000, 1) + ' t' : 'close to even, if regrown'}</td></tr>`;
    }).join('');
    if (keep) { const i = body.querySelector(`[data-fuel="${keep}"]`); if (i) { i.focus(); const v = i.value; i.value = ''; i.value = v; } }
    return {P, floor, foot, roof, heat, hdd};
  }

  /* ---------- water and food ---------- */
  function land(h) {
    const P = h.P, need = P * num('sy-lpd', 100) + num('sy-gl', 0);
    $('wa-need').innerHTML = `<b>${r(need)} litres a day</b>${r(need * 365 / 1000)} m³ a year for ${P} ${P === 1 ? 'person' : 'people'} and the garden`;

    // rain month by month: NASA's shape if we have it, scaled to the yearly total typed; otherwise even, with the dry spell empty
    const yr = num('sy-rain', 800), dryM = Math.min(11, Math.round(num('sy-dry', 3)));
    let mm;
    if (st.clim) { const c = climSum(st.clim); mm = c.mm.map(x => c.yr ? x / c.yr * yr : yr / 12); }
    else { mm = MON.map((_, i) => i >= 5 && i < 5 + dryM ? 0 : yr / (12 - dryM)); }
    const catchA = h.roof + num('wa-extra'), caught = mm.map(x => catchA * x * .8), used = DAYS.map(d => need * d);
    const inYear = caught.reduce((a, b) => a + b, 0), useYear = used.reduce((a, b) => a + b, 0), cover = useYear ? inYear / useYear : 0;
    // the tank that carries the wet months into the dry (sequent peak, over two years); if the roof cannot cover it all, it spreads what it can
    const draw = used.map(x => x * Math.min(1, cover));
    let s = 0, tank = 0; for (let i = 0; i < 24; i++) { s = Math.max(0, s + draw[i % 12] - caught[i % 12]); tank = Math.max(tank, s); }
    const fromWell = Math.max(0, useYear - inYear);
    $('sy-water').innerHTML = `<b>${r(Math.min(cover, 9.99) * 100)}%</b>of your water could fall on ${sq(catchA)} of roof${num('wa-extra') ? ' and other catchment' : ''}: ${vol(inYear / 1000)} in a year. ${cover >= 1 ? `A tank of about <b style="display:inline;font-size:inherit">${vol(tank / 1000)}</b> carries the wet months through the dry.` : `A tank of about ${vol(tank / 1000)} spreads it over the year; the other ${vol(fromWell / 1000)} must come from a well, a spring or less use.`}`;
    if (yr > 0) {
      $('wa-months').innerHTML = chart([{name: 'Caught on the roof', c: '#8fa6c9', v: caught.map((x, i) => x / DAYS[i])}], need, 'litres a day', 'your use');
      $('wa-months-cap').textContent = st.clim ? `Month by month, from the rainfall at ${st.place.label}, 2001–2025.` : 'Month by month, with the rain spread evenly outside the dry spell. Choose a place above for its real seasons.';
      $('wa-months-fig').hidden = false;
    } else $('wa-months-fig').hidden = true;

    // the well: what it can give in the hours you can pump, and what it costs to lift
    const type = $('we-type').value, depth = num('we-depth', 20), flow = num('we-flow', 20), pump = $('we-pump').value;
    const lift = depth + 10;                                                   // drawdown and pressure on top of the depth
    const handRate = Math.min(flow, 45 * 60 / (9.81 * lift));                 // litres a minute a steady person can lift, about 45 W of work
    const hrs = pump === 'sun' ? num('en-sunavg', 4.5) + 2 : pump === 'hand' ? 2 : 12;
    const rate = pump === 'hand' ? handRate : flow, give = rate * 60 * hrs;
    const dryNeed = need, kwhDay = need / 1000 * 9.81 * lift / 3600 / .4;
    let well = null;
    if (type === 'none') $('we-out').innerHTML = `<b>No well</b>${cover >= 1 ? 'The roof can do it alone, with a big enough tank.' : `The roof leaves ${vol(fromWell / 1000)} a year to find: a well, a spring, a neighbour&rsquo;s tank, or less use.`}`;
    else {
      const hoursNeeded = rate > 0 ? dryNeed / (rate * 60) : Infinity;
      well = {give, hoursNeeded, kwhDay, depth, pump, ok: give >= dryNeed};
      $('we-out').innerHTML = `<b>${r(give)} litres a day</b>pumping ${pump === 'hand' ? 'by hand' : pump === 'sun' ? 'while the sun shines' : 'through the day'}, about ${r1(hrs)} hours at ${r1(rate)} litres a minute. In a dry month you need ${r(dryNeed)} a day: ${give >= dryNeed ? `about ${r1(hoursNeeded)} hours of pumping` : `the well alone falls short by ${r(dryNeed - give)} litres`}.
        ${pump === 'hand' ? (depth > 7 ? ` At ${len(depth)}, a suction pump cannot lift it: you need a deep-well hand pump.` : '') + ` Lifting it is steady work, about ${r1(hoursNeeded)} hours a day.` : ` Lifting it all takes about ${r(kwhDay, 2)} kWh a day.`}`;
    }
    wellBox();

    // food
    const beds = P * num('sy-m2', 185), grow = beds * 2, lvl = [...$('sy-diet').children].find(x => +x.dataset.m === num('sy-m2', -1));
    $('sy-food').innerHTML = `<b>${sq(beds)} of beds</b>${lvl ? lvl.querySelector('b').textContent + ', ' : ''}${sq(num('sy-m2', 185))} each for ${P} ${P === 1 ? 'person' : 'people'}; about ${area(grow)} of ground in all`;
    const gw = Math.round(beds * 4 / 10) * 10;                            // about 4 litres a square metre a day in a hot, dry week
    $('fo-water').innerHTML = beds ? `In a hot, dry week those beds drink about ${r(gw)} litres a day. <button type="button" class="try" id="fo-use"${num('sy-gl') === gw ? ' disabled' : ''}>${num('sy-gl') === gw ? 'Used for the garden water' : 'Use this for the garden water'}</button>` : '';
    const kg = grow * .77, eaters = kg / 650;
    $('fo-sol').textContent = `Solitude Farm’s 14 tonnes is, by weight, roughly a year’s food for 20 people. At its rate your ${area(grow)} would grow about ${r(kg)} kg a year: by weight, about ${eaters < 1 ? 'a ' + (eaters < .3 ? 'small part' : eaters < .7 ? 'half' : 'most') + ' of one person’s food' : r(eaters, 1) + ' people’s food'}, once the trees are grown.`;
    [['sy-diet', 'sy-m2'], ['wa-use', 'sy-lpd'], ['sh-size', 'sh-room'], ['sh-ins', 'sy-ins']].forEach(([g, id]) => [...$(g).children].forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === num(id, -1))));
    return {need, cover, tank, fromWell, inYear, well, beds, grow};
  }

  /* ---------- the whole ---------- */
  function calc() {
    const c = st.clim && climSum(st.clim);
    $('pl-sum').innerHTML = !st.place ? 'Choose a place to fill in its sun, wind, rain and winter cold.'
      : !c ? `${esc(st.place.label)}: no climate yet.`
      : `<b>${esc(st.place.label)}</b>Sun ${r1(c.sunAvg)} hours a day (${r1(c.sunMin)} in the darkest month) · wind ${r1(c.wind)} m/s at 10 m · rain ${r(c.yr)} mm a year · ${c.hdd < 100 ? 'no heating season' : 'heating ' + c.season + ', ' + r(Math.round(c.hdd / 50) * 50) + ' degree days'} · ${r(c.tMin)} to ${r(c.tMax)} °C (${F(c.tMin)} to ${F(c.tMax)} °F), month by month`;
    const h = home(), e = energy(), l = land(h);

    // one page
    const {u, B} = e, panelArea = B.pDark * B.pw * 5, fits = panelArea <= h.roof, wood = h.heat / 3000;
    const elecYearMade = B.turbines && isFinite(B.turbines) && B.v >= 3.5 ? `, or ${B.turbines} wind turbine${B.turbines === 1 ? '' : 's'}` : '';
    const pumpKwh = l.well && l.well.pump !== 'hand' ? l.well.kwhDay : 0;
    const rows = [
      ['<a href="#sd-start">Electricity</a>', `${r1(u.then)} kWh a day${u.ratio < .995 ? `, from ${r1(u.now)}` : ''}`, `${B.pDark} panels to cover even the darkest month (${r(panelArea)} m²: ${fits ? 'fits on the roof' : 'more than the roof holds'}) and a ${r1(B.bat)} kWh battery${elecYearMade}. By generator, ${r(u.then * 1.1 * FUEL[$('en-fuel').value].per * 365)} ${FUEL[$('en-fuel').value].unit} of fuel a year`],
      ['<a href="#en-oil">In oil</a>', `${r(u.then * 365 / 10.7)} litres a year`, `${r(u.then * 365 / 10.7 / .35)} litres burned in a power station to make it`],
      ['<a href="#shelter-heat">Heat</a>', h.hdd < 100 ? 'Almost none' : `${r(h.heat)} kWh a year`, h.hdd < 100 ? 'Shade and airflow instead' : `${r(wood, 1)} tonnes of firewood (${ha(wood / 3)} of woodlot), or ${r(h.heat / 3)} kWh a year for a heat pump`],
      ['<a href="#land-water">Water</a>', `${r(l.need)} litres a day`, `The roof gives ${r(Math.min(l.cover, 9.99) * 100)}%, with a ${vol(l.tank / 1000)} tank${l.fromWell > 0 ? `; ${vol(l.fromWell / 1000)} a year from elsewhere` : ''}${l.well ? `. The well: ${l.well.ok ? r1(l.well.hoursNeeded) + ' hours of pumping on a dry day' : 'short on a dry day'}${pumpKwh ? `, ${r(pumpKwh, 2)} kWh` : ''}` : ''}`],
      ['<a href="#land-food">Food</a>', `${sq(l.beds)} of beds`, `${area(l.grow)} of ground with paths and compost; about ${r(l.grow * .77)} kg a year at Solitude Farm&rsquo;s rate, by weight ${r(l.grow * .77 / 650, 1)} people&rsquo;s food`],
      ['<a href="#shelter-size">Home</a>', `${sq(h.floor)} of floor`, `${h.P} rooms and a kitchen on a ${sq(h.foot)} footprint, ${sq(h.roof)} of roof`],
      ['Ground', '', `About ${area(h.foot + l.grow + (fits ? 0 : panelArea - h.roof))} for home, garden${fits ? '' : ' and the panels the roof cannot hold'}${h.hdd >= 100 ? `, and ${ha(wood / 3)} of woodland if you heat with wood` : ''}`]];
    $('sy-sum').innerHTML = rows.map(c => `<tr><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td></tr>`).join('');

    const say = [];
    if (l.cover < 1) say.push(`Water is the tight one: the roof covers ${r(l.cover * 100)}% of what you use. Use less, catch from sheds and paths too${l.well ? (l.well.ok ? ', and let the well carry the rest' : ', and know the well alone falls short in a dry month') : ', or add a well or spring'}.`);
    else say.push(`Your roof can catch all the water you need in a normal year; the ${vol(l.tank / 1000)} tank is what carries you through the dry months.`);
    if (!fits) say.push(`The panels for the darkest month need more space than the roof. Cut more in Energy, mount some on the ground or a shared shed, or let ${B.v >= 3.5 ? 'wind or ' : ''}a generator cover the dark weeks.`);
    else if (B.pDark > B.pYear * 1.4) say.push(`Winter is the hard part of solar here: covering the darkest month takes ${B.pDark} panels against ${B.pYear} for the year. ${B.v >= 3.5 ? 'Wind often blows hardest when the sun is weakest.' : 'A small generator for the dark weeks costs less than a doubled array.'}`);
    if (h.heat > u.then * 365 * 1.5 && h.hdd >= 100) say.push(`Heat is the largest load: ${r(h.heat)} kWh a year against ${r(u.then * 365)} of electricity. Insulation and a smaller home shrink it more than any stove.`);
    if (l.beds > 1000) say.push(`Feeding everyone from ${sq(l.beds)} is a full-time job. Share it across households, or start with vegetables and grow from there.`);
    if (say.length < 4) say.push(`Sharing a tank, a workshop, a kitchen and a garden with neighbours would shrink every line here.`);
    $('sy-say').innerHTML = '<h3>What stands out</h3>' + say.map(t => `<p>${t}</p>`).join('');
    save();
  }

  /* ---------- wiring ---------- */
  [['sy-diet', 'sy-m2'], ['wa-use', 'sy-lpd'], ['sh-size', 'sh-room'], ['sh-ins', 'sy-ins']].forEach(([g, id]) =>
    $(g).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $(id).value = b.dataset.m; calc(); } }));
  $('fo-water').addEventListener('click', e => { if (e.target.id === 'fo-use') { $('sy-gl').value = Math.round(P0() * num('sy-m2', 185) * 4 / 10) * 10; calc(); } });
  const P0 = () => Math.max(1, Math.round(num('pl-ppl', 4)));
  $('sh-fuels').addEventListener('input', e => { const k = e.target.dataset.fuel; if (k) { st.heat[k] = e.target.value; calc(); } });
  IDS.forEach(id => { const e = $(id); if (e) e.addEventListener(e.tagName === 'SELECT' ? 'change' : 'input', calc); });
  $('en-fuel').addEventListener('change', () => { $('en-price').value = st.gas[$('en-fuel').value] || ''; calc(); });
  $('en-price').addEventListener('input', () => { st.gas[$('en-fuel').value] = $('en-price').value; });
  document.addEventListener('sd-change', () => calc());
  $('sh-hdd').addEventListener('input', () => { st.hddFrom = ''; calc(); });
  calc();
  if (st.place && !st.clim) climate().then(calc);
  if (st.place && st.place.cc === 'US' && !st.wells) wells();
})();
