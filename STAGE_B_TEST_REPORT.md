# Fruit Crate 2D — Current Layout Test Report

## Fixed crate and responsive layout patch
- The crate outer width/height now depends on the device viewport, not the level number. On the same device, its outer footprint remains consistent from Level 1 through Level 50.
- The grid cell size is calculated from the fixed crate interior and the level grid (3×3 through 6×6).
- Fruit pieces remain loose on the game background; no tray card, tray pagination, or horizontal scroller is used.
- The tray planner selects one compact fruit-tile size for the level, estimates wrapped rows with a reserve for cut fragments, and the render loop now uses the same sorted item order as the packing calculation.
- On pickup, the drag ghost uses the exact board-cell size and the same grid-coordinate calculation as placement preview/drop.
- The hint guide height is included in the available tray-height calculation.

## Responsive layout simulation
The layout formula and row-packing heuristic were simulated for all 50 deterministic level blueprints at these portrait viewports. The crate dimensions shown are the fixed outer dimensions for that device; the Level 50 tray-cell size is smaller because more fruit shapes must remain visible at once.

| Viewport | Fixed crate outer size | Tray cell at Level 1 | Tray cell at Level 50 |
|---|---:|---:|---:|
| 320×568 | 230 px | 30 px | 12 px |
| 360×640 | 259 px | 30 px | 15 px |
| 390×844 | 341 px | 30 px | 21 px |
| 430×932 | 350 px | 30 px | 24 px |

The packing simulation found that the planned rows fit the available tray-height budget for every generated level at all four tested viewport sizes.

## Static validation
- Both inline JavaScript blocks pass `node --check`.
- `manifest.webmanifest` parses as valid JSON.
- All 33 paths listed in the service-worker precache list exist in the project folder.
- No duplicate HTML IDs were found.
- The service-worker cache was incremented to `fruit-crate-shell-v2` so an installed PWA can fetch this updated release.
- The tray rendering loop was corrected to use the same sorted order as the tray packing calculation.

## Not yet verified
- A live interactive Chrome session and physical Android touch test were not available for this patch. Please verify finger placement and drag feel on the target phone after publishing.
