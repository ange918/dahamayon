# Grand Maître Amayon - Medium Website

## Overview

This is a conversion-focused landing page for Grand Maître Amayon, a European medium offering spiritual consultation services. The website is designed to convert visitors into WhatsApp consultations by providing an elegant, trustworthy presentation of services including love & relationships, money & prosperity, spiritual protection, tarot reading, astrology, and numerology. The site targets French-speaking European audiences (France, Belgium, Switzerland) seeking credible spiritual guidance.

The application is built as a single-page React application with a full-stack Express backend, utilizing modern web technologies for a polished, professional user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing
- **TanStack Query** (React Query) for server state management and data fetching
- **Tailwind CSS** for utility-first styling with custom design tokens

**Component Design:**
- **shadcn/ui** component library (New York style) providing pre-built, accessible UI primitives from Radix UI
- Custom design system with European mystical aesthetic featuring:
  - Cream/white backgrounds (#FDFCF6)
  - Gold accents (#D4AF37) for titles
  - Deep blue text (#1A1A2E)
  - Warm amber CTAs (#FFB347)
  - Deep night blue (#0B1D3F) for footer/bars
- Typography using Playfair Display (serif headings) and Inter (sans-serif body)
- Mobile-first responsive design with smooth scrolling

**Key Pages:**
- Single-page landing page (`/`) with comprehensive sections
- 404 Not Found page for routing errors

### Backend Architecture

**Technology Stack:**
- **Express.js** server handling HTTP requests
- **TypeScript** throughout for type safety
- **ESM modules** (ES6 import/export syntax)

**Server Structure:**
- Middleware for JSON parsing with raw body preservation
- Request/response logging with duration tracking
- Vite integration in development mode with HMR support
- Static file serving in production

**Data Layer:**
- Currently uses in-memory storage (`MemStorage` class)
- Storage interface designed for future database integration
- Prepared for CRUD operations with extensible `IStorage` interface

### Database Architecture

**ORM and Configuration:**
- **Drizzle ORM** configured for PostgreSQL dialect
- Schema location: `shared/schema.ts`
- Migration output: `./migrations` directory
- Database connection via `DATABASE_URL` environment variable
- **Neon Database** serverless PostgreSQL driver (`@neondatabase/serverless`)

**Schema Design:**
- TypeScript interfaces for domain models:
  - `Service`: Spiritual service offerings with id, name, description, icon, and benefits
  - `Testimonial`: Client testimonials with id, name, country, problem, review, and avatar
  - `FAQItem`: Frequently asked questions with id, question, and answer
- Zod integration via `drizzle-zod` for runtime validation

**Note:** The application currently operates without persistent database storage but has the infrastructure in place for PostgreSQL integration.

### External Dependencies

**Third-Party UI Libraries:**
- **Radix UI** primitives for 20+ accessible components (accordion, dialog, dropdown, popover, tabs, toast, etc.)
- **Lucide React** for icon system
- **Embla Carousel** for image carousels
- **cmdk** for command palette functionality
- **class-variance-authority** and **clsx** for conditional CSS class management

**Form Handling:**
- **React Hook Form** with **@hookform/resolvers** for form validation
- Zod schemas for type-safe validation

**Database & Session:**
- **connect-pg-simple** for PostgreSQL session storage (prepared for future use)
- **date-fns** for date manipulation

**Development Tools:**
- **Replit-specific plugins**: runtime error overlay, cartographer, dev banner
- **esbuild** for backend bundling in production
- **tsx** for running TypeScript in development
- **PostCSS** with **Autoprefixer** for CSS processing

**WhatsApp Integration:**
- Direct WhatsApp Web API integration using `wa.me` URLs
- Phone number: +33 7 80 78 26 81
- Pre-filled message templates for different consultation types

**Asset Management:**
- Static assets stored in `attached_assets/` directory
- AI-generated images for hero sections, portraits, service icons, and testimonial avatars
- Vite alias `@assets` for asset imports

**Build & Deployment:**
- Development: Vite dev server with Express middleware mode
- Production: Vite builds to `dist/public`, Express serves static files
- Type checking via TypeScript compiler (`tsc`)
- Database migrations via `drizzle-kit push`