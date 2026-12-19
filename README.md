# Allergy Track (Lot Traceability)

Full-stack, generic lot traceability web application scaffold built with vanilla JavaScript (ESM).

- **Frontend:** Ionic Vue (`@ionic/vue`, `@ionic/vue-router`, `ionicons`) + Vue 3 + Vite
- **Backend:** Hono on Node.js (`hono`, `@hono/node-server`) + PostgreSQL (`pg`)
- **Language:** Vanilla JavaScript (ESM only — no TypeScript)

## Prerequisites

- [Node.js](https://nodejs.org/) 22+
- [Bun](https://bun.sh/)
- [PostgreSQL](https://www.postgresql.org/)

## Setup

### 1. Install dependencies

```bash
bun run install:all
```

### 2. Configure PostgreSQL & Backend

Create a PostgreSQL database, then copy the example environment file:

```bash
cp backend/.env.example backend/.env
```

Update `DATABASE_URL` in `backend/.env` with your PostgreSQL connection string:

```env
DATABASE_URL=postgres://user:password@localhost:5432/allergy_track
PORT=3000
```

> `backend/src/db/schema.sql` is currently an empty placeholder. Domain tables will be added in a future step.

### 3. Run in Development

Start the backend (`http://localhost:3000`):

```bash
bun run dev:backend
```

In a second terminal, start the frontend (proxies `/api` to `http://localhost:3000`):

```bash
bun run dev:frontend
```

Or run both together:

```bash
bun run dev
```

### 4. Verify Health Check

```bash
curl http://localhost:3000/api/health
```

### 5. Production Build

Build the frontend to `frontend/dist` (ready for Capacitor later):

```bash
bun run build
```

Start the backend:

```bash
bun run start
```
