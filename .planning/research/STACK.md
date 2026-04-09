# Stack Research: Dark Mode & Design Refresh

**Domain:** Dark mode implementation and design system modernization for existing timezone viewer
**Researched:** 2026-04-09
**Confidence:** HIGH

## Context

This research focuses on stack additions for **v1.1 milestone: Dark Mode + Design Refresh**.

**Existing stack (v1.0):** React 19.2.4, TypeScript, Vite 8.0.7, Tailwind CSS 4.2.2, Luxon 3.7.2, Zustand 5.0.12, shadcn/ui components, Geist Variable font.

**Current state:** Dark mode CSS tokens already defined in `src/index.css` with `:root` (light) and `.dark` (dark) variants using oklch() colors. Just needs system preference detection and `.dark` class application.

## Recommended Stack Additions

### Theme Management

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| next-themes | 0.4.6 | System preference-based dark mode | Industry standard for React dark mode. Handles system preference detection (`prefers-color-scheme`), localStorage persistence, and theme switching with zero-flash on load. Works with any React app (not just Next.js). 6.2K+ stars, actively maintained (last release March 2025), officially supports React 19. Applies `.dark` class to `<html>` element, which your existing CSS tokens already support. |

### No Additional Dependencies Needed

| Feature | Current Implementation | Status |
|---------|----------------------|--------|
| **Dark mode tokens** | oklch() colors in `src/index.css` with `:root` and `.dark` variants | ✓ Complete. Tokens cover all component states (background, foreground, muted, accent, border, etc.). |
| **Typography** | Geist Variable font (@fontsource-variable/geist 5.2.8) | ✓ Complete. Modern, legible font optimized for small sizes. Perfect for time display. |
| **Design system** | shadcn/ui 4.2.0 with semantic design tokens | ✓ Complete. All components already use semantic tokens that adapt to light/dark mode. |
| **Animations** | tw-animate-css 1.4.0 | ✓ Complete. Tailwind v4-compatible animation utilities. |
| **Utilities** | clsx 2.1.1, tailwind-merge 3.5.0, class-variance-authority 0.7.1 | ✓ Complete. Class name management for component variants. |

## Installation

```bash
# Required for dark mode
npm install next-themes

# Already installed (no changes needed)
# - React 19.2.4
# - Tailwind CSS 4.2.2
# - @fontsource-variable/geist 5.2.8
# - shadcn 4.2.0
# - tw-animate-css 1.4.0
```

## What NOT to Add

| Avoid | Why | Current Solution |
|-------|-----|------------------|
| CSS-in-JS (styled-components, emotion, linaria) | Adds runtime overhead (8-15kB) and complexity. Tailwind CSS with CSS variables is faster, simpler, and already in place. | Use Tailwind utilities + CSS variables in `index.css` |
| @radix-ui/colors | Overkill for monochrome design. Adds 15 color scales when you only need 1 gray scale. App already has complete oklch() token system. | Use existing oklch() tokens in `src/index.css` |
| @tailwindcss/typography | Only useful for long-form prose content. Current UI is minimal (city names, times, buttons). Would add unused styles. | Use standard Tailwind text utilities (text-sm, text-base, etc.) |
| Theme UI, Chakra UI, MUI | Complete design systems that conflict with shadcn/ui. Would require rewriting all components. Too opinionated. | Keep shadcn/ui components |
| Alternative dark mode libraries (use-dark-mode, usehooks-ts) | use-dark-mode unmaintained since 2019. usehooks-ts requires combining multiple hooks. Neither handles hydration as well as next-themes. | Use next-themes (active, React 19 compatible, zero-flash) |
| Color palette generators (Tailwind Color Shades, etc.) | Monochrome design doesn't need 10 shades of multiple colors. Current oklch scale (0.145 to 0.985 lightness) provides sufficient range. | Adjust existing oklch lightness values if needed |
| Additional font packages (Inter Variable, etc.) | Geist Variable already loaded and optimized. Adding more fonts increases page weight and slows first paint. | Stick with Geist Variable |
| Design token managers (style-dictionary, theo) | Over-engineering for single-app project with ~20 tokens. Useful for design systems shared across multiple apps. Your tokens are easy to manage in one CSS file. | Maintain tokens in `src/index.css` |

