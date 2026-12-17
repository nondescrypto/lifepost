"""Turn the site into a GitBook: one .md per page, SUMMARY.md, ALL-IN-ONE.md, diagrams as SVG files.

Usage: convert.py SITE_DIR OUT_DIR SNAPSHOT_DIR   (run snapshot.py first; build.sh does both)
NAV below mirrors infra/nav.js: keep the two in step when pages are added."""
import os, re, sys, shutil
import bs4
from bs4 import BeautifulSoup
from markdownify import MarkdownConverter

SRC = sys.argv[1]
OUT = sys.argv[2]
SNAP = sys.argv[3] if len(sys.argv) > 3 else SRC

NAV = [
  ('Self Work', 'self-work/index.html', [
    ('Mind', 'self-work/mind.html', [('Charting Pathways', 'self-work/charting-pathways.html'), ('Psychology', 'self-work/psychology.html'), ('Symbolism', 'self-work/symbolism.html'), ('Astrology', 'self-work/astrology.html'), ('Syntheses', 'self-work/syntheses.html')]),
    ('Body', 'self-work/body.html', [('Finding Commons', 'self-work/finding-commons.html'), ('Flowing Body', 'self-work/flowing-body.html'), ('Tempered Body', 'self-work/tempered-body.html'), ('Given Body', 'self-work/given-body.html'), ('Measured Body', 'self-work/measured-body.html')]),
    ('Path', 'self-work/path.html', [('Keeping Time', 'self-work/keeping-time.html'), ('Meditation', 'self-work/meditation.html'), ('Retreat', 'self-work/retreat.html'), ('Service', 'self-work/service.html')]),
  ]),
  ('Ground Work', 'ground-work/index.html', [
    ('Home Design', 'ground-work/home-design.html', []),
    ('Blueprints', 'ground-work/blueprints.html', []),
    ('Energy', 'ground-work/energy.html', [('Power generation', 'ground-work/power-generation.html'), ('Energy storage', 'ground-work/energy-storage.html'), ('Heat', 'ground-work/heat.html')]),
    ('Land', 'ground-work/land.html', [('Water', 'ground-work/water.html'), ('Food', 'ground-work/food.html'), ('Regeneration', 'ground-work/regeneration.html')]),
    ('Shelter', 'ground-work/shelter.html', [('Modest living', 'ground-work/modest-living.html'), ('Materials', 'ground-work/materials.html'), ('Maintenance', 'ground-work/maintenance.html')]),
  ]),
  ('Net Work', 'net-work/index.html', [
    ('Visualizing Connections', 'net-work/visualizing-connections.html', []),
    ('Sharing Tech', 'net-work/sharing-tech.html', []),
    ('Community', 'net-work/community.html', [('Village design', 'net-work/village-design.html'), ('Network design', 'net-work/network-design.html'), ('Virtual states', 'net-work/virtual-states.html')]),
    ('Technology', 'net-work/technology.html', [('AI', 'net-work/ai.html'), ('Blockchain', 'net-work/blockchain.html'), ('Compute', 'net-work/compute.html'), ('FOSS & Privacy', 'net-work/foss.html')]),
    ('Exchange', 'net-work/exchange.html', [('Money', 'net-work/money.html'), ('Markets', 'net-work/markets.html'), ('Circular economy', 'net-work/circular-economy.html'), ('Alternatives', 'net-work/alternatives.html')]),
  ]),
  ('Writing', None, [
    ('Ancestral Future', 'writings/ancestral-future.html', []),
    ('From Self to World', 'writings/from-self-to-world.html', []),
    ('Designed Disconnection', 'writings/designed-disconnection.html', []),
  ]),
  ('Connect', 'consult.html', []),
]

def md_path(html_rel):
    if html_rel == 'index.html':
        return 'README.md'
    if html_rel.endswith('/index.html'):
        return html_rel[:-len('index.html')] + 'README.md'
    return html_rel[:-5] + '.md'


class Conv(MarkdownConverter):
    def convert_svg(self, el, text, **kw):
        return text
    def convert_img(self, el, text, **kw):
        alt = el.get('alt', '')
        src = el.get('src', '')
        return f'![{alt}]({src})'
    def convert_figcaption(self, el, text, **kw):
        return f'\n\n*{text.strip()}*\n\n' if text.strip() else ''


def to_md(html):
    return Conv(heading_style='ATX', bullets='-', strip=['button', 'form', 'input', 'select', 'label', 'option', 'textarea', 'canvas']).convert(html)



