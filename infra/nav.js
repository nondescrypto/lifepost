/* Site navigation, shared by every page. Each page loads this file with a
   relative path (infra/nav.js, ../infra/nav.js); the links are resolved
   against this file's own location (one level up, since it lives in infra/), so they work from any depth and from file:// too.

   Desktop: a slim bar fixed to the top. Hovering (or focusing) a sphere drops
   a panel with all of its topics; clicking a sphere, group or topic goes to
   that page. Touch screens and narrow windows get a Menu button that opens
   the same links full-screen. On the home page the bar is transparent over
   the hero and firms up once you scroll. */
(function () {
  'use strict';
  var script = document.currentScript;
  var root = new URL('..', script.src);                      // this file lives in infra/; the site is one level up
  var url = function (href) { return new URL(href, root).href; };

  var NAV = [
    {name: 'Self Work', href: 'self-work/index.html', accent: '#d1a24e', wide: ['Insights and Origin Stories', 'self-work/insights.html'], groups: [
      {name: 'Mind', href: 'self-work/mind.html', button: ['Mapping the Mind', 'self-work/mapping-the-mind.html'], items: [['Meditation', 'self-work/meditation.html'], ['Journaling', 'self-work/journaling.html'], ['Learning', 'self-work/learning.html']]},
      {name: 'Body', href: 'self-work/body.html', button: ['Feeling the Body', 'self-work/feeling-the-body.html'], items: [
        // an item can hold its own items: 'inline' ones show them indented beneath it; otherwise
        // they fly out to the side on hover (and fold open under a small arrow in the phone menu)
        ['Ancient frameworks', 'self-work/body.html', [
          ['Prana – India', 'self-work/prana.html', [['Fundamentals', 'self-work/prana.html#fundamentals'], ['Ayurveda', 'self-work/prana.html#ayurveda'], ['Yoga', 'self-work/prana.html#practice'], ['Tantra', 'self-work/prana.html#tantra']]],
          ['Qi – China', 'self-work/qi.html', [['Fundamentals', 'self-work/qi.html#fundamentals'], ['Qigong', 'self-work/qi.html#qigong'], ['Medicine', 'self-work/qi.html#medicine'], ['Yangsheng', 'self-work/qi.html#yangsheng']]],
          ['Pneuma – Greece', 'self-work/pneuma.html', [['Fundamentals', 'self-work/pneuma.html#fundamentals'], ['Gymnastike', 'self-work/pneuma.html#gymnastike'], ['Diaita', 'self-work/pneuma.html#diaita']]]
        ], 'inline'],
        ['Modern Science', 'self-work/modern-science.html']]},
      {name: 'Path', href: 'self-work/path.html', button: ['Charting The Path', 'self-work/astrology.html'], items: [['Astrology', 'self-work/astrology-basics.html'], ['Human Design', 'self-work/human-design-basics.html'],
        ['Enneagram', 'self-work/enneagram.html'], ['Tarot', 'self-work/tarot.html']]}
    ]},
    {name: 'Ground Work', href: 'ground-work/index.html', accent: '#7c9a6a', wide: ['System Design', 'ground-work/system-design.html'], groups: [
      {name: 'Energy', href: 'ground-work/energy.html', items: [['Power generation', 'ground-work/power-generation.html'], ['Energy storage', 'ground-work/energy-storage.html'], ['Heat', 'ground-work/heat.html']]},
      {name: 'Land', href: 'ground-work/land.html', items: [['Water', 'ground-work/water.html'], ['Food', 'ground-work/food.html'], ['Regeneration', 'ground-work/regeneration.html']]},
      {name: 'Shelter', href: 'ground-work/shelter.html', items: [['Modest living', 'ground-work/modest-living.html'], ['Village design', 'ground-work/village-design.html'], ['Materials', 'ground-work/materials.html']]}
    ]},
    {name: 'Net Work', href: 'net-work/index.html', accent: '#8193d0', groups: [
      {name: 'Community', href: 'net-work/community.html', items: [['Intentional living', 'net-work/intentional-living.html'], ['Parallel systems', 'net-work/parallel-systems.html'], ['Free Open Source Software', 'net-work/foss.html']]},
      {name: 'Technology', href: 'net-work/technology.html', items: [['Artificial intelligence', 'net-work/ai.html'], ['Blockchain', 'net-work/blockchain.html'], ['Compute', 'net-work/compute.html'], ['Privacy', 'net-work/privacy.html']]},
      {name: 'Exchange', href: 'net-work/exchange.html', items: [['Money', 'net-work/money.html'], ['Markets', 'net-work/markets.html'], ['Circular economy', 'net-work/circular-economy.html'], ['Post-money', 'net-work/post-money.html']]}
    ]}
  ];
  var EXTRA = [['Writing', 'index.html#writing'], ['Consult', 'consult.html']];

  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var here = location.pathname.replace(/\/index\.html$/, '/');
  var isHere = function (href) { var p = new URL(href, root).pathname.replace(/\/index\.html$/, '/'); return p === here; };
  var isHome = isHere('index.html');

  var css = '\
.site-nav{position:fixed;top:0;left:0;right:0;z-index:50;height:56px;display:flex;align-items:center;justify-content:space-between;\
  padding:0 clamp(16px,3vw,32px);font-family:ui-sans-serif,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#e9e3d6;\
  background:rgba(10,10,11,.86);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid rgba(242,239,233,.1);\
  transition:background .4s,border-color .4s}\
.site-nav.clear{background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;border-color:transparent}\
.site-nav a{color:inherit;text-decoration:none}\
.sn-sheet a,.sn-sheet a:hover{color:inherit;text-decoration:none !important;border:0 !important}\
.sn-sheet{color:#e9e3d6;scrollbar-color:rgba(242,239,233,.2) transparent}\
.sn-mark{display:block;align-self:stretch;margin-left:calc(-1 * clamp(16px,3vw,32px));width:min(220px,45vw);overflow:hidden}\
.sn-mark svg{display:block;width:100%;height:100%}\
.sn-ring{fill:none;stroke:#f2efe9;stroke-width:1;animation:sn-ripple 6s ease-in-out infinite}\
@keyframes sn-ripple{0%,100%{opacity:var(--o)} 18%{opacity:calc(var(--o) + .45)} 40%{opacity:var(--o)}}\
.sn-mark:hover .sn-ring{stroke:#d1a24e}\
.sn-list{list-style:none;margin:0;padding:0;display:flex;align-items:center;gap:clamp(14px,2.4vw,30px)}\
.sn-top{font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;opacity:.8;padding:20px 0;display:inline-flex;align-items:center;gap:6px;transition:opacity .2s,color .2s}\
.sn-top:hover,.sn-item:focus-within .sn-top,.sn-item.open .sn-top,.sn-top[aria-current]{opacity:1;color:var(--acc,#e9e3d6)}\
.sn-top .car{font-size:.6rem;opacity:.6;transition:transform .25s}\
.sn-item.open .car{transform:rotate(180deg)}\
.sn-item{position:relative}\
.sn-panel{position:absolute;top:100%;left:var(--px,-28px);min-width:520px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px 28px;\
  padding:24px 28px 22px;background:rgba(14,14,16,.97);border:1px solid rgba(242,239,233,.12);border-top:2px solid var(--acc);\
  box-shadow:0 18px 40px rgba(0,0,0,.55);opacity:0;visibility:hidden;transform:translateY(-6px);\
  transition:opacity .2s,transform .2s,visibility .2s}\
.sn-item.open .sn-panel{opacity:1;visibility:visible;transform:none}\
.sn-group h3{margin:0 0 8px;font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;font-weight:500}\
.sn-group h3 a{color:var(--acc)}\
.sn-panel .sn-group{display:flex;flex-direction:column;align-items:flex-start}\
.sn-panel .sn-group .sn-btn{margin-top:auto}\
.sn-panel .sn-group ul{padding-bottom:6px}\
.sn-group .sn-btn,.sn-sheet .sn-group a.sn-btn,.sn-sheet .sn-group a.sn-btn:hover{display:inline-block;margin:6px 0 0;padding:5px 10px;white-space:nowrap;\
  font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;font-size:.95rem;line-height:1.4;color:var(--acc);border:1px solid var(--acc) !important;transition:background .2s,color .2s}\
.sn-group .sn-btn:hover,.sn-group .sn-btn[aria-current],.sn-sheet .sn-group a.sn-btn:hover,.sn-sheet .sn-group a.sn-btn[aria-current]{background:var(--acc);color:#0a0a0b}\
.sn-wide{grid-column:1/-1}\
.sn-group.sn-wide .sn-btn,.sn-sheet .sn-group.sn-wide a.sn-btn,.sn-sheet .sn-group.sn-wide a.sn-btn:hover{display:block;width:100%;margin:0;padding:12px 10px;text-align:center;font-size:1.1rem}\
.sn-group ul{list-style:none;margin:0;padding:0}\
.sn-group li{margin:0 0 6px}\
.sn-group li a,.sn-all{font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;font-size:1rem;opacity:.85;transition:opacity .2s,color .2s}\
.sn-group li a:hover,.sn-group li a[aria-current]{opacity:1;color:var(--acc)}\
.sn-group li.sn-inline>ul{margin:6px 0 0 12px}\
.sn-group li.sn-fly{position:relative}\
.sn-panel li.sn-fly>a::after{content:" \\203A";opacity:.5}\
.sn-panel li.sn-fly>ul{position:absolute;left:100%;top:-10px;margin-left:12px;z-index:3;min-width:150px;padding:12px 16px 6px;\
  background:rgba(14,14,16,.98);border:1px solid rgba(242,239,233,.12);border-left:2px solid var(--acc);box-shadow:0 12px 30px rgba(0,0,0,.5);\
  opacity:0;visibility:hidden;transition:opacity .15s,visibility .15s}\
.sn-panel li.sn-fly>ul::before{content:"";position:absolute;left:-14px;top:0;bottom:0;width:14px}\
.sn-panel li.sn-fly:hover>ul,.sn-panel li.sn-fly:focus-within>ul{opacity:1;visibility:visible}\
.sn-tog{display:none}\
.sn-sheet .sn-tog{display:inline-block;margin-left:6px;padding:2px 6px;font-size:.75rem;line-height:1;color:inherit;background:none;border:0;opacity:.6;cursor:pointer;transition:transform .2s}\
.sn-sheet li.sn-fly>ul{display:none;margin:10px 0 4px 14px}\
.sn-sheet li.sn-fly.open>ul{display:block}\
.sn-sheet li.sn-fly.open>.sn-tog{transform:rotate(180deg);opacity:1}\
.sn-all{grid-column:1/-1;font-family:inherit;font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--acc);\
  border-top:1px solid rgba(242,239,233,.1);padding-top:14px}\
.sn-menu{display:none;width:40px;height:40px;padding:0;color:inherit;background:none;border:1px solid rgba(242,239,233,.35);cursor:pointer;\
  transition:border-color .2s,background .2s}\
.sn-menu:hover,.sn-menu[aria-expanded="true"]{border-color:#d1a24e;background:rgba(209,162,78,.08)}\
.sn-menu svg{display:block;width:100%;height:100%;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;fill:none}\
.sn-menu .x{display:none}\
.sn-menu[aria-expanded="true"] .grid{display:none}\
.sn-menu[aria-expanded="true"] .x{display:inline}\
.sn-sheet{position:fixed;inset:56px 0 0;z-index:49;background:#0a0a0b;overflow-y:auto;padding:28px 28px 56px;display:none}\
.sn-sheet.open{display:block}\
.sn-sheet section{border-bottom:1px solid rgba(242,239,233,.1);padding:26px 0}\
.sn-sheet .sn-sphere{font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;font-size:1.7rem;color:var(--acc);display:block;margin-bottom:10px}\
.sn-sheet .sn-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:22px 20px}\
.sn-sheet .sn-sphere{margin-bottom:16px}\
.sn-sheet .sn-group h3{margin-bottom:10px}\
.sn-sheet .sn-group li{margin:0 0 10px;line-height:1.35}\
.sn-sheet .sn-extra a{display:block;font-size:.8rem;letter-spacing:.2em;text-transform:uppercase;padding:14px 0}\
.site-nav :focus-visible,.sn-sheet :focus-visible{outline:2px solid var(--acc,#d1a24e);outline-offset:3px}\
@media (max-width:860px),(hover:none){.sn-list{display:none}.sn-menu{display:block}}\
@media (min-width:861px) and (hover:hover){.sn-sheet{display:none !important}}\
body.has-nav:not(.nav-home){padding-top:56px}\
@media (prefers-reduced-motion:reduce){.sn-panel,.site-nav,.sn-top,.car{transition:none}}';

  var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  // a list of topics; a topic with topics of its own shows them inline or as a fly-out
  function itemsHTML(items) {
    return '<ul>' + items.map(function (it) {
      var cur = isHere(it[1]) && it[1].indexOf('#') < 0 ? ' aria-current="page"' : '', kids = it[2], inline = it[3] === 'inline';
      return '<li' + (kids ? ' class="' + (inline ? 'sn-inline' : 'sn-fly') + '"' : '') + '><a href="' + url(it[1]) + '"' + cur + '>' + esc(it[0]) + '</a>' +
        (kids && !inline ? '<button class="sn-tog" type="button" aria-expanded="false" aria-label="' + esc(it[0]) + ' topics">&#9662;</button>' : '') +
        (kids ? itemsHTML(kids) : '') + '</li>';
    }).join('') + '</ul>';
  }
  function groupHTML(g, acc) {
    return '<div class="sn-group"><h3><a href="' + url(g.href) + '"' + (isHere(g.href) ? ' aria-current="page"' : '') + '>' + esc(g.name) + '</a></h3>' +
      itemsHTML(g.items) +
      (g.button ? '<a class="sn-btn" href="' + url(g.button[1]) + '"' + (isHere(g.button[1]) ? ' aria-current="page"' : '') + '>' + esc(g.button[0]) + '</a>' : '') + '</div>';
  }
  // one link as wide as the whole sphere, under its groups
  function wideHTML(s) {
    return s.wide ? '<div class="sn-group sn-wide"><a class="sn-btn" href="' + url(s.wide[1]) + '"' + (isHere(s.wide[1]) ? ' aria-current="page"' : '') + '>' + esc(s.wide[0]) + '</a></div>' : '';
  }
  var bar = document.createElement('nav');
  bar.className = 'site-nav'; bar.setAttribute('aria-label', 'Site');
  // the mark: a white dot at the left edge with seven rings rippling out from
  // it, each a little further out than the last. Only the slice of each ring
  // that falls inside the bar shows.
  var rings = '', rr = 0;
  for (var k = 1; k <= 7; k++) {
    rr += 9 + k * 4.5;                                    // gaps widen as they go out
    rings += '<circle class="sn-ring" cx="22" cy="28" r="' + rr.toFixed(1) + '" style="--o:' + (.55 - k * .06).toFixed(2) +
      ';animation-delay:' + (k * .35).toFixed(2) + 's"/>';
  }
  var mark = '<a class="sn-mark" href="' + url('index.html') + '" aria-label="Home">' +
    '<svg viewBox="0 0 220 56" preserveAspectRatio="xMinYMid slice" aria-hidden="true">' + rings +
    '<circle cx="22" cy="28" r="4.5" fill="#fff"/></svg></a>';
  var grid = '', xs = [12, 20, 28];
  xs.forEach(function (x) { xs.forEach(function (y) { grid += 'M' + (x - 2.5) + ',' + y + 'h5M' + x + ',' + (y - 2.5) + 'v5'; }); });
  var icon = '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="grid" d="' + grid + '"/><path class="x" d="M13,13 L27,27 M27,13 L13,27"/></svg>';
  bar.innerHTML = mark +
    '<ul class="sn-list">' + NAV.map(function (s, i) {
      return '<li class="sn-item" style="--acc:' + s.accent + '"><a class="sn-top" href="' + url(s.href) + '" aria-haspopup="true" aria-expanded="false" aria-controls="sn-p' + i + '"' +
        (isHere(s.href) ? ' aria-current="page"' : '') + '>' + esc(s.name) + ' <span class="car" aria-hidden="true">&#9662;</span></a>' +
        '<div class="sn-panel" id="sn-p' + i + '">' + s.groups.map(function (g) { return groupHTML(g); }).join('') + wideHTML(s) +
        '<a class="sn-all" href="' + url(s.href) + '">All of ' + esc(s.name) + ' &rarr;</a></div></li>';
    }).join('') + EXTRA.map(function (e) { return '<li><a class="sn-top" href="' + url(e[1]) + '">' + e[0] + '</a></li>'; }).join('') + '</ul>' +
    '<button class="sn-menu" type="button" aria-expanded="false" aria-controls="sn-sheet" aria-label="Menu">' + icon + '</button>';
  var sheet = document.createElement('div');
  sheet.className = 'sn-sheet'; sheet.id = 'sn-sheet';
  sheet.innerHTML = NAV.map(function (s) {
    return '<section style="--acc:' + s.accent + '"><a class="sn-sphere" href="' + url(s.href) + '">' + esc(s.name) + '</a><div class="sn-groups">' +
      s.groups.map(function (g) { return groupHTML(g); }).join('') + wideHTML(s) + '</div></section>';
  }).join('') + '<div class="sn-extra">' + EXTRA.map(function (e) { return '<a href="' + url(e[1]) + '">' + e[0] + '</a>'; }).join('') + '</div>';
  document.body.insertBefore(sheet, document.body.firstChild);
  document.body.insertBefore(bar, document.body.firstChild);
  document.body.classList.add('has-nav');
  if (isHome) document.body.classList.add('nav-home');

  // hover / focus opens a sphere's panel; a short delay stops it flickering shut on the way in
  // a panel hangs from the left of its item and runs right; if that would
  // pass the right edge of the window it shifts left just enough to fit
  function fit(item) {
    var panel = item.querySelector('.sn-panel'), ir = item.getBoundingClientRect(), pad = 12;
    var w = Math.min(panel.offsetWidth, innerWidth - 2 * pad), left = -28;
    if (ir.left + left < pad) left = pad - ir.left;
    if (ir.left + left + w > innerWidth - pad) left = innerWidth - pad - w - ir.left;
    panel.style.setProperty('--px', left + 'px');
  }
  [].forEach.call(bar.querySelectorAll('.sn-item'), function (item) {
    var t, top = item.querySelector('.sn-top');
    var open = function () { clearTimeout(t); [].forEach.call(bar.querySelectorAll('.sn-item.open'), function (o) { if (o !== item) { o.classList.remove('open'); o.querySelector('.sn-top').setAttribute('aria-expanded', 'false'); } });
      fit(item); item.classList.add('open'); top.setAttribute('aria-expanded', 'true'); };
    var close = function () { t = setTimeout(function () { item.classList.remove('open'); top.setAttribute('aria-expanded', 'false'); }, 160); };
    item.addEventListener('mouseenter', open); item.addEventListener('mouseleave', close);
    item.addEventListener('focusin', open);
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) close(); });
    item.addEventListener('keydown', function (e) { if (e.key === 'Escape') { item.classList.remove('open'); top.setAttribute('aria-expanded', 'false'); top.focus(); } });
  });

  // the Menu button (touch and narrow screens)
  var btn = bar.querySelector('.sn-menu');
  btn.addEventListener('click', function () {
    var o = !sheet.classList.contains('open');
    sheet.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? 'Close menu' : 'Menu');
    document.documentElement.style.overflow = o ? 'hidden' : '';
  });
  sheet.addEventListener('click', function (e) {
    var tog = e.target.closest('.sn-tog');
    if (tog) { var li = tog.parentNode, o = !li.classList.contains('open'); li.classList.toggle('open', o); tog.setAttribute('aria-expanded', o); }
  });
  sheet.addEventListener('click', function (e) { if (e.target.closest('a')) { sheet.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Menu'); document.documentElement.style.overflow = ''; } });

  // home: clear over the hero, solid once you've scrolled into the page
  if (isHome) {
    var hero = document.querySelector('.hero');
    var tone = function () { bar.classList.toggle('clear', scrollY < (hero ? hero.offsetHeight * .6 : 40) && !sheet.classList.contains('open')); };
    addEventListener('scroll', tone, {passive: true}); btn.addEventListener('click', tone); tone();
  }

  /* The Moon's phase now: its mark alone at the right end of the bar, and in
     every page's footer with its name and today's date in UTC.
     Low-precision Sun and Moon longitudes (the main terms of Meeus' series)
     give the elongation to within about half a degree, an hour or so of the
     Moon's motion: plenty to name the phase. It sits on the right, mirroring
     the Sun's symbol on the left: the same size and line, the words on its
     inner side. It is drawn in the phase it is in, one of eight shapes (new,
     crescent, quarter, gibbous, full, waxing and waning), as seen from the
     northern hemisphere. */
  (function moon() {
    var foot = document.querySelector('footer');
    var R = Math.PI / 180, now = new Date(), d = now / 864e5 - 10957.5;  // days since J2000.0 (2000-01-01 12:00 UTC)
    var g = (357.528 + .9856003 * d) * R;                                   // the Sun's mean anomaly
    var sun = 280.460 + .9856474 * d + 1.915 * Math.sin(g) + .020 * Math.sin(2 * g);
    var Mm = (134.963 + 13.064993 * d) * R, D = (297.850 + 12.190749 * d) * R, F = (93.272 + 13.229350 * d) * R;
    var lune = 218.316 + 13.176396 * d + 6.289 * Math.sin(Mm) + 1.274 * Math.sin(2 * D - Mm) + .658 * Math.sin(2 * D)
      + .214 * Math.sin(2 * Mm) - .186 * Math.sin(g) - .114 * Math.sin(2 * F);
    var e = ((lune - sun) % 360 + 360) % 360, lit = (1 - Math.cos(e * R)) / 2;
    // the four main phases get their name within about half a day either side; between them, the in-between names
    var near = function (a) { return Math.abs(((e - a + 540) % 360) - 180) < 6; };
    var name = near(0) ? 'New Moon' : near(90) ? 'First Quarter' : near(180) ? 'Full Moon' : near(270) ? 'Last Quarter'
      : e < 90 ? 'Waxing Crescent' : e < 180 ? 'Waxing Gibbous' : e < 270 ? 'Waning Gibbous' : 'Waning Crescent';
    // the shape: each name has one drawing, set a little away from new and full so they read apart. The lit
    // part is a half disc on the lit side, closed by the terminator (a half ellipse).
    var a = {'New Moon': 0, 'Waxing Crescent': 60, 'First Quarter': 90, 'Waxing Gibbous': 120,
      'Full Moon': 180, 'Waning Gibbous': 240, 'Last Quarter': 270, 'Waning Crescent': 300}[name];
    var rx = (8 * Math.abs(Math.cos(a * R))).toFixed(2), wax = a < 180, bulge = (a % 180) < 90 ? 0 : 1;
    var path = 'M10,2 A8,8 0 0 ' + (wax ? 1 : 0) + ' 10,18 A' + rx + ',8 0 0 ' + bulge + ' 10,2 Z';
    // the crescents take the astrological glyph's shape instead: a dark disc (r 7.6,
    // 4 to the side) bites into the Moon, leaving two pointed horns
    if (name === 'Waxing Crescent') path = 'M7.22,2.5 A8,8 0 1 1 7.22,17.5 A7.6,7.6 0 0 0 7.22,2.5 Z';
    if (name === 'Waning Crescent') path = 'M12.78,2.5 A8,8 0 1 0 12.78,17.5 A7.6,7.6 0 0 1 12.78,2.5 Z';
    var svg = function (size, line) {
      return '<svg viewBox="0 0 20 20" width="' + size + '" height="' + size + '" aria-hidden="true" style="overflow:visible">' +
        '<path d="' + path + '" fill="currentColor"/><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="' + (line || 1.6) + '"/></svg>';
    };
    var date = now.toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});
    var age = 'About ' + Math.round(e / 360 * 29.53) + ' days since the new moon';
    // the bar: the mark alone; its name is there for a hover and for screen readers
    var top = document.createElement('span');
    top.className = 'sn-moon-top'; top.setAttribute('role', 'img');
    top.setAttribute('aria-label', 'The Moon: ' + name); top.title = name + '. ' + age;
    top.innerHTML = svg('30', 1.2);                         // about the size of the bar mark's sun and first ring (27px across), with a lighter line so it doesn't read heavier
    bar.appendChild(top);
    var css = document.createElement('style');
    css.textContent = '.sn-moon{display:inline-flex;align-items:center;gap:.6em;margin:0 0 0 auto;font-size:.82rem;letter-spacing:.04em;line-height:1;text-align:right}' +
      '.sn-moon svg{flex:none}' +
      'footer.sn-has-moon{display:flex;align-items:center;flex-wrap:wrap;gap:16px}' +
      '.site-foot .sn-moon{display:flex;justify-content:flex-end;margin-top:18px;opacity:.7}' +
      // the bar: the links (or the Menu button on small screens) are pushed right, and the Moon closes the row
      '.sn-list,.sn-menu{margin-left:auto}.sn-moon-top{display:block;flex:none;margin-left:clamp(14px,2.4vw,30px);opacity:.85;line-height:0}' +
      '.sn-moon-top svg{display:block}';
    document.head.appendChild(css);
    if (!foot) return;
    var el = document.createElement('p');
    el.className = 'sn-moon'; el.title = age;
    el.innerHTML = '<span>' + name + ' &middot; ' + Math.round(lit * 100) + '% lit &middot; ' + date + ' UTC</span>' + svg('2.2em');
    if (!foot.classList.contains('site-foot')) foot.classList.add('sn-has-moon');
    (foot.querySelector('.foot-row') || foot).appendChild(el);     // the home page keeps a row for it, beside the Sun
  })();
})();
