# Architecture Research

**Domain:** Timezone/World Clock Web Application
**Researched:** 2026-04-08
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Presentation Layer                       │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Clock    │  │ Meeting  │  │ City     │  │ Time     │   │
│  │ Display  │  │ Planner  │  │ Manager  │  │ Input    │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │             │             │             │           │
├───────┴─────────────┴─────────────┴─────────────┴───────────┤
│                     State Management                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐    │
│  │         Application State (Cities, Times)            │    │
│  │  • Selected cities list                              │    │
│  │  • Current time (updated every second)               │    │
│  │  • Meeting time input state                          │    │
│  └─────────────────────────────────────────────────────┘    │
├─────────────────────────────────────────────────────────────┤
│                     Service Layer                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Time Service │  │ TZ Converter │  │ Persistence  │      │
│  │ (updates)    │  │ (Intl API)   │  │ (localStorage)│     │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
├─────────────────────────────────────────────────────────────┤
│                   Browser Native APIs                        │
│  • Intl.DateTimeFormat (timezone display)                    │
│  • localStorage (persistence)                                │
│  • setInterval (real-time updates)                           │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| **Clock Display** | Render current time for each city with timezone | React/Vue component using `Intl.DateTimeFormat` for formatting |
| **Meeting Planner** | Show time conversions for proposed meeting time | Component that converts input time to all tracked timezones |
| **City Manager** | Add/remove cities from tracked list | Form component with timezone autocomplete, persists to state |
| **Time Input** | Accept meeting time in user's timezone | Input field with timezone context (user's default) |
| **Time Service** | Maintain current time, trigger updates | `setInterval` or `requestAnimationFrame` to update every 1000ms |
| **TZ Converter** | Convert times between timezones | Wrapper around `Intl.DateTimeFormat` and native `Date` |
| **Persistence** | Save/load city preferences | `localStorage` interface for reading/writing city list |

## Recommended Project Structure

```
src/
├── components/           # UI components
│   ├── ClockDisplay.tsx  # Individual timezone clock
│   ├── ClockList.tsx     # Container for multiple clocks
│   ├── MeetingPlanner.tsx# Time conversion interface
│   └── CitySelector.tsx  # Add/remove city interface
├── services/             # Business logic
│   ├── timeService.ts    # Current time management
│   ├── timezoneConverter.ts  # TZ conversion utilities
│   └── storage.ts        # localStorage wrapper
├── hooks/                # React hooks (if using React)
│   ├── useCurrentTime.ts # Hook for real-time updates
│   ├── useCities.ts      # Hook for city list management
│   └── useTimezoneConverter.ts  # Hook for conversions
├── types/                # TypeScript types
│   └── index.ts          # City, Timezone types
├── utils/                # Utilities
│   └── timezones.ts      # Timezone validation, constants
└── App.tsx               # Root component
```

### Structure Rationale

- **components/:** Pure presentation components that receive data via props. Each clock/UI element is isolated for reusability and testing.
- **services/:** Framework-agnostic business logic. Can be tested independently and reused across different UI frameworks.
- **hooks/:** React-specific state management logic. Separates stateful behavior from presentation.
- **types/:** Centralized type definitions ensure consistency across timezone references and city data structures.
- **utils/:** Pure functions for timezone validation, IANA timezone name lists, and helper utilities.

## Architectural Patterns

### Pattern 1: Browser-Native Timezone Handling

**What:** Use `Intl.DateTimeFormat` for all timezone display and conversion, avoiding external timezone libraries.

**When to use:** Modern web applications targeting evergreen browsers (2017+). Ideal for lightweight applications that don't need historical timezone data or complex DST calculations beyond browser capabilities.

**Trade-offs:**
- **Pros:** Zero bundle size for timezone data, always up-to-date (browser maintains timezone DB), excellent performance
- **Cons:** Limited control over formatting edge cases, relies on browser implementation quality

