---
phase: 04-dark-mode-infrastructure
plan: 01
subsystem: theme-infrastructure
tags: [dark-mode, theme-detection, state-management]
requirements_completed: [THEME-01, THEME-03]
dependency_graph:
  requires: []
  provides: [system-preference-detection, theme-state-management]
  affects: [all-future-ui-components]
tech_stack:
  added: [next-themes@0.4.6]
  patterns: [class-based-dark-mode, zustand-persistence, theme-provider-pattern]
key_files:
  created: []
  modified:
    - package.json
    - src/stores/useTimezoneStore.ts
    - src/main.tsx
    - index.html
    - src/App.tsx
decisions:
  - choice: next-themes for system preference detection
    rationale: Industry-standard React pattern with built-in FOUC prevention and prefers-color-scheme detection
  - choice: Dual persistence (next-themes localStorage.theme + Zustand localStorage['timezone-viewer-storage'])
    rationale: next-themes needs its own key for blocking script, Zustand maintains single source of truth for app state
  - choice: Sync resolvedTheme to Zustand after hydration
    rationale: Keeps theme state accessible to all components via existing store pattern, enables future theme toggle UI
metrics:
  duration: 166s
  tasks_completed: 2
  files_modified: 5
  commits: 2
  completed_date: 2026-04-10
---

# Phase 04 Plan 01: Theme Infrastructure Summary

System preference detection and theme state management wired into existing dark mode CSS infrastructure.

## What Was Built

Installed next-themes library and integrated it with the existing Zustand store to enable automatic OS-level dark mode detection. The codebase already had complete dark mode CSS tokens (`.dark` class with oklch color variables) — this plan added the missing detection layer.

**Key integration points:**
- ThemeProvider wraps App at root, applying `.dark` class to `<html>` based on OS preference
- Zustand store extended with `theme` state and `setTheme` action
- App.tsx syncs `resolvedTheme` from next-themes to Zustand after mount
- localStorage persistence via both next-themes (`theme` key) and Zustand (`timezone-viewer-storage` key)

**Flow:** OS preference → next-themes detects via `prefers-color-scheme` → applies `.dark` class to html → CSS tokens activate → Zustand synced for future UI controls

## Tasks Completed

### Task 1: Install next-themes, extend Zustand store, wire ThemeProvider

**Files modified:** package.json, src/stores/useTimezoneStore.ts, src/main.tsx, index.html

**Actions:**
1. Installed next-themes@0.4.6
2. Extended `TimezoneStore` interface with `theme: 'light' | 'dark' | 'system'` and `setTheme` action
3. Added `theme: 'system'` as default value in store
4. Added `theme` to persist `partialize` config for localStorage persistence
5. Wrapped App with `<ThemeProvider attribute="class" defaultTheme="system" enableSystem={true} storageKey="theme">` in main.tsx
6. Added `suppressHydrationWarning` to `<html>` element in index.html to prevent React warnings when next-themes modifies the DOM before hydration

**Verification:** `npm run build` passed with zero TypeScript errors

**Commit:** 690d90f

### Task 2: Add theme sync in App.tsx and verify end-to-end

**Files modified:** src/App.tsx

**Actions:**
1. Imported `useTheme` from next-themes
2. Added `const { resolvedTheme } = useTheme()` to extract computed theme
3. Added `const setTheme = useTimezoneStore((state) => state.setTheme)` to get Zustand action
4. Added useEffect to sync `resolvedTheme` to Zustand: `useEffect(() => { if (resolvedTheme) { setTheme(resolvedTheme as 'light' | 'dark' | 'system') } }, [resolvedTheme, setTheme])`
5. Preserved all existing functionality (clock interval, URL state, header/footer styling)

**Verification:** `npm run build` passed, all 6 plan verification checks passed

**Commit:** 9141000

## Deviations from Plan

None - plan executed exactly as written.

## Known Stubs

### 1. Hardcoded header background color
**File:** src/App.tsx:92  
**Pattern:** `bg-blue-600 text-white`  
**Reason:** Phase 5 will refactor header to use semantic tokens (`bg-primary`, `text-primary-foreground`)  
**Resolution plan:** Phase 05 Plan 02 - Component Styling (COLOR-01, COMP-01)

### 2. Hardcoded footer background color
**File:** src/App.tsx:134  
**Pattern:** `bg-gray-100 text-gray-600`  
**Reason:** Phase 5 will refactor footer to use semantic tokens (`bg-muted`, `text-muted-foreground`)  
**Resolution plan:** Phase 05 Plan 02 - Component Styling (COLOR-03, COMP-01)

**Note:** These hardcoded colors are intentional per the plan's guidance ("JSX return is unchanged - these are Phase 5 refactoring"). The infrastructure added in this plan enables future component refactoring, but does not modify existing visual styles.

## Testing Notes

**Build verification:** All TypeScript compilation passed with zero errors  
**Integration verification:** All 6 plan verification checks passed:
1. next-themes in package.json ✓
2. ThemeProvider in main.tsx ✓
3. suppressHydrationWarning in index.html ✓
4. theme state in store interface ✓
5. useTheme hook in App.tsx ✓
6. resolvedTheme sync logic in App.tsx ✓

**Manual verification required (Phase 5):** Visual inspection of theme switching behavior will occur during component styling phase when theme toggle UI is added.

## Requirements Satisfied

**THEME-01:** System preference detection  
Status: ✅ Complete  
Evidence: ThemeProvider with `defaultTheme="system"` and `enableSystem={true}` detects OS preference on first visit

**THEME-03:** Theme persistence  
Status: ✅ Complete  
Evidence: next-themes persists to `localStorage.theme`, Zustand persists to `localStorage['timezone-viewer-storage']`, both restored on page reload

## What's Next

**Immediate next step:** Phase 04 Plan 02 (if exists) or Phase 05 Plan 01 - Component Styling

**Dependencies unblocked:**
- Phase 5 can now refactor Clock.tsx and App.tsx to use semantic color tokens
- Phase 5 can add ThemeToggle component using `setTheme` action from Zustand store
- Phase 6 can add inline script to index.html for FOUC prevention (requires finalized localStorage structure)

**Known follow-ups:**
- Clock.tsx has hardcoded `bg-blue-600`, `bg-orange-500`, `bg-slate-900` — Phase 5 will replace with time-of-day semantic tokens
- Need to add ThemeToggle component (sun/moon icon button) to header — Phase 5
- Need to verify WCAG AA contrast ratios for all light/dark token pairs — Phase 6

## Self-Check: PASSED

**Files created:**
- .planning/phases/04-dark-mode-infrastructure/04-01-SUMMARY.md: FOUND

**Files modified:**
- package.json: FOUND ✓
- src/stores/useTimezoneStore.ts: FOUND ✓
- src/main.tsx: FOUND ✓
- index.html: FOUND ✓
- src/App.tsx: FOUND ✓

**Commits:**
- 690d90f: FOUND ✓
- 9141000: FOUND ✓

All files and commits verified present in repository.
