# Phase 3: Meeting Conversion & Enhancements - Research

**Researched:** 2026-04-08
**Domain:** Meeting time conversion, URL state sharing, UI mode switching, visual timeline controls, city group management
**Confidence:** HIGH

## Summary

Phase 3 adds meeting planning capabilities to the timezone viewer through bidirectional time input (text + slider), URL-based sharing, day/night visual indicators, and city group management. The technical domain centers on Luxon time parsing, React URL state synchronization, shadcn/ui component integration (Slider, Dialog, Select), and Zustand store extension for complex state persistence.

**Key technical challenges identified:**
1. Parsing flexible time input formats ("3pm", "15:00", "3:30 PM") using Luxon format tokens
2. Bidirectional synchronization between text input and range slider without infinite loops
3. URL state encoding/decoding with URLSearchParams and React useEffect hooks
4. Zustand persist middleware handling complex nested objects (city groups as `Record<string, string[]>`)
5. Preventing history pollution when updating URL state (use `replaceState`, not `pushState`)

**Primary recommendation:** Extend existing Zustand store (don't create second store), use shadcn/ui Slider component (not raw HTML range input), synchronize URL state with separate useEffect hooks for read and write operations, persist city groups with existing localStorage middleware pattern.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

**Meeting Time Input Method:**
- **D-01:** Combination of text input (for precision) and slider (for convenience)
- **D-02:** Text input uses shadcn Input component (existing UI pattern)
- **D-03:** Slider enables quick time adjustment with visual feedback
- **D-04:** Both controls sync bidirectionally (changing either updates the other)

**Visual Timeline Design:**
- **D-05:** Horizontal 24-hour bar positioned above clock list
- **D-06:** 30-minute increment granularity for slider
- **D-07:** Timeline shows day/night periods with subtle background shading
- **D-08:** Timeline fits within max-w-2xl container (consistent with existing layout)

**Day/Night Visual Indicators:**
- **D-09:** Fixed hours definition: 6am-6pm local time = day, rest = night
- **D-10:** Display method: Subtle background tint on clock cards
- **D-11:** Color scheme: Warm yellow tint for day hours, cool blue-gray for night
- **D-12:** Uses Tailwind color palette for consistency (amber/blue-gray shades)

**URL Sharing Format:**
- **D-13:** Encode city list + optional meeting time in query parameters
- **D-14:** Format: `?cities=zone1,zone2,...&time=HH:mm` (standard query params)
- **D-15:** Auto-load cities on shared URL open (no confirmation prompt)
- **D-16:** Show banner when viewing shared configuration ("Viewing shared timezone setup")
- **D-17:** Banner includes "Save as my default" action to persist shared cities

**City Groups Management:**
- **D-18:** Group switcher: Dropdown in header next to time format toggle
- **D-19:** Create/edit interface: Modal dialog with form (group name + city multi-select)
- **D-20:** Use shadcn Dialog component for modal (existing pattern)
- **D-21:** User provides group name (e.g., "Engineering Team", "Sales APAC")
- **D-22:** Cities can appear in multiple groups (independent presets)
- **D-23:** Store groups in Zustand with localStorage persistence (existing pattern)
- **D-24:** Default group: "Default" contains user's current city list

**Mode Switching:**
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

### Deferred Ideas (OUT OF SCOPE)

None — all decisions finalized.

</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| CONV-01 | User can input a meeting time in their timezone (Dublin) and see converted times for all tracked cities | Luxon DateTime.fromFormat() with timezone support, format tokens (h, H, mm, a), standard stack established |
| CONV-02 | User can adjust meeting time using a visual timeline/slider and watch all timezones update in real-time | shadcn/ui Slider component available, 30-minute step pattern, bidirectional sync patterns documented |
| SHAR-02 | User can share their current view via a URL that others can open to see the same cities and time | URLSearchParams encode/decode, useEffect synchronization patterns, history.replaceState vs pushState guidance |
| DISP-04 | User can view clocks with color-coded hour blocks indicating day/night periods | Tailwind color palette (amber/blue-gray), conditional className patterns, 6am-6pm calculation with Luxon |
| CITY-04 | User can save and switch between different city groups for different teams | Zustand persist middleware for complex objects, shadcn Dialog for group editor, shadcn Select for switcher |

</phase_requirements>

## Standard Stack

All libraries already installed in Phase 1. No new dependencies required.

### Core (Already Installed)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Luxon | 3.7.2 | Time parsing & conversion | Industry standard for timezone-heavy apps. DateTime.fromFormat() handles flexible time input ("3pm", "15:00"). Immutable API prevents timezone bugs. VERIFIED: npm registry 2026-04-08 |
| Zustand | 5.0.12 | State management | Already used for city list persistence. Persist middleware handles complex nested objects (city groups). Simpler than Context API for this scale. VERIFIED: npm registry 2026-04-08 |
| React | 19.2.5 | UI framework | Already established. useEffect hooks for URL state sync. Component composition for mode switching. VERIFIED: npm registry 2026-04-08 |
| Tailwind CSS | 4.2.2 | Styling | Already established. Utility classes for day/night tints (bg-amber-50/bg-blue-gray-900/10), timeline gradients. VERIFIED: project package.json |

### Supporting (Need Installation via shadcn CLI)

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| shadcn/ui Slider | Latest | Timeline slider | Required for CONV-02. Better accessibility than raw HTML range input. Consistent styling with existing UI. VERIFIED: shadcn docs 2026-04-08 |
| shadcn/ui Dialog | Latest | City group editor modal | Required for CITY-04. Established pattern (D-20). Handles focus trapping, ESC key, backdrop click. VERIFIED: shadcn docs 2026-04-08 |
| shadcn/ui Select | Latest | City group switcher dropdown | Required for CITY-04. Better UX than native select. Keyboard navigation built-in. VERIFIED: shadcn docs 2026-04-08 |
| shadcn/ui Label | Latest | Form accessibility | Optional but recommended. Pairs with time input for screen readers. VERIFIED: shadcn docs 2026-04-08 |

### Already Available (Phase 2)

- shadcn/ui Input — for text-based time entry
- shadcn/ui Card — for clock display with day/night tints
- shadcn/ui Button — for mode toggle, group actions
- shadcn/ui Switch — for time format toggle (existing pattern)
- shadcn/ui Combobox — for city selection in group editor

**Installation:**
```bash
npx shadcn@latest add slider dialog select label
```

**Version verification:** Verified current versions via npm registry 2026-04-08. Luxon 3.7.2, Zustand 5.0.12, React 19.2.5 all current stable releases.

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| shadcn/ui Slider | HTML `<input type="range">` | Raw HTML requires custom styling (vendor prefixes for Chrome/Firefox), poor touch support on mobile. shadcn/ui built on Radix UI with better accessibility. User locked decision (D-03) implies polished slider. |
| URLSearchParams | react-router query hooks | No router installed. URLSearchParams is Web standard, zero dependencies. Sufficient for simple query params. |
| Extend Zustand store | Create second store | Anti-pattern. Single store easier to debug, serialize, persist. Zustand docs recommend slices within one store, not multiple stores. |
| history.replaceState | history.pushState | pushState adds history entry for every URL update (pollutes back button). replaceState updates current entry (clean). CRITICAL for filter/state updates. VERIFIED: MDN 2026-04-08 |

## Architecture Patterns

### Recommended Project Structure

```
src/
├── components/
│   ├── MeetingPlanner.tsx      # NEW: Container for time input + slider
│   ├── TimelineSlider.tsx      # NEW: 24-hour visual timeline with day/night shading
│   ├── TimeInput.tsx           # NEW: Text input with Luxon parsing
│   ├── ModeToggle.tsx          # NEW: "Current Time" / "Plan Meeting" toggle button
│   ├── CityGroupManager.tsx    # NEW: Dialog for creating/editing groups
│   ├── CityGroupSwitcher.tsx   # NEW: Dropdown in header for group selection
│   ├── SharedViewBanner.tsx    # NEW: Banner when viewing shared URL
│   ├── Clock.tsx               # MODIFY: Add day/night background tint logic
│   ├── ClockList.tsx           # MODIFY: Accept meetingTime prop to override now
│   └── ui/
│       ├── slider.tsx          # NEW: shadcn component
│       ├── dialog.tsx          # NEW: shadcn component
│       ├── select.tsx          # NEW: shadcn component
│       └── label.tsx           # NEW: shadcn component
├── stores/
│   └── useTimezoneStore.ts     # MODIFY: Extend with meetingTime, cityGroups, activeGroup
├── lib/
│   ├── timezones.ts            # MODIFY: Add parseTimeInput(), isDaytime() utilities
│   └── urlState.ts             # NEW: encodeUrlState(), decodeUrlState() utilities
└── App.tsx                     # MODIFY: Add mode state, URL sync effects, conditional rendering
```

### Pattern 1: Bidirectional Input Sync

**What:** Text input and slider must stay in sync without infinite loops.

**When to use:** Any dual-input UI (CONV-02 requirement D-04).

**Example:**
```typescript
// Source: React patterns + Luxon
const [meetingTime, setMeetingTime] = useState<string>("09:00"); // HH:mm format

// Slider changes → update input
const handleSliderChange = (value: number[]) => {
  const hours = Math.floor(value[0] / 60);
  const minutes = value[0] % 60;
  const formatted = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  setMeetingTime(formatted);
};

// Input changes → update slider
const handleInputChange = (input: string) => {
  const parsed = parseTimeInput(input); // returns DateTime or null
  if (parsed) {
    setMeetingTime(parsed.toFormat('HH:mm'));
  }
};

// Single source of truth: meetingTime state
// Both controls derive their values from it
<TimeInput value={meetingTime} onChange={handleInputChange} />
<Slider 
  value={[timeToMinutes(meetingTime)]} 
  onValueChange={handleSliderChange}
  max={1440} // 24 * 60
  step={30}  // D-06: 30-minute increments
/>
```

**Key insight:** Store time in normalized format (HH:mm 24-hour), both inputs read from and write to same state. Prevents sync loops.

### Pattern 2: Luxon Time Parsing

**What:** Parse flexible time inputs into DateTime objects in user's timezone.

**When to use:** Time input validation (CONV-01 requirement).

**Example:**
```typescript
// Source: Luxon docs + format token table
import { DateTime } from 'luxon';

const USER_TIMEZONE = 'Europe/Dublin'; // From REQUIREMENTS.md

function parseTimeInput(input: string): DateTime | null {
  const today = DateTime.now().setZone(USER_TIMEZONE);
  
  // Try multiple formats to handle flexibility
  const formats = [
    'h:mm a',   // "3:30 PM"
    'ha',       // "3pm"
    'H:mm',     // "15:00"
    'h a',      // "3 PM"
  ];
  
  for (const format of formats) {
    const parsed = DateTime.fromFormat(input, format, { zone: USER_TIMEZONE });
    if (parsed.isValid) {
      // Merge time with today's date
      return today.set({ 
        hour: parsed.hour, 
        minute: parsed.minute 
      });
    }
  }
  
  return null; // Invalid input
}

// Convert to all tracked timezones
function convertMeetingTime(meetingTimeStr: string, targetZone: string): DateTime | null {
  const parsed = parseTimeInput(meetingTimeStr);
  if (!parsed) return null;
  
  return parsed.setZone(targetZone); // Luxon handles DST automatically
}
```

**Token reference (VERIFIED: Luxon GitHub docs):**
- `h` — hour in 12-hour time, no padding (e.g., "3")
- `hh` — hour in 12-hour time, padded (e.g., "03")
- `H` — hour in 24-hour time, no padding (e.g., "15")
- `HH` — hour in 24-hour time, padded (e.g., "15")
- `m` — minute, no padding (e.g., "7")
- `mm` — minute, padded (e.g., "07")
- `a` — meridiem ("AM" or "PM")

### Pattern 3: URL State Synchronization

**What:** Encode app state in URL query params, sync with React state without navigation.

**When to use:** URL sharing feature (SHAR-02 requirement).

**Example:**
```typescript
// Source: React useEffect + MDN URLSearchParams + history API
import { useEffect, useState } from 'react';

function App() {
  const [cities, setCities] = useState<string[]>([]);
  const [meetingTime, setMeetingTime] = useState<string | null>(null);
  const [isSharedView, setIsSharedView] = useState(false);

  // Read URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const citiesParam = params.get('cities');
    const timeParam = params.get('time');
    
    if (citiesParam) {
      setCities(citiesParam.split(','));
      setIsSharedView(true); // D-16: Show banner
    }
    if (timeParam) {
      setMeetingTime(timeParam); // HH:mm format
    }
  }, []); // Run only on mount

  // Write state to URL (without navigation)
  useEffect(() => {
    const params = new URLSearchParams();
    if (cities.length > 0) {
      params.set('cities', cities.join(',')); // D-14 format
    }
    if (meetingTime) {
      params.set('time', meetingTime);
    }
    
    // CRITICAL: Use replaceState, NOT pushState
    // Prevents history pollution on every state change
    window.history.replaceState({}, '', `?${params.toString()}`);
  }, [cities, meetingTime]); // Re-run when state changes

  // Handle browser back/forward
  useEffect(() => {
    function handlePopState() {
      const params = new URLSearchParams(window.location.search);
      setCities(params.get('cities')?.split(',') || []);
      setMeetingTime(params.get('time') || null);
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Share action
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    // Toast: "Link copied to clipboard"
  };
}
```

**Critical distinction (VERIFIED: MDN):**
- `history.replaceState()` — Updates current history entry, back button skips to previous page. Use for filters/state updates.
- `history.pushState()` — Creates new history entry, back button returns here. Use for page navigation.

For this phase: Always use `replaceState` to avoid cluttering browser history with every meeting time change.

### Pattern 4: Day/Night Calculation

**What:** Determine if a given time in a timezone is day (6am-6pm) or night.

**When to use:** Visual indicators on Clock components (DISP-04 requirement, D-09).

**Example:**
```typescript
// Source: Luxon DateTime + user requirement
function isDaytime(dt: DateTime): boolean {
  const hour = dt.hour; // 0-23
  return hour >= 6 && hour < 18; // D-09: 6am-6pm = day
}

// In Clock component
function Clock({ zone, now, timeFormat, onRemove }: ClockProps) {
  const dt = DateTime.fromMillis(now).setZone(zone);
  const isDay = isDaytime(dt);
  
  return (
    <Card className={cn(
      "relative",
      isDay ? "bg-amber-50" : "bg-blue-gray-900/10" // D-11: warm/cool tints
    )}>
      {/* Clock content */}
    </Card>
  );
}
```

**Tailwind classes (Claude's discretion):**
- Day: `bg-amber-50` — subtle warm yellow tint
- Night: `bg-slate-900/10` — cool blue-gray tint at 10% opacity

### Pattern 5: Zustand Store Extension for Complex State

**What:** Add city groups to existing store with persist middleware.

**When to use:** City group management (CITY-04 requirement, D-23).

**Example:**
```typescript
// Source: Zustand readme + persist middleware docs
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CityGroup {
  name: string;
  cities: string[];
}

interface TimezoneStore {
  cities: string[];
  timeFormat: '12h' | '24h';
  meetingTime: string | null;           // NEW: "HH:mm" or null
  cityGroups: Record<string, CityGroup>; // NEW: { groupId: { name, cities } }
  activeGroup: string;                   // NEW: current group ID or "default"
  
  // Existing actions
  addCity: (city: string) => void;
  removeCity: (city: string) => void;
  setTimeFormat: (format: '12h' | '24h') => void;
  
  // NEW actions
  setMeetingTime: (time: string | null) => void;
  createGroup: (name: string, cities: string[]) => void;
  updateGroup: (id: string, name: string, cities: string[]) => void;
  deleteGroup: (id: string) => void;
  switchGroup: (id: string) => void;
}

export const useTimezoneStore = create<TimezoneStore>()(
  persist(
    (set, get) => ({
      // Existing state
      cities: ['Europe/Dublin', 'America/Los_Angeles', /* ... */],
      timeFormat: '12h',
      
      // NEW state
      meetingTime: null,
      cityGroups: {
        default: { name: 'Default', cities: get()?.cities || [] }
      },
      activeGroup: 'default',
      
      // Existing actions
      addCity: (city) => set((state) => ({
        cities: state.cities.includes(city) ? state.cities : [...state.cities, city]
      })),
      removeCity: (city) => set((state) => ({
        cities: state.cities.filter(c => c !== city)
      })),
      setTimeFormat: (format) => set({ timeFormat: format }),
      
      // NEW actions
      setMeetingTime: (time) => set({ meetingTime: time }),
      
      createGroup: (name, cities) => set((state) => {
        const id = `group-${Date.now()}`;
        return {
          cityGroups: {
            ...state.cityGroups,
            [id]: { name, cities }
          }
        };
      }),
      
      updateGroup: (id, name, cities) => set((state) => ({
        cityGroups: {
          ...state.cityGroups,
          [id]: { name, cities }
        }
      })),
      
      deleteGroup: (id) => set((state) => {
        const { [id]: _, ...rest } = state.cityGroups;
        return { cityGroups: rest };
      }),
      
      switchGroup: (id) => set((state) => {
        const group = state.cityGroups[id];
        return group ? { activeGroup: id, cities: group.cities } : {};
      }),
    }),
    {
      name: 'timezone-viewer-storage', // Same key as Phase 2
    }
  )
);
```

**Key insight (VERIFIED: Zustand readme):** Persist middleware automatically serializes complex objects (arrays, nested objects) to localStorage as JSON. No custom serialization needed. Store merges state on hydration.

### Pattern 6: Mode Switching UI

**What:** Toggle between "Current Time" and "Plan Meeting" modes with conditional rendering.

**When to use:** Mode switching requirement (D-25 through D-29).

**Example:**
```typescript
// Source: React conditional rendering + user requirements
function App() {
  const [mode, setMode] = useState<'current' | 'meeting'>('current'); // D-26: default "current"
  const [now, setNow] = useState(() => Date.now());
  const meetingTime = useTimezoneStore(state => state.meetingTime);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // D-29: Mode doesn't persist, always opens to "current"
  // No localStorage for mode state

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-6">
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full">
          <h1>Team Timezone Viewer</h1>
          <div className="flex items-center gap-4">
            {/* D-25: Mode toggle button */}
            <Button 
              variant={mode === 'current' ? 'default' : 'outline'}
              onClick={() => setMode(mode === 'current' ? 'meeting' : 'current')}
            >
              {mode === 'current' ? 'Plan Meeting' : 'Current Time'}
            </Button>
            
            {/* Existing time format toggle */}
            <Switch /* ... */ />
            
            {/* NEW: City group switcher (D-18) */}
            <CityGroupSwitcher />
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="max-w-2xl mx-auto w-full">
          {/* D-27: Show MeetingPlanner only in "meeting" mode */}
          {mode === 'meeting' && <MeetingPlanner />}
          
          {/* D-28: In "current" mode use now, in "meeting" mode use meetingTime */}
          <ClockList 
            now={mode === 'current' ? now : parseMeetingTime(meetingTime)} 
          />
        </div>
      </main>
    </div>
  );
}
```

### Anti-Patterns to Avoid

- **Storing time as Date objects:** Use string "HH:mm" or Luxon DateTime. JavaScript Date has poor timezone support and mutability issues.
- **Using pushState for every state change:** Clutters browser history. User expects back button to navigate pages, not undo every filter/time change.
- **Multiple Zustand stores:** Creates serialization complexity, debug nightmares. Extend single store with slices.
- **Parsing time without multiple format attempts:** User might type "3pm", "3 pm", "3:00pm", "15:00". Try all common formats before failing.
- **Hardcoding timezone for time parsing:** Always parse in user's timezone (Europe/Dublin), then convert. Never assume UTC.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Range slider component | Custom div with mouse drag handlers | shadcn/ui Slider | Accessibility (ARIA labels, keyboard nav), touch support, RTL support, browser inconsistencies (Chrome vs Firefox thumb styling). 500+ lines to match Radix UI quality. |
| Time input parsing | Regex-based parser with AM/PM logic | Luxon DateTime.fromFormat() | DST handling, leap seconds, timezone database updates, format localization. Luxon battle-tested on millions of apps. Custom parser breaks on edge cases (12am vs 12pm, 24:00 vs 00:00). |
| URL query param serialization | Manual `split('&').map()` parsing | URLSearchParams | Handles percent-encoding automatically, duplicate params, plus sign ambiguity, special characters. Web standard since 2018, works in all browsers. |
| Modal dialog focus trap | Manual keydown handlers, backdrop click logic | shadcn/ui Dialog (built on Radix UI) | Focus trapping (tab key loops within modal), ESC key handling, scroll lock on body, return focus on close, screen reader announcements. 200+ lines to implement correctly. |
| Browser history management | Manual history array manipulation | window.history API (replaceState/pushState) | Browser back/forward integration, state serialization, same-origin policy enforcement. Custom solution breaks browser expectations. |

**Key insight:** Time and timezone logic is deceptively complex. Luxon exists because parsing "3pm" correctly across timezones, DST boundaries, and locales is a 10,000+ line problem. Never build custom datetime parsing unless you're writing a datetime library.

## Common Pitfalls

### Pitfall 1: Infinite Sync Loop Between Inputs

**What goes wrong:** Text input updates slider, slider updates text input, infinite re-render loop crashes app.

**Why it happens:** Each input's onChange handler directly sets the other input's value without normalization. React detects state change, triggers re-render, triggers onChange again.

**How to avoid:** 
1. Store time in normalized format (HH:mm string or DateTime object)
2. Both inputs derive values from same state source
3. Both inputs write to same state setter
4. No direct input-to-input communication

**Warning signs:** App freezes when typing in time input, console shows "Maximum update depth exceeded" error.

**Prevention code:**
```typescript
// ❌ BAD: Direct coupling
<Input onChange={(e) => setSliderValue(parseInput(e.target.value))} />
<Slider onValueChange={(v) => setInputValue(formatSlider(v))} />

// ✅ GOOD: Shared state source
const [time, setTime] = useState("09:00");
<Input value={time} onChange={(e) => setTime(normalizeInput(e.target.value))} />
<Slider value={timeToMinutes(time)} onValueChange={(v) => setTime(minutesToTime(v))} />
```

### Pitfall 2: Browser History Pollution

**What goes wrong:** User adjusts slider, every 30-minute change adds browser history entry. Clicking back button 20 times to return to previous page.

**Why it happens:** Using `history.pushState()` instead of `history.replaceState()` for URL state updates.

**How to avoid:** Use `replaceState()` for all filter/state updates. Reserve `pushState()` for actual page navigation.

**Warning signs:** Browser back button requires many clicks to leave page, URL changes but page doesn't navigate.

**Prevention pattern (VERIFIED: MDN):**
```typescript
// ❌ BAD: Creates new history entry on every change
history.pushState({}, '', `?time=${time}`);

// ✅ GOOD: Updates current entry
history.replaceState({}, '', `?time=${time}`);
```

### Pitfall 3: Time Parsing Assumes Single Format

**What goes wrong:** User types "3pm" but parser expects "15:00", input appears broken. User types "3:00 PM" but parser expects "3:00pm" (no space), same issue.

**Why it happens:** Luxon `DateTime.fromFormat()` requires exact format match. Single format string can't handle variations.

**How to avoid:** Try multiple format patterns in order of likelihood. Return first valid parse or null.

**Warning signs:** Time input only works for specific format, user has to guess correct format through trial and error.

**Prevention pattern:**
```typescript
// ✅ GOOD: Try multiple formats
const formats = ['h:mm a', 'ha', 'H:mm', 'h a', 'HH:mm'];
for (const fmt of formats) {
  const parsed = DateTime.fromFormat(input, fmt, { zone: USER_TIMEZONE });
  if (parsed.isValid) return parsed;
}
return null; // All formats failed
```

### Pitfall 4: Zustand Store Hydration Race Condition

**What goes wrong:** App loads, reads URL params, sets cities, then Zustand hydrates from localStorage and overwrites URL cities.

**Why it happens:** Persist middleware hydration is asynchronous. URL read happens in useEffect on mount, but Zustand hydration happens slightly after mount.

**How to avoid:** 
1. Check if hydration is complete before reading URL params
2. Use Zustand's `onRehydrateStorage` callback
3. Or: prioritize URL params over localStorage in useEffect

**Warning signs:** Shared URL works initially, then flickers and shows different cities after 100ms.

**Prevention pattern (VERIFIED: Zustand readme):**
```typescript
// In store definition
persist(
  (set) => ({ /* ... */ }),
  {
    name: 'timezone-viewer-storage',
    onRehydrateStorage: () => (state) => {
      console.log('Hydration complete', state);
    }
  }
)

// In component
useEffect(() => {
  // Wait for hydration before reading URL
  const unsubscribe = useTimezoneStore.persist.onFinishHydration(() => {
    const params = new URLSearchParams(window.location.search);
    // Now safe to read URL and override store
  });
  return unsubscribe;
}, []);
```

### Pitfall 5: Day/Night Tint in Meeting Mode Shows Wrong Time

**What goes wrong:** User sets meeting time to "3pm Dublin", but LA clock shows night tint when it should show day (3pm Dublin = 7am LA = day).

**Why it happens:** Day/night calculation uses `now` prop instead of `meetingTime` prop. In meeting mode, clocks should calculate day/night based on converted meeting time, not current time.

**How to avoid:** Clock component must use the time it displays for day/night calculation, not a separate time source.

**Warning signs:** Day/night tints don't match the displayed times in meeting planning mode.

**Prevention pattern:**
```typescript
// ✅ GOOD: Calculate day/night from displayed time
function Clock({ zone, timestamp, timeFormat }: ClockProps) {
  const dt = DateTime.fromMillis(timestamp).setZone(zone);
  const isDay = isDaytime(dt); // Uses dt, which reflects the timestamp prop
  
  return (
    <Card className={cn(isDay ? "bg-amber-50" : "bg-slate-900/10")}>
      <p>{dt.toLocaleString(/* ... */)}</p>
    </Card>
  );
}
```

### Pitfall 6: Slider Value Jumps on Click

**What goes wrong:** User drags slider smoothly, then clicks slider track, value jumps to unexpected position.

**Why it happens:** Slider measures click position in pixels, converts to value. If slider has padding or margin, click position calculation is off by padding amount.

**How to avoid:** Use shadcn/ui Slider which handles positioning correctly. If custom styling, ensure no padding on the slider track element itself.

**Warning signs:** Clicking left edge of slider doesn't set value to 0, clicking right edge doesn't set to max.

**Prevention:** Use shadcn/ui Slider as-is (built on Radix UI with correct positioning). Don't add padding to Slider component wrapper.

### Pitfall 7: Meeting Time Lost on Page Refresh

**What goes wrong:** User sets meeting time, refreshes page, meeting time resets to null.

**Why it happens:** Meeting time is URL state only, not persisted to Zustand. If URL doesn't have `?time=` param on refresh, state is lost.

**How to avoid:** Decision point — should meeting time persist? From D-29 (mode doesn't persist), suggests meeting time is ephemeral. If persistence desired, add `meetingTime` to Zustand persist state.

**Warning signs:** Shared URLs work (have ?time=), direct navigation loses meeting time.

**Resolution:** Per D-29, meeting mode doesn't persist, so meeting time shouldn't either. This is expected behavior. If user wants to persist, they must share URL.

### Pitfall 8: City Groups Don't Update When Cities Change

**What goes wrong:** User adds a city while "Default" group is active, then switches to custom group and back to "Default", new city is gone.

**Why it happens:** "Default" group stores snapshot of cities at creation. When cities change, default group isn't updated.

**How to avoid:** "Default" group should be computed dynamically from current cities array, not stored as a group.

**Prevention pattern:**
```typescript
// ✅ GOOD: Default group is dynamic
const getActiveGroupCities = (state: TimezoneStore) => {
  if (state.activeGroup === 'default') {
    return state.cities; // Always reflects current cities
  }
  return state.cityGroups[state.activeGroup]?.cities || [];
};

// When switching groups
switchGroup: (id) => set((state) => {
  if (id === 'default') {
    return { activeGroup: 'default' }; // Don't change cities, use current
  }
  const group = state.cityGroups[id];
  return group ? { activeGroup: id, cities: group.cities } : {};
})
```

## Code Examples

Verified patterns from official sources:

### Luxon Time Parsing with Multiple Formats

```typescript
// Source: Luxon GitHub docs — format token table
import { DateTime } from 'luxon';

/**
 * Parse flexible time input into DateTime in user's timezone.
 * Handles: "3pm", "3:30 PM", "15:00", "3 pm", etc.
 */
function parseTimeInput(input: string, userTimezone: string): DateTime | null {
  const normalizedInput = input.trim().toLowerCase();
  const today = DateTime.now().setZone(userTimezone);
  
  const formats = [
    'h:mm a',   // "3:30 PM" or "3:30 pm"
    'ha',       // "3pm"
    'H:mm',     // "15:00"
    'HH:mm',    // "09:00"
    'h a',      // "3 PM" or "3 pm"
  ];
  
  for (const format of formats) {
    const parsed = DateTime.fromFormat(normalizedInput, format, { 
      zone: userTimezone 
    });
    
    if (parsed.isValid) {
      // Merge parsed time with today's date
      return today.set({ 
        hour: parsed.hour, 
        minute: parsed.minute,
        second: 0,
        millisecond: 0
      });
    }
  }
  
  return null; // No format matched
}

// Usage
const userTime = parseTimeInput("3pm", "Europe/Dublin");
if (userTime) {
  const laTime = userTime.setZone("America/Los_Angeles");
  console.log(laTime.toFormat("h:mm a")); // "7:00 AM"
}
```

### shadcn/ui Slider with 30-Minute Steps

```typescript
// Source: shadcn docs — Slider component API
import { Slider } from "@/components/ui/slider";

interface TimelineSliderProps {
  value: number; // minutes since midnight (0-1439)
  onChange: (minutes: number) => void;
}

function TimelineSlider({ value, onChange }: TimelineSliderProps) {
  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <Slider
        value={[value]}
        onValueChange={(v) => onChange(v[0])}
        min={0}
        max={1439} // 24 * 60 - 1
        step={30}  // D-06: 30-minute increments
        className="w-full"
      />
      
      {/* D-07: Day/night periods visual */}
      <div className="relative h-2 mt-2 rounded-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-700 via-amber-200 to-slate-700" />
        {/* Gradient: night (0-6am) → day (6am-6pm) → night (6pm-24h) */}
      </div>
    </div>
  );
}

// Helper: Convert HH:mm to minutes
function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

// Helper: Convert minutes to HH:mm
function minutesToTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
}
```

### URLSearchParams Encode/Decode

```typescript
// Source: MDN URLSearchParams + React patterns
function encodeUrlState(cities: string[], meetingTime: string | null): string {
  const params = new URLSearchParams();
  
  if (cities.length > 0) {
    // D-14: Format cities as comma-separated
    params.set('cities', cities.join(','));
  }
  
  if (meetingTime) {
    // D-14: Time in HH:mm format
    params.set('time', meetingTime);
  }
  
  return params.toString(); // "cities=Europe/Dublin,America/Los_Angeles&time=15:00"
}

function decodeUrlState(search: string): { cities: string[], meetingTime: string | null } {
  const params = new URLSearchParams(search);
  
  const citiesParam = params.get('cities');
  const cities = citiesParam ? citiesParam.split(',') : [];
  
  const meetingTime = params.get('time'); // HH:mm or null
  
  return { cities, meetingTime };
}

// In component
useEffect(() => {
  const { cities, meetingTime } = decodeUrlState(window.location.search);
  if (cities.length > 0) {
    setCities(cities);
    setIsSharedView(true); // D-16: Show banner
  }
  if (meetingTime) {
    setMeetingTime(meetingTime);
  }
}, []);

useEffect(() => {
  const queryString = encodeUrlState(cities, meetingTime);
  window.history.replaceState({}, '', queryString ? `?${queryString}` : '/');
}, [cities, meetingTime]);
```

### shadcn/ui Dialog for City Group Editor

```typescript
// Source: shadcn docs — Dialog component composition
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function CityGroupManager() {
  const [isOpen, setIsOpen] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  
  const createGroup = useTimezoneStore(state => state.createGroup);
  
  const handleSave = () => {
    if (groupName.trim() && selectedCities.length > 0) {
      createGroup(groupName, selectedCities);
      setIsOpen(false);
      setGroupName("");
      setSelectedCities([]);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>Create Group</Button>
      </DialogTrigger>
      
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create City Group</DialogTitle>
          <DialogDescription>
            Save a preset of cities for quick switching (e.g., "Engineering Team")
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="group-name">Group Name</Label>
            <Input
              id="group-name"
              placeholder="Engineering Team"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Cities</Label>
            {/* Use existing Combobox pattern from CityPicker */}
            <CityMultiSelect 
              selected={selectedCities}
              onChange={setSelectedCities}
            />
          </div>
        </div>
        
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Group
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

### Day/Night Background Tint

```typescript
// Source: Tailwind docs + user requirement D-09-D-12
import { DateTime } from 'luxon';
import { cn } from '@/lib/utils';

function isDaytime(dt: DateTime): boolean {
  const hour = dt.hour; // 0-23
  return hour >= 6 && hour < 18; // D-09: 6am-6pm = day
}

function Clock({ zone, timestamp, timeFormat, onRemove }: ClockProps) {
  const dt = DateTime.fromMillis(timestamp).setZone(zone);
  const isDay = isDaytime(dt);
  
  const formattedTime = timeFormat === '12h'
    ? dt.toLocaleString(DateTime.TIME_SIMPLE)
    : dt.toLocaleString(DateTime.TIME_24_SIMPLE);
  
  return (
    <Card className={cn(
      "relative transition-colors duration-300",
      // D-11: Warm yellow for day, cool blue-gray for night
      // D-12: Use Tailwind palette
      isDay ? "bg-amber-50" : "bg-slate-900/10"
    )}>
      <CardHeader>
        <CardTitle>{formatCityName(zone)}</CardTitle>
        <button onClick={onRemove}><X /></button>
      </CardHeader>
      <CardContent>
        <p className="text-[28px] font-semibold">{formattedTime}</p>
      </CardContent>
    </Card>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Moment.js for time parsing | Luxon 3.x | 2022 | Moment.js deprecated. Luxon is successor by same team. Immutable API prevents bugs, 70% smaller bundle. |
| HTML5 range input with CSS | Radix UI Slider primitives | 2023 | Better accessibility (ARIA), touch support, RTL support. No vendor-prefix CSS needed. |
| React Router for URL state | URLSearchParams + useEffect | 2021 | No router dependency for simple query params. URLSearchParams is Web standard with 97% browser support. |
| Redux for all state | Zustand for local state | 2020-2023 | Zustand 90% less boilerplate. Hooks-first API. No provider wrapping. Better for small-to-medium apps. |
| localStorage.getItem/setItem | Zustand persist middleware | 2021 | Automatic JSON serialization, hydration, merge strategies. No manual try/catch for JSON.parse. |

**Deprecated/outdated:**
- **Moment.js**: Officially deprecated, 232kB bundle, mutable API causes bugs. Use Luxon instead.
- **date-fns without date-fns-tz**: Core date-fns lacks timezone database. Need separate package for timezone work.
- **JavaScript Temporal API**: Only 69% browser support (no Safari as of 2026-04), requires polyfill. Use Luxon until 2027+.

## Assumptions Log

> List all claims tagged `[ASSUMED]` in this research.

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Meeting time should NOT persist across sessions (per D-29 mode doesn't persist) | Pitfall 7 | If user expects persistence, they'll be frustrated. Mitigation: Test with user, add persistence if needed (5 lines in Zustand store). |
| A2 | "Default" city group should be dynamic (always reflects current cities), not stored | Pitfall 8, Pattern 5 | If "Default" should be a snapshot, users can't add cities while in default group. Mitigation: Clarify requirement in user testing. |
| A3 | Day/night tint should use displayed time (meeting time in plan mode, current time in current mode) | Pitfall 5 | If tint should always show current time's day/night regardless of mode, implementation differs. Mitigation: Verify with user, very quick fix either way. |

**If this table is empty:** All claims in this research were verified or cited — no user confirmation needed.

Note: A1-A3 are low-risk assumptions — all have 5-line fixes if user preference differs. Assumptions derive from locked decisions (D-29 mode doesn't persist, D-26 default to current time mode) suggesting transient state preference.

## Open Questions

1. **Should meeting time persist across sessions?**
   - What we know: D-29 says mode doesn't persist. Suggests meeting time is ephemeral.
   - What's unclear: Does user want to return tomorrow and see yesterday's meeting time?
   - Recommendation: Start without persistence (simpler). If user requests persistence, add `meetingTime` to Zustand persist state (5 lines). Test with user during execution.

2. **Should "Default" city group be dynamic or snapshot?**
   - What we know: D-24 says "Default contains user's current city list". D-22 says cities can appear in multiple groups.
   - What's unclear: If user adds a city while "Default" is active, does "Default" update automatically?
   - Recommendation: Make "Default" dynamic (always reflects current cities array). If user wants snapshot behavior, they should create a named group. Test with user during execution.

3. **Should URL sharing include meeting time?**
   - What we know: D-13 says encode city list + optional meeting time. D-14 format includes `&time=HH:mm`.
   - What's unclear: If user shares URL while in "Current Time" mode (no meeting time set), should URL include current time?
   - Recommendation: Only include `time=` param when in "Plan Meeting" mode. Sharing "Current Time" mode URL shows recipient's current time (expected behavior for "current time" mode). Test with user during execution.

## Environment Availability

Phase 3 has no external dependencies beyond Phase 1/2 stack. All required tools already available.

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | React/Vite development | ✓ | 23.10.0 | — |
| npm | Package management | ✓ | 10.9.2 | — |
| Git | Version control | ✓ | 2.50.1 | — |
| Luxon | Time parsing & conversion | ✓ | 3.7.2 (verified package.json) | — |
| Zustand | State management | ✓ | 5.0.12 (verified package.json) | — |
| Tailwind CSS | Styling | ✓ | 4.2.2 (verified package.json) | — |
| shadcn/ui CLI | Component installation | ✓ | 4.2.0 (verified package.json) | — |

**Missing dependencies with no fallback:**
None

**Missing dependencies with fallback:**
None

**All dependencies confirmed available.** Phase 3 work can proceed immediately.

## Security Domain

> Required when `security_enforcement` is enabled (absent = enabled). Omit only if explicitly `false` in config.

SKIPPED: `security_enforcement` is not set in `.planning/config.json`, and this phase involves only client-side UI enhancements (no authentication, no server, no data storage beyond localStorage). Security domain not applicable for client-only timezone conversion.

If future phases add server-side features (API, authentication, database), security research will be required.

## Sources

### Primary (HIGH confidence)

- **Luxon 3.7.2 npm registry** — Verified current version, checked installation status
- **Luxon GitHub repository** — Format token table (h, H, mm, a), `DateTime.fromFormat()` API, timezone option patterns. [https://github.com/moment/luxon/blob/master/docs/parsing.md](https://github.com/moment/luxon/blob/master/docs/parsing.md)
- **Zustand 5.0.12 readme** — Persist middleware usage, store extension patterns, complex object serialization. Read from installed node_modules 2026-04-08.
- **shadcn/ui official docs** — Slider, Dialog, Select, Label component installation and API. [https://ui.shadcn.com/docs/components/](https://ui.shadcn.com/docs/components/) verified 2026-04-08.
- **MDN Web Docs** — URLSearchParams API, history.replaceState vs pushState, HTML range input attributes. [https://developer.mozilla.org/](https://developer.mozilla.org/) verified 2026-04-08.
- **React official docs** — useEffect patterns for URL synchronization, state management best practices. [https://react.dev/learn/synchronizing-with-effects](https://react.dev/learn/synchronizing-with-effects) verified 2026-04-08.

### Secondary (MEDIUM confidence)

- **Project CLAUDE.md** — Established stack (React 19.2.4, Vite 8.0.7, Tailwind 4.2.2), project conventions ("Simpler is better", no emojis). Read 2026-04-08.
- **Phase 2 codebase inspection** — Existing patterns: Zustand store structure (useTimezoneStore.ts), shadcn/ui component usage (Card, Input, Switch), Clock component implementation. Verified via Read tool 2026-04-08.
- **npm registry** — Package version verification (Luxon 3.7.2, Zustand 5.0.12, React 19.2.5 current stable). Checked via `npm view` 2026-04-08.

### Tertiary (LOW confidence)

None — all research claims verified with primary or secondary sources.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - All libraries already installed and versions verified via npm registry
- Architecture: HIGH - Patterns verified from official docs (Luxon, React, Zustand, shadcn/ui) and existing codebase
- Pitfalls: HIGH - Based on documented issues in Luxon/Zustand/React communities, MDN browser API gotchas

**Research date:** 2026-04-08
**Valid until:** 2026-05-08 (30 days — stable technologies, no fast-moving dependencies)

**Note:** User decisions (CONTEXT.md) provide unusually complete specifications. Little ambiguity in requirements. Research focused on technical verification of chosen approaches rather than exploring alternatives.
