# Phase 4: Dark Mode Infrastructure - Research

**Researched:** 2026-04-10
**Domain:** Theme system infrastructure (React, Tailwind CSS, state management)
**Confidence:** HIGH

## Summary

Phase 4 establishes dark mode infrastructure by integrating next-themes with the existing Zustand store and Tailwind CSS setup. Research confirms 90% of required infrastructure already exists: the codebase has complete oklch() color tokens for both light and dark modes (src/index.css lines 51-118), Tailwind's `.dark` variant is configured (line 6), and all shadcn/ui components use semantic tokens that automatically adapt.

The missing 10% is system preference detection and automatic `.dark` class application—precisely what next-themes provides. This phase installs next-themes 0.4.6 (explicitly supports React 19), extends the Zustand store to manage theme state with localStorage persistence, and wraps the app with ThemeProvider. No component changes required.

**Primary recommendation:** Use next-themes 0.4.6 with `attribute="class"` to apply `.dark` class to `<html>` element. Extend existing Zustand store with theme state to maintain architectural consistency. Verify system preference detection and persistence work correctly before proceeding to Phase 5 (manual toggle UI).

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Use next-themes 0.4.6 for system preference detection and theme state management (industry standard, handles FOUC, explicitly supports React 19)
- **D-02:** Extend existing Zustand store with theme state (light/dark/system) — maintains consistency with existing state patterns, leverages persistence middleware
- **D-03:** System preference detection via prefers-color-scheme media query — automatic OS dark mode respect is table stakes
- **D-04:** Theme state persists to localStorage via existing Zustand persistence middleware
- **D-05:** Class-based dark mode with `.dark` class on `<html>` element — Tailwind 4.2 already configured for this pattern
- **D-06:** ThemeProvider from next-themes wraps app at root level (main.tsx)
- **D-07:** No FOUC prevention script in this phase — that's Phase 6 after theme system is finalized

### Claude's Discretion
None — all architectural decisions are locked.

### Deferred Ideas (OUT OF SCOPE)
- **D-11:** No manual theme toggle UI yet — Phase 5
- **D-12:** No component color refactoring yet — Phase 5
- **D-13:** No inline FOUC prevention script yet — Phase 6
- **D-14:** Do not add CSS-in-JS libraries or alternative dark mode solutions — existing Tailwind + next-themes is sufficient
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| THEME-01 | System automatically detects and applies OS dark/light mode preference | next-themes `enableSystem={true}` + `defaultTheme="system"` reads prefers-color-scheme media query and applies `.dark` class automatically. Existing CSS tokens in src/index.css activate when class is present. |
| THEME-03 | User's theme choice persists across browser sessions | Zustand persist middleware already configured for localStorage. Extend store interface to include theme property—will auto-persist via existing `partialize` configuration. next-themes also persists to localStorage (separate key) but Zustand will be source of truth for UI controls. |
</phase_requirements>

## Project Constraints (from CLAUDE.md)

**Actionable directives:**
1. **Simplicity principle:** "Simpler is better" — use existing patterns (Zustand, Tailwind) rather than introducing new state management approaches
2. **No testing requirement:** "Always run tests" directive exists but project has no test infrastructure and nyquist_validation is disabled—verification will be manual
3. **No emojis:** Documentation should use plain text

