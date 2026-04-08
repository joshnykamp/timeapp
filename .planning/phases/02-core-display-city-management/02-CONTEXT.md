# Phase 2: Core Display & City Management - Context

**Gathered:** 2026-04-08
**Status:** Ready for planning

<domain>
## Phase Boundary

Real-time timezone display with customizable city lists. Users can view current time for multiple cities simultaneously with updates every second, add/remove cities from their list, toggle between 12-hour and 24-hour time format, and have their preferences persist across browser sessions. Includes responsive design for mobile and desktop, and accurate DST handling.

</domain>

<decisions>
## Implementation Decisions

### Clock Display Layout
- **D-01:** Vertical list layout with one clock per row (card-based using shadcn Card component)
- **D-02:** Each clock shows: city name (primary), current time (large), current date (small, only when different from user's local date)
- **D-03:** Clocks update every second using setInterval
- **D-04:** Use Luxon for timezone handling (per CLAUDE.md recommendation — IANA timezone database support, immutable API, DST-aware)

### City Management UI
- **D-05:** "Add City" button at the top of the clock list
- **D-06:** City picker using shadcn Combobox component (searchable dropdown)
- **D-07:** Each clock has a remove button (X icon) in the top-right corner
- **D-08:** Default cities on first visit: Dublin, LA, Moncton, Denver, Montevideo, Boston (from PROJECT.md user context)

### Time Format Toggle
- **D-09:** Toggle switch in header (12h/24h) using shadcn Switch component
- **D-10:** Format preference persists to localStorage
- **D-11:** Default to 12-hour format (more familiar for general users)

### Data Persistence
- **D-12:** Use Zustand for state management (per CLAUDE.md recommendation — lightweight, simple API, localStorage middleware)
- **D-13:** Persist selected cities and time format preference to localStorage
- **D-14:** State shape: `{ cities: string[], timeFormat: '12h' | '24h' }`

### Time Updates
- **D-15:** One setInterval per App component, not per clock (performance optimization)
- **D-16:** Update frequency: 1000ms (1 second) for smooth time changes
- **D-17:** Clean up interval on component unmount (prevent memory leaks)

### Responsive Design
- **D-18:** Mobile: single column clock list
- **D-19:** Desktop: single column clock list (same as mobile — simplicity over grid complexity)
- **D-20:** Use Tailwind responsive classes (sm:, md:, lg:) for breakpoints

### Claude's Discretion
- Exact Tailwind classes for styling (keep consistent with existing blue header)
- Error handling for invalid timezone names (catch and skip)
- Empty state message when no cities selected ("Add a city to get started")
- Loading state handling (not needed — Luxon timezone lookup is synchronous)

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Technology Stack & Libraries
- `CLAUDE.md` §Technology Stack — Luxon 3.7.2 for timezone handling, Zustand 5.0.12 for state management, React 19.2.4, Tailwind CSS 4.2.2
- `CLAUDE.md` §Recommended Stack table — Rationale for each library choice, alternatives considered

### Requirements
- `.planning/REQUIREMENTS.md` — Requirements DISP-01, DISP-02, DISP-03, DISP-05, CITY-01, CITY-02, CITY-03, SHAR-01, SHAR-03 define success criteria for this phase

### Project Context
- `.planning/PROJECT.md` — User coordinates with Dublin, LA, Moncton, Denver, Montevideo, Boston teams. Wants minimal UI, no maps, clean display.

### Code Standards
- `CLAUDE.md` §Conventions — "Simpler is better", always run tests, concise code

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/ui/` — shadcn/ui components initialized (Button, Card, Combobox, Switch available)
- `src/lib/utils.ts` — Utility functions (cn helper for Tailwind class merging)
- `src/App.tsx` — Basic layout skeleton (header/main/footer structure established)

### Established Patterns
- Tailwind CSS for styling (utility-first approach)
- Blue header (#2563eb / bg-blue-600) established as brand color
- Semantic HTML structure (header, main, footer)
- TypeScript for type safety

### Integration Points
- App.tsx main area currently shows "Coming soon" — replace with clock list component
- Header has space for time format toggle switch
- Existing Tailwind theme from shadcn/ui (Geist Variable font, dark mode support configured)

</code_context>

<specifics>
## Specific Ideas

From PROJECT.md user context:
- Default cities: Dublin, LA, Moncton, Denver, Montevideo, Boston (user's actual team locations)
- User wants "minimal UI — just names and times, no extra visualizations"
- No map displays (explicitly rejected in PROJECT.md Out of Scope)
- Always-visible tool (stays open in browser tab)

From REQUIREMENTS.md:
- Real-time updates (DISP-01) — setInterval every 1 second
- Date display only when different (DISP-02) — compare Luxon date strings
- 12h/24h toggle (DISP-03) — Switch component in header
- Responsive (DISP-05) — Tailwind mobile-first approach
- Accurate DST handling (CITY-03) — Luxon handles this automatically

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

### Reviewed Todos (not folded)
None — no pending todos matched this phase

</deferred>

---

*Phase: 02-core-display-city-management*
*Context gathered: 2026-04-08*
