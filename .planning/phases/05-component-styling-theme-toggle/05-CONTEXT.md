# Phase 5: Component Styling & Theme Toggle - Context

**Gathered:** 2026-04-10
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase refines all visual components to work beautifully in both light and dark themes, adds manual theme control UI, and establishes the minimal monochrome aesthetic. It builds on Phase 4's theme infrastructure (next-themes + Zustand state) to enable user control and visual polish.

**In scope:**
- Add theme toggle UI control (sun/moon/system)
- Refactor Clock.tsx day/night tinting for dark mode compatibility
- Transform header from blue accent to monochrome
- Refine component spacing for generous minimal aesthetic
- Subtle polish pass on buttons/inputs
- Verify all components display correctly in both themes

**Out of scope:**
- FOUC prevention (Phase 6)
- Typography refinement (Phase 6)
- Contrast validation (Phase 6)
- New components or features beyond styling

</domain>

<decisions>
## Implementation Decisions

### Theme Toggle Control
- **D-01:** Place theme toggle in header, right side — keeps all controls together, most discoverable location
- **D-02:** Use icon button cycle pattern — click cycles through Light (sun) → Dark (moon) → System (monitor icon)
- **D-03:** Single click to switch — simpler than dropdown, cleaner than three-state switch
- **D-04:** Use next-themes' `setTheme()` to update both next-themes state and Zustand store (already synced via Phase 4)

### Clock Day/Night Tinting
- **D-05:** Implement subtle dark mode variants — same day/night logic, different color palettes
- **D-06:** Light mode day: warm amber tone (current bg-amber-50 or similar)
- **D-07:** Light mode night: cool slate tone (current bg-slate-900/10 or similar)
- **D-08:** Dark mode day: warmer dark tone (preserves day indicator without jarring brightness)
- **D-09:** Dark mode night: cooler dark tone (preserves night indicator with subtle contrast)
- **D-10:** Preserve the atmospheric day/night feel — colors communicate time of day at a glance

### Header Monochrome Styling
- **D-11:** Replace bg-blue-600 with dark gray / near-black background
- **D-12:** Light mode header: dark gray (creates hierarchy against white/light body)
- **D-13:** Dark mode header: slightly lighter than body background for contrast
- **D-14:** Keep white / near-white text on header for high contrast and readability
- **D-15:** Header text color stays consistent across themes (always high contrast with header bg)

### Component Spacing & Density
- **D-16:** Use generous spacing throughout — matches "generous minimal aesthetic" requirement (COMP-02)
- **D-17:** Increase card padding beyond current defaults — components should breathe
- **D-18:** Touch targets 44px minimum for accessibility and mobile usability
- **D-19:** Larger margins between components — avoid cramped feeling

### Button & Input Polish
- **D-20:** Add subtle refinements to buttons and inputs (beyond just spacing changes)
- **D-21:** Refine border radius for consistency — modern but not overly rounded
- **D-22:** Polish hover states — smooth transitions, appropriate feedback
- **D-23:** Refine focus rings — visible but not jarring, meets accessibility standards
- **D-24:** Keep shadcn/ui as base — refinements should enhance, not replace

### Claude's Discretion
- Exact color values for day/night dark mode variants (must maintain contrast and atmosphere)
- Specific padding values for generous spacing (as long as it feels spacious)
- Border radius values for subtle refinements
- Transition timing for hover states

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase Dependencies
- `.planning/phases/04-dark-mode-infrastructure/04-CONTEXT.md` — Theme infrastructure decisions (next-themes, Zustand integration, class-based dark mode)
- `.planning/phases/04-dark-mode-infrastructure/04-SUMMARY.md` — What was built in Phase 4 (ThemeProvider setup, theme state, CSS tokens)

### Requirements
- `.planning/REQUIREMENTS.md` — THEME-02, COLOR-01, COLOR-03, COLOR-04, COMP-01, COMP-02, COMP-03, COMP-04

### Codebase Files to Modify
- `src/components/Clock.tsx` — Day/night tinting logic (lines 36-39: current bg-amber-50 and bg-slate-900/10)
- `src/App.tsx` — Header styling (line ~90+: current bg-blue-600)
- `src/components/ModeToggle.tsx` — Theme toggle component (if exists, otherwise create)
- `src/components/ui/button.tsx` — Button refinements
- `src/components/ui/input.tsx` — Input refinements
- `src/components/ui/card.tsx` — Card padding adjustments

### Design Tokens
- `src/index.css` — Lines 86-118: .dark CSS tokens (already complete from Phase 4)
- `tailwind.config.js` — Tailwind configuration (dark variant already set up)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- **shadcn/ui components**: Button, Input, Card, Switch already use semantic tokens — will adapt automatically to most theme changes
- **ModeToggle component**: May already exist (saw it in component list) — check if it needs updates or if we build new ThemeToggle
- **Tailwind dark variant**: `.dark:` prefix works everywhere — just add dark mode classes alongside light mode classes
- **useTheme hook**: Already imported in App.tsx from next-themes — provides `setTheme()` and `theme` value

### Established Patterns
- **Semantic tokens**: All UI components use `--background`, `--foreground`, `--primary`, etc. — changing these changes everything
- **Conditional classes**: Clock.tsx already uses `cn()` utility with conditional logic (lines 36-39) — extend this pattern for dark mode
- **Component composition**: Cards use CardHeader, CardTitle, CardContent — refinements can happen at card level or sub-component level

### Integration Points
- **Header**: App.tsx lines ~90-100 — current blue header with controls (time format switch, group switcher)
- **Theme toggle placement**: Add next to existing time format switch in header
- **Clock tinting**: Clock.tsx line 38 — currently checks `isDaytime(dt)` for conditional class
- **Dark mode detection**: Components can use `dark:` prefix in className or check `resolvedTheme` from useTheme()

### Known Issues from Phase 4
- ModeToggle component exists but may need updates to match new icon button cycle pattern
- Clock.tsx and App.tsx were flagged as having hardcoded colors in Phase 4 SUMMARY
- All other components already theme-ready (no changes needed beyond what we decide here)

</code_context>

<specifics>
## Specific Ideas

**Theme toggle icon sequence:**
- Light mode shows sun icon (☀️)  
- Dark mode shows moon icon (🌙)
- System mode shows monitor/auto icon (🖥️)
Cycle order: Light → Dark → System → Light

**Clock day/night color suggestions:**
- Light mode keeps current approach (warm amber day, cool slate night)
- Dark mode needs darker base with subtle warmth/coolness variation
- Avoid pure white/black — use grays and subtle tints
- Test readability of city names and times in all combinations

**Header transformation:**
- Remove all blue (bg-blue-600, any blue accents)
- Dark gray should feel professional, not harsh
- Consider: `bg-gray-900` in light mode, `bg-gray-800` in dark mode
- Ensure theme toggle icon is visible against header background

**Generous spacing specifics:**
- Cards: increase padding from default (likely p-4 → p-6 or p-8)
- Between cards: increase gap from default (likely gap-4 → gap-6)
- Touch targets: ensure buttons/clickable areas are 44x44px minimum
- Header: may need more vertical padding for breathing room

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 05-component-styling-theme-toggle*
*Context gathered: 2026-04-10*