def convert(rel, report):
    import json
    path = os.path.join(SRC, rel)
    snap = os.path.join(SNAP, rel)
    soup = BeautifulSoup(open(snap, encoding='utf-8').read(), 'html5lib')
    drawn = {str(d['n']): d for d in json.load(open(snap + '.svgs.json'))} if os.path.exists(snap + '.svgs.json') else {}
    out_md = md_path(rel)
    out_dir = os.path.dirname(os.path.join(OUT, out_md))
    page_slug = os.path.splitext(os.path.basename(rel))[0]
    if out_md.endswith('README.md') and rel != 'index.html':
        page_slug = os.path.dirname(rel) or 'home'
    elif rel == 'index.html':
        page_slug = 'home'
    title = soup.title.get_text(strip=True) if soup.title else page_slug

    for t in soup(['script', 'noscript', 'template']):
        t.decompose()
    for sel in ['.site-nav', '.sn-sheet', '[class^=sn-]', '.foot-row', '.foot-icons', 'nav', 'footer', '.crumbs', '.sun-mark', '[role=tablist]', '.fw-tabs', '.calc-link', 'style', 'link', 'meta', '[aria-hidden=true]']:
        for t in soup.select(sel):
            if t.name == 'svg' and t.get('data-dgm') and sel == '[aria-hidden=true]':
                continue
            t.decompose()

    # Interactive controls: the book can't run them, so keep what they show and say so.
    for w in soup.select('form, .calc'):
        if w.find_parent(['form']) or (w.find_parent(class_='calc')):
            continue
        note = soup.new_tag('blockquote')
        note.string = 'Interactive on the website; anything shown below uses its default settings.'
        w.insert(0, note)
    for t in soup.select('form label, .calc label'):
        t.decompose()
    for t in soup(['select', 'input', 'textarea', 'option', 'output', 'datalist']):
        t.decompose()
    for b in soup('button'):
        if b.find(['svg', 'img']):
            b.name = 'div'
        else:
            b.decompose()

    # Tab labels, from buttons (already removed above) -> recover from raw page
    raw = BeautifulSoup(open(path, encoding='utf-8').read(), 'html5lib')
    labels = {}
    for b in raw.select('[aria-controls]'):
        labels.setdefault(b['aria-controls'], b.get_text(' ', strip=True))
    for b in raw.select('[data-extra]'):
        labels.setdefault(b['data-extra'], b.get_text(' ', strip=True))

    # Heading levels: page h1 stays h1; every enclosing tab panel pushes headings down one.
    for h in soup.find_all(re.compile(r'^h[1-6]$')):
        depth = len([p for p in h.parents if p.get('role') == 'tabpanel' or (p.get('id') in labels and p.name in ('section', 'div'))])
        if h.name == 'h1':
            continue
        lvl = min(6, int(h.name[1]) + depth)
        h.name = f'h{lvl}'
    # Insert a heading naming each panel when its first heading doesn't already say it.
    panels = [p for p in soup.find_all(['section', 'div']) if p.get('role') == 'tabpanel' or p.get('id') in labels]
    for p in panels:
        label = labels.get(p.get('id'))
        if not label:
            continue
        depth = len([q for q in p.parents if q in panels]) + 1
        first = p.find(re.compile(r'^h[1-6]$'))
        if first and first.get_text(' ', strip=True).lower() == label.lower():
            continue
        h = soup.new_tag(f'h{min(6, depth + 1)}')
        h.string = label
        p.insert(0, h)

    # Diagrams -> files
    n = 0
    asset_dir = os.path.join(OUT, '.gitbook', 'assets', page_slug)
    for svg in soup.find_all('svg'):
        if svg.find_parent('svg'):
            continue
        d = drawn.get(svg.get('data-dgm'))
        if not d or rel == 'index.html':
            svg.decompose()
            continue
        n += 1
        os.makedirs(asset_dir, exist_ok=True)
        fname = f'{page_slug}-{n:02d}.svg'
        open(os.path.join(asset_dir, fname), 'w', encoding='utf-8').write(d['xml'])
        alt = svg.get('aria-label') or (svg.find('title').get_text(strip=True) if svg.find('title') else '') or 'Diagram'
        alt = alt.replace('[', '(').replace(']', ')').replace('\n', ' ')
        relp = os.path.relpath(os.path.join(asset_dir, fname), out_dir)
        img = soup.new_tag('img', src=relp.replace(' ', '%20'), alt=alt)
        svg.replace_with(img)

    # Links: .html -> .md, drop in-page anchors
    for a in soup.find_all('a'):
        href = a.get('href', '')
        if href.startswith('file://'):
            href = os.path.relpath(href[7:], os.path.dirname(os.path.abspath(path)))
        if href.startswith('#') or not href:
            a.unwrap(); continue
        if href.startswith(('http:', 'https:', 'mailto:')):
            continue
        base = href.split('#')[0].split('?')[0]
        if base.endswith('.html'):
            target = os.path.normpath(os.path.join(os.path.dirname(rel), base))
            if os.path.exists(os.path.join(SRC, target)):
                a['href'] = os.path.relpath(os.path.join(OUT, md_path(target)), out_dir)
            else:
                a.unwrap()
        elif base and not base.endswith('.html'):
            target = os.path.normpath(os.path.join(os.path.dirname(rel), base))
            if os.path.isfile(os.path.join(SRC, target)):
                dst = os.path.join(OUT, '.gitbook', 'assets', 'files', target)
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                shutil.copy(os.path.join(SRC, target), dst)
                a['href'] = os.path.relpath(dst, out_dir)
    for im in soup.find_all('img'):
        src = im.get('src', '')
        if src.startswith(('http', '.gitbook', '..')) and '.gitbook' in src or src.startswith('http'):
            continue
        target = os.path.normpath(os.path.join(os.path.dirname(rel), src.split('?')[0]))
        if os.path.isfile(os.path.join(SRC, target)):
            dst = os.path.join(OUT, '.gitbook', 'assets', 'files', target)
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copy(os.path.join(SRC, target), dst)
            im['src'] = os.path.relpath(dst, out_dir)
        else:
            im.decompose()

    for c in soup.select('blockquote cite'):
        c.insert_before(soup.new_tag('br')); c.insert(0, '— ')
    # Small cosmetic: card attributions
    for w in soup.select('.who'):
        w.name = 'p'; inner = soup.new_tag('em'); inner.string = w.get_text(' ', strip=True); w.clear(); w.append(inner)

    body = soup.body or soup
    md = to_md(str(body))
    md = re.sub(r'\n{3,}', '\n\n', md).strip() + '\n'
    if rel == 'index.html':
        m = re.search(r'(Networking within.*?\[Explore Net Work\]\([^)]*\)\n\n)## Net Work\n', md, re.S)
        if m:
            md = md.replace(m.group(0), '## Net Work\n\n' + m.group(1))
    md = drop_empty_headings(md)
    if not md.lstrip().startswith('# '):
        md = f'# {title}\n\n' + md
    os.makedirs(out_dir, exist_ok=True)
    open(os.path.join(OUT, out_md), 'w', encoding='utf-8').write(md)
    report.append((rel, out_md, len(md), n))