## Implementation Pattern

### System Preference Dark Mode

**Step 1: Wrap app in ThemeProvider**

In `src/main.tsx`:

```typescript
import { ThemeProvider } from 'next-themes'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <App />
    </ThemeProvider>
  </React.StrictMode>
)
```

**Step 2: Add theme toggle (optional)**

System preference is automatic, but users may want manual override:

```typescript
import { useTheme } from 'next-themes'

function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme()
  const currentTheme = theme === 'system' ? systemTheme : theme
  
  return (
    <Button onClick={() => setTheme(currentTheme === 'dark' ? 'light' : 'dark')}>
      {currentTheme === 'dark' ? '☀️' : '🌙'}
    </Button>
  )
}
```

**How it works:**
1. next-themes applies `.dark` class to `<html>` element when `prefers-color-scheme: dark` is detected
2. Your `src/index.css` already has `.dark { ... }` CSS variables defined
3. Tailwind reads these variables and applies dark mode colors automatically
4. localStorage persists manual theme choice across sessions
5. No flash of wrong theme on page load (next-themes blocks render until theme is determined)

### Typography Hierarchy

Already handled by Geist Variable and Tailwind utilities. No changes needed:

```typescript
<h1 className="text-2xl font-semibold">       // Primary heading (24px)
<h2 className="text-xl font-medium">          // Section heading (20px)
<p className="text-base">                      // Body text (16px)
<span className="text-sm text-muted-foreground"> // Secondary text (14px, muted color)
```

To refine hierarchy, adjust font weights or sizes:

```typescript
<h1 className="text-3xl font-bold">           // Bolder, larger
<p className="text-base leading-relaxed">      // More line spacing
```

### Color Refinement

Current oklch() tokens provide smooth color interpolation. To adjust contrast or brightness:

```css
/* In src/index.css */

/* Example: More contrast in dark mode */
.dark {
  --foreground: oklch(0.98 0 0);    /* Brighter text (was 0.985) */
  --background: oklch(0.12 0 0);    /* Deeper background (was 0.145) */
  --muted-foreground: oklch(0.65 0 0); /* Adjust secondary text (was 0.708) */
}

/* Example: Warmer light mode */
:root {
  --background: oklch(0.99 0.01 85); /* Slight warm tint */
}
```

**oklch() syntax:** `oklch(lightness chroma hue / alpha)`
- Lightness: 0 (black) to 1 (white)
- Chroma: 0 (gray) to 0.37+ (saturated color)
- Hue: 0-360 degrees (red, yellow, green, cyan, blue, magenta)
- Current design uses chroma 0 (pure grayscale) except for accent colors

### Spacing & Density

Adjust component spacing without new dependencies:

```typescript
// Compact density
<Button size="sm" className="px-3 py-1.5 text-sm">

// Default density (current)
<Button size="default" className="px-4 py-2 text-base">

// Spacious density
<Button size="lg" className="px-6 py-3 text-lg">
```

Global spacing adjustments in `src/index.css`:

