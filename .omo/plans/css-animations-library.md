# AnimationsAreEasy — CSS Animation Library Homepage

## TL;DR

> **Quick Summary**: Build a single-page CSS animation library showcase with 13 hover-triggered micro-animations in a responsive grid, proving complex interactions can be done in pure CSS.
>
> **Deliverables**:
> - `index.html` — Single-page homepage with responsive CSS Grid layout
> - `styles.css` — All 13 animation definitions, grid layout, typography
> - 13 animation examples, each playable on hover (desktop) and scroll-into-view (mobile)
>
> **Estimated Effort**: Medium
> **Parallel Execution**: YES — 3 waves + final verification wave
> **Critical Path**: Foundation → Animations → JS/Polish → QA

---

## Context

### Original Request
> "I want to create a library of CSS animations. Homepage with table grid, each cell has different animation example with title. First example: cursor moving in frame, turning into grabbing hand, dragging up, fading away."

### Interview Summary
**Key Decisions**:
- **Tech Stack**: Pure HTML/CSS/JS — no frameworks, no build tools
- **Trigger**: Play on hover (desktop), auto-play on scroll-into-view (mobile via Intersection Observer)
- **Hover-end**: Reset instantly — animation snaps back when hover ends
- **Scale**: 13 animation examples
- **Grid**: Manual breakpoints — 1 col (≤480px), 2 col (≤768px), 3 col (≤1024px), 4 col (>1024px)
- **Cell size**: 1:1 square aspect ratio, all uniform, first animation same size as others
- **Design**: Minimal/clean, light background with dark accents
- **Icons**: Phosphor icon library (CDN), credited at footer
- **Library name**: "AnimationsAreEasy"
- **Verification**: Agent visual QA with Playwright (screenshots, no unit tests)

### Metis Review
**Key Gaps Addressed**:
- Touch device interaction (solved: Intersection Observer for scroll-into-view auto-play)
- GPU-composited properties mandate (enforced: only `transform`, `opacity`, `clip-path` in animations)
- `prefers-reduced-motion` support (required for accessibility)
- `:focus-visible` triggers for keyboard users (required)
- Phosphor CDN failure fallback (graceful fallback to styled empty icons)
- Morphing Shape: clip-path polygon approach (not border-radius morphing)
- No JS animation logic — JS only for scroll detection

---

## Work Objectives

### Core Objective
Build a single-page homepage (`index.html` + `styles.css`) showcasing 13 different CSS micro-animations in a responsive grid, playable on hover and scroll-into-view, proving that complex interaction effects can be achieved with pure CSS.

### Concrete Deliverables
- `index.html` — Complete page with header, grid of 13 animation cells, and footer crediting Phosphor icons
- `styles.css` — All CSS including reset, grid layout, responsive breakpoints, 13 animation keyframes, accessibility overrides

### Definition of Done
- [x] All 13 animations play correctly on hover and reset on hover-end
- [x] Mobile: animations auto-play when cell scrolls into view (IntersectionObserver)
- [x] Responsive grid: 1/2/3/4 columns at specified breakpoints — no overflow
- [x] `prefers-reduced-motion`: animations disabled via 0.01ms approach
- [x] `:focus-visible`: keyboard users can trigger animations
- [x] No console errors from page or Phosphor CDN
- [x] Phosphor icons credited in footer per license

### Must Have
- All 13 animations implemented and playable
- Responsive grid layout with defined breakpoints
- Touch interaction via scroll-into-view detection
- Keyboard accessibility via `:focus-visible`
- `prefers-reduced-motion` media query support
- Phosphor icon credit in page footer
- Zero JS animation logic (JS only for scroll detection)

### Must NOT Have (Guardrails)
- NO JavaScript animation libraries (GSAP, Anime.js, etc.)
- NO build tools, preprocessors, or bundlers
- NO code preview / "View Source" panels
- NO interactive speed controls or playground editors
- NO dark mode toggle (light theme only)
- NO grid entrance animations (only cell content animates on hover)
- NO analytics, tracking, or ads
- NO `width`/`height`/`top`/`left`/`margin`/`padding` in animation keyframes (use `transform`, `opacity`, `clip-path` only)
- NO more than one variant per animation type

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** — ALL verification is agent-executed via Playwright. No exceptions.

### Test Decision
- **Infrastructure exists**: NO
- **Automated tests**: None (no unit tests needed for static HTML/CSS page)
- **Framework**: N/A
- **Verification method**: Playwright agent visual QA

### QA Policy
Every task MUST include agent-executed QA scenarios (see TODO template below).
Evidence saved to `.omo/evidence/task-{N}-{scenario-slug}.{ext}`.

- **UI Verification**: Playwright — Open page, hover cells, assert animation CSS properties, take screenshots
- **Responsive**: Playwright viewport resizing — 375px, 768px, 1024px, 1440px
- **Accessibility**: Playwright `emulateMedia({ prefersReducedMotion: 'reduce' })` — verify no animations play
- **Console**: Playwright `page.on('console')` — expect 0 errors, 0 warnings

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Foundation — parallel):
├── Task 1: Create index.html skeleton [quick]
└── Task 2: Create styles.css base [quick]

Wave 2 (Animations — sequential edits to styles.css):
├── Task 3: Cursor Drag animation [visual-engineering]
├── Task 4: Pulse / Ripple animation [visual-engineering]
├── Task 5: Shake / Nudge animation [visual-engineering]
├── Task 6: Loading Spinner animation [visual-engineering]
├── Task 7: Skeleton Shimmer animation [visual-engineering]
├── Task 8: Floating / Bobbing animation [visual-engineering]
├── Task 9: Morphing Shape animation [visual-engineering]
├── Task 10: Typing Effect animation [visual-engineering]
├── Task 11: 3D Card Flip animation [visual-engineering]
├── Task 12: Glow / Pulse Button animation [visual-engineering]
├── Task 13: Swipe Reveal animation [visual-engineering]
├── Task 14: Bounce / Elastic animation [visual-engineering]
└── Task 15: Gradient Flow animation [visual-engineering]