**Example:**
```typescript
// Service layer - timezone conversion
export function formatTimeInTimezone(
  date: Date, 
  timezone: string, 
  locale = 'en-US'
): string {
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: timezone
  }).format(date);
}

// Component usage
function ClockDisplay({ timezone, cityName }: ClockProps) {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  
  const formattedTime = formatTimeInTimezone(time, timezone);
  
  return <div>{cityName}: {formattedTime}</div>;
}
```

### Pattern 2: Single Source of Truth for Time

**What:** Maintain one "current time" value in state, updated at regular intervals. All timezone displays derive from this single timestamp.

**When to use:** When showing multiple clocks simultaneously. Ensures all clocks stay synchronized and reduces update complexity.

**Trade-offs:**
- **Pros:** Synchronized displays, single update loop, predictable behavior
- **Cons:** All components re-render on every tick (mitigate with `React.memo` or similar)

**Example:**
```typescript
// Hook for managing current time
export function useCurrentTime(intervalMs = 1000) {
  const [currentTime, setCurrentTime] = useState(() => new Date());
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, intervalMs);
    
    return () => clearInterval(interval);
  }, [intervalMs]);
  
  return currentTime;
}

// App component
function App() {
  const currentTime = useCurrentTime();
  const cities = useCities();
  
  return (
    <div>
      {cities.map(city => (
        <ClockDisplay 
          key={city.timezone} 
          currentTime={currentTime} 
          city={city} 
        />
      ))}
    </div>
  );
}
```

### Pattern 3: Immutable Time Calculations

**What:** Never mutate Date objects. Always create new Date instances for conversions and calculations.

**When to use:** Always. JavaScript's Date object is mutable, which causes bugs when passed between components.

**Trade-offs:**
- **Pros:** Prevents subtle bugs, easier to reason about, works well with React's rendering model
- **Cons:** Slightly more memory allocations (negligible in practice)

**Example:**
```typescript
// BAD - mutates date
function addHours(date: Date, hours: number): Date {
  date.setHours(date.getHours() + hours);
  return date;
}

// GOOD - returns new date
function addHours(date: Date, hours: number): Date {
  return new Date(date.getTime() + hours * 60 * 60 * 1000);
}

// Meeting time conversion example
function convertMeetingTime(
  timeInUserTz: Date,
  targetTimezone: string
): string {
  // Create new Date from timestamp (immutable operation)
  const meetingTime = new Date(timeInUserTz.getTime());
  return formatTimeInTimezone(meetingTime, targetTimezone);
}
```

### Pattern 4: localStorage for City Persistence

**What:** Store user's city list in `localStorage`, load on mount, save on changes.

**When to use:** Simple applications without backend authentication. Ideal for personal tools where data doesn't need to sync across devices.

**Trade-offs:**
- **Pros:** No backend required, instant persistence, works offline
- **Cons:** No cross-device sync, vulnerable to browser data clearing, limited to ~5MB

**Example:**
```typescript
// Storage service
const STORAGE_KEY = 'timezone-cities';

export function saveCities(cities: City[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
}

export function loadCities(): City[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

// Hook
export function useCities() {
  const [cities, setCities] = useState<City[]>(() => loadCities());
  
  const addCity = (city: City) => {
    const updated = [...cities, city];
    setCities(updated);
    saveCities(updated);
  };
  
  const removeCity = (timezone: string) => {
    const updated = cities.filter(c => c.timezone !== timezone);
    setCities(updated);
    saveCities(updated);
  };
  
  return { cities, addCity, removeCity };
}
```

## Data Flow

### Current Time Display Flow

```
setInterval (every 1000ms)
    ↓
State Update (new Date())
    ↓
Component Re-render
    ↓
formatTimeInTimezone() for each city
    ↓
Intl.DateTimeFormat.format()
    ↓
Display to user
```

### Meeting Time Conversion Flow

```
User inputs time in their timezone (e.g., "3:00 PM")
    ↓
Parse to Date object in user's timezone
    ↓
For each tracked city:
    ↓
Convert Date to target timezone using Intl.DateTimeFormat
    ↓
Display converted time alongside city name
```

