# Publish Fruit Crate on GitHub Pages

This ZIP is arranged for direct upload to the **root** of your existing `Fruit-Crate` repository. Do not upload the files inside an extra nested `Fruit_Crate_2D/` folder.

## Update the existing repository

1. Extract `Fruit_Crate_2D.zip` on your computer.
2. Open the extracted project folder. The `index.html` file should be visible immediately, alongside `assets/`, `icons/`, `manifest.webmanifest`, and `sw.js`.
3. Open `https://github.com/umair-qurashi/Fruit-Crate`.
4. Choose **Add file → Upload files**.
5. Upload/replace the project contents at repository root: `index.html`, `assets/`, `icons/`, `manifest.webmanifest`, `sw.js`, and the `.md` guides.
6. Commit the changes to the branch/folder used by GitHub Pages (usually `main` and `/ (root)`).
7. Wait for the Pages deployment to finish, then open `https://umair-qurashi.github.io/Fruit-Crate/` in Chrome.

Keep the folder paths exactly as they are in the ZIP. In particular, do not move character images or audio out of `assets/`, or icons out of `icons/`.

## Install on Android

1. Visit the GitHub Pages URL in Chrome while online.
2. Refresh once after the latest deployment.
3. Open Chrome's three-dot menu and choose **Install app** or **Add to Home screen** (the wording varies by Chrome version).
4. Launch Fruit Crate from its home-screen icon.
5. Open the game once online so the service worker can cache the game and local assets.

## If an old version keeps appearing

This build uses a bumped service-worker cache name (`fruit-crate-shell-v2`). After publishing, refresh the site. If the old version remains, close the installed app, open the Pages URL in Chrome, clear the site's stored data for this site, and revisit it online. The browser will install the latest service worker and cache.

## Download from GitHub on a phone

Open the repository in a mobile browser, tap the green **Code** button, then choose **Download ZIP**. For the installed app experience, use the GitHub Pages URL and Chrome's **Install app** option instead.
