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

## Status (updated 2026-12-30 02:50)
- DONE, build and independent critic pass (Claude, Opus): all ten barnard-* parts, low, butler, south-field, college-walk, hamilton, lerner-pulitzer, kent-philosophy, st-pauls, avery-schermerhorn, dodge-earl, havemeyer-math; plus city-facades (ordinary buildings) and barnard-life (people at Barnard). Reports: reports/<key>.fix.json and .build.json. Every cross-file request they left: reports/requests.txt.
- RUNNING when this was written: Codex's share via codex/run-all.sh (uris, pupin-plaza, mudd, east-campus, broadway, amsterdam, st-john, riverside builds + critics, teachers-college critic). Codex hit its usage limit at 00:05 and was restarted at 02:31; check codex/driver.log. Anything it did not finish has no reports/<key>.fix.txt: re-run run-all.sh, or give those places to Claude agents (workflow-resume.js with CODEX=[] and BUILT extended to every finished key).
- RUNNING when this was written: four integration agents acting on reports/requests.txt, briefed by integration-brief.md: int-ground (ground.js, city.js), int-main (main.js, landmarks.js, ground shader, big map incl. Barnard, night lamp pools), int-life (life.js, crowd.js, moments.js, content.js), int-parts (seams between Barnard parts). If the session died, look at `git status` in the worktree: uncommitted edits to those files are their partial work; check `node --check` and a few screenshots, then commit or re-run the agent from its brief.
- Codex's main (d7d9db6) is merged into hyperreal (commit 8c5f6c0): main.js, mats.js, crowd.js, vegetation, snow, explore panel, Lite mode are all in. `npm run build` passes.
- Kit performance work done (commit affa62c): one table-driven material for all stone()/plain() surfaces, indexed merging, small instanced sets folded into merged meshes, draw distance tied to piece size (URL knobs ?af= ?fk= ?sh= in kit.js). Parts still cost about 5 ms a frame over the no-parts baseline (18 ms -> 23 ms uncapped at 1280x800); measure with shot/pv.sh and shot/px.sh on a quiet machine. Remaining cost is geometry: about 8.5M triangles in parts, 4.9M of them instanced (vegetation, railings).

## After the agents finish
- Read every report's unfinished / remaining / requests lists; take a screenshot tour (eye level, aerial, plan, Night) and fix or re-dispatch weak places.
- Performance: shader programs rose from 274 to about 770 and the Barnard aerial view went from about 16.5 to 19 ms/frame. Share materials across parts and re-measure on a quiet machine.
- The dark shape seen in upward eye-level screenshots was the player's own avatar (fixed in shot.mjs), not a model defect.
- `npm run build` passes (50 part chunks). Check the built site with `npx vite preview`. Consider `import.meta.glob(..., {eager:true})` in src/parts/index.js for production.
- Merge into the main checkout without reverting the other session's edits: bring src/kit.js, src/parts/, and the worktree's changes to city.js, ground.js, landmarks.js, life.js; in mats.js only the facade function; in main.js only three edits (import loadParts, `await loadParts()` before initTerrain, `tick.push(buildLandmarks(scene,cam))`).
- Still to do: add Barnard to the big map (720x1020 canvas in main.js); update README/CONTRIBUTING for the parts system; delete RESUME.md from the branch root before merging.
- The other session's src/vegetation.js names a GLSL parameter `patch` (reserved word); the ground shader in the main checkout fails to compile until it is renamed.
- Commit or push only when the owner asks.
