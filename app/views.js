// Views for NusaStat: one function per page, returning HTML, plus bind() which wires
// up that page's controls after render. Page state (ranges, sorts, filters) lives in
// this module so it survives re-renders.

import {
  AGE_STRUCTURE, CITIES, EXPORT_DESTINATIONS, GDP_GROWTH, GDP_PER_CAPITA, GDP_USD,
  HEADLINE, INFLATION, INFLATION_GROUPS, MINIMUM_WAGE, POPULATION, POVERTY, PROVINCES,
  RELEASES, SECTORS, SOURCES, TRADE, UNEMPLOYMENT, YEARS,
} from './data.js';
import { barChart, hbars, lineChart } from './charts.js';

const state = {
  homeRange: 'all',        // 'all' | 'recent'
  popChart: 'pop',         // 'pop' | 'density'
  popSort: { key: 'pop', dir: -1 },
  popQuery: '',
  econChart: 'gdp',        // 'gdp' | 'growth'
  priceChart: 'line',      // 'line' | 'bars'
  labourChart: 'unemp',    // 'unemp' | 'poverty'
  wageSort: { key: 'wage', dir: -1 },
  releaseTopic: 'All',
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmtNum(n, d = 2) {
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
}

function fmtInt(n) {
  return Number(n).toLocaleString('en-US');
}

function pageHead(kicker, title, intro) {
  return `<div class="page-head"><p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1>` +
    `<p class="lede">${esc(intro)}</p></div>`;
}

function sourceNote(text) {
  return `<p class="source-note">Source: ${esc(text)}</p>`;
}

function sliceRange(labels, values) {
  if (state.homeRange === 'recent') return { labels: labels.slice(-5), values: values.slice(-5) };
  return { labels, values };
}

// ---------------------------------------------------------------- home
export function home() {
  const cards = HEADLINE.map((h) =>
    `<a class="stat-card" href="${h.page}"><span class="stat-label">${esc(h.label)}</span>` +
    `<span class="stat-value">${esc(h.value)}</span><span class="stat-detail">${esc(h.detail)}</span></a>`).join('');
  const pop = sliceRange(YEARS.map(String), POPULATION);
  const gdp = sliceRange(YEARS.map(String), GDP_GROWTH);
  const rangeBtns = `<div class="seg" role="group" aria-label="Year range">
    <button data-range="all" class="${state.homeRange === 'all' ? 'on' : ''}">2015–2024</button>
    <button data-range="recent" class="${state.homeRange === 'recent' ? 'on' : ''}">2020–2024</button></div>`;
  const latest = RELEASES.filter((r) => r.status === 'Published').slice(0, 4).map((r) =>
    `<li><span class="rel-date">${esc(r.date)}</span><a href="#/releases">${esc(r.title)}</a></li>`).join('');
  return `<section class="hero"><p class="kicker">National Statistics Portal · Indonesia</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">Population, the economy, prices and work — the official figures for Indonesia,
    explained in plain language and updated with every BPS release.</p>
    <p class="hero-meta">281.6 million people · 38 provinces · 17,000+ islands · Data to 2024</p>
    <nav class="hero-links"><a href="#/population">Population</a><a href="#/economy">Economy</a>
    <a href="#/prices">Prices</a><a href="#/labour">Labour</a><a href="#/releases">Releases</a></nav></section>
  <section><h2>Key indicators</h2><div class="stat-grid">${cards}</div></section>
  <section><div class="section-head"><h2>Ten years at a glance</h2>${rangeBtns}</div>
    <div class="chart-grid"><figure class="chart-card"><figcaption>Population, millions</figcaption>
    ${lineChart(pop.labels, pop.values, { decimals: 1, color: '#0f766e' })}</figure>
    <figure class="chart-card"><figcaption>Real GDP growth, % per year</figcaption>
    ${barChart(gdp.labels, gdp.values, { decimals: 2, unit: '%', color: '#b45309' })}</figure></div>
    ${sourceNote('BPS (Statistics Indonesia). Population is the mid-year estimate; 2020 is the census count.')}</section>
  <section><h2>Explore by topic</h2><div class="topic-grid">
    <a class="topic-card" href="#/population"><strong>Population</strong><span>281.6 million people across 38 provinces, age structure and the largest cities.</span></a>
    <a class="topic-card" href="#/economy"><strong>Economy</strong><span>GDP of US$ 1,396 billion, growth of 5.03%, sectors and trade in 2024.</span></a>
    <a class="topic-card" href="#/prices"><strong>Prices</strong><span>Inflation of 1.57% in 2024 and how prices moved across eleven spending groups.</span></a>
    <a class="topic-card" href="#/labour"><strong>Labour &amp; welfare</strong><span>Unemployment at 4.76%, poverty at 8.57% and minimum wages by province.</span></a></div></section>
  <section><h2>Latest releases</h2><ul class="release-list">${latest}</ul>
    <p><a class="more-link" href="#/releases">See all releases →</a></p></section>`;
}

// ---------------------------------------------------------------- population
function provinceRows() {
  const q = state.popQuery.trim().toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  const { key, dir } = state.popSort;
  rows = [...rows].sort((a, b) => {
    const av = key === 'density' ? (a.pop * 1e6) / a.area : key === 'name' ? a.name : key === 'area' ? a.area : a.pop;
    const bv = key === 'density' ? (b.pop * 1e6) / b.area : key === 'name' ? b.name : key === 'area' ? b.area : b.pop;
    return (av < bv ? -1 : av > bv ? 1 : 0) * dir;
  });
  return rows.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td>` +
    `<td class="num">${fmtNum(p.pop, 2)}</td><td class="num">${fmtInt(p.area)}</td>` +
    `<td class="num">${fmtInt(Math.round((p.pop * 1e6) / p.area))}</td></tr>`).join('');
}

function provinceCsv() {
  const head = 'Province,Capital,Population (millions 2024),Area (km2),Density (per km2)\n';
  const body = PROVINCES.map((p) =>
    `${p.name},${p.capital},${p.pop},${p.area},${Math.round((p.pop * 1e6) / p.area)}`).join('\n');
  return `data:text/csv;charset=utf-8,${encodeURIComponent(head + body)}`;
}

export function population() {
  const chart = state.popChart === 'pop'
    ? barChart(CITIES.map((c) => c.name), CITIES.map((c) => c.pop), { decimals: 2, color: '#0f766e' })
    : barChart(AGE_STRUCTURE.map((a) => a.group), AGE_STRUCTURE.map((a) => a.share), { decimals: 1, unit: '%', color: '#b45309' });
  const chartTitle = state.popChart === 'pop' ? 'Largest cities, millions of people, 2024' : 'Age structure, % of population, 2024';
  const sortArrow = (key) => (state.popSort.key === key ? (state.popSort.dir === 1 ? ' ▲' : ' ▼') : '');
  return pageHead('Population', 'Population', 'Indonesia had 281.6 million people at mid-2024, the fourth-largest population in the world. Most live on Java: West, East and Central Java together hold 130 million people.') +
    `<section><div class="stat-strip"><div><strong>281.6m</strong><span>Population, 2024</span></div>
    <div><strong>1.06%</strong><span>Annual growth, 2024</span></div>
    <div><strong>30.1</strong><span>Median age, years</span></div>
    <div><strong>148</strong><span>People per km²</span></div></div></section>
  <section><div class="section-head"><h2>Who lives where</h2>
    <div class="seg" role="group" aria-label="Chart">
    <button data-popchart="pop" class="${state.popChart === 'pop' ? 'on' : ''}">Largest cities</button>
    <button data-popchart="density" class="${state.popChart === 'density' ? 'on' : ''}">Age structure</button></div></div>
    <figure class="chart-card"><figcaption>${esc(chartTitle)}</figcaption>${chart}</figure>
    ${sourceNote('BPS (Statistics Indonesia), 2024. City populations are approximate.')}</section>
  <section><h2>Provinces by population</h2>
    <div class="table-tools"><label>Search provinces <input type="search" id="pop-search" placeholder="e.g. Java" value="${esc(state.popQuery)}"></label>
    <a class="btn" id="pop-csv" href="${provinceCsv()}" download="indonesia-provinces-2024.csv">Download CSV</a></div>
    <div class="table-wrap"><table class="data-table"><thead><tr>
      <th data-sort="name">Province${sortArrow('name')}</th><th>Capital</th>
      <th data-sort="pop" class="num">Population (m)${sortArrow('pop')}</th>
      <th data-sort="area" class="num">Area (km²)${sortArrow('area')}</th>
      <th data-sort="density" class="num">Density /km²${sortArrow('density')}</th></tr></thead>
    <tbody id="pop-rows">${provinceRows()}</tbody></table></div>
    ${sourceNote('BPS (Statistics Indonesia), mid-year estimates 2024. Density is population divided by land area.')}</section>
  <section><h2>Age structure</h2>
    ${hbars(AGE_STRUCTURE.map((a) => ({ name: a.group, value: a.share })), { unit: '%', decimals: 1, color: '#0f766e' })}
    ${sourceNote('BPS (Statistics Indonesia), 2024.')}</section>`;
}

// ---------------------------------------------------------------- economy
export function economy() {
  const chart = state.econChart === 'gdp'
    ? barChart(YEARS.map(String), GDP_USD, { decimals: 0, color: '#0f766e' })
    : lineChart(YEARS.map(String), GDP_GROWTH, { decimals: 2, unit: '%', color: '#b45309' });
  const caption = state.econChart === 'gdp' ? 'Nominal GDP, US$ billion' : 'Real GDP growth, % per year';
  return pageHead('Economy', 'Economy', 'Indonesia is the world’s 16th-largest economy. GDP reached US$ 1,396 billion in 2024 and has grown about 5% a year for a decade, apart from the pandemic year of 2020.') +
    `<section><div class="stat-strip"><div><strong>US$ 1,396bn</strong><span>GDP, 2024</span></div>
    <div><strong>5.03%</strong><span>Real growth, 2024</span></div>
    <div><strong>US$ 4,960</strong><span>GDP per capita, 2024</span></div>
    <div><strong>US$ 31.0bn</strong><span>Trade surplus, 2024</span></div></div></section>
  <section><div class="section-head"><h2>A decade of growth</h2>
    <div class="seg" role="group" aria-label="Chart">
    <button data-econchart="gdp" class="${state.econChart === 'gdp' ? 'on' : ''}">GDP, US$ bn</button>
    <button data-econchart="growth" class="${state.econChart === 'growth' ? 'on' : ''}">Growth, %</button></div></div>
    <figure class="chart-card"><figcaption>${esc(caption)}</figcaption>${chart}</figure>
    ${sourceNote('World Bank (nominal GDP) and BPS (real growth).')}</section>
  <section><h2>What the economy makes</h2>
    <p>Manufacturing is the largest sector at 18.7% of GDP, followed by trade and agriculture.</p>
    ${hbars(SECTORS.map((s) => ({ name: s.name, value: s.share })), { unit: '%', decimals: 1, color: '#0f766e' })}
    ${sourceNote('BPS (Statistics Indonesia), share of GDP 2024.')}</section>
  <section><h2>Trade</h2>
    <p>Indonesia exported US$ 264.7 billion and imported US$ 233.7 billion in 2024, a surplus of US$ 31.0 billion. China takes nearly a quarter of all exports.</p>
    ${hbars(EXPORT_DESTINATIONS.map((d) => ({ name: d.name, value: d.value })), { unit: '', decimals: 1, color: '#b45309' })}
    ${sourceNote('BPS (Statistics Indonesia), exports by destination, US$ billion, 2024.')}</section>`;
}

// ---------------------------------------------------------------- prices
export function prices() {
  const chart = state.priceChart === 'line'
    ? lineChart(YEARS.map(String), INFLATION, { decimals: 2, unit: '%', color: '#b45309' })
    : barChart(YEARS.map(String), INFLATION, { decimals: 2, unit: '%', color: '#b45309' });
  return pageHead('Prices', 'Prices & inflation', 'Consumer prices rose 1.57% in the year to December 2024 — the lowest December inflation in the series — after the 5.51% spike of 2022, when fuel subsidies were cut.') +
    `<section><div class="stat-strip"><div><strong>1.57%</strong><span>Inflation, Dec 2024</span></div>
    <div><strong>2.61%</strong><span>Inflation, Dec 2023</span></div>
    <div><strong>5.51%</strong><span>Peak, Dec 2022</span></div>
    <div><strong>2.5% ± 1</strong><span>Bank Indonesia target</span></div></div></section>
  <section><div class="section-head"><h2>Inflation, 2015–2024</h2>
    <div class="seg" role="group" aria-label="Chart type">
    <button data-pricechart="line" class="${state.priceChart === 'line' ? 'on' : ''}">Line</button>
    <button data-pricechart="bars" class="${state.priceChart === 'bars' ? 'on' : ''}">Bars</button></div></div>
    <figure class="chart-card"><figcaption>Consumer price inflation, December year on year, %</figcaption>${chart}</figure>
    ${sourceNote('BPS (Statistics Indonesia), consumer price index.')}</section>
  <section><h2>Where prices moved in 2024</h2>
    <p>Personal care rose fastest at 4.03%; information and communication was the only group to fall.</p>
    ${hbars(INFLATION_GROUPS.map((g) => ({ name: g.name, value: g.value })), { unit: '%', decimals: 2, color: '#b45309' })}
    ${sourceNote('BPS (Statistics Indonesia), December 2024 year on year, by expenditure group.')}</section>
  <section><h2>How to read it</h2>
    <p>Inflation is the change in the consumer price index (CPI), which tracks the prices of a fixed basket of goods and services in 90 cities. Bank Indonesia targets inflation of 2.5%, within a band of 1.5% to 3.5%.</p></section>`;
}

// ---------------------------------------------------------------- labour
function wageRows() {
  const { key, dir } = state.wageSort;
  const rows = [...MINIMUM_WAGE].sort((a, b) => {
    const av = key === 'name' ? a.name : a.wage;
    const bv = key === 'name' ? b.name : b.wage;
    return (av < bv ? -1 : av > bv ? 1 : 0) * dir;
  });
  return rows.map((w) => `<tr><td>${esc(w.name)}</td><td class="num">Rp ${fmtInt(w.wage)}</td></tr>`).join('');
}

export function labour() {
  const chart = state.labourChart === 'unemp'
    ? lineChart(YEARS.map(String), UNEMPLOYMENT, { decimals: 2, unit: '%', color: '#0f766e' })
    : lineChart(YEARS.map(String), POVERTY, { decimals: 2, unit: '%', color: '#b45309' });
  const caption = state.labourChart === 'unemp'
    ? 'Open unemployment rate, August, %' : 'Poverty rate, September, %';
  const sortArrow = (key) => (state.wageSort.key === key ? (state.wageSort.dir === 1 ? ' ▲' : ' ▼') : '');
  return pageHead('Labour & welfare', 'Labour & welfare', 'Unemployment fell to 4.76% in August 2024, its lowest in the series, and the poverty rate fell to 8.57% — the lowest since the series began — as the economy kept growing.') +
    `<section><div class="stat-strip"><div><strong>4.76%</strong><span>Unemployment, Aug 2024</span></div>
    <div><strong>8.57%</strong><span>Poverty, Sep 2024</span></div>
    <div><strong>96.0%</strong><span>Literacy, age 15+, 2023</span></div>
    <div><strong>221.6m</strong><span>Internet users, 2024</span></div></div></section>
  <section><div class="section-head"><h2>Work and poverty</h2>
    <div class="seg" role="group" aria-label="Chart">
    <button data-labourchart="unemp" class="${state.labourChart === 'unemp' ? 'on' : ''}">Unemployment</button>
    <button data-labourchart="poverty" class="${state.labourChart === 'poverty' ? 'on' : ''}">Poverty</button></div></div>
    <figure class="chart-card"><figcaption>${esc(caption)}</figcaption>${chart}</figure>
    ${sourceNote('BPS (Statistics Indonesia): unemployment from Sakernas, August; poverty, September.')}</section>
  <section><h2>Minimum wage by province, 2025</h2>
    <p>Provincial minimum wages (UMP) are set each year by the provincial government. Click a column to sort.</p>
    <div class="table-wrap"><table class="data-table"><thead><tr>
      <th data-wagesort="name">Province${sortArrow('name')}</th>
      <th data-wagesort="wage" class="num">Monthly wage (Rp)${sortArrow('wage')}</th></tr></thead>
    <tbody id="wage-rows">${wageRows()}</tbody></table></div>
    ${sourceNote('Provincial governments, 2025.')}</section>`;
}

// ---------------------------------------------------------------- releases
export function releases() {
  const topics = ['All', 'Economy', 'Prices', 'Labour', 'Population'];
  const buttons = topics.map((t) =>
    `<button data-topic="${t}" class="${state.releaseTopic === t ? 'on' : ''}">${t}</button>`).join('');
  const list = RELEASES.filter((r) => state.releaseTopic === 'All' || r.topic === state.releaseTopic)
    .map((r) => `<li class="release-item"><span class="rel-date">${esc(r.date)}</span>
      <div><strong>${esc(r.title)}</strong><span class="rel-note">${esc(r.note)}</span></div>
      <span class="rel-status ${r.status === 'Published' ? 'pub' : 'sched'}">${esc(r.status)}</span></li>`).join('');
  return pageHead('Releases', 'Statistical releases', 'Every release from BPS, with its date and what it said. New figures appear here first, then in the charts above.') +
    `<section><div class="seg" role="group" aria-label="Filter by topic">${buttons}</div>
    <ul class="release-list detailed">${list || '<li>No releases in this topic yet.</li>'}</ul></section>`;
}

// ---------------------------------------------------------------- about
export function about() {
  const src = SOURCES.map((s) =>
    `<li><strong>${esc(s.name)}</strong>${s.url ? ` — ${esc(s.url)}` : ''}<br><span>${esc(s.note)}</span></li>`).join('');
  return pageHead('About', 'About NusaStat', 'NusaStat is an independent statistics portal for Indonesia. It is not affiliated with BPS or any government body; every figure is a published official statistic, cited with its source and year.') +
    `<section><h2>How the figures are made</h2>
    <p>BPS (Statistics Indonesia) collects the figures through censuses, surveys and administrative records: the population census every ten years, the National Labour Force Survey (Sakernas) twice a year, the National Socio-Economic Survey (Susenas) for poverty, and monthly price surveys in 90 cities for the consumer price index. The World Bank converts nominal GDP into US dollars for international comparison.</p>
    <h2>Definitions</h2>
    <dl class="defs">
      <dt>Real GDP growth</dt><dd>The change in gross domestic product at constant prices, year on year.</dd>
      <dt>Open unemployment rate</dt><dd>People without work and looking for it, as a share of the labour force.</dd>
      <dt>Poverty rate</dt><dd>People living below the poverty line, as a share of the population.</dd>
      <dt>Inflation</dt><dd>The change in the consumer price index, December against the previous December.</dd>
    </dl></section>
  <section><h2>Sources</h2><ul class="source-list">${src}</ul>
    ${sourceNote('All figures on this site are published official statistics. Figures are rounded; see each page for the exact source.')}</section>
  <section><h2>Contact</h2><p>Corrections and questions: write to the NusaStat editors at data@nusastat.example. This site works entirely offline — it makes no network requests and sets no cookies.</p></section>`;
}

export function missing() {
  return `<section class="page-head"><p class="kicker">Not found</p><h1>No such page</h1>
  <p class="lede">That address is not one of NusaStat’s pages. Try one of these instead.</p>
  <p><a href="#/">Home</a> · <a href="#/population">Population</a> · <a href="#/economy">Economy</a> · <a href="#/prices">Prices</a> · <a href="#/labour">Labour</a> · <a href="#/releases">Releases</a></p></section>`;
}

// ---------------------------------------------------------------- wiring
// Re-render the current page (used by controls that change state).
function rerender() {
  window.dispatchEvent(new Event('nusastat:rerender'));
}

export function bind(route) {
  document.querySelectorAll('[data-range]').forEach((b) =>
    b.addEventListener('click', () => { state.homeRange = b.dataset.range; rerender(); }));
  document.querySelectorAll('[data-popchart]').forEach((b) =>
    b.addEventListener('click', () => { state.popChart = b.dataset.popchart; rerender(); }));
  document.querySelectorAll('[data-econchart]').forEach((b) =>
    b.addEventListener('click', () => { state.econChart = b.dataset.econchart; rerender(); }));
  document.querySelectorAll('[data-pricechart]').forEach((b) =>
    b.addEventListener('click', () => { state.priceChart = b.dataset.pricechart; rerender(); }));
  document.querySelectorAll('[data-labourchart]').forEach((b) =>
    b.addEventListener('click', () => { state.labourChart = b.dataset.labourchart; rerender(); }));
  document.querySelectorAll('[data-topic]').forEach((b) =>
    b.addEventListener('click', () => { state.releaseTopic = b.dataset.topic; rerender(); }));
  document.querySelectorAll('[data-sort]').forEach((th) =>
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      state.popSort = state.popSort.key === key
        ? { key, dir: -state.popSort.dir } : { key, dir: key === 'name' ? 1 : -1 };
      rerender();
    }));
  document.querySelectorAll('[data-wagesort]').forEach((th) =>
    th.addEventListener('click', () => {
      const key = th.dataset.wagesort;
      state.wageSort = state.wageSort.key === key
        ? { key, dir: -state.wageSort.dir } : { key, dir: key === 'name' ? 1 : -1 };
      rerender();
    }));
  const search = document.getElementById('pop-search');
  if (search) {
    search.addEventListener('input', () => {
      state.popQuery = search.value;
      document.getElementById('pop-rows').innerHTML = provinceRows();
    });
  }
}
