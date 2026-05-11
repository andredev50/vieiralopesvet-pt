# Clínica Veterinária Dr. Vieira Lopes

Single-page veterinary clinic landing page built with React Router 7, React 19, TypeScript, and Tailwind CSS 4.

## Scripts

- `npm run dev` — start the Vite dev server with HMR
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run typecheck` — regenerate route types and run TypeScript checks

## Deployment

This project is containerised with Docker. The `Dockerfile` performs a multi-stage build that installs dependencies, builds the app, and copies the production artefacts into a lightweight Node.js image.
