# Fruit Crate 2D — Stage B Build

A mobile-first, English-language fruit-block puzzle game based on the supplied Phal Dabba reference. Stage B adds a complete app flow around the 50-level gameplay: splash/loading, main menu, winding level map, level intro, pause, Daily Challenge, and level-complete rewards.

## Run the game

1. Extract `Fruit_Crate_2D.zip`.
2. Open `index.html` from the extracted folder in a modern browser (Chrome, Edge, Safari, or Firefox).
3. The project includes 15 character PNGs and 13 MP3 files locally. No CDN, installation, or internet connection is required.
4. On Android, open the same file in a mobile browser. The game is designed for portrait screens and supports touch and mouse input.
5. Tap once to allow the browser to start audio. This is a normal mobile-browser permission rule.

## App flow

1. **Splash screen** — Fruit Crate logo and character artwork. Skip opens the menu immediately.
2. **Loading screen** — prepares local character artwork, then proceeds to the menu.
3. **Main menu** — Play / Continue, Level Select, Daily Challenge, How to Play, Settings, and Credits.
4. **Level Select** — a winding 50-level map. New players start with Level 1 unlocked. Completing a level unlocks the next one; stars appear on completed levels.
5. **Level intro** — shows the level number, board size, cut allowance, a short difficulty note, and Start Level.
6. **Gameplay** — drag fruit pieces into the crate. The top-left menu button opens Pause. The bottom controls are Cut, Hint, Undo, Restart, and Sound.
7. **Automatic cleanup** — when the crate is filled, the garden recycler opens and leftover fragments fly into it. Its lid closes before the reward screen appears.
8. **Level Complete** — shows the level, earned stars, cuts used, hints used, and actions for Next Level, Replay, Level Map, and Home. On Level 50, the primary action correctly replays Level 50.

## Game controls

- Drag a fruit piece from the tray into the wooden crate.
- Green preview means the full piece fits. Red means it is outside the crate or overlaps another piece.
- Fruit pieces stay loose directly on the game background below the crate—there is no surrounding tray box, pagination, or horizontal scroller. The tray planner measures the remaining piece shapes and arranges them in wrapped rows so all current pieces stay visible together.
- Tap **Cut**, then tap near the bright dashed join between two adjacent fruit tiles. The familiar red-handled scissors animate along the join, followed by a thin slice flash and small matching-colour juice droplets. Pieces in the loose fruit field and placed in the crate can be cut.
- The original face and hands remain attached only to the original character tile. Newly separated fragments do not receive duplicate faces or hands. Exposed cut edges use the matching fruit flesh and juice colour.
- Tap **Hint** for the next step from the level's saved solution. A placement hint highlights the destination. A cutting hint highlights the exact piece and seam, with a small scissors pointer. If a placed piece blocks the next required space, the hint identifies the blocking piece and tells you how many Undo moves are needed.
- **Undo** reverses the previous placement or cut. **Restart** resets the level. **Sound** toggles effects. **Audio / Settings** exposes music, SFX, vibration, and character-animation controls.
- On first play, an interactive tutorial explains placement, cutting, cleanup, and controls. **How to Play** reopens the guide.

## 50-level progression

| Levels | Board | Cut allowance | Challenge introduced |
|---|---:|---:|---|
| 1–5 | 3×3 | 0 | Learn basic placement; no cutting |
| 6–8 | 3×3 | 1 | First short extension and one cut |
| 9–12 | 4×4 | 0 | Larger crate, placement-only practice |
| 13–16 | 4×4 | 1 | One cuttable extension |
| 17–20 | 4×4 | 2 | Two short extensions |
| 21–25 | 5×5 | 1 | Larger board and one extension |
| 26–30 | 5×5 | 2 | Two extensions |
| 31–35 | 5×5 | 2 | Longer extensions |
| 36–40 | 6×6 | 2 | Larger board and one spare piece |
| 41–45 | 6×6 | 2 | Longer extensions and one spare piece |
| 46–50 | 6×6 | 3 | Three extensions and one spare piece |

The first five levels require no cutting. Level layouts are deterministic from their level number, so replaying a level retains the same puzzle. Each generated level records the original crate coordinates and extension coordinates. The built-in solution path places the original cells and cuts each extension along a valid straight seam.

## Daily Challenge

Daily Challenge generates a repeatable special layout from the player's local calendar date and current unlocked-level range. It can be replayed during the same day; its best star result is saved separately and does not unlock a regular level.

## Stars and saved progress

- **3 stars:** finish without using a hint or restarting.
- **2 stars:** finish with one or more hints, without restarting.
- **1 star:** finish after restarting at least once.

The game saves current level, highest unlocked level, best stars per level, Daily Challenge result, audio settings, vibration preference, animation preference, and tutorial completion in browser local storage on that device.

## Audio

The project includes 13 locally bundled MP3 files in `assets/audio/`. See [`AUDIO_ASSETS.md`](AUDIO_ASSETS.md) for the audio map and replacement instructions. Music and SFX have separate volume sliders. Vibration and character animations can be disabled in Settings.

## Testing

See [`STAGE_B_TEST_REPORT.md`](STAGE_B_TEST_REPORT.md). Automated Chromium tests cover the app flow, all 50 level solution paths, cutting/hints, automatic cleanup, and 320×568, 360×640, 390×844, and 430×932 mobile viewports.

Physical Android testing is still recommended for real touch ergonomics, browser audio loudness, safe areas, and device performance.


## Fixed crate and tray sizing

- On a given phone, the wooden crate keeps one consistent outer width and height across all 50 levels. The footprint is calculated from the available screen width and height, with a safe maximum size.
- The internal grid cells adapt to the level's grid size (3×3, 4×4, 5×5, or 6×6) inside that same crate. This prevents the crate from jumping between very large and very small sizes as levels change.
- Fruit pieces stay loose directly on the game background. There is no surrounding tray box, pagination, or horizontal scroller. The tray planner measures the current shapes, chooses a compact tile size, and arranges all remaining pieces in natural wrapped rows.
- When a piece is picked up, its drag ghost expands from the compact tray tile size to the exact current board-cell size. Placement coordinates use the same board-cell measurement, so the preview and actual drop geometry stay aligned.
- The tray DOM order now follows the same shape-packing order used by the tray planner. This keeps measured row heights consistent with the pieces that are actually rendered.
- The original red-handled scissors graphic remains the cutting tool.
- Physical Android touch testing is still recommended after publishing the updated files.

## Restored cut-edge juice dripping

- Cut fragments keep a flat, square fruit cross-section.
- Every exposed cut edge now gets small animated droplets that fall from the seam.
- Droplets use the matching fruit's juice colour (strawberry red, orange, apple green, grape purple, or mango gold).
- The drip is attached only to edges created by a cut; ordinary fruit edges do not drip.
- The placement/drag sizing and scissors interaction were not changed in this patch.


## GitHub upload

See [`GITHUB_UPLOAD_GUIDE.md`](GITHUB_UPLOAD_GUIDE.md). The ZIP contents are arranged with `index.html` at the root so you can upload the contents directly into the root of your GitHub Pages repository.

## Install as an Android app (PWA)

This build includes `manifest.webmanifest`, `sw.js`, and app icons under `icons/`. Publish these beside `index.html` in the repository root, then open the GitHub Pages URL in Chrome and choose **Install app** or **Add to Home screen**. See `PWA_INSTALL_GUIDE.md` for the exact steps. The first visit must be online to cache the game for offline use.
