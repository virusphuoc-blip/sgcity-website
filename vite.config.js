import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

function rewriteLoginPath(req, _res, next) {
  if (req.url && /^\/login(?:\?|$)/.test(req.url)) {
    req.url = req.url.replace(/^\/login/, '/login/index.html');
  }
  next();
}

const loginRoutePlugin = {
  name: 'login-route-rewrite',
  configureServer(server) {
    server.middlewares.use(rewriteLoginPath);
  },
  configurePreviewServer(server) {
    server.middlewares.use(rewriteLoginPath);
  },
};

export default defineConfig({
  appType: 'mpa',
  plugins: [loginRoutePlugin],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, 'login/index.html'),
      },
    },
  },
});
