# 🌈 Baby Piano & Toddler Music Games: Little Notes

A polished, colourful baby piano and toddler music playground based on the playful toy-piano reference: eight rainbow keys, a glossy pink console, four instruments, animal sounds, songs and learning activities.

**One HTML file · No external libraries · No MP3s · No ads · Offline-ready**

## Features
- Eight keys: C D E F G A B C, with bounce, glow and a large note pop-up.
- Four synthesized instruments: Piano, Xylophone, Guitar and Drums.
- Animal mode: eight cartoon-style synthesized sounds (Cat, Dog, Cow, Lion, Duck, Frog, Sheep and Pig).
- Optional spoken note names using the device's Speech Synthesis voices.
- Record and replay a short performance (stored in memory only).
- Auto-play: Twinkle Twinkle, Happy Birthday and ABC Song.
- Free Play and Learn Mode with a glowing next key and a five-correct-note confetti celebration.
- Responsive touch-first design for portrait, landscape, tablets and desktop.
- Parent gate and volume / voice-speed controls.

## Run the app
Open `index.html` directly in a modern browser. The downloaded file contains all HTML, CSS, JavaScript and sound synthesis; it makes no external requests.

For a local URL (Node.js 22.12+):
```bash
npm run dev
```
Open `http://localhost:5173`.

## Verify and build
```bash
npm run check
npm run build
```
Build copies the same standalone `index.html` into `dist/index.html`. The scripts are development/build helpers only; the complete app lives in the single HTML file.

## Android
Capacitor 8 packages the standalone file locally and supports Android 7 / API 24+.
```bash
npm install
npm run build
npm run android:add       # First time only
npm run android:sync
npm run android:open
```
Run from Android Studio on a real device/emulator. Generate a signed APK/AAB for distribution. The native app's musical sounds work offline. Speech depends on installed system/browser voices; some voice packs may need downloading. Test older Android versions on real devices.

## GitHub Pages
Enable **Settings → Pages → GitHub Actions**. The workflow builds and publishes `dist/index.html`. A Pages-hosted website requires a network connection to load unless cached by the browser; the downloaded HTML and native Android app are the reliable offline options.

## Project structure
```text
index.html                   # Entire application: HTML + CSS + JavaScript + Web Audio
scripts/build.mjs            # Copies the standalone file to dist/
scripts/check.mjs            # Validates single-file / no-external-assets rules
scripts/dev.mjs              # Dependency-free local server
capacitor.config.ts          # Android wrapper
package.json
Installation.md
PRIVACY.md
.github/workflows/ci.yml
.github/workflows/pages.yml
```

## Privacy
No login, ads, subscriptions, analytics, tracking SDKs or app-controlled network calls. Sound effects are synthesized on-device. See [PRIVACY.md](PRIVACY.md) for the speech-engine caveat.

MIT License — see [LICENSE](LICENSE).
