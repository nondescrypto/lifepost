/* Birth-place search shared by the astrology and human design pages.
   Looks places up with Open-Meteo's geocoding service; if that can't be reached
   it falls back to the built-in city list (cities.js). Expects elements with the
   ids place, suggest, placeInfo, lat, lon and tz, each with the given prefix (a page
   can hold more than one person's details). */
window.PlaceSearch = {init(prefix = '') {
  const $ = id => document.getElementById(prefix + id);
  const placeEl = $('place'), suggestEl = $('suggest'), info = $('placeInfo'), tzSel = $('tz');
  const C = window.AstroChart;
  const zones = (Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : []).concat(['UTC']);
  tzSel.innerHTML = '<option value="">Choose…</option>' + [...new Set(zones)].map(z => `<option>${z}</option>`).join('');

  let place = null;          // {name, label, lat, lon, tz}
  let offline = false;       // set once the geocoding service fails
  let results = [], active = -1, timer = null, controller = null;

  function setPlace(p){
    place = p;
    placeEl.value = p.label;
    $('lat').value = p.lat.toFixed(4); $('lon').value = p.lon.toFixed(4); tzSel.value = p.tz;
    info.classList.remove('warn');
    info.textContent = `${fmtLat(p.lat)}, ${fmtLon(p.lon)} · ${p.tz}`;
    closeList();
  }
  const fmtLat = x => `${C.fmtDeg(Math.abs(x))}${x >= 0 ? 'N' : 'S'}`;
  const fmtLon = x => `${C.fmtDeg(Math.abs(x))}${x >= 0 ? 'E' : 'W'}`;
  function closeList(){ suggestEl.hidden = true; placeEl.setAttribute('aria-expanded', 'false'); active = -1; }
  function showList(){
    if (!results.length){ closeList(); return; }
    suggestEl.innerHTML = results.map((r, i) => `<li role="option" id="${prefix}opt${i}" aria-selected="${i === active}" data-i="${i}">${esc(r.name)}<small>${esc(r.region)}</small></li>`).join('');
    suggestEl.hidden = false; placeEl.setAttribute('aria-expanded', 'true');
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  function searchOffline(q){
    const n = q.toLowerCase();
    return window.ASTRO_CITIES.filter(c => c[0].toLowerCase().includes(n) || c[1].toLowerCase().includes(n)).slice(0, 8)
      .map(c => ({name: c[0], region: c[1], lat: c[2], lon: c[3], tz: c[4]}));
  }
  async function searchOnline(q){
    controller?.abort();
    controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 5000);
    try {
      const url = 'https://geocoding-api.open-meteo.com/v1/search?count=8&language=en&format=json&name=' + encodeURIComponent(q);
      const res = await fetch(url, {signal: controller.signal});
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      return (data.results || []).filter(r => r.timezone).map(r => ({name: r.name,
        region: [r.admin1, r.country].filter(Boolean).join(', '), lat: r.latitude, lon: r.longitude, tz: r.timezone}));
    } finally { clearTimeout(t); }
  }
  placeEl.addEventListener('input', () => {
    place = null; info.textContent = ''; info.classList.remove('warn');
    clearTimeout(timer);
    const q = placeEl.value.trim();
    if (q.length < 2){ results = []; closeList(); return; }
    timer = setTimeout(async () => {
      if (!offline){
        try { results = await searchOnline(q); showList(); return; }
        catch (e){
          if (e.name === 'AbortError' && placeEl.value.trim() !== q) return;   // superseded by newer typing
          offline = true;
        }
      }
      results = searchOffline(q);
      info.classList.add('warn');
      info.textContent = "Couldn't reach the place search, so only the built-in list of major cities is available. You can also enter coordinates below.";
      showList();
    }, 300);
  });
  placeEl.addEventListener('keydown', e => {
    if (suggestEl.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
      showList(); placeEl.setAttribute('aria-activedescendant', prefix + 'opt' + active);
    } else if (e.key === 'Enter' && active >= 0){ e.preventDefault(); pick(active); }
    else if (e.key === 'Escape') closeList();
  });
  suggestEl.addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li){ e.preventDefault(); pick(+li.dataset.i); } });
  placeEl.addEventListener('blur', () => setTimeout(closeList, 150));
  function pick(i){ const r = results[i]; setPlace({name: r.name, label: `${r.name}, ${r.region}`, lat: r.lat, lon: r.lon, tz: r.tz}); }

  return {setPlace, fmtLat, fmtLon, esc};
}};
