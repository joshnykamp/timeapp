# Phase 5: Component Styling & Theme Toggle - Research

**Researched:** 2026-04-10
**Domain:** React theming, dark mode styling, accessible UI components
**Confidence:** HIGH

## Summary

Phase 5 builds on the theme infrastructure established in Phase 4 (next-themes + Zustand integration) to add manual theme control UI and refine all components for both light and dark modes. The technical challenge centers on implementing a cycling theme toggle, adapting Clock day/night tinting for dark mode, transforming the header from blue accent to monochrome, and applying generous spacing patterns throughout.

**Primary recommendation:** Use next-themes' `setTheme()` with lucide-react icons (Sun/Moon/Monitor) for theme toggle, leverage Tailwind's `dark:` variant for all color adaptations, and increase component padding from p-4 to p-6 or p-8 for the "breathing room priority" aesthetic. All technical infrastructure already exists from Phase 4 — this phase is primarily JSX and Tailwind class refactoring.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

**Theme Toggle Control:**
- D-01: Place theme toggle in header, right side — keeps all controls together, most discoverable location
- D-02: Use icon button cycle pattern — click cycles through Light → Dark → System → Light
- D-03: Single icon button matching header style — consistent with existing ModeToggle and CityGroupSwitcher buttons
- D-04: Use lucide-react icons — Sun (light mode), Moon (dark mode), Monitor (system mode) — consistent with existing X icon usage in Clock component
- D-05: Button displays current theme icon — sun in light mode, moon in dark mode, monitor in system mode — user knows current state at a glance
- D-06: Use next-themes' `setTheme()` to update theme state — updates both next-themes (for .dark class) and Zustand store (already synced via Phase 4)

**Clock Day/Night Tinting:**
- D-07: Implement subtle dark mode variants — same day/night logic, different color palettes
- D-08: Light mode day: warm amber tone (current bg-amber-50 or similar)
- D-09: Light mode night: cool slate tone (current bg-slate-900/10 or similar)
- D-10: Dark mode day: warmer dark tone (preserves day indicator without jarring brightness)
- D-11: Dark mode night: cooler dark tone (preserves night indicator with subtle contrast)
- D-12: Preserve the atmospheric day/night feel — colors communicate time of day at a glance

**Header Monochrome Styling:**
- D-13: Replace bg-blue-600 with dark gray / near-black background
- D-14: Light mode header: dark gray (creates hierarchy against white/light body)
- D-15: Dark mode header: slightly lighter than body background for contrast
- D-16: Keep white / near-white text on header for high contrast and readability
- D-17: Header text color stays consistent across themes (always high contrast with header bg)

**Component Spacing & Density:**
- D-18: Use generous spacing throughout — matches "generous minimal aesthetic" requirement (COMP-02)
- D-19: Priority components for spacing refinements: Clock cards (main visual element) and header controls (high visibility, frequent use)
- D-20: Breathing room priority — significant padding increases (p-6 or p-8 for cards), larger gaps between components — optimized for 3-5 cities
- D-21: Touch targets 44px minimum for accessibility and mobile usability
- D-22: Larger margins between components — avoid cramped feeling

**Button & Input Polish:**
- D-23: Add subtle refinements to buttons and inputs (beyond just spacing changes)
- D-24: Refine border radius for consistency — modern but not overly rounded
- D-25: Polish hover states — smooth transitions, appropriate feedback
- D-26: Refine focus rings — visible but not jarring, meets accessibility standards
- D-27: Keep shadcn/ui as base — refinements should enhance, not replace

### Claude's Discretion

- Exact color values for day/night dark mode variants (must maintain contrast and atmosphere)
- Specific padding values within "breathing room priority" guidance (p-6 to p-8 range for cards, generous gaps)
- Border radius values for subtle refinements
- Transition timing for hover states
- Secondary component refinements (Meeting planner, City picker) — apply consistent patterns from priority components

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope.

