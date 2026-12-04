/* System design as a whole: size water, food and the home, then bring them together with the
   energy view (read from system-design.js's results) into one summary. Choices stay in this browser. */
(() => {
  const $ = id => document.getElementById(id), KEY = 'system-design-whole-1';
  const IDS = ['sy-lpd', 'sy-gl', 'sy-rain', 'sy-dry', 'sy-m2', 'sy-pp', 'sy-floors', 'sy-ins'];
  const ppl = [...document.querySelectorAll('.sy-ppl')];
  const num = (el, d) => { const v = parseFloat(typeof el === 'string' ? ($(el) || {}).value : el.value); return isFinite(v) && v >= 0 ? v : d; };
  const r = (v, n = 0) => isFinite(v) ? v.toLocaleString('en', {maximumFractionDigits: n}) : '–';
  const area = m2 => m2 >= 10000 ? r(m2 / 10000, 2) + ' hectares' : r(m2) + ' m²' + (m2 >= 1000 ? ' (' + r(m2 / 4047, 2) + ' acres)' : '');

  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { IDS.forEach(id => { if (s[id] != null) $(id).value = s[id]; }); if (s.ppl) ppl.forEach(i => { i.value = s.ppl; }); } } catch (e) {}
  const save = () => { try { const s = {ppl: ppl[0].value}; IDS.forEach(id => { s[id] = $(id).value; }); localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

  function calc(){
    const P = Math.max(1, Math.round(num(ppl[0], 1)));
    // home
    const floor = P * num('sy-pp', 25), foot = floor / num('sy-floors', 1), roof = foot * 1.15;
    const heat = floor * num('sy-ins', 50), wood = heat / (4 * 0.75) / 1000;    // dry wood about 4 kWh a kilo, stove about 75%
    // water
    const need = P * num('sy-lpd', 100) + num('sy-gl', 0);
    const rainDay = roof * num('sy-rain', 800) * 0.8 / 365, cover = need ? rainDay / need : 0;
    const dry = num('sy-dry', 3), tank = need * 30.4 * dry / 1000;
    // food
    const beds = P * num('sy-m2', 185), grow = beds * 2;
    // energy, from the energy view
    const kwh = parseFloat(($('sd-then') || {}).textContent), sun = num('sd-sun', 4), pw = num('sd-panel', 400);
    const panels = kwh > 0 ? Math.ceil(kwh / (sun * 0.75) / (pw / 1000)) : 0, panelArea = panels * pw / 200;   // a 400 W panel is about 2 m²
    const land = foot + grow;

    $('sy-water').innerHTML = `<b>${r(Math.min(cover, 9.99) * 100)}%</b>of the ${r(need)} litres a day you need could fall on your ${r(roof)} m² roof (about ${r(rainDay)} litres a day over the year). A tank of about ${r(tank, 1)} m³ would see you through ${r(dry, 1)} dry months.`;
    $('sy-food').innerHTML = `<b>${r(beds)} m²</b>of beds for ${P} ${P === 1 ? 'person' : 'people'}, about ${r(grow)} m² with paths, compost and storage`;
    $('sy-house').innerHTML = `<b>${r(floor)} m²</b>of floor on a ${r(foot)} m² footprint, with about ${r(roof)} m² of roof. Heating: about ${r(heat)} kWh a year, or ${r(wood, 1)} tonnes of dry firewood.`;

    const fits = panelArea <= roof;
    const rows = [
      ['<a href="#energy">Electricity</a>', isFinite(kwh) ? `${r(kwh, 1)} kWh a day, after your choices` : '–',
        panels ? `${panels} panels of ${r(pw)} W, about ${r(panelArea)} m²: ${fits ? 'fits on your roof' : 'more than your roof, so some on the ground'}` : '–'],
      ['<a href="#shelter">Heat</a>', `${r(heat)} kWh a year`, `${r(wood, 1)} tonnes of firewood, or sun through good windows and a better shell`],
      ['<a href="#land-water">Water</a>', `${r(need)} litres a day`, `Your roof gives about ${r(Math.min(cover, 9.99) * 100)}%. Tank: ${r(tank, 1)} m³`],
      ['<a href="#land-food">Food</a>', `${r(beds)} m² of beds`, `${r(grow)} m² with paths and compost`],
      ['<a href="#shelter">Home</a>', `${r(floor)} m² of floor`, `${r(foot)} m² footprint, ${r(roof)} m² roof`],
      ['Ground', '', `About ${area(land)} for home and garden, before trees and woodland`]
    ];
    $('sy-sum').innerHTML = rows.map(c => `<tr><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td></tr>`).join('');

    const say = [];
    if (cover < 1) say.push(`Water is the tight one: the roof covers ${r(cover * 100)}% of what you use. Use less, catch from sheds and paths too, or add a well or spring.`);
    else say.push(`Your roof can catch all the water you need in a normal year; the tank is what carries you through the dry months.`);
    if (panels && !fits) say.push(`The panels need more space than the roof. Cut more in Energy, or mount some on the ground or a shared shed.`);
    if (heat > 10000) say.push(`Heat is the largest load. Insulation and a smaller home shrink it more than any stove.`);
    if (beds > 1000) say.push(`Feeding everyone from ${r(beds)} m² is a full-time job. Share it across households, or start with vegetables and grow from there.`);
    if (say.length < 3) say.push(`Sharing a tank, a workshop and a garden with neighbours would shrink every line here.`);
    $('sy-say').innerHTML = '<h3>What stands out</h3>' + say.map(t => `<p>${t}</p>`).join('');

    [['sy-diet', 'sy-m2'], ['sy-size', 'sy-pp']].forEach(([g, id]) =>
      [...$(g).children].forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === num(id, -1))));
  }

  ppl.forEach(i => i.addEventListener('input', () => ppl.forEach(o => { if (o !== i) o.value = i.value; })));
  [['sy-diet', 'sy-m2'], ['sy-size', 'sy-pp']].forEach(([g, id]) =>
    $(g).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $(id).value = b.dataset.m; save(); calc(); } }));
  const later = () => setTimeout(() => { save(); calc(); }, 0);       // let the energy view update first
  ['input', 'change', 'click'].forEach(ev => document.addEventListener(ev, later));
  calc();
})();
