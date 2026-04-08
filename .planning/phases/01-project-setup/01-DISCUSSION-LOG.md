# Phase 1: Project Setup - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-08
**Phase:** 1-Project Setup
**Areas discussed:** Deployment platform, Project scaffolding, CI/CD approach, Initial deployment content

---

## Deployment Platform

### Hosting Provider

| Option | Description | Selected |
|--------|-------------|----------|
| Vercel | Zero-config Vite deployment, automatic HTTPS, global CDN, preview deployments. Free tier sufficient. Best for React/Vite apps. | ✓ |
| Cloudflare Pages | Excellent performance, unlimited bandwidth on free tier. Requires slightly more configuration than Vercel. | |
| Netlify | Similar to Vercel but slightly slower build times. Good if you're already using Netlify for other projects. | |

**User's choice:** Vercel (Recommended)

### Domain Setup

| Option | Description | Selected |
|--------|-------------|----------|
| Vercel subdomain | Use project-name.vercel.app for now. Can add custom domain later without code changes. | ✓ |
| Custom domain from start | Configure custom domain (e.g., timezone.yourdomain.com) during initial setup. | |

**User's choice:** Vercel subdomain (Recommended)

### Environment Variables

| Option | Description | Selected |
|--------|-------------|----------|
| None for now | Skip environment variables initially. Phase 1 is just structure and deployment — no external services yet. | ✓ |
| Set up placeholder structure | Create .env.example file with placeholder variables for future use. | |

**User's choice:** None for now (Recommended)

### Preview Deployments

| Option | Description | Selected |
|--------|-------------|----------|
| Auto-preview all branches | Vercel creates preview URL for every branch push. Useful for testing changes before merging to main. | ✓ |
| Production only | Only deploy main branch to production. Simpler but no preview URLs for feature branches. | |

**User's choice:** Auto-preview all branches (Recommended)

---

## Project Scaffolding

### Initialization Method

| Option | Description | Selected |
|--------|-------------|----------|
| Vite template | Use `npm create vite@latest` with React template. Gets us React 19, Vite 8, and standard structure instantly. | ✓ |
| Manual setup | Build from scratch with custom configuration. More control but slower initial setup. | |

**User's choice:** Vite template (Recommended)

### Language Choice

| Option | Description | Selected |
|--------|-------------|----------|
| TypeScript | Type safety helps catch timezone bugs early. Luxon has excellent TS support. CLAUDE.md recommends TypeScript. | ✓ |
| JavaScript | Simpler, faster to write. No type checking overhead. Valid for personal projects. | |

**User's choice:** TypeScript (Recommended)

### Folder Structure

| Option | Description | Selected |
|--------|-------------|----------|
| Standard Vite structure | Keep Vite's default: src/components, src/hooks, src/lib. Simple and conventional for small apps. | ✓ |
| Feature-based structure | Organize by feature: src/features/cities, src/features/clock. Better for larger apps but overkill for v1. | |
| You decide | Claude picks the most appropriate structure based on project needs. | |

**User's choice:** Standard Vite structure (Recommended)

### Tailwind Configuration

| Option | Description | Selected |
|--------|-------------|----------|
| Vite plugin | Use @tailwindcss/vite plugin for Tailwind 4.2. Simplest setup, official integration. | ✓ |
| PostCSS setup | Traditional PostCSS configuration. More verbose but compatible with older Tailwind guides. | |

**User's choice:** Vite plugin (Recommended)

---

## CI/CD Approach

### CI System

| Option | Description | Selected |
|--------|-------------|----------|
| Vercel GitHub integration | Connect GitHub repo to Vercel. Auto-deploys on every push to main, preview URLs for PRs. Zero configuration. | ✓ |
| GitHub Actions + Vercel | Use GitHub Actions for custom workflows (tests, linting) before Vercel deployment. More control but requires workflow configuration. | |

**User's choice:** Vercel GitHub integration (Recommended)

### CI Checks

| Option | Description | Selected |
|--------|-------------|----------|
| Skip for Phase 1 | Focus on getting deployment working. Add linting/testing in Phase 2 when there's code to test. | |
| Add ESLint now | Configure ESLint with React rules. Vite template includes basic setup. | |
| You decide | Claude decides based on best practices for project setup. | ✓ |

**User's choice:** You decide
**Notes:** Claude will use Vite template's default ESLint configuration with React rules.

### Repository Configuration

| Option | Description | Selected |
|--------|-------------|----------|
| Skip for now | Personal project, single developer. Branch protection adds friction without much benefit. | ✓ |
| Enable basic protection | Require PR reviews, protect main branch. Good if you want formal workflow practice. | |

**User's choice:** Skip for now (Recommended)

### Commit Message Format

| Option | Description | Selected |
|--------|-------------|----------|
| Conventional Commits | Use feat:, fix:, chore: prefixes. Makes changelog generation easier. | ✓ |
| Freeform | No specific format required. Write descriptive messages naturally. | |
| You decide | Claude picks appropriate commit style. | |

**User's choice:** Conventional Commits

---

## Initial Deployment Content

### First Page Content

| Option | Description | Selected |
|--------|-------------|----------|
| Basic app skeleton | Simple header, empty main area with "Coming soon" message, and footer. Shows the app structure without functionality. | ✓ |
| Minimal hello world | Just "Team Timezone Viewer" text. Absolute minimum to validate deployment. | |
| You decide | Claude creates appropriate initial content for validation. | |

**User's choice:** Basic app skeleton (Recommended)

### Styling

| Option | Description | Selected |
|--------|-------------|----------|
| Basic Tailwind styling | Apply minimal Tailwind classes to validate CSS setup. Clean, centered layout. | ✓ |
| Unstyled structure | Just HTML structure, no styling yet. Faster but doesn't validate CSS pipeline. | |

**User's choice:** Basic Tailwind styling (Recommended)

### Placeholder Text

| Option | Description | Selected |
|--------|-------------|----------|
| Project name only | "Team Timezone Viewer" header with "Coming soon" subtext. Clean and simple. | ✓ |
| Include description | Add brief description: "Coordinate meetings across timezones" or similar. | |
| You decide | Claude writes appropriate placeholder content. | |

**User's choice:** Project name only (Recommended)

### README Documentation

| Option | Description | Selected |
|--------|-------------|----------|
| Basic README | Include project name, setup instructions (npm install, npm run dev), and deployment info. Minimal, per CLAUDE.md guidelines. | ✓ |
| Skip for now | Add README later when there's more to document. | |
| You decide | Claude decides on README scope. | |

**User's choice:** Basic README (Recommended)

---

## Claude's Discretion

- ESLint configuration approach (decided to use Vite template's default setup with React rules)

## Deferred Ideas

None — all discussion stayed within Phase 1 scope