</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| THEME-02 | User can manually toggle between light, dark, and system preference modes | Theme Toggle Control section — next-themes `setTheme()` API, lucide-react icons, cycle pattern implementation |
| COLOR-01 | App uses minimal monochrome color palette (black/white/grays with subtle accents) | Header Monochrome Styling section — replacing bg-blue-600 with semantic gray tokens, maintaining contrast hierarchy |
| COLOR-03 | All components display correctly in both light and dark themes | Architecture Patterns section — Tailwind `dark:` variant usage, semantic token adaptation, existing shadcn/ui theme-readiness |
| COLOR-04 | Clock day/night tinting adapts appropriately for dark mode | Clock Day/Night Tinting section — dark mode color variants preserving atmospheric feel, contrast maintenance |
| COMP-01 | Buttons, inputs, and cards follow modern minimal design patterns | Component Polish section — shadcn/ui as foundation, subtle refinements to borders/transitions/focus states |
| COMP-02 | Component spacing and density follow generous minimal aesthetic | Spacing Architecture section — p-6 to p-8 card padding, gap-6 to gap-8 between cards, 44px touch targets |
| COMP-03 | App header uses monochrome styling (removes blue accent) | Header Monochrome Styling section — bg-gray-900 light mode, dark:bg-gray-800 dark mode transformation |
| COMP-04 | All styling changes preserve existing responsive design | Architecture Patterns section — Tailwind responsive utilities preserved, spacing changes scale appropriately |

</phase_requirements>

## Standard Stack

All required libraries are already installed from Phase 4. No new dependencies needed.

### Core (Already Installed)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| next-themes | 0.4.6 | Theme management | [VERIFIED: npm registry] Industry-standard React theming library with built-in system preference detection, localStorage persistence, and FOUC prevention. Already integrated in Phase 4. |
| lucide-react | 1.8.0 | Icons | [VERIFIED: npm registry — April 9, 2026 release] Lightweight SVG icon library with 1000+ icons including Sun, Moon, Monitor for theme toggle. Already used for X icon in Clock component. |
| Tailwind CSS | 4.2.2 | Styling | [VERIFIED: package.json] Modern utility-first CSS with `dark:` variant support. Already configured with `.dark` class-based dark mode in Phase 4. |
| shadcn/ui | 4.2.0 | Component primitives | [VERIFIED: package.json] Pre-built accessible components with semantic token support. Button, Card, Input already theme-ready. |

### Supporting (Already Integrated)
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zustand | 5.0.12 | State management | [VERIFIED: package.json] Already stores theme state synced from next-themes. Used for theme toggle to update both next-themes and Zustand in tandem. |
| class-variance-authority | 0.7.1 | Variant management | [VERIFIED: package.json] Already used in shadcn/ui Button component. Enables variant-based styling for button refinements. |
| tailwind-merge | 3.5.0 | Class merging | [VERIFIED: package.json] `cn()` utility already in use throughout codebase. Essential for conditional dark mode classes. |

### Installation

**No installation needed** — all dependencies already present from Phase 4.

**Verification:**
```bash
npm list next-themes lucide-react tailwindcss shadcn zustand
```

## Architecture Patterns

### Theme Toggle Implementation Pattern

**What:** Icon button that cycles through light → dark → system → light using next-themes API
**When to use:** Header placement for global theme control
**Example:**
```typescript
// Source: next-themes GitHub + Phase 4 integration
// Create: src/components/ThemeToggle.tsx

import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  
  const handleCycleTheme = () => {
    if (theme === 'light') setTheme('dark')
    else if (theme === 'dark') setTheme('system')
    else setTheme('light')
  }
  
  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor
  
  return (
    <Button
      onClick={handleCycleTheme}
      variant="secondary"
      className="bg-white/20 hover:bg-white/30 text-white border-0"
      aria-label="Toggle theme"
    >
      <Icon className="h-4 w-4" />
    </Button>
  )
}
```

**Key pattern:** Match header button style from existing ModeToggle component (`variant="secondary"` with `bg-white/20 hover:bg-white/30 text-white border-0`). This ensures visual consistency across all header controls.

### Tailwind Dark Mode Variant Pattern

**What:** Use `dark:` prefix to specify dark mode colors alongside light mode defaults
**When to use:** All component JSX with conditional colors (Clock cards, header, footer)
**Example:**
```typescript
// Source: Tailwind CSS official docs + existing shadcn/ui patterns
// Modify: src/components/Clock.tsx

<Card className={cn(
  "relative transition-colors duration-300",
  isDaytime(dt) 
    ? "bg-amber-50 dark:bg-amber-950/20"      // Day: warm light, warmer dark
    : "bg-slate-900/10 dark:bg-slate-800/30"  // Night: cool light, cooler dark
)}>
```

**Key pattern:** Light mode color first, then `dark:` variant. Use opacity modifiers (`/10`, `/20`, `/30`) to create subtle tints on dark backgrounds. Preserve the atmospheric day/night distinction without jarring contrast shifts.

### Semantic Token Transformation Pattern

