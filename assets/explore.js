'use strict';

const select = id => document.getElementById(id);

async function getData(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Could not load ${path}.`);
  return response.json();
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim();
}

function setupCollection(houses) {
  const search = select('house-search');
  const region = select('house-region');
  const count = select('house-count');
  const cards = new Map([...select('house-grid').querySelectorAll('[data-filter-house]')]
    .map(card => [card.dataset.filterHouse, card]));

  function update() {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    for (const house of houses) {
      const searchable = normalize(house.search);
      const found = (!region.value || region.value === house.region) &&
        terms.every(term => searchable.includes(term));
      cards.get(house.id).hidden = !found;
      if (found) matches += 1;
    }
    count.textContent = `${matches} ${matches === 1 ? 'house' : 'houses'}`;
    select('no-matches').hidden = matches > 0;
  }

  search.addEventListener('input', update);
  region.addEventListener('change', update);
  select('collection-filters').hidden = false;
  update();
}

function clusterHouses(map, houses) {
  const groups = [];
  for (const house of houses) {
    const location = map.project(house.position);
    const nearby = groups.find(group => group.pixel.distanceTo(location) < 23);
    if (nearby) {
      const size = nearby.houses.length;
      nearby.pixel = nearby.pixel.multiplyBy(size).add(location).divideBy(size + 1);
      nearby.houses.push(house);
    } else {
      groups.push({pixel: location, houses: [house]});
    }
  }
  return groups;
}

function houseLinks(houses) {
  const list = document.createElement('ul');
  for (const house of houses) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = house.url;
    link.textContent = house.name;
    item.append(link);
    list.append(item);
  }
  return list;
}

function setupMap(houses, coastline) {
  const map = L.map('japan-map', {
    zoomSnap: 0.25,
    minZoom: 3,
    maxZoom: 13,
    scrollWheelZoom: false,
    preferCanvas: true,
    maxBounds: [[17, 109], [55, 159]]
  });
  const nationalView = [[24.5, 126.1], [45.8, 145.8]];
  const region = select('map-region');
  const count = select('map-count');
  const reset = select('reset-map');
  const list = select('map-list');
  const listItems = [...list.querySelectorAll('[data-filter-house]')];
  const markers = L.layerGroup().addTo(map);
  let visible = houses;

  map.attributionControl.addAttribution('<a href="https://www.naturalearthdata.com/">Natural Earth</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>');
  L.geoJSON(coastline, {
    interactive: false,
    style: ({properties}) => properties.japan ?
      {color:'#7d9581', fillColor:'#b5c6ad', weight:1, fillOpacity:1} :
      {color:'#b2c0b2', fillColor:'#d6dbcd', weight:1, fillOpacity:1}
  }).addTo(map);

  const nameLabels = [
    [43.9, 143, 'Hokkaido'], [37.9, 141.8, 'Honshu'],
    [33.3, 134.5, 'Shikoku'], [31.6, 130.0, 'Kyushu'], [25.6, 127.8, 'Okinawa']
  ];
  for (const [lat, lon, label] of nameLabels) {
    L.marker([lat, lon], {interactive:false, keyboard:false, icon:L.divIcon({
      className:'map-label', html:label, iconSize:[85,14], iconAnchor:[36,7]
    })}).addTo(map);
  }

  function drawPins() {
    markers.clearLayers();
    for (const group of clusterHouses(map, visible)) {
      const grouped = group.houses.length > 1;
      const house = group.houses[0];
      const size = grouped ? 29 : 19;
      const point = grouped ? map.unproject(group.pixel) : house.position;
      const label = grouped ? `${group.houses.length} nearby houses` : house.name;
      const marker = L.marker(point, {
        title:label, alt:label, riseOnHover:true,
        icon:L.divIcon({
          className:'atlas-pin', html:grouped ? String(group.houses.length) : '',
          iconSize:[size,size], iconAnchor:[size/2,size/2]
        })
      }).addTo(markers);
      marker.getElement().setAttribute('aria-label', label);
      if (grouped) {
        marker.bindPopup(houseLinks(group.houses), {maxWidth:240});
        marker.on('popupopen', ({popup}) => popup.getElement().querySelector('a')?.focus());
      } else {
        marker.on('click', () => window.location.assign(house.url));
      }
    }
  }

  function update() {
    visible = houses.filter(house => !region.value || house.region === region.value);
    const visibleIds = new Set(visible.map(house => house.id));
    for (const item of listItems) item.hidden = !visibleIds.has(item.dataset.filterHouse);
    count.textContent = `${visible.length} ${visible.length === 1 ? 'house' : 'houses'}`;
    list.scrollTop = 0;
    const bounds = region.value ? visible.map(house => house.position) : nationalView;
    map.fitBounds(bounds, {padding:[30,30], maxZoom:region.value ? 10 : 6, animate:false});
    drawPins();
  }

  region.disabled = false;
  reset.hidden = false;
  region.value = new URLSearchParams(window.location.search).get('region') || '';
  if (region.selectedIndex < 0) region.value = '';
  region.addEventListener('change', update);
  reset.addEventListener('click', () => {
    region.value = '';
    update();
  });
  update();
  map.on('zoomend', drawPins);
}

async function start() {
  const houses = await getData('assets/houses.json');
  setupCollection(houses);
  setupMap(houses, await getData('assets/japan.json'));
}

start().catch(error => {
  console.error(error);
  const panel = select('japan-map');
  if (!panel.querySelector('.leaflet-pane')) {
    const note = document.createElement('p');
    note.className = 'map-message';
    note.textContent = 'The map could not load. You can still open every house from the location list.';
    panel.append(note);
  }
});
