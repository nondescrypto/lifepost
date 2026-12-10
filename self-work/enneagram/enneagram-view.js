/* The Enneagram view of the Charting Pathways calculator: shows the type chosen in the
   form, with its wings, its lines of growth and stress drawn on a small symbol, its full
   description and growth path from Chestnut, and the subtype when an instinct is chosen.
   A choice is {type, wing, instinct}, kept in links as text such as "so 7w8". */
(function (global) {
  'use strict';
  const {TYPES, STRESS, GROWTH, CENTER_NAME, wings, WINGS} = global.Enneagram;
  const INSTINCTS = {sp: 'Self-preservation', so: 'Social', sx: 'Sexual'};
  let uid = 0;      // each drawing gets its own ids, since a page can hold nine of them

  // reads the text in a link, including the spelled-out instincts of older links; null if it makes no
  // sense. An instinct on its own ("so") is fine, and leaves the type to be chosen.
  function parse(text) {
    const m = text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().match(/^(?:(sp|self|so|sx|sexual)[a-z ]*?)? ?(?:([1-9])(?:w([1-9]))?)?$/);
    if (!m || !(m[1] || m[2])) return null;
    const type = +m[2] || null, wing = +m[3] || null;
    return {type, wing: type && wings(type).includes(wing) ? wing : null, instinct: {self: 'sp', sexual: 'sx'}[m[1]] || m[1] || null};
  }
  const format = r => (r.instinct ? r.instinct + ' ' : '') + r.type + (r.wing ? 'w' + r.wing : '');

  // a small Enneagram: the type ringed, its wings marked, growth solid green, stress dashed orange
  function symbol(n, wing) {
    const C = 120, R = 88, P = (k, r = R) => { const a = (k % 9) * 40 * Math.PI / 180; return [C + r * Math.sin(a), C - r * Math.cos(a)]; };
    const f = x => x.toFixed(1), pts = a => a.map(k => P(k).map(f).join(',')).join(' ');
    const COL = {gut: '#e6c84a', heart: '#c0673f', head: '#6f80c0'};
    const arrow = (from, to, col, dash) => {
      const [x1, y1] = P(from), [x2, y2] = P(to), dx = x2 - x1, dy = y2 - y1, k = 12 / Math.hypot(dx, dy);
      return `<line x1="${f(x1 + dx * k)}" y1="${f(y1 + dy * k)}" x2="${f(x2 - dx * k)}" y2="${f(y2 - dy * k)}" stroke="${col}" stroke-width="3"${dash ? ' stroke-dasharray="6 5"' : ''} marker-end="url(#enn-${dash ? 's' : 'g'})"/>`;
    };
    let s = `<defs><marker id="enn-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#7fb069"/></marker>
      <marker id="enn-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f08a24"/></marker></defs>
      <circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="rgba(242,239,233,.45)" stroke-width="1.2"/>
      <polygon points="${pts([9, 3, 6])}" fill="none" stroke="rgba(242,239,233,.22)"/><polygon points="${pts([1, 4, 2, 8, 5, 7])}" fill="none" stroke="rgba(242,239,233,.22)"/>
      ${arrow(n, GROWTH[n], '#7fb069', false)}${arrow(n, STRESS[n], '#f08a24', true)}`;
    for (let k = 1; k <= 9; k++) {
      const [x, y] = P(k), [lx, ly] = P(k, R + 20), w = wings(n).includes(k);
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${k === n ? 10 : 6}" fill="${COL[TYPES[k].center]}" stroke="${k === wing || (w && !wing) ? '#d9a441' : '#0b0b0b'}" stroke-width="${w ? 3 : 2}"/>
        <text x="${f(lx)}" y="${f(ly)}" fill="#f2efe9" font-size="${k === n ? 17 : 13}" text-anchor="middle" dominant-baseline="central" font-family="serif"${k === n ? ' font-weight="600"' : ''}>${k}</text>`;
    }
    return `<svg class="enn-sym" viewBox="0 0 240 240" role="img" aria-label="Type ${n} on the Enneagram, with its wings ${wings(n).join(' and ')}, growth toward ${GROWTH[n]} and stress toward ${STRESS[n]}">${s}</svg>`;
  }

  // opts.page: 'desc' or 'growth' renders one half for a type page in Symbolism, with no chosen wing or
  // instinct, no form hints and same-page links; opts.extra is added after the description tiers
  function render(el, r, opts = {}) {
    const page = opts.page, base = page ? '' : 'symbolism.html';
    if (!r) {
      el.innerHTML = `<div class="pending"><h3>Add your type</h3>
        <p class="dim">Choose your Enneagram type in the form above.</p>
        <p><a href="symbolism.html#personality-finding">Finding your type</a></p></div>`;
      return;
    }
    const label = (r.instinct ? INSTINCTS[r.instinct] + ' ' : '') + r.type + (r.wing ? 'w' + r.wing : '');
    const t = TYPES[r.type], link = k => `<a href="${base}#type-${k}">${k} ${TYPES[k].name}</a>`;
    const box = (title, sub, html, cls = '') => `<div class="tbl enn-box ${cls}"><h4>${title}</h4>${sub ? `<p class="enn-q">${sub}</p>` : ''}${html}</div>`;
    const gd = global.EnneagramDeep || {}, d = gd[r.type], g = d && d.path;
    const IN = {sp: 'Self-Preservation', so: 'Social', sx: 'Sexual'};
    const q = x => `<p class="enn-cq">${x}</p>`;
    const W = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'], n = r.type, [wa, wb] = wings(n);
    const plural = k => W[k] === 'Six' ? 'Sixes' : W[k] + 's';
    const vice = k => gd[k] ? gd[k].path.vice.toLowerCase() : '', virtue = k => gd[k] ? gd[k].path.virtue.toLowerCase() : '';
    const COL = {gut: '#e6c84a', heart: '#c0673f', head: '#6f80c0'};

    // the hero: a faded Enneagram, the type bright with its passion above, its two lines and their types
    function hero() {
      const C = 210, CY = 210, R = 132, ang = k => (k % 9) * 40 * Math.PI / 180;
      const P = (k, rr = R) => [C + rr * Math.sin(ang(k)), CY - rr * Math.cos(ang(k))];
      const f = x => x.toFixed(1), pts = a => a.map(k => P(k).map(f).join(',')).join(' ');
      const gr = GROWTH[n], sr = STRESS[n], u = ++uid;
      let o = `<defs><marker id="eh-g${u}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#7fb069"/></marker>
        <marker id="eh-s${u}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f08a24"/></marker></defs>
        <g opacity=".16" fill="none" stroke="#f2efe9" stroke-width="1.4"><circle cx="${C}" cy="${CY}" r="${R}"/><polygon points="${pts([9, 3, 6])}"/><polygon points="${pts([1, 4, 2, 8, 5, 7])}"/></g>`;
      const line = (to, col, word, id, dash) => {
        const [x1, y1] = P(n), [x2, y2] = P(to), dx = x2 - x1, dy = y2 - y1, k1 = 18 / Math.hypot(dx, dy), k2 = 13 / Math.hypot(dx, dy);
        const a = [x1 + dx * k1, y1 + dy * k1], b = [x2 - dx * k2, y2 - dy * k2];
        const [p, q2] = a[0] <= b[0] ? [a, b] : [b, a];          // write the word left to right, whichever way the line runs
        return `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${col}" stroke-width="3"${dash ? ' stroke-dasharray="7 6"' : ''} marker-end="url(#eh-${id}${u})"/>
          <path id="ehp-${id}${u}" d="M${f(p[0])},${f(p[1])} L${f(q2[0])},${f(q2[1])}" fill="none"/>
          <text font-size="14" letter-spacing="3" fill="${col}" dy="${dash ? 18 : -8}"><textPath href="#ehp-${id}${u}" startOffset="50%" text-anchor="middle">${word}</textPath></text>`;
      };
      o += line(gr, '#7fb069', 'RECLAIM', 'g', false) + line(sr, '#f08a24', 'STRESS', 's', true);
      for (let k = 1; k <= 9; k++) {
        const [x, y] = P(k), on = k === n || k === gr || k === sr;
        o += `<circle cx="${f(x)}" cy="${f(y)}" r="${k === n ? 15 : on ? 9 : 5}" fill="${COL[TYPES[k].center]}" opacity="${on ? 1 : .2}" stroke="#0b0b0b" stroke-width="2"/>`;
        if (!on) { const [lx, ly] = P(k, R + 22); o += `<text x="${f(lx)}" y="${f(ly)}" fill="#f2efe9" opacity=".2" font-size="14" text-anchor="middle" dominant-baseline="central" font-family="serif">${k}</text>`; }
      }
      // the type: its number, and its passion above it
      { const low = P(n)[1] > CY, [lx, ly] = P(n, R + (low ? 58 : 36));
        o += `<text x="${f(lx)}" y="${f(ly - 24)}" fill="${COL[t.center]}" font-size="14" letter-spacing="3" text-anchor="middle" dominant-baseline="central">${d ? d.passion[0].toUpperCase() : ''}</text>
          <text x="${f(lx)}" y="${f(ly)}" fill="${COL[t.center]}" font-size="34" font-weight="600" text-anchor="middle" dominant-baseline="central" font-family="serif">${n}</text>`; }
      // the two types the lines reach
      [[gr, '#7fb069'], [sr, '#f08a24']].forEach(([k, col]) => {
        const [x, y] = P(k), right = x >= C - 2, [lx, ly] = P(k, R + 26);
        o += `<text x="${f(lx + (right ? 4 : -4))}" y="${f(ly)}" fill="#f2efe9" font-size="18" text-anchor="${Math.abs(x - C) < 30 ? 'middle' : right ? 'start' : 'end'}" dominant-baseline="central" font-family="serif"><tspan fill="${col}" font-weight="600">${k}</tspan> · ${TYPES[k].name}</text>`;
      });
      return `<svg class="enn-hero-sym" viewBox="-140 -20 700 460" role="img" aria-label="Type ${n}, ${t.name}, with its passion ${d ? d.passion[0] : ''}; it reclaims ${gr} ${TYPES[gr].name} and goes to ${sr} ${TYPES[sr].name} under stress">${o}</svg>`;
    }
    const tremble = `<svg class="enn-tremble l" viewBox="0 0 20 70" aria-hidden="true"><path d="M14,4 l-5,6 l5,6 l-5,6 l5,6 l-5,6 l5,6 l-5,6 l5,6 l-5,6 l5,6" /><path d="M5,14 l-3,5 l3,5 l-3,5 l3,5 l-3,5 l3,5" /></svg>
      <svg class="enn-tremble r" viewBox="0 0 20 70" aria-hidden="true"><path d="M6,4 l5,6 l-5,6 l5,6 l-5,6 l5,6 l-5,6 l5,6 l-5,6 l5,6 l-5,6" /><path d="M15,14 l3,5 l-3,5 l3,5 l-3,5 l3,5 l-3,5" /></svg>`;
    const rays = `<svg class="enn-rays" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${
      [[50, 0, 50, -10], [20, 0, 16, -8], [80, 0, 84, -8], [50, 100, 50, 110], [20, 100, 16, 108], [80, 100, 84, 108],
       [0, 50, -7, 50], [0, 22, -6, 16], [0, 78, -6, 84], [100, 50, 107, 50], [100, 22, 106, 16], [100, 78, 106, 84]]
        .map(([a, b, c, e]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${e}"/>`).join('')}</svg>`;
    const heroPart = `<div class="enn-hero">
        <div class="enn-fear">${tremble}<b>Core fear</b><span>${t.fear}</span></div>
        ${hero()}
        <div class="enn-desire">${rays}<b>Core desire</b><span>${t.desire}</span></div></div>
      <p class="enn-cap">${CENTER_NAME[t.center]} · passion ${d ? d.passion[0].toLowerCase() : ''} · reclaims <span class="enn-g">${GROWTH[n]}</span> · stress <span class="enn-s">${STRESS[n]}</span></p>`;

    // wings: the number with two lines spreading out, the wing cards hanging from them
    const wingCard = (w) => { const [name, text] = WINGS[n + 'w' + w], mine = r.wing === w, other = r.wing && !mine;
      return `<div class="enn-wcard${mine ? ' mine' : ''}${other ? ' other' : ''}"><b>${n}w${w}</b><h4>${name}</h4>
        <p class="enn-q">${mine ? 'Your wing' : other ? 'Your other wing' : 'With a ' + W[w] + ' wing'}</p><p>${text}</p>
        <p class="dim">From ${link(w)}: ${TYPES[w].desire.charAt(0).toLowerCase() + TYPES[w].desire.slice(1)}.</p></div>`; };
    const [left, right] = n === 9 ? [8, 1] : n === 1 ? [9, 2] : [n - 1, n + 1];      // as they sit on the circle
    const wingsPart = `
      <h3 class="enn-sub">${r.wing ? 'Your wing' : 'Wings'}</h3>
      <div class="tables">${box('What a wing is', 'Riso and Hudson', q('Your basic type dominates your overall personality, while the wing complements it and adds important, sometimes contradictory, elements to your total personality.'))}
        ${box('A hybrid of neighbours', 'Naranjo, <em>Character and Neurosis</em>', q('When we consider the realm of passions alone, however, each of them may be understood as a hybrid of the two adjoining ones.'))}</div>
      <div class="enn-wings">
        <div class="enn-wtop"><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M44,10 C34,10 30,14 25,26 L25,40" class="${r.wing === left ? 'mine' : ''}"/><path d="M56,10 C66,10 70,14 75,26 L75,40" class="${r.wing === right ? 'mine' : ''}"/></svg>
          <span class="enn-wnum" style="color:${COL[t.center]}">${n}</span></div>
        <div class="enn-wrow">${wingCard(left)}${wingCard(right)}</div>
      </div>
      <p class="note">${r.wing || page ? '' : 'Choose a wing in the form to mark yours. '}The wing names are Riso and Hudson&rsquo;s; the notes on each are ours.</p>`;

    // type description: passion on top, mistake and defence side by side, the trap beneath
    const descPart = !d ? '' : `
      <h3 class="enn-sub">Type Description</h3>
      <div class="enn-lede">${q(d.intro)}</div>
      <div class="tables one">${box('The passion: ' + d.passion[0], '', q(d.passion[1]), 'wide')}</div>
      <div class="tables two">${box('The cognitive mistake', d.fixation[0], q(d.fixation[1]))}${box('The defense mechanism', d.defense[0], q(d.defense[1]))}</div>
      <div class="tables one">${box('The trap', d.trap[0], q(d.trap[1]), 'wide')}</div>`;

    // instinct: its nature, then the subtype; without one, all three
    const NATURE = {
      sp: ['for preserving the body and its life and functioning', 'Safety, health, food, money, home and comfort. Where it leads, attention goes first to having enough and being secure.'],
      so: ['for getting along with others and forming secure social bonds', 'Belonging, standing, role and the causes shared with others. Where it leads, attention goes first to who is here and where one fits.'],
      sx: ['for extending ourselves in the environment and through the generations', 'Intensity, attraction and bonding with particular people and things. Where it leads, attention goes first to what draws one in.']};
    const instCard = k => { const st = d.subtypes[k];
      return `<div class="enn-inst${r.instinct === k ? ' mine' : ''}">
        <div class="enn-nat"><b>${IN[k]} instinct</b><p class="enn-q">Riso and Hudson: &ldquo;${NATURE[k][0]}&rdquo;</p><p>${NATURE[k][1]}</p></div>
        <div class="enn-arrow" aria-hidden="true">&rarr;</div>
        ${box(`${IN[k]} ${W[n]}: &ldquo;${st[0]}&rdquo;`, st[1] ? 'The countertype, going against the passion' : 'Chestnut', q(st[2]))}</div>`; };
    const instPart = !d ? '' : `
      <h3 class="enn-sub">${r.instinct ? 'Your instinct' : 'The three instincts'}</h3>
      <p class="enn-text">${r.instinct ? `Alongside the type, one instinct tends to lead. Joined with the ${W[n]}&rsquo;s ${vice(n)}, it gives your subtype.`
        : `Alongside the type, one of three instincts tends to lead, and each gives the ${W[n]}&rsquo;s ${vice(n)} a different shape.${page ? '' : ' Choose an instinct in the form to mark yours.'}`}</p>
      ${(r.instinct ? [r.instinct] : ['sp', 'so', 'sx']).map(instCard).join('')}`;

    const linesPart = `
      <h3 class="enn-sub">Growth and stress</h3>
      <div class="enn-lines">${symbol(n, r.wing)}
        <div><p class="enn-text">Each type is joined by the inner lines to two others. Under pressure a ${W[n]} slides toward the <b class="enn-s">${STRESS[n]}</b>; at ease and growing it takes on the best of the <b class="enn-g">${GROWTH[n]}</b>.</p>
          <p class="enn-key"><span class="enn-g">&mdash;</span> Growth &nbsp; <span class="enn-s">- -</span> Stress &nbsp; <span class="enn-w">&#9675;</span> Wings</p></div></div>
      <div class="tables">
        ${box('Growth: toward ' + link(GROWTH[n]), 'Riso and Hudson&rsquo;s Direction of Integration', q('One line connects with a type that represents how a person of the first type behaves when they are moving toward health and growth.') + `<p>${TYPES[GROWTH[n]].text}</p>${virtue(GROWTH[n]) ? `<p class="dim">The ${GROWTH[n]}&rsquo;s virtue is ${virtue(GROWTH[n])}.</p>` : ''}`)}
        ${box('Stress: toward ' + link(STRESS[n]), 'Riso and Hudson&rsquo;s Direction of Disintegration', q('The other line goes to another type that represents how the person is likely to act out if they are under increased stress and pressure.') + `<p>${TYPES[STRESS[n]].text}</p>${vice(STRESS[n]) ? `<p class="dim">At its low side, the ${STRESS[n]}&rsquo;s passion is ${vice(STRESS[n])}; at its high side, ${virtue(STRESS[n])}.</p>` : ''}`)}
      </div>
      <div class="tables">${box('Each passion rests on the one before', 'Naranjo, <em>Character and Neurosis</em>',
          q('The lines connecting points 1 - 4 - 2 - 8 - 5 - 7 - 1 likewise indicate psychodynamic relations and that each passion may be understood as grounded in the previous one.')
          + `<p>Read this way, the ${W[n]}&rsquo;s ${vice(n)} grows out of the ${W[GROWTH[n]]}&rsquo;s ${vice(GROWTH[n])}: the ${GROWTH[n]} is covertly present in the ${n}.</p>`)}
        ${box('Both lines as growth', 'Chestnut&rsquo;s Inner Flow', `<p>Chestnut treats the stress point as the next challenge, to be taken on consciously at its high side, and the growth point as the qualities set aside in childhood, to be reclaimed. Her words for this ${W[n]} follow below.</p>`)}</div>
      <p class="note"><a href="${base}#personality-lines">The lines, in Ichazo, Naranjo, Riso and Hudson, and Chestnut</a></p>`;

    const growthPart = !d ? '' : `
      <h3 class="enn-sub">Growth Path</h3>
      <div class="tables">${box('Reclaim: ' + link(GROWTH[n]), 'Chestnut&rsquo;s &ldquo;child&ndash;heart&rdquo; point, against the arrow', q(g.growth), 'enn-reclaim')}
        ${box('Stress&ndash;growth: ' + link(STRESS[n]), 'Chestnut&rsquo;s &ldquo;stress&ndash;growth&rdquo; point, along the arrow', q(g.stress), 'enn-sgrowth')}</div>
      <h3 class="enn-sub small">The three main patterns, and what to do</h3>
      <div class="tables one">${g.patterns.map(([p, acts], k) => box(`<span class="enn-pn">${k + 1}</span> ${p}`, '', `<ul class="enn-todo">${acts.map(a => `<li>${a}</li>`).join('')}</ul>`, 'wide')).join('')}</div>
      <h3 class="enn-sub small">From vice to virtue</h3>
      <div class="enn-vv"><div class="enn-vice" style="border-color:${COL[t.center]}"><span>${g.vice}</span></div>
        <svg class="enn-vv-arrow" viewBox="0 0 80 20" aria-hidden="true"><line x1="2" y1="10" x2="70" y2="10"/><path d="M66,3 L78,10 L66,17"/></svg>
        ${box(`${g.vice} to ${g.virtue}`, '', q(g.viceText) + q(g.virtueText), 'enn-vvcard')}</div>
      <h3 class="enn-sub small">${r.instinct ? 'For your subtype' : 'For each subtype'}</h3>
      <div class="tables ${r.instinct ? 'one' : ''}">${(r.instinct ? [r.instinct] : ['sp', 'so', 'sx']).map(k =>
        box(`${IN[k]} ${W[n]}`, '&ldquo;' + d.subtypes[k][0] + '&rdquo;', q(g.subtypes[k]), r.instinct ? 'wide' : '')).join('')}</div>
      <p class="note">The passages set off with a gold rule in the description, instinct and growth path are quoted from Beatrice Chestnut, <em>The Complete Enneagram</em> (2013).</p>`;

    if (page === 'desc') { el.innerHTML = `<div class="enn-view">${opts.head || ''}<p class="enn-text">${t.text}</p>${heroPart}${descPart}${opts.extra || ''}${wingsPart}${instPart}${linesPart}${opts.foot || ''}</div>`; return; }
    if (page === 'growth') { el.innerHTML = `<div class="enn-view">${opts.head || ''}${growthPart}${opts.foot || ''}</div>`; return; }
    el.innerHTML = `<div class="enn-view"><div class="enn-head"><b>${label}</b><h3>${t.name}</h3></div>
      <p class="enn-text">${t.text}</p>
      ${heroPart}
      ${wingsPart}
      ${descPart}
      ${instPart}
      ${linesPart}
      ${growthPart}
      <p class="note"><a href="symbolism.html#type-${n}">Type ${n} in full</a> · <a href="symbolism.html#enneagram-personality">The Enneagram of Personality</a></p></div>`;
  }

  global.EnneagramView = {parse, format, render, INSTINCTS};
})(window);