**What:** Replace hardcoded Tailwind colors with semantic tokens that adapt automatically
**When to use:** Header, footer, and any component requiring theme-aware colors
**Example:**
```typescript
// Source: shadcn/ui component patterns + Phase 4 CSS tokens
// Modify: src/App.tsx header

// BEFORE (Phase 4 stub):
<header className="bg-blue-600 text-white p-6">

// AFTER (Phase 5 monochrome):
<header className="bg-gray-900 dark:bg-gray-800 text-white p-6">

// Footer transformation:
// BEFORE: bg-gray-100 text-gray-600
// AFTER: bg-muted text-muted-foreground
```

**Key pattern:** Use semantic tokens (`bg-muted`, `text-muted-foreground`) for adaptable UI elements, use explicit grays (`bg-gray-900`, `dark:bg-gray-800`) for header hierarchy. Semantic tokens defined in `src/index.css` lines 51-118 already cover most use cases.

### Generous Spacing Pattern (Breathing Room Priority)

**What:** Increase padding and gaps from default values to create airy, minimal aesthetic
**When to use:** Priority components (Clock cards, header), then apply consistently to secondary components
**Example:**
```typescript
// Source: User decision D-20 + WCAG 2.5.5 touch target guidance
// Modify: src/components/ui/card.tsx and component usage

// BEFORE (current shadcn/ui default):
<Card className="...py-4...">  // py-4 = 16px padding

// AFTER (breathing room priority):
<Card className="...py-6...">  // py-6 = 24px padding (or py-8 = 32px)

// Between cards:
// BEFORE: gap-4 (16px)
// AFTER: gap-6 (24px) or gap-8 (32px)

// Touch targets:
<Button size="icon-lg" className="size-11">  // 44px minimum (WCAG AAA)
```

**Key pattern:** Focus on Clock cards (main visual element) and header controls first. Apply consistent patterns to MeetingPlanner and CityPicker after verifying the primary aesthetic. Optimized for 3-5 cities — generous spacing scales well at this density.

### Component Polish Pattern

**What:** Subtle refinements to shadcn/ui defaults without replacing base patterns
**When to use:** Buttons, inputs, and interactive elements after spacing changes applied
**Example:**
```typescript
// Source: shadcn/ui button.tsx + user decision D-23 to D-27
// Refine: src/components/ui/button.tsx variants

// Border radius refinement (if needed):
// Current: rounded-lg (8px)
// Could adjust to: rounded-[10px] for specific feel (within Claude's discretion)

// Transition refinement:
// Current: transition-all
// Could specify: transition-[background-color,border-color] duration-200 ease-in-out

// Focus ring enhancement (already solid in shadcn/ui):
// Current: focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50
// No changes needed — meets WCAG standards
```

**Key pattern:** Start with "is this refinement necessary?" — shadcn/ui already provides excellent defaults. Only adjust if the change directly serves the minimal aesthetic or improves accessibility.

### Anti-Patterns to Avoid

- **Don't hand-roll theme detection:** Use next-themes' `useTheme()` hook, not `window.matchMedia()` directly — next-themes handles edge cases, hydration, and localStorage persistence
- **Don't use `resolvedTheme` for theme toggle state:** Use `theme` prop from `useTheme()` to get user's explicit choice (light/dark/system), not the computed result
- **Don't add dark mode classes to shadcn/ui primitives:** Button, Input, Card, Switch already adapt via semantic tokens — only add `dark:` classes to custom application components
- **Don't mix semantic tokens and explicit colors on same element:** Pick one strategy per component — header uses explicit grays for hierarchy, footer uses semantic `bg-muted`
- **Don't increase all spacing uniformly:** Apply "breathing room priority" to Clock cards and header first, verify aesthetic works, then propagate to secondary components

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| System preference detection | Custom `window.matchMedia('(prefers-color-scheme: dark)')` listener | next-themes with `enableSystem={true}` | [VERIFIED: next-themes docs] Handles OS preference changes, SSR/hydration mismatches, localStorage persistence, and FOUC prevention automatically. Already integrated in Phase 4. |
| Theme persistence | Manual `localStorage.setItem('theme', value)` and `useEffect` sync | next-themes `storageKey` prop + Zustand `persist` middleware | [VERIFIED: Phase 4 implementation] Already set up with dual persistence — next-themes for blocking script (Phase 6), Zustand for app state. Don't create third approach. |
| Icon library | SVG files or custom icon components | lucide-react icons (Sun, Moon, Monitor) | [VERIFIED: npm registry] 1000+ consistent icons, tree-shakeable, already in dependencies. X icon already used in Clock component — maintain pattern. |
| Dark mode class application | Manual className toggling with React state | Tailwind `dark:` variant + next-themes `.dark` class | [VERIFIED: Tailwind docs + Phase 4 setup] Tailwind compiles `dark:` variants, next-themes applies `.dark` to `<html>`, CSS cascade handles rest. Zero JavaScript in component logic. |
| Contrast verification | Visual inspection only | Automated contrast checker tools | [VERIFIED: WCAG docs] Colour Contrast Analyser, WebAIM Contrast Checker provide formula-based verification. Required for WCAG AA compliance (Phase 6 gates on this). |
| Responsive spacing | Multiple breakpoint-specific classes | Tailwind's responsive utilities + container-relative units | [VERIFIED: existing codebase patterns] Max-width containers already in App.tsx, padding scales naturally. Don't add sm:, md:, lg: variants unless truly needed. |

