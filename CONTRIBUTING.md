# Contributing

Thanks for helping. Small fixes are very welcome.

## Getting started

1. Fork the repo and clone your fork.
2. Run `npm install`, then `npm run dev`.
3. Make your change and check it in the browser.
4. Run `npm run build` and make sure it finishes without errors.
5. Open a pull request. Say what you changed and why. Add a screenshot if the change is visible.

## Good first things to work on

- A wrong or missing fact in a place note (`src/content.js`) or a tradition (`src/moments.js`)
- A building that looks wrong compared to the real one (its file in `src/parts/`, see [src/parts/README.md](src/parts/README.md), or `src/city.js` for the ordinary ones)
- A path, stair or terrace that is in the wrong place (`src/ground.js`)
- A wrong floor count, year, shopfront or street tree (`data/fixes.json`, see [DATA.md](DATA.md))
- Bugs on phones or in a particular browser

If you are not sure where something lives, open an issue and ask.

## Ground rules

- Keep pull requests small. One fix or feature per pull request.
- Keep the code style of the file you are editing. The code is written densely, with short names. Do not reformat whole files, because that makes changes hard to review.
- Add a short comment when the reason for something is not obvious.
- If you change a fact, link the source in the pull request.
- Do not edit `public/world2.json` by hand. Add your fix to `data/fixes.json` and run `python3 tools/fix.py`.
- Do not commit the `raw/` folder or other large source data. [DATA.md](DATA.md) says how to add a new source.
- Only add art or data you are allowed to share. Say where it came from and its license.

## Changing the data or the data tools

1. Run `npm run data` once to download the source data.
2. Make your change in `tools/` or `data/`.
3. Run `npm run rebuild`.
4. Commit the new `public/world2.json` with your change.

The `data` check on your pull request rebuilds the model and fails if the result is different from what you committed.

## Reporting a bug

Open an issue with:

- what you did
- what you expected
- what happened instead
- your browser and device
- a screenshot if you can, plus any errors from the browser console (F12)
- the numbers page: press `` ` `` (or open Help and choose "Numbers for a bug report"), then Copy
