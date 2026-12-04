import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Connect, type Plugin} from 'vite';

/* Sirve /api/demo-ia en desarrollo y vista previa local (en Vercel lo sirve api/demo-ia.js) */
function demoApi(): Plugin {
  const middleware: Connect.NextHandleFunction = async (req, res, next) => {
    if (!req.url?.startsWith('/api/demo-ia')) return next();
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    let body = null;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString() || 'null');
    } catch {}
    // @ts-ignore módulo JS del servidor
    const { handleDemo } = await import('./api/_lib/demo-ia-core.js');
    const result = req.method === 'POST'
      ? await handleDemo({
          body,
          ip: req.socket.remoteAddress,
          origin: req.headers.origin || req.headers.referer,
          apiKey: process.env.DEEPSEEK_API_KEY,
        })
      : {status: 405, body: {error: 'metodo'}};
    res.statusCode = result.status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(result.body));
  };
  return {
    name: 'nuvro-demo-api',
    configureServer: (server) => void server.middlewares.use(middleware),
    configurePreviewServer: (server) => void server.middlewares.use(middleware),
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), demoApi()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
