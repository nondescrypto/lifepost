/* Two levels of tabs (the Flowing and Tempered Body pages, astrology fundamentals, the Enneagram,
   Syntheses): the systems across the top (.fw-tabs), and each one's own tabs
   beneath, shown once it is chosen. #prana opens a system; #prana-ayurveda one of
   its tabs; a link to anything inside a tab opens both and goes there. Each system
   remembers its tab. Every change fires 'fw:show' on the document, with the
   system and tab in its detail.
   A page may also have extra views (.fw-extra, such as its sources), opened by
   buttons with data-extra: one shows in place of the systems, and pressing it
   again, or any system's tab, goes back. #sources opens one directly.
   A tab may hold a third, lighter row (.subtabs, buttons with data-sub) over its
   .subpanels, and a subpanel may hold another such row; a link to a subpanel,
   or anything in one, opens it and every one it sits inside. */
(() => {
  const $ = id => document.getElementById(id);
  const top = document.querySelector('.fw-tabs'), fwBtns = [...top.querySelectorAll('[role="tab"]')];
  const fws = fwBtns.map(b => b.dataset.fw);
  const inner = {};                                   // framework -> its tab buttons
  fws.forEach(f => { inner[f] = [...$(f).querySelectorAll('.tabs [role="tab"]')]; });
  const sel = {}; fws.forEach(f => { sel[f] = inner[f][0] ? inner[f][0].dataset.view : null; });   // a system may have no tabs of its own
  const extras = [...document.querySelectorAll('.fw-extra')].map(e => e.id), xBtns = [...document.querySelectorAll('[data-extra]')];
  let cur = fws[0];
  const subBtns = [...document.querySelectorAll('[data-sub]')];
  function openSub(id){                               // a subpanel, and its siblings closed
    const p = $(id), box = p.parentElement;
    box.querySelectorAll(':scope > .subpanel').forEach(x => { x.hidden = x !== p; });
    box.querySelectorAll(':scope > .subtabs [data-sub]').forEach(b => b.setAttribute('aria-selected', b.dataset.sub === id));
  }
  document.querySelectorAll('.subtabs').forEach(row => { const b = row.querySelector('[data-sub]'); if (b) openSub(b.dataset.sub); });
  function extra(id, on){
    extras.forEach(x => { $(x).hidden = !(on && x === id); });
    xBtns.forEach(b => b.setAttribute('aria-pressed', on && b.dataset.extra === id));
  }
  function showExtra(id){
    fws.forEach(n => { $(n).hidden = true; });
    fwBtns.forEach(b => b.setAttribute('aria-selected', false));
    extra(id, true);
  }

  // the rows of tabs stay at the top, each under the one before; set how far down each sits, and how far anchors stop short
  const isSticky = el => el && el.offsetParent !== null && getComputedStyle(el).position === 'sticky';
  function stack(f){                                  // the sticky rows showing now, in order: the system's tabs, then any rows of subtabs open within
    const sys = $(f) && $(f).querySelector('.tabs'), rows = sys ? [sys] : [];
    $(f) && $(f).querySelectorAll('.subtabs').forEach(r => { if (r.offsetParent !== null) rows.push(r); });
    return rows;
  }
  function measure(){
    const root = document.documentElement.style;
    root.setProperty('--fwh', top.offsetHeight + 'px');
    const rows = stack(cur), sys = rows[0] && rows[0].classList.contains('tabs') ? rows[0] : null;
    let y = sys ? sys.offsetHeight : 0;
    rows.filter(r => r.classList.contains('subtabs')).forEach(r => { r.style.setProperty('--above', y + 'px'); y += r.offsetHeight; });
  }
  function clearance(f){
    return 56 + top.offsetHeight + stack(f).filter(isSticky).reduce((h, r) => h + r.offsetHeight, 0) + 12;
  }
  function show(f, view, target){
    cur = f; extra(null, false);
    fws.forEach(n => { $(n).hidden = n !== f; });
    fwBtns.forEach(b => b.setAttribute('aria-selected', b.dataset.fw === f));
    if (view) sel[f] = view;
    inner[f].forEach(b => { $(b.dataset.view).hidden = b.dataset.view !== sel[f]; b.setAttribute('aria-selected', b.dataset.view === sel[f]); });
    measure();
    document.dispatchEvent(new CustomEvent('fw:show', {detail: {fw: f, view: sel[f]}}));
    if (target) requestAnimationFrame(() => {
      target.style.scrollMarginTop = clearance(f) + 'px';
      target.scrollIntoView({block: 'start'});
    });
  }
  // after switching, bring the top of the new content up under the tabs if you'd scrolled past it
  function toTop(){
    const y = top.getBoundingClientRect().top;
    if (y < 56) window.scrollBy(0, y - 56 + 1);
  }
  function fromHash(){
    const id = decodeURIComponent(location.hash.slice(1)), el = id && $(id);
    if (fws.includes(id)) return show(id, null, null);
    if (extras.includes(id)) return showExtra(id);
    const ex = el && el.closest('.fw-extra');                     // something inside an extra view, such as one card of a rope
    if (ex) { showExtra(ex.id); requestAnimationFrame(() => el.scrollIntoView({block: 'start'})); return; }
    const fw = el && el.closest('.fw'), panel = el && el.closest('.panel'), sub = el && el.closest('.subpanel');
    for (let sp = sub; sp; sp = sp.parentElement.closest('.subpanel')) openSub(sp.id);   // and any it sits inside
    measure();
    if (fw) return show(fw.id, panel ? panel.id : null, panel || el !== fw ? el : null);   // a system without tabs still scrolls to what was linked
    show(fws[0]);
  }
  fwBtns.forEach(b => b.addEventListener('click', () => {
    history.replaceState(null, '', '#' + b.dataset.fw); show(b.dataset.fw); toTop();
  }));
  fws.forEach(f => inner[f].forEach(b => b.addEventListener('click', () => {
    history.replaceState(null, '', '#' + b.dataset.view); show(f, b.dataset.view); toTop();
  })));
  xBtns.forEach(b => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') { history.replaceState(null, '', '#' + (sel[cur] || cur)); show(cur); return; }
    history.replaceState(null, '', '#' + b.dataset.extra); showExtra(b.dataset.extra); toTop();
  }));
  subBtns.forEach(b => b.addEventListener('click', () => {
    history.replaceState(null, '', '#' + b.dataset.sub); openSub(b.dataset.sub); measure();
    const p = $(b.dataset.sub), c = clearance(cur) - 12;                 // if you'd scrolled past its start, bring it up under the rows of tabs
    if (p.getBoundingClientRect().top < c) window.scrollBy(0, p.getBoundingClientRect().top - c);
  }));
  addEventListener('hashchange', fromHash);
  addEventListener('resize', measure);
  measure(); fromHash();
})();
