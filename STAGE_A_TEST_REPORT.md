# Fruit Crate 2D — Stage A Test Report

Test date: 18 December 2026

## Browser and viewport checks

Chromium automated tests ran at 320×568, 360×640, 390×844, 430×932, and 768×1024. No horizontal page overflow or board/tray/nav overlap was detected in the tested gameplay states.

## Gameplay validation

- 50/50 configured level blueprints passed coverage and solution-path checks.
- Every level was completed with its configured cut allowance.
- Level 4 cutting hint displayed the guide card, selected fruit, exact cut seam, and `CUT HERE` pointer.
- A cut of a two-fragment fruit retained exactly one face/hand anchor on the original character fragment; the secondary fragment had no character.
- Cutting displayed the slice flash and scissors animation elements, with the fruit's configured matching juice colour.
- A Level 1 touch-style drag placed a fruit successfully.
- Level 1 completed without opening an empty recycler.
- Level 50 automatically recycled its remaining pieces, closed the lid, and displayed `Replay Level 1`.
- The Next Level button's bounding box stayed fixed across animation samples.

## Audio and assets

- The Audio panel opened and both music and SFX sliders accepted updates.
- All 13 local MP3 assets were requested successfully in Chromium.
- Character PNGs loaded from local assets.

## Known testing limitation

These are desktop Chromium emulation tests using mobile viewport and touch settings. They do not replace testing on a physical Android phone, especially for device-specific touch gestures, audio loudness, safe areas, and performance.
