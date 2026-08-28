# ZOOX AI — MERN Stack Project

A full MERN (MongoDB, Express, React, Node) implementation of the ZOOX AI
productivity SaaS: a marketing landing page + a full AI dashboard, matching
the dark/purple "glassmorphism" design system you provided.

## Stack

- **Frontend:** React 18 + Vite, Tailwind CSS, Framer Motion (animations),
  Recharts (charts), React Router, Axios, lucide-react (icons)
- **Backend:** Node + Express, MongoDB + Mongoose, JWT auth, bcrypt

## Structure

```
zoox-ai-mern/
├── client/                # React frontend
│   └── src/
│       ├── components/    # Navbar, Hero, Sidebar, StatCard, charts, etc.
│       ├── pages/         # Landing, Login, Register, Dashboard, AI Writer...
│       ├── context/       # AuthContext (JWT session)
│       └── api/           # axios instance
└── server/                # Express backend
    ├── models/            # User, Project
    ├── routes/            # auth, dashboard, projects
    ├── controllers/
    └── middleware/         # JWT auth guard
```

## Getting started

### 1. Backend

```bash
cd server
cp .env.example .env      # fill in MONGO_URI and JWT_SECRET
npm install
npm run dev                # http://localhost:5000
```

### 2. Frontend

```bash
cd client
npm install
npm run dev                # http://localhost:5173
```

The client is preconfigured to call the API at `http://localhost:5000/api`
(see `client/.env` / `src/api/axios.js`).

## What's included

- **Landing page** — navbar, animated hero with floating dashboard mockup,
  social proof, 4-card features grid, 3-step "How it works", product
  preview, testimonials, glowing CTA with rocket, full footer.
- **Auth** — Register / Login pages wired to a real Express + MongoDB API
  (JWT stored in localStorage, protected routes on the frontend).
- **Dashboard** — greeting header, 5 animated KPI cards with mini
  sparkline charts, productivity area chart (day/week/month), top-tools
  donut chart, recent activity feed, AI Assistant chat panel, projects
  table, performance radar chart, storage usage bar, upgrade banner.
- **Sidebar-routed app pages** — AI Writer, AI Image Generator, AI Chat
  Assistant, Code Generator, Voice to Text, AI Analyzer, Projects,
  Workflows, Integrations, Analytics, Billing, Settings — all built on a
  shared `AppShell` layout so they inherit the sidebar/header and visual
  language; the "AI tool" pages have working mock-generation UIs.
- **Animations** — Framer Motion page/section reveals, floating/parallax
  hero elements, glowing hover states, animated number counters, staggered
  list/grid entrances.
- **Fully responsive** — sidebar collapses to a drawer, dashboard grid
  stacks, tables adapt on mobile.

## Notes on the backend

The dashboard's statistics (projects, AI requests, charts, activity) are
served from `server/routes/dashboardRoutes.js` as realistic seeded mock
data scoped to the logged-in user, so the frontend is already wired to a
real API call (not hard-coded) — swap the mock generator for real queries
against your own AI usage / project collections as you build those out.
