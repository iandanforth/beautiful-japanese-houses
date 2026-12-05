import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { houses, regions } from './data/houses.mjs';

const site = 'Beautiful Japanese Houses';
const base = (process.env.SITE_URL || 'https://iandanforth.github.io/beautiful-japanese-houses/').replace(/\/?$/, '/');
const host = 'docs';
const featured = 'katsura-imperial-villa';
const locations = JSON.parse(readFileSync('data/locations.json', 'utf8'));
const photos = existsSync('data/photos.json') ? JSON.parse(readFileSync('data/photos.json', 'utf8')) : {};
const things = Object.fromEntries(houses.map(house => [house.id, house]));
const count = houses.length;

function escape(value) {
  return String(value).replace(/[&<>"']/g, symbol => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[symbol]);
}

function write(path, value) {
  const file = join(host, path);
  mkdirSync(join(file, '..'), { recursive: true });
  writeFileSync(file, value);
}

function propertyPath(house) {
  return `houses/${house.id}/`;
}

function place(house) {
  return house.city === house.prefecture ? house.city : `${house.city}, ${house.prefecture}`;
}

function cover(house, root, { small = false, eager = false } = {}) {
  const photo = photos[house.id];
  if (!photo) {
    return `<div class="no-photo"><span lang="ja">${escape(house.japanese)}</span><span>${escape(place(house))}</span></div>`;
  }
  const src = `${root}assets/photos/${house.id}`;
  return `<img src="${src}${small ? '-card' : ''}.webp"${small || photo.width <= photo.cardWidth ? '' : ` srcset="${src}-card.webp ${photo.cardWidth}w, ${src}.webp ${photo.width}w" sizes="(max-width: 720px) calc(100vw - 34px), 1240px"`} alt="${escape(photo.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function credits(house) {
  const p = photos[house.id];
  if (!p) return '';
  return `Photo credit · <a href="${escape(p.file)}">${escape(p.creator)}</a> · <a href="${escape(p.licenseUrl)}">${escape(p.license)}</a> · resized for the web`;
}

function shell({ title, description, root, path = '', body, image, home = false }) {
  const styles = `${home ? `<link rel="stylesheet" href="${root}assets/vendor/leaflet.css">` : ''}<link rel="stylesheet" href="${root}assets/style.css">`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f8f5ee">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${escape(base + path)}">
  <meta property="og:type" content="${home ? 'website' : 'article'}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${escape(base + path)}">
  ${image ? `<meta property="og:image" content="${escape(base + 'assets/photos/' + image + '.webp')}">` : ''}
  <link rel="icon" href="${root}assets/icon.png" type="image/png">
  ${styles}
${home ? `  <script defer src="${root}assets/vendor/leaflet.js"></script>
  <script defer src="${root}assets/explore.js"></script>` : ''}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="masthead">
    <div class="wrap nav-bar">
      <a class="brand" href="${root}" ${home ? 'aria-current="page"' : ''}><span class="seal" aria-hidden="true" lang="ja">家</span><span>${site}</span></a>
      <nav aria-label="Main navigation"><a href="${root}#map">Map</a><a href="${root}#collection">Houses</a><a href="${root}#about">About</a></nav>
    </div>
  </header>
  <main id="main">${body}</main>
  <footer class="footer"><div class="wrap footer-inner">
    <a class="brand" href="${root}"><span class="seal" aria-hidden="true" lang="ja">家</span><span>${site}</span></a>
    <nav aria-label="Footer navigation"><a href="${root}#map">Map of Japan</a><a href="${root}#collection">All houses</a></nav>
  </div></footer>
</body>
</html>`;
}

function propertyCard(house) {
  return `<article class="card" data-filter-house="${house.id}">
    <a class="card-link" href="${propertyPath(house)}">
      <div class="card-media">${cover(house, './', {small:true})}</div>
      <div class="card-info">
        <p class="label card-region">${escape(place(house))}</p>
        <h3>${escape(house.name)}</h3>
        <p class="card-description">${escape(house.intro)}</p>
        <div class="card-foot"><span>${escape(house.type)}</span><span aria-hidden="true">↗</span></div>
      </div>
    </a>
  </article>`;
}

function indexPage() {
  const feature = things[featured];
  const options = regions.map(region => `<option>${region}</option>`).join('');
  const list = houses.map(house => `<li data-filter-house="${house.id}"><a class="map-house" href="${propertyPath(house)}"><span class="map-list-dot" aria-hidden="true"></span><span><strong>${escape(house.name)}</strong><small>${escape(place(house))}</small></span><span class="map-row-arrow" aria-hidden="true">↗</span></a></li>`).join('');
  const body = `
    <section class="wrap hero">
      <div class="hero-copy">
        <p class="label hero-label"><span class="red-dot"></span>${count} historic residences across Japan</p>
        <h1>Beautiful<br>Japanese<br><em>Houses</em></h1>
        <p class="hero-description">Samurai compounds, merchants’ mansions and imperial villas. Explore their gardens and architecture and meet the people who lived there.</p>
        <div class="hero-actions"><a href="#map" class="button primary">Explore the map <span aria-hidden="true">↘</span></a><a href="#collection" class="text-link">Browse houses <span aria-hidden="true">→</span></a></div>
      </div>
      <figure class="hero-figure">
        <a href="${propertyPath(feature)}" class="hero-photo" aria-label="Explore ${escape(feature.name)}">${cover(feature, './', {eager:true})}</a>
        <figcaption><a href="${propertyPath(feature)}">${escape(feature.name)} <span aria-hidden="true">↗</span></a><span>${escape(feature.city)}, Japan</span></figcaption>
      </figure>
    </section>
    <section class="atlas-band" id="map">
      <div class="wrap">
        <div class="section-heading"><h2>Map of Japan</h2><p>Select a pin or a house in the list to explore. Numbered pins open a list of nearby houses.</p></div>
        <div class="atlas">
          <div class="map-panel">
            <div id="japan-map" aria-label="Interactive map of historic houses in Japan"></div>
            <noscript><p class="map-message">Use the house links beside the map to explore the collection.</p></noscript>
            <button id="reset-map" class="map-reset" type="button" hidden>Show all Japan</button>
          </div>
          <div class="map-index">
            <div class="map-index-head">
              <label for="map-region">Region</label>
              <select id="map-region" disabled><option value="">All regions</option>${options}</select>
              <p id="map-count" class="label" aria-live="polite">${count} houses</p>
            </div>
            <ul class="map-index-list" id="map-list" aria-label="Map locations">${list}</ul>
          </div>
        </div>
      </div>
    </section>
    <section class="wrap collection" id="collection">
      <div class="section-heading"><h2>Explore the houses</h2><p>Each house has a history, architectural details and an interactive Google Maps satellite view.</p></div>
      <div class="filters" id="collection-filters" hidden>
        <div class="search-field"><label for="house-search">Find a house</label><input id="house-search" type="search" placeholder="Name, city or family"></div>
        <div><label for="house-region">Region</label><select id="house-region"><option value="">All regions</option>${options}</select></div>
        <p id="house-count" class="label" aria-live="polite">${count} houses</p>
      </div>
      <p id="no-matches" class="no-matches" hidden>No houses match your search. Try another name or region.</p>
      <div class="card-grid" id="house-grid">${houses.map(propertyCard).join('')}</div>
    </section>
    <section class="about" id="about"><div class="wrap about-inner">
      <h2>About the collection</h2>
      <div><p>Beautiful Japanese Houses documents historic residential estates and their settings, from Hokkaido to Okinawa. The collection includes large compounds and a few smaller houses whose gardens and walls tell us a great deal about how people lived.</p>
      <p>House histories and names come from public heritage records, museums and local institutions. Each profile links to its sources and credits its photograph where available. The overview map uses Natural Earth geography and house locations checked against public maps and visitor information. Satellite views are served by Google Maps.</p>
      ${photos[featured] ? `<p class="about-credit">Cover image · ${credits(feature)}</p>` : ''}</div>
    </div></section>`;
  return shell({
    title: site + ' · Historic houses, gardens & satellite views',
    description: `Explore ${count} historic Japanese houses, from Hokkaido to Okinawa. Browse the map, learn who lived there, and see each estate in Google Maps satellite imagery.`,
    root: './', body, image: photos[featured] ? featured : null, home: true
  });
}

function coordinatesText([latitude, longitude]) {
  return `${latitude.toFixed(5)}° N, ${longitude.toFixed(5)}° E`;
}

function satellite(house) {
  const center = locations[house.id].join(',');
  const zoom = ['katsura-imperial-villa', 'mori-estate'].includes(house.id) ? 17 : 18;
  const parameters = new URLSearchParams({ api: '1', map_action: 'map', center, zoom, basemap: 'satellite' });
  return {
    link: 'https://www.google.com/maps/@?' + parameters,
    iframe: 'https://www.google.com/maps/embed?origin=mfe&pb=' + encodeURIComponent(`!1m4!2m1!1s${center}!5e1!6i${zoom}`)
  };
}

function housePage(house, index) {
  const root = '../../';
  const here = propertyPath(house);
  const map = satellite(house);
  const next = houses[(index + 1) % count];
  const prev = houses[(index + count - 1) % count];
  const photo = photos[house.id];
  const sourceList = house.sources.map(([label, url]) => `<li><a href="${escape(url)}">${escape(label)} <span aria-hidden="true">↗</span></a></li>`).join('');
  const body = `
    <div class="wrap detail">
      <nav aria-label="Breadcrumb" class="breadcrumb"><a href="${root}#collection">All houses</a><span aria-hidden="true">/</span><a href="${root}?region=${encodeURIComponent(house.region)}#map">${escape(house.region)}</a></nav>
      <header class="detail-header">
        <div><p class="label detail-location"><span class="red-dot"></span>${escape(place(house))} · ${escape(house.type)}</p>
        <h1>${escape(house.name)}</h1>
        <p class="japanese-name" lang="ja">${escape(house.japanese)}</p>
        <p class="detail-intro">${escape(house.intro)}</p>
        <a class="button primary" href="#satellite">See it from above <span aria-hidden="true">↘</span></a></div>
        <dl class="facts"><div><dt>Built</dt><dd>${escape(house.date)}</dd></div><div><dt>Historic occupants or patrons</dt><dd>${escape(house.people)}</dd></div><div><dt>Today</dt><dd>${escape(house.use)}</dd></div></dl>
      </header>
      ${photo ? `<figure class="detail-figure">${cover(house, root, {eager:true})}<figcaption>${credits(house)}</figcaption></figure>` : ''}
      <div class="detail-reading">
        <section><h2>House history</h2><p>${escape(house.history)}</p></section>
        <section><h2>Architecture and grounds</h2><p>${escape(house.architecture)}</p></section>
      </div>
      <section class="satellite" id="satellite">
        <div class="section-heading"><div><h2>From above</h2><p class="coordinates">${coordinatesText(locations[house.id])}</p></div><a class="button outline" href="${escape(map.link)}" target="_blank" rel="noopener">Open Google Maps <span aria-hidden="true">↗</span></a></div>
        <iframe title="Satellite view of ${escape(house.name)} in Google Maps" src="${escape(map.iframe)}" referrerpolicy="strict-origin-when-cross-origin" loading="lazy" allowfullscreen></iframe>
      </section>
      <section class="sources"><h2>Sources and visitor information</h2><ul>${sourceList}</ul></section>
      <nav class="house-nav" aria-label="More houses">
        <a href="${root + propertyPath(prev)}"><small>← Previous house</small><strong>${escape(prev.name)}</strong></a>
        <a href="${root + propertyPath(next)}"><small>Next house →</small><strong>${escape(next.name)}</strong></a>
      </nav>
    </div>`;
  return shell({ title: house.name + ' · ' + site, description: house.intro, root, path: here, body, image: photo ? house.id : null });
}

const ids = new Set();
for (const house of houses) {
  const point = locations[house.id];
  if (ids.has(house.id) || !regions.includes(house.region) || !point || point.length !== 2 || !point.every(Number.isFinite) || !house.sources.length) {
    throw new Error(`Missing or invalid data for ${house.id}`);
  }
  if (photos[house.id] && !['.webp', '-card.webp'].every(suffix => existsSync(`assets/photos/${house.id}${suffix}`))) {
    throw new Error(`Missing photo files for ${house.id}`);
  }
  ids.add(house.id);
}

mkdirSync(host, {recursive:true});
cpSync('assets', join(host,'assets'), {recursive:true});
write('index.html', indexPage());
write('.nojekyll', '');
houses.forEach((house, i) => write(propertyPath(house) + 'index.html', housePage(house, i)));
write('assets/houses.json', JSON.stringify(houses.map(house => ({
  id: house.id, name: house.name, japanese: house.japanese, place: place(house), region: house.region,
  search: [house.name, house.japanese, place(house), house.prefecture, house.region, house.type, house.people, house.date].join(' '),
  position: locations[house.id], url: propertyPath(house)
}))));
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  ['', ...houses.map(propertyPath)].map(path => `  <url><loc>${escape(base + path)}</loc></url>`).join('\n') + '\n</urlset>\n');
console.log(`Built ${count} house profiles and the overview in ${host}/.`);
