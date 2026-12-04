'use strict';

const main = document.querySelector('#main');
const primaryNav = document.querySelector('.primary-nav');
const languageControl = document.querySelector('.language');
const skipLink = document.querySelector('.skip-link');
const backTop = document.querySelector('.back-top');
const storageKey = 'avery-sun-language';
let language = 'en';

try {
  if (localStorage.getItem(storageKey) === 'zh') language = 'zh';
} catch {
  // The current language is still available when storage is inaccessible.
}

const copy = {
  gallery: ['Gallery', '作品集'],
  individual: ['Individual Art', '单幅作品'],
  series: ['Series', '系列'],
  viewSeries: ['View series', '查看系列'],
  language: ['Language', '语言'],
  skip: ['Skip to artwork', '跳到作品'],
  top: ['Back to top ↑', '回到顶部 ↑'],
  backIndividual: ['Back to Individual Art', '返回单幅作品'],
  backSeries: ['Back to Series', '返回系列'],
  backTo: ['Back to', '返回'],
  previous: ['Previous artwork', '上一幅作品'],
  next: ['Next artwork', '下一幅作品'],
  artworkNavigation: ['Artwork navigation', '作品导航'],
  unavailable: ['Artwork image unavailable.', '暂时无法显示作品图片。'],
  missing: ['This page could not be found.', '找不到此页面。'],
};

