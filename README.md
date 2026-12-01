# columbia-cu

[![build](https://github.com/anshhkrishna/columbia-cu/actions/workflows/build.yml/badge.svg)](https://github.com/anshhkrishna/columbia-cu/actions/workflows/build.yml)

A 3D model of Columbia University's Morningside Heights campus, built at real size. You can walk around it in your web browser.

Try it: https://columbia-cu.vercel.app

It is a static website. There is no server and no database. Everything runs in the browser.

## Run it on your computer

You need [Node.js](https://nodejs.org) version 20.19 or newer (or 22.12 or newer).

```
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

Other commands:

| command | what it does |
|---|---|
| `npm run build` | makes the finished site in `dist/` |
| `npm run preview` | serves `dist/` so you can check the build |

## Controls

| key | action |
|---|---|
| W A S D | walk |
| drag the mouse | look around |
| Shift | run |
| X | sit |
| Y | traditions |
| T | map |

On a phone, use the on-screen stick.

## How the code is laid out

Most changes only touch `src/`.

| file | what it does |
|---|---|
| `index.html` | the page, the buttons and the start screen |
| `src/main.js` | starting point: sets up the 3D view, sky, light, player, controls and the main loop |
| `src/ground.js` | hills, terraces, stairs and paths |
| `src/city.js` | ordinary buildings, made from survey data, and what the player bumps into |
| `src/landmarks.js` | hand-built fronts of Low, Butler, Hamilton and other big buildings |
| `src/mats.js` | materials (brick, stone, windows) |
| `src/crowd.js` | drawing the crowd of people |
| `src/life.js` | where people are and what they do |
| `src/moments.js` | campus traditions you can watch or join |
| `src/content.js` | names and notes for places, and the map's jump points |
| `src/style.css` | look of the buttons and panels |
| `public/` | finished data and art the app loads (see below) |
| `tools/` | scripts that made the files in `public/` |

## Coordinates

All positions are in metres.

- The model is turned 29 degrees so the street grid lines up with the axes.
- `+x` is east, `-z` is north.
- `y = 0` is College Walk, which is 42 m above sea level.
- The Alma Mater statue is near `x = 10, z = -44`.

## The data files in `public/`

| path | what it is |
|---|---|
| `public/world2.json` | buildings, roads, grass, trees and ground heights |
| `public/a/` | textures, skies, trees and the player models |
| `public/c/` | the crowd's models and animations |

You do not need to rebuild these to work on the app. They are already in the repo.

## Rebuilding the data (optional)

The scripts in `tools/` build `public/` from source data kept in a `raw/` folder. `raw/` is **not** in the repo because it is large. To rebuild, you must download the sources yourself (listed under "Where the data comes from") and put them in `raw/`.

Order of steps:

1. `npm run bake`: map data in `raw/` becomes `raw/world.json`
2. `python3 tools/gml.py`: NYC 3D model (`raw/da13.gml`) becomes `raw/gml.json`
3. `python3 tools/bake2.py`: adds ground heights and writes `public/world2.json`
4. `python3 tools/learn.py`: adds building details (floors, shopfronts, roof colour) to `public/world2.json`

Other tools:

- `tools/ortho.py` downloads aerial photos into `raw/ortho/`. `tools/warp.mjs` lines them up with the model.
- `tools/convert.mjs`, `tools/pack.mjs` and `tools/slim.mjs` make and shrink textures, trees and people. They need Playwright (`npm install playwright`) and the dev server running on port 5199 (`npm run dev -- --port 5199`). To use a specific Chrome, set `CHROME=/path/to/chrome`.

## What is real and what is guessed

Measured from real data:
- the size and shape of every building (NYC 3D building model)
- building outlines
- the campus layout (2024 aerial photo)

Guessed or made by hand:
- windows and trim, except on the landmarks
- where lamps and benches stand
- some terrace heights
- how the traditions are staged

`tools/learn.py` guesses each building's details from public records. Tested on buildings it had not seen, its average error in number of floors went from 1.19 to 0.48. The landmark fronts were modelled from geotagged Wikimedia Commons photos. The photos were used only as reference and are not in this repo.

## Where the data comes from

- City of New York: 3D building model, building footprints, PLUTO, street tree census, aerial photos
- USGS 3DEP ground heights
- OpenStreetMap contributors (ODbL)
- Microsoft Rocketbox avatars (MIT, see `public/a/ROCKETBOX_LICENSE.md`)
- ez-tree (MIT)
- Poly Haven textures and skies (CC0)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The code is under the MIT license (see `LICENSE`). Data and art from the sources above keep their own licenses.