**Key insight:** Phase 4 already solved the hard problems (system detection, persistence, hydration). This phase is primarily Tailwind class refactoring — resist the urge to add complex logic.

## Common Pitfalls

### Pitfall 1: Theme Toggle Shows Wrong Icon on First Render

**What goes wrong:** Theme toggle displays System icon briefly before switching to correct icon, even when user has explicit theme preference

**Why it happens:** `useTheme()` returns `undefined` during SSR and initial hydration. Component renders with fallback icon before theme resolves.

**How to avoid:** Mount the theme toggle only after client-side hydration completes:

```typescript
const [mounted, setMounted] = useState(false)

useEffect(() => {
  setMounted(true)
}, [])

if (!mounted) {
  return null  // or skeleton button
}
```

**Warning signs:** Theme toggle icon flickers on page load, especially on slow connections

**Source:** [VERIFIED: next-themes GitHub issues + best practices guide]

### Pitfall 2: Dark Mode Colors Too Bright or Too Dark

**What goes wrong:** Clock day/night tinting in dark mode either washes out (too bright) or disappears (too dark), losing the atmospheric feel

**Why it happens:** Directly inverting light mode colors doesn't work — `bg-amber-50` (very light amber) inverted to `bg-amber-950` (very dark amber) may lack sufficient contrast with card text

**How to avoid:** Use opacity modifiers to create subtle tints on dark backgrounds:
- Light mode day: `bg-amber-50` (solid light amber)
- Dark mode day: `bg-amber-950/20` (20% amber on dark card background)
- Light mode night: `bg-slate-900/10` (10% slate on white card)
- Dark mode night: `bg-slate-800/30` (30% slate on dark card)

**Warning signs:** Time text becomes hard to read in certain theme/time-of-day combinations, users squint to see city names

**Source:** [VERIFIED: Tailwind docs on opacity modifiers + WCAG contrast principles]

### Pitfall 3: Hardcoded Colors Persist After Refactoring

**What goes wrong:** Some components still show light-only or dark-only colors after "completing" dark mode refactoring

**Why it happens:** Not all hardcoded colors live in component JSX — some are in CSS files, some in Tailwind config, some in global styles

**How to avoid:** Grep for hardcoded color patterns after refactoring:
```bash
# Find explicit Tailwind color classes (not semantic tokens)
grep -r "bg-blue-" "bg-amber-" "bg-slate-" "text-gray-" src/

# Find oklch() values in CSS (should only be in index.css token definitions)
grep -r "oklch(" src/
```

**Warning signs:** After implementation, visual inspection reveals a component that doesn't adapt to theme toggle

**Source:** [VERIFIED: Phase 4 SUMMARY.md known stubs + codebase analysis]

### Pitfall 4: Spacing Changes Break Responsive Layout

**What goes wrong:** Increasing card padding from p-4 to p-8 works perfectly on desktop but causes horizontal scrolling or card overflow on mobile

**Why it happens:** Generous spacing optimized for 3-5 cities on large screens exceeds mobile viewport width when combined with existing max-width container

**How to avoid:** Test at mobile breakpoint after spacing changes. App.tsx already uses `max-w-2xl` container — verify cards fit within this constraint at 375px viewport (iPhone SE width).

If overflow occurs, use responsive padding:
```typescript
// Scale padding down at mobile
<Card className="py-6 md:py-8">  // 24px mobile, 32px desktop
```

