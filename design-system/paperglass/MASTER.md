# Design System Master File — Paperglass

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Paperglass<br>
**Category:** On-device document scanner (web PWA + Capacitor Android/iOS)<br>
**Design Dials:** Variance 4/10 (Balanced / Modern) | Motion 4/10 (Standard) | Density 3/10 (Spacious)

---

## Global Rules

### Source of truth

The live CSS custom properties in `css/styles.css` are the single source of truth. This file mirrors them and documents usage; if they drift, the CSS file wins.

### Color Palette

| Role | Light | Dark | CSS Variable |
|------|-------|------|--------------|
| Background | `#f8fafc` | `#0b1220` | `--bg` |
| Background soft | `#f1f5f9` | `#111b2c` | `--bg-soft` |
| Elevated surface | `#ffffff` | `#111c2e` | `--bg-elevated` |
| Surface / card | `#ffffff` | `#152238` | `--surface` |
| Surface 2 | `#f1f5f9` | `#1a2a42` | `--surface-2` |
| Surface 3 | `#e2e8f0` | `#263953` | `--surface-3` |
| Border | `#e2e8f0` | `#2b3d55` | `--border` |
| Border strong | `#cbd5e1` | `#405670` | `--border-strong` |
| Text | `#0f172a` | `#f8fafc` | `--text` |
| Text soft | `#1e293b` | `#dbe5f0` | `--text-soft` |
| Muted | `#475569` | `#b7c5d6` | `--muted` |
| Faint | `#526277` | `#9eafc3` | `--faint` |
| Accent (logo azure) | `#0874f5` | `#4aa3ff` | `--accent` |
| Accent hover | `#0563d3` | `#7bbdff` | `--accent-hover` |
| Accent soft | `#dcebff` | `rgba(74,163,255,0.18)` | `--accent-soft` |
| Accent soft 2 | `#eff6ff` | `rgba(74,163,255,0.10)` | `--accent-soft-2` |
| Accent ink | `#074cc4` | `#b3d8ff` | `--accent-ink` |
| On accent | `#ffffff` | `#0b1220` | `--accent-contrast` |
| Accent teal | `#00d39b` | `#00d39b` | `--accent-teal` |
| Accent cyan | `#00b9ec` | `#00b9ec` | `--accent-cyan` |
| Danger | `#b42318` | `#fda29b` | `--danger` |
| Danger soft | `#fee4e2` | `rgba(253,162,155,0.14)` | `--danger-soft` |

**Component-specific tokens**

| Role | Light / Dark | CSS Variable |
|------|--------------|--------------|
| Paper (canvas background) | `#ffffff` | `--paper` |
| Paper shadow | multi-layer | `--paper-shadow` |
| Stage glow | `rgba(8,116,245,0.08)` / `rgba(74,163,255,0.10)` | `--stage-glow` |
| Overlay / scrim | `rgba(15,23,42,0.48)` / `rgba(3,8,18,0.70)` | `--overlay` |
| Scrub (slider track) | `#cbd5e1` / `#33465f` | `--scrub` |
| Launch gradient start | `#071a30` | `--launch-gradient-start` |
| Launch gradient mid | `#073c70` | `--launch-gradient-mid` |
| Launch gradient end | `#0874ed` | `--launch-gradient-end` |
| Launch word | `#77edcf` | `--launch-word` |
| Camera stage background | `#0a0f0d` | `--camera-stage-bg` |

### Typography

- **Primary font:** Inter (`--font-sans`, `--font-display`)
- **Monospace:** Cascadia Code (`--font-mono`)
- **Arabic:** Noto Naskh Arabic / Dubai / Tahoma (`[lang="ar"] :root` override)
- **Base size:** 15px / line-height 1.5
- **Weights:** 400–700; headings use 600–650

### Spacing / Sizing

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 4px | Tight gaps |
| `--space-sm` | 8px | Icon gaps, inline spacing |
| `--space-md` | 16px | Standard padding |
| `--space-lg` | 24px | Section padding |
| `--space-xl` | 32px | Large gaps |
| `--topbar-h` | 66px (+ safe-area inset on mobile) | App header |
| `--sidebar-w` | 274px | Page list sidebar |
| `--inspector-w` | 306px | Enhance panel |

### Radius

| Token | Value |
|-------|-------|
| `--radius-sm` | 10px |
| `--radius-md` | 14px |
| `--radius-lg` | 20px |
| `--radius-xl` | 26px |

### Shadows

| Token | Value (light) |
|-------|---------------|
| `--shadow-xs` | `0 1px 2px rgba(15,23,42,0.05)` |
| `--shadow-sm` | `0 2px 8px rgba(15,23,42,0.06)` |
| `--shadow-md` | `0 12px 30px -14px rgba(15,23,42,0.2), 0 2px 8px rgba(15,23,42,0.05)` |
| `--shadow-lg` | `0 28px 64px -28px rgba(15,23,42,0.32), 0 5px 16px rgba(15,23,42,0.08)` |

### Breakpoints

Mobile-first. Major breakpoints:

| Name | Max-width | Behavior |
|------|-----------|----------|
| Phone | ≤ 768px | Stacked native-scanner layout, bottom sheets, thumb-zone actions |
| Tablet | 769px – 1099px | Collapsible side panels, two-column where space allows |
| Desktop | ≥ 1100px | Sidebar + canvas + inspector three-pane layout |

Avoid adding new one-off breakpoints. Existing legacy breakpoints are being consolidated toward this set.

---

## Component Specs

### Buttons

Use the existing classes; do not invent new button styles without updating this file.

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 38px;
  padding: 0 15px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 600;
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-contrast);
}

.btn-ghost {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-soft);
}
```

### Cards / surfaces

```css
.page-card,
.modal-card,
.info-card,
.drop-overlay-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}
```

### Inputs

```css
.select-wrap select,
.input-affix input {
  height: 36px;
  padding: 0 11px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: var(--surface);
  color: var(--text-soft);
  font-size: 12.5px;
}
```

---

## Style Guidelines

**Style:** Minimalism & Swiss Style, logo-driven accent.

**Keywords:** Clean, simple, spacious, functional, white space, high contrast, geometric, sans-serif, grid-based, essential.

**Best For:** Productivity tools, scanners, professional utilities.

### Motion

- Default easing: `cubic-bezier(0.2, 0.75, 0.25, 1)` (`--ease`)
- Standard transition: 150–250ms
- Animate only `transform` and `opacity` for 60fps on mobile
- Respect `prefers-reduced-motion`

---

## Anti-Patterns (Do NOT Use)

- ❌ Emojis as icons — use the SVG sprite
- ❌ Raw hex in components — use tokens
- ❌ Missing `cursor: pointer` on clickable elements
- ❌ Layout-shifting hovers
- ❌ Text contrast below 4.5:1
- ❌ Instant 0ms state changes
- ❌ Invisible focus states
- ❌ Disabled zoom (`user-scalable=no`)
- ❌ Physical `left`/`right` without RTL mirror

---

## Pre-Delivery Checklist

- [ ] All icons from the SVG sprite set
- [ ] `cursor: pointer` on all clickable elements
- [ ] Hover/focus states with smooth transitions
- [ ] Light + dark mode: text contrast 4.5:1 minimum
- [ ] Visible `:focus-visible` rings
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 360px, 768px, 1100px, 1440px
- [ ] No horizontal scroll on mobile
- [ ] RTL mirrors directional icons and uses logical properties
