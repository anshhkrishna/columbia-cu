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
- The main checkout `/Users/anshkrishna/.paradev/projects/columbia-cu` (branch main) has uncommitted work from a separate Codex session plus an older copy of the parts system. Do not overwrite it; merge into it at the end.

## Status at pause
- First build done, critic pass owed: barnard-hall, barnard-milbank, barnard-diana, barnard-altschul, barnard-milstein, barnard-lawn, barnard-brooks-hewitt, barnard-sulzberger, barnard-gates, barnard-streets, low, butler, south-field, teachers-college (Codex).
- Builder interrupted partway (file holds partial work): college-walk, hamilton, lerner-pulitzer, kent-philosophy, st-pauls, avery-schermerhorn, dodge-earl, havemeyer-math.
- Not started: uris, pupin-plaza, mudd, east-campus, broadway, amsterdam, st-john, riverside (Codex's share), then barnard-life (people at Barnard, owns src/life.js) and city-facades (owns src/city.js and only the facade function in src/mats.js).

## To continue
1. Keep the laptop awake: `caffeinate -ims` (plugged in, lid open).
2. In Claude Code, opened in `/Users/anshkrishna/.paradev/projects/columbia-cu`, say: "Continue the hyperreal rebuild: read .claude/hyperreal-tools/RESUME.md, then run the workflow in .claude/hyperreal-tools/workflow-resume.js and Codex's share with .claude/hyperreal-tools/codex/run-all.sh". Claude runs the first with the Workflow tool (`scriptPath`) and the second as a background shell command.
   - Without Codex: set `CODEX = []` in workflow-resume.js and add 'teachers-college' to `BUILT`.
   - After a partial run, move finished keys into `BUILT` in workflow-resume.js (save their reports to reports/<key>.build.json) so they are not rebuilt.
3. Expect roughly 4 to 5 hours with Codex taking its share, 6 to 7 without.

## After the agents finish
- Read every report's unfinished / remaining / requests lists; take a screenshot tour (eye level, aerial, plan, Night) and fix or re-dispatch weak places.
- Performance: shader programs rose from 274 to about 770 and the Barnard aerial view went from about 16.5 to 19 ms/frame. Share materials across parts and re-measure on a quiet machine.
- Known defect: a dark blob floats above the Teachers College entrance on West 120th Street.
- Run `npm run build` in the worktree (not yet run with the parts system). Consider `import.meta.glob(..., {eager:true})` in src/parts/index.js for production.
- Merge into the main checkout without reverting the other session's edits: bring src/kit.js, src/parts/, and the worktree's changes to city.js, ground.js, landmarks.js, life.js; in mats.js only the facade function; in main.js only three edits (import loadParts, `await loadParts()` before initTerrain, `tick.push(buildLandmarks(scene,cam))`).
- Still to do: add Barnard to the big map (720x1020 canvas in main.js); update README/CONTRIBUTING for the parts system; delete RESUME.md from the branch root before merging.
- The other session's src/vegetation.js names a GLSL parameter `patch` (reserved word); the ground shader in the main checkout fails to compile until it is renamed.
- Commit or push only when the owner asks.
