import http from 'http';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { connectToDatabase } from './backend/server/config/db';
import { initSocketServer } from './backend/server/socket/socketServer';
import { createExpressApp } from './backend/server/app';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app: express.Express = createExpressApp({
  enableRootStatus: Boolean(process.env.VERCEL),
});

async function startServer() {
  const httpServer = http.createServer(app);
  // Dev server must run on port 3000 per environment constraints
  const PORT = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  // Connect to database (gracefully handles absence of MONGODB_URI)
  await connectToDatabase();

  // Initialize Socket.IO server
  initSocketServer(httpServer);

  if (!isProduction) {
    // Vite middleware for development pointing to frontend/
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      configFile: path.resolve(__dirname, 'vite.config.ts'),
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });

    app.use(vite.middlewares);
  } else {
    // Serve static production build from frontend/dist
    const distPath = path.resolve(__dirname, 'frontend', 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`[SpeakMate Server] Running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('[SpeakMate Server] Startup failure:', err);
  });
}

export default app;
