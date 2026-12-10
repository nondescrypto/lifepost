/* The Enneagram view of the Charting Pathways calculator: shows the type chosen in the
   form, with its full description and growth path, and the subtype when an instinct is chosen.
   Wing descriptions are still to be written.
   A choice is {type, wing, instinct}, kept in links as text such as "so 7w8". */
(function (global) {
  'use strict';
  const {TYPES, STRESS, GROWTH, CENTER_NAME, wings} = global.Enneagram;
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

  function render(el, r) {
    if (!r) {
      el.innerHTML = `<div class="pending"><h3>Add your type</h3>
        <p class="dim">Choose your Enneagram type in the form above.</p>
        <p><a href="symbolism.html#finding">Finding your type</a></p></div>`;
      return;
    }
    const label = (r.instinct ? INSTINCTS[r.instinct] + ' ' : '') + r.type + (r.wing ? 'w' + r.wing : '');
    const t = TYPES[r.type], link = n => `<a href="symbolism.html#type-${n}">${n} ${TYPES[n].name}</a>`;
    const facts = [['Centre', CENTER_NAME[t.center]], ['Core fear', t.fear], ['Core desire', t.desire],
      ['Growth', link(GROWTH[r.type])], ['Stress', link(STRESS[r.type])]];
    const soon = (title, name) => `<div class="tbl"><h4>${title}</h4><p>${name}</p><span class="soon">Coming soon</span></div>`;
    const box = (title, sub, text) => `<div class="tbl enn-box"><h4>${title}</h4>${sub ? `<p class="enn-q">${sub}</p>` : ''}<p>${text}</p></div>`;
    const d = global.EnneagramDeep && global.EnneagramDeep[r.type], g = d && d.path;
    const st = d && r.instinct ? d.subtypes[r.instinct] : null;
    const deep = !d ? '' : `
      <h3 class="enn-sub">Type Description</h3>
      <p class="enn-text">${d.essence}</p>
      <div class="tables">${box('The passion: ' + d.passion[0], '', d.passion[1])}${box('The mistake', d.fixation[0], d.fixation[1])}
        ${box('The defence: ' + d.defense[0], '', d.defense[1])}${box('The trap', d.trap[0], d.trap[1])}</div>
      ${st ? `<div class="tables">${box('Your subtype: ' + INSTINCTS[r.instinct] + ' ' + r.type, st[0] + (st[1] ? ' · the countertype' : ''), st[2])}</div>` : ''}
      <h3 class="enn-sub">Growth Path</h3>
      <p class="enn-text">${g.intro}</p>
      <div class="tables">${g.patterns.map(([h, p]) => box(h, '', p)).join('')}</div>
      <div class="tables">${box('Growth: toward ' + link(g.growth[0]), '', g.growth[1])}${box('Stress: toward ' + link(g.stress[0]), '', g.stress[1])}</div>
      <div class="tables">${box(g.vice + ' to ' + g.virtue, 'From vice to virtue', g.virtueText)}${st ? box('For the ' + INSTINCTS[r.instinct].toLowerCase() + ' ' + r.type, st[0], g.subtypes[r.instinct]) : ''}</div>
      <p class="note">After Beatrice Chestnut, <em>The Complete Enneagram</em> (2013), in our own words.</p>`;
    el.innerHTML = `<div class="enn-head"><b>${label}</b><h3>${t.name}</h3></div>
      <p class="enn-text">${t.text}</p>
      <div class="facts">${facts.map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>
      ${r.wing || (r.instinct && !st) ? `<div class="tables">${r.wing ? soon('Wing', link(r.wing)) : ''}${r.instinct && !st ? soon('Instinct', INSTINCTS[r.instinct]) : ''}</div>` : ''}
      ${deep}
      <p class="note"><a href="symbolism.html#type-${r.type}">Type ${r.type} in full</a> · <a href="symbolism.html#enneagram-personality">The Enneagram of Personality</a></p>`;
  }

  global.EnneagramView = {parse, format, render, INSTINCTS};
})(window);
