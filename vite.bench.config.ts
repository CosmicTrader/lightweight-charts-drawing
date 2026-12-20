import { defineConfig, type Plugin } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';

// Benchmark (npx vite --config vite.bench.config.ts): root bench/, the library from source (../src).
// The page posts its result to /__bench-result?out=<name>; it is written to bench/results/<name>.txt
// (bench/results/<name>.png with &ext=png, from look.html).
// See bench/README.md for how to run it and read the result.
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8'));

const results = (): Plugin => ({
  name: 'bench-results',
  configureServer(server) {
    server.middlewares.use('/__bench-result', (req, res) => {
      const q = new URL(req.url ?? '', 'http://x').searchParams;
      const out = q.get('out') ?? 'latest';
      // ext=png: the body is a PNG data URL (bench/look.ts), written as a .png file.
      const png = q.get('ext') === 'png';
      let body = '';
      req.on('data', (c) => (body += c));
      req.on('end', () => {
        const dir = new URL('./bench/results/', import.meta.url);
        mkdirSync(dir, { recursive: true });
        const name = out.replace(/[^\w.-]/g, '_');
        if (png) writeFileSync(new URL(`${name}.png`, dir), Buffer.from(body.replace(/^data:image\/png;base64,/, ''), 'base64'));
        else writeFileSync(new URL(`${name}.txt`, dir), body);
        res.end('ok');
      });
    });
  },
});

export default defineConfig({
  define: { __VERSION__: JSON.stringify(version) },
  root: 'bench',
  plugins: [results()],
  server: { port: 3100, strictPort: true, host: '127.0.0.1' },
});