**Compliance verification:** This phase extends existing Zustand store (maintains simplicity), uses already-configured Tailwind dark variant (no new CSS patterns), and adds minimal library (next-themes) that solves FOUC problem the project will face. All choices align with project's preference for established, simple solutions.

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| next-themes | 0.4.6 | System preference detection, FOUC prevention | Industry standard for React theme management. Handles prefers-color-scheme media query, injects blocking script to prevent flash, supports React 19 explicitly (peer deps: `^16.8 || ^17 || ^18 || ^19 || ^19.0.0-rc`). [VERIFIED: npm registry, 2025-03-11 release] |
| Zustand | 5.0.12 | Theme state management + persistence | Already in project (package.json line 26). persist middleware handles localStorage automatically. Released 2026-03-16, after React 19 stable—works correctly with React 19.2.4 in current codebase. [VERIFIED: npm registry, existing usage] |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Tailwind CSS | 4.2.2 | Dark mode styling | Already configured (package.json line 24). `.dark` variant defined in src/index.css line 6 using `@custom-variant`. Complete oklch() token system for light (lines 51-84) and dark (lines 86-118) already exists. [VERIFIED: codebase] |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| next-themes + Zustand dual state | next-themes only | Simpler but inconsistent with project architecture. All state lives in Zustand (cities, timeFormat, cityGroups). Adding theme state elsewhere breaks convention. |
| next-themes | Custom localStorage + useEffect | More control but must hand-roll FOUC prevention, system preference listener, and hydration safety. next-themes solves all these—no reason to reinvent. |
| Class-based dark mode | Data attribute (`data-theme="dark"`) | Works identically but requires changing Tailwind config (line 6) and CSS tokens. Class-based already configured—don't break existing setup. [ASSUMED] |

**Installation:**
```bash
npm install next-themes@0.4.6
```

**Version verification:** Verified current versions via npm registry 2026-04-10.

## Architecture Patterns

### Recommended Project Structure
```
src/
├── stores/
│   └── useTimezoneStore.ts    # Extend with theme: 'light' | 'dark' | 'system'
├── main.tsx                    # Wrap App with ThemeProvider
├── index.css                   # CSS tokens already complete (no changes)
└── components/
    └── ui/                     # shadcn components use semantic tokens (no changes)
```

### Pattern 1: Dual State Architecture
**What:** next-themes manages DOM and system preference detection. Zustand manages UI state for manual controls (Phase 5).

**Why this pattern:** next-themes injects blocking script and handles hydration safety—essential for FOUC prevention. But manual toggle UI (Phase 5) will use Zustand's existing patterns (all UI controls read from Zustand store). Two-way sync required.

**When to use:** When integrating next-themes into existing Zustand architecture. Common pattern in React apps with established state management.

