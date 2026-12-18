# Fruit Crate audio assets

All 13 audio files in this folder were created specifically for the Fruit Crate project using procedural synthesis and exported as MP3. They are original project assets rather than third-party downloads.

| File | Used for | Intended feel |
|---|---|---|
| `ui-click.mp3` | Buttons and controls | Soft woody tap/pop |
| `fruit-pickup.mp3` | Picking up a fruit block | Gentle airy whoosh |
| `fruit-place.mp3` | Valid fruit placement | Rounded, soft juicy plop |
| `invalid-bump.mp3` | Invalid placement | Low, gentle wooden bump |
| `scissors-snip.mp3` | Scissors close on the cut line | Short, clean snip |
| `fruit-slice.mp3` | Fruit separates | Subtle wet slicing sound |
| `juice-splash.mp3` | Cutting splash and fruit impact particles | Light liquid splash |
| `juice-drip.mp3` | Small juice drips | Tiny rounded droplets |
| `bin-open.mp3` | Recycler lid opens | Gentle hinge movement |
| `bin-drop.mp3` | Leftover fruit lands inside | Soft hollow plop |
| `bin-close.mp3` | Recycler lid closes | Quiet wooden thunk |
| `level-complete.mp3` | Level win | Pleasant, short victory chime |
| `background-loop.mp3` | Gameplay music | Quiet, gentle market/garden loop |

## Default audio mix

- Background music: 16% by default.
- Sound effects: 48% by default.
- Individual action gains further soften each effect. The master effect output is capped for comfort.
- The **Audio** panel exposes separate music and effects sliders.
- The **Sound** button mutes or unmutes both categories.
- User preferences are saved locally in the browser.
- Mobile browsers require a user gesture before playing background music.

## Replacing a sound

Keep the same filename and replace the corresponding MP3 in `assets/audio/`. Use short, clean effects with no long silence at the beginning. Keep peaks comfortable and avoid clipping. The background loop should have a clean loop point. Do not redistribute a sound file separately unless its licence allows it.
