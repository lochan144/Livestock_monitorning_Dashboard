# FarmTrackVision

FarmTrackVision is a farm and livestock tracking application built with React, TypeScript, Express, Drizzle, and Leaflet. It includes map-based tracking views, farmer and cow information cards, PWA assets, and shared schema definitions for the client and server.

## Features

- Map-centered tracking interface for farm and cow locations.
- Farmer and cow cards for quick status review.
- Mobile-friendly layout with install prompt assets.
- Express server entry point with shared TypeScript schema.
- Drizzle configuration for database schema management.

## Getting Started

```bash
npm install
npm run dev
```

For production builds:

```bash
npm run build
npm start
```

## Project Structure

```text
client/          React app, pages, components, hooks, and public PWA files
server/          Express server, routes, storage, and Vite integration
shared/          Shared schema definitions
attached_assets/ App icon and map marker source assets
```

## Useful Scripts

- `npm run dev` starts the development server.
- `npm run build` builds the client and bundles the server.
- `npm run check` runs TypeScript checks.
- `npm run db:push` applies Drizzle schema changes.