### City Management Flow

```
User selects city/timezone
    ↓
Validate timezone (check against IANA list)
    ↓
Add to state array
    ↓
Save to localStorage
    ↓
Component re-renders with new city
    ↓
setInterval includes new city in updates
```

### Key Data Flows

1. **Real-time updates:** `setInterval` → state → all clock components (fan-out pattern)
2. **User input:** Input component → state → localStorage (write-through cache)
3. **Initial load:** localStorage → state → UI (cache-first pattern)
4. **Timezone conversion:** Always through `Intl.DateTimeFormat`, never manual offset math

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 1-10 cities | Simple array in state, no virtualization needed. Single interval updates all clocks. |
| 10-100 cities | Consider virtualization (react-window) to render only visible clocks. Batch state updates to reduce re-renders. |
| 100+ cities | Virtualization required. Consider web workers for time calculations if performance degrades. Use `React.memo` aggressively. |

### Scaling Priorities

1. **First bottleneck:** Re-rendering all components every second
   - **Fix:** Use `React.memo` to prevent unnecessary re-renders, only update when time changes significantly (minute-level changes for most displays)
   - **Alternative:** Update only visible clocks if using virtualization

2. **Second bottleneck:** localStorage write performance with large city lists
   - **Fix:** Debounce saves (wait 500ms after last change before writing)
   - **Alternative:** Move to IndexedDB for larger datasets

3. **Third bottleneck:** Initial load time with many cities
   - **Fix:** Progressive rendering - show first 10 cities immediately, render rest after initial paint
   - **Alternative:** Server-side rendering (SSR) if using Next.js or similar

## Anti-Patterns

### Anti-Pattern 1: Manual UTC Offset Calculations

**What people do:** Calculate timezone offsets manually (e.g., `date.getTimezoneOffset()`) and do arithmetic
**Why it's wrong:** Breaks during DST transitions, doesn't handle historical timezone changes, error-prone
**Do this instead:** Always use `Intl.DateTimeFormat` with the `timeZone` option. Let the browser handle all offset calculations.

```typescript
// BAD
function convertToLA(date: Date): string {
  const offset = -8; // Wrong during DST!
  const laTime = new Date(date.getTime() + offset * 60 * 60 * 1000);
  return laTime.toLocaleString();
}

// GOOD
function convertToLA(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: 'numeric',
    minute: '2-digit'
  }).format(date);
}
```

### Anti-Pattern 2: Using Moment.js in New Projects

**What people do:** Add Moment.js or Moment-Timezone for date handling
**Why it's wrong:** 
- Moment.js is in maintenance mode (no new features)
- Large bundle size (67KB+ with timezone data)
- Mutable API leads to bugs
- Modern browsers have native APIs that cover 90% of use cases

**Do this instead:** 
- Use native `Intl.DateTimeFormat` for display
- Use native `Date` for calculations
- If you need more features, use Day.js (2KB) or date-fns (tree-shakeable)
- For complex timezone logic, use Temporal API (when available) or Luxon

### Anti-Pattern 3: Different Time Sources per Component

**What people do:** Each clock component creates its own `setInterval` and maintains separate time state
**Why it's wrong:** 
- Clocks get out of sync
- Multiple intervals waste resources
- Difficult to pause/resume updates
- Harder to test

**Do this instead:** Single source of truth pattern (see Pattern 2 above)

### Anti-Pattern 4: Storing Timezone Offsets Instead of Names

**What people do:** Save offset values like "-08:00" or "-480" instead of IANA timezone names
**Why it's wrong:** 
- Offsets change with DST
- Offsets don't uniquely identify timezones
- Can't reconstruct timezone from offset alone
- Breaks historical date conversions

**Do this instead:** Always store IANA timezone identifiers (e.g., "America/Los_Angeles", "Europe/Dublin")

