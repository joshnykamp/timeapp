# Team Timezone Viewer

## What This Is

A web app that shows current time across team locations and helps schedule meetings by converting times across timezones. User keeps it open in a browser tab for constant reference when coordinating with a distributed team.

## Core Value

Instantly see what time a proposed meeting would be for everyone on the team, making it trivial to find times that work across timezones.

## Requirements

### Validated

- ✓ Display current time for multiple cities simultaneously — v1.0
- ✓ User can add and remove cities from their timezone list — v1.0
- ✓ User can input a meeting time in their timezone (Dublin) and see conversions to all other timezones — v1.0
- ✓ Clean, minimal display showing only city name and time — v1.0
- ✓ Toggle between 12-hour and 24-hour time formats — v1.0
- ✓ Persistent user preferences across browser sessions — v1.0
- ✓ Responsive design for mobile and desktop — v1.0
- ✓ Visual timeline slider for adjusting meeting times — v1.0
- ✓ Day/night color-coded clock backgrounds — v1.0
- ✓ City group management for different teams — v1.0
- ✓ URL sharing for collaborative time coordination — v1.0

### Active

(To be defined in REQUIREMENTS.md for v1.1)

### Out of Scope

- Map visualizations — adds clutter, user specifically wants to avoid this
- Mobile app — web browser is sufficient for v1
- Team member names/profiles — just tracking locations, not people
- Working hours indicators — just time display for v1
- Calendar integration — standalone tool for v1

## Context

**Current situation:**
- User coordinates with team across Dublin, LA, Moncton, Denver, Montevideo, and Boston
- Currently using world clock apps/websites but frustrated by:
  - Map displays that take up space
  - Lack of customization for specific cities
  - Difficulty adjusting time to preview meeting schedules
- Wants always-visible tool (browser tab stays open all day)

**Primary use case:**
When scheduling meetings, user needs to quickly input a potential time (e.g., "3pm my time") and see what time that would be for everyone else, to avoid scheduling meetings at 2am for someone.

## Current Milestone: v1.1 Design Refresh + Dark Mode

**Goal:** Modernize the app with a minimal monochrome design system and automatic dark mode support.

**Target features:**
- System preference-based dark mode (auto-detects OS setting)
- Minimal monochrome color palette (black/white/grays with subtle accents)
- Modern typography and text hierarchy
- Refined spacing, layout, and component density
- Updated component styling (buttons, inputs, cards, clocks)

## Current State

**v1.1 in progress** — Phase 4 complete: Dark mode infrastructure with automatic OS preference detection

**v1.0 MVP shipped** — Full-featured timezone coordination tool deployed to production. Users can view real-time clocks for multiple cities, plan meetings with visual time conversion, organize cities into groups, and share setups via URL. All data persists locally with no backend required.

**Tech stack:** React 19 + TypeScript + Vite 8 + Tailwind CSS 4.2 + Luxon 3.7 + Zustand 5.0 + next-themes 0.4.6  
**Codebase:** ~3,500 LOC TypeScript, 25 components, production bundle 165 kB gzipped  
**Deployment:** https://timeapp-vert.vercel.app/ with automatic CI/CD  
**Timeline:** v1.0 delivered April 8-9, 2026; v1.1 Phase 4 completed April 10, 2026

## Constraints

- **Platform**: Web browser — user wants it accessible everywhere without installation
- **Timeline**: No specific deadline — building for personal use
- **Simplicity**: Minimal UI — just names and times, no extra visualizations

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Time input in user's timezone only | User always thinks in Dublin time when scheduling | ✓ Validated — meeting planner uses Dublin time as reference |
| Date display when day differs | Show date only when city's day differs from local day | ✓ Good — reduces clutter while providing context when needed |
| Web-only for v1 | Browser sufficient for always-visible use case | ✓ Good — responsive design works on mobile without app overhead |
| Luxon over native Date | IANA timezone database required for DST handling | ✓ Good — zero timezone bugs, immutable API prevents errors |
| Zustand over Context | Simpler state management with built-in persistence | ✓ Good — localStorage integration seamless, minimal boilerplate |
| Client-only architecture | No authentication or backend needed for v1 | ✓ Good — instant deployment, zero operational complexity |
| URL sharing without backend | Query params sufficient for sharing city lists | ✓ Good — works instantly, no server coordination needed |
| 30-minute slider increments | Balance between precision and UI simplicity | ✓ Good — sufficient for meeting planning use case |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-10 — Phase 4 complete: Dark mode infrastructure*
