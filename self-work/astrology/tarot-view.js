/* The Tarot view on the astrology page: the Thoth trumps for the Sun sign, its
   ruling planet and its element. Attributions are the Golden Dawn's, as used in
   the Thoth deck: seven traditional planets, so Scorpio is ruled by Mars,
   Aquarius by Saturn and Pisces by Jupiter. Saturn and Earth share the Universe,
   so Capricorn has two cards rather than three. */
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

  function cardsFor(s) {
    const [pName, pGlyph, pTrump] = PLANET[RULER[s]], [el, elTrump] = ELEMENT[s % 4];
    const planet = `<span class="g">${pGlyph}${VS}</span> ${pName}`;
    const list = [{role: 'Sun sign', of: `<span class="g">${GLYPHS[s]}${VS}</span> ${AC.SIGNS[s]}`, trump: SIGN_TRUMP[s]}];
    if (pTrump === elTrump) list.push({role: 'Ruler and element', of: `${planet} · ${el}`, trump: pTrump});
    else list.push({role: 'Ruling planet', of: planet, trump: pTrump}, {role: 'Element', of: el, trump: elTrump});
    return list;
  }

  function renderTarot(el, chart) {
    const sun = chart.points.find(p => p.key === 'sun'), s = sun.sign.index, deg = AC.norm(sun.lon) % 30;
    const notes = [];
    if (!chart.timeKnown && (deg < .55 || deg > 29.45)) {
      const other = AC.SIGNS[(s + (deg < 15 ? 11 : 1)) % 12];
      notes.push(`The Sun changed signs around this date. Without a birth time, your Sun sign could also be ${other}.`);
    }
    if (s === 7 || s === 10 || s === 11) notes.push(`The Thoth deck uses the traditional planets, so ${AC.SIGNS[s]} is ruled here by ${PLANET[RULER[s]][0]}.`);
    if (s === 9) notes.push('Saturn and Earth share one card, the Universe, so Capricorn has two cards instead of three.');
    const list = cardsFor(s);
    el.innerHTML = `<p class="view-note">The Thoth cards for your tropical Sun sign, ${AC.SIGNS[s]}.</p>
      <div class="thoth n${list.length}">${list.map(c => {
        const [file, num, title, line] = TRUMPS[c.trump];
        return `<figure><div class="t-role"><b>${c.role}</b><span>${c.of}</span></div>
          <img src="${BASE}${file}.jpg" alt="${title}, Thoth tarot" decoding="async">
          <figcaption>${num} · ${title}<small>${line}</small></figcaption></figure>`;
      }).join('')}</div>
      ${notes.map(n => `<p class="note">${n}</p>`).join('')}
      <p class="note"><a href="tarot.html#crowley-major">See the whole Thoth deck</a></p>`;
  }

  global.TarotView = {renderTarot, cardsFor, TRUMPS};
})(window);
