/* Visualizing Connections: one community of nine villages, drawn in the shape
   each thinker would give it, layer by layer. Every layer (who decides, rules,
   trade, tools, knowledge, care, land) can be centralised, decentralised,
   nested or distributed. Views: the layers stacked, one layer up close (break
   parts, send news, see what still connects), and all thinkers side by side.
   Change any layer and it becomes your own design, kept in the address. */
(function () {
  'use strict';

  /* ---------- the four shapes ---------- */
  var SH = {
    c: {name: 'Centralised', short: 'One centre', col: '#d9705c',
      net: 'One data centre that all traffic passes through', soft: 'A monolith: one program does everything', hard: 'A mainframe and its terminals', place: 'A capital and its provinces'},
    d: {name: 'Decentralised', short: 'A few hubs', col: '#d1a24e',
      net: 'Internet providers and exchange points', soft: 'A few services on a few servers', hard: 'Regional data centres', place: 'Market towns and their villages'},
    n: {name: 'Nested', short: 'Circles within circles', col: '#8193d0',
      net: 'The internet itself: networks of networks, each run on its own', soft: 'Federated: email, Matrix, Mastodon', hard: 'The device, then the local server, then the cloud', place: 'Village, valley, region'},
    x: {name: 'Distributed', short: 'A mesh', col: '#8fc07a',
      net: 'A mesh: every device passes messages on', soft: 'Peer to peer: BitTorrent, git', hard: 'Every device computes and stores', place: 'Neighbour to neighbour'}
  };
  var ORDER = ['c', 'd', 'n', 'x'];

  /* ---------- the seven layers, top to bottom ---------- */
  var LAYERS = [
    {id: 'voice', name: 'Voice', q: 'Who decides', tech: 'Governance',
      t: {c: 'One centre decides for everyone, and its word goes out to every village.',
          d: 'A few towns decide for the villages around them, and deal with each other.',
          n: 'Each village decides its own affairs and sends a voice to a wider circle, which coordinates but does not command.',
          x: 'Each village decides for itself, and agrees with its neighbours when it must.'},
      tx: {c: 'A platform owner sets the terms for every user.', d: 'A few big providers set the terms for their customers.', n: 'Each server sets its own rules; the federation agrees only a few.', x: 'Each peer chooses whom it talks to.'}},
    {id: 'rules', name: 'Rules', q: 'Law, standards and disputes', tech: 'Protocols',
      t: {c: 'One law and one court for all.',
          d: 'Each region keeps its own law and its own courts.',
          n: 'Rules are made where they apply: the village for the well, the valley for the river, the widest circle for what all share.',
          x: 'Rules are agreed between neighbours, case by case.'},
      tx: {c: 'One company&rsquo;s closed format.', d: 'Rival standards, one per big vendor.', n: 'Open standards, written by the people who use them.', x: 'Two devices agree the terms as they connect.'}},
    {id: 'exchange', name: 'Exchange', q: 'Trade, money and reserves', tech: 'Routing and payment',
      t: {c: 'One market and one money, run from the centre.',
          d: 'Market towns, where the villages bring goods and settle accounts.',
          n: 'Most trade stays near home; the surplus moves out through each wider circle.',
          x: 'Goods, gifts and credit pass straight between neighbours.'},
      tx: {c: 'One payment processor for every sale.', d: 'Banks and card networks.', n: 'Local networks handing traffic up to wider ones.', x: 'Payments sent person to person.'}},
    {id: 'tools', name: 'Tools', q: 'Making things', tech: 'Hardware',
      t: {c: 'A few big factories make for everyone.',
          d: 'Workshops in the market towns, shared by the villages near them.',
          n: 'Hand tools at home, a shared workshop in the village, the big machines shared by the region.',
          x: 'Small tools in every home and workshop, made and mended locally.'},
      tx: {c: 'A mainframe and its terminals.', d: 'Regional data centres.', n: 'The device, then the local server, then the cloud.', x: 'Every device computes for itself.'}},
    {id: 'knowledge', name: 'Knowledge', q: 'Seed, skill and ideas', tech: 'Software and data',
      t: {c: 'One library, one seed bank, one school system.',
          d: 'Regional colleges and seed banks.',
          n: 'Learned at home, shared at village gatherings, pooled in a wider library.',
          x: 'Every village keeps seed and teaches its skills, so copies are everywhere.'},
      tx: {c: 'One server holds the only copy.', d: 'Mirrors in a few places.', n: 'A local cache, a regional mirror, a central archive.', x: 'Every copy is whole, as in git or BitTorrent.'}},
    {id: 'care', name: 'Care', q: 'Health and mutual aid', tech: 'Support and repair',
      t: {c: 'One hospital and one welfare office for all.',
          d: 'Clinics and offices in the towns.',
          n: 'Family first, then the village, then a regional hospital for what needs one.',
          x: 'Neighbours look after each other, and every village has its healers.'},
      tx: {c: 'One help desk.', d: 'Regional service centres.', n: 'Fix it yourself, then the local shop, then the maker.', x: 'Users fixing each other&rsquo;s machines: forums and repair caf&eacute;s.'}},
    {id: 'land', name: 'Land', q: 'Food, water and energy', tech: 'Power and physical plant',
      t: {c: 'One grid and one water system, with food brought in from far away.',
          d: 'Regional grids, reservoirs and markets.',
          n: 'Each village meets its own needs first; the valley shares the river; the region holds the forest.',
          x: 'Each place grows its food, catches its water and makes its power, and shares with its neighbours.'},
      tx: {c: 'One power plant, one grid.', d: 'Regional grids.', n: 'A home battery, a village microgrid, a regional grid.', x: 'Solar on every roof, joined in a microgrid.'}}
  ];
  var LN = LAYERS.length;

  /* ---------- the thinkers: one shape per layer, in the order above ---------- */
  var T = [
    {id: 'today', name: 'Today', when: 'The usual shape now', p: 'ccccddc', ov: null,
      sum: 'Most of the world now runs from capitals, head offices and a few platforms. Here for comparison.',
      notes: {knowledge: 'Universities and a few platforms hold most of it.', land: 'National grids and supply chains, food from far away.'}},
    {id: 'kropotkin', name: 'Peter Kropotkin', when: '<i>Fields, Factories and Workshops</i>, 1899; <i>Mutual Aid</i>, 1902', p: 'nxxdxxx', ov: 'shops', mini: 'Peter Kropotkin',
      sum: 'Cooperation, not only competition, carries life forward. He pictured free communes joined in federations, small workshops beside the farms, and people who work with both hand and head.',
      notes: {exchange: 'Mutual aid: help given and returned, with no market in the middle.', tools: 'Industry spread across the country in small works, with a few larger ones shared.'}},
    {id: 'gandhi', name: 'Gandhi and Kumarappa', when: 'India, 1930s&ndash;50s', p: 'nnxxxxx', ov: 'rings', mini: 'Gandhi and J. C. Kumarappa',
      sum: 'Self-governing villages, each able to meet its own needs, joined in widening circles that support rather than command. Local making first (<i>swadeshi</i>), and Kumarappa&rsquo;s &ldquo;economy of permanence&rdquo;.',
      quote: ['Life will not be a pyramid with the apex sustained by the bottom. But it will be an oceanic circle whose centre will be the individual.', 'Gandhi, 1946'],
      notes: {voice: 'Village republics, each wider circle serving the one inside.', tools: 'The spinning wheel in every home: production by the masses, not mass production.'}},
    {id: 'kohr', name: 'Leopold Kohr', when: '<i>The Breakdown of Nations</i>, 1957', p: 'ddddxdd', ov: 'bounds', mini: 'Leopold Kohr',
      sum: 'Most troubles come from size. Break big states into many small ones, each small enough for its people to see and steer, and the troubles shrink with them.',
      quote: ['Whenever something is wrong, something is too big.', 'Leopold Kohr'],
      notes: {voice: 'Not no centre but many small ones: each small state runs itself.', knowledge: 'Ideas move freely between the small states.'}},
    {id: 'mumford', name: 'Lewis Mumford', when: '&ldquo;Authoritarian and Democratic Technics&rdquo;, 1964', p: 'dddxxdd', ov: 'shops', mini: 'Lewis Mumford',
      sum: 'Two lines of technology run through history: small, person-centred tools, and vast systems that people end up serving. He argued for regions planned whole, each city in balance with its own countryside.',
      notes: {tools: 'Democratic technics: tools a person or a small group can own and direct.', land: 'Regional planning: a city and its countryside as one.'}},
    {id: 'schumacher', name: 'E. F. Schumacher', when: '<i>Small Is Beautiful</i>, 1973', p: 'ncdxxdx', ov: 'rings',
      sum: 'The right size for each task. Intermediate technology, cheap and small enough for everyone, and big organisations broken into small, semi-independent units: smallness within bigness.',
      quote: ['Today, we suffer from an almost universal idolatry of gigantism. It is therefore necessary to insist on the virtues of smallness &ndash; where this applies.', 'E. F. Schumacher, <i>Small Is Beautiful</i>'],
      notes: {rules: 'Some things need one standard for all; he never asked for small everything.', tools: 'Intermediate technology: better than the hoe, far cheaper than the factory.'}},
    {id: 'illich', name: 'Ivan Illich', when: '<i>Tools for Conviviality</i>, 1973', p: 'ddxxxxx', ov: 'shops', mini: 'Ivan Illich',
      sum: 'Tools people can use on their own terms, against tools grown so large that they use people. He wanted learning webs instead of schools, and care that does not leave people dependent on professionals.',
      notes: {knowledge: 'Learning webs: people who want to learn, matched with people who can teach.', care: 'Against the monopoly of professionals on health and help.'}},
    {id: 'berry', name: 'Wendell Berry', when: 'Farmer and writer, Kentucky', p: 'dddxxxx', ov: 'fields', mini: 'Wendell Berry',
      sum: 'Local economies kept at the scale of care, where people know the land and each other, and a town and its farms live off and look after each other.',
      notes: {land: 'Small farms, many hands on the land.', exchange: 'The town market and the farms around it.'}},
    {id: 'daly', name: 'Herman Daly', when: 'Steady-state economics, 1977', p: 'dcddxdc', ov: 'earth', mini: 'Herman Daly',
      sum: 'The economy lives inside the earth and cannot outgrow it. Set limits for the whole on what is taken out and put back, and let people work freely inside them.',
      notes: {rules: 'One cap for the whole: limits on depletion and pollution, agreed together.', land: 'Quotas for what is taken from the earth, so the total stays within what it can give.'}},
    {id: 'sale', name: 'Kirkpatrick Sale', when: '<i>Human Scale</i>, 1980', p: 'dddxxxd', ov: 'bounds', mini: 'Kirkpatrick Sale',
      sum: 'Communities and economies small enough for people to know and shape, organised by bioregion: the watershed and landscape people actually live in.',
      notes: {land: 'Bioregions: borders drawn by rivers and ridges, not by surveyors.'}},
    {id: 'bookchin', name: 'Murray Bookchin', when: 'Libertarian municipalism', p: 'nnddxdd', ov: 'bounds', mini: 'Murray Bookchin',
      sum: 'Towns run by open assemblies, joined in confederations whose councils hold delegates who can be recalled, and who coordinate rather than command. His ideas shaped democratic confederalism in North and East Syria.',
      notes: {voice: 'Assemblies decide; delegates carry the decision up and can be called back.', exchange: 'A municipal economy, owned and run by the town.'}},
    {id: 'ostrom', name: 'Elinor Ostrom', when: '<i>Governing the Commons</i>, 1990', p: 'nnddxxn', ov: 'commons', mini: 'Elinor Ostrom',
      sum: 'Local people have managed shared land, water and forests well for centuries, when they make their own rules, watch over each other and settle disputes close to home. Many centres of decision, nested within each other.',
      notes: {land: 'Common pool resources in nested layers: the village pasture within the valley within the region.', rules: 'Rules fit the place, and are made by those they affect.'}}
  ];
  var OVNAME = {shops: 'workshops beside every village', rings: 'the widening circles', bounds: 'the bounds of each small whole', fields: 'farms around each town', earth: 'the limits of the earth', commons: 'a shared commons at the heart of each valley'};
  var byId = {}; T.forEach(function (t) { byId[t.id] = t; });

  /* ---------- the community: a centre, three hubs, nine villages ---------- */
  var CX = 320, CY = 230, RV = 178, RR = 98;
  var P = {O: [CX, CY]};
  var rad = function (a) { return a * Math.PI / 180; };
  [-90, 30, 150].forEach(function (a, k) {
    P['R' + k] = [CX + RR * Math.cos(rad(a)), CY + RR * Math.sin(rad(a))];
    [-36, 0, 36].forEach(function (o, j) { P['V' + (3 * k + j)] = [CX + RV * Math.cos(rad(a + o)), CY + RV * Math.sin(rad(a + o))]; });
  });
  var VIL = []; for (var i = 0; i < 9; i++) VIL.push('V' + i);
  var reg = function (v) { return 'R' + Math.floor(+v.slice(1) / 3); };

  // edges per shape, drawn from the first end to the second (the way things flow)
  var E = {c: [], d: [], n: [], x: []};
  VIL.forEach(function (v, i) {
    E.c.push(['O', v]);
    E.d.push([reg(v), v]);
    E.n.push([v, reg(v)]);
    E.n.push([v, VIL[(i + 1) % 9]]);
    E.x.push([v, VIL[(i + 1) % 9]]); E.x.push([v, VIL[(i + 2) % 9]]);
  });
  E.d.push(['R0', 'R1'], ['R1', 'R2'], ['R2', 'R0']);
  E.n.push(['R0', 'O'], ['R1', 'O'], ['R2', 'O']);
  var ACTIVE = {c: ['O'], d: ['R0', 'R1', 'R2'], n: ['O', 'R0', 'R1', 'R2'], x: []};
  var key = function (a, b) { return a < b ? a + '-' + b : b + '-' + a; };
  var UNION = {};
  ORDER.forEach(function (s) { E[s].forEach(function (e) { var k = key(e[0], e[1]); (UNION[k] = UNION[k] || {a: e[0], b: e[1], s: []}).s.push(s); }); });

  /* ---------- the maths: what holds when parts fail ---------- */
  function graph(s, down) {
    var nodes = VIL.concat(ACTIVE[s]).filter(function (n) { return !down[n]; });
    var adj = {}; nodes.forEach(function (n) { adj[n] = []; });
    E[s].forEach(function (e) { if (adj[e[0]] && adj[e[1]]) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); } });
    return adj;
  }
  function bfs(adj, from) {
    var d = {}; d[from] = 0; var q = [from];
    while (q.length) { var n = q.shift(); adj[n].forEach(function (m) { if (!(m in d)) { d[m] = d[n] + 1; q.push(m); } }); }
    return d;
  }
  function groups(adj) {              // groups of villages that can still reach each other
    var seen = {}, out = [];
    VIL.forEach(function (v) {
      if (!adj[v] || seen[v]) return;
      var d = bfs(adj, v), g = [];
      Object.keys(d).forEach(function (n) { seen[n] = 1; if (n[0] === 'V') g.push(n); });
      out.push(g);
    });
    return out.sort(function (a, b) { return b.length - a.length; });
  }
  function stats(s, down) {
    down = down || {};
    var adj = graph(s, down), gs = groups(adj), steps = 0;
    VIL.forEach(function (v) { if (!adj[v]) return; var d = bfs(adj, v); VIL.forEach(function (w) { if (d[w] > steps) steps = d[w]; }); });
    var spof = 0, whole = graph(s, {});
    Object.keys(whole).forEach(function (n) { var o = {}; o[n] = 1; var g = groups(graph(s, o)); if (g.length > 1) spof++; });
    var links = 0; E[s].forEach(function (e) { if (adj[e[0]] && adj[e[1]]) links++; });
    return {groups: gs, biggest: gs.length ? gs[0].length : 0, steps: steps, spof: spof, links: links, adj: adj};
  }
  var BASE = {}; ORDER.forEach(function (s) { BASE[s] = stats(s); });

  /* ---------- drawing ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }
  var f1 = function (n) { return Math.round(n * 10) / 10; };

  function overlay(g, kind) {
    while (g.firstChild) g.removeChild(g.firstChild);
    if (!kind) return;
    if (kind === 'rings') [70, 130, 210].forEach(function (r) { el('circle', {cx: CX, cy: CY, r: r, 'class': 'ov-ring'}, g); });
    if (kind === 'earth') { el('circle', {cx: CX, cy: CY, r: 214, 'class': 'ov-earth'}, g); el('text', {x: CX, y: 12, 'class': 'ov-lb', 'text-anchor': 'middle'}, g).textContent = 'the earth: what it can give and take back'; }
    [0, 1, 2].forEach(function (k) {
      var a = [-90, 30, 150][k], c = [CX + 148 * Math.cos(rad(a)), CY + 148 * Math.sin(rad(a))];
      if (kind === 'bounds') el('circle', {cx: f1(c[0]), cy: f1(c[1]), r: 116, 'class': 'ov-bound'}, g);
      if (kind === 'commons') { el('circle', {cx: f1(c[0]), cy: f1(c[1]), r: 112, 'class': 'ov-bound'}, g); el('circle', {cx: f1(c[0]), cy: f1(c[1]), r: 20, 'class': 'ov-common'}, g); }
    });
    if (kind === 'shops' || kind === 'fields') VIL.forEach(function (v) {
      var p = P[v], dx = p[0] - CX, dy = p[1] - CY, L = Math.sqrt(dx * dx + dy * dy), x = p[0] + dx / L * 32, y = p[1] + dy / L * 32;
      if (kind === 'shops') { el('rect', {x: f1(x - 6), y: f1(y - 3), width: 12, height: 10, 'class': 'ov-shop'}, g); el('polygon', {points: f1(x - 8) + ',' + f1(y - 3) + ' ' + f1(x) + ',' + f1(y - 10) + ' ' + f1(x + 8) + ',' + f1(y - 3), 'class': 'ov-shop'}, g); }
      else { el('rect', {x: f1(x - 10), y: f1(y - 7), width: 20, height: 14, 'class': 'ov-shop'}, g); [-3, 1, 5].forEach(function (o) { el('line', {x1: f1(x - 8), y1: f1(y + o - 1), x2: f1(x + 8), y2: f1(y + o - 1), 'class': 'ov-row'}, g); }); }
    });
  }

  // one network: returns a handle that can be set to any shape
  function network(parent, opt) {
    opt = opt || {};
    var root = el('g', {'class': 'net' + (opt.small ? ' small' : '')}, parent);
    var ov = el('g', {'class': 'ov'}, root);
    var eg = el('g', {}, root), fg = el('g', {'class': 'flows'}, root), ng = el('g', {}, root);
    var edges = {};
    Object.keys(UNION).forEach(function (k) {
      var u = UNION[k], a = P[u.a], b = P[u.b];
      edges[k] = el('line', {x1: f1(a[0]), y1: f1(a[1]), x2: f1(b[0]), y2: f1(b[1]), 'class': 'ed', 'vector-effect': 'non-scaling-stroke'}, eg);
    });
    var nodes = {};
    ['O', 'R0', 'R1', 'R2'].forEach(function (h) {
      var g = el('g', {'class': 'hub', 'data-n': h}, ng), p = P[h], big = h === 'O';
      el('circle', {cx: f1(p[0]), cy: f1(p[1]), r: big ? 30 : 19, 'class': 'hollow', 'vector-effect': 'non-scaling-stroke'}, g);
      el('circle', {cx: f1(p[0]), cy: f1(p[1]), r: big ? 13 : 9, 'class': 'solid'}, g);
      el('circle', {cx: f1(p[0]), cy: f1(p[1]), r: big ? 34 : 24, 'class': 'hit'}, g);
      nodes[h] = g;
    });
    VIL.forEach(function (v) {
      var g = el('g', {'class': 'vil', 'data-n': v}, ng), p = P[v];
      el('circle', {cx: f1(p[0]), cy: f1(p[1]), r: 17, 'class': 'vr', 'vector-effect': 'non-scaling-stroke'}, g);
      if (opt.small) el('circle', {cx: f1(p[0]), cy: f1(p[1]), r: 6, 'class': 'pp'}, g);
      else [0, 1, 2, 3].forEach(function (j) { var a = rad(45 + 90 * j); el('circle', {cx: f1(p[0] + 7.5 * Math.cos(a)), cy: f1(p[1] + 7.5 * Math.sin(a)), r: 3, 'class': 'pp'}, g); });
      el('circle', {cx: f1(p[0]), cy: f1(p[1]), r: 24, 'class': 'hit'}, g);
      nodes[v] = g;
    });
    var cur = null;
    return {
      root: root, nodes: nodes, edges: edges,
      set: function (s, ovk) {
        cur = s;
        Object.keys(UNION).forEach(function (k) {
          var on = UNION[k].s.indexOf(s) >= 0, hubLink = /[OR]/.test(k);
          edges[k].setAttribute('class', 'ed' + (on ? ' on' : '') + (on && s === 'n' && hubLink ? ' dash' : ''));
        });
        ['O', 'R0', 'R1', 'R2'].forEach(function (h) {
          var on = ACTIVE[s].indexOf(h) >= 0;
          nodes[h].setAttribute('class', 'hub' + (on ? (s === 'n' ? ' ring' : ' dot') : ' off'));
        });
        if (!opt.small) {
          while (fg.firstChild) fg.removeChild(fg.firstChild);
          E[s].forEach(function (e, i) {
            var a = P[e[0]], b = P[e[1]];
            el('line', {x1: f1(a[0]), y1: f1(a[1]), x2: f1(b[0]), y2: f1(b[1]), 'class': 'fl', style: 'animation-delay:-' + (i % 5) * .3 + 's'}, fg);
          });
        }
        overlay(ov, ovk);
      },
      shape: function () { return cur; }
    };
  }

  // a tiny glyph of a shape, for buttons and the comparison grid
  function glyph(s, size) {
    var svg = el('svg', {viewBox: '0 0 40 40', width: size || 26, height: size || 26, 'class': 'glyph', 'aria-hidden': 'true'});
    var col = SH[s].col, pts = [];
    for (var i = 0; i < 6; i++) pts.push([20 + 15 * Math.cos(rad(-90 + 60 * i)), 20 + 15 * Math.sin(rad(-90 + 60 * i))]);
    var ln = function (a, b, dash) { el('line', {x1: f1(a[0]), y1: f1(a[1]), x2: f1(b[0]), y2: f1(b[1]), stroke: col, 'stroke-width': 1.4, 'stroke-dasharray': dash ? '2 2' : 'none', opacity: .8}, svg); };
    if (s === 'c') pts.forEach(function (p) { ln([20, 20], p); });
    if (s === 'd') { var h = [[13, 15], [27, 15], [20, 28]]; ln(h[0], h[1]); ln(h[1], h[2]); ln(h[2], h[0]); ln(h[0], pts[5]); ln(h[0], pts[0]); ln(h[1], pts[1]); ln(h[1], pts[2]); ln(h[2], pts[3]); ln(h[2], pts[4]); }
    if (s === 'n') { pts.forEach(function (p, i) { ln(p, pts[(i + 1) % 6]); }); el('circle', {cx: 20, cy: 20, r: 7, fill: 'none', stroke: col, 'stroke-width': 1.4, 'stroke-dasharray': '2 2'}, svg); }
    if (s === 'x') pts.forEach(function (p, i) { ln(p, pts[(i + 1) % 6]); ln(p, pts[(i + 2) % 6]); });
    pts.forEach(function (p) { el('circle', {cx: f1(p[0]), cy: f1(p[1]), r: 3, fill: col}, svg); });
    if (s === 'c') el('circle', {cx: 20, cy: 20, r: 4.5, fill: '#e9e3d6'}, svg);
    if (s === 'd') [[13, 15], [27, 15], [20, 28]].forEach(function (h) { el('circle', {cx: h[0], cy: h[1], r: 3.4, fill: '#e9e3d6'}, svg); });
    return svg;
  }
  // a thinker's fingerprint: one bar per layer, coloured by its shape
  function print(p) {
    var svg = el('svg', {viewBox: '0 0 14 ' + (LN * 5 - 1), width: 14, height: LN * 5 - 1, 'class': 'print', 'aria-hidden': 'true'});
    for (var i = 0; i < LN; i++) el('rect', {x: 0, y: i * 5, width: 14, height: 4, fill: SH[p[i]].col}, svg);
    return svg;
  }

  /* ---------- state ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var state = {t: 'gandhi', p: byId.gandhi.p, view: 'stack', layer: 0, down: {}, mode: 'break', from: null};
  var custom = (function () { try { return localStorage.getItem('vc-design'); } catch (e) { return null; } })();
  if (!/^[cdnx]{7}$/.test(custom || '')) custom = null;
  var minis = {};
  Array.prototype.forEach.call(document.querySelectorAll('#vc-minis svg'), function (s) { minis[s.getAttribute('data-who')] = s; });

  function closest(p) {
    var best = null;
    T.forEach(function (t) { var m = 0; for (var i = 0; i < LN; i++) if (t.p[i] === p[i]) m++; if (!best || m > best.m) best = {t: t, m: m}; });
    return best;
  }
  function writeHash() {
    var h = state.t === 'you' ? 'd=' + state.p : 't=' + state.t;
    h += '&v=' + state.view; if (state.view === 'layer') h += '&l=' + LAYERS[state.layer].id;
    history.replaceState(null, '', '#' + h);
  }
  function readHash() {
    var h = {}; location.hash.slice(1).split('&').forEach(function (kv) { var a = kv.split('='); if (a[1]) h[a[0]] = decodeURIComponent(a[1]); });
    if (h.d && /^[cdnx]{7}$/.test(h.d)) { state.t = 'you'; state.p = custom = h.d; }
    else if (h.t && (byId[h.t] || (h.t === 'you' && custom))) { state.t = h.t; state.p = h.t === 'you' ? custom : byId[h.t].p; }
    if (h.v && /^(stack|layer|grid)$/.test(h.v)) state.view = h.v;
    LAYERS.forEach(function (l, i) { if (l.id === h.l) state.layer = i; });
  }

  /* ---------- the thinker strip ---------- */
  var strip = $('vc-strip');
  function buildStrip() {
    strip.innerHTML = '';
    T.concat([{id: 'you', name: 'Your design', when: custom ? 'Kept on this device' : 'Start from anyone', p: custom || state.p}]).forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button'; b.dataset.t = t.id; b.setAttribute('aria-pressed', state.t === t.id);
      if (t.id === 'you') b.className = 'you';
      b.appendChild(print(t.p));
      var s = document.createElement('span'); s.innerHTML = '<b>' + t.name + '</b><small>' + t.when.replace(/<[^>]+>/g, '') + '</small>';
      b.appendChild(s);
      b.addEventListener('click', function () { pick(t.id); });
      strip.appendChild(b);
    });
  }
  function pick(id) {
    state.t = id;
    state.p = id === 'you' ? (custom || state.p) : byId[id].p;
    if (id === 'you') { custom = state.p; save(); }
    state.down = {}; state.from = null;
    render();
  }
  function save() { try { localStorage.setItem('vc-design', custom); } catch (e) {} }
  // changing any layer makes it your design, starting from whoever was showing
  function setShape(i, s) {
    if (state.p[i] === s) return;
    var from = state.t === 'you' ? (state.base || null) : state.t;
    state.base = from;
    state.p = state.p.slice(0, i) + s + state.p.slice(i + 1);
    state.t = 'you'; custom = state.p; save();
    state.down = {};
    render();
  }

  /* ---------- the thinker card ---------- */
  function renderCard() {
    var c = $('vc-card'), t = state.t === 'you' ? null : byId[state.t], h = '';
    if (t) {
      h += '<div class="vc-who"><h2>' + t.name + '</h2><span>' + t.when + '</span></div><p>' + t.sum + '</p>';
      if (t.quote) h += '<blockquote class="quote">&ldquo;' + t.quote[0] + '&rdquo;<cite>' + t.quote[1] + '</cite></blockquote>';
    } else {
      var cl = closest(state.p);
      h += '<div class="vc-who"><h2>Your design</h2><span>' + (state.base && byId[state.base] ? 'Started from ' + byId[state.base].name : 'Your own') + '</span></div>';
      h += '<p>Choose a shape for each layer below. Closest to <b>' + cl.t.name + '</b>, alike on ' + cl.m + ' of ' + LN + ' layers.</p>';
    }
    c.innerHTML = h;
    var m = t && t.mini && minis[t.mini];
    if (m) { var f = document.createElement('figure'); f.className = 'vc-mini'; f.appendChild(m.cloneNode(true)); var fc = document.createElement('figcaption'); fc.innerHTML = 'As drawn in <a href="network-design.html#basics-small">Network Design</a>'; f.appendChild(fc); c.appendChild(f); }
    // the mix of shapes, as one bar
    var n = {c: 0, d: 0, n: 0, x: 0}; for (var i = 0; i < LN; i++) n[state.p[i]]++;
    var bar = '<div class="vc-mix" aria-label="Shapes across the seven layers">';
    ORDER.forEach(function (s) { if (n[s]) bar += '<i style="flex:' + n[s] + ';background:' + SH[s].col + '" title="' + n[s] + ' ' + SH[s].name.toLowerCase() + '"><span>' + n[s] + '</span><span class="w">&nbsp;' + SH[s].name.toLowerCase() + '</span></i>'; });
    c.insertAdjacentHTML('beforeend', bar + '</div>');
    // how it holds up, summed over the layers
    var sp = 0, st = 0, lk = 0; for (i = 0; i < LN; i++) { var b = BASE[state.p[i]]; sp += b.spof; st += b.steps; lk += b.links; }
    c.insertAdjacentHTML('beforeend', '<div class="vc-score">' +
      '<div><b>' + sp + '</b>single points of failure, across all layers</div>' +
      '<div><b>' + (st / LN).toFixed(1) + '</b>steps, on average, for news to reach every village</div>' +
      '<div><b>' + lk + '</b>links to keep up</div></div>');
  }

  /* ---------- view 1: the stack ---------- */
  var stackSvg = $('vc-stack'), planes = [];
  var SC = .32, GAP = 88, TX = 200, TY = 14;
  function buildStack() {
    for (var i = LN - 1; i >= 0; i--) {
      var ty = TY + i * GAP;
      var g = el('g', {'class': 'plane', tabindex: 0, role: 'button', 'data-i': i}, stackSvg);
      var iso = el('g', {transform: 'translate(' + TX + ',' + ty + ') matrix(' + SC + ',' + SC / 2 + ',' + (-SC) + ',' + SC / 2 + ',0,0)'}, g);
      el('polygon', {points: '0,0 460,0 460,460 0,460', 'class': 'pl', 'vector-effect': 'non-scaling-stroke'}, iso);
      var inner = el('g', {transform: 'translate(-90,0)'}, iso);
      var net = network(inner, {small: true});
      var lx = TX + 460 * SC + 22, ly = ty + 460 * SC / 2;
      el('line', {x1: TX + 460 * SC + 4, y1: ly, x2: lx - 6, y2: ly, 'class': 'tick'}, g);
      var t1 = el('text', {x: lx, y: ly - 6, 'class': 'pname'}, g); t1.textContent = LAYERS[i].name;
      var t2 = el('text', {x: lx, y: ly + 12, 'class': 'pshape'}, g);
      var t3 = el('text', {x: lx, y: ly + 28, 'class': 'pq'}, g); t3.textContent = LAYERS[i].q + ' · ' + LAYERS[i].tech;
      (function (i) {
        var open = function () { state.layer = i; state.view = 'layer'; state.down = {}; state.from = null; render(); $('vc-stage').scrollIntoView({block: 'nearest', behavior: 'smooth'}); };
        g.addEventListener('click', open);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      })(i);
      planes[i] = {g: g, net: net, shape: t2};
    }
  }
  function renderStack() {
    for (var i = 0; i < LN; i++) {
      var s = state.p[i], pl = planes[i];
      pl.net.set(s, null);
      pl.shape.textContent = SH[s].name;
      pl.shape.setAttribute('fill', SH[s].col);
      pl.g.setAttribute('aria-label', LAYERS[i].name + ': ' + SH[s].name + '. Open this layer');
    }
  }

  /* ---------- the layer rows under the stack ---------- */
  function renderRows() {
    var box = $('vc-rows'); box.innerHTML = '';
    var t = state.t === 'you' ? null : byId[state.t];
    LAYERS.forEach(function (l, i) {
      var s = state.p[i], row = document.createElement('div');
      row.className = 'vc-row';
      row.style.setProperty('--sc', SH[s].col);
      var h = '<div class="vc-rname"><b>' + l.name + '</b><span>' + l.q + '</span></div><div class="vc-seg" role="radiogroup" aria-label="' + l.name + ': shape"></div>' +
        '<p class="vc-rtext">' + l.t[s] + (t && t.notes && t.notes[l.id] ? ' <em>' + t.notes[l.id] + '</em>' : '') + '<span class="vc-tech">In technology: ' + l.tx[s] + '</span></p>';
      row.innerHTML = h;
      var seg = row.querySelector('.vc-seg');
      ORDER.forEach(function (k) {
        var b = document.createElement('button');
        b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', s === k); b.title = SH[k].name;
        b.style.setProperty('--c', SH[k].col);
        b.appendChild(glyph(k, 22));
        b.insertAdjacentHTML('beforeend', '<span>' + SH[k].name + '</span>');
        b.addEventListener('click', function () { setShape(i, k); });
        seg.appendChild(b);
      });
      var open = document.createElement('button');
      open.type = 'button'; open.className = 'vc-open'; open.textContent = 'Up close';
      open.addEventListener('click', function () { state.layer = i; state.view = 'layer'; state.down = {}; render(); $('vc-stage').scrollIntoView({block: 'start', behavior: 'smooth'}); });
      row.querySelector('.vc-rname').appendChild(open);
      box.appendChild(row);
    });
  }

  /* ---------- view 2: one layer up close ---------- */
  var big = network($('vc-big'));
  var waveTimer = null;
  function stopWave() { if (waveTimer) { clearInterval(waveTimer); waveTimer = null; } }
  function buildLayer() {
    var tabs = $('vc-ltabs');
    LAYERS.forEach(function (l, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = l.name;
      b.addEventListener('click', function () { state.layer = i; state.down = {}; state.from = null; stopWave(); render(); });
      tabs.appendChild(b);
    });
    var seg = $('vc-lseg');
    ORDER.forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button'; b.dataset.s = k; b.style.setProperty('--c', SH[k].col);
      b.appendChild(glyph(k, 26)); b.insertAdjacentHTML('beforeend', '<span>' + SH[k].name + '<small>' + SH[k].short + '</small></span>');
      b.addEventListener('click', function () { stopWave(); setShape(state.layer, k); });
      seg.appendChild(b);
    });
    Object.keys(big.nodes).forEach(function (n) {
      var g = big.nodes[n];
      g.setAttribute('tabindex', 0); g.setAttribute('role', 'button');
      var act = function () {
        var s = state.p[state.layer];
        if (n[0] !== 'V' && ACTIVE[s].indexOf(n) < 0) return;
        stopWave();
        if (state.mode === 'send') { if (!state.down[n]) send(n); return; }
        if (state.down[n]) delete state.down[n]; else state.down[n] = 1;
        renderLayer();
      };
      g.addEventListener('click', act);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-mode]'), function (b) {
      b.addEventListener('click', function () { state.mode = b.dataset.mode; stopWave(); renderLayer(); });
    });
    $('vc-lose-centre').addEventListener('click', function () {
      var s = state.p[state.layer]; stopWave();
      state.down = {};
      if (ACTIVE[s].indexOf('O') >= 0) state.down.O = 1;
      else if (ACTIVE[s].length) state.down.R0 = 1;
      else state.down.V1 = 1;
      state.mode = 'break'; renderLayer();
    });
    $('vc-lose-three').addEventListener('click', function () {
      var s = state.p[state.layer]; stopWave();
      state.down = {};
      if (ACTIVE[s].length) ACTIVE[s].forEach(function (h) { state.down[h] = 1; });
      else state.down = {V0: 1, V3: 1, V6: 1};
      state.mode = 'break'; renderLayer();
    });
    $('vc-reset').addEventListener('click', function () { stopWave(); state.down = {}; state.from = null; renderLayer(); });
    $('vc-send').addEventListener('click', function () { stopWave(); state.mode = 'send'; var v = VIL.filter(function (v) { return !state.down[v]; })[0]; if (v) send(v); });
  }
  function send(from) {
    var s = state.p[state.layer], adj = graph(s, state.down), d = bfs(adj, from), max = 0;
    Object.keys(d).forEach(function (n) { if (d[n] > max) max = d[n]; });
    state.from = from;
    var step = 0, read = $('vc-wave');
    var lightUp = function () {
      Object.keys(big.nodes).forEach(function (n) { big.nodes[n].classList.toggle('lit', n in d && d[n] <= step); });
      Object.keys(big.edges).forEach(function (k) {
        var u = UNION[k], on = u.s.indexOf(s) >= 0 && (u.a in d) && (u.b in d) && Math.max(d[u.a], d[u.b]) <= step && Math.abs(d[u.a] - d[u.b]) === 1;
        big.edges[k].classList.toggle('lit', on);
      });
      var got = VIL.filter(function (v) { return v in d && d[v] <= step; }).length, alive = VIL.filter(function (v) { return !state.down[v]; }).length;
      read.innerHTML = 'Step <b>' + step + '</b>: news has reached <b>' + got + '</b> of ' + alive + ' villages' + (step >= max ? (got < alive ? ', and can go no further.' : ', all of them.') : '&hellip;');
      if (step >= max) stopWave(); step++;
    };
    lightUp(); waveTimer = setInterval(lightUp, 650);
  }
  function renderLayer() {
    var l = LAYERS[state.layer], s = state.p[state.layer], t = state.t === 'you' ? null : byId[state.t];
    Array.prototype.forEach.call($('vc-ltabs').children, function (b, i) { b.setAttribute('aria-selected', i === state.layer); b.style.setProperty('--c', SH[state.p[i]].col); });
    Array.prototype.forEach.call($('vc-lseg').children, function (b) { b.setAttribute('aria-pressed', b.dataset.s === s); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-mode]'), function (b) { b.setAttribute('aria-pressed', b.dataset.mode === state.mode); });
    $('vc-big').classList.toggle('sending', state.mode === 'send');
    // drop knocked-out hubs that this shape does not have
    Object.keys(state.down).forEach(function (n) { if (n[0] !== 'V' && ACTIVE[s].indexOf(n) < 0) delete state.down[n]; });
    big.set(s, t ? t.ov : null);
    var st = stats(s, state.down), main = st.groups[0] || [], inMain = {};
    main.forEach(function (v) { inMain[v] = 1; });
    var anyDown = Object.keys(state.down).length > 0;
    Object.keys(big.nodes).forEach(function (n) {
      var g = big.nodes[n]; g.classList.remove('lit');
      g.classList.toggle('down', !!state.down[n]);
      g.classList.toggle('alone', n[0] === 'V' && !state.down[n] && anyDown && !inMain[n]);
    });
    Object.keys(big.edges).forEach(function (k) {
      var u = UNION[k]; big.edges[k].classList.remove('lit');
      if (u.s.indexOf(s) >= 0 && (state.down[u.a] || state.down[u.b])) big.edges[k].classList.add('cut');
    });
    $('vc-big').classList.toggle('hurt', anyDown);
    $('vc-lhead').innerHTML = '<b>' + l.name + '</b> &middot; ' + l.q + ' &middot; <span style="color:' + SH[s].col + '">' + SH[s].name + '</span>';
    $('vc-ltext').innerHTML = l.t[s] + (t && t.notes && t.notes[l.id] ? ' <em>' + t.name + ': ' + t.notes[l.id] + '</em>' : '');
    $('vc-ltech').innerHTML = '<b>' + l.tech + '</b>, the same layer in technology: ' + l.tx[s];
    $('vc-ov').textContent = t && t.ov ? 'Drawn faintly beneath: ' + OVNAME[t.ov] + ', from ' + t.name + '.' : '';
    var alive = VIL.filter(function (v) { return !state.down[v]; }).length;
    $('vc-read').innerHTML =
      '<div><b>' + st.links + '</b>links</div>' +
      '<div><b>' + (st.groups.length === 1 ? st.steps : '&ndash;') + '</b>steps to reach every village</div>' +
      '<div><b>' + BASE[s].spof + '</b>single points of failure</div>' +
      '<div class="' + (anyDown && main.length < alive ? 'warn' : '') + '"><b>' + main.length + '<small>/' + alive + '</small></b>' + (st.groups.length > 1 ? 'villages in the largest of ' + st.groups.length + ' pieces' : 'villages all joined') + '</div>';
    $('vc-wave').innerHTML = state.mode === 'send' ? 'Click a village to send news from it, and watch it spread.' : (anyDown ? whatHappened(s, st, alive) : 'Click any village or hub to break it, and see what still holds.');
  }
  function whatHappened(s, st, alive) {
    if (st.groups.length <= 1) return 'Everyone left can still reach everyone else.';
    if (s === 'c') return 'With the centre gone, no village can reach another: every link ran through it.';
    return 'The network has split in ' + st.groups.length + ' pieces; the largest holds ' + st.groups[0].length + ' of ' + alive + ' villages.';
  }

  /* ---------- view 3: everyone side by side ---------- */
  function renderGrid() {
    var tb = $('vc-grid'), h = '<thead><tr><th></th>';
    LAYERS.forEach(function (l) { h += '<th scope="col">' + l.name + '</th>'; });
    h += '</tr></thead><tbody>';
    var rows = T.slice(); if (custom) rows.push({id: 'you', name: 'Your design', p: custom});
    rows.forEach(function (t) { h += '<tr data-t="' + t.id + '"' + (t.id === state.t ? ' class="on"' : '') + '><th scope="row"><button type="button">' + t.name + '</button></th>' + t.p.split('').map(function (s) { return '<td data-s="' + s + '" title="' + SH[s].name + '"></td>'; }).join('') + '</tr>'; });
    tb.innerHTML = h + '</tbody>';
    Array.prototype.forEach.call(tb.querySelectorAll('td'), function (td) { td.appendChild(glyph(td.dataset.s, 26)); });
    Array.prototype.forEach.call(tb.querySelectorAll('tbody tr'), function (tr) {
      tr.querySelector('button').addEventListener('click', function () { pick(tr.dataset.t); state.view = 'stack'; render(); });
    });
  }

  /* ---------- the legend: the same four shapes, any system ---------- */
  function buildLegend() {
    var box = $('vc-legend');
    ORDER.forEach(function (s) {
      var d = document.createElement('div'); d.className = 'vc-lg'; d.style.setProperty('--c', SH[s].col);
      d.appendChild(glyph(s, 54));
      d.insertAdjacentHTML('beforeend', '<h3>' + SH[s].name + '</h3><dl><dt>A community</dt><dd>' + SH[s].place + '</dd><dt>The internet</dt><dd>' + SH[s].net + '</dd><dt>Software</dt><dd>' + SH[s].soft + '</dd><dt>Hardware</dt><dd>' + SH[s].hard + '</dd></dl>' +
        '<p class="vc-lgs"><b>' + BASE[s].spof + '</b> single points of failure &middot; <b>' + BASE[s].steps + '</b> steps across &middot; <b>' + BASE[s].links + '</b> links</p>');
      box.appendChild(d);
    });
  }

  /* ---------- putting it together ---------- */
  function render() {
    stopWave();
    Array.prototype.forEach.call(strip.children, function (b) { b.setAttribute('aria-pressed', b.dataset.t === state.t); });
    var you = strip.querySelector('.you');
    if (you) { you.replaceChild(print(state.t === 'you' ? state.p : (custom || state.p)), you.firstChild); you.querySelector('small').textContent = custom ? 'Kept on this device' : 'Start from anyone'; }
    Array.prototype.forEach.call(document.querySelectorAll('[data-view]'), function (b) { b.setAttribute('aria-selected', b.dataset.view === state.view); });
    $('vc-v-stack').hidden = state.view !== 'stack';
    $('vc-v-layer').hidden = state.view !== 'layer';
    $('vc-v-grid').hidden = state.view !== 'grid';
    renderCard();
    if (state.view === 'stack') { renderStack(); renderRows(); }
    if (state.view === 'layer') renderLayer();
    if (state.view === 'grid') renderGrid();
    writeHash();
  }

  readHash();
  buildStrip(); buildStack(); buildLayer(); buildLegend();
  Array.prototype.forEach.call(document.querySelectorAll('[data-view]'), function (b) {
    b.addEventListener('click', function () { state.view = b.dataset.view; state.down = {}; state.from = null; render(); });
  });
  render();
})();
