# morningside

unofficial walkable 1:1 model of columbia's morningside heights campus. runs in the browser, no backend.

| part | stack |
|---|---|
| renderer | three.js, webgl2, postprocessing, n8ao |
| build | vite, javascript |
| data tools | python, node, playwright |
| hosting | vercel static |

```
npm install && npm run dev
```

| file | does |
|---|---|
| `src/ground.js` | terraces, stairs, terrain, surface mask |
| `src/mats.js` | pbr materials, parallax windows |
| `src/city.js` | surveyed buildings, mansards, collision |
| `src/landmarks.js` | low, butler, hamilton and other hand modelled fronts |
| `src/crowd.js` | gpu skinned crowd, ik seating |
| `src/life.js`, `src/moments.js` | daily life, traditions |
| `tools/` | rebuilds `public/` from `raw/` (not committed) |

`tools/learn.py` fits each building from records: storeys (pluto, openstreetmap), shopfronts, year, roof colour sampled from the 2024 orthophoto, street tree species and trunk size. held out storey count error 1.19 to 0.48. campus fronts follow geotagged wikimedia commons photos (used as reference only, not included).

what is measured: building massing (nyc 3d model), footprints, campus layout (2024 orthophoto). what is guessed: windows and trim outside the landmarks, lamp and bench positions, some terrace heights, staging of the traditions.

sources: city of new york 3d building model, footprints, pluto, tree census and orthophotos. usgs 3dep. openstreetmap contributors (odbl). microsoft rocketbox avatars (mit, `public/a/ROCKETBOX_LICENSE.md`). ez-tree (mit). poly haven textures and skies (cc0). not affiliated with columbia university.
