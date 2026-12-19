import 'dotenv/config';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { serve } from '@hono/node-server';
import healthRoutes from './routes/health.js';

const app = new Hono();

app.use('/api/*', cors());

app.route('/', healthRoutes);

app.get('/', (c) => c.json({ name: 'allergy-track-api', status: 'running' }));

const port = Number(process.env.PORT) || 3000;

serve(
  {
    fetch: app.fetch,
    port,
  },
  (info) => {
    console.log(`Backend listening on http://localhost:${info.port}`);
  }
);
