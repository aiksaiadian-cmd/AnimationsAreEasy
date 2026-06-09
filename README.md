<div align="center">

# 🎭 AnimationsAreEasy

**14 pure CSS micro-animations · Zero JavaScript · Zero excuses**

<br>

<!-- Animated SVG: spinning card deck -->
<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @keyframes slide1 { 0%, 20% { transform: translateY(0); } 30% { transform: translateY(100px); } 31% { opacity: 0; } 32% { transform: translateY(-120px); opacity: 0; } 40% { transform: translateY(-120px); opacity: 1; } 50%, 100% { transform: translateY(0); } }
      @keyframes slide2 { 0%, 10% { transform: translateY(0); } 20% { transform: translateY(-90px); } 30% { transform: translateY(-90px); } 40% { transform: translateY(100px); } 41% { opacity: 0; } 42% { transform: translateY(-120px); opacity: 0; } 50% { transform: translateY(-120px); opacity: 1; } 60%, 100% { transform: translateY(0); } }
      @keyframes slide3 { 0%, 30% { transform: translateY(0); } 40% { transform: translateY(-90px); } 50% { transform: translateY(-90px); } 60% { transform: translateY(100px); } 61% { opacity: 0; } 62% { transform: translateY(-120px); opacity: 0; } 70% { transform: translateY(-120px); opacity: 1; } 80%, 100% { transform: translateY(0); } }
      @keyframes slide4 { 0%, 50% { transform: translateY(0); } 60% { transform: translateY(-90px); } 70% { transform: translateY(-90px); } 80% { transform: translateY(100px); } 81% { opacity: 0; } 82% { transform: translateY(-120px); opacity: 0; } 90% { transform: translateY(-120px); opacity: 1; } 100% { transform: translateY(0); } }
      .c1 { animation: slide1 4s ease-in-out infinite; }
      .c2 { animation: slide2 4s ease-in-out infinite; }
      .c3 { animation: slide3 4s ease-in-out infinite; }
      .c4 { animation: slide4 4s ease-in-out infinite; }
    </style>
  </defs>
  <rect x="10" y="10" width="100" height="100" rx="12" fill="#f0f0f5"/>
  <g class="c1"><rect x="25" y="20" width="70" height="84" rx="6" fill="#e8f0fe" stroke="#4361ee" stroke-width="2"/><text x="60" y="65" text-anchor="middle" font-size="20">🃏</text></g>
  <g class="c2"><rect x="25" y="20" width="70" height="84" rx="6" fill="#fce8e8" stroke="#e63946" stroke-width="2"/><text x="60" y="65" text-anchor="middle" font-size="20">🃏</text></g>
  <g class="c3"><rect x="25" y="20" width="70" height="84" rx="6" fill="#e8fce8" stroke="#2d6a4f" stroke-width="2"/><text x="60" y="65" text-anchor="middle" font-size="20">🃏</text></g>
  <g class="c4"><rect x="25" y="20" width="70" height="84" rx="6" fill="#fef3e2" stroke="#e07b39" stroke-width="2"/><text x="60" y="65" text-anchor="middle" font-size="20">🃏</text></g>
</svg>

<br>