Wave 3 (Interaction + Polish — parallel-ish):
├── Task 16: Intersection Observer for scroll-trigger [unspecified-low]
├── Task 17: Accessibility + reduced-motion + focus [unspecified-high]
└── Task 18: Footer polish + final cross-check [quick]

Wave FINAL (4 parallel reviews → user okay):
├── Task F1: Plan compliance audit (oracle)
├── Task F2: Visual QA — Playwright verify all 13 animations [unspecified-high + playwright skill]
├── Task F3: Responsive + accessibility audit [unspecified-high + playwright skill]
└── Task F4: Console, edge cases, final polish [unspecified-high]
-> Present results -> Get explicit user okay

Critical Path: Task 1 → Task 2 → Tasks 3-15 → Task 16-18 → F1-F4 → user okay
Parallel Speedup: Moderate (Wave 1 fully parallel, Wave 2 sequential due to single-file constraint)
Max Concurrent: 2 (Wave 1)
```

### Dependency Matrix
- **1**: — 2
- **2**: 1 — 3-15
- **3-15**: 2 — 16 (all 13 must complete before interaction layer)
- **16**: 3-15 — 17
- **17**: 16 — 18
- **18**: 17 — F1-F4
- **F1-F4**: 18 — user okay

---

## TODOs

### Wave 1: Foundation

- [x] 1. **Create `index.html` skeleton**

  **What to do**:
  - Create `index.html` with HTML5 doctype, `<meta charset="UTF-8">`, viewport meta for responsiveness
  - Set `<title>AnimationsAreEasy — CSS Micro-Animation Library</title>`
  - Load Phosphor Icons via CDN: `<script src="https://unpkg.com/@phosphor-icons/web@2.1.1"></script>`
  - Link `styles.css`
  - Create page structure:
    - **Header**: Library name "AnimationsAreEasy" + tagline ("13 pure CSS micro-animations. No JS. No excuses.")
    - **Grid container**: `<section class="grid">` with 13 `<figure class="cell" data-animation="...">` elements
    - **Footer**: "Built with pure CSS. Icons by Phosphor (phosphoricons.com)."
  - Each `.cell` must contain:
    - `<div class="preview">` — the animation frame (1:1 square aspect ratio)
    - `<figcaption>` — animation title
  - Each cell must have `data-animation` attribute for easy targeting:
    - `cursor-drag`, `pulse-ripple`, `shake-nudge`, `loading-spinner`, `skeleton-shimmer`, `floating-bobbing`, `morphing-shape`, `typing-effect`, `card-flip`, `glow-button`, `swipe-reveal`, `bounce-elastic`, `gradient-flow`
  - Add `.preview` placeholder divs inside each cell with appropriate inner elements for each animation type (e.g., cursor-drag needs `.pointer-icon` and `.grab-icon` divs with phosphor icon classes; pulse-ripple needs `.ripple-ring` divs; etc.)
  - Include fallback content for screen readers and when icons fail to load

  **Must NOT do**:
  - Do NOT add any inline CSS or `<style>` blocks — all CSS goes in `styles.css`
  - Do NOT add any JS animation logic
  - Do NOT add analytics, tracking, or extra scripts

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Straightforward HTML creation, no logic, minimal decisions
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Task 2, but HTML needs cells first before CSS can target them — so Task 1 must come first)
  - **Parallel Group**: Wave 1 (standalone, blocks Task 2)
  - **Blocks**: Task 2
  - **Blocked By**: None

  **References**:
  - Phosphor Icons web component: `https://unpkg.com/@phosphor-icons/web@2.1.1` — provides `<i class="ph ph-cursor"></i>` syntax
  - Phosphor icon names to use:
    - Cursor Drag: `ph-cursor`, `ph-hand-grabbing`
    - Loading Spinner: `ph-circle-notch` or `ph-spinner`
    - Floating/Bobbing: `ph-airplane` or `ph-circle`
    - Glow Button: `ph-bell` or `ph-star`
    - Gradient Flow: `ph-sun` or `ph-palette`

  **Acceptance Criteria**:

  **QA Scenarios (MANDATORY)**:
  ```
  Scenario: HTML page loads with correct structure
    Tool: Playwright
    Preconditions: File exists at /home/aik/css-animations/index.html
    Steps:
      1. Navigate to file:///home/aik/css-animations/index.html
      2. Check page title equals "AnimationsAreEasy — CSS Micro-Animation Library"
      3. Count .cell elements — expect 13
      4. Verify each cell has data-animation attribute
      5. Verify Phosphor script tag is present in <head>
      6. Verify stylesheet link to styles.css is present
    Expected Result: Page loads, 13 cells present, all have data-animation attributes
    Evidence: .omo/evidence/task-1-html-structure.txt

  Scenario: All 13 titles are present
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Check text content of each figcaption
      2. Verify titles: "Cursor Drag", "Pulse / Ripple", "Shake / Nudge", "Loading Spinner", "Skeleton Shimmer", "Floating / Bobbing", "Morphing Shape", "Typing Effect", "3D Card Flip", "Glow / Pulse Button", "Swipe Reveal", "Bounce / Elastic", "Gradient Flow"
    Expected Result: All 13 unique titles present
    Evidence: .omo/evidence/task-1-titles.txt
  ```

  **Commit**: NO (groups with Task 2)

