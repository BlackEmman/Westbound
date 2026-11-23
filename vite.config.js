import { createReadStream, existsSync, statSync } from 'node:fs';
import { join, normalize, sep } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const root = process.cwd();
const readable = ['docs', 'templates', 'README.md', 'AGENTS.md'];

function localDocuments() {
  const serve = (req, res, next) => {
    const url = decodeURIComponent((req.url || '').split('?')[0]);
    const allowed = readable.some(entry => url === `/${entry}` || url.startsWith(`/${entry}/`));
    if (!allowed) return next();
    const file = normalize(join(root, url.replace(/^\/+/, '')));
    if (!file.startsWith(`${root}${sep}`)) return next();
    if (!existsSync(file) || !statSync(file).isFile()) return next();
    res.setHeader('content-type', 'text/plain; charset=utf-8');
    createReadStream(file).pipe(res);
  };
  return {
    name: 'westbound-local-documents',
    configureServer(server) {
      server.middlewares.use(serve);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve);
    }
  };
}

export default defineConfig({
  root: 'workspace',
  plugins: [react(), localDocuments()],
  server: { host: '127.0.0.1', port: 5173, fs: { allow: [root] } },
  preview: { host: '127.0.0.1', port: 5173 },
  build: { outDir: '../dist/desk', emptyOutDir: true }
});
