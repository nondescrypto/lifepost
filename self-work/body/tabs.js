/* Tabs for the Body pages. #name opens a tab; a link to anything inside a tab opens
   that tab and goes there. The first tab is the default. */
(() => {
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')], names = tabs.map(b => b.dataset.view);
  const $ = id => document.getElementById(id);
  function show(view, scrollTo){
    names.forEach(n => { $(n).hidden = n !== view; });
    tabs.forEach(b => b.setAttribute('aria-selected', b.dataset.view === view));
    if (scrollTo) requestAnimationFrame(() => scrollTo.scrollIntoView({block: 'start'}));
  }
  function fromHash(){
    const id = decodeURIComponent(location.hash.slice(1));
    if (names.includes(id)) return show(id, $(id));
    const el = id && $(id), panel = el && el.closest('.panel');
    show(panel ? panel.id : names[0], panel ? el : null);
  }
  tabs.forEach(b => b.addEventListener('click', () => { history.replaceState(null, '', '#' + b.dataset.view); show(b.dataset.view); }));
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