- [x] 2. **Create `styles.css` base**

  **What to do**:
  - Create `styles.css` with:
    - **CSS Reset**: box-sizing border-box, margin 0, font-family system stack
    - **CSS Custom Properties**:
      - `--bg: #fafafa` (light background)
      - `--text: #1a1a2e` (dark text)
      - `--cell-bg: #ffffff` (card bg)
      - `--cell-border: #e0e0e0` (subtle border)
      - `--accent: #4361ee` (accent color)
      - `--preview-bg: #f0f0f5`
      - `--radius: 12px`
    - **Typography**: System font stack, centered titles, proper spacing
    - **Header**: Large title, tagline below, centered, padding
    - **Grid Layout**:
      - Display: grid
      - Gap: 1.5rem
      - Padding: 2rem
      - Max-width: 1400px, centered
      - **Breakpoints**:
        - Default (≤480px): 1 column, `grid-template-columns: 1fr`
        - min-width 481px: 2 columns
        - min-width 769px: 3 columns
        - min-width 1025px: 4 columns
    - **Cell (.cell)**:
      - Background: var(--cell-bg)
      - Border: 1px solid var(--cell-border)
      - Border-radius: var(--radius)
      - Overflow: hidden
      - Box-shadow: subtle shadow
      - Transition: box-shadow 0.3s
      - On hover: elevated shadow, slight translateY(-2px)
    - **Preview frame (.preview)**:
      - Aspect-ratio: 1/1
      - Background: var(--preview-bg)
      - Display: flex, align-items center, justify-content center
      - Position: relative (for absolute-positioned animated elements)
      - Overflow: hidden
    - **Figcaption**: padding, font-size: 0.9rem, text-align center
    - **Footer**: padding, border-top, text-align center, color light

  **Must NOT do**:
  - Do NOT define any animation keyframes yet (those go in Tasks 3-15)
  - Do NOT add `@media print` or complex extras

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Layout, grid, responsive design, visual polish
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on Task 1 — needs the HTML element structure)
  - **Parallel Group**: Wave 1 (sequential)
  - **Blocks**: Tasks 3-15
  - **Blocked By**: Task 1

  **References**:
  - Task 1's index.html structure (.cell, .preview, .grid class names)
  - CSS Grid guide: `https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout`

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Base styles applied correctly
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Check body background is #fafafa
      2. Check .grid display is grid
      3. Check .cell has border-radius 12px
      4. Check .preview has aspect-ratio 1/1
      5. Check footer text exists
    Expected Result: All base styles applied
    Evidence: .omo/evidence/task-2-base-styles.txt

  Scenario: Grid is responsive at 1024px
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Set viewport to 1024x768
      2. Check grid computed style for grid-template-columns — expect 3 columns
    Expected Result: 3 columns at 1024px
    Evidence: .omo/evidence/task-2-grid-1024.txt
  ```

  **Commit**: YES
  - Message: `feat: add AnimationsAreEasy CSS library homepage with 13 micro-animations`
  - Files: `index.html`, `styles.css`

### Wave 2: Animations Batch 1 (Tasks 3-7)

- [x] 3. **Cursor Drag animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="cursor-drag"]` in `styles.css`
  - Inside `.preview`, there should be:
    - `.cursor-pointer` — div with Phosphor `<i class="ph ph-cursor"></i>` inside, starts at left-center of frame
    - `.cursor-grab` — div with Phosphor `<i class="ph ph-hand-grabbing"></i>` inside, invisible initially
    - A target element (small box/rectangle) at the top of the frame that represents what's being "grabbed"
  - **Animation sequence** (triggered on `.cell:hover .preview`):
    1. **0-30%**: `.cursor-pointer` moves from left-center to center-right area of the frame
    2. **30-35%**: `.cursor-pointer` fades out, `.cursor-grab` fades in at same position (overlap crossfade)
    3. **35-65%**: `.cursor-grab` moves upward toward top of frame (the "drag up" motion)
    4. **65-100%**: `.cursor-grab` fades out entirely
  - Use CSS `@keyframes cursorDragCursor` and `@keyframes cursorDragHand` with `animation-fill-mode: forwards`
  - Use `opacity` for fade transitions, `transform: translate()` for movement
  - Total animation duration: ~2.5 seconds
  - On hover-end: animation resets instantly (CSS handles this when class is removed — but since it's `:hover`-based, the animation resets naturally on unhover)
  - Add transition for smooth cursor movement: `ease-in-out` timing

  **Must NOT do**:
  - Do NOT use `position: absolute` with `top`/`left` for movement — use `transform: translate()`
  - Do NOT make the animation longer than 3 seconds
  - Do NOT add JS to control the animation

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Fine-tuned visual animation, multi-element choreography, timing
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential edits to styles.css)
  - **Parallel Group**: Wave 2 (sequential)
  - **Blocks**: None within Wave 2
  - **Blocked By**: Task 2

  **References**:
  - Phosphor icons: `ph-cursor` (cursor arrow), `ph-hand-grabbing` (grab hand)
  - Animate transform not position: `transform: translate(x, y)` — GPU composited
  - Crossfade two elements: overlap opacity keyframes so one fades out as other fades in

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Hover triggers cursor drag animation
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="cursor-drag"]
      2. Wait 500ms
      3. Check computed style of .cursor-pointer — expect animation-name or transform changed
      4. Wait 2000ms (near end of animation)
      5. Check .cursor-grab opacity — should be near 0 (faded out)
    Expected Result: Animation plays through sequence
    Evidence: .omo/evidence/task-3-cursor-drag.png (screenshot during animation)
  ```

- [x] 4. **Pulse / Ripple animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="pulse-ripple"]` in `styles.css`
  - Inside `.preview`, create:
    - A central circle (`.ripple-origin`) — small solid circle in accent color
    - 2-3 concentric ring elements (`.ripple-ring`) positioned absolutely centered, with no fill, thin accent-color border
  - **Animation** (triggered on hover):
    - Each `.ripple-ring` expands outward from the center using `transform: scale()` + fades out using `opacity`
    - Staggered delays: ring 1 at 0s, ring 2 at 0.3s, ring 3 at 0.6s
    - Rings start at scale(0.2) with opacity 0.8, end at scale(2.5) with opacity 0
    - Central circle pulses gently (scale pulse) throughout
  - Use `@keyframes rippleExpand` and `@keyframes pulseCenter`
  - Duration: ~2 seconds total

  **Must NOT do**:
  - Do NOT animate `width` or `height` — use `transform: scale()`
  - Do NOT make rings exceed the bounds of `.preview` (use `overflow: hidden` which is already set)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Multi-ring staggered animation, timing choreography
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Hover triggers ripple rings expansion
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="pulse-ripple"]
      2. Wait 400ms
      3. Check .ripple-ring elements have animation-name property set
      4. Take screenshot to verify visual expansion
    Expected Result: Ripple rings are animating
    Evidence: .omo/evidence/task-4-pulse-ripple.png
  ```

- [x] 5. **Shake / Nudge animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="shake-nudge"]` in `styles.css`
  - Inside `.preview`:
    - A centered square/box (`.shake-box`) with solid fill color and a prominent X mark or exclamation icon (using `ph-x` or `ph-warning` Phosphor icon)
  - **Animation** (triggered on hover):
    - Box shakes rapidly side-to-side (like a "wrong answer" feedback)
    - Use `@keyframes shake` with small horizontal transforms at high speed
    - Keyframes: 0% translateX(0), 10% translateX(-8px), 20% translateX(8px), 30% translateX(-6px), 40% translateX(6px), 50% translateX(-4px), 60% translateX(4px), 70% translateX(-2px), 80% translateX(2px), 90% translateX(-1px), 100% translateX(0)
    - Duration: 0.6 seconds, ease-in-out
    - Box also gets a brief red tint via `background-color` transition or a pseudo-element overlay
  - On hover-end: snaps back instantly (natural CSS behavior)

  **Must NOT do**:
  - Do NOT animate `left` or `margin` — use `transform: translateX()`
  - Do NOT make the shake too extreme or nauseating

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Precision keyframe timing, visual feedback design
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Shake animation on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="shake-nudge"]
      2. Check .shake-box has animation-name shake applied
      3. Check animation-duration is approximately 0.6s
    Expected Result: Shake animation playing
    Evidence: .omo/evidence/task-5-shake-nudge.txt
  ```

- [x] 6. **Loading Spinner animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="loading-spinner"]` in `styles.css`
  - Inside `.preview`:
    - A circular ring (`.spinner-ring`) — just a bordered circle (border + border-radius: 50%), no fill
    - Optionally: a small Phosphor icon in the center (`ph-spinner` or `ph-circle-notch`) for extra visual
  - **Animation** (auto-starts on hover, loops continuously while hovered):
    - Ring rotates 360 degrees continuously using `transform: rotate()`
    - Use `@keyframes spin` with `from { transform: rotate(0deg) }` to `to { transform: rotate(360deg) }`
    - Duration: 1 second, linear timing, infinite iteration
    - Make the border have a gradient-like effect: use `conic-gradient` or a partial border trick — e.g., one side of the ring has a different color (by using a pseudo-element or border-[color] trick)
    - Alternatively: use 3/4 border coloring with a transparent section for the classic spinner look
  - **Note on CSS spinner**: The classic approach uses a bordered circle with `border-top-color: transparent` and rotates. This is the cleanest CSS-only spinner.

  **Must NOT do**:
  - Do NOT use SVG animation (`<animateTransform>`) — keep it CSS-only
  - Do NOT use `@keyframes` with `transform: rotateZ()` — `rotate()` is sufficient

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: CSS rotation animation, visual polish
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Spinner rotates on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="loading-spinner"]
      2. Check .spinner-ring has animation-name spin applied
      3. Check animation-iteration-count is infinite
      4. Check animation-duration is ~1s
    Expected Result: Spinner rotates while hovered
    Evidence: .omo/evidence/task-6-spinner.txt
  ```

- [x] 7. **Skeleton Shimmer animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="skeleton-shimmer"]` in `styles.css`
  - Inside `.preview`:
    - Simulate a card skeleton layout:
      - `.skeleton-avatar` — a circle (placeholder for avatar), gray fill
      - `.skeleton-line` — 2-3 rectangular bars of different widths (placeholder for text lines), gray fill with border-radius
    - Layout: avatar on left (or top), lines on right/below
  - **Animation** (triggered on hover):
    - A shimmer sweep passes over the skeleton elements from left to right
    - Use a pseudo-element (`.skeleton-shimmer::after`) with a linear gradient (transparent → white/light translucent → transparent) that moves via `transform: translateX()` or `background-position`
    - Keyframes: `@keyframes shimmer` — background-position from -200% to 200%
    - Duration: 1.5 seconds, ease-in-out, infinite or 2-3 loops
    - The skeleton elements themselves stay gray — only the shimmer overlay moves
  - Alternative: Use `@keyframes` with `background-position` animation for the shimmer effect

  **Must NOT do**:
  - Do NOT animate `width` or `height` of skeleton elements
  - Do NOT make the shimmer too bright or distracting

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Pseudo-element animation, gradient techniques
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Shimmer sweeps on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="skeleton-shimmer"]
      2. Check skeleton elements are visible
      3. Check shimmer pseudo-element or animation is active
      4. Take screenshot showing gradient sweep
    Expected Result: Shimmer visible on skeleton
    Evidence: .omo/evidence/task-7-skeleton-shimmer.png
  ```

### Wave 2: Animations Batch 2 (Tasks 8-11)

- [x] 8. **Floating / Bobbing animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="floating-bobbing"]` in `styles.css`
  - Inside `.preview`:
    - A light-looking object — a rounded rectangle or circle (`.float-object`) with a soft shadow, in the accent color
    - Optionally: a small Phosphor icon like `ph-airplane` or `ph-cloud` inside it
    - A subtle shadow beneath it (`.float-shadow`) that changes size as the object "floats up"
  - **Animation** (triggered on hover):
    - `.float-object` gently moves up and down using `transform: translateY()`
    - `@keyframes float`: 0% translateY(0), 50% translateY(-15px), 100% translateY(0)
    - Duration: 2.5 seconds, ease-in-out, infinite
    - `.float-shadow` simultaneously scales: larger when object is "lower" (closer to ground), smaller when object "floats up"
    - `@keyframes shadowPulse`: 0% scale(1), opacity 0.3, 50% scale(0.7), opacity 0.15, 100% scale(1), opacity 0.3
    - The object should also slightly rotate (1-2 degrees) at the peak for a natural wobble feel

  **Must NOT do**:
  - Do NOT animate `top` or `bottom` — use `transform: translateY()`
  - Do NOT make the movement too fast or jarring

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Organic floating motion, paired shadow animation
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Floating motion on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="floating-bobbing"]
      2. Check .float-object has animation-name float
      3. Check animation-duration ~2.5s
      4. Check .float-shadow has animation-name shadowPulse
    Expected Result: Object floats and shadow pulses
    Evidence: .omo/evidence/task-8-floating.png
  ```

- [x] 9. **Morphing Shape animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="morphing-shape"]` in `styles.css`
  - Inside `.preview`:
    - A single element (`.morph-shape`) with solid accent-color fill
  - **Animation** (triggered on hover):
    - Shape morphs through: circle → square → triangle → back to circle
    - Use `@keyframes morph` with `clip-path: polygon()` for smooth morphing:
      - 0% (circle): `clip-path: circle(50%)`
      - 33% (square): `clip-path: inset(0% round 0%)`
      - 66% (triangle): `clip-path: polygon(50% 0%, 0% 100%, 100% 100%)`
      - 100% (back to circle): `clip-path: circle(50%)`
    - Background color also transitions through the cycle: accent → secondary color → tertiary → back to accent
    - Duration: 3 seconds, easing smooth
    - Animation also slightly rotates the shape (`transform: rotate()`) for extra dynamism

  **Must NOT do**:
  - Do NOT try to use `border-radius` for circle → square morphing (triangle requires clip-path)
  - Do NOT use complex SVG clip-paths — keep to simple polygon/circle/inset

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Clip-path morphing, multi-property animation (shape + color)
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Shape morphs on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="morphing-shape"]
      2. Check .morph-shape has animation-name morph
      3. Wait 500ms — take screenshot
      4. Wait 2000ms — take screenshot (should show different shape)
    Expected Result: Shape changes over time
    Evidence: .omo/evidence/task-9-morph-1.png, .omo/evidence/task-9-morph-2.png
  ```

- [x] 10. **Typing Effect animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="typing-effect"]` in `styles.css`
  - Inside `.preview`:
    - A container with a fixed string of text (the "typed" text)
    - A blinking cursor at the end (`.typing-cursor`)
  - **HTML structure**: A single-line text container with `overflow: hidden; white-space: nowrap;` and a fixed width
  - **Animation** (triggered on hover):
    - Text is revealed left-to-right using `width` animated with `steps()` — the classic CSS typing effect
    - `@keyframes typing`: from `width: 0` to `width: [full text width]` (use `ch` units — e.g., `10ch`)
    - `animation: typing 2s steps(10) forwards`
    - Blinking cursor: `@keyframes blink` — opacity toggle at 0.5s interval
    - Text string suggestion: "Pure CSS." (9 characters, fits square frame nicely)
  - **Performance note**: Animating `width` triggers layout, but for the typing effect this is the canonical CSS-only approach and acceptable for this specific effect.

  **Must NOT do**:
  - Do NOT use JS to type out characters
  - Do NOT make text too long to fit in the square preview frame

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: CSS steps() timing, classic typing technique
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Text types out on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="typing-effect"]
      2. Wait 500ms — check .typing-text width > 0
      3. Wait 2500ms — check .typing-text width === full text width
      4. Check .typing-cursor has blink animation
    Expected Result: Text reveals character by character
    Evidence: .omo/evidence/task-10-typing-1.txt, .omo/evidence/task-10-typing-2.txt
  ```

- [x] 11. **3D Card Flip animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="card-flip"]` in `styles.css`
  - Inside `.preview`:
    - A card container (`.flip-card`) with `perspective` set on the parent
    - `.flip-card-inner` with two faces: `.flip-front` and `.flip-back`
    - `.flip-front`: shows a Phosphor icon `ph-cube` with accent color background
    - `.flip-back`: shows a Phosphor icon `ph-check` on a different background color
  - **Animation** (triggered on hover):
    - `.flip-card-inner` rotates 180 degrees on Y axis using `transform: rotateY()`
    - Front face starts visible, back face starts hidden (`backface-visibility: hidden`)
    - On hover: rotate to show back face. On hover-end: rotate back to front
    - `@keyframes flip`: from `rotateY(0deg)` to `rotateY(180deg)`
    - Duration: 0.8 seconds, ease-in-out
    - Add subtle shadow change during flip for depth

  **Must NOT do**:
  - Do NOT forget `backface-visibility: hidden` on both faces
  - Do NOT animate without perspective (won't look 3D)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: 3D transforms, perspective, backface handling
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Card flips on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="card-flip"]
      2. Wait 500ms
      3. Check .flip-card-inner has rotateY near 180deg
      4. Unhover — check rotateY near 0deg
    Expected Result: Card flips 180 degrees on hover, flips back on unhover
    Evidence: .omo/evidence/task-11-card-flip.png
  ```

### Wave 2: Animations Batch 3 (Tasks 12-15)

- [x] 12. **Glow / Pulse Button animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="glow-button"]` in `styles.css`
  - Inside `.preview`:
    - A styled button element (`.glow-btn`) centered in the frame with a Phosphor icon (`ph-star` or `ph-bell`) and text (e.g., "Click Me")
    - Button has a solid background color, white text, border-radius, and a box-shadow
  - **Animation** (triggered on hover):
    - The button's box-shadow pulses outward like a glowing ring
    - `@keyframes glowPulse`: 
      - 0%: box-shadow: `0 0 5px var(--accent)` with opacity-like spread
      - 50%: box-shadow: `0 0 25px var(--accent), 0 0 40px var(--accent)` (expanded glow)
      - 100%: back to 0% values
    - Duration: 1.5 seconds, ease-in-out, infinite
    - Button also slightly scales up on hover: `transform: scale(1.05)` for a pressable feel
    - Optional: border-color shifts subtly between accent and a lighter variant

  **Must NOT do**:
  - Do NOT use `filter: drop-shadow()` for the glow (use box-shadow — GPU composited)
  - Do NOT make the glow too intense (keep elegant)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Box-shadow animation, button design
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Button glows on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="glow-button"]
      2. Check .glow-btn has animation-name glowPulse applied
      3. Check animation-duration ~1.5s
      4. Take screenshot showing glow
    Expected Result: Button glow animation plays
    Evidence: .omo/evidence/task-12-glow-button.png
  ```

- [x] 13. **Swipe Reveal animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="swipe-reveal"]` in `styles.css`
  - Inside `.preview`:
    - A container with text that gets "swiped" revealed
    - Two layers: `.swipe-hidden` (the text in final color, underneath) and `.swipe-mask` (a colored overlay that slides away)
    - Set up as a single container with a pseudo-element that does the swipe
    - Text suggestion: a word like "REVEAL" in large bold font
  - **Animation** (triggered on hover):
    - A colored swipe (using a pseudo-element with accent color background) slides from left to right, revealing the text underneath
    - `@keyframes swipeReveal`:
      - 0%: the mask/overlay covers the entire text (translateX(0))
      - 100%: the mask slides off to the right (translateX(100%))
    - As the mask moves, the text underneath becomes visible
    - Alternatively: Use `background-clip: text` with a gradient background that animates `background-position` — revealing text color
    - Duration: 1 second, ease-in-out, forwards
  - **Approach**: The cleanest is to have the text visible, and a colored overlay (same as preview background) sliding off. Or use `clip-path: inset()` animating from full to 0 right inset.
  - **Most reliable approach**: Use `overflow: hidden` on a wrapper, and inside it a colored div slides from covering the text to revealing it

  **Must NOT do**:
  - Do NOT use `background-clip: text` with gradient animation in Safari (might have flickering)
  - Do NOT make the text too long

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Reveal/mask techniques, clip-path animation
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Text gets swiped revealed on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="swipe-reveal"]
      2. Wait 300ms — check swipe overlay is mid-transition
      3. Wait 1200ms — check swipe overlay has fully translated (translateX 100%)
    Expected Result: Text revealed by sliding swipe
    Evidence: .omo/evidence/task-13-swipe-reveal-1.png, .omo/evidence/task-13-swipe-reveal-2.png
  ```

- [x] 14. **Bounce / Elastic animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="bounce-elastic"]` in `styles.css`
  - Inside `.preview`:
    - An element (`.bounce-ball`) — a colorful circle that sits at the top of the frame (as if falling in from above)
  - **Animation** (triggered on hover):
    - The ball drops from the top of the frame and bounces 3-4 times with decreasing amplitude
    - `@keyframes bounce`:
      - 0%: translateY(-100px) (above frame — hidden by overflow)
      - 15%: translateY(0) (hits "ground" — bottom of frame)
      - 25%: translateY(-60px) (first bounce peak)
      - 35%: translateY(0) (hits ground again)
      - 42%: translateY(-35px) (second bounce peak)
      - 48%: translateY(0)
      - 53%: translateY(-20px)
      - 57%: translateY(0)
      - 60%: translateY(-10px)
      - 62%: translateY(0)
      - 100%: translateY(0) (settles at rest)
    - Duration: 1.5 seconds, ease-in (fast fall), ease-out (slow rise) — use `cubic-bezier()` for realistic bounce
    - The ball slightly squashes on each impact using `scaleX()` and `scaleY()` — flatten on impact
    - Add a subtle shadow on the "ground" that pulses with each bounce
    - After settling, the ball can have a tiny idle bounce (0.5px amplitude) to show it's "alive"

  **Must NOT do**:
  - Do NOT animate `top` — use `transform: translateY()`
  - Do NOT make the ball go outside the frame (overflow will hide it, but the bounce path should feel natural)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Physics-based bounce timing, squash/stretch, multi-keyframe precision
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Ball bounces on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="bounce-elastic"]
      2. Check .bounce-ball has animation-name bounce
      3. Check animation-duration ~1.5s
      4. Wait 2000ms — ball should be at rest (translateY(0))
    Expected Result: Ball drops and bounces, settles at bottom
    Evidence: .omo/evidence/task-14-bounce.png
  ```

- [x] 15. **Gradient Flow animation**

  **What to do**:
  - Add CSS for `.cell[data-animation="gradient-flow"]` in `styles.css`
  - Inside `.preview`:
    - The preview frame itself becomes the canvas for this animation — use its `::before` or the `.preview` background directly
    - No extra HTML elements needed beyond the preview frame
  - **Animation** (triggered on hover):
    - The background of the preview frame smoothly transitions between multiple gradient colors
    - `@keyframes gradientFlow`:
      - 0%: `background-position: 0% 50%` with a gradient like `linear-gradient(135deg, #4361ee, #7209b7)`
      - 25%: `background-position: 100% 50%` transitioning to `#7209b7, #f72585`
      - 50%: `background-position: 0% 50%` transitioning to `#f72585, #4361ee`
      - 75%: `background-position: 100% 50%` transitioning to `#4361ee, #7209b7`
      - 100%: back to 0%
    - Use a `background-size: 200% 200%` on the preview frame so the background position animation has room to move
    - Duration: 4 seconds, ease-in-out, infinite
    - The animation should make the colors flow smoothly — use at least 3-4 gradient stops
    - Keep colors harmonious (blues, purples, pinks — matching the accent color palette)
    - Optionally overlay a subtle pattern or text (like a "✨" or Phosphor icon `ph-gradient`) that stays static while the background flows

  **Must NOT do**:
  - Do NOT use `<canvas>` or WebGL
  - Do NOT make the colors too saturated or clashing

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Background-position animation, gradient composition, color theory
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 2

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Gradient flows on hover
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Hover .cell[data-animation="gradient-flow"]
      2. Check .preview background-image is a gradient
      3. Check animation-name gradientFlow is applied
      4. Wait 1000ms — take screenshot showing mid-transition
    Expected Result: Gradient background animates smoothly
    Evidence: .omo/evidence/task-15-gradient-flow.png
  ```

### Wave 3: Interaction + Polish

- [x] 16. **Intersection Observer for mobile scroll-into-view trigger**

  **What to do**:
  - Add minimal JS to `index.html` (inline `<script>` at end of body)
  - Implement an Intersection Observer that watches all `.cell` elements:
    - When a cell scrolls into view (on mobile/tablet where hover isn't available), trigger its animation
    - Use `navigator.maxTouchPoints > 0` or `window.matchMedia('(hover: none)')` to detect touch devices — only enable Intersection Observer on touch devices
    - When a cell enters the viewport on touch devices, add a `.is-visible` class
    - CSS already has `.cell.is-visible .preview` as an additional trigger alongside `.cell:hover .preview`
    - When cell scrolls out of view, remove `.is-visible` (resets animation)
  - **JS structure** (minimal, ~10 lines):
    ```js
    if (window.matchMedia('(hover: none)').matches) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      }, { threshold: 0.5 });
      document.querySelectorAll('.cell').forEach(c => observer.observe(c));
    }
    ```
  - In `styles.css`, update animation trigger selectors from `.cell:hover .preview .thing` to also include `.cell.is-visible .preview .thing`
  - Use a comma in selectors: `.cell:hover .foo, .cell.is-visible .foo`

  **Must NOT do**:
  - Do NOT add any JS animation logic — JS is only for detecting visibility and toggling a class
  - Do NOT add jQuery or any library
  - Do NOT add scroll listeners (Intersection Observer is performant)

  **Recommended Agent Profile**:
  - **Category**: `unspecified-low`
    - Reason: Simple, well-defined JS, no complex logic
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on all CSS animations being in place)
  - **Parallel Group**: Wave 3 (sequential)
  - **Blocks**: Task 17
  - **Blocked By**: Tasks 3-15

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Touch detection script loads
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Check script tag is present
      2. Check IntersectionObserver is referenced
    Expected Result: Script present with observer logic
    Evidence: .omo/evidence/task-16-script.txt

  Scenario: is-visible class triggers animation (emulated touch)
    Tool: Playwright (with touch emulation)
    Preconditions: Emulate touch device
    Steps:
      1. Set viewport to 375x812 with hasTouch enabled
      2. Scroll a .cell into view
      3. Check .cell gets .is-visible class
    Expected Result: Cell gets visible class
    Evidence: .omo/evidence/task-16-visible.txt
  ```

