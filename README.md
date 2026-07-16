# EMI Calculator Pro

A premium, **fully offline** EMI calculator for Android — built with React Native CLI + TypeScript.
No backend, no API, no login, no tracking. Every calculation runs on-device.

![platform](https://img.shields.io/badge/platform-Android-3ddc84) ![RN](https://img.shields.io/badge/React%20Native-0.76-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)

---

## ✨ Features

| Area | What you get |
|---|---|
| **Core EMI** | Reducing-balance EMI, total interest, total payable, interest share |
| **Loan presets** | Home / Car / Personal / Education / Business (auto-fill sample rates) |
| **Visuals** | Animated interest-share ring + principal-vs-interest donut (react-native-svg) |
| **Amortization** | Full month-by-month schedule with incremental reveal |
| **Bonus tools** | Prepayment, Loan Eligibility (FOIR), Processing Fee + GST, Loan Comparison |
| **History** | Recent calculations + favorites, persisted locally |
| **Sharing** | Share sheet + copy-to-clipboard |
| **Theming** | Light / Dark / System, persisted with AsyncStorage |
| **Currencies** | ₹ INR · $ USD · € EUR · £ GBP · AED (Indian & western digit grouping) |
| **UX** | Splash, onboarding carousel, gesture sliders, Reanimated transitions |

---

## 🧱 Tech Stack

- **React Native CLI** + **TypeScript** (strict)
- **React Navigation v7** (native-stack + bottom-tabs)
- **NativeWind v4** (Tailwind CSS) for styling
- **Reanimated 3** + **Gesture Handler 2** for animation & the slider
- **react-native-svg** for charts/rings
- **Zustand** (+ AsyncStorage persist) for state
- **react-native-vector-icons** (MaterialCommunityIcons)

---

## ✅ Prerequisites (Windows)

| Tool | Version |
|---|---|
| Node.js | ≥ 18 |
| JDK | 17 |
| Android Studio + SDK | Platform 34, Build-Tools 34/35 |
| Env vars | `ANDROID_HOME`, platform-tools on `PATH` |

Follow the official **"React Native CLI Quickstart → Android"** environment setup if you haven't already.

---

## 🚀 Getting Started

This repository is **ready to build** — the native **`android/`** project is
included and fully wired: launcher + adaptive + monochrome icons, the
vector-icons font, and the native splash screen. Application id:
**`com.akshar.emicalculatorpro`**. Just install and run:

### 1. Install dependencies

```powershell
npm install
```

### 2. Run the app

```powershell
# Terminal 1 — Metro bundler
npm run start

# Terminal 2 — build & install on a device / emulator
npm run android
```

That's it. If Tailwind classes ever look unstyled after adding new ones, reset
the Metro cache:

```powershell
npm run start:reset
```

> The icon and splash **assets are already applied** to `android/`. The sections
> below document how to *re-generate* them after a design change — you don't need
> to run them for a normal build.

---

## 📦 One-shot dependency install (if starting fresh)

```powershell
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs `
  react-native-screens react-native-safe-area-context `
  react-native-reanimated react-native-gesture-handler `
  react-native-svg react-native-vector-icons react-native-bootsplash `
  nativewind zustand `
  @react-native-async-storage/async-storage @react-native-clipboard/clipboard

npm install -D tailwindcss@3 babel-plugin-module-resolver @types/react-native-vector-icons
```

---

## 🎨 App Icons

A full launcher icon set is pre-generated under **`launcher-icons/`** — adaptive
(API 26+), legacy square + round (API 24–25), a **monochrome** layer for
Android 13+ themed icons, and a 512px Play Store icon.

These are **already applied** to `android/app/src/main/res/`. To re-generate
after a design tweak, run `python launcher-icons/generate_icons.py`, then copy
the refreshed set back in:

```powershell
Copy-Item -Recurse -Force .\launcher-icons\res\* .\android\app\src\main\res\
```

| Layer | File | Used by |
|---|---|---|
| Adaptive | `mipmap-anydpi-v26/ic_launcher.xml` + `ic_launcher_round.xml` | Android 8.0+ |
| Background | `drawable/ic_launcher_background.xml` (gradient vector) | Adaptive bg |
| Foreground | `mipmap-*/ic_launcher_foreground.png` | Adaptive fg |
| Monochrome | `mipmap-*/ic_launcher_monochrome.png` | Themed icons (13+) |
| Legacy | `mipmap-*/ic_launcher.png` + `ic_launcher_round.png` | Android 7.x |

---

## 🌅 Native Splash Screen

The app uses **react-native-bootsplash** so the cold-start shows the brand badge
instantly (no white flash) and cross-fades into the animated JS splash. This is
**fully wired already**:

- `SplashScreen` calls `hideBootSplash()` on mount ([src/services/bootsplash.ts](src/services/bootsplash.ts)).
- `MainActivity.kt` calls `RNBootSplash.init(this, R.style.BootTheme)`.
- The launch activity uses `@style/BootTheme`; splash drawables + `values/colors.xml`
  (light `#F8FAFC`) + `values-night/colors.xml` (dark `#0B1120`) are in place, so
  the splash respects the device's light/dark setting.

To re-generate after a logo change: `python bootsplash/generate_logo.py`, then

```powershell
npx react-native-bootsplash generate bootsplash/logo.png --background=F8FAFC --logo-width=180 --platforms=android
```

*(The `--dark-background` flag needs a paid bootsplash license, so the dark color
is supplied instead via `values-night/colors.xml` — no license required.)*

---

## 🏗️ Release Build (APK)

```powershell
npm run build:android
# Output: android/app/build/outputs/apk/release/app-release.apk
```

For a signed Play Store bundle, configure a keystore in `android/app` and run `gradlew.bat bundleRelease`.

---

## 📁 Project Structure

```
src/
├─ assets/            # fonts / images / icons (placeholders — app uses vector icons)
├─ components/        # 20+ reusable UI components (AppButton, AppCard, charts, ...)
├─ constants/         # colors, fonts, spacing, theme, strings
├─ context/           # ThemeContext (light/dark/system)
├─ data/              # loan presets, currencies, libraries
├─ hooks/             # useCurrency, useEMICalculator, useMounted
├─ navigation/        # RootNavigator, TabNavigator, param types
├─ screens/           # Home, Result, Settings, Privacy, About, Tools, History, + 4 calculators
├─ services/          # shareService (share / copy / toast)
├─ store/             # Zustand stores (settings + history), AsyncStorage persisted
├─ styles/            # style mixins (withAlpha)
├─ types/             # shared domain types
└─ utils/             # emiCalculator, formatter, validation
```

---

## 🧮 EMI Formula

Standard reducing-balance formula:

```
        P × R × (1 + R)^N
EMI = ─────────────────────
          (1 + R)^N − 1
```

- **P** = principal (loan amount)
- **R** = monthly interest rate = `annualRate / 12 / 100`
- **N** = tenure in months

When the rate is `0`, the loan is split evenly (`EMI = P / N`). The final amortization instalment is trimmed so the closing balance lands exactly at zero.

---

## 🔒 Privacy

All maths runs on-device. No network calls, no analytics, no accounts. Only theme + currency preferences are stored locally via AsyncStorage. See the in-app **Privacy Policy** screen.

---

## 👤 Author

**Bhavik** · Built with React Native. Made with ♥ in India.
