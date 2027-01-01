# Columbia in 3D: working rules

For coding agents (Claude Code reads this file; for Codex, copy it to `AGENTS.md`). People should start with [README.md](README.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

Priority when goals conflict: looks like the real place > right position and size > light and materials > surroundings > speed > coverage.

## Rules

- Look at every render and compare it with photos of the real place. Code that runs is not evidence that it looks right.
- Don't invent details. Say whether a measurement is surveyed (NYC 3D model, PLUTO, USGS), read from a photo, or estimated. A side with no photo stays plain.
- Every building gets its own front. Don't copy another building's windows, doors or layout.
- Shop signs in plain lettering, no logos. If a shop's current name can't be confirmed, leave the sign blank.
- Never claim a test, download or comparison that didn't happen. Say what was not tested.
- Ask "what are the ten things that look most fake here?", not "is it good?".
- Fails twice: change the approach and say why.
- Commit or push only when asked. Never publish. The live site builds from `main`.
- Keep the style of the file you edit (`src/main.js`, `src/kit.js` and the parts are dense, with short names). Don't reformat.

## Sources

- Nothing from Google or Apple maps: no imagery, tiles or 3D models.
- Photos are for looking and measuring only. They do not ship unless their license allows it.
- Only art and data that may be shared. Every source, with its license, goes in [DATA.md](DATA.md).
- No university or business logos or seals.
- The start screen and Credits say the project is independent and not affiliated with Columbia University or Barnard College. Keep both.

## Coordinates

- Metres. `+x` east, `-z` north, `y` up. `y = 0` is College Walk, 42 m above sea level.
- The model is turned 29 degrees so the street grid lines up with the axes. Alma Mater is near `x = 10, z = -44`.
- Levels, street positions and the parts toolkit: [src/parts/README.md](src/parts/README.md).

## Speed

- Measure before fixing. In this app the frame is limited by the processor, not by pixels: profile the script first.
- Use the numbers page (`` ` `` or `?debug`): average, slowest 1%, longest freeze, triangles, draw calls. A good average can still stutter.
- Test a first visit as well as a repeat: empty cache, a tradition or a place never seen before.
- Keep measurement runs short and few. One heavy job at a time, never two browsers timing frames at once.
- A headless or simulated phone is not proof. Say so when a change was not tried on a real phone.
- Nothing may appear, vanish or change colour in view. Slightly less detail all the time beats a visible switch.
- Lower resolution, fog, blur or missing objects don't count as a speed fix.

Targets, full quality on a recent laptop: 60 frames a second on average, 45 in the slowest 1%, no freeze over 0.1 s, the Enter button within 10 s on a 25 Mbit/s connection.

## Before a release

1. `npm run build`, then check that exact `dist/` with `npm run preview`.
2. Search `dist/` for things that should not be public: reference photos, notes, keys, emails, file paths from this computer.
3. Start screen: controls, credits and the not-affiliated line are visible. No console errors by day and at Night.
4. Try it on a phone, on cellular, from the app the link will be posted in.
5. Know how to go back: the previous deployment in Vercel.

## Commands

- Run: `npm install`, then `npm run dev`
- Build: `npm run build`. Check the build: `npm run preview`
- Rebuild the survey data: `npm run data`, then `npm run rebuild` (needs Python 3)

These rules are adapted from [Build your campus in 3D](https://github.com/fagellalex-glitch/build-your-campus-in-3d) by Alex Fagell, CC BY 4.0, changed to fit this project.
