# Phase 2: Core Display & City Management - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-08
**Phase:** 02-core-display-city-management
**Areas discussed:** Clock Display Layout, City Management UI, Time Format Toggle, Data Persistence, Time Updates, Responsive Design
**Mode:** Auto-advance (all decisions auto-selected with recommended defaults)

---

## Clock Display Layout

**Auto-selected:** Vertical list with Card components

| Option | Description | Selected |
|--------|-------------|----------|
| Vertical list with cards | One clock per row using shadcn Card component. Simple, scrollable, works on all screen sizes. | ✓ |
| Grid layout | 2-3 columns on desktop. More compact but harder to scan quickly. | |
| Timeline view | Horizontal scrolling timeline. Novel but conflicts with "minimal UI" requirement. | |

**Notes:** Vertical list aligns with PROJECT.md "minimal UI" principle and reuses existing Card component from shadcn/ui. Each card shows city name, time, and date (when different).

---

## City Management UI

**Auto-selected:** Combobox for city picker, X button for removal

| Option | Description | Selected |
|--------|-------------|----------|
| Combobox (searchable dropdown) | shadcn Combobox component with search. Standard pattern, accessible. | ✓ |
| Modal dialog with list | Full-screen picker. More setup, better for large lists. | |
| Inline text input with autocomplete | Minimal but less discoverable. | |

**Notes:** Combobox balances simplicity and usability. Remove button (X icon) in top-right of each clock card. Default cities from PROJECT.md: Dublin, LA, Moncton, Denver, Montevideo, Boston.

---

## Time Format Toggle

**Auto-selected:** Switch component in header, default 12-hour

| Option | Description | Selected |
|--------|-------------|----------|
| Toggle switch in header | shadcn Switch component. Visible, always accessible. | ✓ |
| Dropdown in header | Saves space but requires extra click. | |
| Settings modal | Hidden, requires discovery. | |

**Notes:** Switch persists preference to localStorage via Zustand middleware. Default to 12-hour format (more familiar for general users per REQUIREMENTS.md DISP-03).

---

## Data Persistence

**Auto-selected:** Zustand with localStorage middleware

| Option | Description | Selected |
|--------|-------------|----------|
| Zustand + localStorage | CLAUDE.md recommended. Simple API, built-in persistence. | ✓ |
| React Context + localStorage | Manual localStorage calls. More boilerplate. | |
| IndexedDB | Over-engineered for simple key-value storage. | |

**Notes:** State shape: `{ cities: string[], timeFormat: '12h' | '24h' }`. Zustand localStorage middleware handles serialization automatically.

---

## Time Updates

**Auto-selected:** Single setInterval at App level, 1 second interval

| Option | Description | Selected |
|--------|-------------|----------|
| One setInterval for entire app | Performance optimized. Single timer updates all clocks. | ✓ |
| One setInterval per clock | Simple but wasteful. N timers for N clocks. | |
| requestAnimationFrame loop | Overkill for 1-second updates. | |

**Notes:** Update frequency 1000ms. Clean up interval on unmount to prevent memory leaks. Pass current time as prop to clock components.

---

## Responsive Design

**Auto-selected:** Single column on all screen sizes

| Option | Description | Selected |
|--------|-------------|----------|
| Single column (mobile & desktop) | Simple, consistent. Aligns with "minimal UI" requirement. | ✓ |
| Grid on desktop, single column on mobile | More compact on large screens. Adds complexity. | |

**Notes:** Tailwind mobile-first approach. Use Tailwind responsive classes (sm:, md:, lg:) if refinement needed later.

---

## Claude's Discretion

Areas where Claude has flexibility during implementation:

- Exact Tailwind classes for styling (keep consistent with existing bg-blue-600 header)
- Error handling for invalid timezone names (catch and skip invalid entries)
- Empty state message when no cities ("Add a city to get started")
- Loading state handling (not needed — Luxon timezone lookup is synchronous)

---

## Deferred Ideas

None — discussion stayed within phase scope.

---

*Generated: 2026-04-08*
*Mode: Auto-advance (recommended defaults selected)*
