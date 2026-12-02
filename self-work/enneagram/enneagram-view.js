/* The Enneagram view of the birth chart calculator. Reads what was typed (7, 7w8,
   social 7w8, sp 7...) and shows the type. Wings and instincts are recognised;
   their descriptions are still to be written. */
(function (global) {
  'use strict';
  const {TYPES, STRESS, GROWTH, CENTER_NAME, wings} = global.Enneagram;
  const INSTINCTS = {sp: 'Self-preservation', so: 'Social', sx: 'Sexual'};
  const INST = '(sp|self ?pres(?:ervation)?|so|soc|social|sx|sexual)';
  const SHAPE = new RegExp(`^(?:${INST} ?)?(?:type ?)?([1-9])(?: ?w(?:ing)? ?([1-9]))?(?: ?${INST})?$`);
  const instKey = t => !t ? null : t === 'sp' || t.startsWith('self') ? 'sp' : t.startsWith('so') ? 'so' : 'sx';

  // null when blank, {error} when it can't be read, otherwise {type, wing, instinct, label}
  function parse(text) {
    const s = text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (!text.trim()) return null;
    const m = s.match(SHAPE);
    if (!m || (m[1] && m[4])) return {error: 'Enter a type like 7, 7w8 or social 7w8.'};
    const type = +m[2], wing = m[3] ? +m[3] : null, instinct = instKey(m[1] || m[4]);
    if (wing && !wings(type).includes(wing)) return {error: `A ${type} can only have a ${wings(type).join(' or ')} wing.`};
    return {type, wing, instinct, label: (instinct ? INSTINCTS[instinct] + ' ' : '') + type + (wing ? 'w' + wing : '')};
  }

  function render(el, text) {
    const r = parse(text);
    if (!r || r.error) {
      el.innerHTML = `<div class="pending"><h3>${r ? 'Type not recognised' : 'Add your type'}</h3>
        <p class="dim">${r ? r.error : 'Enter your Enneagram type in the form above, such as 7, 7w8 or social 7w8.'}</p>
        <p><a href="enneagram.html#finding">Finding your type</a></p></div>`;
      return;
    }
    const t = TYPES[r.type], link = n => `<a href="enneagram.html#type-${n}">${n} ${TYPES[n].name}</a>`;
    const facts = [['Centre', CENTER_NAME[t.center]], ['Core fear', t.fear], ['Core desire', t.desire],
      ['Growth', link(GROWTH[r.type])], ['Stress', link(STRESS[r.type])]];
    const soon = (title, name) => `<div class="tbl"><h4>${title}</h4><p>${name}</p><span class="soon">Coming soon</span></div>`;
    el.innerHTML = `<div class="enn-head"><b>${r.label}</b><h3>${t.name}</h3></div>
      <p class="enn-text">${t.text}</p>
      <div class="facts">${facts.map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>
      ${r.wing || r.instinct ? `<div class="tables">${r.wing ? soon('Wing', link(r.wing)) : ''}${r.instinct ? soon('Instinct', INSTINCTS[r.instinct]) : ''}</div>` : ''}
      <p class="note"><a href="enneagram.html">The Enneagram of Personality</a></p>`;
  }

  global.EnneagramView = {parse, render};
})(window);
