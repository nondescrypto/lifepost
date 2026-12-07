/* Two levels of tabs (Ancient Frameworks, astrology fundamentals, the Enneagram,
   Syntheses): the systems across the top (.fw-tabs), and each one's own tabs
   beneath, shown once it is chosen. #prana opens a system; #prana-ayurveda one of
   its tabs; a link to anything inside a tab opens both and goes there. Each system
   remembers its tab. Every change fires 'fw:show' on the document, with the
   system and tab in its detail. */
(() => {
  const $ = id => document.getElementById(id);
  const top = document.querySelector('.fw-tabs'), fwBtns = [...top.querySelectorAll('[role="tab"]')];
  const fws = fwBtns.map(b => b.dataset.fw);
  const inner = {};                                   // framework -> its tab buttons
  fws.forEach(f => { inner[f] = [...$(f).querySelectorAll('.tabs [role="tab"]')]; });
  const sel = {}; fws.forEach(f => { sel[f] = inner[f][0].dataset.view; });

  // the two rows of tabs stay at the top; set how far down the inner row sits, and how far anchors stop short
  function measure(){
    document.documentElement.style.setProperty('--fwh', top.offsetHeight + 'px');
  }
  function clearance(f){
    const row = $(f).querySelector('.tabs'), sticky = getComputedStyle(row).position === 'sticky';
    return 56 + top.offsetHeight + (sticky ? row.offsetHeight : 0) + 12;
  }
  function show(f, view, target){
    fws.forEach(n => { $(n).hidden = n !== f; });
    fwBtns.forEach(b => b.setAttribute('aria-selected', b.dataset.fw === f));
    if (view) sel[f] = view;
    inner[f].forEach(b => { $(b.dataset.view).hidden = b.dataset.view !== sel[f]; b.setAttribute('aria-selected', b.dataset.view === sel[f]); });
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
    const fw = el && el.closest('.fw'), panel = el && el.closest('.panel');
    if (fw) return show(fw.id, panel ? panel.id : null, panel ? el : null);
    show(fws[0]);
  }
  fwBtns.forEach(b => b.addEventListener('click', () => {
    history.replaceState(null, '', '#' + b.dataset.fw); show(b.dataset.fw); toTop();
  }));
  fws.forEach(f => inner[f].forEach(b => b.addEventListener('click', () => {
    history.replaceState(null, '', '#' + b.dataset.view); show(f, b.dataset.view); toTop();
  })));
  addEventListener('hashchange', fromHash);
  addEventListener('resize', measure);
  measure(); fromHash();
})();
