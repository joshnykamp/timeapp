# Requirements: Team Timezone Viewer

**Defined:** 2026-04-08
**Core Value:** Instantly see what time a proposed meeting would be for everyone on the team, making it trivial to find times that work across timezones.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Time Display

- [x] **DISP-01**: User can view current time for multiple cities simultaneously with real-time updates
- [x] **DISP-02**: User can see date displayed when calendar day differs across timezones
- [x] **DISP-03**: User can toggle between 12-hour and 24-hour time format
- [ ] **DISP-04**: User can view clocks with color-coded hour blocks indicating day/night periods
- [x] **DISP-05**: Interface adapts to mobile and desktop screens (responsive design)

### City Management

- [x] **CITY-01**: User can add cities to their timezone list
- [x] **CITY-02**: User can remove cities from their timezone list
- [x] **CITY-03**: System accurately handles daylight saving time transitions for all timezones
- [ ] **CITY-04**: User can save and switch between different city groups for different teams

### Time Conversion

- [ ] **CONV-01**: User can input a meeting time in their timezone (Dublin) and see converted times for all tracked cities
- [ ] **CONV-02**: User can adjust meeting time using a visual timeline/slider and watch all timezones update in real-time

### Sharing & Persistence

- [x] **SHAR-01**: User's selected cities persist across browser sessions
- [ ] **SHAR-02**: User can share their current view via a URL that others can open to see the same cities and time
- [x] **SHAR-03**: User's time format preference (12h/24h) persists across sessions

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Enhanced Features

- **FEAT-01**: System suggests optimal meeting times based on working hours across all timezones
- **FEAT-02**: System displays working hours indicators for each timezone
- **FEAT-03**: System warns when daylight saving time transitions affect scheduled meeting times
- **FEAT-04**: User can export meeting time to calendar applications

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Map visualizations | User specifically requested no maps - adds clutter without value for this use case |
| Weather integration | Scope creep - app focused on time coordination only |
| Team member profiles | Adds authentication complexity, user tracks locations not people |
| Native mobile apps | Responsive web sufficient for v1, mobile-first design covers use case |
| Calendar integration | Complex backend requirement, deferred to post-MVP |
| Timezone abbreviations in display | Research shows dangerous ambiguity (CST, IST mean multiple things) - use city names only |
| Manual timezone offset entry | Research shows this pattern causes DST bugs - use IANA timezone IDs only |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| DISP-01 | Phase 2 | Complete |
| DISP-02 | Phase 2 | Complete |
| DISP-03 | Phase 2 | Complete |
| DISP-04 | Phase 3 | Pending |
| DISP-05 | Phase 2 | Complete |
| CITY-01 | Phase 2 | Complete |
| CITY-02 | Phase 2 | Complete |
| CITY-03 | Phase 2 | Complete |
| CITY-04 | Phase 3 | Pending |
| CONV-01 | Phase 3 | Pending |
| CONV-02 | Phase 3 | Pending |
| SHAR-01 | Phase 2 | Complete |
| SHAR-02 | Phase 3 | Pending |
| SHAR-03 | Phase 2 | Complete |

**Coverage:**
- v1 requirements: 14 total
- Mapped to phases: 14
- Unmapped: 0

---
*Requirements defined: 2026-04-08*
*Last updated: 2026-04-08 after roadmap creation*