const encode = (value) => String(value).replace(/[&<>"']/g, (symbol) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[symbol]);
const localize = (pair) => pair[language === 'zh' ? 1 : 0];
const t = (key) => localize(copy[key]);
const own = (object, key) => Object.hasOwn(object, key);
const artLink = (id, series) => series ? `#series/${series}/${id}` : `#art/${id}`;

function getRoute() {
  const fragment = window.location.hash.slice(1);
  if (!fragment || fragment === 'gallery' || fragment === 'main') return { kind: 'gallery' };
  if (fragment === 'series') return { kind: 'series' };

  const [section, id, work, ...extra] = fragment.split('/');
  if (extra.length) return { kind: 'missing' };

  if (section === 'art' && work === undefined && own(portfolio.works, id)) {
    const series = Object.keys(portfolio.series).find((key) =>
      portfolio.series[key].members.includes(id),
    );
    return { kind: 'work', id, series: portfolio.individual.includes(id) ? undefined : series };
  }
  if (section === 'series' && own(portfolio.series, id)) {
    if (work === undefined) return { kind: 'collection', id };
    if (portfolio.series[id].members.includes(work) && own(portfolio.works, work)) {
      return { kind: 'work', id: work, series: id };
    }
  }
  return { kind: 'missing' };
}

function artworkImage(id, isLarge, isEarly) {
  const work = portfolio.works[id];
  const thumbnail = !isLarge && work.thumbnail;
  const [width, height] = thumbnail || work.size || [4, 3];
  const filename = work.file || id;
  const variant = thumbnail ? `${filename}-thumb` : filename;
  const source = `assets/${encode(variant)}.webp`;
  return `<div class="art-surface">
    <img src="${source}" width="${width}" height="${height}" alt="${encode(localize(work.alt))}"
      loading="${isLarge || isEarly ? 'eager' : 'lazy'}" decoding="async">
    <span class="art-error" role="status" hidden>${t('unavailable')}</span>
  </div>`;
}

function card(id, href, title, position, story) {
  return `<li>
    <a class="art-card" href="${encode(href)}">
      ${artworkImage(id, false, position < 2)}
      <span class="art-caption">
        <span>${encode(title)}</span>
        <span class="card-arrow" aria-hidden="true">↗</span>
      </span>
    </a>
    ${story ? `<p class="art-card-story">${encode(story)}</p>` : ''}
  </li>`;
}

function workCards(ids, series) {
  return ids.map((id, position) => card(
    id,
    artLink(id, series),
    localize(portfolio.works[id].title),
    position,
    series && portfolio.works[id].context && localize(portfolio.works[id].context),
  )).join('');
}

function collectionCard(key, series, position) {
  const count = series.members.length;
  const countLabel = language === 'zh'
    ? `${count} 幅作品`
    : `${count} ${count === 1 ? 'artwork' : 'artworks'}`;
  return `<li>
    <a class="art-card collection-card" href="#series/${encode(key)}">
      <span class="collection-card-label">
        <strong>${encode(localize(series.title))}</strong>
        <span>${countLabel} <span aria-hidden="true">·</span> ${t('viewSeries')} <span aria-hidden="true">→</span></span>
      </span>
      ${artworkImage(series.cover, false, position < 2)}
    </a>
  </li>`;
}

function heading(title, intro) {
  return `<div class="section-heading">
    <h1 tabindex="-1">${encode(title)}</h1>
    ${intro ? `<p>${encode(intro)}</p>` : ''}
  </div>`;
}

function backLink(href, label) {
  return `<a class="return-link" href="${encode(href)}"><span aria-hidden="true">←</span>
    ${encode(label)}</a>`;
}

function galleryMarkup(route) {
  if (route.kind === 'gallery') {
    return `${heading(t('individual'))}<ul class="art-grid" role="list">${workCards(portfolio.individual)}</ul>`;
  }
  if (route.kind === 'series') {
    const cards = Object.entries(portfolio.series).map(([key, series], position) =>
      collectionCard(key, series, position),
    );
    return `${heading(t('series'))}<ul class="art-grid" role="list">${cards.join('')}</ul>`;
  }
  if (route.kind === 'collection') {
    const series = portfolio.series[route.id];
    return `${backLink('#series', t('backSeries'))}
      ${heading(localize(series.title), series.introduction && localize(series.introduction))}
      <ul class="art-grid series-grid" data-series="${encode(route.id)}" role="list">${workCards(series.members, route.id)}</ul>`;
  }
  return `${heading(t('missing'))}${backLink('#gallery', t('backIndividual'))}`;
}

function workMarkup(route) {
  const work = portfolio.works[route.id];
  const series = route.series && portfolio.series[route.series];
  const siblings = series ? series.members : portfolio.individual;
  const position = siblings.indexOf(route.id);
  const previous = position > 0 ? siblings[position - 1] : undefined;
  const next = position >= 0 ? siblings[position + 1] : undefined;
  const returnHref = series ? `#series/${route.series}` : '#gallery';
  const returnLabel = series ? `${t('backTo')} ${localize(series.title)}${language === 'zh' ? ' 系列' : ''}` : t('backIndividual');
  const controls = previous || next ? `<nav class="work-nav" aria-label="${t('artworkNavigation')}">
    ${previous ? `<a rel="prev" href="${artLink(previous, route.series)}"><span aria-hidden="true">←</span> ${t('previous')}</a>` : ''}
    ${next ? `<a rel="next" href="${artLink(next, route.series)}">${t('next')} <span aria-hidden="true">→</span></a>` : ''}
  </nav>` : '';
  const story = work.context;

  return `<div class="work-top">
      ${backLink(returnHref, returnLabel)}
      ${series && story ? '' : controls}
    </div>
    <figure class="large-art${story ? ' with-story' : ''}">
      ${artworkImage(route.id, true, true)}
      <figcaption>
        <h1 tabindex="-1">${encode(localize(work.title))}</h1>
        ${work.context ? `<p>${encode(localize(work.context))}</p>` : ''}
      </figcaption>
    </figure>
    ${story && controls ? `<div class="story-navigation">${controls}</div>` : ''}`;
}

let renderedRoute;

function render() {
  const route = getRoute();
  renderedRoute = route;
  const seriesActive = route.series || route.kind === 'series' || route.kind === 'collection';
  document.documentElement.lang = language === 'zh' ? 'zh-Hans' : 'en';
  document.querySelector('meta[name="description"]').content = language === 'zh'
    ? '浏览 Avery Sun 的单幅作品与作品系列。'
    : 'Explore Avery Sun’s individual artworks and series.';
  primaryNav.setAttribute('aria-label', t('gallery'));
  languageControl.setAttribute('aria-label', t('language'));
  skipLink.textContent = t('skip');
  backTop.textContent = t('top');

  for (const link of primaryNav.querySelectorAll('[data-label]')) {
    link.textContent = t(link.dataset.label);
    const active = link.dataset.label === (seriesActive ? 'series' : 'individual');
    if (active && route.kind !== 'missing') {
      const current = route.kind === 'gallery' || route.kind === 'series' ? 'page' : 'true';
      link.setAttribute('aria-current', current);
    } else {
      link.removeAttribute('aria-current');
    }
  }
  for (const button of languageControl.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  main.className = route.kind === 'work' ? 'page work-page' : 'page';
  main.innerHTML = route.kind === 'work' ? workMarkup(route) : galleryMarkup(route);

  for (const img of main.querySelectorAll('img')) {
    function showImageError() {
      img.hidden = true;
      img.nextElementSibling.hidden = false;
    }
    img.addEventListener('error', showImageError, { once: true });
    if (img.complete && img.naturalWidth === 0) showImageError();
  }
}

function showRoute() {
  const previousRoute = renderedRoute;
  render();
  if (previousRoute?.kind === 'work' &&
      (renderedRoute.kind === 'gallery' || renderedRoute.kind === 'collection')) {
    const href = artLink(previousRoute.id, previousRoute.series);
    const card = Array.from(main.querySelectorAll('.art-card')).find(link => link.hash === href);
    if (card) {
      card.focus({ preventScroll: true });
      card.scrollIntoView({ block: 'start', inline: 'nearest' });
      return;
    }
  }
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

for (const button of languageControl.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    if (language === button.dataset.language) return;
    language = button.dataset.language;
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The current language is still available when storage is inaccessible.
    }
    render();
  });
}

skipLink.addEventListener('click', (event) => {
  event.preventDefault();
  main.focus({ preventScroll: true });
  main.scrollIntoView();
});

backTop.addEventListener('click', (event) => {
  event.preventDefault();
  document.querySelector('.site-header .wordmark').focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
  if (event.key === 'Escape') {
    main.querySelector('.work-top .return-link')?.click();
    return;
  }
  const relation = { ArrowLeft: 'prev', ArrowRight: 'next' }[event.key];
  if (relation) {
    const link = main.querySelector(`a[rel="${relation}"]`);
    if (link) {
      event.preventDefault();
      link.click();
    }
  }
});

document.addEventListener('click', (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor && anchor.hash === window.location.hash && !event.defaultPrevented &&
      !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    showRoute();
  }
});

window.addEventListener('hashchange', showRoute);
render();
