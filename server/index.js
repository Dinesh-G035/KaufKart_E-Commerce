import './config/env.js';
import { createApp } from './app.js';
import { pool } from './db/connection.js';

const port = Number.parseInt(process.env.PORT || '3001', 10);

try {
  await pool.query('SELECT 1');
  const server = createApp({ pool }).listen(port, () => {
    console.log(`KaufKart API listening on http://localhost:${port}`);
  });

  const closeServer = async () => {
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  };

  process.on('SIGINT', closeServer);
  process.on('SIGTERM', closeServer);
} catch (error) {
  console.error('Unable to connect to PostgreSQL. Check server/.env and run npm --prefix server run db:migrate.');
  console.error(error.message);
  await pool.end();
  process.exitCode = 1;
}
