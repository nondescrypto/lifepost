/* Vipassana timer. Bells are made with Web Audio: a low temple gong built from inharmonic partials
   that ring and fade, with a soft mallet strike. Timing follows the audio clock, and the closing
   bells are scheduled on it in advance, so they ring on time even if the page is in the background. */
(() => {
  const $ = id => document.getElementById(id), KEY = 'vipassana-timer-1';
  const GAP = 8;                                    // seconds between the three bells
  const F0 = 124;                                   // the gong's lowest note, Hz
  const PARTS = [[1, 1, 11], [2.01, .55, 8], [2.76, .5, 7], [4.07, .28, 5], [5.43, .2, 3.6], [6.8, .12, 2.6], [8.93, .08, 1.8]];  // ratio, level, seconds to fade
  const R = 2 * Math.PI * 110;
  let ctx, master, mins = 60, state = 'idle', t0 = 0, left = 0, closing = [], tick, lock;

  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { if ([15, 30, 45, 60].includes(s.mins)) mins = s.mins; if (s.vol != null) $('vt-vol').value = s.vol; } } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({mins, vol: +$('vt-vol').value})); } catch (e) {} };

  function audio(){
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = +$('vt-vol').value;
      const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function gong(t){
    const nodes = [];
    PARTS.forEach(([r, a, d]) => [1, 1.0023].forEach((det, k) => {      // a slightly detuned twin for each partial gives the slow beating
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = F0 * r * det;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(a * (k ? .45 : 1) * .28, t + .006);
      g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .1); nodes.push(o);
    }));
    const len = Math.floor(.06 * ctx.sampleRate), buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), ng = ctx.createGain();
    n.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 1.4; ng.gain.value = .12;
    n.connect(bp); bp.connect(ng); ng.connect(master); n.start(t); nodes.push(n);
    return nodes;
  }
  const three = t => [0, 1, 2].flatMap(i => gong(t + i * GAP));
  const hush = nodes => nodes.forEach(n => { try { n.stop(); } catch (e) {} });

  async function awake(on){
    try {
      if (on && 'wakeLock' in navigator && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); }
      if (!on && lock) { await lock.release(); lock = null; }
    } catch (e) {}
  }

  const fmt = s => { s = Math.max(0, Math.ceil(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  function show(rem){
    const dur = mins * 60;
    $('vt-time').textContent = fmt(rem);
    $('vt-ring').style.strokeDashoffset = R * (1 - rem / dur);
    document.title = state === 'running' ? fmt(rem) + ' · Mapping the Mind' : 'Mapping the Mind';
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
    if (rem <= 0) { state = 'done'; clearInterval(tick); closing = []; awake(false); show(0); ui(); }
  }
  function run(rem){
    t0 = ctx.currentTime - (mins * 60 - rem);
    closing = three(ctx.currentTime + rem);
    state = 'running'; clearInterval(tick); tick = setInterval(loop, 250); awake(true); ui(); loop();
  }

  $('vt-go').addEventListener('click', () => {
    audio();
    if (state === 'idle' || state === 'done') { const start = ctx.currentTime + .15; three(start); t0 = start; run(mins * 60); return; }
    if (state === 'running') { left = mins * 60 - (ctx.currentTime - t0); hush(closing); closing = []; clearInterval(tick); state = 'paused'; awake(false); ui(); return; }
    if (state === 'paused') run(left);
  });
  $('vt-end').addEventListener('click', () => { hush(closing); closing = []; clearInterval(tick); state = 'idle'; awake(false); show(mins * 60); ui(); });
  $('vt-len').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; mins = +b.dataset.m; save(); if (state === 'done') state = 'idle'; show(mins * 60); ui(); });
  $('vt-vol').addEventListener('input', () => { if (master) master.gain.value = +$('vt-vol').value; save(); });
  $('vt-test').addEventListener('click', () => { audio(); gong(ctx.currentTime + .05); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && state === 'running') { awake(true); loop(); } });

  $('vt-ring').style.strokeDasharray = R;
  show(mins * 60); ui();
})();
