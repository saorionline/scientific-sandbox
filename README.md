# ⚗️ Scientific Sandbox

An **educational full-stack prototype** that visualizes how data flows end-to-end through a modern TypeScript stack: React → NestJS → Supabase (PostgreSQL + Realtime WebSockets).

The goal is simple: click a button, watch data travel through all three layers in real time — no black boxes.

---

## Architecture

```
[ React UI ]
     │  Stage 1 — HTTP POST (strictly typed with shared TS interfaces)
     ▼
[ NestJS Controller + Service ]
     │  Stage 2 — Validation Pipes enforce the DTO contract
     │             Business logic calls Supabase client
     ▼
[ Supabase / PostgreSQL ]
     │  Stage 3 — Row inserted into alerts table
     │             Supabase Realtime broadcasts the change
     ▼
[ React UI — useRealTimeAlerts hook ] ◄── WebSocket (no polling)
```

### Why this matters

| Pattern | What it demonstrates |
|---|---|
| Shared `interfaces.ts` | Single source of truth — frontend & backend can never drift out of sync |
| NestJS `ValidationPipe` | Malformed requests are rejected before they reach the DB |
| Supabase Realtime | Eliminates polling — state updates the moment the DB changes |
| Custom hook (`useRealTimeAlerts`) | Clean separation of data-fetching from presentation |

---

## Project Structure

```
scientific-sandbox/
├── shared/
│   └── interfaces.ts          ← TS contracts imported by both sides
├── backend/                   ← NestJS API (port 3001)
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   └── alerts/
│   │       ├── alerts.module.ts
│   │       ├── alerts.controller.ts   ← POST /api/alerts
│   │       ├── alerts.service.ts      ← Supabase insert logic
│   │       └── create-alert.dto.ts    ← class-validator decorators
│   ├── .env.example
│   └── package.json
└── frontend/                  ← React + Vite (port 5173)
    ├── src/
    │   ├── App.tsx
    │   ├── lib/supabaseClient.ts      ← Singleton Supabase client
    │   ├── hooks/
    │   │   └── useRealTimeAlerts.ts   ← WebSocket subscription
    │   └── components/
    │       ├── DataFlowVisualizer.tsx ← Animated pipeline diagram
    │       ├── AlertForm.tsx          ← Stage 1 trigger
    │       └── AlertDashboard.tsx     ← Stage 3 live feed
    ├── .env.example
    └── package.json
```

---

## Setup

### Prerequisites

- Node.js 18+
- A free [Supabase](https://supabase.com) project

### 1. Create the Supabase table

Run this in the Supabase **SQL Editor**:

```sql
create table alerts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  severity text check (severity in ('critical', 'warning', 'info')) not null,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table alerts enable row level security;

-- Allow the frontend (anon key) to read alerts
create policy "Public read" on alerts for select using (true);

-- Allow the backend (service key) to insert — handled server-side
-- No insert policy needed for anon; NestJS uses the service key
```

Enable **Realtime** on the `alerts` table:
> Supabase Dashboard → Database → Replication → enable `alerts`

### 2. Backend

```bash
cd backend
cp .env.example .env
# Fill in SUPABASE_URL and SUPABASE_SERVICE_KEY
npm install
npm run start:dev
# API running at http://localhost:3001
```

### 3. Frontend

```bash
cd frontend
cp .env.example .env
# Fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm install
npm run dev
# App running at http://localhost:5173
```

### 4. Try it

1. Open `http://localhost:5173`
2. Fill in the alert form and click **Send Alert →**
3. Watch the pipeline diagram animate through all 4 stages
4. The new alert appears in the live feed — inserted via NestJS, broadcast via Supabase Realtime

---

## Key Code Locations

| What to read | File |
|---|---|
| Shared type contract | `shared/interfaces.ts` |
| NestJS validation | `backend/src/alerts/create-alert.dto.ts` |
| Supabase insert | `backend/src/alerts/alerts.service.ts` |
| Realtime subscription | `frontend/src/hooks/useRealTimeAlerts.ts` |
| Pipeline visualizer | `frontend/src/components/DataFlowVisualizer.tsx` |

---

## Tech Stack

- **React 18** + Vite + TypeScript
- **NestJS 10** — controllers, services, modules, validation pipes
- **Supabase** — PostgreSQL + Realtime WebSockets
- **class-validator** — runtime DTO enforcement on the backend

---

## .gitignore

Add this at the repo root before pushing:

```
node_modules/
dist/
.env
*.local
```