[![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Pure CSS](https://img.shields.io/badge/pure-CSS-663399?logo=CSS Wizardry&logoColor=white)]()
[![No JS](https://img.shields.io/badge/JS-0%20lines-FFD700?logo=javascript&logoColor=black)]()
[![GitHub Pages](https://img.shields.io/badge/deploy-GitHub%20Pages-222222?logo=github)]()

</div>

---

## 🧠 The Idea

Complex UI interactions don't need JavaScript. Every animation in this library is 100% CSS — triggered by `:hover`, `:focus-visible`, or scroll-into-view (via a tiny Intersection Observer for mobile). The goal: **prove that elegant, production-quality micro-interactions live in your stylesheet, not your bundle.**

## 🎬 The 14 Animations

| # | Animation | What it does | How it triggers |
|---|-----------|-------------|-----------------|
| 1 | **Cursor Drag** | Cursor enters from bottom, grabs a card, drags it upward — loops while hovered | `:hover` / `:focus-visible` / scroll |
| 2 | **Card Deck** | 4 stacked cards cycle front-to-back — front card slides down off-deck and returns to bottom | `:hover` / `:focus-visible` / scroll |
| 3 | **Shake / Nudge** | Box shakes rapidly with decelerating amplitude — error feedback style | `:hover` / `:focus-visible` / scroll |
| 4 | **Emoji Spiral** | 8 emojis spiral outward from the center in a clockwise whirlpool, filling the container | `:hover` / `:focus-visible` / scroll |
| 5 | **Skeleton Shimmer** | Card skeleton + shimmer sweep effect — mimics loading placeholders | `:hover` / `:focus-visible` / scroll |
| 6 | **Floating / Bobbing** | Object floats up and down with a pulsing shadow — weightless hover feel | `:hover` / `:focus-visible` / scroll |
| 7 | **Typing Effect** | "Pure CSS." types out character by character, holds, deletes, repeats — classic typewriter | `:hover` / `:focus-visible` / scroll |
| 8 | **3D Card Flip** | Card flips 180° on Y axis revealing back face — realistic 3D perspective | `:hover` / `:focus-visible` / scroll |
| 9 | **Glow / Pulse Button** | Button radiates outward pulsing glow via box-shadow — call-to-action feel | `:hover` / `:focus-visible` / scroll |
| 10 | **Swipe Reveal** | Colored overlay slides right to reveal hidden text, then slides back — loops | `:hover` / `:focus-visible` / scroll |
| 11 | **Bounce / Elastic** | Ball drops from above, bounces with decreasing amplitude, settles — physics timing | `:hover` / `:focus-visible` / scroll |
| 12 | **Gradient Flow** | Preview background flows through a multi-stop gradient — smooth color animation | `:hover` / `:focus-visible` / scroll |
| 13 | **Pulse / Ripple** | Concentric rings expand outward from center with staggered delays — radar effect | `:hover` / `:focus-visible` / scroll |
| 14 | **Loading Spinner** | Ring rotates continuously with partial border — classic loading indicator | `:hover` / `:focus-visible` / scroll |

## ⚡ Rules of the Game

```
┌──────────────────────────────────────────────┐
│  ✅ Only transform · opacity · clip-path     │
│     (GPU-composited — no layout thrash)      │
│                                              │
│  ✅ Every animation loops infinitely          │
│     on hover — seamless start ↔ end          │
│                                              │
│  ✅ Triple-trigger: hover / focus-visible    │
│     / scroll-into-view (mobile)              │
│                                              │
│  ✅ prefers-reduced-motion respected          │
│     (snaps to final state, no motion)        │
│                                              │
│  ❌ No JavaScript animation logic              │
│     (JS = IntersectionObserver only)         │
│                                              │
│  ❌ No build tools, no frameworks,             │
│     no bundlers — raw HTML + CSS             │
└──────────────────────────────────────────────┘
```

## 🚀 Getting Started

```bash
# 1. Clone it
git clone https://github.com/aiksaiadian-cmd/AnimationsAreEasy.git

# 2. Open it
open index.html    # macOS
xdg-open index.html  # Linux
start index.html   # Windows

# That's it. No npm install, no build step.
```

Or just [open the GitHub Pages site](https://aiksaiadian-cmd.github.io/AnimationsAreEasy/) ✨

## 🏗️ Project Structure

```
AnimationsAreEasy/
├── index.html           ← 14 animation cells in responsive grid
├── styles.css           ← All animations, layout, a11y, reduced-motion
├── qa/
│   └── verify.mjs       ← Playwright-based verification suite
└── .github/workflows/
    └── deploy.yml       ← Auto-deploys to GitHub Pages on push
```

## 🔍 QA

The project includes a Playwright-based verification suite:

```bash
cd qa
npm install playwright
node verify.mjs
```

It checks:
- **All 14 animations** play on hover with correct `animation-name`
- **Console** has zero errors (including Phosphor icon CDN)
- **Reduced motion** disables all animations properly
- **Focus-visible** triggers animations for keyboard users
- **Grid layout** is correct at all responsive breakpoints

## 🎨 Design Decisions

| Decision | Why |
|----------|-----|
| **1:1 square previews** | Uniform grid, no layout shifting between cells |
| **Hover = play, unhover = reset** | Instant snap-back is intentional — feels responsive |
| **No `width`/`height`/`top`/`left` in keyframes** | Only GPU-composited properties — silky 60fps |
| **Phosphor icons** | Open-source, web-component CDN, 7000+ icons |
| **Single CSS file** | No preprocessors, no imports — one file, one purpose |
| **Light theme only** | Dark mode was scope-creep. Maybe v2. |

## 📜 License

MIT — use it, remix it, ship it.

<div align="center">
  
  <sub>Icons by <a href="https://phosphoricons.com">Phosphor</a> · Built with ❤️ and pure CSS</sub>
  
</div>
