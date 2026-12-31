import { readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

// Data files the page asks for as "<name>.pack": the same bytes, gzipped. The host sends text gzipped by itself but
// not binary files, so the big ones are packed here and unpacked in the browser (src/packed-data.js), which falls
// back to the plain file. Use a binary extension so hosts don't apply Content-Encoding a second time.
// Packed: world2.json and the tree models, the crowd's meshes and animations (public/c/*.bin), and the skies (public/a/*.hdr).
export function packedData() {
  const dir = d => new URL('../public/' + d, import.meta.url);
  const files = [
    'world2.json', ...[0,1,2,3].map(i => 'a/tree' + i + '.json'),
    ...readdirSync(dir('c')).filter(f => f.endsWith('.bin')).map(f => 'c/' + f),
    ...readdirSync(dir('a')).filter(f => f.endsWith('.hdr')).map(f => 'a/' + f),
  ];
  // world2.pack stands for world2.json, c/m.bin.pack for c/m.bin
  const packName = f => f.endsWith('.json') ? f.slice(0, -5) + '.pack' : f + '.pack';
  const pack = (f, level) => gzipSync(readFileSync(dir(f)), {level});
  return {
    name: 'campus-data',
    generateBundle() {
      for (const f of files) {
        this.emitFile({type: 'asset', fileName: packName(f), source: pack(f, 9)});
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const f = files.find(f => req.url === '/' + packName(f));
        if (!f) return next();
        res.setHeader('Content-Type', 'application/octet-stream');
        res.end(pack(f, 1));
      });
    },
  };
}
