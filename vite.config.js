import { defineConfig } from 'vite';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const ROUTE_REWRITES = {
  '/profiles': '/index.html',
  '/profiles/': '/index.html',
  '/home': '/home/index.html',
  '/home/': '/home/index.html',
  '/memories': '/memories/index.html',
  '/memories/': '/memories/index.html',
  '/wishes': '/wishes/index.html',
  '/wishes/': '/wishes/index.html',
  '/secret': '/secret/index.html',
  '/secret/': '/secret/index.html'
};

function cleanRouteMiddleware(req, _res, next) {
  if (req.url) {
    const qIndex = req.url.indexOf('?');
    const pathname = qIndex === -1 ? req.url : req.url.slice(0, qIndex);
    const search = qIndex === -1 ? '' : req.url.slice(qIndex);
    const target = ROUTE_REWRITES[pathname];
    if (target) {
      req.url = target + search;
    }
  }
  next();
}

function mpaCleanUrlsPlugin() {
  return {
    name: 'mpa-clean-urls',
    configureServer(server) {
      server.middlewares.use(cleanRouteMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(cleanRouteMiddleware);
    }
  };
}

export default defineConfig({
  plugins: [mpaCleanUrlsPlugin()],
  publicDir: 'public',
  appType: 'mpa',
  server: {
    port: 3000,
    host: '0.0.0.0',
    strictPort: true,
    hmr: false
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
    strictPort: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        home: resolve(__dirname, 'home/index.html'),
        memories: resolve(__dirname, 'memories/index.html'),
        wishes: resolve(__dirname, 'wishes/index.html'),
        secret: resolve(__dirname, 'secret/index.html')
      }
    }
  }
});
