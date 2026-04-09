# Roadmap: Team Timezone Viewer

**Created:** 2026-04-08
**Granularity:** Coarse
**Coverage:** 14/14 v1 requirements mapped

## Phases

- [x] **Phase 1: Project Setup** - Initialize project structure and deployment pipeline
- [x] **Phase 2: Core Display & City Management** - Real-time timezone display with customizable city lists
- [ ] **Phase 3: Meeting Conversion & Enhancements** - Time input converter and polish features

## Phase Details

### Phase 1: Project Setup

**Goal**: Development environment ready with working deployment pipeline

**Depends on**: Nothing (first phase)

**Requirements**: None (foundation phase)

**Success Criteria** (what must be TRUE):
  1. Developer can run the application locally with hot reload working
  2. Application deploys successfully to production hosting with public URL
  3. CI/CD pipeline runs and deploys changes automatically on commit

**Plans:** 2 plans

Plans:
- [x] 01-01-PLAN.md — Scaffold Vite + React + TS project, configure Tailwind CSS, initialize shadcn/ui, create placeholder app and README
- [x] 01-02-PLAN.md — Push to GitHub and deploy to Vercel with CI/CD pipeline

### Phase 2: Core Display & City Management

**Goal**: Users can view real-time current time across multiple cities with persistent customization

**Depends on**: Phase 1

**Requirements**: DISP-01, DISP-02, DISP-03, DISP-05, CITY-01, CITY-02, CITY-03, SHAR-01, SHAR-03

**Success Criteria** (what must be TRUE):
  1. User can view current time for their selected cities with updates every second
  2. User can see date displayed when calendar day differs between timezones
  3. User can toggle between 12-hour and 24-hour time format
  4. User can add new cities to their list from available options
  5. User can remove cities from their list
  6. User's city list persists when closing and reopening the browser
  7. User's time format preference persists across browser sessions
  8. Interface works correctly on both mobile and desktop screens

**Plans:** 2 plans

Plans:
- [x] 02-01-PLAN.md — Install Luxon/Zustand, create store and timezone utils, build clock display with header toggle and remove
- [x] 02-02-PLAN.md — Add searchable city picker (Combobox) and visual verification checkpoint

### Phase 3: Meeting Conversion & Enhancements

**Goal**: Users can convert meeting times across timezones and access enhanced features including city groups and URL sharing

**Depends on**: Phase 2

**Requirements**: CONV-01, CONV-02, SHAR-02, DISP-04, CITY-04

**Success Criteria** (what must be TRUE):
  1. User can input a meeting time in their timezone (Dublin) and see converted times for all tracked cities
  2. User can adjust meeting time using a visual timeline/slider and watch all timezones update in real-time
  3. User can share their current view via a URL that others can open to see the same cities and time
  4. User can view clocks with color-coded hour blocks indicating day/night periods
  5. User can save and switch between different city groups for different teams

**Plans:** 3 plans

Plans:
- [x] 03-01-PLAN.md — Meeting planner with mode toggle, time input, timeline slider, and day/night clock tints
- [x] 03-02-PLAN.md — City group management and URL sharing with auto-load banner
- [x] 03-03-PLAN.md — Visual verification checkpoint for all Phase 3 features

**UI hint**: yes

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Project Setup | 2/2 | Complete | 2026-04-08 |
| 2. Core Display & City Management | 2/2 | Complete | 2026-04-08 |
| 3. Meeting Conversion & Enhancements | 0/3 | Planned | - |

---
*Roadmap created: 2026-04-08*
*Last updated: 2026-04-08*
