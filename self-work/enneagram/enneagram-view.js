/* The Enneagram view of the Charting Pathways calculator: shows the type chosen in the
   form, with its wings, its lines of growth and stress drawn on a small symbol, its full
   description and growth path from Chestnut, and the subtype when an instinct is chosen.
   A choice is {type, wing, instinct}, kept in links as text such as "so 7w8". */
(function (global) {
  'use strict';
  const {TYPES, STRESS, GROWTH, CENTER_NAME, wings, WINGS} = global.Enneagram;
  const INSTINCTS = {sp: 'Self-preservation', so: 'Social', sx: 'Sexual'};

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

  function render(el, r) {
    if (!r) {
      el.innerHTML = `<div class="pending"><h3>Add your type</h3>
        <p class="dim">Choose your Enneagram type in the form above.</p>
        <p><a href="symbolism.html#personality-finding">Finding your type</a></p></div>`;
      return;
    }
    const label = (r.instinct ? INSTINCTS[r.instinct] + ' ' : '') + r.type + (r.wing ? 'w' + r.wing : '');
    const t = TYPES[r.type], link = n => `<a href="symbolism.html#type-${n}">${n} ${TYPES[n].name}</a>`;
    const facts = [['Centre', CENTER_NAME[t.center]], ['Core fear', t.fear], ['Core desire', t.desire],
      ['Growth', link(GROWTH[r.type])], ['Stress', link(STRESS[r.type])]];
    const soon = (title, name) => `<div class="tbl"><h4>${title}</h4><p>${name}</p><span class="soon">Coming soon</span></div>`;
    const box = (title, sub, html) => `<div class="tbl enn-box"><h4>${title}</h4>${sub ? `<p class="enn-q">${sub}</p>` : ''}${html}</div>`;
    const d = global.EnneagramDeep && global.EnneagramDeep[r.type], g = d && d.path;
    const st = d && r.instinct ? d.subtypes[r.instinct] : null, IN = {sp: 'Self-Preservation', so: 'Social', sx: 'Sexual'};
    const q = t => `<p class="enn-cq">${t}</p>`;
    const W = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'], n = r.type, [wa, wb] = wings(n);
    const wingBox = (w, mine) => { const [name, text] = WINGS[n + 'w' + w];
      return box(`${n}w${w}: ${name}`, mine ? 'Your wing' : (r.wing ? 'Your other wing' : 'With a ' + W[w] + ' wing'),
        `<p>${text}</p><p class="dim">From ${link(w)}: ${TYPES[w].desire.charAt(0).toLowerCase() + TYPES[w].desire.slice(1)}${/[.!?]$/.test(TYPES[w].desire) ? '' : '.'}</p>`); };
    const wingsPart = `
      <h3 class="enn-sub">${r.wing ? 'Your wing' : 'Wings'}</h3>
      <p class="enn-text">The two types beside ${n} on the circle, ${wa} and ${wb}, are its wings. Most people lean toward one, which colours the type without changing its core motive.${r.wing ? '' : ' Choose a wing in the form to mark yours.'}</p>
      <div class="tables">${r.wing ? wingBox(r.wing, true) + wingBox(r.wing === wa ? wb : wa, false) : wingBox(wa) + wingBox(wb)}</div>
      <div class="tables">${box('What a wing is', 'Riso and Hudson', q('Your basic type dominates your overall personality, while the wing complements it and adds important, sometimes contradictory, elements to your total personality.'))}
        ${box('A hybrid of neighbours', 'Naranjo, <em>Character and Neurosis</em>', q('When we consider the realm of passions alone, however, each of them may be understood as a hybrid of the two adjoining ones.'))}</div>
      <p class="note">The wing names are Riso and Hudson&rsquo;s; the notes on each are ours.</p>`;
    const gd = global.EnneagramDeep || {}, vice = k => gd[k] ? gd[k].path.vice.toLowerCase() : '', virtue = k => gd[k] ? gd[k].path.virtue.toLowerCase() : '';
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
      <p class="note"><a href="symbolism.html#personality-lines">The lines, in Ichazo, Naranjo, Riso and Hudson, and Chestnut</a></p>`;
    const deep = !d ? '' : `
      <h3 class="enn-sub">Type Description</h3>
      <div class="enn-lede">${q(d.intro)}</div>
      <div class="tables">${box('The passion: ' + d.passion[0], '', q(d.passion[1]))}${box('The cognitive mistake', d.fixation[0], q(d.fixation[1]))}
        ${box('The defense mechanism', d.defense[0], q(d.defense[1]))}${box('The trap', d.trap[0], q(d.trap[1]))}</div>
      ${st ? `<div class="tables">${box('Your subtype: ' + IN[r.instinct] + ' ' + r.type, '&ldquo;' + st[0] + '&rdquo;' + (st[1] ? ' · the countertype' : ''), q(st[2]))}</div>` : ''}
      ${linesPart}
      <h3 class="enn-sub">Growth Path</h3>
      <div class="tables">${box('Growth: go to ' + link(GROWTH[r.type]), 'Chestnut&rsquo;s &ldquo;child&ndash;heart&rdquo; point: what to reclaim', q(g.growth))}
        ${box('Stress: go to ' + link(STRESS[r.type]), 'Chestnut&rsquo;s &ldquo;stress&ndash;growth&rdquo; point: the challenge ahead', q(g.stress))}</div>
      <div class="tables">${g.patterns.map(([p, acts]) => box(p, '', `<ul>${acts.map(a => `<li>${a}</li>`).join('')}</ul>`)).join('')}</div>
      <div class="tables">${box(g.vice + ' to ' + g.virtue, 'From vice to virtue', q(g.virtueText))}${st ? box('For the ' + IN[r.instinct] + ' ' + r.type, '&ldquo;' + st[0] + '&rdquo;', q(g.subtypes[r.instinct])) : ''}</div>
      <p class="note">Quoted from Beatrice Chestnut, <em>The Complete Enneagram</em> (2013).</p>`;
    el.innerHTML = `<div class="enn-head"><b>${label}</b><h3>${t.name}</h3></div>
      <p class="enn-text">${t.text}</p>
      <div class="facts">${facts.map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>
      ${r.instinct && !st ? `<div class="tables">${soon('Instinct', INSTINCTS[r.instinct])}</div>` : ''}
      ${wingsPart}
      ${deep}
      <p class="note"><a href="symbolism.html#type-${r.type}">Type ${r.type} in full</a> · <a href="symbolism.html#enneagram-personality">The Enneagram of Personality</a></p>`;
  }

  global.EnneagramView = {parse, format, render, INSTINCTS};
})(window);
