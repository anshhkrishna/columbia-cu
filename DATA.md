# Data

All the data behind the model is available. The finished data is in `public/`. The source data is in a [GitHub release](https://github.com/anshhkrishna/columbia-cu/releases/tag/data-2026-12-01), because it is too big for the repo.

## Get it

You need Python 3 and no extra packages. On Windows, type `python` instead of `python3`.

```
python3 tools/fetch.py          # the map data, 75 MB. Enough to rebuild the model
python3 tools/fetch.py list     # show every pack
python3 tools/fetch.py all      # everything, about 660 MB
```

Files go into `raw/`, which git ignores. Each download is checked against `data/manifest.json`.

| pack | size | what is in it |
|---|---|---|
| `geo` | 75 MB | maps, city records, ground heights, aerial photo mosaics, trimmed 3D buildings |
| `gml` | 44 MB | the full NYC 3D building model for this area (596 MB unpacked) |
| `ortho` | 10 MB | the aerial photo tiles behind the mosaics |
| `art` | 22 MB | original textures and skies |
| `people` | 506 MB | original people and animations (1.1 GB unpacked) |

Reference photos of the buildings have many authors and licenses, so they are not in the release. `python3 tools/photos.py` downloads them from Wikimedia Commons and writes a `credits.txt` with each author and license.

## Rebuild the model

```
npm run rebuild
```

This takes a few seconds and writes `public/world2.json`. If you changed nothing, `git status` shows no difference. A check on GitHub does the same rebuild on every pull request.

| step | reads | writes |
|---|---|---|
| `tools/bake.mjs` | `osm.json` `bld.geojson` `trees.json` | `raw/world.json` |
| `tools/gml.py` (only if you change it) | `da13.gml` | `raw/gml.json` |
| `tools/bake2.py` | `raw/world.json` `raw/gml.json` `dem.tif` | `public/world2.json` |
| `tools/learn.py` | `bld_big.geojson` `pluto.json` `trees_big.json` `osm.json` `oc.bmp` `oo.bmp` | `public/world2.json` |
| `tools/fix.py` | `data/fixes.json` | `public/world2.json` |

## Fix a mistake in the data

Do not edit `public/world2.json` by hand. Your edit would be lost at the next rebuild. Add an entry to `data/fixes.json` instead, then run `python3 tools/fix.py`. You do not need to download anything.

First see what the model has at a place. Use the latitude and longitude from any online map:

```
python3 tools/fix.py 40.8063 -73.9632
```

Then add your fix to the list:

```json
[
  {"kind": "building", "at": [40.8063, -73.9632], "set": {"fl": 8}, "source": "https://..."},
  {"kind": "tree-add", "at": [40.8075, -73.9620], "height": 9, "species": "lp", "source": "saw it, May 2026"},
  {"kind": "tree-remove", "at": [40.8071, -73.9618], "source": "cut down, see photo"}
]
```

The entries above only show the format. `at` is `[latitude, longitude]`. Every entry needs a `source`. A building can set:

| field | meaning |
|---|---|
| `fl` | number of floors (0 in the model means unknown) |
| `yr` | year built |
| `rt` | 1 if there are shops at street level |
| `cls` | first letter of the NYC building class |
| `rc` | roof colour, three numbers from 0 to 1 (linear red, green, blue) |

For a tree, `height` is in metres. `species` is `gk` ginkgo, `hl` honeylocust, `el` elm, `pr` pear, `ok` oak, `lp` London plane, `so` sophora, `ln` linden or `xx` other. `tree-remove` removes trees within 2 m, or within `radius` metres if you set it.

Commit both `data/fixes.json` and `public/world2.json`. If you later take an entry out, do a full `npm run rebuild` to undo it.

## What is in `public/world2.json`

Positions are metres as `[x, z]`. See "Coordinates" in the [README](README.md).

| key | what it is |
|---|---|
| `bld3` | buildings with surveyed 3D shape. `f` faces as `[type, [x,y,z,...]]` (0 roof, 1 wall), `r` outline, `y0` `y1` bottom and top, plus the fields above and `n` name, `c` 1 on the main campus |
| `ex` | newer buildings with only an outline: `r` outline, `h` height, `g` ground, plus the fields above |
| `bld` | all outlines from the city: `r`, `h`, `g`, `y` year, `n`, `c` |
| `roads` | `k` kind, `w` width, `l` line, `s` footway type, `n` name |
| `areas` | `k` kind (`g` grass, `p` pitch, `f` flowers, `v` paved), `r` outline, `park`, `n` |
| `trees` | `[x, z]` or `[x, z, height, species, shape]` |
| `pts` | points of interest: `p` position, `n` name, `k` kind |
| `hf` | ground heights: a grid `NX` by `NZ`, `ST` metres apart, starting at `X0`, `Z0`. `H` is row by row |

## Sources and licenses

Downloaded on 30 November 2026.

| file | source | license |
|---|---|---|
| `osm.json` | [OpenStreetMap](https://www.openstreetmap.org/copyright) through the Overpass API. The query is `q.txt` in the `geo` pack | ODbL 1.0 |
| `bld.geojson`, `bld_big.geojson` | NYC Open Data, [building footprints 5zhs-2jue](https://data.cityofnewyork.us/d/5zhs-2jue) | NYC Open Data terms |
| `pluto.json` | NYC Open Data, [PLUTO 64uk-42ks](https://data.cityofnewyork.us/d/64uk-42ks) | NYC Open Data terms |
| `trees.json`, `trees_big.json` | NYC Open Data, [2015 street tree census uvpi-gqnh](https://data.cityofnewyork.us/d/uvpi-gqnh) | NYC Open Data terms |
| `da13.gml`, `gml.json` | [NYC 3D Building Model](https://maps.nyc.gov/download/3dmodel/DA_WISE_GML.zip), delivery area 13 | City of New York open data |
| `ortho/`, `oc.bmp`, `oo.bmp`, `ortho_*.jpg` | City of New York 2024 orthophotos (`tools/ortho.py`, `tools/warp.mjs`) | City of New York open data |
| `dem.tif` | [USGS 3DEP](https://www.usgs.gov/3d-elevation-program) | US public domain |
| `tex/`, `hdr/` | [Poly Haven](https://polyhaven.com) | CC0 |
| `rb/` | [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) | MIT, license file in the pack |

`public/world2.json` is built partly from OpenStreetMap, so it is shared under the [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). If you reuse it, credit OpenStreetMap contributors and keep your changed version of the data open too.

## Adding a new source

1. Check that the license lets us share it.
2. Put the script that downloads or reads it in `tools/`.
3. Add a row to the table above.
4. If it is a small file (under 1 MB), put it in `data/`. If it is bigger, link it in your pull request and a maintainer will add it to a release.
