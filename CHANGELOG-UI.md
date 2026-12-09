# Paperglass — Second-Pass UI/UX Refinement Changelog

> Scope: UI/UX layer only (`index.html`, `css/styles.css`, `js/app.js` UI code, `js/i18n.js`, `icons`, `sw.js`, `design-system/paperglass/MASTER.md`).<br>
> Algorithm files (`js/scanner.js`, `js/pdf.js`, `js/zip.js`, `js/db.js`) were **not** modified.

## Mobile page tiles & smoother enhancement preview

- Mobile page tiles no longer stretch to the full bottom-sheet height; thumbnails render in compact square frames while keeping document images undistorted.
- Preset changes cross-fade from the previous preview; slider adjustments repaint on the next animation frame at a device-sized preview resolution, then return to full resolution on release. Reduced-motion settings skip the preset fade.

**Files:** `index.html`, `css/styles.css`, `js/app.js`

---

## Header restyle (post-checkpoint)

- Converted the full-width top bar into a floating rounded card with margin, border, and subtle shadow, matching the provided reference.
- Hid the center status meta on the header for a cleaner look.
- Styled the language and theme controls as contained surface buttons; language switcher now shows `EN` / `AR`.
- Removed the desktop-only “Add photos” button from the header (import remains available via the sidebar and mobile toolbar).

## Mobile header / drawer-style layout

- Reworked the compact mobile/tablet header (≤1100px) into an edge-to-edge, 64px bar with safe-area inset, hairline divider, and subtle elevation.
- The full existing PaperGlass logo assets are used on mobile: Arabic `logo-ar.svg` on the right in RTL, English `logo-en.svg` on the left in LTR, with the localized subtitle beneath. Dark variants keep the wordmark legible in dark mode.
- Header placement now mirrors with the selected language: brand and actions exchange sides, and the narrow overflow menu mirrors its anchor.
- Export, language, and theme actions sit opposite the brand with 48px icon-only targets. At 360px and below, language and theme move to the existing overflow menu while export stays visible.
- Desktop header keeps its existing wordmark and inline actions.
- Bumped the service-worker cache to `paperglass-v12` to refresh the corrected header assets.

**Files:** `index.html`, `css/styles.css`, `js/i18n.js`, `sw.js`, `icons/logo-ar-dark.svg`, `icons/logo-en-dark.svg`

---

## Verification summary

- Ran `npm start` (server was already listening on `http://localhost:4173`).
- Automated Playwright checks across **360 / 390 / 768 / 1100 / 1440 px**, **light / dark**, and **EN / AR**.
- Full desktop flow tested: import → auto-crop → manual crop (with loupe) → filter preset → brightness adjust → page switch → PDF export → Escape-close modal.
- Mobile flow tested: import → bottom toolbar → inspector bottom sheet → sidebar bottom sheet → crop mode → crop-actions footer.
- No `pageerror` or `console.error` events were observed during the automated run.
- Screenshots and the machine-readable report are in `verify-screenshots/`.

---

## Problem 1 — Viewport zoom lock & double-tap delay

- Removed `maximum-scale=1, user-scalable=no` from the viewport meta tag so users can pinch-zoom when needed.
- Added `touch-action: manipulation` to buttons, links, icon buttons, tool buttons, presets, crop handles, ranges, segmented controls, cards, and the drag handle to eliminate the 300 ms double-tap delay.

**Files:** `index.html`, `css/styles.css`

---

## Problem 2 — Touch targets, crop handles & range thumbs

- Crop handles now have a **44 × 44 px** invisible hit area while keeping the visible dot at 22 px; visual scaling and drag glow are preserved.
- Range slider thumbs enlarged to **44 × 44 px** with a radial gradient so they are easy to grab on small screens.
- Preset checkmark hit area expanded to **44 × 44 px**.
- Added a circular **crop loupe** that follows the dragged corner and shows a 2.5× zoom of the underlying preview canvas.

**Files:** `css/styles.css`, `index.html`, `js/app.js`

---

## Problem 3 & 4 — Color tokens & design-system alignment

