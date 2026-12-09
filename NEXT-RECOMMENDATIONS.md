# Paperglass — Next Recommendations

Prioritized follow-ups after the second UI/UX pass.

## 1. Performance & responsiveness

- **Move heavy scan/render work off the main thread.** Wrap `js/scanner.js` rendering in a Web Worker; for image decoding consider `OffscreenCanvas` where supported. This removes frame drops during auto-crop and export.
- **Add a live edge-detection overlay** in the camera view so users can align the page before capture.
- **Implement auto-capture** when the page is steady, well-lit, and the quadrilateral is large enough.

## 2. Features

- **OCR / text extraction.** Run on-device OCR (e.g., Tesseract.js or a native MLKit plugin) and expose a copy/export text action.
- **Batch import UX.** Allow multi-select from the device gallery and show a progress indicator while pages are being processed.
- **Document folders / sessions.** Let users save, rename, and reopen previous scan sessions from IndexedDB.

## 3. Quality assurance

- **Visual regression tests.** Store Playwright screenshots as baselines and fail CI on unintended pixel changes. A reference script already exists in the project history.
- **Linting & formatting.** Add ESLint + Prettier (or Biome) and run them in CI to catch unused variables, brace balance, and i18n key drift.
- **Accessibility audit.** Run axe-core or Lighthouse on every route and fix any remaining color-contrast or focus-order issues.
- **Unit tests for UI helpers.** Test `formatBytes`, `currentDateName`, `sanitizeName`, `quadIsConvex`, and i18n interpolation.

## 4. Native builds

- **Android build verification.** Install Android Studio / command-line tools, set `ANDROID_HOME`, and run `npm run build:android` on a Windows or Linux CI runner.
- **iOS build verification.** Run `npm run build:ios` on macOS with Xcode; add a CI step if a Mac runner is available.
- **Capacitor camera integration.** Replace the file-input fallback on native builds with `@capacitor/camera` for full-resolution captures and proper orientation handling.

## 5. Design-system hygiene

- **Token lint rule.** Add a stylelint rule that rejects raw hex values in component CSS and enforces the variables documented in `design-system/paperglass/MASTER.md`.
- **Component inventory.** Document the remaining custom components (tool buttons, segmented controls, value pills) with usage examples.
- **RTL checklist.** Maintain a per-component RTL note so future components do not introduce physical `left`/`right` without mirror equivalents.
