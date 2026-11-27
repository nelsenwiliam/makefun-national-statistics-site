// NusaStat router: hash routes, one page per topic, all rendered from views.js.
// The data lives in data.js, so the site needs no network.
//
//   #/               home
//   #/population     population, provinces and cities
//   #/economy        GDP, sectors and trade
//   #/prices         inflation
//   #/labour         unemployment, poverty, minimum wage
//   #/releases       statistical releases
//   #/about          methodology and sources
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { about, bind, economy, home, labour, missing, population, prices, releases } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('topnav');

const ROUTES = {
  '/': { view: home, title: 'NusaStat — Indonesia in numbers', nav: 'home' },
  '/population': { view: population, title: 'Population | NusaStat', nav: 'population' },
  '/economy': { view: economy, title: 'Economy | NusaStat', nav: 'economy' },
  '/prices': { view: prices, title: 'Prices & inflation | NusaStat', nav: 'prices' },
  '/labour': { view: labour, title: 'Labour & welfare | NusaStat', nav: 'labour' },
  '/releases': { view: releases, title: 'Statistical releases | NusaStat', nav: 'releases' },
  '/about': { view: about, title: 'About | NusaStat', nav: 'about' },
};

function currentRoute() {
  const path = location.hash.replace(/^#/, '') || '/';
  return ROUTES[path] ? path : null;
}

function render() {
  window.__shotReady = false;
  const path = currentRoute();
  const route = path ? ROUTES[path] : null;
  document.title = route ? route.title : 'Not found | NusaStat';
  app.innerHTML = route ? route.view() : missing();
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', route !== null && a.dataset.nav === route.nav);
  });
  bind(path);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
window.addEventListener('nusastat:rerender', render);
render();
