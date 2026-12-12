# Baby Piano & Toddler Music Games: Little Notes — Installation

The complete app is one self-contained `index.html` file. It has no external libraries, MP3s, sound downloads or network dependencies.

## Fastest: test the HTML
1. Download `index.html` from the repository.
2. Open it in a modern browser on your PC, tablet or phone.
3. Tap a key once to activate audio, then try the instruments, Animals, Learn Mode, Record and songs.

For an Android browser that does not open local HTML files, run the local server below or use the native app.

## Local test server
Requires Node.js 22.12+:
```bash
npm run dev
```
Open `http://localhost:5173`. A phone on the same Wi-Fi can use the computer's LAN IP with port 5173.

## Android build
Requirements: Node.js 22.12+, Android Studio, Android SDK Platform 36, and Android 7 / API 24+ device or emulator.

```bash
npm install
npm run check
npm run build
npm run android:add       # First build only
npm run android:sync
npm run android:open
```

Run on a connected device from Android Studio. Generate a signed APK or AAB for distribution; never commit signing keys or passwords. Capacitor packages `dist/index.html` locally, so musical sounds work offline. Speech depends on installed system voice packs; some may require download.

## GitHub Pages
Enable repository **Settings → Pages** and select **GitHub Actions** as the source. The workflow publishes the built `dist/index.html`. The Pages site needs a network connection to load initially; for offline playback, use the downloaded HTML or the native Android build.
