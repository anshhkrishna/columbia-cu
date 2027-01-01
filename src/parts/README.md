# Parts

Every hand-built place in the model is one file in this folder: `low.js`, `butler.js`, `barnard-hall.js` and so on.
A new file here is picked up by itself. Nothing else needs editing. A file whose name starts with `_` is skipped.

Parts use the toolkit in [`../kit.js`](../kit.js). Read its comments: each helper says what it takes.

## Coordinates

Metres. `+x` is east, `-z` is north, `y` is up. `y = 0` is College Walk (42 m above sea level).
The street grid lines up with the axes: Broadway runs north-south at `x ≈ -141`, Amsterdam at `x ≈ 143`, Claremont at `x ≈ -226`.
West 116th Street is `z ≈ 6`, 120th is `z ≈ -312`, 114th is `z ≈ 168`.

Levels on the Columbia campus: College Walk `-1.1`, South Field `-2.3`, Low Plaza `0.4`, the upper campus `4.3`.
Outside the Columbia gates the ground is the surveyed terrain: `terrain(x,z)`. `groundAt(x,z).h` is the top walking surface (terrain or a slab).

A rotation `ry` turns things anticlockwise seen from above. A thing built facing `+z` (south) faces east at `ry = Math.PI/2`, north at `Math.PI`, west at `-Math.PI/2`.

## What a part can export

```js
import {box,cyl,cols,entab,lines,fence,lamps,far,fring,froof,lime,brick,glass,iron,terrain,groundAt} from '../kit.js';

// survey buildings this part builds by hand instead: a name pattern, or an [x,z] point inside the outline
export const drop=[/Milstein/,[-207,-161]];
// restyle a NAMED survey building without rebuilding it: [name pattern, kind, [r,g,b] linear, storeys, base height, arched storey (-1 none), bay width]
export const photo=[[/^Milbank/,1,[.24,.09,.065],4,4.6,-1,3.7]];
// level walking surfaces and stairs, drawn in stone with side walls. y0 at (x0 or z0), y1 at (x1 or z1); steps = number of treads
export const slabs=[{x0:-200,x1:-190,z0:-150,z1:-140,y0:2.2},{x0:-190,x1:-186,z0:-150,z1:-140,y0:2.2,y1:1.2,ax:'x',steps:6}];
// terrain edits on the 5 m height grid: [x0,z0,x1,z1,y,mode]. mode 'set' (default), 'min' (cut down to y) or 'max' (fill up to y)
export const level=[[-225,-190,-190,-135,1.2]];
// paint the ground. g is a canvas context already scaled to metres, so g.arc(x,z,r,0,7) just works.
// R(colour,x0,z0,x1,z1) fills a rectangle. poly(ring) then g.fill() fills an outline. line(pts) then g.stroke() draws a path (set g.lineWidth in metres).
// Colours: Gs grass, Br red brick pavers, Gn granite, As asphalt, Wt white paint, Cn concrete. Use only these six.
export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){R(Br,-190,-190,-178,-120)}
// the name and note shown when you walk near: [name, x, z, radius, note]. Jump points on the map: [name, x, z, facing]. Trees: [x, z, height, kind 0-3]
export const places=[['Milbank Hall',-183,-271,30,'Barnard\'s first building here, 1897.']];
export const stops=[['Barnard lawn',-170,-150,1.57]];
export const trees=[[-172,-150,12,1]];
// the geometry
export default function build(){ /* box(...), cols(...), fring(...) */ }
```

The ground mask is sharp (8 pixels a metre) for `x -312..200, z -320..190`, and coarse (2 pixels a metre) outside that.
Parts paint in file-name order, after the built-in ground. Paint only inside your own area.

## Rules that keep it fast

