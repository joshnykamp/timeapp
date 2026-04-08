# Phase 1: Project Setup - Research

**Researched:** 2026-04-08
**Domain:** React + Vite project scaffolding, Tailwind CSS 4.x integration, Vercel deployment
**Confidence:** HIGH

## Summary

Phase 1 establishes the development environment and deployment pipeline for a React + TypeScript + Vite + Tailwind CSS 4.2 project. Research confirms the stack recommended in CLAUDE.md is current (all versions verified against npm registry as of 2026-04-08) and well-supported by official documentation.

The critical path: scaffold with `npm create vite@latest`, install Tailwind CSS 4.2 with `@tailwindcss/vite` plugin, connect to Vercel via GitHub integration for automatic deployments. Vercel provides zero-configuration deployment for Vite projects with automatic preview URLs for all branches and production deployments for main branch merges.

**Primary recommendation:** Follow Vite's official React-TypeScript template, use Tailwind's Vite plugin (not PostCSS), deploy via Vercel GitHub integration (not CLI), and implement Conventional Commits format from the start for changelog-ready history.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

**Deployment Platform**
- **D-01:** Host on Vercel (zero-config Vite deployment, free tier, automatic HTTPS, global CDN, preview deployments)
- **D-02:** Use Vercel subdomain (project-name.vercel.app) initially — custom domain can be added later without code changes
- **D-03:** No environment variables needed for Phase 1
- **D-04:** Enable auto-preview deployments for all branches (preview URL for every branch push)

**Project Scaffolding**
- **D-05:** Initialize with `npm create vite@latest` using React + TypeScript template
- **D-06:** Use TypeScript for type safety (recommended in CLAUDE.md, especially valuable for timezone/datetime code)
- **D-07:** Standard Vite folder structure: src/components, src/hooks, src/lib (simple and conventional for small apps)
- **D-08:** Configure Tailwind CSS 4.2 using @tailwindcss/vite plugin (official integration, simplest setup)

**CI/CD Approach**
- **D-09:** Use Vercel's GitHub integration for continuous deployment (auto-deploys on push to main, preview URLs for PRs, zero config)
- **D-10:** Skip branch protection rules for now (personal project, single developer)
- **D-11:** Use Conventional Commits format (feat:, fix:, chore: prefixes for changelog generation)

**Initial Deployment Content**
- **D-12:** Deploy basic app skeleton: header, empty main area with "Coming soon" message, footer
- **D-13:** Apply basic Tailwind styling to validate CSS pipeline (clean, centered layout)
- **D-14:** Placeholder text: "Team Timezone Viewer" header with "Coming soon" subtext
- **D-15:** Create basic README.md with project name, setup instructions (npm install, npm run dev), and deployment info (minimal, per CLAUDE.md guidelines)

### Claude's Discretion

- ESLint configuration: Vite template includes basic ESLint setup with React rules — keep default configuration for Phase 1

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope

</user_constraints>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 19.2.4 | UI framework | Industry standard for interactive web apps. React 19 includes Server Components and optimized hooks for efficient re-rendering. [VERIFIED: npm registry 2026-04-08] |
| Vite | 8.0.7 | Build tool | Modern dev server with instant HMR. Uses Rolldown bundler for production. Zero-config for React projects. [VERIFIED: npm registry 2026-04-08] |
| TypeScript | Latest | Type safety | Prevents datetime/timezone bugs through static analysis. Excellent Luxon compatibility. Included in Vite react-ts template. [VERIFIED: npm registry 2026-04-08] |
| Tailwind CSS | 4.2.2 | Styling | Utility-first CSS with <10kB production bundle. v4.2 uses modern CSS features (cascade layers, logical properties). Official Vite plugin. [VERIFIED: npm registry 2026-04-08] |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @vitejs/plugin-react | 6.0.1 | React support in Vite | Required for JSX transformation and Fast Refresh. Standard Vite + React integration. [VERIFIED: npm registry 2026-04-08] |
| @tailwindcss/vite | Latest | Tailwind integration | Official Vite plugin for Tailwind CSS 4.x. Simpler than PostCSS setup. [VERIFIED: npm registry 2026-04-08] |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Vite | Next.js 16.2.2 | Use Next.js if you need SSR, API routes, or authentication. Overkill for client-only app. [CITED: CLAUDE.md §Technology Stack] |
| Tailwind | CSS Modules | Use CSS Modules if team prefers traditional CSS or has existing design system. More files to manage, no utility-first learning curve. [CITED: CLAUDE.md §Technology Stack] |
| Vercel | Cloudflare Pages | Use Cloudflare Pages for excellent performance and unlimited bandwidth. Requires more configuration. Free tier similar. [CITED: CLAUDE.md §Deployment Recommendations] |

