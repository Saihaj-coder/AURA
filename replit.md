# AURA - Deepfake Detection Platform

## Overview

AURA (Authenticity & Unreliability Recognition Assistant) is a web application designed to democratize video verification and combat deepfakes. The platform enables users to verify video authenticity through AI-powered detection, making advanced deepfake detection accessible to everyone. The application features a marketing website with early access signup functionality, designed with a trust-first approach inspired by products like Stripe and Linear.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server with hot module replacement
- Wouter for lightweight client-side routing
- Custom Vite configuration with Replit-specific plugins for development experience

**UI Component System**
- Shadcn UI component library with "new-york" style variant
- Radix UI primitives for accessible, unstyled components
- TailwindCSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for variant-based component styling
- Design system uses Inter and Space Grotesk fonts from Google Fonts

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management
- Custom API client with fetch-based request handling
- Centralized query client configuration with infinite stale time
- Error handling with custom toast notifications

**Component Structure**
The application follows a section-based landing page architecture:
- Navigation: Sticky header with smooth scrolling to sections
- Hero: Full-viewport height section with background image and CTAs
- Problem: Statistics and facts about deepfake proliferation
- Solution: Three-column capability showcase
- HowItWorks: Four-step process visualization
- Impact: Metrics dashboard with four key statistics
- Founders: Team profiles with avatars and social links
- EarlyAccess: Email signup form with success/error handling
- Footer: Multi-column link structure with social media integration

### Backend Architecture

**Server Framework**
- Express.js running on Node.js for HTTP server
- TypeScript with ESM modules for modern JavaScript features
- Custom middleware for request logging and JSON body parsing
- Vite integration for SSR in development, static serving in production

**API Design**
RESTful API endpoints:
- `POST /api/early-access`: Create early access signup with email validation
- `GET /api/early-access`: Retrieve all signups (admin functionality)

**Validation & Error Handling**
- Zod schemas for runtime type validation
- Drizzle-Zod integration for database schema validation
- Custom error transformation with zod-validation-error
- Standardized JSON response format with success/error states

### Data Storage Solution

**Database Architecture**
- PostgreSQL as the primary database (configured via Drizzle)
- Neon serverless PostgreSQL adapter for connection pooling
- Drizzle ORM for type-safe database operations
- Schema-first approach with TypeScript type inference

**Data Models**
Single table schema for MVP:
- `early_access_signups`: Stores email addresses with UUID primary keys and timestamps
- Enforces email uniqueness at database level
- Auto-generated UUIDs and timestamps

**Storage Abstraction**
- IStorage interface for dependency injection
- MemStorage implementation for in-memory development/testing
- Database storage layer ready to replace MemStorage for production
- Prevents duplicate email registrations through existence checks

### Design System

**Color Palette**
- Primary color: Blue (hsl(217 91% 45%)) for trust and credibility
- Neutral grays for backgrounds and text hierarchy
- Semantic color tokens for destructive, muted, and accent states
- Light mode only (dark mode infrastructure present but unused)

**Typography Scale**
- Hero headlines: text-5xl to text-7xl with bold weight
- Section headlines: text-3xl to text-5xl
- Body text: text-base to text-lg with relaxed leading
- Consistent font-medium/semibold/bold weight hierarchy

**Spacing System**
- Based on Tailwind's 4px unit scale
- Section padding: py-16 to py-32 for vertical rhythm
- Container: max-w-7xl with responsive horizontal padding
- Component gaps: gap-6 to gap-12 for internal spacing

**Interactive Elements**
- Custom shadow system with elevation classes (hover-elevate, active-elevate-2)
- Backdrop blur effects for navigation and hero CTAs
- Smooth scroll behavior for navigation
- Toast notifications for form feedback

### External Dependencies

**UI & Styling**
- Radix UI component primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, tooltip)
- TailwindCSS with PostCSS and Autoprefixer
- Embla Carousel for potential future carousel implementations
- React Icons (specifically Simple Icons) for social media logos

**Development Tools**
- TypeScript for static type checking
- ESBuild for production bundling
- TSX for development execution
- Drizzle Kit for database migrations

**Form Handling**
- React Hook Form for form state management
- @hookform/resolvers for validation integration
- Zod for schema validation

**Utilities**
- clsx and tailwind-merge for className composition
- date-fns for date manipulation
- nanoid for unique ID generation
- CMDK for command palette functionality (infrastructure present)

**Third-Party Services**
The application is currently configured to use:
- Neon PostgreSQL (serverless database hosting)
- Google Fonts CDN for typography
- No authentication provider currently integrated
- No email service currently integrated (ready for future implementation)