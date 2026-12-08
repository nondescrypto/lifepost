/* Charting The Path (charting-the-path.html): two timers, a Vipassana sitting and work in measure.
   Bells are made with Web Audio: a temple gong built from inharmonic partials that ring and fade,
   with a soft mallet strike. Timing follows the audio clock, and the bells still to come are
   scheduled on it in advance, so they ring on time even if the page is in the background. */
(() => {
  const $ = id => document.getElementById(id);
  const PARTS = [[1, 1, 11], [2.01, .55, 8], [2.76, .5, 7], [4.07, .28, 5], [5.43, .2, 3.6], [6.8, .12, 2.6], [8.93, .08, 1.8]];  // ratio, level, seconds to fade
  const R = 2 * Math.PI * 110;
  let ctx, master, lock;
  const running = {};                               // which timers are going: the screen stays awake while any is

  /* ---------- shared: sound, the screen, the clock face ---------- */
  function audio(){
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = +$('vt-vol').value;
      const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  // f0: the gong's lowest note; fade: how long it rings, as a share of the full gong
  function gong(t, f0 = 124, level = 1, fade = 1){
    const nodes = [];
    PARTS.forEach(([r, a, d]) => [1, 1.0023].forEach((det, k) => {      // a slightly detuned twin for each partial gives the slow beating
      const o = ctx.createOscillator(), g = ctx.createGain(), D = d * fade;
      o.frequency.value = f0 * r * det;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(a * (k ? .45 : 1) * .28 * level, t + .006);
      g.gain.exponentialRampToValueAtTime(.0001, t + D);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + D + .1); nodes.push(o);
    }));
    const len = Math.floor(.06 * ctx.sampleRate), buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), ng = ctx.createGain();
    n.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 1.4; ng.gain.value = .12 * level;
    n.connect(bp); bp.connect(ng); ng.connect(master); n.start(t); nodes.push(n);
    return nodes;
  }
  const hush = nodes => nodes.forEach(n => { try { n.stop(); } catch (e) {} });

  async function awake(){
    const on = Object.values(running).some(Boolean);
    try {
      if (on && 'wakeLock' in navigator && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); }
      if (!on && lock) { await lock.release(); lock = null; }
    } catch (e) {}
  }
  const fmt = s => { s = Math.max(0, Math.ceil(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const load = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  // one bell volume for both timers: either slider moves both
  const vols = [$('vt-vol'), $('wt-vol')];
  { const v = load('vipassana-timer-1').vol; if (v != null) vols.forEach(i => { i.value = v; }); }
  vols.forEach(i => i.addEventListener('input', () => {
    vols.forEach(j => { j.value = i.value; });
    if (master) master.gain.value = +i.value;
    store('vipassana-timer-1', Object.assign(load('vipassana-timer-1'), {vol: +i.value}));
  }));

  /* ---------- the sitting: three bells to begin, three to end ---------- */
  {
    const KEY = 'vipassana-timer-1', GAP = 8;          // seconds between the three bells
    let mins = 60, state = 'idle', t0 = 0, left = 0, closing = [], tick;
    { const s = load(KEY); if ([15, 30, 45, 60].includes(s.mins)) mins = s.mins; }
    const save = () => store(KEY, Object.assign(load(KEY), {mins}));
    const three = t => [0, 1, 2].flatMap(i => gong(t + i * GAP));
    const go = on => { running.sit = on; awake(); };

    function show(rem){
      $('vt-time').textContent = fmt(rem);
      $('vt-ring').style.strokeDashoffset = R * (1 - rem / (mins * 60));
      if (state === 'running') document.title = fmt(rem) + ' · Sitting';
      else if (!running.work) document.title = 'Charting The Path';
    }
    function ui(){
      $('vt-go').textContent = {idle: 'Begin', running: 'Pause', paused: 'Resume', done: 'Begin again'}[state];
      $('vt-end').hidden = !(state === 'running' || state === 'paused');
      $('vt-state').textContent = {idle: '', running: 'Sitting', paused: 'Paused', done: 'Complete'}[state];
      [...$('vt-len').children].forEach(b => { b.setAttribute('aria-pressed', +b.dataset.m === mins); b.disabled = state === 'running' || state === 'paused'; });
      $('vt-test').disabled = state === 'running';
    }
    function loop(){
      const rem = mins * 60 - (ctx.currentTime - t0);
      show(rem);
      if (rem <= 0) { state = 'done'; clearInterval(tick); closing = []; go(false); show(0); ui(); }
    }
    function run(rem){
      t0 = ctx.currentTime - (mins * 60 - rem);
      closing = three(ctx.currentTime + rem);
      state = 'running'; clearInterval(tick); tick = setInterval(loop, 250); go(true); ui(); loop();
    }
    $('vt-go').addEventListener('click', () => {
      audio();
      if (state === 'idle' || state === 'done') { const start = ctx.currentTime + .15; three(start); t0 = start; run(mins * 60); return; }
      if (state === 'running') { left = mins * 60 - (ctx.currentTime - t0); hush(closing); closing = []; clearInterval(tick); state = 'paused'; go(false); ui(); return; }
      if (state === 'paused') run(left);
    });
    $('vt-end').addEventListener('click', () => { hush(closing); closing = []; clearInterval(tick); state = 'idle'; go(false); show(mins * 60); ui(); });
    $('vt-len').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; mins = +b.dataset.m; save(); if (state === 'done') state = 'idle'; show(mins * 60); ui(); });
    $('vt-test').addEventListener('click', () => { audio(); gong(ctx.currentTime + .05); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && state === 'running') { awake(); loop(); } });
    $('vt-ring').style.strokeDasharray = R;
    show(mins * 60); ui();
  }

  /* ---------- work in measure: work, rest, round after round; a long rest after every fourth ----------
     The rounds are laid out from the start time, so where you are is worked out from the clock alone,
     and the bells for the next few hours are scheduled as soon as it starts (or resumes). */
  {
    const KEY = 'work-timer-1', AHEAD = 12;             // phase changes to schedule in advance
    let set = {w: 25, r: 5, l: 15}, state = 'idle', t0 = 0, done = 0, pausedAt = 0, bells = [], tick, upto = 0, uptoStart = 0;
    { const s = load(KEY); if (s.w) set = s; }
    const go = on => { running.work = on; awake(); };
    // the phases, in order: work, rest, work, rest, work, rest, work, long rest, and again
    const phase = i => i % 2 === 0 ? {kind: 'work', len: set.w * 60, round: i / 2 + 1}
                                   : (i + 1) % 8 === 0 ? {kind: 'long', len: set.l * 60, round: (i + 1) / 2} : {kind: 'rest', len: set.r * 60, round: (i + 1) / 2};
    function where(el){                                 // which phase el seconds in falls in, and how much of it is left
      let i = 0, start = 0;
      while (start + phase(i).len <= el) { start += phase(i).len; i++; }
      return {i, p: phase(i), rem: start + phase(i).len - el, start};
    }
    // a lighter, higher bell than the sitting's: one for work, two for a rest, three for a long rest
    const ring = (t, kind) => [...Array(kind === 'work' ? 1 : kind === 'rest' ? 2 : 3).keys()].flatMap(k => gong(t + k * 2.6, 196, .8, .55));
    // bells for the phase changes after phase upto (which starts uptoStart in); more are added as it runs
    function extend(){
      for (let n = 0; n < AHEAD; n++) { uptoStart += phase(upto).len; upto++; bells.push(...ring(t0 + uptoStart, phase(upto).kind)); }
    }
    function schedule(el){
      hush(bells); bells = [];
      ({i: upto, start: uptoStart} = where(el)); extend();
    }
    const elapsed = () => state === 'paused' ? pausedAt : ctx.currentTime - t0;

    function show(){
      const el = state === 'idle' ? 0 : elapsed(), {i, p, rem} = where(el);
      const label = {work: 'Work', rest: 'Rest', long: 'Long rest'}[p.kind];
      $('wt-time').textContent = fmt(state === 'idle' ? set.w * 60 : rem);
      $('wt-ring').style.strokeDashoffset = R * (1 - (state === 'idle' ? 1 : rem / p.len));
      $('wt-ring').style.stroke = p.kind === 'work' || state === 'idle' ? '' : 'var(--sage, #7c9a6a)';
      $('wt-state').textContent = state === 'idle' ? '' : state === 'paused' ? 'Paused' : label;
      done = Math.floor((i + 1) / 2);
      $('wt-rounds').textContent = state === 'idle' ? '' : 'Round ' + p.round + (done ? ' · ' + done + ' done' : '');
      if (state === 'running' && i > upto - 4) extend();     // running low on bells ahead: add more
      if (state === 'running') document.title = fmt(rem) + ' · ' + label;
      else if (!running.sit) document.title = 'Charting The Path';
      return i;
    }
    function ui(){
      $('wt-go').textContent = {idle: 'Begin', running: 'Pause', paused: 'Resume'}[state];
      $('wt-end').hidden = $('wt-skip').hidden = state === 'idle';
      [...$('wt-len').children].forEach(b => { b.setAttribute('aria-pressed', +b.dataset.w === set.w); b.disabled = state !== 'idle'; });
    }
    function start(at){
      state = 'running'; t0 = ctx.currentTime - at; schedule(at);
      clearInterval(tick); tick = setInterval(show, 250); go(true); ui(); show();
    }
    $('wt-go').addEventListener('click', () => {
      audio();
      if (state === 'idle') { ring(ctx.currentTime + .1, 'work'); start(0); return; }
      if (state === 'running') { pausedAt = elapsed(); hush(bells); bells = []; clearInterval(tick); state = 'paused'; go(false); ui(); show(); return; }
      start(pausedAt);
    });
    // skip: on to the start of the next phase, with its bell now
    $('wt-skip').addEventListener('click', () => {
      audio();
      const el = elapsed(), {i, start: s} = where(el), next = s + phase(i).len;
      ring(ctx.currentTime + .05, phase(i + 1).kind);
      if (state === 'paused') { pausedAt = next; show(); return; }
      start(next);
    });
    $('wt-end').addEventListener('click', () => { hush(bells); bells = []; clearInterval(tick); state = 'idle'; go(false); ui(); show(); });
    $('wt-len').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      set = {w: +b.dataset.w, r: +b.dataset.r, l: +b.dataset.l}; store(KEY, set); ui(); show();
    });
    $('wt-test').addEventListener('click', () => { audio(); ring(ctx.currentTime + .05, 'work'); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && state === 'running') { awake(); show(); } });
    $('wt-ring').style.strokeDasharray = R;
    ui(); show();
  }
})();
