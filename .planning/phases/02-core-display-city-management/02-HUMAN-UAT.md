---
status: partial
phase: 02-core-display-city-management
source: [02-VERIFICATION.md]
started: 2026-04-08T19:00:00Z
updated: 2026-04-08T19:00:00Z
---

## Current Test

[awaiting human testing]

## Tests

### 1. Verify clock times update every second
expected: Open browser, watch times increment in real-time (second digits changing every second)
result: [pending]

### 2. Verify 12h/24h toggle changes format
expected: Click toggle switch in header, all clocks change between '6:30 PM' (12h) and '18:30' (24h)
result: [pending]

### 3. Verify date label appears when calendar day differs
expected: If any clock shows a different calendar day than your local day, a date label (e.g., 'Apr 8, 2026') appears below the time
result: [pending]

### 4. Verify city removal works
expected: Click X button on any clock card, that clock disappears from the list
result: [pending]

### 5. Verify city addition via picker
expected: Type 'Tokyo' in the city picker search, select 'Asia/Tokyo', new clock card for Tokyo appears
result: [pending]

### 6. Verify localStorage persistence
expected: Add a city (e.g., Tokyo), remove a city (e.g., Dublin), toggle format to 24h, refresh page - changes should persist
result: [pending]

### 7. Verify already-added cities are excluded from picker
expected: Open city picker, search for a city already in the list (e.g., 'Dublin'), it should not appear in results
result: [pending]

### 8. Verify responsive layout
expected: Resize browser to mobile width (320px-640px), layout remains single column with no horizontal overflow, header title and toggle remain accessible
result: [pending]

## Summary

total: 8
passed: 0
issues: 0
pending: 8
skipped: 0
blocked: 0

## Gaps
