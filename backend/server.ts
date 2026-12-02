import http from 'http';
import dotenv from 'dotenv';
import { connectToDatabase } from './server/config/db';
import { initSocketServer } from './server/socket/socketServer';
import { createExpressApp } from './server/app';

dotenv.config();

async function startBackendServer() {
  const app = createExpressApp({ enableRootStatus: true });
  const httpServer = http.createServer(app);
  const PORT = Number(process.env.PORT) || 3000;

  await connectToDatabase();
  initSocketServer(httpServer);

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`[SpeakMate Backend] Running on http://0.0.0.0:${PORT}`);
  });
}

startBackendServer().catch((err) => {
  console.error('[SpeakMate Backend] Startup failure:', err);
});
