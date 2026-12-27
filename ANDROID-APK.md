# AFRO KALODDO Android APK

The Android app wraps the repository's `index.html` using Capacitor.

- App label: **AFRO KALODDO**
- Application ID: `com.afrokaloddo.app`
- Version: `1.0.0`
- Build output: installable debug APK from GitHub Actions

## Build

Push a change to `main` affecting the web source or Android build files, or run **AFRO KALODDO Android APK** manually from GitHub Actions.

When the workflow succeeds, open the run and download the artifact named **AFRO-KALODDO-Android-APK**.

## Release status

The workflow currently produces a debug APK for device testing. A signed release APK/AAB for Play distribution requires a separately configured signing key and protected GitHub Actions secrets.

The AI analysis endpoint (`/api/analyze`) still requires a secure server-side backend. Do not put an API key in this public repository or inside the APK.
