/* Draws a Human Design chart (from hd.js) into an element: the key facts, the
   bodygraph between its Design and Personality columns, and the centres and
   channels. Shared by the calculator and the astrology page. */
(function (global) {
  'use strict';
  const H = global.HumanDesign;
  const VS = '\uFE0E';

  /* ---------- bodygraph geometry (viewBox 400 × 580) ---------- */
  const SHAPES = {
    head:   [[200,20],[235,80],[165,80]],
    ajna:   [[165,105],[235,105],[200,165]],
    throat: [[170,190],[230,190],[230,250],[170,250]],
    g:      [[200,270],[245,315],[200,360],[155,315]],
    heart:  [[278,322],[302,365],[252,365]],
    spleen: [[22,380],[100,435],[22,490]],
    sacral: [[165,395],[235,395],[235,465],[165,465]],
    solar:  [[378,380],[378,490],[300,435]],
    root:   [[165,500],[235,500],[235,560],[165,560]]
  };
  const FILL = {head:'#d9b45a', ajna:'#7c9a6a', throat:'#a87a4c', g:'#d9b45a', heart:'#c9553f',
                spleen:'#a87a4c', sacral:'#c9553f', solar:'#a87a4c', root:'#a87a4c'};
  // where each gate sits on its centre's outline
  const GATE_XY = {
    64:[178,80], 61:[200,80], 63:[222,80],
    47:[178,105], 24:[200,105], 4:[222,105], 17:[184,137], 11:[216,137], 43:[200,165],
    62:[180,190], 23:[200,190], 56:[220,190], 16:[170,205], 20:[170,235], 35:[230,200], 12:[230,215], 45:[230,235],
    31:[180,250], 8:[200,250], 33:[220,250],
    1:[200,270], 7:[182,288], 13:[218,288], 10:[155,315], 25:[245,315], 15:[182,342], 2:[200,360], 46:[218,342],
    21:[278,322], 51:[264,345], 26:[262,365], 40:[299,360],
    48:[38,391], 57:[53,402], 44:[69,413], 50:[84,424], 18:[45,474], 28:[65,460], 32:[84,446],
    5:[180,395], 14:[200,395], 29:[220,395], 34:[165,410], 27:[165,445], 59:[235,445], 42:[180,465], 3:[200,465], 9:[220,465],
    6:[300,435], 37:[320,421], 22:[339,408], 36:[359,394], 49:[320,449], 55:[339,463], 30:[359,476],
    53:[180,500], 60:[200,500], 52:[220,500], 54:[165,512], 38:[165,530], 58:[165,548], 19:[235,512], 39:[235,530], 41:[235,548]
  };
  const ROUTES = {'20-34': [[150,262],[138,300],[138,385]]};      // keeps the channel outside the G centre
  const centroid = k => { const p = SHAPES[k]; return [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length]; };

  function splitPath(pts){            // cut a polyline in half by length
    const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let half = seg.reduce((a, b) => a + b, 0) / 2;
    const first = [pts[0]];
    for (let i = 0; i < seg.length; i++){
      if (half <= seg[i]){
        const t = half / seg[i], m = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
        first.push(m);
        return [first, [m, ...pts.slice(i + 1)]];
      }
      half -= seg[i]; first.push(pts[i + 1]);
    }
  }
  const poly = (pts, attrs) => `<polyline points="${pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke-linecap="butt" ${attrs}/>`;

  function drawBodygraph(r){
    let s = '';
    // channels: an empty tube for each, then each half coloured by its own gate
    H.CHANNELS.forEach(([a, b]) => {
      const pts = [GATE_XY[a], ...(ROUTES[`${a}-${b}`] || []), GATE_XY[b]];
      s += poly(pts, 'stroke="rgba(242,239,233,.13)" stroke-width="7"');
      const [ha, hb] = splitPath(pts);
      [[a, ha], [b, hb]].forEach(([gate, half]) => {
        const g = r.gates[gate];
        if (!g) return;
        if (g.d) s += poly(half, 'stroke="var(--des)" stroke-width="5"');
        if (g.p) s += poly(half, `stroke="var(--pers)" stroke-width="5" ${g.d ? 'stroke-dasharray="4 4"' : ''}`);
      });
    });
    // centres
    for (const [k, pts] of Object.entries(SHAPES)){
      const def = r.defined.has(k);
      s += `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${def ? FILL[k] : '#16161a'}" stroke="${def ? FILL[k] : 'rgba(242,239,233,.5)'}"
        stroke-width="1.5" stroke-linejoin="round"><title>${H.CENTERS[k].name}: ${def ? 'defined' : 'open'}</title></polygon>`;
    }
    // gate numbers, nudged inside their centre
    for (const [gate, [x, y]] of Object.entries(GATE_XY)){
      const k = H.CENTER_OF[gate], [cx, cy] = centroid(k);
      const d = Math.hypot(cx - x, cy - y) || 1, off = Math.min(10, d * 0.45);
      const tx = x + (cx - x) / d * off, ty = y + (cy - y) / d * off;
      const on = r.gates[gate], def = r.defined.has(k);
      const fill = def ? (on ? '#0a0a0b' : 'rgba(10,10,11,.55)') : (on ? 'var(--paper)' : 'rgba(242,239,233,.4)');
      s += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="8" font-weight="${on ? 700 : 400}" fill="${fill}" text-anchor="middle" dominant-baseline="central">${gate}</text>`;
    }
    return s;
  }

  const MARKUP = `
      <div class="facts"></div>
      <div class="chart">
        <div class="col d"><h4>Design</h4><ol class="desList"></ol></div>
        <div class="bg"><svg class="bodygraph" viewBox="0 0 400 580" role="img" aria-label="Bodygraph"></svg></div>
        <div class="col p"><h4>Personality</h4><ol class="persList"></ol></div>
      </div>
      <div class="detail">
        <section class="section"><h2>Defined centres</h2><ul class="centersList"></ul></section>
        <section class="section"><h2>Channels</h2><ul class="channelList"></ul></section>
      </div>`;

  function render(el, r){
    el.innerHTML = MARKUP;
    const $ = sel => el.querySelector(sel);
    const cross = `${r.cross.angle ? r.cross.angle + ' Cross' : 'Cross'} (${r.cross.gates[0]}/${r.cross.gates[1]} | ${r.cross.gates[2]}/${r.cross.gates[3]})`;
    $('.facts').innerHTML = [['Type', r.type], ['Strategy', r.strategy], ['Inner authority', r.authority], ['Profile', r.profile],
      ['Definition', r.definition], ['Signature / not-self', r.signature.join(' / ')], ['Incarnation cross', cross]]
      .map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('');

    const row = a => `<li title="${a.name}"><span class="g">${a.glyph}${VS}</span><span>${a.gate}.${a.line}</span></li>`;
    $('.desList').innerHTML = r.designActs.map(row).join('');
    $('.persList').innerHTML = r.personality.map(row).join('');

    $('.centersList').innerHTML = Object.entries(H.CENTERS).map(([k, c]) =>
      `<li>${r.defined.has(k) ? '●' : '○'} ${c.name} <span style="opacity:.6">(${r.defined.has(k) ? 'defined' : 'open'})</span></li>`).join('');
    $('.channelList').innerHTML = r.channels.length
      ? r.channels.map(c => `<li>${c.gates.join('–')} <span style="opacity:.6">(${H.CENTERS[c.centers[0]].name} – ${H.CENTERS[c.centers[1]].name})</span></li>`).join('')
      : '<li>No defined channels</li>';
    $('.bodygraph').innerHTML = drawBodygraph(r);
  }

  global.HumanDesignView = {render};
})(window);