```css
@theme inline {
  --spacing-unit: 0.25rem; /* Base spacing unit (current: 4px) */
  
  /* Or adjust border radius */
  --radius: 0.5rem;   /* More rectangular */
  --radius: 0.75rem;  /* More rounded (current: 0.625rem) */
  --radius: 1rem;     /* Very rounded */
}
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| next-themes | Manual `matchMedia('prefers-color-scheme')` + useState | Use manual approach only for learning purposes or extreme bundle size constraints (<1kB savings). Manual approach has hydration flash issues and requires careful SSR/SSG handling. next-themes solves these problems. |
| next-themes | use-dark-mode (2.3.1) | Never. Unmaintained since February 2019 (7+ years old). No React 19 support, no system preference support, causes hydration flash. |
| next-themes | usehooks-ts (useLocalStorage + useMediaQuery) | Use if you already depend on usehooks-ts for other hooks. More verbose (requires combining two hooks). next-themes handles both in one package. |
| Geist Variable | Inter Variable or SF Pro (system font) | Use Inter for neutral/geometric look. Use system fonts (-apple-system, BlinkMacSystemFont) if bundle size is critical. Geist is optimized for legibility at small sizes, ideal for time display. |
| oklch() colors | rgb() or hsl() | Use rgb/hsl if supporting older browsers is critical (oklch requires Safari 15.4+, Chrome 111+, Firefox 113+). oklch provides better perceptual uniformity and wider color gamut. Your target audience (2026 browsers) fully supports oklch. |
| Single design token file | CSS Modules or separate light/dark files | Use separate files if token system becomes very large (50+ tokens). Current ~20 tokens are manageable in one file with good organization. |

## Design Refresh Without New Dependencies

Most design improvements can be achieved by adjusting existing CSS variables:

### 1. Typography Scale

```css
/* In src/index.css @theme inline block */
--font-size-xs: 0.75rem;    /* 12px - small labels */
--font-size-sm: 0.875rem;   /* 14px - secondary text */
--font-size-base: 1rem;     /* 16px - body text */
--font-size-lg: 1.125rem;   /* 18px - emphasized text */
--font-size-xl: 1.25rem;    /* 20px - section headings */
--font-size-2xl: 1.5rem;    /* 24px - page headings */
--font-size-3xl: 1.875rem;  /* 30px - hero text (if needed) */
```

### 2. Border Radius System

```css
/* In src/index.css - already defined, can adjust */
--radius-sm: calc(var(--radius) * 0.6);   /* Tight corners */
--radius-md: calc(var(--radius) * 0.8);   /* Subtle rounding */
--radius-lg: var(--radius);                /* Standard (0.625rem = 10px) */
--radius-xl: calc(var(--radius) * 1.4);   /* Rounded */
--radius-2xl: calc(var(--radius) * 1.8);  /* Very rounded */
```

### 3. Component Density Variants

Already implemented via shadcn/ui component sizes. Apply in code:

```typescript
// Tight spacing
<Card className="p-3">
<Button size="sm">

// Default spacing (current)
<Card className="p-4">
<Button size="default">

// Generous spacing
<Card className="p-6">
<Button size="lg">
```

### 4. Color Contrast Adjustments

```css
/* In src/index.css */

/* Light mode: Increase contrast */
:root {
  --foreground: oklch(0.12 0 0);      /* Darker text (was 0.145) */
  --muted-foreground: oklch(0.48 0 0); /* Darker muted text (was 0.556) */
  --border: oklch(0.90 0 0);          /* Darker borders (was 0.922) */
}

