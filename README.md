# columbia-cu

[![build](https://github.com/anshhkrishna/columbia-cu/actions/workflows/build.yml/badge.svg)](https://github.com/anshhkrishna/columbia-cu/actions/workflows/build.yml)

A 3D model of Columbia University's Morningside Heights campus, built at real size. You can walk around it in your web browser.

Try it: https://columbia-cu.vercel.app

It is a static website. There is no server and no database. Everything runs in the browser.

This is an independent project. It is not affiliated with, or endorsed by, Columbia University or Barnard College.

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
| Space | jump |
| X | sit |
| Y | traditions |
| T | map |
| N | time of day |
| R | play Roar, Lion, Roar |
| V | first person |
| B | scooter |
| F | fly, and land again |
| P | save a photo |
| L | copy a link to where you are standing |
| H | hide the buttons |
| ` | numbers for a bug report |
| ? | show all keys |

On a phone, use the on-screen stick.

The address bar follows you as you walk. A link looks like `#x,z,heading,time`, for example `#10,-44,0,Dusk`, and opens the model on that spot. `x` and `z` are in metres (see Coordinates below), the heading is in degrees, and the time is `Morning`, `Afternoon`, `Dusk` or `Night`.

## Full and lighter

There are two versions of the campus. Phones, and computers with little memory or few processor cores, get the lighter one: fewer people and trees, shorter shadows, no close-up detail. Help has a button to switch, and `?quality=full` or `?quality=lite` in the address does the same.

Computers with a light graphics chip (the ones built into Intel processors, and software drawing) also start on the lighter campus.

While you walk, the page watches the frame rate. If it stays low, detail comes off a step at a time, the least noticeable first: resolution, ambient shading, then fine detail, far-off people and shadow distance. If the full campus still struggles after that, it offers the lighter one.

The page looks after itself when something goes wrong:

- A download that fails is tried again, twice.
- If the browser takes the 3D view away (phones do this when memory runs short), the page reloads on the spot where you stood.
- If the last visit stopped while loading or soon after, the next one starts with the lighter campus and says so.

Press `` ` ``, or add `?debug` to the address, for a small page of numbers: frames a second on average and in the slowest 1%, the longest freeze, triangles, draw calls, memory, and which version is running and why. Help has a button for it too. Copy it into a bug report.

## How the code is laid out

Most changes only touch `src/`.

| file | what it does |
|---|---|
| `index.html` | the page, the buttons and the start screen |
| `src/main.js` | starting point: sets up the 3D view, sky, light, player, controls and the main loop |
| `src/ground.js` | hills, terraces, stairs and paths |
| `src/city.js` | ordinary buildings, made from survey data, and what the player bumps into |
| `src/parts/` | the hand-built places, one file each: Low, Butler, Barnard Hall, the Diana Center and so on. See [src/parts/README.md](src/parts/README.md) |
| `src/kit.js` | the toolkit those files build with: shapes, classical orders, fences, lamps, walls with windows |
| `src/landmarks.js` | loads and builds every file in `src/parts/` |
| `src/mats.js` | materials (brick, stone, windows) |
| `src/crowd.js` | drawing the crowd of people |
| `src/life.js` | where people are and what they do |
| `src/moments.js` | campus traditions you can watch or join |
| `src/content.js` | names and notes for places, and the map's jump points |
| `src/health.js` | full or lighter, retries, recovery when the 3D view is lost, the numbers page |
| `src/style.css` | look of the buttons and panels |
| `public/` | finished data and art the app loads (see below) |
| `data/` | corrections made by hand, and the list of source data downloads |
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

## The source data

All the source data is public. [DATA.md](DATA.md) lists every file, where it came from, its license, and how to fix a mistake.

```
npm run data      # download the map data into raw/ (75 MB)
npm run rebuild   # rebuild public/world2.json from it
```

You need Python 3. A check on GitHub rebuilds `public/world2.json` on every pull request to make sure it matches its sources.

Other tools:

- `tools/ortho.py` downloads aerial photos into `raw/ortho/`. `tools/warp.mjs` lines them up with the model.
- `tools/late.mjs` writes `src/parts/late.json`: the collision shapes and lamps of places built after the Enter button appears (those more than 120 m from where a visit starts). Run it after changing a place's collision, lamps or size. Needs Playwright and the dev server on port 5199, like the tools below. `?all` in the address builds everything before the button.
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

`tools/learn.py` guesses each building's details from public records. Tested on buildings it had not seen, its average error in number of floors went from 1.19 to 0.48. The landmark fronts were modelled from geotagged Wikimedia Commons photos. The photos were used only as reference and are not in this repo. `tools/photos.py` downloads them with their credits.

## Where the data comes from

- City of New York: 3D building model, building footprints, PLUTO, street tree census, aerial photos
- USGS 3DEP ground heights
- OpenStreetMap contributors (ODbL)
- Microsoft Rocketbox avatars (MIT, see `public/a/ROCKETBOX_LICENSE.md`)
- ez-tree (MIT)
- Poly Haven textures and skies (CC0)

The checklists for phones, launch and speed in [CLAUDE.md](CLAUDE.md) are adapted from [Build your campus in 3D](https://github.com/fagellalex-glitch/build-your-campus-in-3d) by Alex Fagell (CC BY 4.0).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The code is under the MIT license (see `LICENSE`). Data and art from the sources above keep their own licenses. `public/world2.json` is under the ODbL because part of it comes from OpenStreetMap. See [DATA.md](DATA.md).
