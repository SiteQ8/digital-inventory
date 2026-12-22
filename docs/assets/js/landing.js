// The front page. The sheet and the tool window on it are drawn by the tool's own code from a
// sample inventory, and the list of services comes from the catalogue the tool reads.

import { CHECKED, SERVICES, service } from './engine/catalog.js';
import { strings, formatDate } from './engine/i18n.js';
import brand from './engine/brand.js';
import { h, icon, context, assetList, assetDetail, sheetPaper, guideList, sample } from './ui.js';

const STORE_LANG = 'digital-inventory-lang';
const SHOWN = ['phone', 'apple', 'manager', 'google', 'bank', 'whatsapp', 'subscription', 'domain'];

let lang = 'ar';
let t = strings(lang);

function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(key, value); } catch { /* the visit still works */ }
}

// A picture of the tool takes no focus and carries no ids of its own.
function asPicture(el) {
  el.inert = true;
  el.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
  el.querySelectorAll('[for], [aria-describedby]').forEach((n) => { n.removeAttribute('for'); n.removeAttribute('aria-describedby'); });
  return el;
}

/* The printed sheet at the top of the page */

function drawSheet(state) {
  const paper = document.getElementById('paper');
  paper.setAttribute('aria-label', t.sheetAlt);
  paper.replaceChildren(asPicture(sheetPaper(context(state, lang, t), CHECKED)));
}

/* The tool window: the list beside one asset */

function drawApp(state) {
  const el = document.getElementById('app-frame');
  const c = context(state, lang, t);
  const google = state.assets.find((a) => a.service === 'google');
  const detail = assetDetail(c, google);
  // The picture ends with the steps, the text of the service is in the list further down.
  detail.querySelectorAll('.block:not(:has(.steps)), :scope > .btn, .field:has(textarea)').forEach((n) => n.remove());
  el.setAttribute('aria-label', t.toolAlt);
  el.replaceChildren(
    asPicture(h('div', { class: 'app__pane' },
      h('div', { class: 'md__head' }, h('h3', null, t.assetsHeading), h('span', { class: 'btn btn--primary btn--small' }, icon('plus'), t.addHeading)),
      assetList(c, google.id))),
    asPicture(h('div', { class: 'app__pane' }, detail)),
  );
}

/* What each service offers, with its official source */

function drawServices() {
  const date = formatDate(CHECKED, lang);
  const known = SERVICES.filter((s) => s.source);
  document.getElementById('services-list').replaceChildren(...known.map((s) => h('li', null,
    h('h3', null, s.name[lang]),
    h('p', null, s.path[lang]),
    h('p', { class: 'services__src' },
      h('a', { class: 'link', href: s.source, rel: 'noopener noreferrer', 'aria-label': `${t.source}, ${s.name[lang]}` }, t.source),
      s.level === 'link' ? h('span', { class: 'hint' }, t.levelLink(date)) : null))));
}

function drawWords(c) {
  document.getElementById('family-list').replaceChildren(...guideList(c).childNodes);
  document.getElementById('faq').replaceChildren(...t.faq.map(([q, a]) => h('div', { class: 'faq__item' }, h('dt', null, q), h('dd', null, a))));
}

/* The menu on a phone */

function menu() {
  const toggle = document.getElementById('toggle');
  const box = document.getElementById('menu');
  const close = () => { box.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    const open = box.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  box.addEventListener('click', (e) => { if (e.target.closest('a, button')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('is-open')) { close(); toggle.focus(); } });
}

function applyLanguage() {
  t = strings(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.title;
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
  const button = document.getElementById('lang');
  button.textContent = t.lang;
  button.lang = lang === 'ar' ? 'en' : 'ar';
  button.setAttribute('aria-label', t.langLabel);
  document.querySelectorAll('nav[aria-label]').forEach((n) => n.setAttribute('aria-label', t.navLabel));
  document.getElementById('foot-year').textContent = t.footYear(new Date().getFullYear());
  document.getElementById('sources-note').textContent = t.sourcesNote(formatDate(CHECKED, lang));
  document.querySelectorAll('[data-repo]').forEach((a) => { if (brand.repo) a.href = brand.repo; else a.hidden = true; });
  document.querySelectorAll('a[href^="app.html"]').forEach((a) => { a.href = `app.html?lang=${lang}`; });
  document.querySelectorAll('a[href^="about/"]').forEach((a) => { a.href = lang === 'ar' ? 'about/' : 'about/en/'; });

  const whole = sample(lang);
  const state = { ...whole, assets: whole.assets.filter((a) => SHOWN.includes(a.service)) };
  // One step of the open asset waits, so the picture shows an asset that is not finished.
  const google = state.assets.find((a) => a.service === 'google');
  google.done = service('google').prepare.slice(0, 2).map((s) => s.id);
  drawSheet(state);
  drawApp(state);
  drawServices();
  drawWords(context(state, lang, t));
}

function start() {
  const asked = new URLSearchParams(location.search).get('lang');
  const kept = read(STORE_LANG);
  lang = asked === 'en' || asked === 'ar' ? asked : kept === 'en' ? 'en' : 'ar';
  document.getElementById('lang').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    write(STORE_LANG, lang);
    applyLanguage();
  });
  applyLanguage();
  menu();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}

start();
