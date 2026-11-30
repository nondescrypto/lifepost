/* Rendering for the Vedic and Bazi views on the astrology page. */
(function (global) {
  'use strict';
  const V = global.Vedic, B = global.Bazi, AC = global.AstroChart;
  const SIGNS = AC.SIGNS;
  const fmtDate = d => d.toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});
  const dm = x => { const d = Math.floor(x), m = Math.floor((x - d) * 60); return `${d}°${String(m).padStart(2, '0')}′`; };

  /* ---------- Vedic ---------- */
  // South Indian chart: the signs stay fixed, Pisces top-left, running clockwise
  const SOUTH_CELL = {11:[0,0], 0:[0,1], 1:[0,2], 2:[0,3], 3:[1,3], 4:[2,3], 5:[3,3], 6:[3,2], 7:[3,1], 8:[3,0], 9:[2,0], 10:[1,0]};

  function southChart(title, bySign, lagnaSign) {
    let cells = '';
    for (let s = 0; s < 12; s++) {
      const [r, c] = SOUTH_CELL[s];
      cells += `<div class="si-cell${s === lagnaSign ? ' lagna' : ''}" style="grid-row:${r + 1};grid-column:${c + 1}">
        <span class="si-sign">${V.RASHI[s]}</span>${(bySign[s] || []).join('')}</div>`;
    }
    return `<div class="si-chart">${cells}<div class="si-center">${title}</div></div>`;
  }

  function renderVedic(el, v, opts) {
    const now = Date.now();
    const lagna = v.lagna;
    const d1 = {}, d9 = {};
    const add = (map, s, html) => { (map[s] = map[s] || []).push(html); };
    if (lagna) { add(d1, lagna.sign, `<span class="si-p asc">As ${dm(lagna.deg)}</span>`); add(d9, lagna.navamsa, '<span class="si-p asc">As</span>'); }
    v.grahas.forEach(g => {
      const r = g.retro && g.key !== 'rahu' && g.key !== 'ketu' ? ' (R)' : '';
      add(d1, g.sign, `<span class="si-p" title="${g.name}${r}">${g.short} ${dm(g.deg)}${r}</span>`);
      add(d9, g.navamsa, `<span class="si-p">${g.short}</span>`);
    });

    const moon = v.grahas[1], sun = v.grahas[0];
    const maha = v.dashas.find(d => d.start <= now && now < d.end);
    const antar = maha && maha.subs.find(d => d.start <= now && now < d.end);
    const tiles = [
      ['Lagna (Ascendant)', lagna ? `${V.RASHI[lagna.sign]} <small>${SIGNS[lagna.sign]}</small>` : 'Needs a birth time'],
      ['Moon sign (Rashi)', `${V.RASHI[moon.sign]} <small>${SIGNS[moon.sign]}</small>`],
      ['Janma nakshatra', `${moon.nak.name} <small>pada ${moon.nak.pada}</small>`],
      ['Sun sign', `${V.RASHI[sun.sign]} <small>${SIGNS[sun.sign]}</small>`],
      ['Current dasha', maha ? `${maha.lord}${antar ? ' / ' + antar.lord : ''} <small>Mahadasha / Antardasha</small>` : '—']
    ];

    const rows = v.grahas.map(g => `<tr><td>${g.name} <span class="dim">${g.sanskrit}</span></td>
      <td>${V.RASHI[g.sign]} <span class="dim">${SIGNS[g.sign]}</span></td><td class="num">${dm(g.deg)}${g.retro && g.key !== 'rahu' && g.key !== 'ketu' ? ' <span class="rx">℞</span>' : ''}</td>
      <td>${g.nak.name} ${g.nak.pada} <span class="dim">(${g.nak.lord})</span></td>${lagna ? `<td class="num">${g.house}</td>` : ''}<td>${g.dignity}</td></tr>`).join('');
    const lagnaRow = lagna ? `<tr class="hl"><td>Lagna</td><td>${V.RASHI[lagna.sign]} <span class="dim">${SIGNS[lagna.sign]}</span></td><td class="num">${dm(lagna.deg)}</td>
      <td>${lagna.nak.name} ${lagna.nak.pada} <span class="dim">(${lagna.nak.lord})</span></td><td class="num">1</td><td></td></tr>` : '';

    const dashaHtml = v.dashas.map(d => {
      const cur = d === maha;
      const subs = d.subs.map(s => `<li class="${s === antar ? 'cur' : ''}"><span>${d.lord} / ${s.lord}</span><span class="num">${fmtDate(s.start)} – ${fmtDate(s.end)}</span></li>`).join('');
      return `<details${cur ? ' open' : ''} class="${cur ? 'cur' : ''}"><summary><span>${d.lord} <span class="dim">${d.years} yrs</span></span>
        <span class="num">${fmtDate(d.start)} – ${fmtDate(d.end)}</span></summary><ul>${subs}</ul></details>`;
    }).join('');

    el.innerHTML = `<p class="view-note">Sidereal zodiac · Lahiri ayanamsa ${dm(v.ayanamsa)} · Whole-sign houses · Mean nodes (Rahu/Ketu)</p>
      <div class="facts">${tiles.map(([k, val]) => `<div><b>${k}</b><span>${val}</span></div>`).join('')}</div>
      <div class="si-pair">
        <figure>${southChart('Rāśi<br><small>D1</small>', d1, lagna ? lagna.sign : -1)}<figcaption>Birth chart (D1)</figcaption></figure>
        <figure>${southChart('Navāṁśa<br><small>D9</small>', d9, lagna ? lagna.navamsa : -1)}<figcaption>Navamsa (D9): the chart of inner strength and partnership</figcaption></figure>
      </div>
      ${opts.timeKnown ? '' : '<p class="note">Without a birth time the Lagna and houses are left out, and the Moon may be up to about 6° off.</p>'}
      <div class="tables">
        <div class="tbl"><h4>Grahas</h4><table><thead><tr><th>Graha</th><th>Rashi</th><th>Degree</th><th>Nakshatra (lord)</th>${lagna ? '<th>House</th>' : ''}<th>Dignity</th></tr></thead>
          <tbody>${lagnaRow}${rows}</tbody></table></div>
      </div>
      <div class="tables"><div class="tbl dasha"><h4>Vimshottari dasha</h4>
        <p class="dim small">Planetary periods counted from the Moon's nakshatra. Open a period to see its sub-periods. The current one is highlighted.</p>${dashaHtml}</div></div>`;
  }

  /* ---------- Bazi ---------- */
  const EL_CLASS = ['wood', 'fire', 'earth', 'metal', 'water'];
  function renderBazi(el, b, opts) {
    const S = B.STEMS, BR = B.BRANCHES, E = B.ELEMENTS;
    const pol = s => (S[s].yang ? 'Yang' : 'Yin');
    const cols = b.pillars.map(p => p ? `<div class="pillar${p.name === 'Day' ? ' day' : ''}">
        <div class="p-name">${p.name}</div>
        <div class="p-god">${p.stemGod}</div>
        <div class="p-char ${EL_CLASS[S[p.stem].el]}" title="${S[p.stem].py}">${S[p.stem].ch}</div>
        <div class="p-sub">${S[p.stem].py} · ${pol(p.stem)} ${E[S[p.stem].el]}</div>
        <div class="p-char ${EL_CLASS[BR[p.branch].el]}" title="${BR[p.branch].py}">${BR[p.branch].ch}</div>
        <div class="p-sub">${BR[p.branch].py} · ${BR[p.branch].animal} · ${E[BR[p.branch].el]}</div>
        <div class="p-hidden">${p.hidden.map(h => `<span class="${EL_CLASS[S[h.stem].el]}" title="${S[h.stem].py}, ${pol(h.stem)} ${E[S[h.stem].el]}">${S[h.stem].ch}<small>${h.god}</small></span>`).join('')}</div>
      </div>` : `<div class="pillar empty"><div class="p-name">Hour</div><div class="p-sub">Needs a birth time</div></div>`).join('');

    const max = Math.max(...b.withHidden);
    const bars = E.map((name, i) => `<span class="${EL_CLASS[i]}">${name}</span>
      <span class="bar"><i class="bg-${EL_CLASS[i]}" style="width:${(b.withHidden[i] / max * 100).toFixed(0)}%"></i></span>
      <span class="num">${b.visible[i]} <span class="dim">(${b.withHidden[i].toFixed(1)})</span></span>`).join('');

    const nowYear = new Date().getUTCFullYear();
    let luck = '<p class="dim small">Choose a sex above to see the 10-year luck pillars. Their direction depends on it.</p>';
    if (b.luck) {
      const ageY = Math.floor(b.luck.startAge), ageM = Math.round((b.luck.startAge - ageY) * 12);
      luck = `<p class="dim small">Starts at age ${ageY}${ageM ? ` and ${ageM} month${ageM > 1 ? 's' : ''}` : ''}, running ${b.luck.forward ? 'forward' : 'backward'} from the month pillar.</p>
        <div class="luck">${b.luck.pillars.map(p => {
          const cur = nowYear >= p.year && nowYear < p.year + 10;
          return `<div class="${cur ? 'cur' : ''}"><span class="la">Age ${Math.floor(p.age)}</span><span class="ly">${p.year}</span>
            <span class="lc ${EL_CLASS[S[p.stem].el]}">${S[p.stem].ch}</span><span class="lc ${EL_CLASS[BR[p.branch].el]}">${BR[p.branch].ch}</span>
            <span class="lg">${p.god}</span></div>`;
        }).join('')}</div>`;
    }

    const d = b.dayMaster;
    const corr = opts.trueSolar && opts.timeKnown
      ? `True solar time applied: ${b.correction >= 0 ? '+' : '−'}${Math.round(Math.abs(b.correction))} min, so the pillars use ${String(b.local.getUTCHours()).padStart(2, '0')}:${String(b.local.getUTCMinutes()).padStart(2, '0')} local solar time.`
      : 'Clock time is used. Turn on true solar time to correct for your longitude within the time zone and the time of year.';

    el.innerHTML = `<div class="bazi-controls">
        <label>Sex (for luck pillars) <select data-opt="sex"><option value="">Not set</option><option value="f">Female</option><option value="m">Male</option></select></label>
        <label class="check"><input type="checkbox" data-opt="trueSolar"> True solar time</label>
        <label>Day changes at <select data-opt="zi"><option value="23">23:00 (Zi hour)</option><option value="0">Midnight</option></select></label>
      </div>
      <p class="view-note">${corr}</p>
      <div class="pillars">${cols}</div>
      <div class="tables">
        <div class="tbl"><h4>Day Master</h4>
          <p class="dm"><span class="p-char ${EL_CLASS[S[d].el]}">${S[d].ch}</span> <b>${S[d].py}</b>, ${pol(d)} ${E[S[d].el]}</p>
          <p>${B.DAY_MASTERS[d]}</p>
          <p class="dim small">Year of the ${b.yearYang ? 'Yang' : 'Yin'} ${b.yearElement} ${b.animal}.</p></div>
        <div class="tbl"><h4>Five elements</h4><div class="balance">${bars}</div>
          <p class="dim small">The count is of the eight visible characters. The figure in brackets also includes hidden stems (main qi 1, middle 0.5, residual 0.3).</p></div>
      </div>
      <div class="tables"><div class="tbl"><h4>Luck pillars</h4>${luck}</div></div>`;

    el.querySelector('[data-opt="sex"]').value = opts.sex || '';
    el.querySelector('[data-opt="trueSolar"]').checked = !!opts.trueSolar;
    el.querySelector('[data-opt="zi"]').value = opts.ziAt23 ? '23' : '0';
  }

  global.AstroViews = {renderVedic, renderBazi};
})(window);