/* Dark mode: Increase contrast */
.dark {
  --foreground: oklch(0.99 0 0);      /* Brighter text (was 0.985) */
  --background: oklch(0.10 0 0);      /* Darker background (was 0.145) */
  --muted-foreground: oklch(0.72 0 0); /* Brighter muted text (was 0.708) */
}
```

## Version Compatibility

| Package | Compatible With | Notes |
|---------|-----------------|-------|
| next-themes 0.4.6 | React 19.2.4, react-dom 19.2.4 | ✓ Fully compatible. Peer dependencies explicitly support React 16.8 through 19. |
| next-themes 0.4.6 | Tailwind CSS 4.2.2 | ✓ Works perfectly. next-themes applies `.dark` class, Tailwind reads it via CSS variable system. No integration config needed. |
| next-themes 0.4.6 | Vite 8.0.7 | ✓ No conflicts. Works in client-only apps (Vite/CRA) and SSR apps (Next.js/Remix). |
| @fontsource-variable/geist 5.2.8 | Vite 8.0.7 | ✓ Static import works with Vite. No config changes needed. Imported in `src/index.css`. |
| tw-animate-css 1.4.0 | Tailwind CSS 4.2.2 | ✓ Built specifically for Tailwind v4 (uses modern `@import "tw-animate-css"` syntax). Replaces deprecated tailwindcss-animate. |
| shadcn 4.2.0 | React 19.2.4 | ✓ Compatible. Uses @base-ui/react (headless) + class-variance-authority for variants. |

## Stack Patterns by Use Case

**If user wants dark mode with manual toggle (not just system preference):**
- Add ThemeToggle component (see Implementation Pattern above)
- Supports three modes: light, dark, system
- next-themes handles all state management

**If user wants additional color themes (not just light/dark):**
- Add more theme classes in `src/index.css`: `.blue-theme`, `.sepia-theme`, etc.
- Configure next-themes with `themes={['light', 'dark', 'blue', 'sepia']}`
- Each theme defines its own CSS variables

**If user wants to sync theme across tabs:**
- next-themes already does this via localStorage events
- No additional code needed

**If user wants server-side rendering later (Next.js migration):**
- next-themes works seamlessly with Next.js
- No changes needed to theme setup
- Just move ThemeProvider to root layout

## Sources

### Package Versions (HIGH confidence)
- **next-themes 0.4.6:** npm registry API (https://registry.npmjs.org/next-themes) — verified latest version April 9, 2026
- **next-themes release date:** March 11, 2025 — verified via npm registry `time` field
- **next-themes peer dependencies:** Verified support for React 16.8-19 via npm registry `peerDependencies` field
- **next-themes GitHub:** 6,246 stars, last push Feb 25, 2026 — verified via GitHub API (https://api.github.com/repos/pacocoursey/next-themes)
- **@fontsource-variable/geist 5.2.8:** npm registry — verified version, released Sept 17, 2025
- **@tailwindcss/typography 0.5.19:** npm registry — verified version, released Sept 24, 2025
- **@radix-ui/colors 3.0.0:** npm registry — verified version, released Oct 2, 2023; GitHub repo has 1,579 stars
- **tw-animate-css 1.4.0:** npm registry — verified version, released Sept 24, 2025. Description: "TailwindCSS v4.0 compatible replacement for tailwindcss-animate"
- **shadcn 4.2.0:** npm registry — verified version, released April 7, 2026
- **use-dark-mode 2.3.1:** npm registry — verified last update Feb 21, 2019 (unmaintained for 7+ years)
- **Tailwind CSS 4.2.2:** GitHub releases API — verified release date March 18, 2026

### Feature Documentation (MEDIUM-HIGH confidence)
- **Tailwind CSS v4.x features:** Official blog (https://tailwindcss.com/blog) — verified v4.0 (Jan 22, 2025), v4.1 (Apr 3, 2025), v4.2 (Jul 25, 2025) release announcements
- **next-themes features:** GitHub description verified via API: "Perfect Next.js dark mode in 2 lines of code. Support System preference and any other theme with no flashing"
- **oklch() browser support:** Safari 15.4+ (Apr 2022), Chrome 111+ (Mar 2023), Firefox 113+ (May 2023) — MEDIUM confidence from training data, should verify with caniuse.com if supporting older browsers

### Current Codebase (HIGH confidence)
- **Existing dark mode tokens:** Verified in `/Users/j.nykamp/web/timeapp/src/index.css` lines 86-118 (`.dark` class with full color system)
- **Geist Variable font:** Verified in `package.json` line 14 and imported in `src/index.css` line 4
- **shadcn/ui setup:** Verified in `package.json` line 22, components in `src/components/ui/`, design tokens in `src/index.css` lines 8-49
- **Tailwind CSS 4.2.2:** Verified in `package.json` line 24
- **tw-animate-css:** Verified in `package.json` line 25, imported in `src/index.css` line 2
- **No existing ThemeProvider:** Verified by searching codebase — no `useTheme`, `ThemeProvider`, or `prefers-color-scheme` usage found

## Summary

**What to install:** Only `next-themes@0.4.6`

**What's already perfect:**
- ✓ Dark mode CSS tokens (oklch colors with `.dark` class)
- ✓ Typography (Geist Variable font)
- ✓ Design system (shadcn/ui components)
- ✓ Animations (tw-animate-css)

**Implementation effort:** ~30 minutes
1. Install next-themes
2. Wrap app in ThemeProvider
3. Optionally add ThemeToggle component
4. Test light/dark mode switching
5. Adjust color contrast if needed (edit oklch values)

**Result:** System preference-based dark mode with zero-flash loading, manual override support, and localStorage persistence.

---
*Stack research for: v1.1 Dark Mode + Design Refresh*
*Researched: 2026-04-09*
