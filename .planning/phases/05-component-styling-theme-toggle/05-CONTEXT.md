# Phase 5: Component Styling & Theme Toggle - Context

**Gathered:** 2026-04-10
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase refines all visual components to work beautifully in both light and dark themes, adds manual theme control UI, and establishes the minimal monochrome aesthetic. It builds on Phase 4's theme infrastructure (next-themes + Zustand state) to enable user control and visual polish.

**In scope:**
- Add theme toggle UI control (sun/moon/monitor icons)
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
- **D-02:** Use icon button cycle pattern — click cycles through Light → Dark → System → Light
- **D-03:** Single icon button matching header style — consistent with existing ModeToggle and CityGroupSwitcher buttons
- **D-04:** Use lucide-react icons — Sun (light mode), Moon (dark mode), Monitor (system mode) — consistent with existing X icon usage in Clock component
- **D-05:** Button displays current theme icon — sun in light mode, moon in dark mode, monitor in system mode — user knows current state at a glance
- **D-06:** Use next-themes' `setTheme()` to update theme state — updates both next-themes (for .dark class) and Zustand store (already synced via Phase 4)

### Clock Day/Night Tinting
- **D-07:** Implement subtle dark mode variants — same day/night logic, different color palettes
- **D-08:** Light mode day: warm amber tone (current bg-amber-50 or similar)
- **D-09:** Light mode night: cool slate tone (current bg-slate-900/10 or similar)
- **D-10:** Dark mode day: warmer dark tone (preserves day indicator without jarring brightness)
- **D-11:** Dark mode night: cooler dark tone (preserves night indicator with subtle contrast)
- **D-12:** Preserve the atmospheric day/night feel — colors communicate time of day at a glance

### Header Monochrome Styling
- **D-13:** Replace bg-blue-600 with dark gray / near-black background
- **D-14:** Light mode header: dark gray (creates hierarchy against white/light body)
- **D-15:** Dark mode header: slightly lighter than body background for contrast
- **D-16:** Keep white / near-white text on header for high contrast and readability
- **D-17:** Header text color stays consistent across themes (always high contrast with header bg)

### Component Spacing & Density
- **D-18:** Use generous spacing throughout — matches "generous minimal aesthetic" requirement (COMP-02)
- **D-19:** **Priority components for spacing refinements:** Clock cards (main visual element) and header controls (high visibility, frequent use)
- **D-20:** Breathing room priority — significant padding increases (p-6 or p-8 for cards), larger gaps between components — optimized for 3-5 cities
- **D-21:** Touch targets 44px minimum for accessibility and mobile usability
- **D-22:** Larger margins between components — avoid cramped feeling

### Button & Input Polish
- **D-23:** Add subtle refinements to buttons and inputs (beyond just spacing changes)
- **D-24:** Refine border radius for consistency — modern but not overly rounded
- **D-25:** Polish hover states — smooth transitions, appropriate feedback
- **D-26:** Refine focus rings — visible but not jarring, meets accessibility standards
- **D-27:** Keep shadcn/ui as base — refinements should enhance, not replace

### Claude's Discretion
- Exact color values for day/night dark mode variants (must maintain contrast and atmosphere)
- Specific padding values within "breathing room priority" guidance (p-6 to p-8 range for cards, generous gaps)
- Border radius values for subtle refinements
- Transition timing for hover states
- Secondary component refinements (Meeting planner, City picker) — apply consistent patterns from priority components

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase Dependencies
- `.planning/phases/04-dark-mode-infrastructure/04-CONTEXT.md` — Theme infrastructure decisions (next-themes, Zustand integration, class-based dark mode)
- `.planning/phases/04-dark-mode-infrastructure/04-01-SUMMARY.md` — What was built in Phase 4 (ThemeProvider setup, theme state, CSS tokens, known stubs to fix)

### Requirements
- `.planning/REQUIREMENTS.md` — THEME-02, COLOR-01, COLOR-03, COLOR-04, COMP-01, COMP-02, COMP-03, COMP-04

### Codebase Files to Modify
- `src/components/Clock.tsx` — Day/night tinting logic (lines 36-39: current bg-amber-50 and bg-slate-900/10)
- `src/App.tsx` — Header styling (line 92: current bg-blue-600)
- `src/components/ThemeToggle.tsx` — Theme toggle component (CREATE NEW — does not exist yet)
- `src/components/ui/button.tsx` — Button refinements
- `src/components/ui/input.tsx` — Input refinements
- `src/components/ui/card.tsx` — Card padding adjustments

### Design Tokens
- `src/index.css` — Lines 86-118: .dark CSS tokens (complete from Phase 4)
- `tailwind.config.js` — Tailwind configuration (dark variant already set up)

