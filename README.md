# Fruit Crate 2D — Stage B Build

A mobile-first, English-language fruit-block puzzle game based on the supplied Phal Dabba reference. Stage B adds a complete app flow around the 50-level gameplay: splash/loading, main menu, winding level map, level intro, pause, Daily Challenge, and level-complete rewards.

## Run the game

1. Extract `Fruit_Crate_2D.zip`.
2. Open `Fruit_Crate_2D/index.html` in a modern browser (Chrome, Edge, Safari, or Firefox).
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
- Fruit pieces stay loose directly on the game background below the crate—there is no surrounding tray box and no paging. All remaining pieces are laid out together in natural rows, with the cell size adapted to the phone viewport so the pieces remain visible without a horizontal tray scroller.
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


## Latest tray and scissors adjustment

- Fruit pieces are shown loose on the background, not inside a card or boxed tray. No paging or horizontal tray scrollbar is used; all remaining pieces are laid out together in wrapped rows.
- During dragging, the ghost copy is only about 2.5–3% larger than the resting piece, rather than expanding to board-cell size.
- The chef knife has been removed from the cutting UI. The original red-handled scissors graphic is used for the cursor and slice animation.
- The latest change is a visual/layout patch. JavaScript syntax and HTML structure were checked after the patch; physical Android touch testing is still needed.

## Restored cut-edge juice dripping

- Cut fragments keep a flat, square fruit cross-section.
- Every exposed cut edge now gets small animated droplets that fall from the seam.
- Droplets use the matching fruit's juice colour (strawberry red, orange, apple green, grape purple, or mango gold).
- The drip is attached only to edges created by a cut; ordinary fruit edges do not drip.
- The placement/drag sizing and scissors interaction were not changed in this patch.
