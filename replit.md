# Growwstacks Landing Page

## Overview

This is a modern, responsive landing page for Growwstacks - a Business Process Automation company specializing in AI-powered automation solutions. The application is built as a full-stack TypeScript project with a React frontend and Express backend, designed to showcase the company's services, partner certifications, and generate leads through a contact form.

The landing page features 18+ distinct sections including hero, partner badges, AI-first delivery, **AI Solutions** (Agentic AI, Voice Agents, Chatbots), **RAG/MCP Capabilities**, **Growwstacks Frameworks** (Lead Gen, Social Media), **Case Studies**, services, industries, tools integration, testimonials, and contact form. It emphasizes Growwstacks' expertise as Make.com Platinum Partners, Zapier Certified Experts, and AI-first development capabilities.

## Recent Changes (December 2025)
- **Humanized website with real photos** throughout - hero section team photo, testimonials with professional headshots, case studies with client photos
- **Created Careers page** (/careers) with job listings, company culture, benefits, and values sections
- Added "Careers" link to main navigation (desktop and mobile)
- Added AI Solutions section showcasing Agentic AI, Voice AI Agents, and AI Chatbots with stats, features, and use cases
- Added RAG/MCP section explaining Retrieval-Augmented Generation and Model Context Protocol capabilities
- Added Growwstacks Frameworks section with Lead Generation and Social Media automation playbooks
- Added Case Studies section with 3 client success stories (TechScale, MediCare Plus, PropTech Global)
- Updated navigation to highlight AI-focused sections
- **Tools section redesigned** as horizontal scrolling logo carousel with 23 major platform logos (Make, Zapier, n8n, HubSpot, Salesforce, Slack, etc.) with CSS-only marquee animation

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (single-page application)
- TanStack Query for server state management and API calls

**UI Component System**
- shadcn/ui component library (Radix UI primitives) for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Design system based on "new-york" style variant with custom Growwstacks brand colors (#00C853 primary green)
- Responsive, mobile-first design with breakpoints at 768px, 1024px, 1440px
- Custom scroll animations using Intersection Observer API via `useScrollAnimation` hook

**State Management**
- React hooks for local component state
- TanStack Query for server state caching and synchronization
- Theme context provider for light/dark mode toggle
- Form state managed through React Hook Form with Zod validation

**Styling Approach**
- Custom CSS variables defined in `index.css` for theme-aware colors
- Alternating section backgrounds (white #FFFFFF and light gray #F7FAFC)
- Green-themed (#00C853) call-to-action buttons and accents
- Typography: Inter and Poppins fonts loaded from Google Fonts
- Card-based layouts with subtle shadows and hover effects

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Node.js HTTP server (created via `createServer`) for WebSocket support potential
- Middleware stack: JSON parsing, URL encoding, static file serving

**Data Storage**
- In-memory storage implementation (`MemStorage` class) for development
- Interface-based storage abstraction (`IStorage`) allowing future database integration
- UUID-based ID generation for entities
- Prepared for PostgreSQL via Drizzle ORM (schema defined but not actively used in current implementation)

**API Endpoints**
- `POST /api/contact` - Contact form submission with Zod validation
- `GET /api/contact` - Retrieve all contact submissions (admin endpoint)
- Static file serving for production builds
- Fallback to index.html for client-side routing

**Validation & Error Handling**
- Zod schemas for request validation (`insertContactSchema`)
- Structured error responses with status codes
- Validation error formatting via `zod-validation-error`

### Data Layer

**Schema Design** (Drizzle ORM)
- `users` table: id (UUID), username, password (prepared for authentication)
- `contactSubmissions` table: id (UUID), name, email, company (optional), message, createdAt timestamp
- Schema validation through `drizzle-zod` integration
- PostgreSQL dialect configured in `drizzle.config.ts`

**Storage Pattern**
- Repository pattern with `IStorage` interface
- Dual implementation: `MemStorage` for development (in-memory), prepared for database implementation
- All storage operations return promises for async compatibility
- Type-safe operations using TypeScript inference from Drizzle schemas

### Build & Deployment

**Build Process**
- Client: Vite builds React app to `dist/public`
- Server: esbuild bundles server code to `dist/index.cjs` with selective dependency bundling
- Allowlist strategy for bundling frequently-used dependencies to reduce cold start times
- Separate TypeScript compilation checking via `tsc`

**Development Mode**
- Vite dev server integrated with Express via middleware mode
- HMR (Hot Module Replacement) over custom WebSocket path `/vite-hmr`
- Replit-specific plugins for error overlay, cartographer, and dev banner
- Template cache busting with nanoid for development

**Production Mode**
- Compiled single-file server bundle (`dist/index.cjs`)
- Static assets served from `dist/public`
- SPA routing fallback to index.html

### Configuration

**Path Aliases**
- `@/*` → `client/src/*` (frontend components, utilities)
- `@shared/*` → `shared/*` (shared types, schemas)
- `@assets/*` → `attached_assets/*` (static assets)

**Environment Variables**
- `DATABASE_URL` - PostgreSQL connection string (required for production)
- `NODE_ENV` - Environment mode (development/production)
- `REPL_ID` - Replit deployment identifier

## External Dependencies

### Core Frontend Libraries
- **React & React DOM** - UI framework
- **Wouter** - Client-side routing (lightweight alternative to React Router)
- **@tanstack/react-query** - Server state management, caching, and data fetching
- **React Hook Form** - Form state management
- **Zod** - Schema validation

### UI Components & Styling
- **Radix UI** - Unstyled, accessible component primitives (@radix-ui/react-*)
- **shadcn/ui** - Pre-built component library built on Radix
- **Tailwind CSS** - Utility-first CSS framework
- **class-variance-authority** - Variant-based component styling
- **clsx & tailwind-merge** - Conditional className composition
- **Lucide React** - Icon library
- **react-icons** - Additional icons (SiYoutube, SiLinkedin)

### Backend Dependencies
- **Express** - Web server framework
- **Drizzle ORM** - TypeScript-first ORM for PostgreSQL
- **pg** - PostgreSQL client (prepared for database integration)
- **connect-pg-simple** - PostgreSQL session store (for future authentication)
- **Zod** - Runtime schema validation
- **zod-validation-error** - User-friendly validation error formatting

### Development Tools
- **Vite** - Build tool and dev server
- **TypeScript** - Type system
- **esbuild** - Fast JavaScript bundler (for server-side builds)
- **tsx** - TypeScript execution for development
- **drizzle-kit** - Database migration tool
- **@replit/vite-plugin-*** - Replit-specific development plugins

### Partner Integrations (Featured, Not Integrated)
The landing page showcases partnerships with:
- **Make.com** - Platinum Partner (automation platform)
- **Monday.com** - Master Partner (project management)
- **Zapier** - Certified Expert (automation platform)
- **n8n** - Integration Partner (workflow automation)

These are marketing partnerships displayed in the UI, not technical integrations in the codebase.