def drop_empty_headings(md):
    lines = md.split('\n')
    while True:
        heads = [(i, len(l) - len(l.lstrip('#'))) for i, l in enumerate(lines) if re.match(r'^#{1,6} ', l)]
        drop = set()
        for k, (i, lvl) in enumerate(heads):
            if lvl == 1:
                continue
            body = [l for l in lines[i + 1:(heads[k + 1][0] if k + 1 < len(heads) else len(lines))] if l.strip()]
            nxt = heads[k + 1][1] if k + 1 < len(heads) else 0
            if not body and nxt <= lvl:
                drop.add(i)
        if not drop:
            break
        lines = [l for i, l in enumerate(lines) if i not in drop]
    return re.sub(r'\n{3,}', '\n\n', '\n'.join(lines))


def all_in_one():
    parts = []
    for rel in pages():
        f = md_path(rel)
        md = open(os.path.join(OUT, f), encoding='utf-8').read()
        d = os.path.dirname(f)
        def fix(m):
            target = m.group(2)
            if target.startswith(('http:', 'https:', 'mailto:')):
                return m.group(0)
            return f'{m.group(1)}({os.path.normpath(os.path.join(d, target))})'
        md = re.sub(r'(!?\[[^\]]*\])\(([^)\s]+)\)', fix, md)
        # each page's headings sit one level below its place in the book
        depth = 0 if rel == 'index.html' else rel.count('/') + (0 if rel.endswith('index.html') else 1)
        if depth:
            md = re.sub(r'^(#{1,6}) ', lambda m: '#' * min(6, len(m.group(1)) + depth) + ' ', md, flags=re.M)
        parts.append(md)
    open(os.path.join(OUT, 'ALL-IN-ONE.md'), 'w', encoding='utf-8').write('\n\n---\n\n'.join(parts))


def summary():
    lines = ['# Table of contents', '', '* [Home](README.md)', '* [Connect](consult.md)', '']
    for name, href, groups in NAV:
        if href == 'consult.html':
            continue
        if href and not groups:
            lines.append(f'* [{name}]({md_path(href)})'); continue
        lines.append(f'## {name}'); lines.append('')
        if href:
            lines.append(f'* [{name}]({md_path(href)})')
        ind = '  ' if href else ''
        for g, gh, items in groups:
            lines.append(f'{ind}* [{g}]({md_path(gh)})')
            for t, th in items:
                lines.append(f'{ind}  * [{t}]({md_path(th)})')
        lines.append('')
    open(os.path.join(OUT, 'SUMMARY.md'), 'w').write('\n'.join(lines) + '\n')


def pages():
    seen = ['index.html']
    for name, href, groups in NAV:
        if href: seen.append(href)
        for g, gh, items in groups:
            seen.append(gh); seen += [th for _, th in items]
    return seen


if __name__ == '__main__':
    if os.path.exists(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    report = []
    for rel in pages():
        convert(rel, report)
    summary()
    all_in_one()
    all_html = {os.path.relpath(os.path.join(d, f), SRC) for d, _, fs in os.walk(SRC) for f in fs if f.endswith('.html') and '.git' not in d and 'Complete Enneagram' not in d}
    missing = all_html - set(pages())
    for r in report:
        print(f'{r[0]:45s} -> {r[1]:45s} {r[2]:8d} chars {r[3]:4d} diagrams')
    print('NOT IN NAV:', sorted(missing))
