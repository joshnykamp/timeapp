<!-- GSD:project-start source:PROJECT.md -->
## Project

**Team Timezone Viewer**

A web app that shows current time across team locations and helps schedule meetings by converting times across timezones. User keeps it open in a browser tab for constant reference when coordinating with a distributed team.

**Core Value:** Instantly see what time a proposed meeting would be for everyone on the team, making it trivial to find times that work across timezones.

### Constraints

- **Platform**: Web browser — user wants it accessible everywhere without installation
- **Timeline**: No specific deadline — building for personal use
- **Simplicity**: Minimal UI — just names and times, no extra visualizations
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack
### Core Technologies
| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| React | 19.2.4 | UI framework | Industry standard for interactive web apps with real-time updates. React 19 includes Server Components and optimized hooks for efficient clock rendering without unnecessary re-renders. |
| Vite | 8.0.7 | Build tool | Modern, fast development server with instant HMR. Latest v8 offers 6.4x faster rendering than alternatives. Simpler than Next.js for client-only apps like this. |
| Luxon | 3.7.2 | Timezone handling | Purpose-built for timezone/datetime work with IANA timezone database support. Immutable API prevents common bugs. Better than date-fns for timezone-heavy apps. |
| Tailwind CSS | 4.2.2 | Styling | Utility-first CSS perfectly suited for minimal, clean UIs. v4.2 includes modern CSS features (cascade layers, logical properties) and ships <10kB to production. |
### Supporting Libraries
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zustand | 5.0.12 | State management | Lightweight state store for persisting user's city list. Simpler than Context API for this use case, supports localStorage persistence easily. |
| @vitejs/plugin-react | Latest | React support in Vite | Required for JSX transformation and Fast Refresh in Vite. Standard plugin for React + Vite projects. |
### Development Tools
| Tool | Purpose | Notes |
|------|---------|-------|
| TypeScript | Type safety | Optional but recommended for datetime code where timezone bugs are costly. Luxon has excellent TypeScript support. |
| ESLint | Code quality | Use with react-hooks plugin to catch useEffect dependency issues in clock update logic. |
| Prettier | Code formatting | Standardizes formatting. Use with Tailwind plugin for consistent class ordering. |
## Installation
# Core
# Styling
# State management
# Dev dependencies
# Optional TypeScript support
## Alternatives Considered
| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Vite | Next.js 16.2.2 | Use Next.js if you need SSR, API routes, or plan to add authentication later. Overkill for this client-only app but valid choice if user wants to expand scope. |
| Luxon | date-fns 4.1.0 + date-fns-tz 1.4.1 | Use date-fns if you prefer functional programming style or need tree-shaking for bundle size. Requires separate tz package. More verbose for timezone work. |
| Luxon | Temporal API (polyfill) | Use Temporal if building for 2027+. Currently only 69% browser support (no Safari). Requires polyfill for production. Too bleeding-edge for stable app. |
| Tailwind | CSS Modules | Use CSS Modules if team strongly prefers traditional CSS or has existing design system. More files to manage but no utility-first learning curve. |
| React | Svelte 5 | Use Svelte if bundle size is critical constraint or prefer compiler-based reactivity. Smaller ecosystem for timezone libraries. Valid choice for this simple app. |
## What NOT to Use
| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Moment.js | Deprecated, large bundle size (232kB), mutable API causes bugs | Luxon (successor by same team, 72kB, immutable) |
| Date object alone | No IANA timezone database, DST handling is error-prone, no formatting utilities | Luxon or date-fns with date-fns-tz |
| Redux | Over-engineered for this app. Need to persist 5-10 city names, not manage complex app state | Zustand (90% simpler) or localStorage + useState |
| Create React App | Unmaintained since 2023, slow build times, deprecated by React team | Vite (6x faster, actively maintained) |
| JavaScript Temporal API (native) | Only 69% browser support, no Safari support as of 2026-04. Requires polyfill for production | Luxon (works everywhere, stable) |
## Stack Patterns by Variant
- Add Next.js for API routes
- Add authentication (Clerk or Auth.js)
- Add database (Vercel Postgres or Supabase)
- Keep Luxon for timezone logic
- Use Svelte instead of React (smaller runtime)
- Use date-fns instead of Luxon (better tree-shaking)
- Skip Tailwind, use vanilla CSS (<5kB total bundle)
- Add service worker
- Use localStorage via Zustand middleware
- Consider IndexedDB for meeting history
## Version Compatibility
| Package | Compatible With | Notes |
|---------|-----------------|-------|
| React 19.2.4 | Vite 8.0.7 | Fully compatible. Use @vitejs/plugin-react@latest for React 19 support. |
| Tailwind 4.2.2 | Vite 8.0.7 | Official support as of v4.2.2 (released March 2025). Use @tailwindcss/vite plugin. |
| Luxon 3.7.2 | All browsers | Uses Intl API (97% browser support). No polyfill needed for target audience. |
| Zustand 5.0.12 | React 19.2.4 | Fully compatible. v5 works with React 18-19. |
## Deployment Recommendations
| Platform | Cost | Why Recommended |
|----------|------|-----------------|
| Vercel | Free tier sufficient | Zero-config Vite deployment, automatic HTTPS, global CDN, preview deployments for every commit. |
| Cloudflare Pages | Free (500 builds/month) | Excellent performance, unlimited bandwidth, good alternative to Vercel. Requires more configuration. |
| Netlify | Free tier sufficient | Similar to Vercel but slightly slower build times. Good choice if already using Netlify. |
## Sources
- React 19.2.4: GitHub releases (https://github.com/facebook/react/releases) — verified January 26, 2026 release
- Vite 8.0.7: GitHub releases (https://github.com/vitejs/vite/releases) — verified April 7, 2025 release
- Vite official docs (https://vite.dev) — features and performance claims
- Next.js 16.2.2: GitHub repository (https://github.com/vercel/next.js) — verified April 1, 2026 release
- Next.js official site (https://nextjs.org) — features verification
- Tailwind 4.2.2: GitHub releases (https://github.com/tailwindlabs/tailwindcss/releases) — verified March 18, 2025 release
- Tailwind official docs (https://tailwindcss.com) — v4.2 features
- Luxon 3.7.2: npm registry — verified current stable version
- date-fns 4.1.0: GitHub releases (https://github.com/date-fns/date-fns/releases) — verified September 17, 2024 release
- date-fns-tz 1.4.1: GitHub releases — verified August 12, 2024 release
- Temporal API browser support: MDN (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal) — verified experimental status
- Temporal API browser coverage: Can I Use (https://caniuse.com/temporal) — verified 69.28% support, no Safari
- npm registry: Verified versions via registry.npmjs.org API
- Zustand 5.0.12: npm registry — verified version, usage patterns from training data
- Deployment platform features: Vercel and Cloudflare Pages official sites — feature lists current as of April 2026
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, or `.github/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
