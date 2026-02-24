import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export default defineConfig({
  output: 'static',
  adapter: netlify(),
  vite: {
    plugins: [
      {
        name: 'favicon-ico-dev',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/favicon.ico') {
              try {
                const svg = readFileSync(join(process.cwd(), 'public', 'favicon.svg'), 'utf-8');
                res.setHeader('Content-Type', 'image/svg+xml');
                res.end(svg);
              } catch {
                next();
              }
            } else {
              next();
            }
          });
        },
      },
    ],
  },
});
