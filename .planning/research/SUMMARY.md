# Project Research Summary

**Project:** Team Timezone Viewer
**Domain:** Timezone/World Clock Web Application
**Researched:** 2026-04-08
**Confidence:** HIGH

## Executive Summary

This is a browser-based timezone display and meeting coordination tool for distributed teams. Expert implementations prioritize accurate timezone handling (using IANA database via browser APIs), efficient real-time updates (single time source pattern), and clean component separation (presentation/service layers). The recommended approach uses React 19 with Vite for fast development, Luxon 3.7.2 for timezone calculations, and Tailwind CSS 4.2.2 for minimal UI, avoiding over-engineering (no SSR needed) while ensuring accuracy.

The primary risk is timezone handling errors, particularly around DST transitions. Eight critical pitfalls were identified: DST ambiguous hours, missing DST hours, incorrect UTC storage, date parsing inconsistencies, outdated timezone databases, abbreviation collisions, date boundary display gaps, and hardcoded offsets. Prevention requires using IANA timezone IDs (never offsets or abbreviations), validating time input during DST transitions, and displaying date indicators when timezones cross midnight boundaries.

Research indicates a clear two-phase approach: Phase 1 establishes core clock display with accurate timezone handling (addressing 5 of 8 critical pitfalls immediately), while Phase 2 adds meeting time conversion with input validation (addressing the remaining 3 pitfalls). This ordering allows incremental delivery while preventing technical debt that would require data migration later.

## Key Findings

### Recommended Stack

The stack prioritizes accurate timezone handling and fast development over unnecessary complexity. React 19 provides efficient re-rendering for real-time clocks, Vite 8.0.7 delivers 6.4x faster builds than alternatives, and Luxon 3.7.2 offers purpose-built timezone support with immutable APIs that prevent common bugs. Tailwind CSS 4.2.2 ships under 10kB to production while enabling rapid UI iteration. Zustand 5.0.12 provides lightweight state persistence without Redux complexity.

**Core technologies:**
- **React 19.2.4:** UI framework with optimized hooks for efficient clock rendering without unnecessary re-renders
- **Vite 8.0.7:** Modern build tool with instant HMR, simpler than Next.js for client-only applications
- **Luxon 3.7.2:** Purpose-built for timezone work with IANA database support and immutable API
- **Tailwind CSS 4.2.2:** Utility-first CSS ideal for minimal UIs, ships <10kB to production
- **Zustand 5.0.12:** Lightweight state management for persisting city lists via localStorage

**Key rejection:** Avoid Moment.js (deprecated since 2023, 232kB bundle, mutable API causes bugs), Create React App (unmaintained since 2023), and native JavaScript Date alone (no IANA timezone database, error-prone DST handling).

### Expected Features

Analysis of popular timezone tools (Every Time Zone, World Time Buddy, TimeAndDate.com, Savvy Time) reveals clear feature expectations and differentiation opportunities.

**Must have (table stakes):**
- Display current time for multiple cities with real-time updates
- Add/remove cities from customizable list
- Time format toggle (12h/24h) with persistence
- Accurate timezone calculations handling DST transitions
- Date display when calendar day differs across timezones
- Time conversion input (enter time in one zone, see all others)
- Responsive interface for mobile usage

**Should have (competitive):**
- One-click URL sharing (low effort, high value for coordination)
- Working hours indicators showing typical availability
- Daylight saving warnings when DST affects meeting times
- Color-coded hour blocks for visual day/night distinction
- Meeting time finder identifying optimal windows
- Visual timeline/slider for scanning business hours

**Defer (v2+):**
- Visual timeline/slider (high complexity, nice-to-have, current approach solves core need)
- Meeting scheduling assistant (complex business logic, requires configuration UI)
- Calendar export (requires backend for proper iCal generation)
- Saved city groups (power user feature, not blocking)

**Explicit anti-features:** No map visualizations (user rejected, adds clutter), no weather integration (scope creep), no team member profiles (adds auth complexity), no native mobile apps (responsive web sufficient).

### Architecture Approach