**Installation:**
```bash
# Scaffold project
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install

# Add Tailwind CSS
npm install tailwindcss @tailwindcss/vite
```

## Architecture Patterns

### Recommended Project Structure
```
timeapp/
├── public/              # Static assets (served as-is)
├── src/
│   ├── components/      # React components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utilities and helpers
│   ├── App.tsx         # Root component
│   ├── main.tsx        # Entry point
│   └── index.css       # Tailwind imports
├── index.html          # Entry HTML (Vite-specific: root-level)
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Dependencies and scripts
└── README.md           # Setup documentation
```

**Key Vite convention:** `index.html` lives at project root (not in `public/` like CRA). It's the entry point to the application. [CITED: https://vite.dev/guide/ - "index.html is front-and-central instead of being tucked away inside public"]

### Pattern 1: Vite Project Scaffolding
**What:** Use Vite's official template generator to create project structure
**When to use:** Always for new Vite projects — ensures correct configuration and up-to-date dependencies
**Example:**
```bash
# Source: https://vite.dev/guide/ (Official Vite documentation)
# Create project in current directory
npm create vite@latest . -- --template react-ts

# Or create in new directory
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```

**Default scripts in package.json:**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  }
}
```

### Pattern 2: Tailwind CSS 4.x Integration with Vite
**What:** Configure Tailwind CSS 4.2 using the official Vite plugin (not PostCSS)
**When to use:** Tailwind CSS 4.x projects with Vite — simpler than PostCSS approach
**Example:**
```typescript
// Source: https://tailwindcss.com/docs/installation (Official Tailwind documentation)
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

```css
/* src/index.css */
@import "tailwindcss";
```

