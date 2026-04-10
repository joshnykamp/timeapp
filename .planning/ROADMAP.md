# Roadmap: Team Timezone Viewer

**Created:** 2026-04-08
**Last updated:** 2026-04-10

## Milestones

- ✅ **v1.0 MVP** — Phases 1-3 (shipped 2026-04-09) — [Full details](milestones/v1.0-ROADMAP.md)
- 🚧 **v1.1 Design Refresh + Dark Mode** — Phases 4-6 (active) — [Full details](milestones/v1.1-ROADMAP.md)

## Phases

<details>
<summary>✅ v1.0 MVP (Phases 1-3) — SHIPPED 2026-04-09</summary>

- [x] **Phase 1: Project Setup** (2/2 plans) — completed 2026-04-08
- [x] **Phase 2: Core Display & City Management** (2/2 plans) — completed 2026-04-08
- [x] **Phase 3: Meeting Conversion & Enhancements** (3/3 plans) — completed 2026-04-09

**Delivered:**
- Real-time timezone display with 12h/24h toggle
- City add/remove with searchable picker
- Meeting planner with flexible time input and timeline slider
- Day/night clock tinting
- City group management for different teams
- URL sharing for collaborative time coordination
- Production deployment with CI/CD pipeline

</details>

### v1.1 Design Refresh + Dark Mode (Phases 4-6)

- [x] **Phase 4: Dark Mode Infrastructure** (1/1 plans) — Install theme system and detect OS preference
- [ ] **Phase 5: Component Styling & Theme Toggle** (2 plans) — Refactor components to use semantic tokens and add manual toggle
- [ ] **Phase 6: Polish & FOUC Prevention** — Eliminate theme flash and verify accessibility

---

## Phase Details

### Phase 4: Dark Mode Infrastructure
**Goal**: App detects and applies OS dark/light mode preference automatically
**Depends on**: Nothing (v1.0 complete)
**Requirements**: THEME-01, THEME-03
**Success Criteria** (what must be TRUE):
  1. User with OS set to dark mode sees dark theme immediately on first visit
  2. User with OS set to light mode sees light theme immediately on first visit
  3. User's theme preference persists after closing and reopening browser
  4. System preference changes (light to dark or vice versa) update app automatically
**Plans:** 1 plan
Plans:
- [x] 04-01-PLAN.md — Install next-themes, extend Zustand store, wire ThemeProvider, add theme sync

### Phase 5: Component Styling & Theme Toggle
**Goal**: All components adapt correctly to light/dark modes and users can manually override theme
**Depends on**: Phase 4
**Requirements**: THEME-02, COLOR-01, COLOR-03, COLOR-04, COMP-01, COMP-02, COMP-03, COMP-04
**Success Criteria** (what must be TRUE):
  1. User can manually toggle between light, dark, and system preference modes via UI control
  2. All text remains readable with sufficient contrast in both light and dark modes
  3. Clock day/night tinting displays appropriately in both light and dark themes
  4. App header uses monochrome styling without blue accent
  5. All buttons, inputs, and cards follow minimal design patterns in both themes
**Plans:** 2 plans
Plans:
- [ ] 05-01-PLAN.md — Create ThemeToggle component, transform header to monochrome, footer to semantic tokens
- [ ] 05-02-PLAN.md — Refactor Clock day/night tinting for dark mode, apply generous spacing, polish buttons/inputs

### Phase 6: Polish & FOUC Prevention
**Goal**: Theme loads without visual flash and typography hierarchy is refined
**Depends on**: Phase 5
**Requirements**: THEME-04, COLOR-02, TYPO-01, TYPO-02, TYPO-03
**Success Criteria** (what must be TRUE):
  1. User sees zero flash when loading app (correct theme appears instantly)
  2. All text meets WCAG AA contrast requirements measured with browser DevTools
  3. Text hierarchy clearly distinguishes section headings from body text from time display
  4. Times are readable from arm's length within 2 seconds
  5. Theme transitions smoothly when user manually switches modes
**Plans**: TBD

---
*Roadmap created: 2026-04-08*
*Last updated: 2026-04-10 (Phase 5 planned)*
