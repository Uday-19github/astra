# TechVistar

Start with [local setup, production checks and recovery](docs/RELEASE.md) and the [implementation tracker](docs/IMPLEMENTATION.md). The website and API have independent npm lockfiles. Root build runs only the frontend and requires VITE_API_BASE_URL.

## Repository guide

This repository contains the TechVistar website, restructured into a professional full-stack layout separating the frontend application from backend services.

## Repository Directory Hierarchy

```
project-root/
 ├── frontend/       # Complete React + Vite + TypeScript application (Phases 1-4)
 ├── backend/        # TypeScript Node/Express backend starter modules
 ├── docs/           # Specifications, scripts, and administrative documentation
 ├── README.md       # Root-level configuration and instructions
 └── .gitignore      # Root-level Git ignores
```

---

## Folder Details

### 1. Frontend (`frontend/`)
The React user interface built during Phases 1–4. It operates on Vite, TypeScript, and TailwindCSS.
- **Setup & Run**:
  ```bash
  cd frontend
  npm ci
  npm run dev
  ```
- **Build**:
  ```bash
  cd frontend
  npm run build
  ```

### 2. Backend (`backend/`)
A TypeScript Node/Express starter structure pre-configured for future service development.
- **Setup & Run**:
  ```bash
  cd backend
  npm ci
  npm run dev
  ```
- **Structure**: Includes dedicated folders for controllers, routes, models, middleware, schemas, database config, and services.

### 3. Docs (`docs/`)
Administrative utilities and files (e.g. `TODO.md`).

---

## Production Build & Verification

To verify that the frontend functionality compiles successfully in the new directory:
```bash
cd frontend
npm ci
npm run build
```

## Netlify deployment

Netlify uses `netlify.toml` to build from `frontend/`, publish `dist/`, and route client-side URLs to the app. Set `VITE_API_BASE_URL` in the Netlify site's environment variables to the deployed HTTPS API origin (without `/api`) before deploying; production builds require it.

## Current local release

P0 and P1 records, including operational limitations and test results, are in [the tracker](docs/IMPLEMENTATION.md). Use the setup instructions in [RELEASE.md](docs/RELEASE.md) before running either package. No production deployment is included.
