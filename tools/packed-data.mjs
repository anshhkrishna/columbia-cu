import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

// Use a binary extension so hosts don't apply Content-Encoding a second time.
export function packedData() {
  const names = ['world2', ...[0,1,2,3].map(i => 'a/tree' + i)];
  const pack = name => gzipSync(readFileSync(new URL('../public/' + name + '.json', import.meta.url)));
  return {
    name: 'campus-data',
    generateBundle() {
      for (const name of names) {
        this.emitFile({type: 'asset', fileName: name + '.pack', source: pack(name)});
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = names.find(n => req.url === '/' + n + '.pack');
        if (!name) return next();
        res.setHeader('Content-Type', 'application/octet-stream');
        res.end(pack(name));
      });
    },
  };
}
