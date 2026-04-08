# Phase 1: Project Setup - Context

**Gathered:** 2026-04-08
**Status:** Ready for planning

<domain>
## Phase Boundary

Setting up development environment and deployment pipeline from scratch. This phase establishes the foundation: local development with hot reload, production hosting with public URL, and automated CI/CD for continuous deployment.

</domain>

<decisions>
## Implementation Decisions

### Deployment Platform
- **D-01:** Host on Vercel (zero-config Vite deployment, free tier, automatic HTTPS, global CDN, preview deployments)
- **D-02:** Use Vercel subdomain (project-name.vercel.app) initially — custom domain can be added later without code changes
- **D-03:** No environment variables needed for Phase 1
- **D-04:** Enable auto-preview deployments for all branches (preview URL for every branch push)

### Project Scaffolding
- **D-05:** Initialize with `npm create vite@latest` using React + TypeScript template
- **D-06:** Use TypeScript for type safety (recommended in CLAUDE.md, especially valuable for timezone/datetime code)
- **D-07:** Standard Vite folder structure: src/components, src/hooks, src/lib (simple and conventional for small apps)
- **D-08:** Configure Tailwind CSS 4.2 using @tailwindcss/vite plugin (official integration, simplest setup)

### CI/CD Approach
- **D-09:** Use Vercel's GitHub integration for continuous deployment (auto-deploys on push to main, preview URLs for PRs, zero config)
- **D-10:** Skip branch protection rules for now (personal project, single developer)
- **D-11:** Use Conventional Commits format (feat:, fix:, chore: prefixes for changelog generation)

### Initial Deployment Content
- **D-12:** Deploy basic app skeleton: header, empty main area with "Coming soon" message, footer
- **D-13:** Apply basic Tailwind styling to validate CSS pipeline (clean, centered layout)
- **D-14:** Placeholder text: "Team Timezone Viewer" header with "Coming soon" subtext
- **D-15:** Create basic README.md with project name, setup instructions (npm install, npm run dev), and deployment info (minimal, per CLAUDE.md guidelines)

### Claude's Discretion
- ESLint configuration: Vite template includes basic ESLint setup with React rules — keep default configuration for Phase 1

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Technology Stack
- `CLAUDE.md` §Technology Stack — Recommended versions and rationale for React 19.2.4, Vite 8.0.7, Luxon 3.7.2, Tailwind CSS 4.2.2, and supporting libraries

### Deployment & Hosting
- `CLAUDE.md` §Deployment Recommendations — Vercel configuration details, free tier capabilities, and deployment best practices

### Code Standards
- `CLAUDE.md` §Conventions — "Simpler is better", always run tests, concise README with no emojis

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None yet — greenfield project

### Established Patterns
- None yet — this phase establishes initial patterns

### Integration Points
- GitHub repository (to be created/connected) → Vercel for deployment
- Local development environment → Vite dev server with hot module replacement

</code_context>

<specifics>
## Specific Ideas

No specific requirements — standard project setup following recommended stack from CLAUDE.md:
- React 19.2.4 for UI framework
- Vite 8.0.7 for build tool (6x faster than alternatives)
- Luxon 3.7.2 for timezone handling (will be added in Phase 2)
- Tailwind CSS 4.2.2 for styling
- TypeScript for type safety

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 01-project-setup*
*Context gathered: 2026-04-08*
