# Beautiful Japanese Houses

A public field guide to 23 historic Japanese residential estates, with a country overview, searchable catalog, individually sourced histories, and satellite imagery served by Google Maps.

## Build and preview

Requires Node.js 18 or newer. Run from the project directory.

```sh
node build.mjs
python3 -m http.server 8000 --directory docs
```

Open http://localhost:8000. GitHub Pages serves the generated `docs/` directory from the `main` branch. After editing the source, rebuild and commit the updated output. Set `SITE_URL` when building for a different hostname so canonical links and the sitemap match the deployed address.

## Research and assets

- `data/houses.mjs` contains the house histories, period labels, known occupants or patrons, and links to sources.
- `data/locations.json` contains coordinates of the building or estate center, checked against public maps and operator information.
- `data/photos.json` records image sources, creators and licenses. Resized photo copies are under `assets/photos/`.
- The map uses Leaflet 1.9.4 and a simplified extract of Natural Earth’s public-domain 1:10m country geography. Some location coordinates come from OpenStreetMap contributors.
- The site embeds Google Maps on each house profile and links directly to the corresponding satellite view.
