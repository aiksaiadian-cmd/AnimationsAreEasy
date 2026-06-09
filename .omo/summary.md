# Anchored Summary — CSS Animation Library

## Goal
- Build a single-page CSS animation library homepage showcasing hover-triggered micro-animations in a responsive grid to prove complex interactions can be done in pure CSS without JS animation libraries.

## Constraints & Preferences
- Pure HTML/CSS/JS — no frameworks, no build tools
- Play on hover (desktop), auto-play on scroll-into-view (mobile via Intersection Observer, threshold 0.5)
- Trigger also via `:focus-visible` for keyboard users
- Hover-end: reset instantly; all animations snap back
- 14 animation examples (was 13), uniform 1:1 square cells
- Manual grid breakpoints: 1 col ≤480, 2 col ≤768, 3 col ≤1024, 4 col >1024
- Library name: "AnimationsAreEasy"
- Minimal/clean design: light bg (#fafafa), dark text (#1a1a2e), accent (#4361ee)
- Phosphor icon library via unpkg CDN (@phosphor-icons/web@2.1.1), credited in footer per MIT license
- Only GPU-composited properties in keyframes (transform, opacity, clip-path, box-shadow, background-position)
- `prefers-reduced-motion`: animations disabled via `animation-duration: 0.01ms !important` (preserves end state)
- Zero JS animation logic (JS only for IntersectionObserver class toggle)
- Agent visual QA with Playwright screenshots

## Progress
### Done (Original v1)
- `index.html` (initial 143 lines): skeleton with header, responsive grid of 13 figure cells, footer with Phosphor credit, IntersectionObserver inline script
- `styles.css` (initial 843 lines): base reset, custom properties, typography, 4-breakpoint grid, cell cards, footer styles, all 13 animation definitions, prefers-reduced-motion media query, focus-visible outline styles
- All 13 animations (Cursor Drag, Pulse/Ripple, Shake/Nudge, Loading Spinner, Skeleton Shimmer, Floating/Bobbing, Morphing Shape, Typing Effect, 3D Card Flip, Glow/Pulse Button, Swipe Reveal, Bounce/Elastic, Gradient Flow)
- Three trigger variants per animation: `:hover`, `.is-visible` (IntersectionObserver on touch devices), `:focus-visible` (keyboard Tab navigation)
- `@media (prefers-reduced-motion: reduce)` at end of styles.css using `0.01ms` approach

### Done (css-animations-fixes v2)
- **Cursor-drag rewrite**: Blue `.drag-target` removed, replaced with horizontal `.drag-card`. Cursor enters from bottom, grab hand appears, card dragged upward in infinite 3s loop. **Gap fix**: pointer and grab both at `bottom: 42%` — no visual jump between states. Triple-trigger maintained.
- **Card Deck animation** (position 2): 4 stacked cards (3s cycle) with staggered negative `animation-delay`. **Rewrite**: front card slides down to back of deck via `translateY` (no opacity). Each card: front at `translateY(-5px)` z-index 10 → slides down to `translateY(25px)` → drops to z-index 1 behind deck. Colors: blue/red/green/orange. Icons: squares-four/diamond/heart-straight/spade.
- **Pulse-ripple moved** to position 14 (end of grid), HTML+CSS unchanged.
- **All `forwards` → `infinite`**: 0 remaining `forwards` declarations across all 14 animations.
- **Bounce-elastic**: Seamless loop — ball starts at `translateY(0)`, bounces to -40px, returns to rest by 50%, stays at rest until 100%. No visible snap.
- **Swipe-reveal**: Smooth 3s loop — mask slides right (reveal) 0-30%, holds 30-45%, slides left (hide) 45-75%, holds 75-100%.
- **Typing effect**: 6s loop with `steps(18)` — types "Pure CSS." in 2s, holds 1s, deletes in 2s, holds empty 1s. Cursor blinks continuously (`infinite`).
- **Header**: Updated from "13" to "14 pure CSS micro-animations."
- **Grid**: 14 cells total, all verified via Playwright (19 screenshots).

### In Progress
- (none)

### Blocked
- (none)

## Key Decisions (css-animations-fixes)
- Bounce-elastic: Seamless loop (rest → bounce → rest) rather than snap or one-shot
- Swipe-reveal: Smooth slide-back (not snap-back)
- Typing: Relaxed 6s cycle (2s type / 1s hold / 2s delete / 1s hold)
- Hover-end snap-back: Accepted (animations snap to initial CSS state when hover/trigger ends)
- Card deck: 10px offset, 3s cycle, 4 colored cards with staggered negative delay
- Cursor-drag card icon: `ph-dots-six-vertical`

## Key Decisions (original v1)
- Card Flip uses CSS `transition` (not `@keyframes`) for the rotateY — by design for smooth flip
- Skeleton Shimmer uses `::after` pseudo-element with `background-position` animation for the shimmer sweep
- Morphing Shape uses `clip-path: polygon()` morphing with intermediate stops for circle→square→triangle
- Loading Spinner uses `border-top-color: transparent` trick for the partial ring effect
- prefers-reduced-motion uses `animation-duration: 0.01ms` rather than `animation: none` to preserve elements in their final animated state (modern a11y best practice)
- IntersectionObserver guards on `(hover: none)` media query — desktop keeps hover-only trigger
- `.cell:focus:not(:focus-visible) { outline: none }` prevents focus ring on mouse click

## Next Steps
- (none — project is complete)

## Critical Context
- All animation selectors use `.cell[data-animation="name"]:hover .element, .cell[data-animation="name"].is-visible .element, .cell[data-animation="name"]:focus-visible .element` pattern
- Only GPU-composited properties used in keyframes (transform, opacity)
- No `drag-target` elements or CSS anywhere
- No `forwards` animation declarations remain
- All 14 cells verified via Playwright screenshots
- Keyboard (focus-visible) and reduced-motion verified

## Relevant Files
- `index.html` — 14 cells, card-deck at position 2, pulse-ripple at 14, header says "14"
- `styles.css` — 7 new/rewritten keyframe blocks, card-deck section, no forwards
- `.omo/plans/css-animations-fixes.md` — all 10 tasks [x]
- `.omo/plans/css-animations-library.md` — all 22 tasks [x] (original plan)
- `.omo/evidence/final-qa/` — 43 evidence files (screenshots, console report)
