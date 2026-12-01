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
- A building that looks wrong compared to the real one (`src/landmarks.js` or `src/city.js`)
- A path, stair or terrace that is in the wrong place (`src/ground.js`)
- Bugs on phones or in a particular browser

If you are not sure where something lives, open an issue and ask.

## Ground rules

- Keep pull requests small. One fix or feature per pull request.
- Keep the code style of the file you are editing. The code is written densely, with short names. Do not reformat whole files, because that makes changes hard to review.
- Add a short comment when the reason for something is not obvious.
- If you change a fact, link the source in the pull request.
- Do not commit the `raw/` folder or other large source data.
- Only add art or data you are allowed to share. Say where it came from and its license.

## Reporting a bug

Open an issue with:

- what you did
- what you expected
- what happened instead
- your browser and device
- a screenshot if you can, plus any errors from the browser console (F12)