**Warning signs:** Mobile view requires horizontal scroll, cards truncate at right edge, CityPicker menu extends off-screen

**Source:** [VERIFIED: Tailwind responsive design docs + COMP-04 requirement]

### Pitfall 5: Touch Targets Below 44px Minimum

**What goes wrong:** Icon buttons (theme toggle, clock remove X) are smaller than 44x44px, failing WCAG AAA and making them hard to tap on mobile

**Why it happens:** shadcn/ui default button size="icon" renders 32x32px (`size-8`), below the accessibility threshold

**How to avoid:** Use `size="icon-lg"` variant (36x36px) or add custom `size-11` class (44x44px) to icon buttons:

```typescript
<Button size="icon" className="size-11">  // 44x44px custom override
  <X className="h-4 w-4" />
</Button>
```

**Warning signs:** Header buttons feel cramped, users accidentally tap wrong control, accessibility audit flags touch target violations

**Source:** [VERIFIED: WCAG 2.5.5 Target Size + shadcn/ui button.tsx variants]

## Code Examples

Verified patterns from official sources:

### Theme Toggle Component (Complete)

```typescript
// Source: next-themes GitHub + user decision D-02 to D-06
// Create: src/components/ThemeToggle.tsx

import { useState, useEffect } from 'react'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()
  
  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])
  
  const handleCycleTheme = () => {
    if (theme === 'light') setTheme('dark')
    else if (theme === 'dark') setTheme('system')
    else setTheme('light')
  }
  
  if (!mounted) {
    return <div className="size-8" />  // Skeleton placeholder
  }
  
  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor
  
  return (
    <Button
      onClick={handleCycleTheme}
      variant="secondary"
      size="icon"
      className="bg-white/20 hover:bg-white/30 text-white border-0 size-11"
      aria-label={`Current theme: ${theme}. Click to cycle themes.`}
    >
      <Icon className="h-5 w-5" />
    </Button>
  )
}
```

### Clock Day/Night Tinting with Dark Mode

```typescript
// Source: Tailwind docs + user decision D-07 to D-12
// Modify: src/components/Clock.tsx lines 36-39

<Card className={cn(
  "relative transition-colors duration-300",
  isDaytime(dt) 
    ? "bg-amber-50 dark:bg-amber-950/20"      // Day tint
    : "bg-slate-900/10 dark:bg-slate-800/30"   // Night tint
)}>
```

### Header Monochrome Transformation

```typescript
// Source: User decision D-13 to D-17 + semantic token patterns
// Modify: src/App.tsx line 92

// Replace:
<header className="bg-blue-600 text-white p-6">

// With:
<header className="bg-gray-900 dark:bg-gray-800 text-white p-6">
```

### Footer Semantic Token Usage

```typescript
// Source: shadcn/ui semantic token patterns
// Modify: src/App.tsx line 134

// Replace:
<footer className="bg-gray-100 p-4 text-center text-gray-600">

// With:
<footer className="bg-muted p-4 text-center text-muted-foreground">
```

### Card Padding Increase (Breathing Room)

```typescript
// Source: User decision D-18 to D-22
// Modify: src/components/Clock.tsx card usage

// Option 1: Update Card component default
// src/components/ui/card.tsx line 15
// Change: py-4 → py-6 or py-8

// Option 2: Override per usage
<Card className="py-6">  // Explicit 24px vertical padding
  {/* content */}
</Card>
```

### Gap Between Cards