- Use `box`, `cyl`, `lathe`, `prism`, `tube`, `bar`, `sphere`, `add`. They are merged, so thousands of them cost little.
- For many copies of one shape (balusters, pickets, window frames, bricks of a pattern) use `inst(geometry, material, list)`. Small sets (under 3,000 triangles in all) are folded into the merged meshes for you; set `o.userData.keep = true` on the returned mesh if you need it to stay a separate object.
- Wrap small detail in `far(distance, () => { ... })` so it is hidden from far away: about 60 for things smaller than a hand, 120 for window bars and mouldings, 250 for anything smaller than a door. Leave the big shapes outside `far`.
- Reuse the materials the kit exports. Make a new one (`stone`, `plain`, `pmat`) once at the top of the file, never inside a loop.
- `stone(...)` and `plain(...)` materials are free: however many colours and settings you use, they are all drawn as one material. A `pmat(...)` with its own shader code is not, and each one costs the renderer a material switch every frame, so write one only for something the stone shader cannot do (glass, water, a lit sign).
- A piece smaller than 2 m is also hidden by its size (about 300 times its radius), whatever `far` says, and detail drawn only within 140 m casts no shadow.
- In Lite mode (phones and small machines, or `?quality=lite`) that same close-up detail, everything drawn only within 140 m, is never built at all. Anything a place needs in order to read from a distance must be bigger than about half a metre or carry a `far` above 140.
- Never move a merged piece after `end()`; the scene root and the merged meshes do not recompute their matrices each frame.
- `lines`, `sign` and `decal` each make a texture. Use them for real inscriptions and signs, not for texture.
- Things the player should bump into need `solid(...)` or `addSolid(outline, y0, y1)`. `fring` and `fblock` do it for you. Leave doorways you want people to walk through open.

## Walls with windows

`fwall`, `fring`, `froof` and `fblock` draw walls with the same window shader as the surveyed buildings: recessed windows, sashes, blinds, lit rooms at night, ivy on the brick halls.
Use them for the ordinary sides of a building, and build the special front by hand on top.
Colours passed to them are linear `[r,g,b]`: red brick is about `[.235,.10,.068]`, dark brick `[.17,.088,.07]`, limestone `[.43,.385,.305]`.

## Check your work

Take pictures of the real thing first, then of yours, and compare them. Look from eye level, from the air, and at night.

## Sculpture: keep heavy maths off the main thread

A figure modelled as a solid and then skinned (a distance field turned into a mesh) costs hundreds of milliseconds, and every
millisecond a part spends building is added to the time before "Enter campus" appears. Put that maths in `src/sculpt/<name>.js`
as a function that takes plain numbers and returns plain arrays `{P,N,C,I}` (positions, normals, optional colours, triangle
indices). It must not import three.js or the kit, because it runs on a worker thread. List it in `src/sculpt/index.js`, then in
the part:

```js
warm('lion',[[]]);                                   // optional, at the top of the file: start as soon as the file loads
sculpt('lion',[[]],([r])=>add(geo(r),bronze,x,y,z)); // inside build(): one result per argument list
```

Whatever the callback makes joins the place a moment later, under the `far()` distance in force at the call, and is in the scene
before the first frame is drawn. `college-walk-keck.js`, `uris.js` (the lion) and `east-campus-art.js` show the pattern.

## Places built after the start

A place more than 120 m from where the visit starts is built after the Enter button appears, nearest first, and shown once
its shaders are ready. Its collision shapes and lamps are needed before that (trees, people and lamplight are placed around
them), so they are read from `late.json`, a record of what each place registers while it builds.

- After changing a place's collision (`solid`, `walls`, rails, hedges), its lamps or its overall size, run `node tools/late.mjs`
  (dev server on port 5199). The dev console warns when a record no longer matches.
- A new place is not in `late.json` until the tool is run, and is built at the start until then.
- The tool leaves a place out, so it is always built at the start, when its file or a helper it imports reads what other
  places registered (`inside`, `solidAt`), uses `sculpt`, or adds `slabs` while building.
- `?all` in the address builds everything before the button.
