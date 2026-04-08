# Team Timezone Viewer

## What This Is

A web app that shows current time across team locations and helps schedule meetings by converting times across timezones. User keeps it open in a browser tab for constant reference when coordinating with a distributed team.

## Core Value

Instantly see what time a proposed meeting would be for everyone on the team, making it trivial to find times that work across timezones.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Display current time for multiple cities simultaneously
- [ ] User can add and remove cities from their timezone list
- [ ] User can input a meeting time in their timezone (Dublin) and see conversions to all other timezones
- [ ] Clean, minimal display showing only city name and time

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

## Current State

**Phase 1 complete** — Project foundation established. Local development environment with Vite + React 19 + TypeScript + Tailwind CSS 4.2 is operational. Production deployment live at https://timeapp-vert.vercel.app/ with automatic CI/CD from GitHub. Ready for Phase 2 feature development (timezone display and city management).

## Constraints

- **Platform**: Web browser — user wants it accessible everywhere without installation
- **Timeline**: No specific deadline — building for personal use
- **Simplicity**: Minimal UI — just names and times, no extra visualizations

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Time input in user's timezone only | User always thinks in Dublin time when scheduling | — Pending |
| No date display on main view | User selected minimal display, though date matters when crossing day boundaries | — Pending |
| Web-only for v1 | Browser sufficient for always-visible use case | — Pending |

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
*Last updated: 2026-04-08 after Phase 1 completion*
