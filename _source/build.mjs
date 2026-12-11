import * as esbuild from 'esbuild';
import { rmSync } from 'node:fs';
rmSync('assets/js', { recursive: true, force: true });
await esbuild.build({
  entryPoints: { main: '_source/src/main.js', admin: '_source/src/admin.js' },
  bundle: true, splitting: true, format: 'esm', minify: true, target: ['es2020'],
  outdir: 'assets/js', chunkNames: 'chunks/[name]-[hash]', legalComments: 'none',
  logLevel: 'info',
});