Standard architecture follows three-layer pattern: Presentation (React components for clock display, meeting planner, city manager), State Management (application state with cities list and current time), and Service Layer (time updates, timezone conversion via Intl API, localStorage persistence). This separation enables framework-agnostic business logic, isolated testable components, and clear boundaries.

**Major components:**
1. **Clock Display/List** — Renders current time for each city using Intl.DateTimeFormat, single time source updated every second
2. **Meeting Planner** — Converts input time to all tracked timezones, validates against DST gaps
3. **City Manager** — Add/remove interface with timezone autocomplete, persists to localStorage
4. **Time Service** — Maintains current time via setInterval, single source of truth for all displays
5. **TZ Converter** — Wraps Intl.DateTimeFormat for timezone conversions, uses IANA IDs exclusively

**Critical patterns:**
- **Browser-native timezone handling:** Use Intl.DateTimeFormat exclusively, avoiding external timezone libraries (zero bundle size, always up-to-date)
- **Single source of truth:** One current time value updated at intervals, all clocks derive from this (ensures synchronization)
- **Immutable time calculations:** Never mutate Date objects, always create new instances (prevents subtle bugs)
- **IANA IDs only:** Store timezone identifiers ("Europe/Dublin"), never offsets or abbreviations (prevents DST failures)

### Critical Pitfalls

Eight critical pitfalls were identified with specific prevention strategies and phase mappings:

1. **DST Ambiguous Hours (Fall Back)** — When clocks fall back, one hour repeats twice (e.g., 1:30 AM occurs in both daylight and standard time). Prevention: Show UTC offset to clarify which instance, validate meeting times for ambiguity, store timezone ID + UTC timestamp. Address in Phase 1.

