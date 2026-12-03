/* System design: list what is used, decide what to keep, trim, swap or cut, and size a solar system for before and after.
   Each item: id, group, name, how many, average watts while on, hours a day, peak watts, how much it matters (need, like, could),
   trim [part kept, how], swap [part of the energy still used, with what], cut [how to live without it]. A missing choice is not offered. */
(() => {
  const $ = id => document.getElementById(id), KEY = 'system-design-1';
  const ITEMS = [
    ['heat', 'Heating and cooling', 'Electric heaters', 0, 1500, 8, 1500, 'need', [.6, 'Heat one room, seal draughts'], [.35, 'Heat pump'], 'Another heat source: see Heat'],
    ['ac', 'Heating and cooling', 'Air conditioning', 1, 3000, 2.5, 3500, 'like', [.6, 'Set it warmer, shade the windows'], [.5, 'Efficient mini-split in one or two rooms'], 'Shade, night air and fans. Not if heat is a risk to anyone’s health'],
    ['fan', 'Heating and cooling', 'Fans', 2, 40, 6, 40, 'like', [.6, 'Only in rooms with people'], null, 'Open windows at night'],
    ['water', 'Water', 'Electric water heater', 1, 4500, 2, 4500, 'need', [.7, 'Shorter showers, low-flow head, cold washes'], [.35, 'Heat pump water heater'], 'Solar or wood-heated water'],
    ['well', 'Water', 'Well pump', 0, 1000, 1, 1000, 'need', [.7, 'Use less water, fix leaks'], [.6, 'Efficient pump filling a high tank'], 'Rain tank or hand pump, with safe treatment'],
    ['fridge', 'Kitchen', 'Fridge-freezer', 1, 60, 24, 150, 'need', [.9, 'Clean the coils, shade it, check the setting'], [.6, 'Small, efficient model'], 'Cool larder or root cellar. Plan for food safety'],
    ['fridge2', 'Kitchen', 'Second fridge or freezer', 1, 50, 24, 150, 'could', [.5, 'Run it for harvest season only'], [.6, 'Chest freezer'], 'Dry, can and ferment instead'],
    ['stove', 'Kitchen', 'Electric stove and oven', 1, 2000, 1, 3000, 'need', [.7, 'Lids, batch cooking, less oven'], [.6, 'Induction and a pressure cooker'], 'Solar oven, haybox, outdoor rocket stove'],
    ['kettle', 'Kitchen', 'Kettle or coffee maker', 1, 1200, .3, 1200, 'like', [.6, 'Boil only what you need, use a flask'], null, 'Heat water on another fire'],
    ['micro', 'Kitchen', 'Microwave', 1, 1000, .25, 1200, 'like', [.6, 'Use it less'], null, 'Reheat on the stove'],
    ['dish', 'Kitchen', 'Dishwasher', 1, 1200, .8, 1500, 'could', [.5, 'Full loads, air dry'], null, 'Wash by hand, in a basin'],
    ['wash', 'Laundry', 'Washing machine', 1, 500, .5, 600, 'need', [.6, 'Cold, full loads'], null, 'Wash by hand, or share a machine'],
    ['dryer', 'Laundry', 'Electric dryer', 1, 3000, .7, 5000, 'could', [.4, 'Line dry most loads'], [.45, 'Heat pump dryer'], 'A clothes line'],
    ['led', 'Light and screens', 'LED bulbs', 10, 10, 4, 10, 'need', [.5, 'Light the task, not the room'], null, 'Daylight and an early night'],
    ['bulb', 'Light and screens', 'Old-style bulbs', 4, 60, 3, 60, 'like', [.5, 'Light the task, not the room'], [.17, 'LED bulbs'], 'Take them out'],
    ['tv', 'Light and screens', 'Television', 1, 100, 4, 100, 'like', [.5, 'A few evenings a week'], [.4, 'Smaller screen or laptop'], 'Books, music, company'],
    ['laptop', 'Light and screens', 'Laptop', 1, 50, 6, 65, 'need', [.7, 'Dimmer screen, sleep mode'], null, 'Phone, library, paper'],
    ['pc', 'Light and screens', 'Desktop or games console', 0, 150, 3, 400, 'like', [.5, 'Fewer hours'], [.35, 'Laptop'], 'Play outside'],
    ['router', 'Light and screens', 'Internet router', 1, 10, 24, 15, 'like', [.6, 'Off at night, by timer'], null, 'Use a phone for what matters'],
    ['phone', 'Light and screens', 'Phones', 3, 5, 2, 20, 'need', [.7, 'Less scrolling'], null, 'Share one'],
    ['standby', 'Light and screens', 'Things left on standby', 1, 50, 24, 50, 'could', [.3, 'Switched power strips'], null, 'Unplug them all'],
    ['ev', 'Larger things', 'Electric car charging', 0, 7200, 1, 7200, 'need', [.6, 'Combine trips, share rides'], [.05, 'Electric bike'], 'Walk, cycle, bus'],
    ['pool', 'Larger things', 'Pool pump', 0, 1100, 6, 1500, 'could', [.5, 'Fewer hours'], [.3, 'Variable-speed pump'], 'Let it become a pond'],
    ['tub', 'Larger things', 'Hot tub', 0, 250, 24, 3000, 'could', [.5, 'Better cover, weekends only'], null, 'Wood-fired, or shared'],
    ['tools', 'Larger things', 'Workshop tools', 0, 1000, .5, 1800, 'like', [.6, 'Save jobs for sunny days'], null, 'Hand tools'],
    ['medical', 'Larger things', 'Medical equipment', 0, 60, 8, 100, 'need', null, null, null]
  ].map(([id, group, name, n, w, h, peak, m, trim, swap, cut]) => ({id, group, name, n, w, h, peak, m, trim, swap, cut}));
  const custom = (id, name) => ({id, group: 'Your own', name, n: 1, w: 100, h: 1, peak: null, m: 'like', trim: [.5, 'Use it half as much'], swap: [.6, 'A more efficient one'], cut: 'Do without it, or share one', own: true});
  const fresh = () => ITEMS.map(x => ({...x, pick: 'keep', part: x.trim ? Math.round(x.trim[0] * 100) : 100}));
  const num = (v, max) => Math.min(max, Math.max(0, parseFloat(v) || 0));
  const MAX = {n: 999, w: 50000, h: 24}, SET = ['sd-bill', 'sd-sun', 'sd-days', 'sd-panel', 'sd-use'], SETDEF = {};
  SET.forEach(id => SETDEF[id] = $(id).value);

  let items = fresh();
  /* Kept in this browser only. Nothing is sent anywhere. */
  function load(){
    try {
      const s = JSON.parse(localStorage.getItem(KEY)); if (!s) return;
      (s.items || []).forEach(o => {
        let x = items.find(i => i.id === o.id);
        if (!x && o.own) { x = {...custom(String(o.id), String(o.name).slice(0, 40)), pick: 'keep', part: 50}; items.push(x); }
        if (!x) return;
        for (const k in MAX) x[k] = num(o[k], MAX[k]);
        if (['need', 'like', 'could'].includes(o.m)) x.m = o.m;
        if (o.pick === 'keep' || x[o.pick] && ['trim', 'swap', 'cut'].includes(o.pick)) x.pick = o.pick;
        x.part = Math.min(95, Math.max(5, num(o.part, 95)));
      });
      SET.forEach(id => { if (s.set && typeof s.set[id] === 'string') $(id).value = s.set[id]; });
    } catch (e) {}
  }
  function save(){
    try { localStorage.setItem(KEY, JSON.stringify({items: items.map(({id, name, n, w, h, m, pick, part, own}) => ({id, name, n, w, h, m, pick, part, own})), set: Object.fromEntries(SET.map(id => [id, $(id).value]))})); } catch (e) {}
  }

  const now = x => x.n * x.w * x.h / 1000;
  const left = (x, pick = x.pick) => pick === 'cut' ? 0 : pick === 'swap' ? x.swap[0] : pick === 'trim' ? x.part / 100 : 1;
  const after = x => now(x) * left(x);
  /* Peak follows the watts typed in, and a swapped machine draws less. Trimming hours does not change it. */
  const peakEach = x => { const d = ITEMS.find(i => i.id === x.id); return d && d.w === x.w ? d.peak : x.w; };
  const peak = (x, then) => x.h ? x.n * peakEach(x) * (then ? x.pick === 'cut' ? 0 : x.pick === 'swap' ? x.swap[0] : 1 : 1) : 0;
  const f = v => v.toFixed(v && v < 1 ? 2 : v < 100 ? 1 : 0);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const NAMES = {keep: 'Keep', trim: 'Trim', swap: 'Swap', cut: 'Cut'};
  const hint = x => x.pick === 'trim' ? x.trim[1] : x.pick === 'swap' ? x.swap[1] : x.pick === 'cut' ? x.cut : x.id === 'medical' ? 'Not a thing to cut. Plan a backup, and talk to the supplier and your power company.' : '';

  function row(x){
    const r = el('div', 'item'), head = el('div', 'top'), out = el('span', 'kwh');
    head.append(el('b', '', x.name), out);
    const ins = el('div', 'ins');
    [['n', 'How many', 1], ['w', 'Watts each', 1], ['h', 'Hours a day', .05]].forEach(([k, label, step]) => {
      const l = el('label', '', label), i = el('input'); i.type = 'number'; i.min = 0; i.max = MAX[k]; i.step = k === 'h' ? 'any' : step; i.value = x[k];
      i.oninput = () => { x[k] = num(i.value, MAX[k]); update(); }; l.append(i); ins.append(l);
    });
    const ml = el('label', '', 'It is'), s = el('select');
    [['need', 'a need'], ['like', 'a comfort'], ['could', 'could go']].forEach(([v, t]) => { const o = el('option', '', t); o.value = v; s.append(o); });
    s.value = x.m; s.onchange = () => { x.m = s.value; update(); }; ml.append(s); ins.append(ml);
    const picks = el('div', 'picks'); picks.setAttribute('role', 'group'); picks.setAttribute('aria-label', 'What to do with: ' + x.name);
    const btns = Object.keys(NAMES).filter(p => p === 'keep' || x[p]).map(p => { const b = el('button', '', NAMES[p]); b.type = 'button'; b.onclick = () => { x.pick = p; update(); }; picks.append(b); return [p, b]; });
    if (x.own) { const d = el('button', 'del', 'Remove'); d.type = 'button'; d.onclick = () => { items = items.filter(i => i !== x); draw(); }; picks.append(d); }
    const say = el('p', 'say'), sl = el('label', 'slide'), st = el('span'), rg = el('input'); rg.type = 'range'; rg.min = 5; rg.max = 95; rg.step = 5; rg.value = x.part;
    rg.oninput = () => { x.part = +rg.value; update(); }; sl.append(st, rg);
    r.append(head, ins, picks, say, sl);
    /* Things the home does not have stay folded until asked for */
    if (!x.n) { ins.hidden = true; const b = el('button', 'have', 'I have this'); b.type = 'button'; b.onclick = () => { b.remove(); ins.hidden = false; const i = ins.querySelector('input'); i.value = x.n = 1; update(); i.focus(); }; head.append(b); }
    x.show = () => {
      const a = now(x), b = after(x);
      r.classList.toggle('off', !a);
      out.textContent = !a ? ins.hidden ? '' : 'not used' : x.pick === 'keep' ? f(a) + ' kWh' : f(a) + ' → ' + f(b) + ' kWh';
      btns.forEach(([p, e]) => e.setAttribute('aria-pressed', x.pick === p));
      picks.hidden = !a; say.textContent = hint(x); say.hidden = !a || !say.textContent;
      sl.hidden = !a || x.pick !== 'trim'; st.textContent = 'Keep ' + x.part + '% of it'; rg.value = x.part;
      s.value = x.m;
    };
    return r;
  }
  function draw(){
    const box = $('sd-list'); box.textContent = ''; let g;
    items.forEach(x => { if (x.group !== g) { g = x.group; box.append(el('h3', 'grp', g)); } box.append(row(x)); });
    update();
  }

  /* The next things worth weighing: the largest saving that fits how much each thing matters */
  function offer(x){
    const ways = x.m === 'could' ? ['cut', 'swap', 'trim'] : x.m === 'like' ? ['swap', 'trim'] : x.swap ? ['swap'] : ['trim'];
    return ways.filter(p => x[p]).map(p => ({x, p, kwh: now(x) * (1 - left(x, p))})).sort((a, b) => b.kwh - a.kwh)[0];
  }
  function size(kwh){
    const v = id => Math.max(0, parseFloat($(id).value) || 0), sun = v('sd-sun'), days = v('sd-days'), pw = v('sd-panel'), use = Math.min(100, v('sd-use'));
    if (!sun || !pw || !use) return null;
    return {panels: Math.ceil(kwh / (sun * pw / 1000 * .75) - 1e-9), kw: kwh / (sun * .75), bat: kwh * days / (use / 100) / .9};
  }
  function update(){
    items.forEach(x => x.show());
    const a = items.reduce((t, x) => t + now(x), 0), b = items.reduce((t, x) => t + after(x), 0), pct = a ? Math.round((1 - b / a) * 100) : 0;
    $('sd-now').textContent = f(a); $('sd-then').textContent = f(b); $('sd-pct').textContent = pct + '% less';
    $('sd-fill').style.width = (a ? b / a * 100 : 0) + '%';

    const bill = parseFloat($('sd-bill').value) / 30.4;
    $('sd-check').textContent = !(bill > 0) ? 'Add a bill to check your list against it.'
      : `Your bill comes to ${f(bill)} kWh a day. Your list comes to ${f(a)}. ` + (a < bill * .85 ? 'Something is missing: look for heaters, pumps, old fridges and standby.' : a > bill * 1.15 ? 'The list is too high: check the hours, as most things run less than we think.' : 'That is close enough to plan with.');

    const next = items.filter(x => x.pick === 'keep' && now(x) > 0).map(offer).filter(o => o && o.kwh > .005).sort((p, q) => q.kwh - p.kwh).slice(0, 3), nb = $('sd-next');
    nb.textContent = '';
    if (!next.length) nb.append(el('p', 'part-lede', 'Nothing left to weigh. What remains is what you have chosen.'));
    next.forEach(({x, p, kwh}) => {
      const c = el('section', 'section'), t = el('button', 'try', NAMES[p] + ' it'); t.type = 'button'; t.onclick = () => { x.pick = p; update(); };
      c.append(el('h3', '', x.name), el('span', 'who', 'saves ' + f(kwh) + ' kWh a day'), el('p', '', p === 'cut' ? x.cut : x[p][1]), t); nb.append(c);
    });

    const A = size(a), B = size(b), body = $('sd-size'); body.textContent = '';
    if (!A) { const r = el('tr'), d = el('td', '', 'Fill in sun hours, panel size and battery use.'); d.colSpan = 4; r.append(d); body.append(r); }
    else {
      const pa = items.reduce((t, x) => t + peak(x), 0), pb = items.reduce((t, x) => t + peak(x, true), 0), w = v => Math.round(v / 100) / 10 + ' kW';
      [['Energy a day', f(a) + ' kWh', f(b) + ' kWh', f(a - b) + ' kWh'],
       ['Solar panels', `${A.panels} (${f(A.kw)} kW)`, `${B.panels} (${f(B.kw)} kW)`, `${A.panels - B.panels} panels`],
       ['Battery', f(A.bat) + ' kWh', f(B.bat) + ' kWh', f(A.bat - B.bat) + ' kWh'],
       ['If all ran at once', w(pa), w(pb), w(pa - pb)]].forEach(c => { const r = el('tr'); c.forEach(t => r.append(el('td', '', t))); body.append(r); });
    }
    save();
  }

  document.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => {
    items.forEach(x => {
      const p = b.dataset.plan;
      x.pick = p === 'keep' ? 'keep' : p === 'swap' ? (x.swap ? 'swap' : 'keep')
        : x.m === 'could' && x.cut ? 'cut' : x.swap ? 'swap' : x.trim ? 'trim' : 'keep';
    });
    update();
  });
  $('sd-add').onsubmit = e => { e.preventDefault(); const n = $('sd-name').value.trim(); if (!n) return; items.push({...custom('own-' + Date.now(), n), pick: 'keep', part: 50}); $('sd-name').value = ''; draw(); };
  $('sd-zero').onclick = () => { if (confirm('Set every item to none, so you can add your own?')) { items.forEach(x => { x.n = 0; x.pick = 'keep'; }); draw(); } };
  $('sd-reset').onclick = () => { if (confirm('Clear your list and go back to the example home?')) { items = fresh(); SET.forEach(id => $(id).value = SETDEF[id]); draw(); } };
  SET.forEach(id => $(id).addEventListener('input', update));
  load(); draw();
})();
