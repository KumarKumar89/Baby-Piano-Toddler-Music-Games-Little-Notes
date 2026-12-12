# Baby Piano & Toddler Music Games: Little Notes — Installation

**Little Notes** can run in a mobile browser, install as a Progressive Web App (PWA), or be packaged as a native Android app.

## Fastest: play in a browser

1. Open the published GitHub Pages URL after Pages deployment is enabled.
2. On Android, open the page in Chrome and use the browser menu → **Install app** or **Add to Home screen**.
3. On desktop, open the same page and use the browser's install control when available.

The app creates its music with the Web Audio API. It does not download sound packs or contact an application server.

## Build an Android app

### Requirements

- Node.js 22.12 or later.
- Android Studio with Android SDK Platform 36 and Android SDK Build Tools installed.
- A device or emulator running Android 7.0 (API 24) or later.
- USB debugging enabled for a physical test device.

### Clone and build

```bash
git clone https://github.com/KumarKumar89/Baby-Piano-Toddler-Music-Games-Little-Notes.git
cd Baby-Piano-Toddler-Music-Games-Little-Notes
npm install
npm run build
npm run android:add       # First build only: creates the android/ project
npm run android:sync      # Rebuilds web assets and syncs the native project
npm run android:open      # Opens Android Studio
```

In Android Studio, wait for Gradle sync to finish, select a device, and press **Run**. To create a release, choose **Build → Generate Signed Bundle / APK** and follow the signing wizard.

After the first `android:add`, commit the generated `android/` directory if you want to maintain the native project in Git. Do not commit signing keys or passwords.

## Android compatibility

The repository uses the Capacitor 8 line because it supports Android API 24+ (Android 7+) and targets Android API 36. This is a deliberate balance between older-device coverage and current Google Play target-SDK requirements.

The web/PWA version may work on older Android devices when their browser and WebView support the required web platform features, but that is not guaranteed. Test on the actual devices you intend to support. Native Android builds require Android 7.0 or later.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. For a production build:

```bash
npm run check
npm run build
npm run preview
```

## Install without an app store

Once GitHub Pages is enabled and the site is deployed, use Chrome's **Install app** / **Add to Home screen** option. The service worker caches the app shell and hashed application assets during installation, allowing the PWA to reopen offline. The first visit requires a network connection to load the page.
