# Install Fruit Crate on Android (PWA)

The app is now PWA-enabled. GitHub Pages is served over HTTPS, which is required for service workers.

## Publish these files at the repository root

Upload/commit the updated `index.html` and the new `manifest.webmanifest`, `sw.js`, and `icons/` folder to the **root** of `umair-qurashi/Fruit-Crate` (the same folder that already contains `index.html` and `assets/`). Keep the complete existing `assets/` folder. Do not upload the project inside an extra nested `Fruit_Crate_2D/` folder.

## Install on Android

1. Wait for GitHub Pages to finish deploying the commit.
2. Open `https://umair-qurashi.github.io/Fruit-Crate/` in Chrome (not the GitHub app or an in-app browser).
3. Refresh once. Then open Chrome's three-dot menu.
4. Choose **Install app** when it appears. If Chrome shows **Add to Home screen**, use that option; Chrome may phrase the install flow differently by version/device.
5. Launch Fruit Crate from the new home-screen icon.

## Offline behaviour

On the first successful visit while online, the service worker caches the HTML shell, icons, character PNGs, and local MP3 files. After the first load completes, the game should reopen offline. The first visit must be online so the cache can be populated.

## Update after publishing changes

The current release uses `fruit-crate-shell-v2`. Increment the cache suffix again when shipping another update so installed browsers fetch the new files. This tells the browser to replace the previous offline cache.
