# Aquaguard Swimming Academy Management System

A full-stack swimming academy portal. The frontend has been migrated from Vite + React to **Next.js App Router + React**, while the existing Express API and PostgreSQL/Drizzle backend are retained.


## Project team

**Project authors and developers:** Prince Thakur, Raushan Kumar, and Adarsh Kumar.

## Technology stack

### Frontend
- Next.js 15 (App Router)
- React 18
- JavaScript (`.js` / `.jsx`) for the Next.js application
- Tailwind CSS
- Radix UI / reusable UI components
- TanStack React Query
- React Hook Form + Zod

### Backend
- Node.js + Express.js (TypeScript backend retained)
- PostgreSQL + Drizzle ORM
- JWT authentication + bcrypt password hashing

## Features
- Member registration, login and member dashboard
- Admin dashboard and academy statistics
- Coach profiles and management
- Swimming programs and class schedules
- Class bookings and attendance-related workflows
- Payment tracking
- Swimming progress tracking
- Blog and contact forms
- Role-based access for members, coaches and administrators

## Project structure

```text
Aquaguard-swimming-academy/
├── app/                       # Next.js App Router pages and layout
│   ├── layout.jsx
│   ├── page.jsx                # Home page
│   ├── admin-dashboard/page.jsx
│   ├── member-dashboard/page.jsx
│   └── ...
├── src/                        # Reusable React UI, converted to JSX
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── lib/
│   ├── legacy-pages/
│   └── shared/schema.js
├── server/                     # Existing Express API (TypeScript)
├── Shared/schema.ts            # Drizzle database schema
├── next.config.mjs             # Next.js config + API proxy
├── tailwind.config.cjs
├── jsconfig.json               # Frontend aliases
└── package.json
```

## Requirements
- Node.js 18.18 or newer (Node.js 20 LTS recommended)
- npm
- PostgreSQL database, if using database-backed features

## Setup

1. Extract the project ZIP and open the project folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root. You can copy `.env.example` and add your own PostgreSQL connection string and JWT secret:

   ```env
   DATABASE_URL=your_postgresql_connection_string
   JWT_SECRET=your_long_random_secret
   API_PORT=5000
   ```

4. Start both the Next.js frontend and Express API:

   ```bash
   npm run dev:all
   ```

5. Open **http://localhost:3000**.

### Start frontend and backend separately

If you prefer two VS Code terminals:

Terminal 1 (Next.js frontend):

```bash
npm run dev
```

Terminal 2 (Express API):

```bash
npm run dev:server
```

The Next.js rewrite proxies `/api/*` requests to the Express API at `http://localhost:5000`, so the frontend can continue using relative `/api/...` URLs.

## Useful commands

| Command | Purpose |
|---|---|
| `npm run dev:all` | Start Next.js and Express together |
| `npm run dev` | Start Next.js only |
| `npm run dev:server` | Start Express API only |
| `npm run build` | Build the Next.js frontend |
| `npm start` | Start the production Next.js frontend |
| `npm run start:server` | Start the Express API |
| `npm run db:push` | Push Drizzle schema to PostgreSQL |

For production, deploy the Next.js frontend and Express API as separate services, and set the API destination in `next.config.mjs` to your deployed API URL.

## Important notes
- The frontend uses Next.js App Router and JavaScript JSX files. The existing backend and database schema remain TypeScript.
- The existing UI components and page designs were retained and adapted for Next.js navigation.
- Database-backed features require a valid `DATABASE_URL` and a configured PostgreSQL database.
- Never publish your real `.env` file or JWT secret.
