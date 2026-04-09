# Requirements

**Milestone:** v1.1 Design Refresh + Dark Mode
**Status:** Active
**Last updated:** 2026-04-09

## v1.1 Requirements

### Theme System
- [ ] **THEME-01**: System automatically detects and applies OS dark/light mode preference
- [ ] **THEME-02**: User can manually toggle between light, dark, and system preference modes
- [ ] **THEME-03**: User's theme choice persists across browser sessions
- [ ] **THEME-04**: Page loads with correct theme immediately with zero flash (FOUC prevention)

### Color & Contrast
- [ ] **COLOR-01**: App uses minimal monochrome color palette (black/white/grays with subtle accents)
- [ ] **COLOR-02**: All text meets WCAG AA contrast requirements (4.5:1 for body, 3:1 for large/UI)
- [ ] **COLOR-03**: All components display correctly in both light and dark themes
- [ ] **COLOR-04**: Clock day/night tinting adapts appropriately for dark mode

### Typography
- [ ] **TYPO-01**: Text hierarchy uses modern weight-based approach with Geist Variable font
- [ ] **TYPO-02**: Font sizes and spacing provide clear visual hierarchy
- [ ] **TYPO-03**: Times are readable from arm's length in under 2 seconds

### Component Styling
- [ ] **COMP-01**: Buttons, inputs, and cards follow modern minimal design patterns
- [ ] **COMP-02**: Component spacing and density follow generous minimal aesthetic
- [ ] **COMP-03**: App header uses monochrome styling (removes blue accent)
- [ ] **COMP-04**: All styling changes preserve existing responsive design

## Future Requirements

### v2.0+ Enhancements
- Additional color themes beyond light/dark (user could customize palette)
- Per-component theme overrides for advanced customization
- Theme-aware illustrations or icon sets

## Out of Scope

### Not Planned
- **CSS-in-JS refactor** — Existing Tailwind + CSS variables approach works well
- **Third-party design system migration** — shadcn/ui already provides solid foundation
- **Animated theme transitions beyond basic fade** — Adds complexity without clear UX benefit

## Traceability

| Requirement | Phase | Plan | Status |
|-------------|-------|------|--------|
| THEME-01 | Phase 4 | TBD | Pending |
| THEME-02 | Phase 5 | TBD | Pending |
| THEME-03 | Phase 4 | TBD | Pending |
| THEME-04 | Phase 6 | TBD | Pending |
| COLOR-01 | Phase 5 | TBD | Pending |
| COLOR-02 | Phase 6 | TBD | Pending |
| COLOR-03 | Phase 5 | TBD | Pending |
| COLOR-04 | Phase 5 | TBD | Pending |
| TYPO-01 | Phase 6 | TBD | Pending |
| TYPO-02 | Phase 6 | TBD | Pending |
| TYPO-03 | Phase 6 | TBD | Pending |
| COMP-01 | Phase 5 | TBD | Pending |
| COMP-02 | Phase 5 | TBD | Pending |
| COMP-03 | Phase 5 | TBD | Pending |
| COMP-04 | Phase 5 | TBD | Pending |

**Coverage:** 14/14 requirements mapped (100%)

---
*Requirements approved: 2026-04-09*
*Traceability updated: 2026-04-09*
