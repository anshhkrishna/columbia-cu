// Keeps a visit going when something goes wrong, and says what happened.
//  - chooseQuality() picks the full or the lighter campus and remembers why
//  - a download that fails is tried again, twice
//  - guardView() brings the visitor back to the same spot if the browser drops the 3D view
//  - createMeter() is a hidden page of numbers for bug reports (press ` or add ?debug to the address)
import './health.css';

const read = (box, key) => { try { return window[box].getItem(key); } catch { return null; } };
const write = (box, key, value) => {
  try { value === null ? window[box].removeItem(key) : window[box].setItem(key, value); } catch { /* storage is blocked */ }
};
const params = new URLSearchParams(location.search);

// what went wrong during this visit, for the numbers page
export const log = { retried: 0, failed: [], lost: 0 };

// Apps such as Instagram open links in a small browser of their own, with less memory than Safari or Chrome.
export const inApp = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Snapchat|LinkedInApp|Line\/|MicroMessenger|Twitter/i.test(navigator.userAgent);

// A visit marks itself alive while it is on screen, and clears the mark when it is hidden or closed, or after a minute
// and a half: running out of memory happens while loading or soon after, and a browser quit later on is not a crash.
// A mark that is still there at the next start means the page died.
// The mark is kept twice. The one for this tab survives the browser reloading a crashed tab. The shared one, refreshed
// every two seconds, covers a link opened again from scratch; only a stale one counts, so a second window is not a crash.
const TAB = 'cu.alive', SHARED = 'cu.beat', LOST = 'cu.lost';
function diedLastTime() {
  const now = Date.now(), beat = now - (+read('localStorage', SHARED) || 0);
  const died = read('sessionStorage', TAB) === '1' || (beat > 8000 && beat < 30 * 60000);
  let settled = false;
  const alive = on => {
    on = on && !settled;
    write('sessionStorage', TAB, on ? '1' : null);
    write('localStorage', SHARED, on ? String(Date.now()) : null);
  };
  alive(!document.hidden);
  const beatT = setInterval(() => { if (!document.hidden) write('localStorage', SHARED, String(Date.now())); }, 2000);
  setTimeout(() => { settled = true; clearInterval(beatT); alive(false); }, 90000);
  addEventListener('visibilitychange', () => alive(!document.hidden));
  addEventListener('pagehide', () => alive(false));
  addEventListener('pageshow', e => { if (e.persisted) alive(true); });
  return died;
}

// The name of the graphics chip, read from a throwaway canvas. Software drawing, the chips built into Intel processors
// and phone chips cannot keep up with the full campus; they start on the lighter one, and Help can switch.
export const chip = (() => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return '';
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return name;
  } catch { return ''; }
})();
const lightChip = /SwiftShader|llvmpipe|Software|Basic Render|Mali|Adreno|PowerVR/i.test(chip) || (/Intel/i.test(chip) && !/Arc/i.test(chip));

// Full or lighter, and why. `note` is set when the visitor should be told.
// ?quality=lite and ?quality=full choose by hand, but a visit that died last time starts lighter whatever the address says.
export function chooseQuality(coarse) {
  const asked = params.get('quality'), nav = navigator;
  const died = diedLastTime(), lost = Date.now() - (+read('sessionStorage', LOST) || 0) < 120000;
  let why = '', note = '';
  if (lost) {
    why = 'the browser dropped the 3D view';
    note = 'The browser dropped the 3D view. This is the lighter campus, back where you stood.';
  } else if (died) {
    why = 'the last visit stopped unexpectedly';
    note = 'The last visit stopped unexpectedly, so this is the lighter campus.';
  } else if (asked === 'lite') why = 'chosen by hand';
  else if (asked === 'full') why = '';
  else if (coarse) why = 'touch screen';
  else if (nav.connection?.saveData) why = 'data saver is on';
  else if (nav.deviceMemory <= 4) why = 'this device reports 4 GB of memory or less';
  else if (nav.hardwareConcurrency <= 4) why = 'four processor cores or fewer';
  else if (lightChip) why = 'a light graphics chip';
  if (!note && inApp) note = 'This is an app’s built-in browser. If it stutters or stops, open the page in Safari or Chrome.';
  return { lite: !!why, why, note };
}

