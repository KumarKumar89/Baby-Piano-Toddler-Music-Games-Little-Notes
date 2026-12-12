# 🌈 Baby Piano & Toddler Music Games: Little Notes

**Little Notes** is a bright, gentle, offline-first baby piano and toddler music playground. Little learners can tap colourful rainbow keys, discover friendly animal faces, explore sounds and enjoy simple lullabies.

<p align="center">
  <img src="public/icons/app-icon.svg" alt="Little Notes app icon" width="112" />
</p>

[![Verify](https://github.com/KumarKumar89/Baby-Piano-Toddler-Music-Games-Little-Notes/actions/workflows/ci.yml/badge.svg)](https://github.com/KumarKumar89/Baby-Piano-Toddler-Music-Games-Little-Notes/actions/workflows/ci.yml)

## ✨ What is inside

- **Baby piano:** 1-key, 3-key and 7-key layouts, designed for small touch screens.
- **Multi-touch + glissando:** play several keys together and slide between notes.
- **Four sounds:** Marimba, soft piano, toy bells and playful animal-style tones, generated locally with Web Audio.
- **Lullabies:** Twinkle Twinkle and Old MacDonald, with glowing keys and a stop control.
- **Baby-proof controls:** hold a play-size button to switch layouts; hold the Parents button for three seconds and complete a simple arithmetic gate before opening settings.
- **Colourful responsive interface:** portrait and landscape layouts, large touch areas, reduced-motion support and desktop keyboard controls (A S D F G H J).
- **Offline-first PWA:** install from a supported browser; app files are cached after the first successful visit.
- **Optional native Android shell:** package the same web app with Capacitor.

## 🚀 Quick start

Requires Node.js 22.12 or later.

```bash
git clone https://github.com/KumarKumar89/Baby-Piano-Toddler-Music-Games-Little-Notes.git
cd Baby-Piano-Toddler-Music-Games-Little-Notes
npm install
npm run dev
```

For a production build:

```bash
npm run check
npm run build
npm run preview
```

## 📱 Android app

Capacitor 8 is used for the native Android wrapper. It supports Android API 24+ (Android 7+) and targets API 36, balancing older-device coverage with the current Google Play target-API requirement.

```bash
npm install
npm run build
npm run android:add       # Run once to create android/
npm run android:sync
npm run android:open
```

In Android Studio, run on an Android 7+ device or emulator. For Play distribution, generate a signed Android App Bundle (AAB), verify the app on real devices, and complete the Play Console declarations and review. Never commit keystore files or signing passwords.

**Compatibility note:** the native app supports Android 7.0 / API 24 and later. The PWA may work on older Android versions if the installed browser/WebView supports the required web APIs, but that is not guaranteed. Older devices should be tested individually.

## 🌍 GitHub Pages

The project uses relative asset paths, so it can be hosted from a GitHub Pages project subpath.

1. Open [Settings → Pages](https://github.com/KumarKumar89/Baby-Piano-Toddler-Music-Games-Little-Notes/settings/pages).
2. Set the build and deployment source to **GitHub Actions**.
3. Push to `main`, or run the **Deploy Pages** workflow manually.
4. Open the published Pages URL and install it from Chrome on Android.

The workflow builds the `dist/` directory and publishes it as a Pages artifact. GitHub Pages must be enabled in repository settings before deployment can complete.

## 🎨 Project layout

```text
.
├── index.html
├── src/
│   ├── main.js
│   └── styles.css
├── public/
│   ├── icons/app-icon.svg
│   ├── manifest.webmanifest
│   └── sw.js
├── .github/workflows/
│   ├── ci.yml
│   └── pages.yml
├── capacitor.config.ts
├── vite.config.js
├── package.json
├── Installation.md
└── PRIVACY.md
```

## 🔒 Privacy by design

No login, ads, analytics, tracking SDKs, in-app purchases or personal-data collection are included. Music is generated on-device. See [PRIVACY.md](PRIVACY.md).

This describes the current source code; it is not a legal certification. Review app-store and child-directed app policies before release.

## 🧪 Quality checks

```bash
npm run check
npm run build
```

GitHub Actions runs these checks on pushes and pull requests. The deployment workflow is separate and requires GitHub Pages to be enabled with **GitHub Actions** as the source.

## 🛠️ Technology

- Vite 8 for a fast production build.
- Vanilla JavaScript and CSS; no UI framework.
- Web Audio API for synthesized sounds.
- Capacitor 8 for optional Android packaging.
- Service Worker + Web App Manifest for PWA installation and offline shell caching.

## App identity

- **Product / store title:** Baby Piano & Toddler Music Games: Little Notes
- **Short app / launcher name:** Little Notes
- **Android application ID:** `com.kumarkumar89.littlenotes` (kept stable to preserve the existing Android app identity)

## License

MIT. See [LICENSE](LICENSE).
