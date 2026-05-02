import 'dotenv/config';
import app from './app.js';
import { getValidToken } from './services/authService.js';

const PORT = parseInt(process.env.PORT || '5000', 10);

async function warmAuth() {
  try {
    await getValidToken();
    // eslint-disable-next-line no-console
    console.log('[auth] Token acquired on startup');
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('[auth] Startup token fetch failed — will retry on first API call:', e.message);
  }
}

function attachListenErrorHandler(server, port) {
  server.on('error', (err) => {
    if (/** @type {NodeJS.ErrnoException} */ (err).code === 'EADDRINUSE') {
      // eslint-disable-next-line no-console
      console.error(
        `\n[EADDRINUSE] Port ${port} is already in use.\n` +
          `  • Stop the other process, or\n` +
          `  • Set a different PORT in backend/.env (e.g. PORT=5001)\n\n` +
          `  Windows — find PID:  netstat -ano | findstr :${port}\n` +
          `  Then:                taskkill /PID <pid> /F\n`,
      );
      process.exit(1);
    }
    throw err;
  });
}

async function start() {
  await warmAuth();

  const server = app.listen(PORT);
  attachListenErrorHandler(server, PORT);
  server.once('listening', () => {
    // eslint-disable-next-line no-console
    console.log(`Campus Notifications API listening on port ${PORT}`);
  });
}

start().catch((e) => {
  // eslint-disable-next-line no-console
  console.error('Fatal startup error', e);
  process.exit(1);
});
