---
phase: 03-meeting-conversion-enhancements
plan: 01
subsystem: meeting-planner
tags: [ui, state-management, timezone-conversion]
dependency_graph:
  requires: [phase-02]
  provides: [meeting-mode, time-conversion, day-night-tinting]
  affects: [clock-display, app-header, store]
tech_stack:
  added: [TimeInput, TimelineSlider, MeetingPlanner, ModeToggle]
  patterns: [bidirectional-sync, mode-routing, timestamp-prop-drilling]
key_files:
  created:
    - src/components/TimeInput.tsx
    - src/components/TimelineSlider.tsx
    - src/components/MeetingPlanner.tsx
    - src/components/ModeToggle.tsx
    - src/components/ui/slider.tsx
  modified:
    - src/stores/useTimezoneStore.ts
    - src/lib/timezones.ts
    - src/components/Clock.tsx
    - src/components/ClockList.tsx
    - src/App.tsx
decisions:
  - meetingTime stored as HH:mm string in Zustand but not persisted (mode doesn't persist per D-29)
  - parseTimeInput supports 5 flexible formats including "3pm", "15:00", "3:30 PM"
  - Day/night tint uses 6am-6pm threshold with amber-50 for day and slate-900/10 for night
  - Slider uses 30-minute increments from 00:00 to 23:30 (max 1410 minutes)
  - ClockList accepts optional meetingTimestamp prop for clean mode routing
  - TimeInput and TimelineSlider sync through shared store state to prevent infinite loops
metrics:
  duration: 248
  completed_date: "2026-04-09"
  tasks: 2
  files_created: 5
  files_modified: 5
  commits: 2
---

# Phase 03 Plan 01: Meeting Conversion with Timeline UI

**One-liner:** Mode toggle switches between current time display and meeting planner with flexible time input, 24-hour slider (30-min increments), and day/night tinted clock cards showing converted times.

## What Was Built

### Core Features
1. **Mode Toggle System**
   - Header button switches between "Current Time" and "Plan Meeting" modes
   - Mode state in App.tsx (local state, not persisted per D-29)
   - Clears meetingTime when switching back to Current mode
   - MeetingPlanner conditionally rendered when in meeting mode

2. **Time Input Component**
   - Flexible text input parsing via Luxon (supports "3pm", "15:00", "3:30 PM", etc.)
   - Real-time validation with inline error display
   - Formats parsed time to HH:mm for store
   - Label: "Meeting time:" with placeholder text per UI-SPEC

3. **Timeline Slider Component**
   - 24-hour horizontal slider with 30-minute step increments (0-1410 minutes)
   - Day/night gradient bar below slider (slate-700 for night, amber-200 for day)
   - Hour markers at 12am, 6am, 12pm, 6pm
   - Current selected time displayed below slider

4. **MeetingPlanner Container**
   - Composes TimeInput + TimelineSlider
   - Initializes meetingTime to "09:00" on mount
   - Bidirectional sync through shared store state (no direct coupling between inputs)
   - Styled with muted background and rounded border

5. **Day/Night Clock Tinting**
   - Clock cards show amber-50 background for daytime hours (6am-6pm)
   - Cool slate-900/10 background for nighttime hours
   - Tint reflects the displayed time (meeting time in Plan mode, current time in Current mode)
   - Smooth 300ms transition between states

### State Management
- Extended useTimezoneStore with:
  - `meetingTime: string | null` (HH:mm format, excluded from persistence)
  - `setMeetingTime(time: string | null)` action
  - `setCities(cities: string[])` action (for future URL sharing)
  - `partialize` config to exclude meetingTime from localStorage

### Utility Functions Added
- `parseTimeInput(input: string): DateTime | null` - Parses flexible time formats
- `isDaytime(dt: DateTime): boolean` - Checks if time is 6am-6pm
- `timeToMinutes(time: string): number` - Converts HH:mm to minutes
- `minutesToTime(minutes: number): string` - Converts minutes to HH:mm

## Deviations from Plan

None - plan executed exactly as written. No bugs found, no critical functionality missing, no blocking issues encountered.

## Technical Implementation

### Timestamp Routing Pattern
```typescript
// In App.tsx - single source of truth for which timestamp to display
const meetingTimestamp = mode === 'meeting' && meetingTime
  ? parseTimeInput(meetingTime)?.toMillis() ?? null
  : null

<ClockList now={now} meetingTimestamp={meetingTimestamp} />
```

ClockList passes `meetingTimestamp ?? now` to each Clock component. This keeps Clock component mode-agnostic - it just renders whatever timestamp it receives.

### Bidirectional Sync Without Loops
TimeInput and TimelineSlider both read from `meetingTime` store state and call `setMeetingTime` on change. No direct communication between the two components prevents infinite update loops (Research pitfall #1).

### Day/Night Tinting
```typescript
// Clock.tsx
cn(
  "relative transition-colors duration-300",
  isDaytime(dt) ? "bg-amber-50" : "bg-slate-900/10"
)
```

Uses the `dt` variable which represents the displayed time (already set to either meetingTimestamp or current time by the time it reaches Clock).

## Verification Results

### Automated Checks
- TypeScript compilation: PASSED
- Production build: PASSED (207ms, 470.85 kB bundle)
- All acceptance criteria met

### Manual Verification (to be performed at checkpoint)
1. Toggle to "Plan Meeting" mode - MeetingPlanner appears
2. Type "3pm" in text input - all clocks update to show 3pm Dublin converted
3. Drag slider - text input updates, clocks update
4. Clock cards show correct day/night tinting based on displayed time
5. Toggle back to "Current Time" - clocks resume live time, planner disappears

## Known Issues

None.

## Known Stubs

None. All features fully wired - no placeholder data or unimplemented functionality.

## Next Steps

Plan 02 (URL Sharing) will add query param encoding/decoding so users can share meeting time URLs with teammates.

## Commits

| Hash    | Message |
|---------|---------|
| 744ed42 | feat(03-01): extend store and add day/night tinting |
| 1c854fc | feat(03-01): add meeting planner UI with mode toggle |

## Files Modified

### Created
- `src/components/TimeInput.tsx` - Flexible time text input with validation
- `src/components/TimelineSlider.tsx` - 24-hour slider with day/night gradient
- `src/components/MeetingPlanner.tsx` - Container composing input + slider
- `src/components/ModeToggle.tsx` - Current Time / Plan Meeting toggle button
- `src/components/ui/slider.tsx` - shadcn Slider component (via npx shadcn add)

### Modified
- `src/stores/useTimezoneStore.ts` - Added meetingTime/setMeetingTime/setCities with partialize
- `src/lib/timezones.ts` - Added parseTimeInput, isDaytime, timeToMinutes, minutesToTime utilities
- `src/components/Clock.tsx` - Added day/night background tint using isDaytime
- `src/components/ClockList.tsx` - Added optional meetingTimestamp prop
- `src/App.tsx` - Added mode state, ModeToggle, MeetingPlanner, meetingTimestamp routing

## Self-Check: PASSED

All created files exist:
```bash
[FOUND] src/components/TimeInput.tsx
[FOUND] src/components/TimelineSlider.tsx
[FOUND] src/components/MeetingPlanner.tsx
[FOUND] src/components/ModeToggle.tsx
[FOUND] src/components/ui/slider.tsx
```

All commits exist:
```bash
[FOUND] 744ed42
[FOUND] 1c854fc
```

All modified files contain expected code patterns:
- useTimezoneStore contains "meetingTime", "setMeetingTime", "setCities", "partialize"
- timezones.ts exports parseTimeInput, isDaytime, timeToMinutes, minutesToTime
- Clock.tsx contains isDaytime and bg-amber-50/bg-slate-900 classes
- ClockList.tsx contains meetingTimestamp prop
- App.tsx contains mode state and MeetingPlanner/ModeToggle components