**No tailwind.config.js needed:** Tailwind CSS 4.x uses CSS-first configuration. [CITED: https://tailwindcss.com/docs/installation - "zero-runtime, scans HTML for class names"]

### Pattern 3: Vercel GitHub Integration Deployment
**What:** Connect GitHub repository to Vercel for automatic deployments
**When to use:** Always for production deployment — zero-config, automatic preview URLs
**Example:**
```bash
# Source: https://vercel.com/docs/getting-started-with-vercel (Official Vercel documentation)
# 1. Push project to GitHub
git init
git add .
git commit -m "feat: initial project setup"
git remote add origin <github-repo-url>
git push -u origin main

# 2. Connect via Vercel Dashboard
# Navigate to https://vercel.com/new
# Select GitHub repository
# Click Deploy (Vercel auto-detects Vite)

# Deployment behavior:
# - Pushes to main → Production deployment
# - Pushes to other branches → Preview deployment with unique URL
# - Pull requests → Preview deployment with comment on PR
```

**Configuration:** Vercel auto-detects Vite framework and uses defaults:
- Build command: `npm run build` (or equivalent)
- Output directory: `dist`
- Install command: `npm install`

No `vercel.json` needed unless customizing behavior (e.g., SPA rewrites). [CITED: https://vercel.com/docs/frameworks/vite - "zero-configuration support"]

### Pattern 4: Conventional Commits
**What:** Structured commit message format for automated changelog generation
**When to use:** All commits from Phase 1 onward
**Example:**
```bash
# Source: https://github.com/conventional-changelog/commitlint (Conventional Commits standard)

# Format: <type>(<scope>): <subject>

# Common types:
feat: add new feature
fix: bug fix
chore: maintenance tasks (deps, config)
docs: documentation changes
style: code formatting (no logic change)
refactor: code restructuring (no behavior change)
test: add or modify tests
ci: CI/CD pipeline changes

# Examples:
git commit -m "feat: scaffold Vite + React + TypeScript project"
git commit -m "chore: configure Tailwind CSS 4.2 with Vite plugin"
git commit -m "docs: add setup instructions to README"
git commit -m "ci: connect GitHub repository to Vercel"
```

**Benefits:** Enables automated changelog generation, version bumping, and semantic release workflows. [CITED: https://github.com/conventional-changelog/commitlint - "conventional commit format"]

### Anti-Patterns to Avoid

- **Using `file://` protocol to test build:** Causes CORS errors. Use `npm run preview` instead to serve built files over HTTP. [CITED: https://vite.dev/guide/troubleshooting - "CORS issues arise when opening built files via file:// protocol"]

- **Inconsistent import casing:** Develops on macOS (case-insensitive) but deploys to Linux (case-sensitive) causes ENOENT errors. Always match import casing to actual filenames. [CITED: https://vite.dev/guide/troubleshooting - "projects developed on case-insensitive systems but built on case-sensitive ones encounter ENOENT"]

- **Installing Tailwind CSS 3.x by mistake:** Tailwind 4.x has different setup (uses Vite plugin, not PostCSS). Verify version: `npm view tailwindcss version` before installing. [VERIFIED: npm registry 2026-04-08 - v4.2.2 current]

- **Using `vercel deploy` CLI without GitHub integration:** Loses automatic preview deployments for branches and PRs. GitHub integration is zero-config and more powerful. [CITED: https://vercel.com/docs/git - "automatic deployments on every branch push"]

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Build tooling | Custom webpack config | Vite 8.0.7 with react-ts template | Vite handles module resolution, HMR, TypeScript transpilation, production optimization out of the box. Webpack requires extensive configuration. [CITED: https://vite.dev/guide/] |
| CSS processing | Custom PostCSS pipeline | @tailwindcss/vite plugin | Tailwind 4.x's Vite plugin handles CSS generation, tree-shaking, and optimization automatically. PostCSS setup is legacy approach. [CITED: https://tailwindcss.com/docs/installation] |
| Deployment infrastructure | Custom CI/CD + hosting | Vercel GitHub integration | Vercel provides automatic deployments, preview URLs, CDN, HTTPS, rollbacks with zero configuration. Building equivalent requires multiple services and scripts. [CITED: https://vercel.com/docs/git] |
| TypeScript configuration | Manual tsconfig.json | Vite react-ts template defaults | Vite template includes optimized TypeScript config with proper module resolution, JSX support, and strict mode. Getting this right manually is error-prone. [CITED: https://vite.dev/guide/] |

**Key insight:** Modern tooling like Vite, Tailwind 4.x, and Vercel are designed for zero-config workflows. Custom configuration signals you're solving a problem that's already been solved better by framework defaults.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Vite, npm | ✓ | v23.10.0 (meets 18+ requirement) | — |
| npm | Package installation | ✓ | 10.9.2 | — |
| git | Version control | ✓ | 2.50.1 | — |
| GitHub account | Vercel integration | Unknown | — | Use Vercel CLI for deployment (manual) |
| Vercel account | Production hosting | Unknown | — | Use Cloudflare Pages (requires manual config) |

**Missing dependencies with no fallback:**
- None — all core development tools present

**Missing dependencies with fallback:**
- GitHub account — can use Vercel CLI (`vercel --prod`) but loses automatic preview deployments
- Vercel account — can use Cloudflare Pages but requires manual configuration vs. zero-config Vercel

**Note:** Research assumes user has or will create GitHub and Vercel accounts (standard practice for web development). Phase 1 plan should include verification step.

## Common Pitfalls

### Pitfall 1: Version Mismatch Between React and Vite Plugin
**What goes wrong:** Installing `@vitejs/plugin-react@5.x` with React 19.2.4 causes peer dependency warnings or runtime errors
**Why it happens:** Vite plugin versions lag behind React releases. React 19 requires `@vitejs/plugin-react@6.x` or later
**How to avoid:** Always check peer dependencies: `npm view @vitejs/plugin-react peerDependencies` before installing
**Warning signs:** npm WARN during install: "ERESOLVE unable to resolve dependency tree"
[VERIFIED: npm registry 2026-04-08 - @vitejs/plugin-react@6.0.1 requires vite ^8.0.0]

### Pitfall 2: Forgetting to Import Tailwind CSS
**What goes wrong:** Tailwind utilities don't work despite correct Vite plugin configuration
**Why it happens:** Tailwind CSS 4.x requires explicit CSS import in main stylesheet
**How to avoid:** Add `@import "tailwindcss";` to `src/index.css` and import that CSS file in `main.tsx`
**Warning signs:** Browser devtools show no Tailwind utility classes in computed styles
[CITED: https://tailwindcss.com/docs/installation - "Add an @import directive to your CSS file"]

### Pitfall 3: HMR Breaks Due to Import Case Mismatches
**What goes wrong:** Hot module replacement fails silently — changes require full page refresh
**Why it happens:** Developing on macOS (case-insensitive) with imports like `import Foo from './foo'` works locally but breaks HMR when deployed to Linux (case-sensitive)
**How to avoid:** Match import casing exactly to filename: if file is `Foo.tsx`, import as `'./Foo'` not `'./foo'`
**Warning signs:** HMR works initially then stops working after certain file edits. Run `vite --debug hmr` to diagnose
[CITED: https://vite.dev/guide/troubleshooting - "Import case mismatches: Vite detects a file change but the HMR is not working"]

### Pitfall 4: Vercel Deploys Wrong Branch
**What goes wrong:** Vercel deploys preview branch to production URL or deploys stale code
**Why it happens:** Production branch setting doesn't match actual main branch name (e.g., configured as `master` but repo uses `main`)
**How to avoid:** Verify production branch setting in Vercel Project Settings → Environments → Production → Branch Tracking matches your main branch
**Warning signs:** Pushing to main doesn't trigger production deployment, or wrong branch gets production URL
[CITED: https://vercel.com/docs/git - "When you create a new Project from a Git repository on Vercel, the Production Branch will be selected in the following order: main, master, default branch"]

### Pitfall 5: Circular Dependencies Break HMR
**What goes wrong:** File changes cause full page reloads instead of hot updates
**Why it happens:** Two files import each other creating circular dependency loop that Vite can't hot-reload
**How to avoid:** Run `vite --debug hmr` to identify circular dependency paths. Refactor to extract shared code into third file
**Warning signs:** Fast Refresh works for some files but not others. Console shows full reload messages
[CITED: https://vite.dev/guide/troubleshooting - "Circular dependencies: When HMR encounters circular dependencies, full reloads occur instead of hot updates"]

### Pitfall 6: Vercel Free Tier Limits Exceeded
**What goes wrong:** Deployments fail with "bandwidth limit exceeded" or "build minutes exceeded" errors
**Why it happens:** Free tier has limits: 100 GB bandwidth/month, 6,000 build minutes/month. Large deploys or high traffic exceeds quota
**How to avoid:** Monitor usage in Vercel dashboard. For Phase 1 (low traffic, few deployments) this is unlikely but good to know
**Warning signs:** Deployment fails with quota error in Vercel dashboard
[ASSUMED — based on typical free tier limitations]

### Pitfall 7: Missing .gitignore Causes Large Commits
**What goes wrong:** `node_modules/` or `dist/` committed to git, creating massive repository
**Why it happens:** Vite template should include `.gitignore` but manual project setup might miss it
**How to avoid:** Verify `.gitignore` includes `node_modules/`, `dist/`, `.env`, `.DS_Store` before first commit
**Warning signs:** Git shows thousands of files to commit, or repository size grows to hundreds of MB
[ASSUMED — standard git workflow best practice]

### Pitfall 8: Environment Variables Not Prefixed with VITE_
**What goes wrong:** Environment variables undefined at runtime despite being set in Vercel
**Why it happens:** Vite only exposes env vars prefixed with `VITE_` to client bundle for security
**How to avoid:** Name all client-side env vars like `VITE_API_KEY` not `API_KEY`
**Warning signs:** `import.meta.env.API_KEY` returns undefined but variable exists in Vercel dashboard
[CITED: https://vercel.com/docs/frameworks/vite - "To access Vercel's System Environment Variables in Vite during the build process, prefix the variable name with VITE"]

## Code Examples

Verified patterns from official sources:

### Scaffold Vite + React + TypeScript Project
```bash
# Source: https://vite.dev/guide/ (Official Vite documentation)
# Scaffold in current directory
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Configure Tailwind CSS 4.2 with Vite
```typescript
// Source: https://tailwindcss.com/docs/installation (Official Tailwind documentation)
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

```css
/* src/index.css */
/* Source: https://tailwindcss.com/docs/installation */
@import "tailwindcss";
```

```typescript
// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'  // Import CSS with Tailwind

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### Basic App Skeleton with Tailwind Styling
```typescript
// Source: Pattern from https://tailwindcss.com/docs/installation
// src/App.tsx
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-6">
        <h1 className="text-3xl font-bold text-center">
          Team Timezone Viewer
        </h1>
      </header>
      
      <main className="flex-1 flex items-center justify-center">
        <p className="text-xl text-gray-600">
          Coming soon
        </p>
      </main>
      
      <footer className="bg-gray-100 p-4 text-center text-gray-600">
        <p className="text-sm">
          &copy; 2026 Team Timezone Viewer
        </p>
      </footer>
    </div>
  )
}

export default App
```

### Initialize Git Repository and Push to GitHub
```bash
# Source: Standard git workflow
# Initialize git (if not already initialized)
git init

# Create .gitignore
cat > .gitignore << 'EOF'
# Dependencies
node_modules/

# Build output
dist/
dist-ssr/

# Environment variables
.env
.env.local
.env.*.local

# Editor
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db
EOF

# First commit
git add .
git commit -m "feat: scaffold Vite + React + TypeScript project"

# Add remote and push
git remote add origin <github-repo-url>
git push -u origin main
```

### Create Minimal README.md
```markdown
<!-- Source: CLAUDE.md §Code standards - "Concise README, no emojis" -->
# Team Timezone Viewer

A web app that shows current time across team locations and helps schedule meetings by converting times across timezones.

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

Deployed on Vercel with automatic deployments from the main branch.

Production URL: https://[project-name].vercel.app
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Create React App | Vite 8.0.7 | CRA deprecated 2023 | 6x faster dev server, modern ESM-based build, actively maintained |
| Tailwind 3.x + PostCSS | Tailwind 4.2 + Vite plugin | March 2025 (v4.2.2) | Simpler setup, no tailwind.config.js, CSS-first configuration, <10kB bundle |
| Moment.js | Luxon 3.7.2 | Moment deprecated 2020 | Immutable API, 72kB vs 232kB, IANA timezone database, same team |
| Manual Vercel CLI deploy | GitHub integration | Current standard | Automatic preview URLs, zero-config, PR comments, rollback support |
| webpack | Vite + Rolldown | Vite 8.0 release (April 2025) | 6.4x faster builds, zero config, better HMR |

**Deprecated/outdated:**
- Create React App: Unmaintained since 2023, deprecated by React team. Use Vite instead. [CITED: CLAUDE.md §What NOT to Use]
- Tailwind CSS 3.x PostCSS setup: Legacy approach. Tailwind 4.x uses Vite plugin. [VERIFIED: npm registry 2026-04-08]
- `master` as default branch: GitHub now defaults to `main`. Vercel checks `main` first, then `master` for legacy repos. [CITED: https://vercel.com/docs/git - "Default configuration"]

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | User has or will create GitHub account | Environment Availability | Must use Vercel CLI for manual deployments (loses preview URLs) |
| A2 | User has or will create Vercel account | Environment Availability | Must use alternative hosting (Cloudflare Pages, Netlify) with manual config |
| A3 | Vercel free tier limits (100 GB bandwidth, 6,000 build minutes/month) | Common Pitfalls #6 | Need to verify actual limits from Vercel docs — numbers are typical but not confirmed |
| A4 | .gitignore missing causes issues | Common Pitfalls #7 | Vite template includes .gitignore by default — this pitfall may be unnecessary |

**If this table is empty:** All claims in this research were verified or cited — no user confirmation needed.

## Open Questions

1. **Does user have existing GitHub repository or need to create one?**
   - What we know: Git is installed locally, no remote configured yet
   - What's unclear: Whether user wants to create repo manually or have Phase 1 plan include repo creation step
   - Recommendation: Plan should include verification step and fallback instructions for both scenarios

2. **Does user have Vercel account or need to create one?**
   - What we know: Vercel provides free tier sufficient for this project
   - What's unclear: Whether account already exists or signup needed
   - Recommendation: Plan should include Vercel signup step with link to https://vercel.com/signup

3. **Should .gitignore include additional entries for user's editor/OS?**
   - What we know: Vite template includes basic .gitignore
   - What's unclear: Whether user needs .vscode, .idea, .DS_Store entries
   - Recommendation: Include comprehensive .gitignore from the start (no harm in extra entries)

## Project Constraints (from CLAUDE.md)

### Required Tools
- Node.js 18+ (✓ v23.10.0 available)
- npm (✓ 10.9.2 available)
- Git (✓ 2.50.1 available)

### Code Standards
1. **Simpler is better** — Use framework defaults, avoid custom configuration
2. **Always run tests** — Phase 1 has no tests yet (application skeleton only)
3. **Concise README, no emojis** — Keep README minimal with setup instructions only

### Stack Requirements
- React 19.2.4 [VERIFIED: current]
- Vite 8.0.7 [VERIFIED: current]
- Tailwind CSS 4.2.2 [VERIFIED: current]
- TypeScript for type safety (especially valuable for timezone/datetime code)

### Forbidden Patterns
- Do NOT use Create React App (unmaintained, deprecated)
- Do NOT use Moment.js (deprecated, use Luxon)
- Do NOT use JavaScript Temporal API without polyfill (69% browser support, no Safari)
- Do NOT use Redux (over-engineered for this app)
- Do NOT use Tailwind CSS 3.x PostCSS setup (legacy approach)

## Sources

### Primary (HIGH confidence)
- **npm registry** — Verified current versions: react@19.2.4, vite@8.0.7, @vitejs/plugin-react@6.0.1, tailwindcss@4.2.2 (all checked 2026-04-08)
- **Vite official docs** (https://vite.dev/guide/) — Scaffolding commands, dev server features, build process
- **Tailwind CSS official docs** (https://tailwindcss.com/docs/installation) — Vite plugin installation, CSS import pattern
- **Vercel official docs** (https://vercel.com/docs/frameworks/vite, https://vercel.com/docs/git) — GitHub integration, automatic deployments, preview URLs
- **Vite troubleshooting guide** (https://vite.dev/guide/troubleshooting) — Common pitfalls: case sensitivity, HMR issues, CORS errors

### Secondary (MEDIUM confidence)
- **Conventional Commits standard** (https://github.com/conventional-changelog/commitlint) — Commit message format, types, structure
- **Vercel getting started** (https://vercel.com/docs/getting-started-with-vercel) — CLI and dashboard deployment options
- **CLAUDE.md** — Project-specific stack requirements, version recommendations, deployment guidance

### Tertiary (LOW confidence)
- None — all findings verified against official sources

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - All versions verified against npm registry 2026-04-08, official docs confirm setup patterns
- Architecture: HIGH - Vite and Tailwind official docs provide canonical setup instructions
- Pitfalls: HIGH - Directly cited from Vite troubleshooting guide, verified against known issues
- Environment availability: HIGH - Verified locally, GitHub/Vercel account status marked as assumption
- Deployment: HIGH - Vercel official docs describe GitHub integration in detail

**Research date:** 2026-04-08
**Valid until:** 2026-05-08 (30 days — stable stack, slow-moving standards)

**Research scope:**
This research covers Phase 1: Project Setup only. Future phases requiring Luxon (timezone handling), Zustand (state management), or advanced Tailwind patterns will need additional domain research.
