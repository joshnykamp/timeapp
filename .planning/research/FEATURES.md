# Feature Landscape

**Domain:** Timezone/World Clock Web Applications
**Researched:** 2026-04-08

## Table Stakes

Features users expect. Missing = product feels incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Display current time for multiple cities | Core purpose of all world clock apps | Low | Real-time updates every second/minute required |
| Add/remove cities from list | Every reviewed app allows customization | Low | Need timezone database (IANA tz) |
| Time format toggle (12h/24h) | Universal expectation in time apps | Low | User preference, persist in localStorage |
| Clear city/location labels | Users need to identify which time belongs to which city | Low | City name + optional country/timezone offset |
| Accurate timezone calculations | DST transitions must be handled correctly | Medium | Use robust library (date-fns-tz, Luxon, Temporal API) |
| Date display when day differs | Critical for distributed teams crossing midnight | Low | Show date alongside time when different from user's date |
| Time conversion/comparison | Users need to compare times across zones | Low | Input time in one zone, see equivalents in all others |
| Responsive/usable interface | Web apps must work across screen sizes | Medium | Mobile usage common for quick checks |

## Differentiators

Features that set product apart. Not expected, but valued.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Visual timeline/slider | Quick scanning of business hours across day | High | Every Time Zone's key differentiator - drag slider to see all zones at that hour |
| Meeting time finder | Identifies optimal meeting times avoiding late/early hours | Medium | Highlight "good" hours (e.g., 9am-5pm local) across all zones |
| Color-coded hour blocks | Visual indication of work/sleep hours | Medium | World Time Buddy approach - color intensity shows day/night |
| One-click sharing | Share specific time comparisons via URL | Low | URL encodes cities + time, useful for async coordination |
| Calendar export | Add meeting time to calendar with all timezones | Medium | iCal/Google Calendar format with timezone info |
| Saved city groups | Multiple preset lists for different teams/projects | Low | "Team A", "Client calls", etc. - localStorage or account |
| Search with autocomplete | Fast city search with fuzzy matching | Medium | Large timezone database + search UX |
| Working hours indicators | Show when people are typically available | Low | Visual bars showing 9-5 or custom hours per location |
| Daylight saving warnings | Alert when DST transition affects meeting times | Medium | Temporal awareness - "meeting will be 1 hour earlier next week" |
| Keyboard shortcuts | Power users can navigate without mouse | Low | Arrow keys to change time, Enter to share, etc. |
| Persistent state in URL | Refresh preserves selected cities and time | Low | URL params or hash fragment |
| Meeting scheduling assistant | Suggests next available slot across constraints | High | Requires working hours config + scheduling logic |

## Anti-Features

Features to explicitly NOT build.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Map visualizations | User explicitly rejected - adds clutter without value | Use clean list layout with flags/emoji |
| Weather integration | Scope creep, not core to timezone coordination | Focus on time display only |
| Team member profiles | Adds authentication, user management complexity | Track locations only, not people |
| Calendar integration (v1) | Complex OAuth flows, multiple calendar systems | Provide iCal export link instead |
| Mobile native apps | Web sufficient, avoids platform-specific maintenance | Responsive web design |
| Timezone education content | Not core use case, bloats interface | Link to external resources if needed |
| Historical time conversion | Rare use case, complicates DST logic | Focus on current/future times only |
| Email/Slack notifications | Requires backend, user accounts, notification infrastructure | Keep as reference tool, not active notifier |
| Custom timezone creation | Edge case, confusing UX | Use standard IANA timezone database only |
| Analog clock displays | Takes space, harder to scan quickly | Digital time display for clarity |

## Feature Dependencies

```
Core time display
  ├─> Add/remove cities (requires timezone database)
  ├─> Time format toggle (affects display)
  └─> Date display (when crossing day boundary)

Time conversion
  ├─> Requires accurate timezone calculations
  └─> Enhanced by visual timeline (optional)

Meeting time finder
  ├─> Requires time conversion
  ├─> Enhanced by working hours indicators
  └─> Enhanced by DST warnings

URL sharing
  ├─> Requires persistent state encoding
  └─> Enables collaboration without accounts

Visual timeline
  ├─> Requires time conversion
  └─> Enhanced by color-coded blocks
```

## MVP Recommendation

Prioritize:
1. **Display current time for multiple cities** - Core value proposition
2. **Add/remove cities** - Essential customization
3. **Time conversion input** - Primary use case: "what time is 3pm Dublin for everyone?"
4. **12h/24h format toggle** - Expected by users
5. **Date display when crossing midnight** - Critical for accuracy
6. **One-click sharing via URL** - Low effort, high value for team coordination

Defer to post-MVP:
- **Visual timeline/slider** - High complexity, nice-to-have. Current approach (input specific time) solves core need.
- **Meeting time finder** - Requires working hours configuration, adds complexity
- **Calendar export** - Backend required for proper iCal generation
- **Color-coded hour blocks** - Visual polish, not essential functionality
- **Working hours indicators** - Requires configuration UI, storage
- **Saved city groups** - Nice for power users, not blocking for v1

## Complexity Notes

**Low complexity features** can be built with standard web APIs and simple state management:
- Time display (Date object + timezone library)
- Add/remove cities (array manipulation)
- Format toggle (conditional rendering)
- URL sharing (URLSearchParams)

**Medium complexity features** require additional libraries or more sophisticated logic:
- Accurate DST handling (date-fns-tz or Luxon required)
- Visual timeline (custom slider component + responsive layout)
- Meeting time finder (constraint satisfaction logic)
- Autocomplete search (fuzzy search algorithm + large dataset)

**High complexity features** involve significant development effort:
- Visual timeline with interactions (state coordination, performance optimization)
- Meeting scheduling assistant (complex business logic, configuration UI)

## Market Context

**Popular tools analyzed:**
- TimeAndDate.com - Comprehensive feature set, somewhat cluttered
- Every Time Zone - Visual timeline differentiator, clean design
- World Time Buddy - Color-coded blocks, drag-and-drop UX
- Savvy Time - Traditional converter approach

**Common patterns:**
- All support custom city lists (table stakes)
- Most provide meeting planning tools (emerging table stakes)
- Visual timelines are differentiating (Every Time Zone, World Time Buddy)
- Calendar integration common in premium tiers
- Map views are present but not emphasized (users scan lists faster)

**Opportunity for differentiation:**
- Ultra-minimal UI (most tools are feature-heavy)
- Fast input-to-conversion flow (reduce clicks to answer "what time is X?")
- Persistent URL state without accounts (most require login for saving)
- Focus on team coordination over general world clock

## Sources

- TimeAndDate.com World Clock - MEDIUM confidence (feature survey, established tool)
- Every Time Zone (everytimezone.com) - HIGH confidence (direct analysis of current app)
- World Time Buddy - HIGH confidence (direct analysis of current app)
- Savvy Time - MEDIUM confidence (direct analysis, less detailed feature info)
- Project context from .planning/PROJECT.md - HIGH confidence (user requirements)

**Research methodology:**
- Direct analysis of 4 popular timezone web applications
- Feature categorization based on presence across multiple tools
- Complexity estimates based on web development patterns
- Alignment with stated project goals (minimal UI, browser-based, meeting coordination)