</canonical_refs>

<code_context>
## Existing Code Insights

### Phase 4 Execution Results
**What was built:**
- next-themes@0.4.6 installed and integrated
- ThemeProvider wraps App in main.tsx with `attribute="class"`, `defaultTheme="system"`, `enableSystem={true}`
- Zustand store extended with `theme` state and `setTheme` action
- App.tsx syncs `resolvedTheme` from next-themes to Zustand after mount
- localStorage persistence for both next-themes (`theme` key) and Zustand (`timezone-viewer-storage` key)

**Known stubs to fix in Phase 5:**
- Header: `bg-blue-600 text-white` at App.tsx line 92 — needs monochrome
- Footer: `bg-gray-100 text-gray-600` at App.tsx line 134 — needs semantic tokens
- Clock.tsx: hardcoded day/night colors (bg-amber-50, bg-slate-900/10) — needs dark mode variants

### Reusable Assets
- **shadcn/ui components**: Button, Input, Card, Switch already use semantic tokens — will adapt automatically to most theme changes
- **lucide-react icons**: Sun, Moon, Monitor icons available for ThemeToggle — consistent with existing X icon in Clock component
- **Tailwind dark variant**: `.dark:` prefix works everywhere — just add dark mode classes alongside light mode classes
- **useTheme hook**: Already imported in App.tsx from next-themes — provides `theme`, `setTheme()`, and `resolvedTheme`

### Established Patterns
- **Semantic tokens**: All UI components use `--background`, `--foreground`, `--primary`, etc. — changing these changes everything
- **Conditional classes**: Clock.tsx already uses `cn()` utility with conditional logic (lines 36-39) — extend this pattern for dark mode
- **Component composition**: Cards use CardHeader, CardTitle, CardContent — refinements can happen at card level or sub-component level
- **Header button style**: ModeToggle uses `variant="secondary"` with `bg-white/20 hover:bg-white/30 text-white border-0` — ThemeToggle should match this pattern

### Integration Points
- **Header**: App.tsx lines ~92-100 — current blue header with controls (time format switch, mode toggle, group switcher)
- **Theme toggle placement**: Add next to existing controls in header (after CityGroupSwitcher, before Share button)
- **Clock tinting**: Clock.tsx line 38 — currently checks `isDaytime(dt)` for conditional class — extend with dark mode check
- **Dark mode detection**: Components can use `dark:` prefix in className or check `resolvedTheme` from useTheme()

### Component Notes
- **ModeToggle.tsx** is NOT a theme toggle — it switches between "Current Time" and "Plan Meeting" modes
- **ThemeToggle.tsx** does not exist yet — needs to be created in this phase
- All shadcn/ui components already theme-ready from Phase 4 (no changes needed beyond spacing refinements)

</code_context>

<specifics>
## Specific Ideas

**Theme toggle implementation:**
- Use lucide-react: `import { Sun, Moon, Monitor } from 'lucide-react'`
- Button cycles through themes: Light → Dark → System → Light
- Display logic: `theme === 'light' ? <Sun /> : theme === 'dark' ? <Moon /> : <Monitor />`
- Match header button style from ModeToggle: `variant="secondary"` with `bg-white/20 hover:bg-white/30 text-white border-0`
- Place in header after CityGroupSwitcher, before Share button

**Clock day/night color suggestions:**
- Light mode keeps current approach (warm amber day, cool slate night)
- Dark mode needs darker base with subtle warmth/coolness variation
- Avoid pure white/black — use grays and subtle tints
- Test readability of city names and times in all combinations
- Use Tailwind dark variant: `className={cn("relative transition-colors duration-300", isDaytime(dt) ? "bg-amber-50 dark:bg-amber-950/20" : "bg-slate-900/10 dark:bg-slate-800/30")}`

**Header transformation:**
- Remove all blue (bg-blue-600, any blue accents)
- Dark gray should feel professional, not harsh
- Consider: `bg-gray-900` in light mode, `dark:bg-gray-800` in dark mode
- Ensure theme toggle icon is visible against header background
- Update footer similarly: `bg-muted text-muted-foreground` instead of `bg-gray-100 text-gray-600`

**Generous spacing specifics (breathing room priority):**
- Cards: increase padding from p-4 to p-6 or p-8 — components should breathe
- Between cards: increase gap from gap-4 to gap-6 or gap-8 — generous margins
- Touch targets: ensure buttons/clickable areas are 44x44px minimum
- Header: may need more vertical padding (p-6 or p-8) for breathing room
- **Focus on Clock cards and Header controls first** — these are the priority components

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 05-component-styling-theme-toggle*
*Context gathered: 2026-04-10*
