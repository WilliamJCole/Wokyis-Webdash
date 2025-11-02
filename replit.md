# System Monitor Dashboard

## Overview

This is a real-time macOS system monitoring dashboard designed for a 5-inch display (1280x720 resolution). The application provides live visualization of system metrics including CPU usage, memory consumption, disk space, network activity, and battery status. Built as a full-stack application with a React frontend and Express backend, it uses WebSocket connections for real-time data streaming.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and bundler.

**UI Component Library**: shadcn/ui components built on top of Radix UI primitives with Tailwind CSS for styling. The design follows a "new-york" style variant with custom dashboard patterns optimized for data density and readability on small displays.

**State Management**: TanStack Query (React Query) for server state management with custom query client configuration. Local component state managed with React hooks.

**Routing**: Wouter for lightweight client-side routing (currently single-page dashboard).

**Data Visualization**: Recharts library for rendering real-time charts (line charts for CPU/network, pie chart for disk usage, progress bars for memory/battery).

**Real-time Communication**: Native WebSocket API with custom hook (`useSystemStats`) for receiving live system metrics from the server. Implements automatic reconnection with 3-second retry interval.

**Design System**: Custom Tailwind configuration with:
- Typography scale optimized for numerical data (tabular-nums for monospaced digits)
- Extended color system with HSL-based theming supporting light/dark modes
- Custom border radius values (9px, 6px, 3px)
- Spacing primitives: 2, 3, 4, 6, 8 units for consistent layout
- Grid layout: 2×3 or 3×2 card structure with 400×320px approximate card dimensions

### Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js.

**Build Tool**: esbuild for production bundling, tsx for development execution.

**Development Setup**: Vite middleware integration in development mode for hot module replacement and serving the frontend. Custom logging middleware for API request tracking.

**System Monitoring**: `systeminformation` library for collecting macOS system metrics:
- CPU load (current usage + 60-second history)
- Memory usage (active vs total)
- Disk usage (primary disk)
- Network statistics (upload/download speeds with 60-second history)
- Battery status (percentage, charging state, time remaining)

**Real-time Data Streaming**: WebSocket server (ws library) integrated with HTTP server for pushing system stats updates to connected clients at regular intervals.

**Data Storage Pattern**: In-memory storage implementation (`MemStorage` class) with interface-based abstraction (`IStorage`) allowing future database integration. Currently used for user management with UUID-based IDs.

**Session Management**: Configured with connect-pg-simple for PostgreSQL session storage (currently not actively used but infrastructure is in place).

### Data Flow

1. Backend collects system stats every update interval using `systeminformation`
2. Stats are accumulated in memory (60-point rolling windows for CPU and network)
3. WebSocket server broadcasts aggregated stats to all connected clients
4. Frontend receives updates via WebSocket hook and updates React component state
5. Charts re-render with new data points (animations disabled for performance)

### Database Architecture

**ORM**: Drizzle ORM configured for PostgreSQL with Neon serverless driver.

**Schema Design**: 
- Users table with UUID primary keys, username (unique), and password fields
- Schema definitions use Drizzle Zod integration for runtime validation
- Migrations managed via drizzle-kit with output to `/migrations` directory

**Database Provider**: Configured for Neon serverless PostgreSQL via `DATABASE_URL` environment variable.

**Current Usage**: Database schema is defined but not actively used in the monitoring dashboard functionality. User authentication infrastructure is prepared but not implemented in the current dashboard flow.

### Styling Architecture

**CSS Framework**: Tailwind CSS with extensive customization via `tailwind.config.ts`.

**Theme System**: 
- Dual theme support (light/dark) using CSS variables and class-based toggling
- HSL color format with alpha channel support for all theme colors
- Custom CSS variables for elevation states (`--elevate-1`, `--elevate-2`)
- Button and badge outline intensities configurable via CSS variables

**Component Styling Strategy**: 
- Class Variance Authority (CVA) for variant-based component styling
- `cn()` utility function combining clsx and tailwind-merge for conditional classes
- Consistent hover/active states via `hover-elevate` and `active-elevate-2` utility classes

### Type Safety

**Shared Types**: Common TypeScript interfaces defined in `/shared/types.ts` for use across frontend and backend (e.g., `SystemStats` interface).

**Path Aliases**: Configured in tsconfig.json:
- `@/*` → client source files
- `@shared/*` → shared types and schemas
- `@assets/*` → static assets

## External Dependencies

### Core Runtime Dependencies

**Frontend Libraries**:
- React ecosystem: react, react-dom, react-router (via wouter)
- State management: @tanstack/react-query
- UI components: @radix-ui/* (20+ component primitives)
- Visualization: recharts, embla-carousel-react
- Forms: react-hook-form, @hookform/resolvers
- Styling: tailwindcss, autoprefixer, class-variance-authority, clsx, tailwind-merge
- Utilities: date-fns, cmdk

**Backend Libraries**:
- Web framework: express
- WebSocket: ws
- System monitoring: systeminformation (macOS-specific)
- Database: drizzle-orm, @neondatabase/serverless
- Session management: express-session, connect-pg-simple
- Validation: zod, drizzle-zod

### Development Dependencies

**Build Tools**:
- Vite with React plugin (@vitejs/plugin-react)
- esbuild for production bundling
- tsx for TypeScript execution
- drizzle-kit for database migrations

**Replit-Specific Plugins**:
- @replit/vite-plugin-runtime-error-modal
- @replit/vite-plugin-cartographer
- @replit/vite-plugin-dev-banner

### External Services

**Database**: Neon serverless PostgreSQL (required for `DATABASE_URL` environment variable).

**Font Resources**: Google Fonts CDN for Inter and JetBrains Mono (loaded in HTML).

### Browser APIs

- WebSocket API for real-time communication
- LocalStorage for theme persistence
- Viewport meta tag configured for fixed 1280px width with no scaling