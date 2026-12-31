# Resuming the hyper-realistic Columbia + Barnard rebuild

Written 2026-12-29 23:55, when the run was paused. Everything needed to continue is on disk; no chat history is required.

## The request
"make the columbia campus much more realistic and add a lot more barnard to this. make it hyper realistic. every single detail. break into sub agents for all tiny parts. run good orch". Later: hand about a third of the work to Codex (approved after a good trial on Teachers College).

## Where things are
- Code: git worktree `/Users/anshkrishna/.paradev/projects/columbia-cu/.claude/worktrees/hyperreal`, branch `hyperreal`, all committed locally (not pushed). Each place is one file in `src/parts/` built with `src/kit.js`; authoring guide in `src/parts/README.md`.
- This folder (`/Users/anshkrishna/.paradev/projects/columbia-cu/.claude/hyperreal-tools`, git-ignored via .git/info/exclude):
  - `workflow-resume.js`: the Claude Code Workflow script, already set up to skip finished builds.
  - `codex/run-all.sh`: Codex's share (re-runnable; finished steps are skipped).
  - `shot/`: tools the agents use. `shot.mjs` screenshots, `ortho.sh` 2024 aerial crops, `bld.py` survey lookup, `ref.py` Wikimedia reference photos. `shot/out/<place>/` holds every agent's screenshots and reference photos so far.
  - `reports/`: each finished builder's report (what it built, what it admits is unfinished).
- The main checkout `/Users/anshkrishna/.paradev/projects/columbia-cu` (branch main, commit d7d9db6 by the separate Codex session) is untouched and already merged INTO hyperreal. Landing the work is a merge of hyperreal into main, when the owner asks.

## Status (updated 2026-12-30 05:15)
- DONE, build plus independent critic pass, all on Claude Opus: every place. The ten barnard-* parts, low, butler, south-field, college-walk, hamilton, lerner-pulitzer, kent-philosophy, st-pauls, avery-schermerhorn, dodge-earl, havemeyer-math, uris, pupin-plaza, mudd, east-campus, broadway, amsterdam, st-john, riverside, teachers-college; plus city-facades (ordinary buildings) and barnard-life (people at Barnard). Reports: reports/<key>.build.json and .fix.json.
- Codex built Teachers College and 13 minutes of uris/pupin-plaza/east-campus, then hit its usage limit twice (codex/driver.log); Claude agents finished its share. codex/run-all.sh is no longer needed.
- DONE: two rounds of cross-file requests (reports/requests.txt, reports/requests-round2.txt) by integration agents: ground and terraces, main scene (hedges, lamps, night lamp pools, big map with Barnard, herringbone paving), people and statues, seams between parts, avenue lamps and parked cars, lawns north of Low.
- Codex's main (d7d9db6) is merged into hyperreal (commit 8c5f6c0).
- Performance, measured 04:30 on a quiet machine at 1280x800: real frame pacing 16.4 to 16.9 ms (60 fps) in seven of eight test views, 18.6 ms in the Barnard aerial. What fixed it, in order: one table-driven material for stone()/plain(); indexed merging; scene root no longer forces matrix updates (kit.js begin); merge cells sized to the place (kit.js end); grid lookup in groundAt (ground.js); one-walk N8AO transparency pass (fastAO in main.js). Tools: shot/pv.sh (uncapped render ms), shot/prof.mjs (per-frame JS profile with callers), shot/shot.mjs (prints real ms/frame).
- Production build: `npm run build` passes, and the built site was loaded in Chrome through `vite preview` (CU_PREVIEW=1 node shot/shot.mjs ...), day and Night, with no console errors.
- Revson Plaza, the Amsterdam bridge and the Kent stair now share one level (y 6.43); the real Dodge Fitness Center entrance is on the sunken lane. Open doubt: the bridge has about 5.8 m of clearance where the sign says 14'-8" (4.47 m).
- Lite mode (?quality=lite, phones): loads with every place and no errors; close-up detail (draw distance 140 m or less) is not built, which halves geometry memory (319 MB -> 171 MB). NOT tested on a real phone.

## Start-up time (2026-12-30, after the overnight run)

Time from opening the page to the "Enter campus" button, headless Chrome at 1280x800 on this Mac, warm dev server:
`main` 4.75 s; `hyperreal` 11.5 s before this work, about 6.0 s after (production build about 5.9 s).

What changed: shaders are compiled once, for the composer's buffer, instead of twice (490 programs down to 314); the three
sculpted statue groups are modelled on worker threads (`src/sculpt/`, `kit.sculpt()`); the kit's merge loop works straight on
the arrays; the campus is built while textures download; shaders link while the crowd is made. Geometry was compared place by
place against the build from before (vertex, normal and colour sums identical).

Not done, on purpose: building far-away places after the button appears. The welcome screen shows the whole campus live behind
the button, so they would pop in, and almost every place registers collision, lamps or decks while it builds, which the trees,
the crowd and the night lamp map read at start-up. The remaining 1.3 s over `main` is the 2.1 s it takes to build the places.

Measuring tools: `boot/` in the tools folder (`stages.mjs` times each boot stage, `sub.mjs` profiles one, `geo.mjs` checksums every place, `progs.mjs` counts shader programs); `shot/prof.mjs` profiles a running frame.

## Not done
- New territory nobody owns: Morningside Drive east of x=300 and the park wall; Jewish Theological Seminary and Manhattan School of Music north of z=-470; the Riverside overlook pavilion near (-425,-545); the strip east of St. John the Divine (x 345..366, z 295..372).
- The shared campus lamp is still the plain globe; photographs show a ribbed acorn lantern (uris.js has one in acorns()).
- Each report's `remaining` list is the honest per-place backlog.
- Delete RESUME.md from the branch root before merging into main.
- Commit or push only when the owner asks. Nothing after commit 2ea0971 is on GitHub.