- [x] 17. **Accessibility: reduced-motion + focus-visible**

  **What to do**:
  - Add `@media (prefers-reduced-motion: reduce)` block in `styles.css`:
    - For ALL animation classes: set `animation: none !important; transition: none !important;`
    - Also set `transform: none !important;` to ensure elements stay in their original position
    - Show a subtle message/badge (using a pseudo-element or pre-existing element) indicating animations are disabled
    - Make sure the static content of each animation cell is still visible (e.g., the skeleton shimmer shows the gray skeleton, the button is visible, etc.)
  - Add `:focus-visible` triggers for keyboard users:
    - Extend all animation selectors to include `:focus-visible`:
      ```css
      .cell:hover .animation-element,
      .cell:focus-visible .animation-element,
      .cell.is-visible .animation-element { ... }
      ```
    - Make cells focusable: each `.cell` should have `tabindex="0"` (added in HTML or via CSS)
    - Add visible focus outline style: `.cell:focus-visible { outline: 2px solid var(--accent); }`
  - In `index.html`: add `tabindex="0"` to each `.cell` element

  **Must NOT do**:
  - Do NOT remove focus outlines completely (accessibility violation)
  - Do NOT use `:focus` instead of `:focus-visible` (shows outline on mouse clicks too)

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
    - Reason: Accessibility standards, media queries, careful selector management
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on all animation CSS being complete)
  - **Parallel Group**: Wave 3
  - **Blocks**: Task 18
  - **Blocked By**: Task 16

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Reduced-motion disables animations
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Emulate prefersReducedMotion: 'reduce'
      2. Hover each .cell
      3. Check computed animation-name is 'none' for animated elements
    Expected Result: No animations play when reduced-motion is active
    Evidence: .omo/evidence/task-17-reduced-motion.txt

  Scenario: Keyboard focus triggers animations
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Tab into first .cell (focus via keyboard)
      2. Check .cell:focus-visible triggers animation
      3. Tab to next cell — verify focus outline is visible
    Expected Result: Focus triggers animations, focus indicator visible
    Evidence: .omo/evidence/task-17-focus.txt
  ```

- [x] 18. **Footer polish + final cross-check**

  **What to do**:
  - Polish the footer in `index.html`:
    - Add proper Phosphor attribution: "Icons by Phosphor (phosphoricons.com)" with a link to https://phosphoricons.com
    - Add library tagline: "Built with pure CSS. No JavaScript animation libraries."
    - Make footer visually clean — border-top, subtle text color, centered
  - Final cross-check of all cells:
    - Verify all 13 cells have the correct `data-animation` attribute values
    - Verify all Phosphor icon class names are correct and load
    - Verify no broken HTML (unclosed tags, mismatched attributes)
    - Ensure `.cell` elements have `tabindex="0"` (from Task 17)
    - Ensure all animation CSS classes match their HTML counterparts

  **Must NOT do**:
  - Do NOT add backlinks to frameworks or tools

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Polish pass, straightforward edits
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on Task 17)
  - **Parallel Group**: Wave 3
  - **Blocks**: Final Verification Wave (F1-F4)
  - **Blocked By**: Task 17

  **Acceptance Criteria**:

  **QA Scenarios**:
  ```
  Scenario: Footer credits Phosphor correctly
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Scroll to footer
      2. Check text contains "Phosphor"
      3. Check there's a link to phosphoricons.com
    Expected Result: Proper attribution
    Evidence: .omo/evidence/task-18-footer.txt

  Scenario: All 13 icons load
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. Check console for 0 errors
      2. Check all .cell elements have non-empty content
    Expected Result: No icon load errors
    Evidence: .omo/evidence/task-18-icons.txt
  ```

---

## Commit Strategy

- **Multiple commits** (better traceability):
  1. `feat: add index.html skeleton with 13 animation cells and Phosphor CDN`
  2. `feat: add styles.css base layout with responsive grid`
  3. `feat: add all 13 CSS animation definitions`
  4. `feat: add Intersection Observer for mobile touch support`
  5. `feat: add accessibility (reduced-motion, focus-visible)`
  6. `chore: footer polish and final cross-check`

---

---

## Success Criteria

### Verification Commands
```bash
# Open the page in Playwright and verify
npx playwright open index.html  # Manual visual check
```

### Final Checklist
- [x] All 13 animation examples present and playable
- [x] Responsive grid: 1/2/3/4 columns at breakpoints
- [x] Hover triggers animation, hover-end resets instantly
- [x] Mobile scroll-into-view triggers animation
- [x] `prefers-reduced-motion` disables all animations
- [x] `:focus-visible` triggers animations for keyboard users
- [x] Zero console errors
- [x] Phosphor credit in footer
- [x] No layout shift during animations

---

## Final Verification Wave

> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.

- [x] F1. **Plan Compliance Audit — `oracle`**
  - Read the whole plan. For each "Must Have": verify implementation exists (check 13 animation cells, grid responsiveness, reduced-motion, focus-visible, hover trigger, Phosphor credit). For each "Must NOT Have": grep codebase for forbidden patterns (JS animation libs, build tools, analytics). Check evidence files exist in `.omo/evidence/`. Compare deliverables against plan.
  - Output: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT: APPROVE/REJECT`

