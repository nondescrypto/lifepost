"""Turn the site into a GitBook: SUMMARY.md, README.md and one book page per site page or tab,
ALL-IN-ONE.md with everything in one file, and the diagrams as SVG files.

Usage: convert.py SITE_DIR OUT_DIR SNAPSHOT_DIR   (run snapshot.py first; build.sh does both)
NAV below mirrors infra/nav.js: keep the two in step when pages are added.

How a site page becomes book pages:
  * a page with tabs becomes a folder: README.md (its intro, with cards to each part), one page per
    top-level tab, and one page for its sources and readings;
  * the Self, Ground and Net Work landing pages become cards to the pages under them;
  * the tools (TOOLS) become a short description and a link to the live tool on SITE_URL;
  * everything else is one page.
"""
import json, os, re, shutil, sys, unicodedata
from bs4 import BeautifulSoup, NavigableString
from markdownify import MarkdownConverter

SRC = sys.argv[1]
OUT = sys.argv[2]
SNAP = sys.argv[3] if len(sys.argv) > 3 else SRC
SITE_URL = 'https://lifepost.xyz/'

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

# Pages that are mostly an interactive tool: the book describes them and links to the live one.
TOOLS = {'self-work/charting-pathways.html', 'self-work/keeping-time.html',
         'ground-work/home-design.html', 'net-work/visualizing-connections.html'}
SOURCE_EXTRAS = ('sources', 'further-reading')
HEADING = re.compile(r'^h[1-6]$')

FIGS, CREFS = {}, {}          # placeholders, filled in when a page is written
ID_DOC = {}                   # (site page, element id) -> book page
PAGE_DOC = {}                 # site page -> its main book page


class Doc:
    def __init__(self, rel, out, title, desc=None, body=None):
        self.rel, self.out, self.title, self.desc = rel, out, title, desc
        self.body = body or []          # html elements, in order
        self.children = []              # sub-pages, in order
        self.tail = []                  # extra markdown appended (cards to children)


# ---------------------------------------------------------------- helpers