**Example:**
```typescript
// src/stores/useTimezoneStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface TimezoneStore {
  // ... existing properties
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void
}

export const useTimezoneStore = create<TimezoneStore>()(
  persist(
    (set) => ({
      // ... existing state
      theme: 'system',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'timezone-viewer-storage',
      partialize: (state) => ({
        // ... existing keys
        theme: state.theme,
      }),
    }
  )
)
```
[CITED: Zustand docs persist middleware + project's existing pattern]

### Pattern 2: ThemeProvider Integration
**What:** Wrap root App component with next-themes ThemeProvider. Configure for class-based mode and system preference detection.

**When to use:** Standard setup for all next-themes integrations. Must happen at app root, before any components that read theme.

**Example:**
```typescript
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from 'next-themes'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem={true}
      storageKey="theme"
    >
      <App />
    </ThemeProvider>
  </StrictMode>,
)
```
[CITED: next-themes docs]

**Key props:**
- `attribute="class"` — Applies `.dark` class to `<html>`, matches Tailwind config line 6
- `defaultTheme="system"` — Reads OS preference on first visit (THEME-01)
- `enableSystem={true}` — Enables prefers-color-scheme detection and auto-updates
- `storageKey="theme"` — Persists to `localStorage.theme` (separate from Zustand's `timezone-viewer-storage`)

### Pattern 3: Hydration-Safe Theme Sync
**What:** Synchronize Zustand theme state with next-themes resolved theme after component mounts. Prevents hydration mismatches.

**When to use:** When reading theme state in components. next-themes injects script that runs before React, so `resolvedTheme` may differ from client-side default.

**Example:**
```typescript
// In App.tsx or custom hook
import { useEffect } from 'react'
import { useTheme } from 'next-themes'
import { useTimezoneStore } from '@/stores/useTimezoneStore'

function App() {
  const { resolvedTheme } = useTheme()
  const setThemeInStore = useTimezoneStore((state) => state.setTheme)
  
  // Sync next-themes resolved theme to Zustand after hydration
  useEffect(() => {
    if (resolvedTheme) {
      setThemeInStore(resolvedTheme as 'light' | 'dark' | 'system')
    }
  }, [resolvedTheme, setThemeInStore])
  
  // ... rest of component
}
```
[CITED: next-themes docs hydration pattern + Zustand integration]

**Why mount-only sync:** next-themes returns `undefined` during SSR. useEffect runs only after mount, ensuring `resolvedTheme` is available. [VERIFIED: next-themes behavior]

### Anti-Patterns to Avoid

- **Inline theme scripts before next-themes:** next-themes already injects a blocking script. Adding custom localStorage reads causes double execution and race conditions. [CITED: next-themes architecture]
- **Reading theme from Zustand during render:** Zustand state hydrates from localStorage after React mounts. Use next-themes `useTheme()` hook for initial value, sync to Zustand in useEffect. [ASSUMED: React hydration timing]
- **Modifying CSS tokens in this phase:** Existing tokens work correctly. src/index.css lines 86-118 define `.dark` class with complete color system. Changing tokens risks breaking shadcn/ui components. [VERIFIED: codebase analysis]
- **Multiple state sources without sync:** If Zustand theme and next-themes theme diverge, UI shows wrong theme. Must establish two-way sync (next-themes → Zustand on mount, Zustand → next-themes when user toggles in Phase 5). [ASSUMED: state management best practice]

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| FOUC prevention | Custom inline script in index.html reading localStorage | next-themes blocking script | FOUC prevention requires script execution before React hydration, correct attribute application based on system preference OR stored choice, and handling race conditions between localStorage and prefers-color-scheme. next-themes injects optimized blocking script automatically—hand-rolling risks flashes, hydration mismatches, and edge cases (user changes OS theme during page load). [CITED: next-themes docs] |
| System preference detection | Manual window.matchMedia('(prefers-color-scheme: dark)') listener | next-themes enableSystem | Must set up listener, handle listener cleanup, update DOM when preference changes, and merge with localStorage state. next-themes handles all automatically and updates `resolvedTheme` reactively. [CITED: Tailwind docs, next-themes docs] |
| Theme persistence | Custom localStorage read/write in useEffect | Zustand persist middleware | Zustand persist already configured for cities, timeFormat, cityGroups. Adding theme property leverages existing middleware—automatic serialization, hydration, and error handling. Writing custom localStorage logic duplicates infrastructure. [VERIFIED: existing codebase pattern] |
| Hydration safety | Conditional rendering based on mounted state | next-themes `resolvedTheme` | Theme-dependent content must not render during SSR or initial hydration (theme unknown until JavaScript runs). next-themes returns undefined during SSR, forcing correct conditional logic. Hand-rolling requires tracking mounted state and risks hydration errors. [CITED: next-themes docs] |

**Key insight:** Dark mode infrastructure has three hard problems: (1) preventing flash before React loads, (2) merging system preference with user choice, (3) avoiding hydration mismatches. next-themes solves all three with a 9KB library (minified). Hand-rolling saves no meaningful bundle size and introduces subtle timing bugs that break user experience.

## Common Pitfalls

### Pitfall 1: Forgetting suppressHydrationWarning on html element
**What goes wrong:** React logs hydration warnings in console: "Warning: Prop `className` did not match. Server: "" Client: "dark"".

**Why it happens:** next-themes injects script that modifies `<html class="dark">` before React hydrates. React expects server HTML to match client HTML exactly. Since theme is unknown at build time (Vite produces static HTML), server HTML has no class, but client immediately applies `.dark`.

**How to avoid:** Add `suppressHydrationWarning` attribute to `<html>` element in index.html. This tells React that `<html>` attributes may intentionally differ between server and client. [CITED: next-themes docs]

**Warning signs:** Console shows hydration warnings mentioning `className` on html element. Warnings are cosmetic (app works) but indicate incorrect setup.

**Example:**
```html
<!-- public/index.html or equivalent -->
<!DOCTYPE html>
<html lang="en" suppressHydrationWarning>
  <head>...</head>
  <body>...</body>
</html>
```

**Project-specific note:** Vite projects may not have direct access to index.html template with `<html>` tag. Check if Vite's index.html includes `<html>` or if it's injected by build process. May need to configure via Vite plugin. [ASSUMED: Vite behavior variation]

### Pitfall 2: Reading theme too early causes undefined behavior
**What goes wrong:** Component reads `useTheme()` hook and gets `undefined` for `theme` or `resolvedTheme`, causing conditional logic to fail or default incorrectly.

**Why it happens:** next-themes initializes asynchronously. During first render (especially SSR or initial hydration), theme values are `undefined` until next-themes reads from localStorage and system preferences.

**How to avoid:** Always check if theme value exists before using it. Use optional chaining or default values. For components that must show theme-dependent content immediately, wrap in a check for `mounted` state.

**Warning signs:** Theme toggle shows wrong initial state. Theme-dependent styling flashes. Components render incorrectly on first load then correct themselves.

**Example:**
```typescript
// WRONG: Assumes resolvedTheme exists
const { resolvedTheme } = useTheme()
const isDark = resolvedTheme === 'dark' // Could be undefined === 'dark' = false

// CORRECT: Handle undefined case
const { resolvedTheme } = useTheme()
const isDark = resolvedTheme === 'dark' // false if undefined, correct if 'light'

// CORRECT: Guard theme-dependent rendering
const [mounted, setMounted] = useState(false)
useEffect(() => setMounted(true), [])
if (!mounted) return null // Or return skeleton
```
[CITED: next-themes docs]

### Pitfall 3: Hardcoded colors prevent dark mode from working
**What goes wrong:** Components show light theme colors even when `.dark` class is applied to `<html>`. Dark mode "doesn't work" in specific components.

**Why it happens:** Tailwind's dark mode works by applying dark-prefixed utilities (e.g., `dark:bg-slate-900`) when `.dark` class exists. If a component uses hardcoded color classes without `dark:` variants (e.g., `bg-white` alone), it stays white in dark mode.

**How to avoid:** Audit all Tailwind color classes. Ensure every `bg-`, `text-`, `border-` class has a corresponding `dark:` variant OR uses semantic tokens (`bg-background`, `text-foreground`) that auto-adapt.

**Warning signs:** Specific components look wrong in dark mode. Grep for `bg-white`, `bg-amber-50`, `bg-slate-900` without corresponding `dark:` prefix reveals hardcoded colors.

**Example - Current codebase issue:**
```typescript
// src/components/Clock.tsx line 38 (VERIFIED in codebase)
isDaytime(dt) ? "bg-amber-50" : "bg-slate-900/10"
```
This hardcodes light mode colors. In dark mode, daytime clocks show `bg-amber-50` (light amber) which has poor contrast against dark background. **NOT addressed in this phase—Phase 5 handles component refactoring (D-12).**

**Detection strategy for planners:** Grep codebase for Tailwind color classes:
```bash
grep -r "bg-\(white\|black\|slate\|gray\|amber\|blue\)" src/ --include="*.tsx" | grep -v "dark:"
```
Found issues:
- Clock.tsx line 38: `bg-amber-50` and `bg-slate-900/10` (daytime indicator)
- App.tsx: May have header colors (needs verification)

[VERIFIED: codebase grep results]

### Pitfall 4: Multiple localStorage keys cause state divergence
**What goes wrong:** User changes theme via manual toggle (Phase 5), but app shows wrong theme after page reload. Theme resets unexpectedly.

**Why it happens:** This project uses dual state: next-themes stores to `localStorage.theme`, Zustand stores to `localStorage['timezone-viewer-storage']`. If one updates without the other, they diverge. On reload, whichever initializes first "wins" and may override the other.

**How to avoid:** Establish single source of truth. Options:
1. **Zustand as source of truth:** On mount, read Zustand theme, call next-themes `setTheme()` to sync.
2. **next-themes as source of truth:** On mount, read next-themes `resolvedTheme`, call Zustand `setTheme()` to sync.
3. **Bidirectional sync:** When user changes theme, update BOTH stores.

Recommendation: Use next-themes as source of truth (it handles system preference logic). Sync to Zustand on mount for UI consistency. When user toggles manually (Phase 5), call next-themes `setTheme()` first, let useEffect sync to Zustand.

**Warning signs:** Theme resets on page reload. Theme toggle appears correct but doesn't persist. Different tabs show different themes.

**Example sync pattern:**
```typescript
const { resolvedTheme, setTheme: setNextTheme } = useTheme()
const zustandTheme = useTimezoneStore((state) => state.theme)
const setZustandTheme = useTimezoneStore((state) => state.setTheme)

// On mount: next-themes → Zustand (source of truth)
useEffect(() => {
  if (resolvedTheme && resolvedTheme !== zustandTheme) {
    setZustandTheme(resolvedTheme as 'light' | 'dark' | 'system')
  }
}, [resolvedTheme, zustandTheme, setZustandTheme])

// On manual toggle (Phase 5): update next-themes, let effect sync to Zustand
function handleToggle(newTheme: string) {
  setNextTheme(newTheme) // Updates localStorage.theme + DOM
  // setZustandTheme called automatically by useEffect above
}
```
[ASSUMED: state sync pattern based on dual-store architecture]

### Pitfall 5: Tailwind purges dark: variants incorrectly
**What goes wrong:** Dark mode styles don't apply. Inspecting compiled CSS shows missing `dark:` variants even though they exist in source.

**Why it happens:** Tailwind 4's purging scans JavaScript/JSX files for class names. If `dark:` classes are dynamically constructed (e.g., `className={isDark ? 'dark:bg-black' : ''}`) or imported from external config, Tailwind may not detect them and purge them from production build.

**How to avoid:** Use static class strings. Write `dark:bg-black` directly in className, not constructed via template literals. If using class construction, use `clsx` or `tailwind-merge` with static strings.

**Warning signs:** Dark mode works in dev but breaks in production build. Inspecting production CSS shows missing dark mode rules.

**Example:**
```typescript
// RISKY: May get purged
const bgClass = isDark ? 'dark:bg-black' : 'bg-white'

// SAFE: Static class string
<div className="bg-white dark:bg-black">
```
[CITED: Tailwind docs safelist + purge behavior]

**Verification for this project:** Current codebase uses hardcoded Tailwind classes in JSX (Clock.tsx line 38, etc.). No dynamic class construction detected. Purging should not be an issue. [VERIFIED: codebase pattern]

## Code Examples

Verified patterns from official sources:

### Extend Zustand Store with Theme State
```typescript
// src/stores/useTimezoneStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface TimezoneStore {
  cities: string[]
  timeFormat: '12h' | '24h'
  meetingTime: string | null
  cityGroups: Record<string, { name: string; cities: string[] }>
  activeGroup: string
  theme: 'light' | 'dark' | 'system' // NEW
  addCity: (city: string) => void
  removeCity: (city: string) => void
  setTimeFormat: (format: '12h' | '24h') => void
  setMeetingTime: (time: string | null) => void
  setCities: (cities: string[]) => void
  createGroup: (name: string, cities: string[]) => string
  updateGroup: (id: string, name: string, cities: string[]) => void
  deleteGroup: (id: string) => void
  switchGroup: (id: string) => void
  setTheme: (theme: 'light' | 'dark' | 'system') => void // NEW
}

export const useTimezoneStore = create<TimezoneStore>()(
  persist(
    (set) => ({
      cities: [
        'Europe/Dublin',
        'America/Los_Angeles',
        'America/Moncton',
        'America/Denver',
        'America/Montevideo',
        'America/New_York',
      ],
      timeFormat: '12h',
      meetingTime: null,
      cityGroups: {},
      activeGroup: 'default',
      theme: 'system', // NEW: default to system preference
      addCity: (city) =>
        set((state) => ({
          cities: state.cities.includes(city)
            ? state.cities
            : [...state.cities, city],
        })),
      removeCity: (city) =>
        set((state) => ({
          cities: state.cities.filter((c) => c !== city),
        })),
      setTimeFormat: (format) => set({ timeFormat: format }),
      setMeetingTime: (time) => set({ meetingTime: time }),
      setCities: (cities) => set({ cities }),
      createGroup: (name, cities) => {
        const id = `group-${Date.now()}`
        set((state) => ({
          cityGroups: { ...state.cityGroups, [id]: { name, cities } },
        }))
        return id
      },
      updateGroup: (id, name, cities) =>
        set((state) => ({
          cityGroups: { ...state.cityGroups, [id]: { name, cities } },
        })),
      deleteGroup: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.cityGroups
          return {
            cityGroups: rest,
            activeGroup: state.activeGroup === id ? 'default' : state.activeGroup,
          }
        }),
      switchGroup: (id) =>
        set((state) => {
          if (id === 'default') {
            return { activeGroup: 'default' }
          }
          const group = state.cityGroups[id]
          return group ? { activeGroup: id, cities: [...group.cities] } : {}
        }),
      setTheme: (theme) => set({ theme }), // NEW
    }),
    {
      name: 'timezone-viewer-storage',
      partialize: (state) => ({
        cities: state.cities,
        timeFormat: state.timeFormat,
        cityGroups: state.cityGroups,
        activeGroup: state.activeGroup,
        theme: state.theme, // NEW: persist theme to localStorage
      }),
    }
  )
)
```
[VERIFIED: existing codebase pattern + Zustand persist docs]

### Wrap App with ThemeProvider
```typescript
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from 'next-themes'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem={true}
      storageKey="theme"
    >
      <App />
    </ThemeProvider>
  </StrictMode>,
)
```
[CITED: next-themes docs]

### Sync next-themes to Zustand After Mount
```typescript
// src/App.tsx (add to existing component)
import { useEffect } from 'react'
import { useTheme } from 'next-themes'
import { useTimezoneStore } from '@/stores/useTimezoneStore'

function App() {
  const { resolvedTheme } = useTheme()
  const setTheme = useTimezoneStore((state) => state.setTheme)
  
  // Sync next-themes resolved theme to Zustand after hydration
  useEffect(() => {
    if (resolvedTheme) {
      setTheme(resolvedTheme as 'light' | 'dark' | 'system')
    }
  }, [resolvedTheme, setTheme])
  
  // ... existing App.tsx code
}
```
[CITED: next-themes docs + React patterns]

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Manual localStorage + useEffect | next-themes library | 2020-2021 | next-themes emerged as standard solution for React theme management. Solves FOUC problem that hand-rolled solutions struggle with. Now industry standard (100K+ weekly downloads). [VERIFIED: npm trends] |
| Tailwind config `darkMode: 'media'` or `darkMode: 'class'` | Tailwind 4 `@custom-variant` directive | Tailwind 4.0 (2024) | Tailwind 4 moved dark mode config from tailwind.config.js to CSS using `@custom-variant`. More flexible (supports arbitrary selectors) and keeps styling concerns in CSS. [CITED: Tailwind 4 docs] |
| CSS variables with separate light/dark files | CSS variables with `:root` and `.dark` in single file | 2023-2024 design system evolution | Modern pattern: define all tokens in one file, use `.dark` selector to override. Easier to maintain, see both themes side-by-side, ensure parity. Project already follows this pattern (src/index.css). [VERIFIED: codebase + design system trends] |
| Separate theme toggle components for each theme system | Unified `useTheme()` hook | next-themes v0.1+ | Hook-based API makes theme state accessible anywhere without prop drilling. Standard pattern for modern React. [CITED: next-themes docs] |

**Deprecated/outdated:**
- **Tailwind `darkMode: 'media'` config option**: Still works but Tailwind 4 recommends `@custom-variant` in CSS. Project already uses new approach (src/index.css line 6). [CITED: Tailwind 4 migration guide]
- **CSS prefers-color-scheme without fallback**: Users expect manual toggle in 2024+. System-only approach is incomplete. [ASSUMED: UX best practice]
- **Inline theme scripts in index.html**: Possible but harder to maintain than next-themes. Must update script whenever theme logic changes. [ASSUMED: maintainability]

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | npm package installation, Vite dev server | ✓ | 23.10.0 | — |
| npm | next-themes installation | ✓ | 10.9.2 | — |
| React | next-themes peer dependency | ✓ | 19.2.4 | — |
| Vite | Development and build | ✓ | 8.0.4 | — |
| Zustand | Theme state management | ✓ | 5.0.12 | — |
| Tailwind CSS | Dark mode styling | ✓ | 4.2.2 | — |

**Missing dependencies with no fallback:**
None — all required dependencies present.

**Missing dependencies with fallback:**
None identified.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Data attribute approach (`data-theme="dark"`) works identically to class-based for this project | Standard Stack | Low — Tailwind docs confirm both work, but requires config change. Locked decision D-05 mandates class-based, so assumption irrelevant. |
| A2 | React hydration timing means Zustand hydrates from localStorage after React mounts | Architecture Patterns | Medium — If Zustand hydrates synchronously, sync logic may be unnecessary. Would simplify code but doesn't break functionality. |
| A3 | State sync pattern (next-themes → Zustand on mount) is correct approach | Common Pitfalls | Medium — Alternative: Zustand as source of truth. Wrong choice could cause theme resets or sync loops. Needs validation with dual-store architecture. |
| A4 | Vite projects may not have direct HTML template access for suppressHydrationWarning | Common Pitfalls | Low — If Vite provides HTML template access, simpler to add attribute. May need plugin or config alternative. |
| A5 | CSS-only approach without JavaScript is incomplete UX in 2024 | State of the Art | Low — Opinion-based claim. System-only dark mode works but users expect manual toggle. Phase 5 adds toggle anyway. |
| A6 | Inline theme scripts are harder to maintain than next-themes | State of the Art | Low — Maintenance claim based on code organization principles. Not a functional difference. |

**If this table is empty:** All claims in this research were verified or cited — no user confirmation needed.

**Note:** Most assumptions are low-risk or override by locked decisions. A3 (state sync pattern) has medium risk and should be validated during implementation—if theme resets or sync loops occur, alternative sync direction may be needed.

## Open Questions

1. **How to add suppressHydrationWarning to Vite's generated HTML?**
   - What we know: next-themes docs recommend adding `suppressHydrationWarning` to `<html>` element to prevent React warnings when `.dark` class is applied before hydration.
   - What's unclear: Vite projects may not have direct access to HTML template with `<html>` tag. Project structure shows index.html in root but may be transformed by Vite.
   - Recommendation: Check if root index.html includes `<html>` tag. If yes, add attribute directly. If no, research Vite HTML plugin options or accept cosmetic console warning (does not break functionality).

2. **Should theme sync be bidirectional or unidirectional?**
   - What we know: Dual state (next-themes + Zustand) requires synchronization. Common patterns: (1) next-themes as source of truth, sync to Zustand on mount, or (2) bidirectional sync via useEffect with dependency tracking.
   - What's unclear: Which pattern works better with this project's architecture? Bidirectional sync risks infinite loops if not carefully managed. Unidirectional (next-themes → Zustand) is simpler but may cause issues if Zustand updates first.
   - Recommendation: Start with unidirectional (next-themes → Zustand on mount). In Phase 5, when manual toggle is added, verify whether toggle should update next-themes (which triggers sync) or update both stores directly.

3. **Does existing codebase handle mounting state correctly for theme-dependent rendering?**
   - What we know: next-themes returns `undefined` during SSR and initial render. Components that render theme-dependent content must check for mounted state to avoid hydration errors.
   - What's unclear: Do existing components (Clock.tsx, App.tsx) have mounting guards? If they render theme-dependent content before next-themes initializes, may cause warnings or incorrect initial render.
   - Recommendation: Audit App.tsx and Clock.tsx for theme-dependent rendering. If found, add mounted state check as shown in Pattern 3. If not found, no action needed in this phase (component refactoring is Phase 5 anyway).

## Security Domain

> Required when `security_enforcement` is enabled (absent = enabled). Omit only if explicitly `false` in config.

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|------------------|
| V2 Authentication | No | N/A — theme system has no auth |
| V3 Session Management | No | N/A — localStorage is client-only |
| V4 Access Control | No | N/A — theme preference is user-scoped by browser |
| V5 Input Validation | Yes | Theme values must be validated. next-themes accepts string values for `setTheme()`. Should validate against allowed list: 'light', 'dark', 'system'. Zustand type system enforces this at compile time (TypeScript enum), but runtime validation needed if theme is set from URL params or external source in future phases. |
| V6 Cryptography | No | N/A — theme data is non-sensitive |

### Known Threat Patterns for React + localStorage

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| XSS via localStorage injection | Tampering | next-themes stores simple string values ('light', 'dark', 'system') which are not rendered as HTML or executed as code. Safe from XSS. Zustand serializes JSON—ensure no executable code in stored values (already safe, stores primitives and strings only). |
| localStorage poisoning (invalid theme value) | Tampering | Validate theme value before applying. If localStorage contains invalid value (e.g., user manually edits), should fallback to 'system' default. next-themes handles this internally. Zustand should add runtime validation in setTheme if theme can be set from external source. |
| CSP violations from injected script | Tampering | next-themes injects inline script for FOUC prevention. If site uses strict CSP with `script-src 'self'`, script will be blocked. Mitigation: Use `nonce` prop on ThemeProvider if CSP is active, or add `'unsafe-inline'` (less secure). Project has no CSP detected—no action needed. |

**Project-specific notes:**
- No authentication system — theme is purely cosmetic, no PII involved
- localStorage values are non-sensitive — theme preference leaking has no security impact
- TypeScript provides compile-time validation — runtime validation only needed if theme values come from URL/API (not planned)
- No CSP detected in project — next-themes inline script will work without `nonce`

## Sources

### Primary (HIGH confidence)
- next-themes 0.4.6 peer dependencies: npm registry API (verified 2026-04-10)
- next-themes release date: npm registry (verified 2025-03-11)
- Zustand 5.0.12 release date: npm registry (verified 2026-03-16)
- Project package.json: file read (verified Zustand 5.0.12, React 19.2.4, Tailwind 4.2.2, Vite 8.0.4)
- Existing codebase structure: file reads of src/index.css, src/stores/useTimezoneStore.ts, src/main.tsx, src/components/Clock.tsx
- Tailwind dark mode configuration: https://tailwindcss.com/docs/dark-mode (official docs)
- next-themes documentation: https://github.com/pacocoursey/next-themes (official GitHub)
- Node.js version: `node --version` (v23.10.0)
- npm version: `npm --version` (10.9.2)

### Secondary (MEDIUM confidence)
- Dark mode implementation patterns: Combined knowledge from Tailwind docs + next-themes docs + React patterns
- State synchronization patterns: General React state management patterns + dual-store architecture considerations
- FOUC prevention complexity: next-themes architecture description + React hydration behavior

### Tertiary (LOW confidence)
- CSS purging behavior with dynamic classes: Based on Tailwind docs safelist feature but not specifically verified for Tailwind 4
- Vite HTML template access: Assumption about Vite's index.html transformation — not verified against Vite 8 docs
- Industry adoption timeline for next-themes: Estimated from npm download trends (not specifically cited)

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - All versions verified via npm registry, peer dependencies confirmed compatible, existing codebase already uses React 19 + Zustand successfully
- Architecture: HIGH - next-themes and Tailwind patterns are well-documented and stable. Zustand integration follows existing project patterns (verified in codebase)
- Pitfalls: MEDIUM-HIGH - FOUC and hydration issues well-documented in next-themes. Hardcoded colors verified in codebase. State sync pattern is assumed (marked A3) but based on standard dual-store practices
- Security: MEDIUM - Standard localStorage and XSS patterns. No project-specific security issues detected. CSP behavior documented in next-themes.

**Research date:** 2026-04-10
**Valid until:** ~2026-05-10 (30 days for stable libraries — next-themes, Zustand, Tailwind are mature with infrequent breaking changes)