// ---- downloads: a dropped connection or a server error is tried again after half a second, then after a second and a half
const plain = window.fetch.bind(window);
const ahead = new Map(), full = url => new URL(url, location.href).href;
window.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url || String(input);
  // a download that startAhead() already began is handed over, once
  const begun = !init && ahead.get(full(url));
  if (begun) { ahead.delete(full(url)); return begun; }
  const once = init?.method && init.method !== 'GET';
  for (let n = 0; ; n++) {
    const last = once || n === 2;
    try {
      const r = await plain(input, init);
      if (r.status < 500 && r.status !== 429) return r;
      if (last) { log.failed.push(url + ' (' + r.status + ')'); return r; }
    } catch (e) {
      if (last || init?.signal?.aborted) { log.failed.push(url); throw e; }
    }
    log.retried++;
    await new Promise(r => setTimeout(r, 500 * 3 ** n));
  }
};

// ---- downloads, all at once. The trees, the people and the walker are only asked for once the campus is built, seconds
// in, so on an ordinary connection the line sat idle and then the page sat waiting. Everything the start needs is asked
// for straight away here; the loaders pick up these same downloads when they get to them.
// The lists must match what the loaders ask for: mats.js and main.js (trees, walker), crowd.js (people).
export function startAhead(lite, walker) {
  const people = lite ? [0, 2, 4, 7, 9, 12, 13, 17, 20, 21] : Array.from({ length: 22 }, (_, i) => i);
  const packs = typeof DecompressionStream !== 'undefined';
  const files = ['c/rigs.json', 'c/m.json', 'c/f.json', `a/p${walker}.glb`];
  if (packs) files.push('c/m.bin.pack', 'c/f.bin.pack', ...[0, 1, 2, 3].map(k => `a/tree${k}.pack`), ...people.map(i => `c/c${i}.bin.pack`));
  for (const url of files) {
    const going = window.fetch(url, { priority: 'low' });
    going.catch(() => { /* the loader that takes it over reports the failure */ });
    ahead.set(full(url), going);
  }
  // pictures: the browser shares one download between two images with the same address and the same cross-origin setting
  const pictures = [...[0, 1, 2, 3].flatMap(k => [`a/bark${k}.jpg`, `a/leaf${k}.webp`]), ...people.map(i => `c/c${i}.webp`)];
  startAhead.held = pictures.map(url => { const image = new Image(); image.crossOrigin = 'anonymous'; image.fetchPriority = 'low'; image.src = url; return image; });
}

// ---- the 3D view: phones take it away when memory runs short or the page sits in the background.
// Rebuilding every texture and shader in place is fragile, so the page reloads on the spot the visitor stood on.
// A second loss within two minutes stops and says so, instead of reloading for ever.
export function guardView(canvas, spot) {
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    log.lost++;
    const again = Date.now() - (+read('sessionStorage', LOST) || 0) < 120000;
    write('sessionStorage', LOST, String(Date.now()));
    if (again) {
      const box = document.createElement('div');
      box.id = 'halt';
      box.innerHTML = '<p>The browser dropped the 3D view twice. Close other tabs or apps, then try again.</p><button>Reload</button>';
      box.querySelector('button').onclick = () => location.reload();
      document.body.append(box);
      return;
    }
    const back = () => {
      const here = spot();
      if (here) try { history.replaceState(null, '', here); } catch { /* the address stays as it was */ }
      location.reload();
    };
    if (document.hidden) addEventListener('visibilitychange', back, { once: true }); else back();
  });
}

// ---- a question in the corner: ask('...', 'Yes label', onYes). Asked once; "Stay" closes it.
export function ask(text, yes, onYes) {
  const box = document.createElement('div');
  box.id = 'ask';
  box.innerHTML = '<p></p><div><button data-k="yes"></button><button data-k="no">Stay</button></div>';
  box.firstChild.textContent = text;
  box.querySelector('[data-k=yes]').textContent = yes;
  box.onclick = e => { const k = e.target.dataset.k; if (k) box.remove(); if (k === 'yes') onYes(); };
  document.body.append(box);
}

