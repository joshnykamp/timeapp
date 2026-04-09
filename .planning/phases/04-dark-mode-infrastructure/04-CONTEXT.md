# Phase 4: Dark Mode Infrastructure - Context

**Gathered:** 2026-04-09
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase establishes the foundational theme system for dark mode. It installs system preference detection, extends state management for theme persistence, and verifies existing CSS tokens work correctly. **Zero UI changes** — purely infrastructure setup. Manual theme toggle and component styling come in Phase 5.

</domain>

<decisions>
## Implementation Decisions

### Theme Detection & State
- **D-01:** Use next-themes 0.4.6 for system preference detection and theme state management (industry standard, handles FOUC, explicitly supports React 19)
- **D-02:** Extend existing Zustand store with theme state (light/dark/system) — maintains consistency with existing state patterns, leverages persistence middleware
- **D-03:** System preference detection via prefers-color-scheme media query — automatic OS dark mode respect is table stakes
- **D-04:** Theme state persists to localStorage via existing Zustand persistence middleware

### Architecture
- **D-05:** Class-based dark mode with `.dark` class on `<html>` element — Tailwind 4.2 already configured for this pattern
- **D-06:** ThemeProvider from next-themes wraps app at root level (main.tsx)
- **D-07:** No FOUC prevention script in this phase — that's Phase 6 after theme system is finalized

### Verification
- **D-08:** Test that existing `.dark` CSS tokens in src/index.css activate correctly when `.dark` class is applied
- **D-09:** Verify system preference changes (OS light/dark toggle) update app automatically
- **D-10:** Confirm theme state persists across browser restarts

### What NOT to Do
- **D-11:** No manual theme toggle UI yet — Phase 5
- **D-12:** No component color refactoring yet — Phase 5
- **D-13:** No inline FOUC prevention script yet — Phase 6
- **D-14:** Do not add CSS-in-JS libraries or alternative dark mode solutions — existing Tailwind + next-themes is sufficient

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Research Artifacts
- `.planning/research/SUMMARY.md` — Full research findings with architecture approach, pitfalls, and rationale
- `.planning/research/STACK.md` — Technology decisions and version verification for next-themes
- `.planning/research/ARCHITECTURE.md` — Integration patterns for React + Tailwind 4.2 dark mode

### Codebase
- `src/index.css` — Lines 86-118 contain existing dark mode CSS tokens (verified present)
- `src/store/useTimezoneStore.ts` — Zustand store to extend with theme state
- `src/main.tsx` — Root file where ThemeProvider should be added

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- **Zustand persistence middleware**: Already configured for cities and timeFormat — extend for theme state
- **CSS design tokens**: Complete oklch() color system with light/dark variants already exists in src/index.css
- **Tailwind dark variant**: `@custom-variant dark` already configured in index.css (lines 86+)

### Established Patterns
- **State management**: All app state lives in Zustand store with localStorage persistence
- **Styling**: Semantic design tokens (`--background`, `--foreground`, `--primary`) used throughout
- **UI components**: shadcn/ui components already use semantic tokens — will adapt automatically

### Integration Points
- **main.tsx**: Wrap existing App component with next-themes ThemeProvider
- **useTimezoneStore.ts**: Add `theme` state property and `setTheme` action to existing store interface
- **No component changes**: UI components inherit theme via CSS tokens, no React changes needed

</code_context>

<specifics>
## Specific Ideas

**From research:**
- Research confirmed 90% of dark mode infrastructure already exists — only missing system preference detection
- Only Clock.tsx and App.tsx have hardcoded colors (not addressed in this phase)
- All 10+ shadcn/ui components use semantic tokens and require zero changes

**Implementation approach:**
1. Install next-themes 0.4.6
2. Extend Zustand store interface with theme property
3. Add ThemeProvider wrapper in main.tsx
4. Test system preference detection works
5. Verify theme persists across sessions

</specifics>

<deferred>
## Deferred Ideas

### Future Phases
- Manual theme toggle UI — Phase 5
- Component color refactoring (Clock.tsx, App.tsx) — Phase 5
- FOUC prevention inline script — Phase 6
- Typography refinement — Phase 6

</deferred>

---

*Phase: 04-dark-mode-infrastructure*
*Context gathered: 2026-04-09*
