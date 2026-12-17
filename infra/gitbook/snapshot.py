"""Load every page in headless Chromium, let its scripts run, and save (a) the rendered DOM and
(b) every diagram as a standalone SVG with computed styles inlined."""
import json, os, sys
from playwright.sync_api import sync_playwright

SRC, OUT = sys.argv[1], sys.argv[2]
pages = sys.argv[3:]

JS = r"""
() => {
  const PROPS = ['fill','fill-opacity','fill-rule','stroke','stroke-width','stroke-opacity','stroke-dasharray',
    'stroke-linecap','stroke-linejoin','opacity','font-family','font-size','font-weight','font-style',
    'text-anchor','dominant-baseline','letter-spacing','visibility','marker-start','marker-mid','marker-end','paint-order'];
  const drawn = s => s.querySelectorAll('path,circle,rect,line,ellipse,polygon,polyline,text,use,image').length >= 3;
  const out = [];
  let n = 0;
  for (const svg of document.querySelectorAll('svg')) {
    if (svg.parentElement.closest('svg')) continue;
    if (svg.classList.contains('sun-mark') || !drawn(svg)) continue;
    n++;
    svg.setAttribute('data-dgm', n);
    const clone = svg.cloneNode(true);
    const a = [svg, ...svg.querySelectorAll('*')], b = [clone, ...clone.querySelectorAll('*')];
    a.forEach((el, i) => {
      const cs = getComputedStyle(el), c = b[i];
      if (cs.display === 'none' && el !== svg) { c.setAttribute('display', 'none'); return; }
      let st = '';
      for (const p of PROPS) {
        let v = cs.getPropertyValue(p);
        if (!v) continue;
        st += `${p}:${v};`;
      }
      c.setAttribute('style', st);
      c.removeAttribute('class');
    });
    // <use> targets that live outside this drawing
    let defs = '';
    for (const u of svg.querySelectorAll('use')) {
      const ref = (u.getAttribute('href') || u.getAttribute('xlink:href') || '').replace(/^#/, '');
      if (ref && !svg.querySelector('#' + CSS.escape(ref))) {
        const d = document.getElementById(ref);
        if (d) defs += d.outerHTML;
      }
    }
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
    clone.removeAttribute('data-dgm');
    const vb = svg.viewBox && svg.viewBox.baseVal;
    let w = svg.getAttribute('width'), h = svg.getAttribute('height');
    if (vb && vb.width) {
      if (!w || /%|em/.test(w)) clone.setAttribute('width', vb.width);
      if (!h || /%|em/.test(h)) clone.setAttribute('height', vb.height);
      const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      bg.setAttribute('x', vb.x); bg.setAttribute('y', vb.y); bg.setAttribute('width', vb.width); bg.setAttribute('height', vb.height);
      bg.setAttribute('fill', '#0a0a0b');
      clone.insertBefore(bg, clone.firstChild);
    } else {
      const r = svg.getBoundingClientRect();
      if (r.width && !w) { clone.setAttribute('width', r.width); clone.setAttribute('height', r.height); }
    }
    if (defs) {
      const d = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      d.innerHTML = defs; clone.insertBefore(d, clone.firstChild);
    }
    out.push({n, label: svg.getAttribute('aria-label') || (svg.querySelector('title')||{}).textContent || '',
              xml: new XMLSerializer().serializeToString(clone)});
  }
  return {html: document.documentElement.outerHTML, svgs: out};
}
"""

with sync_playwright() as p:
    br = p.chromium.launch()
    pg = br.new_page(viewport={'width': 1280, 'height': 900})
    pg.on('pageerror', lambda e: print('  js error:', e))
    for rel in pages:
        url = 'file://' + os.path.abspath(os.path.join(SRC, rel))
        pg.goto(url, wait_until='load')
        pg.wait_for_timeout(600)
        res = pg.evaluate(JS)
        d = os.path.join(OUT, os.path.dirname(rel))
        os.makedirs(d, exist_ok=True)
        base = os.path.join(OUT, rel)
        open(base, 'w', encoding='utf-8').write('<!DOCTYPE html>\n' + res['html'])
        json.dump(res['svgs'], open(base + '.svgs.json', 'w'))
        print(f'{rel}: {len(res["svgs"])} diagrams')
    br.close()
