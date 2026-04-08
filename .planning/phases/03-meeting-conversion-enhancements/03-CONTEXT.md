# Phase 3: Meeting Conversion & Enhancements - Context

**Gathered:** 2026-04-08
**Status:** Ready for planning

<domain>
## Phase Boundary

Meeting time conversion system with visual timeline slider, day/night visual indicators, URL sharing, and city group management. Users can input a meeting time in their timezone and see conversions across all tracked cities, adjust time with a visual slider, share their view via URL, organize cities into named groups, and see color-coded indicators for day/night hours.

</domain>

<decisions>
## Implementation Decisions

### Meeting Time Input Method
- **D-01:** Combination of text input (for precision) and slider (for convenience)
- **D-02:** Text input uses shadcn Input component (existing UI pattern)
- **D-03:** Slider enables quick time adjustment with visual feedback
- **D-04:** Both controls sync bidirectionally (changing either updates the other)

### Visual Timeline Design
- **D-05:** Horizontal 24-hour bar positioned above clock list
- **D-06:** 30-minute increment granularity for slider
- **D-07:** Timeline shows day/night periods with subtle background shading
- **D-08:** Timeline fits within max-w-2xl container (consistent with existing layout)

### Day/Night Visual Indicators
- **D-09:** Fixed hours definition: 6am-6pm local time = day, rest = night
- **D-10:** Display method: Subtle background tint on clock cards
- **D-11:** Color scheme: Warm yellow tint for day hours, cool blue-gray for night
- **D-12:** Uses Tailwind color palette for consistency (amber/blue-gray shades)

### URL Sharing Format
- **D-13:** Encode city list + optional meeting time in query parameters
- **D-14:** Format: `?cities=zone1,zone2,...&time=HH:mm` (standard query params)
- **D-15:** Auto-load cities on shared URL open (no confirmation prompt)
- **D-16:** Show banner when viewing shared configuration ("Viewing shared timezone setup")
- **D-17:** Banner includes "Save as my default" action to persist shared cities

### City Groups Management
- **D-18:** Group switcher: Dropdown in header next to time format toggle
- **D-19:** Create/edit interface: Modal dialog with form (group name + city multi-select)
- **D-20:** Use shadcn Dialog component for modal (existing pattern)
- **D-21:** User provides group name (e.g., "Engineering Team", "Sales APAC")
- **D-22:** Cities can appear in multiple groups (independent presets)
- **D-23:** Store groups in Zustand with localStorage persistence (existing pattern)
- **D-24:** Default group: "Default" contains user's current city list

### Mode Switching
- **D-25:** Toggle button in header: "Current Time" / "Plan Meeting" modes
- **D-26:** Default mode: "Current Time" view (existing behavior preserved)
- **D-27:** In "Plan Meeting" mode: time input and slider appear above clock list
- **D-28:** In "Current Time" mode: clocks show actual current time (Phase 2 behavior)
- **D-29:** Mode selection does not persist (always opens to "Current Time")

### Claude's Discretion
- Exact Tailwind classes for timeline styling and day/night tints
- Meeting time input placeholder text and format validation
- Slider handle design and interaction feedback
- Shared URL banner copy and dismiss behavior
- City group dropdown menu styling
- Empty state messages for groups ("No groups yet — create your first")

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Requirements
- `.planning/REQUIREMENTS.md` — Requirements CONV-01, CONV-02, SHAR-02, DISP-04, CITY-04 define success criteria for this phase

### Project Context
- `.planning/PROJECT.md` — User's minimal UI preference, core use case (scheduling meetings across Dublin/LA/Moncton/Denver/Montevideo/Boston)

### Technology Stack
- `CLAUDE.md` §Technology Stack — Luxon 3.7.2 for timezone conversions, Zustand 5.0.12 for state management, React 19.2.4, Tailwind CSS 4.2.2
- `CLAUDE.md` §Recommended Stack table — shadcn/ui components available

### Prior Phase Context
- `.planning/phases/02-core-display-city-management/02-CONTEXT.md` — Established patterns: Card-based vertical layout, Zustand store structure, time format toggle in header

### Code Standards
- `CLAUDE.md` §Conventions — "Simpler is better", always run tests, concise code

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/ui/card.tsx` — Card component used for clock display (established pattern)
- `src/components/ui/input.tsx` — Input component available for time entry
- `src/components/ui/switch.tsx` — Switch component pattern from time format toggle
- `src/components/ui/dialog.tsx` — Dialog component available for city group editor
- `src/components/ui/button.tsx` — Button component for mode toggle and actions
- `src/components/ui/combobox.tsx` — Combobox component for city selection (can reuse for group city picker)
- `src/components/Clock.tsx` — Existing clock display component to extend with day/night indicators
- `src/components/ClockList.tsx` — Existing clock list container to integrate with meeting planner mode
- `src/lib/timezones.ts` — Utility functions: `formatCityName()`, `isValidTimezone()`

### Established Patterns
- Zustand store with localStorage persistence (`useTimezoneStore` pattern)
- Blue header (#2563eb / bg-blue-600) with controls in right side
- Vertical card list layout (one clock per row)
- Max-w-2xl centered container for content
- Luxon DateTime for timezone conversions (`DateTime.fromMillis(now).setZone(zone)`)
- Real-time clock updates via setInterval in App.tsx (1000ms interval)
- 12h/24h time format toggle pattern (Switch in header)
- City management with add/remove actions

### Integration Points
- `src/App.tsx` — Header area for mode toggle button and group switcher dropdown
- `src/App.tsx` — Main area for timeline/input UI (appears above ClockList in "Plan Meeting" mode)
- `src/stores/useTimezoneStore.ts` — Extend store to include: `meetingTime: string | null`, `cityGroups: Record<string, string[]>`, `activeGroup: string`, actions for group management
- `src/components/Clock.tsx` — Add day/night background tint based on time shown
- URL query params — Parse on app mount, encode on share action
- ClockList component — Pass meeting time when in "Plan Meeting" mode (overrides `now` for display)

</code_context>

<specifics>
## Specific Ideas

From REQUIREMENTS.md:
- **CONV-01**: Input meeting time in user's timezone (Dublin) → converts to all tracked cities
- **CONV-02**: Visual timeline/slider for adjusting time with real-time updates
- **SHAR-02**: Share via URL that others can open to see same cities and time
- **DISP-04**: Color-coded hour blocks for day/night periods
- **CITY-04**: Save and switch between different city groups for different teams

From PROJECT.md:
- Core value: "Instantly see what time a proposed meeting would be for everyone"
- Primary use case: "Input '3pm my time' and see what time that is for everyone else"
- User wants minimal UI (no clutter)

From Phase 2 patterns:
- Vertical card layout (maintain consistency)
- Header controls pattern (mode toggle and group switcher join time format toggle)
- Real-time updates (continue 1-second interval, but show meeting time when in Plan mode)

</specifics>

<deferred>
## Deferred Ideas

None — auto mode selected recommended defaults for all gray areas

</deferred>

---

*Phase: 03-meeting-conversion-enhancements*
*Context gathered: 2026-04-08*