```typescript
// BAD
interface City {
  name: string;
  offset: number; // -480 for PST
}

// GOOD
interface City {
  name: string;
  timezone: string; // "America/Los_Angeles"
}
```

### Anti-Pattern 5: Updating Every Clock Every Second

**What people do:** Re-render all components every second even when only the seconds changed
**Why it's wrong:** Unnecessary re-renders waste CPU, especially with many clocks

**Do this instead:** 
- For displays without seconds, update only when minute changes
- Use `React.memo` with custom comparison to skip re-renders when formatted output hasn't changed
- Consider using CSS animations for second hand on analog clocks

```typescript
// Optimized: only re-render when minute changes
const ClockDisplay = React.memo(
  ({ currentTime, city }: ClockProps) => {
    const formatted = formatTimeInTimezone(currentTime, city.timezone);
    return <div>{city.name}: {formatted}</div>;
  },
  (prev, next) => {
    // Only re-render if minute changed
    const prevMin = prev.currentTime.getMinutes();
    const nextMin = next.currentTime.getMinutes();
    return prevMin === nextMin && prev.city.timezone === next.city.timezone;
  }
);
```

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| **Intl.DateTimeFormat** | Direct browser API | No configuration needed. Check `Intl.DateTimeFormat.supportedLocalesOf()` for locale support. |
| **localStorage** | Direct browser API | Wrap in try-catch (can fail in private mode). Max ~5MB storage. |
| **Timezone Database** | Via browser's built-in IANA DB | Updated by OS/browser updates, no manual maintenance needed. |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| **Component ↔ State** | Props down, callbacks up | Unidirectional data flow, typical React pattern |
| **Component ↔ Service** | Direct function calls | Services are pure functions, no state |
| **State ↔ Storage** | Synchronous read/write | localStorage is synchronous API |
| **Timer ↔ State** | `setInterval` callback | Consider cleanup in `useEffect` return |

## Build Order Recommendations

Based on component dependencies, suggested implementation order:

### Phase 1: Foundation
1. **Type definitions** - Define `City`, `Timezone` types first
2. **Timezone utilities** - Validation functions, IANA timezone list constants
3. **Time service** - Current time management with `setInterval`

### Phase 2: Core Display
4. **Timezone converter service** - Wrapper around `Intl.DateTimeFormat`
5. **ClockDisplay component** - Single timezone clock
6. **ClockList component** - Container for multiple clocks
7. **Basic state management** - Array of cities in state

### Phase 3: Persistence
8. **Storage service** - localStorage wrapper
9. **City management hooks/state** - Add/remove cities with persistence

### Phase 4: Meeting Planner
10. **Time input component** - Parse user input to Date
11. **Meeting planner component** - Convert input time to all timezones
12. **City selector component** - UI for adding cities

### Rationale for Order

- **Foundation first:** Types and utilities are dependencies for everything else
- **Display before input:** User needs to see clocks working before adding meeting planner
- **Persistence after core:** localStorage is enhancement, not blocker for functionality
- **Meeting planner last:** Builds on all other components, most complex feature

This order allows for incremental delivery - each phase produces a working application with increasing functionality.

## Sources

**High Confidence:**
- [MDN: Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat) - Official browser API documentation
- [Day.js Architecture](https://day.js.org/docs/en/timezone/timezone) - Plugin-based timezone handling patterns
- [Moment Timezone](https://momentjs.com/timezone/) - Historical reference for timezone data management patterns
- [Luxon GitHub](https://github.com/moment/luxon) - Modern immutable timezone library patterns
- [date-fns GitHub](https://github.com/date-fns/date-fns) - Functional composition patterns for date handling
- [TC39 Temporal Proposal](https://tc39.es/proposal-temporal/docs/) - Future standard for timezone-aware date handling

**Medium Confidence:**
- GitHub repository surveys - Common patterns in world clock and timezone converter applications
- Multiple open-source implementations showing component-based architectures with React/TypeScript

---
*Architecture research for: Team Timezone Viewer*
*Researched: 2026-04-08*
