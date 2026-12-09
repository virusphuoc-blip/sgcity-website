import { resolve } from 'node:path';
import { defineConfig } from 'vite';

function rewriteQuanTri() {
  const middleware = (req, _res, next) => {
    if (req.url === '/quan-tri' || req.url === '/quan-tri/') {
      req.url = '/quan-tri/index.html';
    }
    next();
  };
  return {
    name: 'rewrite-quan-tri',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [rewriteQuanTri()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        quanTri: resolve(__dirname, 'quan-tri/index.html'),
      },
    },
  },
});