def slugify(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-') or 'part'


def page_slug(rel):
    if rel == 'index.html':
        return 'home'
    if rel.endswith('/index.html'):
        return os.path.dirname(rel)
    return os.path.splitext(os.path.basename(rel))[0]


def single_out(rel):
    if rel == 'index.html':
        return 'README.md'
    if rel.endswith('/index.html'):
        return rel[:-len('index.html')] + 'README.md'
    return rel[:-5] + '.md'


def text(el):
    return re.sub(r'\s+', ' ', el.get_text(' ', strip=True)).strip()


def marker(soup, s):
    p = soup.new_tag('p')
    p.string = s
    return p


def first_sentence(s, limit=110):
    s = s.strip()
    m = re.match(r'(.+?[.!?])(\s|$)', s)
    s = m.group(1) if m else s
    if len(s) > limit:
        s = s[:limit].rsplit(' ', 1)[0].rstrip(',;:') + '…'
    return s


# ---------------------------------------------------------------- page preparation

def load(rel):
    snap = os.path.join(SNAP, rel)
    soup = BeautifulSoup(open(snap, encoding='utf-8').read(), 'html5lib')
    drawn = {}
    if os.path.exists(snap + '.svgs.json'):
        drawn = {str(d['n']): d for d in json.load(open(snap + '.svgs.json'))}
    raw = BeautifulSoup(open(os.path.join(SRC, rel), encoding='utf-8').read(), 'html5lib')
    labels = {}
    for b in raw.select('[aria-controls]'):
        labels.setdefault(b['aria-controls'], text(b))
    for b in raw.select('[data-extra]'):
        labels.setdefault(b['data-extra'], text(b))
    return soup, drawn, labels


def strip_chrome(soup):
    for t in soup(['script', 'noscript', 'template', 'style', 'link', 'meta']):
        t.decompose()
    # buttons that lead to another page become cards
    for box in soup.select('.calc-link, .big-link'):
        for a in box.find_all('a'):
            box.insert_before(cref_marker(soup, a.get('href', ''), text(a)))
        box.decompose()
    for sel in ['.site-nav', '.sn-sheet', '[class^=sn-]', '.foot-row', '.foot-icons', 'nav', 'footer',
                '.crumbs', '.sun-mark', '[role=tablist]', '.fw-tabs', '.mono']:
        for t in soup.select(sel):
            t.decompose()
    for t in soup.select('[aria-hidden=true]'):
        if not (t.name == 'svg' and t.get('data-dgm')):
            t.decompose()


def cref_marker(soup, href, title):
    key = f'C{len(CREFS)}'
    CREFS[key] = (href, title)
    return marker(soup, f'@@CREF{key}@@')


def hint(soup, el, style, title=None):
    """Wrap el's contents in a GitBook hint."""
    el.insert(0, marker(soup, f'@@HINT{style}@@'))
    if title:
        b = soup.new_tag('strong'); b.string = title
        tp = soup.new_tag('p'); tp.append(b)
        el.insert(1, tp)
    el.append(marker(soup, '@@ENDHINT@@'))
    el.name = 'div'


def live_url(rel, anchor=None):
    return SITE_URL + rel + (f'#{anchor}' if anchor else '')


def tidy(soup, rel, drawn):
    """Rewrite site components into book components, in place."""
    slug = page_slug(rel)

    # interactive parts: say so, and link to the live one
    for w in soup.select('form, .calc'):
        if w.find_parent('form') or w.find_parent(class_='calc'):
            continue
        anchor = w.get('id') or next((p.get('id') for p in w.parents if p.get('id')), None)
        note = soup.new_tag('div')
        a = soup.new_tag('a', href=live_url(rel, anchor)); a.string = 'Try it on lifepost.xyz'
        p = soup.new_tag('p'); p.append('This part is interactive on the website. '); p.append(a); p.append('.')
        note.append(p)
        hint(soup, note, 'info')
        w.insert_before(note)
    for t in soup.select('form label, .calc label'):
        t.decompose()
    for t in soup(['select', 'input', 'textarea', 'option', 'output', 'datalist', 'canvas']):
        t.decompose()
    for b in soup('button'):
        if b.find(['svg', 'img']):
            b.name = 'div'
        else:
            b.decompose()

    # diagrams -> files, as figures with a short caption
    n = 0
    asset_dir = os.path.join(OUT, '.gitbook', 'assets', slug)
    for svg in soup.find_all('svg'):
        if svg.find_parent('svg') or svg.parent is None:
            continue
        d = drawn.get(svg.get('data-dgm'))
        if not d or rel == 'index.html':
            svg.decompose(); continue
        n += 1
        os.makedirs(asset_dir, exist_ok=True)
        path = os.path.join(asset_dir, f'{slug}-{n:02d}.svg')
        open(path, 'w', encoding='utf-8').write(d['xml'])
        alt = (svg.get('aria-label') or (text(svg.find('title')) if svg.find('title') else '') or '').strip()
        fig = svg.find_parent('figure')
        cap = None
        if fig is not None and fig.find('figcaption'):
            cap = text(fig.find('figcaption'))
            fig.find('figcaption').decompose()
        elif alt:
            cap = first_sentence(alt)
        key = f'F{len(FIGS)}'
        FIGS[key] = (path, alt or cap or 'Diagram', cap)
        svg.replace_with(marker(soup, f'@@FIG{key}@@'))

    # cards: a bold name, the attribution in italics, then the text
    for card in soup.select('.cards > section, .cards > div, .cards > article, section.person'):
        h = card.find(HEADING)
        if h is None:
            continue
        meta = card.select_one('.who, .when')
        head = soup.new_tag('p')
        b = soup.new_tag('strong'); b.string = text(h); head.append(b)
        if meta is not None:
            head.append(' · ')
            i = soup.new_tag('em'); i.string = text(meta); head.append(i)
            meta.decompose()
        h.decompose()
        first = card.find('p', recursive=False)
        if first is not None and not first.find(['ul', 'ol', 'table']):
            head.append(soup.new_tag('br'))
            for c in list(first.contents):
                head.append(c.extract())
            first.decompose()
        card.insert(0, head)
        card.name = 'div'
    for c in soup.select('.cards'):
        c.name = 'div'

    # the site's summary boxes become hints
    for box in soup.select('.together'):
        h = box.find(HEADING)
        title = None
        if h is not None and h.parent is box:
            title = text(h); h.decompose()
        hint(soup, box, 'success', title)

    # definition lists -> bulleted "**term:** text"
    for dl in soup('dl'):
        ul = soup.new_tag('ul')
        term = None
        for c in dl.find_all(['dt', 'dd']):
            if c.name == 'dt':
                term = text(c)
            else:
                li = soup.new_tag('li')
                if term:
                    b = soup.new_tag('strong'); b.string = term + ':'; li.append(b); li.append(' ')
                for x in list(c.contents):
                    li.append(x.extract())
                ul.append(li); term = None
        dl.replace_with(ul)

    # labels that sit side by side on the site (tags, levels) need a separator in text
    for sp in soup.find_all('span'):
        nxt = sp.next_sibling
        if nxt is not None and getattr(nxt, 'name', None) == 'span' and text(sp) and text(nxt):
            sp.append(' · ')

    for c in soup.select('blockquote cite'):
        c.insert_before(soup.new_tag('br')); c.insert(0, '— ')


def heading_levels(root, panel_ids, top=None):
    """Inside a book page: nested tabs push their headings down a level; nothing below h4."""
    for h in root.find_all(HEADING):
        depth = len([p for p in h.parents if p is not top and (p.get('role') == 'tabpanel' or p.get('id') in panel_ids)
                     and (top is None or top in p.parents)])
        lvl = max(2, int(h.name[1]) + max(0, depth - 1))
        if lvl >= 5:
            h.name = 'p'
            b = BeautifulSoup('', 'html5lib').new_tag('strong')
            for x in list(h.contents):
                b.append(x.extract())
            h.append(b)
        else:
            h.name = f'h{lvl}'


def name_nested_panels(soup, root, labels, top):
    """Give each nested tab its label as a heading, when it has none."""
    panels = [p for p in root.find_all(['section', 'div']) if p.get('role') == 'tabpanel' or p.get('id') in labels]
    for p in panels:
        label = labels.get(p.get('id'))
        if not label:
            continue
        first = p.find(HEADING)
        if first is not None and text(first).lower() == label.lower():
            continue
        h = soup.new_tag('h2'); h.string = label   # heading_levels sets the depth
        p.insert(0, h)


# ---------------------------------------------------------------- page kinds

def head_info(soup):
    head = soup.select_one('header.page-head') or soup.select_one('header')
    h1 = soup.find('h1')
    title = text(h1) if h1 else (text(soup.title) if soup.title else '')
    lede = soup.select_one('.page-head .lede, .page-head p')
    if lede is None and h1 is not None:
        lede = h1.find_next_sibling('p')
    desc = text(lede) if lede else None
    if head is not None and head.find('h1'):
        head.decompose()
    elif h1 is not None:
        h1.decompose()
    return title, desc


def build_tool(rel, soup, labels, title, desc):
    main = soup.find('main') or soup.body
    doc = Doc(rel, single_out(rel), title, desc)
    tops = [x for x in main.select('[role=tabpanel]') if not x.find_parent(attrs={'role': 'tabpanel'})]

    # one intro paragraph: the first real paragraph outside the tabs and forms
    homes = [main] + [x for x in main.find_all(['section', 'div', 'header'], recursive=False) if x not in tops]
    intro = next((p for p in main.find_all('p') if p.parent in homes and len(text(p)) >= 80
                  and not p.find_parent(['form', 'figure', 'table'])), None)
    html = str(intro) if intro is not None else ''
    # what it covers: each tab, with its own first line where it has one
    items = []
    for t in tops:
        label = labels.get(t.get('id'))
        if not label or label == t.get('id'):
            continue
        first = next((p for p in t.find_all('p', recursive=False) if len(text(p)) >= 30), None)
        items.append(f'<li><strong>{label}</strong>' + (f': {first.decode_contents()}' if first is not None else '') + '</li>')
    if len(items) > 1:
        html += '<h2>What it covers</h2><ul>' + ''.join(items) + '</ul>'
    html += (f'<p>@@HINTinfo@@</p><p>{title} is an interactive tool. '
             f'<a href="{live_url(rel)}">Open it on lifepost.xyz</a>.</p><p>@@ENDHINT@@</p>')
    doc.body = [BeautifulSoup(html, 'html5lib').body]
    return doc


def build_landing(rel, soup, title, desc):
    main = soup.find('main') or soup.body
    for sec in main.select('section.section'):
        h2 = sec.find('h2')
        a = h2.find('a') if h2 else None
        if a is None:
            continue
        href, name = a.get('href', ''), text(a)
        a.unwrap()
        for x in sec.find_all(['ul', 'ol', 'h3']):
            x.decompose()
        sec.append(cref_marker(soup, href, name))
    doc = Doc(rel, single_out(rel), title, desc, [soup.body])
    return doc


def build_chapter(rel, soup, labels, title, desc):
    """A page with tabs: an intro page, a page per tab, a page for sources."""
    base = rel[:-5]
    intro = Doc(rel, base + '/README.md', title, desc)
    main = soup.find('main') or soup.body
    tops = [p for p in main.select('[role=tabpanel]') if not p.find_parent(attrs={'role': 'tabpanel'})]
    extras = [e for e in main.find_all(id=True) if e.get('id') in labels and e not in tops
              and not e.find_parent(attrs={'role': 'tabpanel'}) and e.get('role') != 'tabpanel'
              and e.name in ('section', 'div')]
    used = {'readme'}
    parts, sources = [], []
    for p in tops + extras:
        p.extract()
        if p.get('id') in SOURCE_EXTRAS:
            sources.append(p); continue
        fh = p.find(HEADING)
        label = labels.get(p.get('id')) or (text(fh) if fh else p.get('id', 'Part'))
        s = slugify(label)
        while s in used:
            s += '-2'
        used.add(s)
        first = p.find(HEADING)
        if first is not None and text(first).lower() == label.lower():
            first.decompose()
        lede = p.find('p', class_='fw-lede')
        pdesc = None
        if lede is not None and not [q for q in lede.parents if q is not p and q.get('role') == 'tabpanel' and p in q.parents]:
            pdesc = text(lede); lede.decompose()
        name_nested_panels(soup, p, labels, p)
        heading_levels(p, labels, p)
        d = Doc(rel, f'{base}/{s}.md', label, pdesc, [p])
        parts.append(d)
    if sources:
        names = [labels.get(s_.get('id'), '') for s_ in sources]
        t = 'Sources and readings' if len(sources) > 1 else (names[0] or 'Sources')
        for s_ in sources:
            heading_levels(s_, labels, s_)
        parts.append(Doc(rel, f'{base}/sources.md', t, None, sources))
    rest = [c for c in main.contents if not (isinstance(c, NavigableString) and not c.strip())]
    heading_levels(main, labels)
    intro.body = [main] if rest else []
    intro.children = parts
    for d in parts:
        intro.tail.append(d)
    return intro


def build_single(rel, soup, labels, title, desc):
    body = soup.find('main') or soup.body
    if rel == 'index.html':
        body = soup.body
        for a in body.find_all('a'):
            if text(a).startswith('Explore '):
                a.replace_with(cref_marker(soup, a.get('href', ''), text(a)[len('Explore '):]))
    name_nested_panels(soup, body, labels, None)
    heading_levels(body, labels)
    return Doc(rel, single_out(rel), title, desc, [body])


def prepare(rel):
    soup, drawn, labels = load(rel)
    strip_chrome(soup)
    title, desc = head_info(soup)
    if rel in TOOLS:
        doc = build_tool(rel, soup, labels, title, desc)
    else:
        tidy(soup, rel, drawn)
        main = soup.find('main') or soup.body
        has_tabs = main.select_one('[role=tabpanel]') is not None
        is_landing = (not has_tabs and main.select_one('section.section > h2 > a') is not None)
        if has_tabs:
            doc = build_chapter(rel, soup, labels, title, desc)
        elif is_landing:
            doc = build_landing(rel, soup, title, desc)
        else:
            doc = build_single(rel, soup, labels, title, desc)
    PAGE_DOC[rel] = doc
    for d in [doc] + doc.children:
        for el in d.body:
            for x in [el] + el.find_all(id=True):
                if x.get('id'):
                    ID_DOC.setdefault((rel, x['id']), d)
    return doc


# ---------------------------------------------------------------- writing

class Conv(MarkdownConverter):
    def convert_img(self, el, text, **kw):
        return f'![{el.get("alt", "")}]({el.get("src", "")})'


def to_md(html):
    return Conv(heading_style='ATX', bullets='-', strip=['button', 'form', 'label']).convert(html)


def resolve(rel, href, doc_dir):
    """A site link -> a book link (or None to drop it)."""
    if href.startswith('file://'):
        href = os.path.relpath(href[7:], os.path.dirname(os.path.abspath(os.path.join(SRC, rel))))
    if not href or href.startswith(('http:', 'https:', 'mailto:')):
        return href or None
    base, _, frag = href.partition('#')
    base = base.split('?')[0]
    target = rel if not base else os.path.normpath(os.path.join(os.path.dirname(rel), base))
    if target.endswith('.html'):
        d = ID_DOC.get((target, frag)) if frag else None
        d = d or PAGE_DOC.get(target)
        if d is None or (not base and (target, frag) not in ID_DOC):
            return None
        return os.path.relpath(os.path.join(OUT, d.out), doc_dir)
    if os.path.isfile(os.path.join(SRC, target)):
        dst = os.path.join(OUT, '.gitbook', 'assets', 'files', target)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy(os.path.join(SRC, target), dst)
        return os.path.relpath(dst, doc_dir)
    return None


def cref(url, title):
    return f'{{% content-ref url="{url}" %}}\n[{title}]({url})\n{{% endcontent-ref %}}'


def render(doc):
    doc_dir = os.path.dirname(os.path.join(OUT, doc.out))
    html = ''.join(str(el) for el in doc.body)
    soup = BeautifulSoup(html, 'html5lib')
    for a in soup.find_all('a'):
        new = resolve(doc.rel, a.get('href', ''), doc_dir)
        if new is None or new == os.path.basename(doc.out):
            a.unwrap()
        else:
            a['href'] = new
    for im in soup.find_all('img'):
        new = resolve(doc.rel, im.get('src', ''), doc_dir)
        if new:
            im['src'] = new
        else:
            im.decompose()
    md = to_md(str(soup.body or soup))

    def fig(m):
        path, alt, cap = FIGS[m.group(1)]
        src = os.path.relpath(path, doc_dir).replace(' ', '%20')
        alt = alt.replace('"', '&quot;')
        c = f'<figcaption><p>{cap}</p></figcaption>' if cap else ''
        return f'<figure><img src="{src}" alt="{alt}"><figcaption></figcaption></figure>'.replace('<figcaption></figcaption>', c)

    def cr(m):
        href, title = CREFS[m.group(1)]
        url = resolve(doc.rel, href, doc_dir)
        return cref(url, title) if url else f'**{title}**'

    md = re.sub(r'@@FIG(F\d+)@@', fig, md)
    md = re.sub(r'@@CREF(C\d+)@@', cr, md)
    md = re.sub(r'@@HINT(\w+)@@', r'{% hint style="\1" %}', md)
    md = md.replace('@@ENDHINT@@', '{% endhint %}')
    md = re.sub(r'\{% hint style="\w+" %\}\s*\{% endhint %\}', '', md)
    if doc.tail:
        md += '\n\n' + '\n\n'.join(cref(os.path.relpath(os.path.join(OUT, d.out), doc_dir), d.title) for d in doc.tail)
    md = re.sub(r'[ \t]+\n', lambda m: m.group(0) if m.group(0).startswith('  ') else '\n', md)
    md = re.sub(r'\n{3,}', '\n\n', md).strip()
    if doc.rel == 'index.html':
        m = re.search(r'(Networking within.*?\{% endcontent-ref %\}\n\n)## Net Work\n', md, re.S)
        if m:
            md = md.replace(m.group(0), '## Net Work\n\n' + m.group(1))
    md = drop_empty_headings(md)
    front = ''
    if doc.desc:
        front = '---\ndescription: >-\n  ' + doc.desc.replace('\n', ' ') + '\n---\n\n'
    out = f'{front}# {doc.title}\n\n{md}\n'
    os.makedirs(doc_dir, exist_ok=True)
    open(os.path.join(OUT, doc.out), 'w', encoding='utf-8').write(out)
    return out


def drop_empty_headings(md):
    lines = md.split('\n')
    while True:
        heads = [(i, len(l) - len(l.lstrip('#'))) for i, l in enumerate(lines) if re.match(r'^#{1,6} ', l)]
        drop = set()
        for k, (i, lvl) in enumerate(heads):
            body = [l for l in lines[i + 1:(heads[k + 1][0] if k + 1 < len(heads) else len(lines))] if l.strip()]
            nxt = heads[k + 1][1] if k + 1 < len(heads) else 0
            if not body and nxt <= lvl:
                drop.add(i)
        if not drop:
            break
        lines = [l for i, l in enumerate(lines) if i not in drop]
    return re.sub(r'\n{3,}', '\n\n', '\n'.join(lines))


# ---------------------------------------------------------------- the book

def tree():
    """(doc, depth) in book order."""
    order = []
    def add(rel, depth):
        d = PAGE_DOC[rel]
        order.append((d, depth))
        for c in d.children:
            order.append((c, depth + 1))
    add('index.html', 0)
    add('consult.html', 0)
    for name, href, groups in NAV:
        if href == 'consult.html':
            continue
        base = 0
        if href:
            add(href, 0); base = 1
        for g, gh, items in groups:
            add(gh, base)
            for t, th in items:
                add(th, base + 1)
    return order


def summary(order):
    lines = ['# Table of contents', '']
    group_of = {}
    for name, href, groups in NAV:
        if href and href != 'consult.html':
            group_of[href] = name
        for g, gh, items in groups:
            if not href:
                group_of.setdefault(gh, name)
    done = set()
    for d, depth in order:
        if depth == 0 and d.rel in group_of and group_of[d.rel] not in done:
            done.add(group_of[d.rel])
            lines += ['', f'## {group_of[d.rel]}', '']
        lines.append('  ' * depth + f'* [{d.title}]({d.out})')
    open(os.path.join(OUT, 'SUMMARY.md'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')


def all_in_one(order):
    parts = []
    for d, depth in order:
        md = open(os.path.join(OUT, d.out), encoding='utf-8').read()
        md = re.sub(r'\A---\ndescription: >-\n  (.*?)\n---\n\n(# .*\n)', r'\2\n*\1*\n', md, flags=re.S)
        ddir = os.path.dirname(d.out)

        def fix(m):
            t = m.group(2)
            if t.startswith(('http:', 'https:', 'mailto:')):
                return m.group(0)
            return f'{m.group(1)}{os.path.normpath(os.path.join(ddir, t))}{m.group(3)}'
        md = re.sub(r'(!?\[[^\]]*\]\()([^)\s]+)(\))', fix, md)
        md = re.sub(r'((?:src|url)=")([^"]+)(")', fix, md)
        if depth:
            md = re.sub(r'^(#{1,6}) ', lambda m: '#' * min(6, len(m.group(1)) + depth) + ' ', md, flags=re.M)
        parts.append(md)
    open(os.path.join(OUT, 'ALL-IN-ONE.md'), 'w', encoding='utf-8').write('\n\n---\n\n'.join(parts))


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
    for rel in pages():
        prepare(rel)
    order = tree()
    for d, _ in order:
        md = render(d)
        print(f'{d.out:55s} {len(md):8d} chars')
    summary(order)
    all_in_one(order)
    all_html = {os.path.relpath(os.path.join(dp, f), SRC) for dp, _, fs in os.walk(SRC) for f in fs
                if f.endswith('.html') and '.git' not in dp and 'Complete Enneagram' not in dp}
    print('NOT IN NAV:', sorted(all_html - set(pages())))