2. **Missing DST Hours (Spring Forward)** — When clocks spring forward, an hour disappears (2:00-2:59 AM doesn't exist). Prevention: Validate time input against timezone rules, show UI message for non-existent times, use Temporal API's rejection mode. Address in Phase 2 (meeting converter).

3. **Storing Only UTC Without Timezone Context** — Converting future events to UTC loses original intent if timezone rules change. Prevention: Store both timezone ID and local time for future events, recalculate from IANA database on display. Address in Phase 2 (if scheduling added).

4. **Date-Only String Parsing Inconsistency** — JavaScript interprets "2026-04-15" as UTC midnight but "2026-04-15T09:00" as local time. Prevention: Always use ISO 8601 with explicit timezone, prefer Temporal API or explicit format specification. Address in Phase 2 (date selection).

5. **Outdated IANA Timezone Database** — Timezone rules change frequently; stale data causes wrong calculations. Prevention: Rely on browser-native timezone updates via OS, test with future dates. Address in Phase 1 (use Intl.DateTimeFormat).

6. **Timezone Abbreviation Collisions** — "CST" means Central/China/Cuba time; "IST" means India/Israel/Irish time. Prevention: Always use IANA IDs internally, display city names in UI. Address in Phase 1 (UI design).

7. **Ignoring Local Date Boundary Shifts** — Time conversion can change calendar date (11 PM LA = 7 AM next day Dublin). Prevention: Show date indicators when timezones cross midnight, use relative labels like "tomorrow". Address in Phase 1 (core display).

8. **Hardcoding Timezone Offsets** — Storing offsets like "UTC-5" instead of "America/New_York" fails during DST. Prevention: Always store IANA IDs, calculate offsets dynamically. Address in Phase 1 (data model).

## Implications for Roadmap

Based on research, a two-phase roadmap addresses dependencies, prevents technical debt, and enables incremental delivery. Phase 1 establishes the foundation with accurate timezone handling patterns that are costly to fix later, while Phase 2 adds input/conversion features that build on this foundation.

### Phase 1: Core Time Display

**Rationale:** Foundation phase that establishes patterns for timezone handling. Must come first because incorrect timezone patterns (hardcoded offsets, abbreviations, missing date boundaries) require data migration to fix later. Addresses 5 of 8 critical pitfalls immediately and delivers value quickly.

**Delivers:** Working world clock showing real-time updates for multiple cities with accurate timezone calculations. Users can view current time across team locations.

**Features from research:**
- Display current time for multiple cities (table stakes)
- Add/remove cities from list (table stakes)
- Time format toggle 12h/24h (table stakes)
- Date display when crossing midnight boundary (table stakes, addresses Pitfall 7)
- Responsive interface (table stakes)

**Avoids critical pitfalls:**
- Pitfall 5: Uses Intl.DateTimeFormat (browser-native timezone updates)
- Pitfall 6: Displays city names, never abbreviations
- Pitfall 7: Shows date indicators when timezones cross midnight
- Pitfall 8: Uses IANA IDs exclusively, never hardcoded offsets
- Pitfall 1: Shows UTC offset for DST clarity

**Stack elements:**
- React 19.2.4 with Vite 8.0.7 for fast development
- Luxon 3.7.2 for timezone conversions
- Tailwind CSS 4.2.2 for minimal UI
- Zustand 5.0.12 for city list persistence

**Architecture components:**
- Clock Display and ClockList components
- Time Service (useCurrentTime hook)
- TZ Converter service
- Storage service (localStorage wrapper)

**Research flag:** Standard patterns documented. No additional research needed.

### Phase 2: Meeting Time Converter

**Rationale:** Builds on Phase 1 foundation to add input and conversion features. Must come second because it depends on timezone handling patterns established in Phase 1. Adds the remaining 3 critical pitfall preventions that only matter with user input.

**Delivers:** Users can input a proposed meeting time and see conversions across all tracked timezones, enabling "what time is 3pm Dublin for everyone?" workflows.

**Features from research:**
- Time conversion input (table stakes)
- Working hours indicators (differentiator)
- Daylight saving warnings (differentiator)
- One-click URL sharing (low-effort differentiator)

**Addresses remaining pitfalls:**
- Pitfall 2: Validates input against DST gaps, rejects non-existent times
- Pitfall 3: If scheduling future events, stores timezone ID + local time
- Pitfall 4: Handles date selection with explicit timezone context

**Builds on Phase 1:**
- Reuses TZ Converter service for conversions
- Extends Clock Display with input mode
- Uses same IANA ID patterns established in Phase 1

**Research flag:** Standard patterns for time input validation. Consider deeper research only if adding complex scheduling logic beyond basic conversion.

### Phase 3 (Post-MVP): Enhanced Features

**Rationale:** Polish and competitive features that differentiate but aren't essential for launch. Only pursue after core functionality validated with users.

**Potential features:**
- Visual timeline/slider (high complexity, significant differentiator)
- Meeting time finder with constraint solving
- Calendar export (.ics generation)
- Saved city groups for different teams
- Color-coded hour blocks

**Research flag:** Visual timeline will need additional research for implementation patterns (drag interactions, responsive timeline rendering). Standard components can proceed without research.

### Phase Ordering Rationale

This two-phase structure (Foundation + Conversion) aligns with research findings:

1. **Dependency order:** Architecture research shows service layer must precede complex features. Phase 1 establishes timezone conversion service that Phase 2 builds upon.

2. **Pitfall prevention:** 5 of 8 critical pitfalls affect data model and must be addressed in Phase 1. Fixing later requires migration. Remaining 3 pitfalls only matter with user input (Phase 2).

3. **Incremental value:** Phase 1 delivers working world clock users can immediately use for checking team times. Phase 2 adds coordination features.

4. **Technical debt avoidance:** Research shows hardcoded offsets, abbreviations, and missing date boundaries are expensive to fix retroactively. Phase 1 establishes correct patterns from start.

5. **Feature dependencies:** Features research shows time conversion depends on accurate timezone display. Meeting planning depends on conversion. Linear dependency chain.

### Research Flags

**Phases with standard patterns (skip additional research):**
- **Phase 1 (Core Time Display):** Extremely well-documented domain. Intl.DateTimeFormat, React hooks, localStorage patterns are standard. Architecture research provides complete implementation patterns.
- **Phase 2 (Meeting Converter):** Standard form input with timezone validation. Patterns documented in Architecture and Pitfalls research.

**Potential research needs for post-MVP:**
- **Visual timeline (if pursuing):** Complex interaction pattern. Would need research on timeline libraries (vis-timeline, react-timelines-chart), drag-and-drop state management, responsive timeline rendering.
- **Meeting scheduling assistant (if pursuing):** Constraint satisfaction algorithms. Would need research on scheduling logic, working hours configuration UX, optimal slot finding.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All recommendations verified via GitHub releases, npm registry, official docs. Version numbers confirmed current as of April 2026. |
| Features | HIGH | Direct analysis of 4 popular tools (Every Time Zone, World Time Buddy, TimeAndDate.com, Savvy Time). Clear patterns across market. |
| Architecture | HIGH | Based on official MDN docs for Intl API, established React patterns, multiple open-source implementations reviewed. |
| Pitfalls | HIGH | Sourced from authoritative references (TC39 Temporal proposal, MDN, Jon Skeet's timezone writings, established timezone library documentation). |

**Overall confidence:** HIGH

Research quality is strong across all areas. Stack recommendations verified with primary sources, features analyzed from current production apps, architecture patterns drawn from official documentation, and pitfalls sourced from authoritative domain experts.

### Gaps to Address

While confidence is high overall, several areas need attention during implementation:

- **Browser compatibility baseline:** Research assumes modern browsers with full Intl.DateTimeFormat support. Need to confirm minimum browser version requirements and decide if polyfills needed for older browsers (IE11, Safari < 14).

- **City-to-timezone mapping:** Research recommends hardcoded city list for v1 but doesn't provide specific mapping. Need to create curated list of ~50-100 common cities with IANA IDs during Phase 1 implementation.

- **Performance at scale:** Research notes re-rendering concerns above 10 cities, but user's actual city count unknown. Plan to implement React.memo optimization in Phase 1 proactively rather than waiting for performance issues.

- **DST transition dates for testing:** Research emphasizes testing during DST transitions. Need to identify specific test dates (March 10, 2026 spring forward; November 1, 2026 fall back for US) and mock system date in tests.

- **URL state encoding format:** Research mentions URL sharing as differentiator but doesn't specify encoding scheme. Need to design URL parameter format during Phase 2 (e.g., `?cities=dublin,la,moncton&time=1700000000`).

## Sources

### Primary (HIGH confidence)
- React 19.2.4 GitHub releases (https://github.com/facebook/react/releases)
- Vite 8.0.7 GitHub releases (https://github.com/vitejs/vite/releases)
- Next.js 16.2.2 GitHub repository (https://github.com/vercel/next.js)
- Tailwind 4.2.2 GitHub releases (https://github.com/tailwindlabs/tailwindcss/releases)
- Luxon 3.7.2 npm registry verification
- date-fns 4.1.0 and date-fns-tz 1.4.1 GitHub releases
- MDN Intl.DateTimeFormat documentation (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
- TC39 Temporal Proposal (https://tc39.es/proposal-temporal/docs/)
- Can I Use browser support data (https://caniuse.com/temporal) — 69.28% support for Temporal API
- IANA Time Zone Database (https://www.iana.org/time-zones)
- Every Time Zone (everytimezone.com) — direct app analysis
- World Time Buddy — direct app analysis

### Secondary (MEDIUM confidence)
- TimeAndDate.com World Clock — feature survey of established tool
- Savvy Time — feature analysis
- Zustand 5.0.12 npm registry — version verified, usage patterns from ecosystem knowledge
- Deployment platform features (Vercel, Cloudflare Pages) — official site feature lists
- Jon Skeet timezone writings (codeblog.jonskeet.uk) — "Storing UTC is Not a Silver Bullet"
- "Falsehoods Programmers Believe About Time" (Creative Deletion) — comprehensive reference
- Moment Timezone documentation — DST handling patterns
- GitHub repository surveys — common patterns in timezone applications

---
*Research completed: 2026-04-08*
*Ready for roadmap: yes*
