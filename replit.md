# LoRa Animal Tracker

## Overview

A Progressive Web Application (PWA) for real-time livestock tracking using LoRa signal strength (RSSI) and compass bearing data. This field-ready application enables farmers to visualize animal positions on an interactive map without requiring GPS trackers on the animals themselves. The system calculates approximate positions using RSSI-based distance estimation and directional bearings from the farmer's NavIC/GPS location.

**Core Purpose**: Enable farmers to track livestock in outdoor conditions using handheld devices, prioritizing readability, accessibility, and real-time data updates.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server

**UI Component System**: 
- Shadcn/ui component library with Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Material Design principles adapted for field use (high contrast, large touch targets)
- Mobile-first responsive design optimized for handheld devices

**State Management**:
- TanStack Query (React Query) for server state and data fetching
- Local React state for UI interactions and real-time updates
- Client-side data simulation for development (real-time signal updates via intervals)

**Map Integration**:
- Leaflet for interactive map rendering
- OpenStreetMap tiles for base layer
- Custom marker icons for farmer and cow positions
- Geospatial calculations for position estimation from RSSI/bearing data

**PWA Features**:
- Service Worker for offline capabilities and caching
- Web App Manifest for installability
- Install prompt component for Android devices
- Standalone display mode support

**Routing**: Wouter for lightweight client-side routing

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**Development Setup**:
- Custom Vite middleware integration for HMR in development
- Static file serving for production builds
- Modular route registration system

**Data Layer**:
- In-memory storage implementation (`MemStorage`) for development
- Database schema defined with Drizzle ORM
- PostgreSQL dialect configuration (via Neon serverless driver)
- User authentication schema with UUID primary keys

**API Design**:
- RESTful endpoints prefixed with `/api`
- JSON request/response bodies
- Request logging middleware with duration tracking
- Error handling with appropriate status codes

### Data Models

**Core Entities**:

1. **CowPosition**: Real-time tracking data
   - ID, name, RSSI (signal strength)
   - Bearing (compass direction from farmer)
   - Calculated distance and latitude/longitude
   - Last update timestamp

2. **FarmerPosition**: User location reference
   - Latitude/longitude (from NavIC/GPS)
   - Used as origin point for all calculations

3. **SignalUpdate**: Real-time data stream
   - Cow ID, RSSI, bearing, timestamp
   - Processed to update positions

4. **User**: Authentication (prepared for future use)
   - UUID-based identification
   - Username/password fields

**Position Calculation Algorithm**:
- RSSI to distance conversion using path loss model
- Bearing-based coordinate calculation using haversine formulas
- Distance constraints (10m minimum, 500m maximum)

### External Dependencies

**Third-Party Services**:
- OpenStreetMap: Map tile provider (via public tile servers)
- Google Fonts: Typography (Inter, Roboto, JetBrains Mono, DM Sans, Fira Code, Geist Mono)
- Neon Database: PostgreSQL database hosting (serverless)

**Key Libraries**:
- **UI**: @radix-ui/* components, lucide-react icons, class-variance-authority
- **Maps**: Leaflet with custom TypeScript types
- **Forms**: React Hook Form with Zod validation (@hookform/resolvers)
- **Database**: Drizzle ORM with Drizzle-Zod for schema validation
- **Data Fetching**: @tanstack/react-query
- **Date Handling**: date-fns
- **Utility**: clsx, tailwind-merge, nanoid

**Build Tools**:
- Vite with React plugin
- esbuild for server bundling
- TypeScript compiler
- PostCSS with Tailwind and Autoprefixer
- Drizzle Kit for database migrations

**Development Tools**:
- @replit/vite-plugin-runtime-error-modal
- @replit/vite-plugin-cartographer (Replit environment)
- @replit/vite-plugin-dev-banner (Replit environment)

**Database Infrastructure**:
- PostgreSQL (configured for Neon serverless)
- Connection pooling via @neondatabase/serverless
- Migration system via Drizzle Kit
- Schema-first development with type safety