- [x] F2. **Visual QA — Playwright verify all 13 animations — `unspecified-high` + `playwright` skill**
  - Start Playwright from clean page load
  - For EACH of the 13 cells:
    - Hover the cell
    - Wait 1s (mid-animation)
    - Capture screenshot → `.omo/evidence/final-qa/{animation-name}-hover.png`
    - Check CSS `animation-name` is applied to animated elements
    - Unhover — verify animation resets (class back to initial state)
  - Verify no console errors during session
  - Verify Phosphor icons render (check computed content/visibility of icon elements)
  - Output: `Animations [N/13 playing] | Console [ERRORS/CLEAN] | Icons [N/N loaded] | VERDICT`

- [x] F3. **Responsive + Accessibility audit — `unspecified-high` + `playwright` skill**
  - **Responsive**:
    - Set viewport to 375px → verify single column, no overflow, all cells visible
    - Set viewport to 768px → verify 2 columns
    - Set viewport to 1024px → verify 3 columns
    - Set viewport to 1440px → verify 4 columns
    - Screenshot each breakpoint → `.omo/evidence/final-qa/responsive-{width}.png`
  - **Accessibility**:
    - Emulate `prefersReducedMotion: 'reduce'` → hover each cell → verify `animation-name: none`
    - Tab through cells via keyboard → verify `:focus-visible` triggers animations
    - Verify focus outline is visible (computed `outline` or `box-shadow` on `:focus-visible`)
    - Check contrast ratio of text against background (WCAG AA 4.5:1)
  - Output: `Breakpoints [N/4 pass] | Reduced-motion [N/13 pass] | Focus [PASS/FAIL] | VERDICT`

- [x] F4. **Console, edge cases, final polish — `unspecified-high` + `playwright` skill**
  - **Console**: `page.on('console')` — monitor entire session, expect 0 errors, 0 warnings
  - **Hover spam**: Rapidly hover in/out of same cell 10× in 1 second — verify no animation accumulation, console still clean
  - **Multi-cell hover**: Hover cell 3, then while animation plays, hover cells 5, 7, 9 simultaneously — verify all play concurrently without visual glitches
  - **Resize during animation**: Start hover on a cell → resize from 1440px to 375px during animation → verify no broken layout
  - **CDN failure handling**: Block/unload Phosphor CDN in Playwright → verify cells still have visible content (fallback renders)
  - **Layout shift check**: Screenshot page at rest → hover each cell 1 by 1 → compare screenshots — only the hovered cell's content should differ (no adjacent cell displacement)
  - Output: `Console [ERRORS/CLEAN] | Spam [PASS/FAIL] | Multi-hover [PASS/FAIL] | Resize [PASS/FAIL] | Fallback [PASS/FAIL] | Layout shift [CLEAN/ISSUES] | VERDICT`
