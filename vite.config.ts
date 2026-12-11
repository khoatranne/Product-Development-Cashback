import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

function devEntryPlugin(): Plugin {
  return {
    name: 'dev-entry-app-html',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html';
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), devEntryPlugin()],
  build: {
    rollupOptions: {
      input: resolve(__dirname, 'app.html'),
    },
  },
  server: {
    host: true,
    port: 5173,
  },
});
