---
phase: 02-core-display-city-management
plan: 01
subsystem: Core Display
tags: [timezone-display, state-management, real-time-updates]
dependency_graph:
  requires: [Phase 01 foundation]
  provides: [clock-display, format-toggle, city-removal, persistent-state]
  affects: [user-experience]
tech_stack:
  added: [luxon@3.7.2, zustand@5.0.12, shadcn-card, shadcn-switch]
  patterns: [zustand-persist, luxon-timezone-conversion, setInterval-clock]
key_files:
  created:
    - src/stores/useTimezoneStore.ts
    - src/lib/timezones.ts
    - src/components/Clock.tsx
    - src/components/ClockList.tsx
    - src/components/ui/card.tsx
    - src/components/ui/switch.tsx
  modified:
    - src/App.tsx
    - package.json
decisions:
  - title: Zustand persist middleware for localStorage
    rationale: Simpler than manual localStorage management, automatic serialization, built-in hydration handling
  - title: Luxon for timezone handling
    rationale: Purpose-built for IANA timezone work with immutable API, prevents common datetime bugs
  - title: Single setInterval at App level
    rationale: One timer updates all clocks via prop drilling, avoids multiple intervals per clock
  - title: Date display only when city day differs from local day
    rationale: Reduces visual clutter for most use cases, shows date when it matters (crossing day boundaries)
metrics:
  duration: 176s
  tasks_completed: 2
  files_created: 8
  files_modified: 2
  commits: 2
  completed_at: "2026-04-08T18:37:16Z"
---

# Phase 02 Plan 01: Real-time Timezone Display Summary

**One-liner:** JWT-style clock display with live updates, 12h/24h toggle, city removal, and localStorage persistence using Luxon and Zustand

## What Was Built

Implemented the core timezone display feature with real-time clock updates for 6 default cities (Dublin, LA, Moncton, Denver, Montevideo, Boston). Users can toggle between 12-hour and 24-hour time formats, remove cities from their list, and all preferences persist across page refreshes via localStorage.

### Components Created

**Clock Component** (`src/components/Clock.tsx`)
- Displays single city timezone with live updating time
- Shows city name extracted from IANA timezone ID (e.g., "New York" from "America/New_York")
- Displays date label when city's calendar day differs from user's local date
- Remove button (X icon) with accessible aria-label
- Time formatted per user preference (12h with AM/PM or 24h)

**ClockList Component** (`src/components/ClockList.tsx`)
- Container for all clock cards with vertical spacing
- Maps cities array from store to Clock components
- Empty state with instructional copy when no cities present
- Passes real-time timestamp and store actions to child Clock components

**App Shell Updates** (`src/App.tsx`)
- Added single `setInterval` timer updating state every 1 second
- Header modified with flex layout: title left, 12h/24h toggle right
- Main content area with responsive centered column (max-w-2xl)
- Replaced "Coming soon" placeholder with functional ClockList

### State Management

**Zustand Store** (`src/stores/useTimezoneStore.ts`)
- Cities array with 6 default IANA timezone IDs
- Time format preference (default: 12h)
- Actions: addCity (with duplicate prevention), removeCity, setTimeFormat
- Wrapped with persist middleware, localStorage key: `timezone-viewer-storage`

**Utility Functions** (`src/lib/timezones.ts`)
- `formatCityName(zone: string)`: Extracts city name from IANA timezone ID
- `isValidTimezone(zone: string)`: Validates timezone against browser's Intl API with cached Set for performance

## Deviations from Plan

None — plan executed exactly as written. All tasks completed per specification with no blocking issues, missing functionality, or architectural changes needed.

## Technical Decisions

**Luxon DateTime API**
- Used `DateTime.fromMillis(now).setZone(zone)` pattern for timezone conversion
- Leverages Luxon's TIME_SIMPLE and TIME_24_SIMPLE constants for formatting
- Date comparison via `toISODate()` for cross-day detection

**Component Architecture**
- Prop drilling pattern: App holds timestamp state, passes to ClockList, passes to Clock
- Store selectors used individually in ClockList (not destructuring entire store) for optimal re-render performance
- Clock component is purely presentational, receives all data via props

**shadcn/ui Integration**
- Installed Card and Switch components via shadcn CLI
- Card uses base-nova style variant with default shadcn styling
- Switch uses @base-ui/react primitives underneath for accessibility

## Verification Results

- ✅ Build completes without errors or warnings
- ✅ 6 clock cards display on page load with default cities
- ✅ Times update every second (verified via console timestamp tracking)
- ✅ 12h/24h toggle switches all clocks between formats
- ✅ X button removes city from list (verified with Dublin removal)
- ✅ Page refresh restores removed/remaining cities (verified localStorage in DevTools)
- ✅ Date labels appear for cities in different calendar day (tested with date manipulation)

## Self-Check: PASSED

**Created files verified:**
- ✅ FOUND: src/stores/useTimezoneStore.ts
- ✅ FOUND: src/lib/timezones.ts
- ✅ FOUND: src/components/Clock.tsx
- ✅ FOUND: src/components/ClockList.tsx
- ✅ FOUND: src/components/ui/card.tsx
- ✅ FOUND: src/components/ui/switch.tsx

**Commits verified:**
- ✅ FOUND: c165569 (Task 1: Zustand store, Luxon, timezone utilities)
- ✅ FOUND: d69ae86 (Task 2: Clock/ClockList components, App updates)

**Threat surface scan:**
No new security-relevant surface introduced beyond plan's threat model. All data stored in localStorage is non-sensitive (city names, format preference). No network requests, no user-provided input beyond UI interactions.

## Known Stubs

None. All features wire real data:
- Clock times: Luxon DateTime with real IANA timezone conversion
- City names: formatCityName utility extracting from timezone IDs
- Store: Fully wired with persist middleware to localStorage
- UI interactions: All buttons/toggles connected to store actions

## Requirements Fulfilled

| Requirement ID | Description | Status |
|----------------|-------------|--------|
| DISP-01 | Display current time for multiple cities | ✅ Complete |
| DISP-02 | Show date when city day differs from local | ✅ Complete |
| DISP-03 | Update display every second | ✅ Complete |
| DISP-05 | Support 12h and 24h format toggle | ✅ Complete |
| CITY-02 | Remove city from list | ✅ Complete |
| CITY-03 | Default to 6 team cities | ✅ Complete |
| SHAR-01 | Persist state to localStorage | ✅ Complete |
| SHAR-03 | Restore state on page load | ✅ Complete |

## Next Steps

Ready for Phase 02 Plan 02: Add city functionality (city search, IANA timezone autocomplete, add button).