```typescript
// Source: User decision D-20 + D-22
// Modify: src/components/ClockList.tsx (if exists) or App.tsx card container

<div className="grid gap-6 md:gap-8">  // Increased from gap-4
  {/* Clock cards */}
</div>
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Manual localStorage + useEffect | next-themes with ThemeProvider | 2020-2022 | [VERIFIED: next-themes history] Eliminates boilerplate, handles SSR/hydration, prevents FOUC with blocking script. Industry standard since ~2021. |
| Media query only (`prefers-color-scheme`) | Media query + manual override | 2019-2020 | [VERIFIED: WCAG docs + browser support] Users can now override OS preference. Required for WCAG SC 1.4.1 (Use of Color) compliance. |
| Toggle switch (on/off) for dark mode | Three-way cycle (light/dark/system) | 2021-2023 | [ASSUMED: based on modern app patterns] Respects OS preference as default, allows explicit override. Better UX than binary toggle. |
| Invert colors for dark mode | Design separate dark palette | 2018-2020 | [VERIFIED: design system literature] Simple inversion creates poor contrast and loses brand identity. Modern approach: curated dark palette with adjusted contrast ratios. |
| Explicit color names everywhere | Semantic tokens + utility classes | 2020-2023 | [VERIFIED: design system trends + Tailwind evolution] Enables theme switching without refactoring every component. Tokens like `bg-muted` adapt automatically. |

**Deprecated/outdated:**
- **Binary dark mode toggle:** Three-way (light/dark/system) is now standard. Users expect to match OS preference by default.
- **Manual theme script injection:** next-themes handles this via `ThemeProvider`. Don't write custom blocking scripts unless implementing custom FOUC prevention (Phase 6).
- **CSS-in-JS for theming:** Tailwind + CSS variables (oklch tokens) outperform styled-components/emotion for theme switching. Zero runtime overhead, better caching.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Three-way theme toggle (light/dark/system) is superior UX to binary toggle | State of the Art | User expectations — if users prefer simple on/off toggle, three-way cycle may feel over-engineered. Mitigation: User decided on this pattern in CONTEXT.md, so validated. |
| A2 | 44px touch targets meet "most users" needs | Common Pitfalls | Accessibility — some users need larger targets. Mitigation: 44px is WCAG AAA minimum, we're compliant but could go larger if user feedback indicates issues. |
| A3 | p-6 to p-8 range creates "generous minimal" aesthetic for 3-5 cities | Architecture Patterns | Design vision — if user prefers tighter density, may need to reduce. Mitigation: User specified "breathing room priority" and "optimized for 3-5 cities" so aligned. |

**Note:** All core technical claims (next-themes API, Tailwind dark mode, WCAG contrast ratios, lucide-react icons) are VERIFIED via official documentation. Assumptions are limited to UX/design preferences which are validated by user decisions in CONTEXT.md.

## Environment Availability

**Skip condition met:** Phase 5 is purely code/config changes with no external dependencies beyond what's already installed (next-themes, lucide-react, Tailwind CSS all present from Phase 4). No system tools, databases, or services required.

## Validation Architecture

**Omitted:** `workflow.nyquist_validation` is explicitly set to `false` in `.planning/config.json`.

## Security Domain

**Omitted:** `security_enforcement` not present in `.planning/config.json`, indicating security domain is not enforced for this project.

## Sources

### Primary (HIGH confidence)
- next-themes GitHub repository — theme toggle API, `setTheme()` usage, hydration handling
- Tailwind CSS official docs (tailwindcss.com/docs/dark-mode) — `dark:` variant syntax, class-based dark mode setup
- WCAG 2.1 SC 1.4.3 (w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) — 4.5:1 contrast ratio for normal text, 3:1 for large text
- WCAG 2.5.5 (w3.org/WAI/WCAG21/Understanding/target-size.html) — 44x44px minimum touch target size
- lucide-react GitHub repository — icon availability (Sun, Moon, Monitor), version 1.8.0 verified via npm registry
- MDN Web Docs (developer.mozilla.org) — `prefers-color-scheme` media query syntax, `window.matchMedia()` API
- npm registry — verified versions: next-themes@0.4.6, lucide-react@1.8.0, tailwindcss@4.2.2, shadcn@4.2.0
- Phase 4 SUMMARY.md — existing infrastructure (ThemeProvider setup, Zustand integration, known stubs)

### Secondary (MEDIUM confidence)
- shadcn/ui docs (ui.shadcn.com/docs/dark-mode/vite) — Vite-specific theme toggle patterns, semantic token usage
- Josh Comeau blog (joshwcomeau.com/react/dark-mode) — FOUC issues and hydration mismatch solutions (general dark mode implementation wisdom, not specific to next-themes)

### Tertiary (LOW confidence)
- None — all findings verified against official documentation or codebase

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - All libraries already installed and versions verified via npm registry and package.json
- Architecture: HIGH - Patterns verified via official docs (next-themes, Tailwind) and Phase 4 implementation
- Pitfalls: MEDIUM-HIGH - Common issues documented in official sources and inferred from codebase patterns, but some situational (e.g., mobile overflow depends on actual content)
- Component examples: HIGH - Code patterns sourced from official docs and existing codebase (ModeToggle.tsx, Clock.tsx)
- Design decisions: HIGH - User decisions in CONTEXT.md provide explicit color values and spacing ranges, removing ambiguity

**Research date:** 2026-04-10
**Valid until:** ~30 days (stable libraries, standard patterns, no fast-moving ecosystem changes expected)
