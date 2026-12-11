/* The Ayurveda view of Charting Pathways: suggestions chosen from the site's own Ayurveda tables
   (window.AyurData) for a constitution and for what is out of balance now.
   An answer is {con: 'vp', now: {v: '+', p: '', k: '-'}}: con is the birth constitution (prakruti),
   one to three letters; now marks a dosha high (+) or low (-) at present (vikruti).
   How it reads them: whatever is high is calmed first. Where nothing is marked, the strongest
   dosha of the constitution is kept from rising. Among the things that calm what is high, those
   that also lift what is low come first, and those that lower it further are left out. */
(function (global) {
  'use strict';
  const D = global.AyurData, NAME = {v: 'Vata', p: 'Pitta', k: 'Kapha'}, KEYS = ['v', 'p', 'k'];
  const COL = {v: '#8fa6c9', p: '#d9774a', k: '#7c9a6a'};
  const FULL = 'flowing-body.html#';
  const val = c => c === '-' ? -1 : c === '+' ? 1 : c === 'x' ? .5 : 0;

  // the codes in links: "vp" for the constitution, "p+v-" for now
  function parse(con, now) {
    const c = (con || '').toLowerCase().replace(/[^vpk]/g, '');
    const n = {v: '', p: '', k: ''};
    (now || '').toLowerCase().replace(/([vpk])([+-])/g, (_, d, s) => { n[d] = s; });
    const con2 = [...new Set(c)].join('');
    return con2 || KEYS.some(d => n[d]) ? {con: con2, now: n} : null;
  }
  const format = a => ({con: a.con, now: KEYS.map(d => a.now[d] ? d + a.now[d] : '').join('')});

  // who to calm, who to lift
  function focus(a) {
    const high = KEYS.filter(d => a.now[d] === '+'), low = KEYS.filter(d => a.now[d] === '-');
    if (high.length) return {high, low, keep: false};
    if (a.con) return {high: [a.con[0]], low, keep: true};              // keep the leading dosha from rising
    return {high: [], low, keep: false};
  }
  // an item's effect code -> {score, avoid, note}
  function judge(code, f) {
    if (!code) return null;
    const e = {v: val(code[0]), p: val(code[1]), k: val(code[2])};
    if (f.high.some(d => e[d] >= 1)) return {avoid: true};
    let score = 0, lifts = [];
    f.high.forEach((d, i) => { score += -e[d] * (i ? 1.5 : 2); });
    f.low.forEach(d => { if (e[d] > 0) { score += .75; lifts.push(d); } else if (e[d] < 0) score -= 1.25; });
    if (f.high.some(d => e[d] > 0)) score -= 1;                         // "can raise": allowed, but behind the rest
    return {score, lifts, care: f.high.some(d => e[d] > 0)};
  }
  function sort(list, codeOf, f) {
    const good = [], bad = [];
    list.forEach(x => { const j = judge(codeOf(x), f); if (!j) return; if (j.avoid) bad.push(x); else if (j.score > 0) good.push([x, j]); });
    good.sort((a, b) => b[1].score - a[1].score);
    return {good, bad};
  }
  const words = ds => ds.map(d => NAME[d]).join(' and ');
  const chip = (text, j, extra = '') => `<span class="ay-chip${j && j.lifts && j.lifts.length ? ' lift' : ''}${j && j.care ? ' care' : ''}"${extra}>${text}${
    j && j.lifts && j.lifts.length ? `<small> lifts ${words(j.lifts).toLowerCase()}</small>` : ''}${j && j.care ? '<small> in moderation</small>' : ''}</span>`;
  const sw = c => `<i class="ay-sw" style="background:${c}"></i>`;

  // lifestyle, in our words, from the general principles of Ayurveda: calm a dosha with the opposite of its qualities
  const LIFE = {
    v: ['Vata is cold, dry, light and moving, so calm it with warmth, oil, weight and rhythm.', ['Keep regular hours: wake, eat and sleep at the same times each day.',
      'Eat warm, cooked, moist meals, and do not skip them.', 'Massage the body with warm sesame oil before bathing.', 'Stay warm and out of cold wind; dress in layers.',
      'Move gently and steadily rather than hard and fast; end with rest.', 'Cut down on rushing, noise and screens, above all in the evening.']],
    p: ['Pitta is hot, sharp and intense, so calm it with coolness, softness and moderation.', ['Keep out of the midday sun and away from overheating; swim, walk in the evening or by moonlight.',
      'Eat at regular times, and never let hunger turn to anger; favor cooling, sweet, bitter and astringent foods.', 'Massage with coconut or sunflower oil, which cool.',
      'Exercise without competing; stop before you are spent.', 'Make room for play, nature and beauty, and leave work behind at the end of the day.', 'Cool the mind before sleep; let go of the day&rsquo;s arguments.']],
    k: ['Kapha is heavy, cool, slow and oily, so stir it with warmth, lightness, movement and change.', ['Rise early, before about 6, and avoid sleeping in the day.',
      'Move vigorously every day, enough to sweat.', 'Eat light, warm, dry and spicy food, the main meal at midday, and little in the evening.',
      'Brush the skin dry before bathing, and use little oil.', 'Seek out the new: new places, people and challenges.', 'Clear clutter, and let go of what you hold onto.']]};
  const LOW = {
    v: 'Low vata can show as dullness, slow digestion and little drive or creativity. Bring in some lightness and movement: variety, fresh air, and the bitter and astringent tastes, which lift vata, in balance with the rest.',
    p: 'Low pitta can show as weak digestion, feeling cold, and dim focus or drive. Kindle it gently with warm, freshly cooked food, mild spices such as ginger and cumin, and time in the sun.',
    k: 'Low kapha can show as dryness, thinness, and feeling ungrounded or unsupported. Build it with nourishing, sweet, moist foods, enough sleep, and steady companionship.'};

  function render(el, a) {
    if (!a) {
      el.innerHTML = `<div class="pending"><h3>Add your constitution</h3>
        <p class="dim">Choose your Ayurvedic constitution, and anything out of balance now, in the form above.</p>
        <p><a href="${FULL}prana-dx-constitution">Find out your constitution</a></p></div>`;
      return;
    }
    const f = focus(a);
    const conName = a.con ? a.con.split('').map(d => NAME[d]).join('-') : '';
    const nowBits = [...KEYS.filter(d => a.now[d] === '+'), ...KEYS.filter(d => a.now[d] === '-')].map(d => `${NAME[d]} ${a.now[d] === '+' ? 'high' : 'low'}`);
    const head = `<div class="ay-head"><b>${nowBits.length ? nowBits.join(' · ') : conName + ' constitution'}</b>
      ${nowBits.length && conName ? `<p>${conName} constitution</p>` : ''}
      <div class="ay-dots">${KEYS.map(d => `<span class="ay-dot ${a.now[d] === '+' ? 'hi' : a.now[d] === '-' ? 'lo' : ''}${a.con.includes(d) ? ' con' : ''}" style="--c:${COL[d]}"><i></i>${NAME[d]}<small>${
        a.now[d] === '+' ? 'high' : a.now[d] === '-' ? 'low' : a.con.includes(d) ? 'in your nature' : '&nbsp;'}</small></span>`).join('')}</div></div>`;

    if (!f.high.length) {        // only something low, and no constitution
      el.innerHTML = `<div class="ay-view">${head}${f.low.map(d => `<div class="ay-box"><h4>${NAME[d]} low</h4><p>${LOW[d]}</p></div>`).join('')}
        <p class="note">Mark what is high too, or choose a constitution, for suggestions from the tables.</p></div>`;
      return;
    }
    const lead = f.high[0];
    const reading = f.keep
      ? `Nothing is marked out of balance, so these keep your leading dosha, <b>${NAME[lead]}</b>, from rising: the same choices that would calm it, taken lightly.`
      : `First calm what is high: <b>${words(f.high)}</b>.` + (f.low.length ? ` Where something also lifts what is low, <b>${words(f.low)}</b>, it comes first and is marked; anything that would lower ${f.low.length > 1 ? 'them' : 'it'} further is left out.` : '');

    const tastes = sort(D.tastes, t => t[2], f);
    const foods = sort(D.foods, x => x[4], f);
    const groups = [...new Set(D.foods.map(x => x[1]))];
    const rem = sort(D.remedies, x => x[2], f), gems = sort(D.gems, x => x[2], f), mets = sort(D.metals, x => x[2], f), cols = sort(D.colors, x => x[2], f);
    const recs = sort(D.recipes, x => x[3], f);

    const section = (title, link, body) => `<h3 class="ay-sub">${title}</h3>${body}<p class="ay-more"><a href="${FULL}${link}">${title} in full</a></p>`;
    el.innerHTML = `<div class="ay-view">${head}
      <div class="ay-box ay-reading"><h4>How your answers are read</h4><p>${reading}</p></div>

      ${section('Tastes', 'prana-nu-tastes', `<div class="ay-two"><div class="ay-box"><h4>Favor</h4>${tastes.good.map(([t, j]) => chip(t[0], j)).join(' ') || '<p class="dim">None stands out.</p>'}</div>
        <div class="ay-box"><h4>Go easy on</h4>${tastes.bad.map(t => chip(t[0])).join(' ') || '<p class="dim">None.</p>'}</div></div>`)}

      ${section('Asanas', 'prana-rm-asanas', f.high.map(d => `<div class="ay-box ay-asana" style="--c:${COL[d]}"><h4>To calm ${NAME[d]}</h4><p>${D.asanas[d]}</p></div>`).join('')
        + `<p class="ay-note">These are the postures that bring ${words(f.high).toLowerCase()} back into balance, not postures of its kind: they calm it.${f.low.includes('v') ? ' Low vata needs no postures of its own; any steady practice keeps it moving.' : ''} Breathe deeply and quietly in each.</p>`)}

      ${section('Food', 'prana-nu-foods', `<div class="ay-two"><div class="ay-box"><h4>Favor</h4>${groups.map(g => { const l = foods.good.filter(([x]) => x[1] === g).slice(0, 6);
          return l.length ? `<p class="ay-g"><b>${g}</b> ${l.map(([x, j]) => chip(x[0], j)).join(' ')}</p>` : ''; }).join('')}</div>
        <div class="ay-box"><h4>Go easy on</h4>${groups.map(g => { const l = foods.bad.filter(x => x[1] === g);
          return l.length ? `<p class="ay-g"><b>${g}</b> ${l.map(x => chip(x[0])).join(' ')}</p>` : ''; }).join('')}</div></div>`)}

      ${section('The kitchen pharmacy', 'prana-rm-medicines', `<div class="ay-box">${rem.good.slice(0, 10).map(([x, j]) => chip(x[0] + (x[1] ? ` <small>${x[1]}</small>` : ''), j)).join(' ')}
        ${rem.bad.length ? `<p class="ay-g"><b>Go easy on</b> ${rem.bad.map(x => chip(x[0])).join(' ')}</p>` : ''}
        <p class="dim">How to take each, and what it is for, is in the kitchen pharmacy. If something does not pass, see a doctor.</p></div>`)}

      ${section('Recipes', 'prana-nu-recipes', `<div class="ay-two">${recs.good.map(([x, j]) => `<div class="ay-box"><h4><a href="${FULL}${x[0]}">${x[1]}</a></h4><p>${x[2]}${j.care ? ', in moderation' : ''}</p></div>`).join('') || '<p class="dim">None of the recipes stands out.</p>'}</div>`)}

      ${section('Gems, metals and colors', 'prana-rm-gems', `<div class="ay-three">
        <div class="ay-box"><h4>Gems</h4>${gems.good.map(([x, j]) => chip(x[0], j)).join(' ') || '<p class="dim">None.</p>'}${gems.bad.length ? `<p class="ay-g"><b>Not for now</b> ${gems.bad.map(x => chip(x[0])).join(' ')}</p>` : ''}</div>
        <div class="ay-box"><h4>Metals</h4>${mets.good.map(([x, j]) => chip(x[0], j)).join(' ') || '<p class="dim">None.</p>'}${mets.bad.length ? `<p class="ay-g"><b>Not for now</b> ${mets.bad.map(x => chip(x[0])).join(' ')}</p>` : ''}</div>
        <div class="ay-box"><h4>Colors</h4>${cols.good.map(([x, j]) => chip(sw(x[1]) + x[0], j)).join(' ') || '<p class="dim">None.</p>'}${cols.bad.length ? `<p class="ay-g"><b>Less of</b> ${cols.bad.map(x => chip(sw(x[1]) + x[0])).join(' ')}</p>` : ''}</div></div>`)}

      <h3 class="ay-sub">Lifestyle</h3>
      ${f.high.map(d => `<div class="ay-box ay-life" style="--c:${COL[d]}"><h4>${f.keep ? 'Keeping' : 'Calming'} ${NAME[d]}</h4><p>${LIFE[d][0]}</p><ul>${LIFE[d][1].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}
      ${f.low.map(d => `<div class="ay-box"><h4>${NAME[d]} low</h4><p>${LOW[d]}</p></div>`).join('')}
      <p class="ay-more"><a href="${FULL}prana-nu-suggestions">Suggestions for daily living</a> · <a href="${FULL}prana-nu-guidelines">Food guidelines for each dosha</a></p>

      <p class="note">Every suggestion is chosen from the Ayurveda tables in <a href="flowing-body.html#prana-ayurveda">Flowing Body</a>, by what each item does to vata, pitta and kapha; the lifestyle notes follow Ayurveda&rsquo;s rule of calming a dosha with its opposites. This is a starting point for reflection, not medical advice: for anything persistent, see a qualified practitioner or a doctor.</p>
    </div>`;
  }

  global.AyurView = {parse, format, render, NAME};
})(window);
