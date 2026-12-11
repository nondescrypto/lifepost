/* The Ayurveda view of Charting Pathways: suggestions chosen from the site's own Ayurveda tables
   (window.AyurData) for a constitution and for what is out of balance now.
   An answer is {counts, con, kind, now, hem}:
     counts  the Vata, Pitta and Kapha counts from the constitution questionnaire, if given
     con     the constitution as letters, leading dosha first ('vp'), from the counts or chosen
     now     each dosha high (+), balanced (=) or low (-) at present, or unmarked
     hem     'n' or 's', for the seasons
   How it reads them: whatever is high is calmed first. Where nothing is high, the constitution is kept
   from rising: a single type its own dosha; a dual or even type what suits all of its doshas, leaning
   toward the one the season raises. Among the things that calm what is high, those that also lift what
   is low come first, and those that lower it further are left out. */
(function (global) {
  'use strict';
  const D = global.AyurData, NAME = {v: 'Vata', p: 'Pitta', k: 'Kapha'}, KEYS = ['v', 'p', 'k'];
  const COL = {v: '#7c9a6a', p: '#d9774a', k: '#8fa6c9'};
  const FULL = 'flowing-body.html#';
  const val = c => c === '-' ? -1 : c === '+' ? 1 : c === 'x' ? .5 : 0;

  // counts -> the constitution, by our own rule, since no standard one is published:
  // even (all three) if the highest and lowest are within 10 points; single if the leader is 15 or more
  // points ahead of the next; otherwise dual
  function typeOf(c) {
    const sum = c.v + c.p + c.k; if (!sum) return null;
    const pct = {v: 100 * c.v / sum, p: 100 * c.p / sum, k: 100 * c.k / sum};
    const o = [...KEYS].sort((a, b) => pct[b] - pct[a]);
    const kind = pct[o[0]] - pct[o[2]] <= 10 ? 3 : pct[o[0]] - pct[o[1]] >= 15 ? 1 : 2;
    return {pct, con: o.slice(0, kind).join(''), kind};
  }
  // from a link or the form: con letters ("vp"), now ("p+v-k="), counts ("12-6-3"), hemisphere
  function parse(con, now, counts, hem) {
    const n = {v: '', p: '', k: ''};
    (now || '').toLowerCase().replace(/([vpk])([+=-])/g, (_, d, x) => { n[d] = x; });
    const m = (counts || '').match(/^(\d{1,3})-(\d{1,3})-(\d{1,3})$/);
    const cnt = m ? {v: +m[1], p: +m[2], k: +m[3]} : null, t = cnt && typeOf(cnt);
    const c = t ? t.con : [...new Set((con || '').toLowerCase().replace(/[^vpk]/g, ''))].join('');
    if (!c && !KEYS.some(d => n[d])) return null;
    return {counts: t ? cnt : null, pct: t ? t.pct : null, con: c, kind: c.length, now: n, hem: hem === 's' ? 's' : 'n'};
  }
  const format = a => ({con: a.counts ? '' : a.con, counts: a.counts ? KEYS.map(d => a.counts[d]).join('-') : '',
    now: KEYS.map(d => a.now[d] ? d + a.now[d] : '').join(''), hem: a.hem === 's' ? 's' : ''});

  // the season, in one common scheme: vata autumn and early winter, kapha late winter and spring, pitta summer
  function season(hem, date = new Date()) {
    const m = (date.getMonth() + (hem === 's' ? 6 : 0)) % 12;          // 0 = January, in the north
    return m >= 9 || m === 0 ? {d: 'v', name: 'autumn and early winter'} : m <= 4 ? {d: 'k', name: 'late winter and spring'} : {d: 'p', name: 'summer'};
  }
  // who to calm, who to lift
  function focus(a) {
    const high = KEYS.filter(d => a.now[d] === '+'), low = KEYS.filter(d => a.now[d] === '-');
    if (high.length) return {high, low, keep: false};
    if (a.con) {
      const sn = season(a.hem), mine = a.con.split('').filter(d => a.now[d] !== '-');
      if (a.kind === 3) return {high: [sn.d], low, keep: true, season: sn};   // even: follow the season
      const order = mine.includes(sn.d) && a.kind > 1 ? [sn.d, ...mine.filter(d => d !== sn.d)] : mine;
      return {high: order, low, keep: true, season: a.kind > 1 ? sn : null};
    }
    return {high: [], low, keep: false};
  }
  // an item's effect code -> {score, avoid, tags}
  function judge(code, f) {
    if (!code) return null;
    const e = {v: val(code[0]), p: val(code[1]), k: val(code[2])};
    const tags = KEYS.filter(d => e[d]).map(d => e[d] < 0 ? ['calms', d] : f.low.includes(d) ? ['lifts', d] : e[d] < 1 ? ['can raise', d] : ['raises', d]);
    if (f.high.some(d => e[d] >= 1)) return {avoid: true, tags};
    let score = 0, lifts = false;
    f.high.forEach((d, i) => { score += -e[d] * (i ? 1.5 : 2); });
    f.low.forEach(d => { if (e[d] > 0) { score += .75; lifts = true; } else if (e[d] < 0) score -= 1.25; });
    const care = f.high.some(d => e[d] > 0);
    if (care) score -= 1;                                               // "can raise": allowed, but behind the rest
    return {score, lifts, care, tags};
  }
  function sort(list, codeOf, f) {
    const good = [], bad = [];
    list.forEach(x => { const j = judge(codeOf(x), f); if (!j) return; if (j.avoid) bad.push([x, j]); else if (j.score > 0) good.push([x, j]); });
    good.sort((a, b) => b[1].score - a[1].score);
    return {good, bad};
  }
  const words = ds => ds.map(d => NAME[d]).join(' and ');
  // the full effect of each item, by verb: "calms pitta, kapha · lifts vata"
  const tagLine = tags => { const by = {}; tags.forEach(([w, d]) => { (by[w] = by[w] || []).push(`<span class="ay-d" style="color:${COL[d]}">${NAME[d].toLowerCase()}</span>`); });
    return ['calms', 'lifts', 'can raise', 'raises'].filter(w => by[w]).map(w => `${w} ${by[w].join(', ')}`).join(' · '); };
  const chip = (text, j) => `<span class="ay-chip${j && j.lifts ? ' lift' : ''}${j && j.care ? ' care' : ''}">${text}${j && j.tags && j.tags.length ? `<small>${tagLine(j.tags)}</small>` : ''}</span>`;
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

  // the seven constitutions, in our words
  const TYPE = {
    v: 'Light, quick and changeable, with a lively mind; prone to cold, dryness, worry and an irregular appetite. The work is warmth, rest and routine.',
    p: 'Warm, sharp and driven, with a strong appetite and a clear mind; prone to heat, inflammation, impatience and anger. The work is coolness and moderation.',
    k: 'Steady, strong and calm, slow to start and slow to stop; prone to heaviness, congestion and holding on. The work is movement, lightness and change.',
    vp: 'Quick and fiery: the speed of vata with the drive of pitta, both light. Favor what is calming and nourishing without heating: sweet, cooling and regular. Take care in summer heat and autumn wind alike.',
    pk: 'Strong and determined: pitta&rsquo;s fire on kapha&rsquo;s steady ground, both oily. Favor what is light, dry and not too hot: bitter and astringent suit both. Take care in summer and in spring.',
    vk: 'Both cold: the changeability of vata with the slowness of kapha. Favor warmth above all: warm, cooked, lightly spiced food, and regular movement. Take care through the cold months.',
    vpk: 'All three nearly even, the rarest constitution and the most stable when kept so. Follow the season, and calm whichever dosha it raises.'};
  // the five subdoshas of each, in our words: where each sits and what it does
  const SUB = {
    v: [['Prana', 'head and chest', 'breathing in, swallowing, the senses taking in the world'], ['Udana', 'throat', 'speech, breathing out, effort and memory'],
      ['Samana', 'stomach and small intestine', 'moving food through digestion'], ['Vyana', 'heart, through the whole body', 'circulation and movement'],
      ['Apana', 'colon and pelvis', 'elimination, menstruation and birth']],
    p: [['Pachaka', 'stomach and small intestine', 'digestion'], ['Ranjaka', 'liver and spleen', 'coloring the blood'], ['Sadhaka', 'heart and brain', 'understanding, feeling and resolve'],
      ['Alochaka', 'eyes', 'sight'], ['Bhrajaka', 'skin', 'complexion and warmth']],
    k: [['Kledaka', 'stomach', 'moistening food'], ['Avalambaka', 'chest, heart and lungs', 'support and lubrication of the chest'], ['Bodhaka', 'tongue', 'taste'],
      ['Tarpaka', 'head', 'nourishing the brain and senses; calm and memory'], ['Shleshaka', 'joints', 'lubricating the joints']]};

  function render(el, a) {
    if (!a) {
      el.innerHTML = `<div class="pending"><h3>Add your constitution</h3>
        <p class="dim">Enter your constitution counts, or how your doshas are now, in the form above.</p>
        <p><a href="${FULL}prana-dx-constitution">Find out your constitution</a></p></div>`;
      return;
    }
    const f = focus(a);
    const conName = a.con ? a.con.split('').map(d => NAME[d]).join('-') : '';
    const st = d => a.now[d] === '+' ? 'high' : a.now[d] === '-' ? 'low' : a.now[d] === '=' ? 'balanced' : '';
    const nowBits = [...KEYS.filter(d => a.now[d] === '+'), ...KEYS.filter(d => a.now[d] === '-')].map(d => `${NAME[d]} ${st(d)}`);
    const head = `<div class="ay-head"><b>${nowBits.length ? nowBits.join(' · ') : conName ? conName + ' constitution' : 'In balance'}</b>
      ${nowBits.length && conName ? `<p>${conName} constitution</p>` : ''}
      <div class="ay-dots">${KEYS.map(d => `<span class="ay-dot ${a.now[d] === '+' ? 'hi' : a.now[d] === '-' ? 'lo' : a.now[d] === '=' ? 'eq' : ''}${a.con.includes(d) ? ' con' : ''}" style="--c:${COL[d]}"><i></i>${NAME[d]}<small>${
        st(d) || (a.con.includes(d) ? 'in your nature' : '&nbsp;')}${a.pct ? ` · ${Math.round(a.pct[d])}%` : ''}</small></span>`).join('')}</div></div>`;

    // your constitution: the counts, the type, what suits it, and the season
    const sn = season(a.hem), hemSel = `<select class="ay-hem" aria-label="Hemisphere"><option value="n"${a.hem !== 's' ? ' selected' : ''}>northern</option><option value="s"${a.hem === 's' ? ' selected' : ''}>southern</option></select>`;
    const typePart = a.con ? `<h3 class="ay-sub">Your constitution</h3>
      <div class="ay-box ay-type">
        ${a.counts ? `<div class="ay-bar">${KEYS.map(d => `<span style="flex:${a.pct[d]};background:${COL[d]}">${NAME[d]} ${a.counts[d]}</span>`).join('')}</div>` : ''}
        <h4>${conName}${a.kind === 2 ? ', a dual constitution' : a.kind === 3 ? ', an even constitution' : ''}</h4>
        <p>${TYPE[a.con.split('').sort((x, y) => KEYS.indexOf(x) - KEYS.indexOf(y)).join('')]}</p>
        ${a.kind > 1 ? `<p>Through the year, lean toward calming the dosha the season raises. It is now ${sn.name} in the ${hemSel} hemisphere, the season of <b style="color:${COL[sn.d]}">${NAME[sn.d]}</b>${a.con.includes(sn.d) ? ', so the suggestions below lean toward calming it while keeping to what suits all of yours.' : ', which is not one of yours; the suggestions keep to what suits all of yours.'}</p>` : ''}
        ${a.counts ? `<p class="dim">From your counts: ${KEYS.map(d => `${NAME[d]} ${Math.round(a.pct[d])}%`).join(', ')}. No standard rule turns counts into a type, so this one is ours: even if all three are within 10 points; one dosha if it leads the next by 15 points or more; otherwise the leading two.</p>` : ''}
      </div>` : '';
    const subPart = `<details class="ay-subs"><summary>The five subdoshas of each</summary>
      <p class="dim">Each dosha works through five subdoshas, each with its own seat and task. A questionnaire can&rsquo;t tell them apart; a practitioner reads them from pulse, tongue and symptoms. Listed for reference.</p>
      <div class="ay-three">${KEYS.map(d => `<div class="ay-box" style="border-top:2px solid ${COL[d]}"><h4>${NAME[d]}</h4><ul>${SUB[d].map(([n, seat, job]) => `<li><b>${n}</b> <span class="dim">${seat}</span>: ${job}</li>`).join('')}</ul></div>`).join('')}</div></details>`;

    if (!f.high.length) {        // only something low or balanced, and no constitution
      el.innerHTML = `<div class="ay-view">${head}${f.low.map(d => `<div class="ay-box"><h4>${NAME[d]} low</h4><p>${LOW[d]}</p></div>`).join('')}
        <p class="note">Mark what is high, or give your constitution, for suggestions from the tables.</p>${subPart}</div>`;
      return;
    }
    const reading = f.keep
      ? (a.kind === 3 ? `Nothing is marked high, and your three doshas are nearly even, so these follow the season: it is the season of <b>${NAME[f.high[0]]}</b>, so they calm it.`
        : a.kind > 1 ? `Nothing is marked high, so these keep your constitution in balance: only what suits all of <b>${words(f.high)}</b>${f.season && a.con.includes(f.season.d) ? `, leaning toward calming <b>${NAME[f.season.d]}</b> for the season` : ''}.`
        : `Nothing is marked high, so these keep your leading dosha, <b>${NAME[f.high[0]]}</b>, from rising: the same choices that would calm it, taken lightly.`)
      : `First calm what is high: <b>${words(f.high)}</b>.` + (f.low.length ? ` Where something also lifts what is low, <b>${words(f.low)}</b>, it comes first and is marked; anything that would lower ${f.low.length > 1 ? 'them' : 'it'} further is left out.` : '');
    const balanced = KEYS.filter(d => a.now[d] === '=');

    const tastes = sort(D.tastes, t => t[2], f);
    const foods = sort(D.foods, x => x[4], f);
    const groups = [...new Set(D.foods.map(x => x[1]))];
    const rem = sort(D.remedies, x => x[2], f), gems = sort(D.gems, x => x[2], f), mets = sort(D.metals, x => x[2], f), cols = sort(D.colors, x => x[2], f);
    const recs = sort(D.recipes, x => x[3], f);
    const section = (title, link, body) => `<h3 class="ay-sub">${title}</h3>${body}<p class="ay-more"><a href="${FULL}${link}">${title} in full</a></p>`;
    const badList = l => l.map(([x, j]) => chip(x[0], j)).join(' ');
    el.innerHTML = `<div class="ay-view">${head}
      <div class="ay-box ay-reading"><h4>How your answers are read</h4><p>${reading}${balanced.length ? ` ${words(balanced)} ${balanced.length > 1 ? 'are' : 'is'} as in your nature, and needs nothing of ${balanced.length > 1 ? 'their' : 'its'} own.` : ''}</p>
        <p class="dim">Each suggestion shows all it does: what it <b>calms</b>, what it <b>lifts</b> where that is low, and what it <b>can raise</b>.</p></div>
      ${typePart}

      ${section('Tastes', 'prana-nu-tastes', `<div class="ay-two"><div class="ay-box"><h4>Favor</h4>${tastes.good.map(([t, j]) => chip(t[0], j)).join(' ') || '<p class="dim">None stands out.</p>'}</div>
        <div class="ay-box"><h4>Go easy on</h4>${badList(tastes.bad) || '<p class="dim">None.</p>'}</div></div>`)}

      ${section('Asanas', 'prana-rm-asanas', f.high.map(d => `<div class="ay-box ay-asana" style="--c:${COL[d]}"><h4>To calm ${NAME[d]}</h4><p>${D.asanas[d]}</p></div>`).join('')
        + `<p class="ay-note">These are the postures that bring ${words(f.high).toLowerCase()} back into balance, not postures of its kind: they calm it.${f.low.length ? ' A low dosha needs no postures of its own; any steady practice keeps it moving.' : ''} Breathe deeply and quietly in each.</p>`)}

      ${section('Food', 'prana-nu-foods', `<div class="ay-two"><div class="ay-box"><h4>Favor</h4>${groups.map(g => { const l = foods.good.filter(([x]) => x[1] === g).slice(0, 6);
          return l.length ? `<p class="ay-g"><b>${g}</b> ${l.map(([x, j]) => chip(x[0], j)).join(' ')}</p>` : ''; }).join('')}</div>
        <div class="ay-box"><h4>Go easy on</h4>${groups.map(g => { const l = foods.bad.filter(([x]) => x[1] === g);
          return l.length ? `<p class="ay-g"><b>${g}</b> ${badList(l)}</p>` : ''; }).join('')}</div></div>`)}

      ${section('The kitchen pharmacy', 'prana-rm-medicines', `<div class="ay-box">${rem.good.slice(0, 10).map(([x, j]) => chip(x[0] + (x[1] ? ` <em>${x[1]}</em>` : ''), j)).join(' ')}
        ${rem.bad.length ? `<p class="ay-g"><b>Go easy on</b> ${badList(rem.bad)}</p>` : ''}
        <p class="dim">How to take each, and what it is for, is in the kitchen pharmacy. If something does not pass, see a doctor.</p></div>`)}

      ${section('Recipes', 'prana-nu-recipes', `<div class="ay-two">${recs.good.map(([x, j]) => `<div class="ay-box"><h4><a href="${FULL}${x[0]}">${x[1]}</a></h4><p>${x[2]}${j.care ? ', in moderation' : ''}</p><p class="ay-tags">${tagLine(j.tags)}</p></div>`).join('') || '<p class="dim">None of the recipes stands out.</p>'}</div>`)}

      ${section('Gems, metals and colors', 'prana-rm-gems', `<div class="ay-three">
        <div class="ay-box"><h4>Gems</h4>${gems.good.map(([x, j]) => chip(x[0], j)).join(' ') || '<p class="dim">None.</p>'}${gems.bad.length ? `<p class="ay-g"><b>Not for now</b> ${badList(gems.bad)}</p>` : ''}</div>
        <div class="ay-box"><h4>Metals</h4>${mets.good.map(([x, j]) => chip(x[0], j)).join(' ') || '<p class="dim">None.</p>'}${mets.bad.length ? `<p class="ay-g"><b>Not for now</b> ${badList(mets.bad)}</p>` : ''}</div>
        <div class="ay-box"><h4>Colors</h4>${cols.good.map(([x, j]) => chip(sw(x[1]) + x[0], j)).join(' ') || '<p class="dim">None.</p>'}${cols.bad.length ? `<p class="ay-g"><b>Less of</b> ${cols.bad.map(([x, j]) => chip(sw(x[1]) + x[0], j)).join(' ')}</p>` : ''}</div></div>`)}

      <h3 class="ay-sub">Lifestyle</h3>
      ${f.high.map(d => `<div class="ay-box ay-life" style="--c:${COL[d]}"><h4>${f.keep ? 'Keeping' : 'Calming'} ${NAME[d]}</h4><p>${LIFE[d][0]}</p><ul>${LIFE[d][1].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}
      ${f.low.map(d => `<div class="ay-box"><h4>${NAME[d]} low</h4><p>${LOW[d]}</p></div>`).join('')}
      <p class="ay-more"><a href="${FULL}prana-nu-suggestions">Suggestions for daily living</a> · <a href="${FULL}prana-nu-guidelines">Food guidelines for each dosha</a></p>
      ${subPart}

      <p class="note">Every suggestion is chosen from the Ayurveda tables in <a href="flowing-body.html#prana-ayurveda">Flowing Body</a>, by what each item does to vata, pitta and kapha; the notes on types, seasons and lifestyle follow Ayurveda&rsquo;s rule of calming a dosha with its opposites, in our words. This is a starting point for reflection, not medical advice: for anything persistent, see a qualified practitioner or a doctor.</p>
    </div>`;
    const hs = el.querySelector('.ay-hem');
    if (hs) hs.addEventListener('change', () => { a.hem = hs.value; render(el, a); el.dispatchEvent(new CustomEvent('ayur-hem', {bubbles: true, detail: a.hem})); });
  }

  global.AyurView = {parse, format, render, typeOf, NAME};
})(window);
