/* Lifestyle, in The Flowing Body's Ayurveda: the food guidelines, shown for one
   dosha or all three, searched and narrowed by kind of food; and the table of
   foods, sorted by any column and filtered by group, taste, virya, vipak and
   what each does to the doshas. The tables are whole without this script; it
   only shows and hides. The guidelines open on the dosha your constitution
   test (kept on this device) scores highest, if you have taken it. */
(() => {
  const $ = id => document.getElementById(id);
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* ---- food guidelines ---- */
  const fg = $('fg');
  if (fg) {
    $('fg-bar').hidden = false;
    const segs = [...document.querySelectorAll('#fg-bar .nu-seg button')];
    const chips = [...document.querySelectorAll('#fg-bar .nu-chips button')];
    const q = $('fg-q'), note = $('fg-note'), rows = [...fg.tBodies[0].rows];
    const NAME = {v: 'Vata', p: 'Pitta', k: 'Kapha'};
    let dosha = 'all', fromTest = false;
    try {                                              // the constitution test's strongest dosha
      const pick = JSON.parse(localStorage.getItem('prakruti-1')) || {}, n = {v: 0, p: 0, k: 0};
      Object.values(pick).forEach(d => { if (d in n) n[d]++; });
      const top = Object.keys(n).sort((a, b) => n[b] - n[a]);
      if (n[top[0]] > 0 && n[top[0]] > n[top[1]]) { dosha = top[0]; fromTest = true; }
    } catch (e) {}
    function show(){
      fg.dataset.d = dosha;
      segs.forEach(b => b.setAttribute('aria-pressed', b.dataset.d === dosha));
      const cats = chips.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.cat);
      const term = norm(q.value.trim());
      let hits = 0;
      rows.forEach(r => {
        let any = !term;
        r.querySelectorAll('li, td.rule').forEach(x => {
          const on = !!term && norm(x.textContent).includes(term) && (dosha === 'all' || x.closest('td').classList.contains(dosha));
          x.classList.toggle('hit', on); if (on) { any = true; hits++; }
        });
        r.hidden = (cats.length && !cats.includes(r.dataset.cat)) || !any;
      });
      const an = $('fg-an');                           // the antidotes answer the same search
      if (an) {
        const groups = {};
        [...an.tBodies[0].rows].forEach(r => {
          if (r.classList.contains('grp')) return;
          const on = !term || norm(r.textContent).includes(term);
          r.hidden = !on; if (on && term) hits++;
          groups[r.dataset.g] = groups[r.dataset.g] || on;
        });
        [...an.tBodies[0].rows].filter(r => r.classList.contains('grp')).forEach(r => {
          const g = r.nextElementSibling && r.nextElementSibling.dataset.g; r.hidden = !groups[g];
        });
      }
      note.textContent = term ? (hits ? '' : 'No match for “' + q.value.trim() + '”.')
        : fromTest && dosha !== 'all' ? 'Showing ' + NAME[dosha] + ', the strongest dosha in your constitution test.' : '';
    }
    segs.forEach(b => b.addEventListener('click', () => { dosha = b.dataset.d; fromTest = false; show(); }));
    chips.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); show(); }));
    q.addEventListener('input', show);
    show();
  }

  /* ---- foods ---- */
  const fd = $('fd');
  if (fd) {
    $('fd-bar').hidden = false;
    const body = fd.tBodies[0], rows = [...body.rows], heads = [...fd.tHead.rows[0].cells];
    const sels = [...document.querySelectorAll('#fd-bar select')], q = $('fd-q'), count = $('fd-n');
    const RANK = {'-': 0, 'o': 1, 'x': 2, '+': 3};     // calms first, raises last
    const key = (r, k) => {
      const c = r.cells;
      switch (k) {
        case 'name': return norm(c[0].textContent);
        case 'g': return +r.dataset.i;                 // groups keep the book's order
        case 't': return r.dataset.t;
        case 'h': return r.dataset.h;
        case 'p': return r.dataset.p;
        case 'v': return RANK[r.dataset.e[0]];
        case 'pi': return RANK[r.dataset.e[1]];
        case 'k': return RANK[r.dataset.e[2]];
      }
    };
    let sortK = null, dir = 1;
    heads.forEach(h => {
      if (!h.dataset.k) return;
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = h.textContent; h.textContent = ''; h.append(b);
      b.addEventListener('click', () => {
        dir = sortK === h.dataset.k ? -dir : 1; sortK = h.dataset.k;
        heads.forEach(x => x.removeAttribute('aria-sort'));
        h.setAttribute('aria-sort', dir > 0 ? 'ascending' : 'descending');
        rows.slice().sort((a, b) => {
          const x = key(a, sortK), y = key(b, sortK);
          return (x < y ? -1 : x > y ? 1 : +a.dataset.i - +b.dataset.i) * dir;
        }).forEach(r => body.append(r));
      });
    });
    const IDX = {v: 0, p: 1, k: 2};
    function filter(){
      const f = {}; sels.forEach(s => { f[s.dataset.f] = s.value; });
      const term = norm(q.value.trim());
      let n = 0;
      rows.forEach(r => {
        let ok = (!term || norm(r.cells[0].textContent).includes(term))
          && (!f.g || r.dataset.g === f.g)
          && (!f.t || r.dataset.t.split(/,\s*|\s+/).includes(f.t))
          && (!f.h || r.dataset.h === f.h)
          && (!f.p || r.dataset.p === f.p);
        for (const d in IDX) if (ok && f[d]) {
          const e = r.dataset.e[IDX[d]];
          ok = f[d] === 'good' ? (e === '-' || e === 'o') : (e === '+' || e === 'x');
        }
        r.hidden = !ok; if (ok) n++;
      });
      count.textContent = n === rows.length ? 'All ' + n + ' foods' : n + ' of ' + rows.length + ' foods';
    }
    sels.forEach(s => s.addEventListener('change', filter));
    q.addEventListener('input', filter);
    $('fd-clear').addEventListener('click', () => { sels.forEach(s => { s.value = ''; }); q.value = ''; filter(); });
    filter();
  }

  /* ---- medicines: the kitchen remedies, or first aid; one search finds both ---- */
  const mr = $('md-r'), ma = $('md-a');
  if (mr && ma) {
    $('md-bar').hidden = false;
    const views = [...document.querySelectorAll('#md-bar [data-view]')], q = $('md-q'), count = $('md-n');
    const sels = [...document.querySelectorAll('#md-sels select')];
    const rBody = mr.tBodies[0], rRows = [...rBody.rows], aRows = [...ma.tBodies[0].rows], heads = [...mr.tHead.rows[0].cells];
    const RANK = {'-': 0, 'o': 1, 'x': 2, '+': 3, 'n': 4}, IDX = {v: 0, p: 1, k: 2};
    let view = 'r', sortK = null, dir = 1;
    const key = (r, k) => k === 'name' ? norm(r.cells[0].textContent) : k === 'h' ? (r.dataset.h || '~')
      : RANK[r.dataset.e[{v: 0, pi: 1, k: 2}[k]]];
    heads.forEach(h => {
      if (!h.dataset.k) return;
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = h.textContent; h.textContent = ''; h.append(b);
      b.addEventListener('click', () => {
        dir = sortK === h.dataset.k ? -dir : 1; sortK = h.dataset.k;
        heads.forEach(x => x.removeAttribute('aria-sort'));
        h.setAttribute('aria-sort', dir > 0 ? 'ascending' : 'descending');
        rRows.slice().sort((a, b) => {
          const x = key(a, sortK), y = key(b, sortK);
          return (x < y ? -1 : x > y ? 1 : +a.dataset.i - +b.dataset.i) * dir;
        }).forEach(r => rBody.append(r));
      });
    });
    function show(){
      const term = norm(q.value.trim()), f = {};
      sels.forEach(s => { f[s.dataset.f] = s.value; });
      let nr = 0, na = 0;
      rRows.forEach(r => {
        let ok = !term || norm(r.textContent).includes(term);
        for (const d in IDX) if (ok && f[d]) {
          const e = r.dataset.e[IDX[d]];
          ok = f[d] === 'good' ? (e === '-' || e === 'o') : (e === '+' || e === 'x');
        }
        r.hidden = !ok; if (ok) nr++;
      });
      aRows.forEach(r => { const ok = !term || norm(r.textContent).includes(term); r.hidden = !ok; if (ok) na++; });
      views.forEach(b => b.setAttribute('aria-pressed', b.dataset.view === view));
      $('md-v-r').hidden = view !== 'r'; $('md-v-a').hidden = view !== 'a';
      $('md-sels').hidden = view !== 'r';
      const other = view === 'r' ? na : nr, otherName = view === 'r' ? 'first aid' : 'remedies';
      count.textContent = (view === 'r' ? nr + ' of ' + rRows.length + ' remedies' : na + ' of ' + aRows.length + ' complaints')
        + (term && other ? ' · ' + other + ' more in ' + otherName : '');
    }
    views.forEach(b => b.addEventListener('click', () => { view = b.dataset.view; show(); }));
    sels.forEach(s => s.addEventListener('change', show));
    q.addEventListener('input', show);
    show();
  }
})();
