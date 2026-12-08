/* The Tarot view on the astrology page: first the Thoth trumps for the life path
   number (the digits of the birthday, summed and reduced); then those for the Sun
   sign, its ruling planet and its element; then the small card for
   the Sun's decan (the 10° slice of the sign it sits in) and the same number in
   the other three suits. Attributions are the Golden Dawn's, as used in
   the Thoth deck: seven traditional planets, so Scorpio is ruled by Mars,
   Aquarius by Saturn and Pisces by Jupiter. Saturn and Earth share the Universe,
   so Capricorn has one card for both. */
(function (global) {
  'use strict';
  const AC = global.AstroChart, VS = '︎';
  const BASE = 'tarot_decks/crowley/major_arcana/Thot-T-';
  // trump number: [file, numeral, title, a line on the card]
  const TRUMPS = {
    0:  ['00_fool', '0', 'The Fool', 'Pure potential, open to everything and tied to nothing.'],
    1:  ['01_magus', 'I', 'The Magus', 'Mind, word and skill: the will finding its way into form.'],
    2:  ['02_priestess', 'II', 'The Priestess', 'Intuition and the inner world, light behind the veil.'],
    3:  ['03_empress', 'III', 'The Empress', 'Love, beauty and the abundance of nature.'],
    4:  ['04_emporer', 'IV', 'The Emperor', 'Initiative and authority, the energy that begins and governs.'],
    5:  ['05_hierophant', 'V', 'The Hierophant', 'Enduring wisdom, taught and lived in the body.'],
    6:  ['06_lovers', 'VI', 'The Lovers', 'The meeting of opposites, and the choice it asks for.'],
    7:  ['07_chariot', 'VII', 'The Chariot', 'Protection and quiet strength, carrying what is sacred.'],
    8:  ['08_adjustment', 'VIII', 'Adjustment', 'Exact balance, constantly made and remade.'],
    9:  ['09_hermit', 'IX', 'The Hermit', 'Going inward with a lamp, tending the hidden seed.'],
    10: ['10_fortune', 'X', 'Fortune', 'The turning wheel: expansion, luck and change.'],
    11: ['11_lust', 'XI', 'Lust', 'Strength as joy: passion embraced, not tamed.'],
    12: ['12_hanged-man', 'XII', 'The Hanged Man', 'Surrender, and letting the waters close over the old self.'],
    13: ['13_death', 'XIII', 'Death', 'Release and transformation, the dance that clears the way.'],
    14: ['14_art', 'XIV', 'Art', 'Alchemy: opposites blended into something new.'],
    15: ['15_devil', 'XV', 'The Devil', 'Raw creative energy and delight in the material world.'],
    16: ['16_tower', 'XVI', 'The Tower', 'Sudden force that breaks down what no longer holds.'],
    17: ['17_star', 'XVII', 'The Star', 'Hope and clear vision, poured out without end.'],
    18: ['18_moon', 'XVIII', 'The Moon', 'The dark before dawn, walked by instinct through dream and illusion.'],
    19: ['19_sun', 'XIX', 'The Sun', 'Radiance, freedom and life shining out openly.'],
    20: ['20_aeon', 'XX', 'The Aeon', 'The fire that ends one age and opens another.'],
    21: ['21_universe', 'XXI', 'The Universe', 'Completion: the whole dance given form.']
  };
  const SIGN_TRUMP = [4, 5, 6, 7, 11, 9, 8, 13, 14, 15, 17, 18];
  const PLANET = {
    sun: ['Sun', '☉', 19], moon: ['Moon', '☽', 2], mercury: ['Mercury', '☿', 1], venus: ['Venus', '♀', 3],
    mars: ['Mars', '♂', 16], jupiter: ['Jupiter', '♃', 10], saturn: ['Saturn', '♄', 21]
  };
  const RULER = ['mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'saturn', 'jupiter'];
  const ELEMENT = [['Fire', 20], ['Earth', 21], ['Air', 0], ['Water', 12]];
  const GLYPHS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

  // the small cards: suit by element, 2-4 cardinal, 5-7 fixed, 8-10 mutable
  const SUITS = [
    ['Wands', 'W', ['dominion', 'virtue', 'completion', 'strife', 'victory', 'valour', 'swiftness', 'strength', 'oppression']],
    ['Disks', 'D', ['change', 'works', 'power', 'worry', 'success', 'failure', 'prudence', 'gain', 'wealth']],
    ['Swords', 'S', ['peace', 'sorrow', 'truce', 'defeat', 'science', 'futility', 'interference', 'cruelty', 'ruin']],
    ['Cups', 'C', ['love', 'abundance', 'luxury', 'disappointment', 'pleasure', 'debauch', 'indolence', 'happiness', 'satiety']]
  ];
  const NUMS = ['Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  const PLURALS = ['twos', 'threes', 'fours', 'fives', 'sixes', 'sevens', 'eights', 'nines', 'tens'];
  // decan rulers run in this order from 0° Aries, over and over
  const DECAN_PLANETS = ['mars', 'sun', 'venus', 'mercury', 'moon', 'saturn', 'jupiter'];

  function decanCard(k) {            // k = 0-35, counted from 0° Aries
    const s = Math.floor(k / 3), d = k % 3, i = (s % 3) * 3 + d, [suit, code, words] = SUITS[s % 4];
    const word = words[i], planet = PLANET[DECAN_PLANETS[k % 7]];
    return {role: 'Decan', of: `${d * 10}°–${d * 10 + 10}° ${AC.SIGNS[s]}`,
      src: `tarot_decks/crowley/minor_arcana/${suit.toLowerCase()}/Thot-${code}-${String(i + 2).padStart(2, '0')}_${word}.jpg`,
      title: `${NUMS[i]} of ${suit}`, caption: `${NUMS[i]} of ${suit}`,
      line: `${word[0].toUpperCase() + word.slice(1)}: ${planet[0] === 'Sun' || planet[0] === 'Moon' ? 'the ' : ''}${planet[0]} in ${AC.SIGNS[s]}, the ${['first', 'second', 'third'][d]} decan.`};
  }

  // the same number in the other suits: the same decan of the three other signs
  // of the same mode, which sit a quarter of the zodiac (9 decans) apart
  const kinOf = k => [9, 18, 27].map(n => (k + n) % 36).sort((a, b) => a - b).map(decanCard);

  // Dates for each decan, found by stepping the Sun through the year 2000; the
  // exact day shifts by up to one from year to year.
  let ranges;
  function decanDates() {
    if (ranges) return ranges;
    const DAY = 86400000, starts = {}, A = global.Astronomy;
    const fmt = t => new Date(t).toLocaleDateString('en-US', {month: 'short', day: 'numeric', timeZone: 'UTC'});
    let prev = null;
    for (let t = Date.UTC(1999, 11, 1, 12); t <= Date.UTC(2000, 11, 31, 12); t += DAY) {
      const k = Math.floor(A.SunPosition(A.MakeTime(new Date(t))).elon / 10) % 36;
      if (prev !== null && k !== prev) starts[k] = t;
      prev = k;
    }
    return ranges = Array.from({length: 36}, (_, k) => `${fmt(starts[k])} – ${fmt(starts[(k + 1) % 36] - DAY)}`);
  }
  const decanRows = mine => decanDates().map((dates, k) => {
    const s = Math.floor(k / 3), d = k % 3;
    return `<tr class="${k === mine ? 'hl' : ''}"><td>${d ? '' : `<span class="g">${GLYPHS[s]}${VS}</span> ${AC.SIGNS[s]}`}</td>
      <td>${d * 10}°–${d * 10 + 10}°</td><td>${dates}</td><td>${decanCard(k).title}</td></tr>`;
  }).join('');

  const figure = c => `<figure><div class="t-role"><b>${c.role}</b><span>${c.of}</span></div>
      <img src="${c.src}" alt="${c.title}, Thoth tarot" decoding="async">
      <figcaption>${c.caption}<small>${c.line}</small></figcaption></figure>`;

  function cardsFor(s) {
    const [pName, pGlyph, pTrump] = PLANET[RULER[s]], [el, elTrump] = ELEMENT[s % 4];
    const planet = `<span class="g">${pGlyph}${VS}</span> ${pName}`;
    const list = [{role: 'Sun sign', of: `<span class="g">${GLYPHS[s]}${VS}</span> ${AC.SIGNS[s]}`, trump: SIGN_TRUMP[s]}];
    if (pTrump === elTrump) list.push({role: 'Ruler and element', of: `${planet} · ${el}`, trump: pTrump});
    else list.push({role: 'Ruling planet', of: planet, trump: pTrump}, {role: 'Element', of: el, trump: elTrump});
    return list.map(c => {
      const [file, num, title, line] = TRUMPS[c.trump];
      return {...c, src: `${BASE}${file}.jpg`, title, caption: `${num} · ${title}`, line};
    });
  }

  // The life path: add every digit of the birthday, then the digits of that total,
  // down to a single digit. 48 gives 48, 12, 3. Totals above 22 have no trump;
  // 22 is the Fool, the twenty-second card, whose own number is 0.
  function lifePath({y, mo, d}) {
    const digits = n => [...String(n)].map(Number), sum = a => a.reduce((t, n) => t + n, 0);
    const parts = [mo, d, y].flatMap(digits), numbers = [sum(parts)], steps = [`${parts.join(' + ')} = ${numbers[0]}`];
    for (let n = numbers[0]; n > 9;) {
      const next = digits(n);
      n = sum(next);
      numbers.push(n);
      steps.push(`${next.join(' + ')} = ${n}`);
    }
    const cards = numbers.filter(n => n <= 22).map(n => {
      const [file, num, title, line] = TRUMPS[n % 22];
      return {role: 'Life path', of: String(n), src: `${BASE}${file}.jpg`, title, caption: `${num} · ${title}`, line};
    });
    return {numbers, steps, cards};
  }

  function renderTarot(el, chart, birth) {
    const sun = chart.points.find(p => p.key === 'sun'), s = sun.sign.index, lon = AC.norm(sun.lon), deg = lon % 30;
    const k = Math.floor(lon / 10), within = lon % 10;
    const notes = [], decanNotes = [];
    if (!chart.timeKnown && (deg < .55 || deg > 29.45)) {
      const other = AC.SIGNS[(s + (deg < 15 ? 11 : 1)) % 12];
      notes.push(`The Sun changed signs around this date. Without a birth time, your Sun sign could also be ${other}.`);
    }
    if (!chart.timeKnown && (within < .55 || within > 9.45)) {
      decanNotes.push(`The Sun crossed into a new decan around this date. Without a birth time, your decan card could also be the ${decanCard((k + (within < 5 ? 35 : 1)) % 36).title}.`);
    }
    if (s === 7 || s === 10 || s === 11) notes.push(`The Thoth deck uses the traditional planets, so ${AC.SIGNS[s]} is ruled here by ${PLANET[RULER[s]][0]}.`);
    if (s === 9) notes.push('Saturn and Earth share one card, the Universe, so Capricorn has one card for both its ruler and its element.');
    const list = cardsFor(s), plural = PLURALS[(s % 3) * 3 + k % 3];
    const path = lifePath(birth), top = path.numbers[0];
    el.innerHTML = `<section class="lifepath"><h3>Your life path</h3>
        <p class="decan-intro">Add up every digit of your birthday, then keep adding the digits of the total until one is left.
          Each number on the way that matches a trump is one of your cards.</p>
        <p class="path-sum">${path.steps.map(t => `<span>${t}</span>`).join('')}</p>
        <div class="thoth n${path.cards.length}">${path.cards.map(figure).join('')}</div>
        ${top > 22 ? `<p class="note">The trumps end before ${top}, so your cards begin with ${path.cards[0].of}.</p>` : ''}
        ${top === 22 ? '<p class="note">The Fool is numbered 0, but as the twenty-second trump it also stands for 22.</p>' : ''}
      </section>
      <section class="decan"><h3>Your Sun sign</h3>
        <p class="decan-intro">The Thoth cards for your tropical Sun sign, ${AC.SIGNS[s]}.</p>
        <div class="thoth n${list.length}">${list.map(figure).join('')}</div>
        ${notes.map(n => `<p class="note">${n}</p>`).join('')}
      </section>
      <section class="decan"><h3>Your decan</h3>
        <p class="decan-intro">Tarot has an intimate relationship with symbolism and astrology. The progression of the minor arcana can be mapped onto
          the zodiac, considering both a sign&rsquo;s element (Fire = Wands, Air = Swords, Water = Cups, Earth = Disks)
          and mode (Cardinal = 2&ndash;4, Fixed = 5&ndash;7, Mutable = 8&ndash;10). To determine which card is yours depends on your Sun sign&rsquo;s
          decan, be it early, middle, or late. Alongside your main card, be sure to look at the same number across all the suits&hellip;</p>
        <div class="decan-main">${figure(decanCard(k))}</div>
        ${decanNotes.map(n => `<p class="note">${n}</p>`).join('')}
        <h4>The other ${plural}</h4>
        <div class="thoth kin">${kinOf(k).map(figure).join('')}</div>
        <details class="decan-all"><summary>All 36 decans</summary>
          <div class="tbl"><table><thead><tr><th>Sign</th><th>Degrees</th><th>Dates</th><th>Card</th></tr></thead>
            <tbody>${decanRows(k)}</tbody></table></div></details>
      </section>
      <p class="note"><a href="symbolism.html#tarot-crowley-major">See the whole Thoth deck</a></p>`;
  }

  global.TarotView = {renderTarot, lifePath, cardsFor, decanCard, kinOf};
})(window);
