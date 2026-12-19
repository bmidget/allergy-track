import { Hono } from 'hono';
import { pool } from '../db/pool.js';

const health = new Hono();

health.get('/api/health', async (c) => {
  try {
    const result = await pool.query('SELECT NOW() AS now');
    return c.json({
      status: 'ok',
      database: 'connected',
      timestamp: result.rows[0].now,
    });
  } catch (err) {
    return c.json(
      {
        status: 'error',
        database: 'disconnected',
        message: err.message,
      },
      503
    );
  }
});

export default health;