// ---- the numbers page. frame(raw, walking) is called once a frame with the time since the last one.
// The average hides stutter, so it also shows the slowest 1% of frames and the longest single freeze.
export function createMeter(R, facts, toast) {
  const ms = new Float32Array(600);
  let count = 0, worst = 0, open = false, box = null, due = 0, drawn = { triangles: 0, calls: 0 };
  const num = n => Math.round(n).toLocaleString('en-US');
  const reset = () => { count = 0; worst = 0; };
  function report() {
    const f = facts(), n = Math.min(count, ms.length), mem = performance.memory, c = R.domElement;
    const lines = ['Columbia in 3D, ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC'];
    const add = (k, v) => lines.push(k.padEnd(10) + v);
    add('Spot', f.spot || 'not walking yet');
    add('Quality', f.quality + (f.steps ? ', detail lowered to step ' + f.steps + ' of 6 to keep up' : ''));
    if (n > 20) {
      const sorted = ms.slice(0, n).sort(), mean = sorted.reduce((a, b) => a + b, 0) / n;
      add('Frames', `${num(1000 / mean)} a second on average, ${num(1000 / sorted[Math.floor(n * .99)])} in the slowest 1%`);
      add('', `longest freeze ${num(worst)} ms (over the last ${n} frames walked)`);
    } else add('Frames', 'walk for a few seconds first');
    add('Drawn', `${num(drawn.triangles)} triangles in ${num(drawn.calls)} draw calls`);
    add('Held', `${num(R.info.memory.geometries)} shapes, ${num(R.info.memory.textures)} textures, ${num(R.info.programs?.length || 0)} shaders`);
    add('Canvas', `${c.width} x ${c.height}, pixel ratio ${+f.ratio.toFixed(2)}`);
    add('Memory', (mem ? num(mem.usedJSHeapSize / 1048576) + ' MB of script memory' : 'not reported by this browser')
      + (navigator.deviceMemory ? ', device has ' + navigator.deviceMemory + ' GB or more' : ''));
    add('Downloads', `${log.retried} tried again, ${log.failed.length} failed${log.failed.length ? ': ' + log.failed.slice(0, 6).join(', ') : ''}`);
    add('3D view', log.lost ? 'dropped ' + log.lost + ' times' : 'never dropped');
    add('Graphics', chip || 'not named by this browser');
    add('Browser', navigator.userAgent);
    return lines.join('\n');
  }
  function toggle(on = !open) {
    open = on;
    // three clears its counters at every draw; a frame here is several draws (shadows, the scene, the effects), so count by hand while open
    R.info.autoReset = !open;
    if (!box) {
      if (!open) return;
      box = document.createElement('div');
      box.id = 'meter';
      box.innerHTML = '<pre></pre><div><button data-m="copy">Copy</button><button data-m="reset">Start over</button><button data-m="close">Close</button></div>';
      box.onclick = e => {
        const m = e.target.dataset.m;
        if (m === 'close') toggle(false);
        if (m === 'reset') reset();
        if (m === 'copy') {
          const text = report();
          const select = () => getSelection().selectAllChildren(box.firstChild);
          try { navigator.clipboard.writeText(text).then(() => toast('Copied. Paste it into your bug report.'), select); } catch { select(); }
        }
      };
      document.body.append(box);
    }
    box.hidden = !open;
    due = 0;
  }
  if (params.has('debug')) toggle(true);
  return {
    toggle,
    report,
    frame(raw, walking) {
      if (walking && raw < 5000) { ms[count++ % ms.length] = raw; if (raw > worst) worst = raw; }
      if (!open) return;
      drawn = { triangles: R.info.render.triangles, calls: R.info.render.calls };
      R.info.reset();
      const now = performance.now();
      if (now > due) { due = now + 500; box.firstChild.textContent = report(); }
    },
  };
}