- Re-aligned the accent family with the logo/azure palette: `--accent: #0874f5` (light), `#4aa3ff` (dark).
- Moved remaining hardcoded colors into tokens: paper shadow, launch gradient, camera stage background, filter swatches, sheet lines, and more.
- Added component-specific tokens (`--paper`, `--paper-shadow`, `--camera-stage-bg`, `--swatch-*`, `--sheet-line`, `--launch-*`).
- Updated `design-system/paperglass/MASTER.md` so it now mirrors the short CSS-variable names used in the app and is the documented source of truth.

**Files:** `css/styles.css`, `design-system/paperglass/MASTER.md`

---

## Problem 5 — Thumbnail placeholders

- Page-list thumbnails now render a shimmer skeleton while loading and a small error icon if the image fails.
- `renderPageList` and `updateActiveCard` bind `load`/`error` events to toggle `.is-loaded` / `.is-error` states.

**Files:** `css/styles.css`, `js/app.js`

---

## Problem 6 — Granular camera error messages

- Added `cameraErrorKey()` to map `getUserMedia` error names to specific keys.
- Added EN and AR strings for permission denial, no camera, camera in use, hardware failure, and insecure context.
- Legacy `camera.unavailable` string is kept as a fallback.

**Files:** `js/app.js`, `js/i18n.js`

---

## Problem 7 — Consolidate duplicated add/delete controls

- Introduced `triggerPrimaryAdd()` so `#headerAdd` and `#mobileAdd` share the same import/camera decision logic.
- Introduced `deleteActivePage()` so `#deletePageBtn` and `#deleteCurrentBtn` share deletion behavior without renaming DOM IDs (which are tightly coupled elsewhere in `js/app.js`).

**Files:** `js/app.js`

---

## Problem 8 — Modal accessibility

- Implemented a shared focus trap (`getFocusables`, `trapFocus`) and `Escape` close for all modals.
- Modals now return focus to the triggering element on close.
- Added a `modal-open` body class for scroll locking.

**Files:** `js/app.js`, `css/styles.css`

---

## Problem 9 — Keyboard & ARIA improvements

- Crop handles can be moved with arrow keys (±0.003 per key, ±0.012 with Shift).
- Toasts now have `role="alert"`/`role="status"` and `aria-live="assertive"`/`"polite"`.
- Improved focus management on modal open and other interactive controls.

**Files:** `js/app.js`, `css/styles.css`

---

## Problem 10 — Breakpoint consolidation

- Reduced one-off breakpoints:
  - `360 / 390 / 420 / 560 px` merged into a single `480 px` breakpoint.
  - `640 px` merged into `768 px`.
- Kept the existing `900 px` and `1180 px` breakpoints in place for safety.

**Files:** `css/styles.css`

---

## Step 2 — Mobile-first scanner UX

- Added a fixed **mobile bottom toolbar** (`#mobileEditorBar`) with Crop, Enhance, Pages, and Export actions.
- Converted the inspector, sidebar, and export modal to **bottom sheets** on small screens with a drag-handle affordance and safe-area padding.
- Preset grid becomes a horizontal, snap-scrolling thumbnail strip on mobile.
- Added press-and-hold **compare original** on the preview canvas (`startCompare` / `endCompare`).
- Added overscroll-behavior, safe-area, and tap-highlight CSS for a more native feel.

**Files:** `index.html`, `css/styles.css`, `js/app.js`, `js/i18n.js`

---

## Step 3 — Offline status & RTL polish

- Added `online`/`offline` event listeners with non-blocking toasts in EN and AR.
- Strengthened RTL rules for mobile sheets, page list, and directional icons.
- Ensured dark-mode coverage for the new component tokens.

**Files:** `js/app.js`, `js/i18n.js`, `css/styles.css`

---

## Step 4 — Service-worker cache bump

- Bumped `CACHE_VERSION` from `paperglass-v8` to `paperglass-v9` so returning users receive the updated assets.

**Files:** `sw.js`

---

## Known limitations

- **Android APK** and **iOS builds** could not be produced on this Windows machine (`ANDROID_HOME` is missing and Xcode/macOS is unavailable). Capacitor sync was not attempted because the SDKs are not installed.
- Full manual device testing (camera focus, haptic feedback, safe-area insets on real phones) was not possible in this environment.
