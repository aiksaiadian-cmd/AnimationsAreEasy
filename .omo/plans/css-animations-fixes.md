# CSS Animation Fixes — Cursor Drag, Card Deck, Looping

## TL;DR

> **Quick Summary**: Rewrite the cursor-drag animation (horizontal card, bottom-entry grab-and-drag), add a "Card Deck" animation (cycling stacked cards), make all play-once animations loop infinitely while hovering, and move pulse-ripple to position 14. All changes are pure HTML/CSS edits to existing files.
>
> **Deliverables**:
> - Fixed cursor-drag cell with horizontal drag-card, bottom-entry grab-and-drag-to-top loop
> - New card-deck cell at position 2 with 4 cycling stacked cards
> - Pulse-ripple moved to position 14
> - Bounce-elastic, typing-effect, swipe-reveal looping infinitely on hover
> - Header updated to "14 pure CSS micro-animations"
>
> **Estimated Effort**: Short (6-8 tasks, all CSS/HTML edits to 2 files)
> **Parallel Execution**: YES — 3 waves
> **Critical Path**: HTML cell restructuring → CSS animation blocks

---

## Context

### Original Request
1. Fix cursor-drag: horizontal card with `ph-dots-six-vertical`, cursor enters from bottom, grabs it, drags to top. Remove blue box.
2. Add Card Deck animation at position 2; move pulse-ripple to position 14.
3. All play-once animations loop infinitely while hovering.
4. All animations that need rewrite for seamless loop (bounce, typing, swipe) use smooth cycles.

### Interview Summary
**Key Decisions**:
- Bounce-elastic: Seamless loop — rewrite keyframes (rest → bounce → return to rest)
- Swipe-reveal: Slide back (reveal right → pause → slide left → pause → repeat)
- Typing effect: Relaxed 6s cycle (2s type / 1s hold / 2s delete / 1s hold)
- Hover-end snap-back: Accepted (animations snap to initial CSS state when hover/trigger ends)
- Card deck: 10px vertical offset, 3s total cycle, icons: `ph-squares-four` / `ph-diamond` / `ph-heart-straight` / `ph-spade`, colors: blue / red / green / orange
- Cursor-drag card icon: `ph-dots-six-vertical`

**Research Findings**:
- 5 animation declarations currently use `forwards`: cursorDragCursor, cursorDragHand, typing, swipeReveal, bounce
- Triple-trigger pattern (`:hover`, `.is-visible`, `:focus-visible`) is used on all 13 animations
- `prefers-reduced-motion` at end of styles.css forces `animation-iteration-count: 1 !important`
- Bounce keyframes start at `translateY(-200px)`, end at `translateY(0)` — must be rewritten for seamless loop
- Typing uses `steps(9)` matching "Pure CSS." text length — must be adapted for type+delete loop

### Metis Review
**Gaps Identified** (all resolved via user decisions):
- Bounce-elastic snap → User chose seamless loop rewrite
- Swipe-reveal slide-back behavior → User chose smooth slide back
- Typing phase ratios → User chose 6s relaxed cycle (2/1/2/1)
- Hover-end snap-back → User accepted snap-back
- Card deck specifics (offset, duration, icons, colors) → User confirmed 10px, 3s, proposed icons/colors

---

## Work Objectives

### Core Objective
Modify cursor-drag animation and add card-deck animation to the existing 13-cell CSS animation library, converting all play-once animations to infinite loops.

### Concrete Deliverables
- `index.html` — restructured cells: cursor-drag (rewritten), new card-deck (position 2), pulse-ripple (moved to 14), header text updated
- `styles.css` — cursor-drag section rewritten, new card-deck section added, bounce/swipe/typing sections modified for infinite looping

### Definition of Done
- [ ] `open index.html` in browser, hover cursor-drag → cursor enters from bottom, grabs card, drags to top, loops
- [ ] Hover card-deck → 4 stacked cards cycle front-to-back continuously
- [ ] Hover typing-effect → types "Pure CSS.", holds, deletes, holds, repeats
- [ ] Hover swipe-reveal → mask slides right, holds, slides left, holds, repeats
- [ ] Hover bounce-elastic → ball bounces from rest and returns to rest, no visible snap
- [ ] Header says "14 pure CSS micro-animations"
- [ ] Pulse-ripple unchanged at position 14
- [ ] Console has zero errors

### Must Have
- Triple-trigger pattern (`:hover`, `.is-visible`, `:focus-visible`) on ALL animation selector blocks
- All modifiers use only GPU-composited properties (transform, opacity)
- `prefers-reduced-motion` query forces single-play for all animations

### Must NOT Have (Guardrails)
- NO changes to animation definitions of: shake-nudge, spinner, shimmer, float, morph, card-flip, glow-button, gradient-flow
- NO JS animation logic (card deck must be CSS-only via animation-delay stagger)
- NO reordering of any cells other than pulse-ripple → position 14 and card-deck → position 2

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** — ALL verification is agent-executed via Playwright.

### Test Decision
- **Infrastructure exists**: NO (no test framework)
- **Automated tests**: None — agent-executed QA only
- **Framework**: N/A

### QA Policy
Every task includes Playwright-based QA scenarios. Screenshots saved to `.omo/evidence/task-{N}-*.png`.

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (HTML restructuring — sequential edits to index.html):
├── Task 1: Cursor-drag cell HTML rewrite (remove blue box, add drag-card)
├── Task 2: Card deck cell at position 2 + pulse-ripple to position 14
├── Task 3: Header text update

Wave 2 (CSS animation blocks — ALL PARALLEL):
├── Task 4: Cursor-drag CSS (rewrite keyframes + drag-card styles)
├── Task 5: Card deck CSS (new animation section)
├── Task 6: Bounce-elastic infinite loop (keyframes rewrite)
├── Task 7: Swipe-reveal infinite loop (keyframes rewrite)
└── Task 8: Typing effect infinite loop (keyframes + animation rewrite)

Wave FINAL (Verification):
├── F1: Visual QA — all 5 modified animations verified via Playwright
├── F2: Console + reduced-motion + focus-visible checks
```

### Agent Dispatch Summary
- **Wave 1**: 3 tasks → `quick`
- **Wave 2**: 5 tasks → `visual-engineering`
- **FINAL**: 2 tasks → `unspecified-high`

---

## TODOs

- [x] 1. **Cursor-drag cell HTML rewrite**

  **What to do**:
  - In `index.html`, locate the first `<figure class="cell" data-animation="cursor-drag">` block
  - Remove the `<div class="drag-target"></div>` element
  - Add `<div class="drag-card"><i class="ph ph-dots-six-vertical"></i></div>` after the cursor-grab div
  - Keep cursor-pointer and cursor-grab elements unchanged

  **Must NOT do**:
  - Do NOT change any other HTML structure outside the cursor-drag cell

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: none needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential HTML edits)
  - **Blocks**: None
  - **Blocked By**: None

  **References**:
  - `index.html:17-24` — Current cursor-drag cell

  **Acceptance Criteria**:
  **QA Scenarios:**
  ```
  Scenario: HTML structure correctness
    Tool: Bash (read file)
    Preconditions: None
    Steps:
      1. grep for 'drag-target' in index.html — should NOT find it
      2. grep for 'drag-card' in index.html — should find it
      3. grep for 'ph-dots-six-vertical' in index.html — should find it
    Expected Result: drag-target removed, drag-card with dots-six-vertical icon present
    Evidence: .omo/evidence/task-1-html-structure.txt
  ```

  **Commit**: YES (groups with task 4 for cursor-drag changes)
  - Message: `fix(cursor-drag): rewrite HTML — replace blue box with drag-card`

- [x] 2. **Card deck cell HTML + pulse-ripple move**

  **What to do**:
  - In `index.html`, **replace** the second cell (pulse-ripple, lines 26-34) with:
    ```html
    <figure class="cell" data-animation="card-deck" tabindex="0" role="figure" aria-label="Card Deck">
      <div class="preview">
        <div class="deck-card card-1"><i class="ph ph-squares-four"></i></div>
        <div class="deck-card card-2"><i class="ph ph-diamond"></i></div>
        <div class="deck-card card-3"><i class="ph ph-heart-straight"></i></div>
        <div class="deck-card card-4"><i class="ph ph-spade"></i></div>
      </div>
      <figcaption>Card Deck</figcaption>
    </figure>
    ```
  - **Move** the original pulse-ripple cell (from position 2) to the **end** of the `<section class="grid">`, after the gradient-flow cell (line 125)
  - Ensure the moved pulse-ripple cell HTML is **identical** to the original (no changes)

  **Must NOT do**:
  - Do NOT modify pulse-ripple's inner HTML or class names
  - Do NOT change any other cells

  **References**:
  - `index.html:26-34` — Current pulse-ripple cell (to be moved)
  - `index.html:120-125` — Gradient-flow cell (pulse-ripple goes after this)

  **QA Scenarios:**
  ```
  Scenario: Cell count and order
    Tool: Bash
    Preconditions: None
    Steps:
      1. grep -c 'data-animation=' index.html → expect 14
      2. grep 'data-animation=' index.html | head -2 → first = cursor-drag, second = card-deck
      3. grep 'data-animation=' index.html | tail -1 → pulse-ripple
      4. grep -c 'pulse-ripple' index.html → expect 1
    Expected Result: 14 cells, card-deck at position 2, pulse-ripple at 14
    Evidence: .omo/evidence/task-2-cell-order.txt
  ```

  **Commit**: YES (groups with task 5)

- [x] 3. **Header text update**

  **What to do**:
  - In `index.html`, change `<p>13 pure CSS micro-animations.</p>` to `<p>14 pure CSS micro-animations.</p>` (line 13)
  - Verify no other "13" references in the page

  **Must NOT do**:
  - Do NOT change the `h1` text

  **References**:
  - `index.html:13` — Header paragraph

  **QA Scenarios:**
  ```
  Scenario: Header text
    Tool: Bash (grep)
    Preconditions: None
    Steps:
      1. grep '14 pure CSS' index.html → expect 1 match
    Expected Result: Header says 14
    Evidence: .omo/evidence/task-3-header.txt
  ```

  **Commit**: YES (groups with task 2)

---

## TODOs (Wave 2)

- [x] 4. **Cursor-drag CSS rewrite**

  **What to do**:
  In `styles.css`, replace the entire Cursor Drag section (lines 162-262) with:
  1. **Remove** all `.drag-target` styles
  2. **Add** `.drag-card` styles — horizontal card (80×50px), centered (`left: 50%; top: 55%; margin-left: -40px;`), white bg, 2px solid var(--accent), border-radius 8px, flex-center, `ph-dots-six-vertical` icon in accent color, box-shadow
  3. **Rewrite** `.cursor-pointer` and `.cursor-grab` positioning — both `left: 38%`; pointer `bottom: 5%`, grab `bottom: 42%`
  4. **Rewrite** trigger block — change `forwards` to `infinite`, duration to `3s`
  5. **Rewrite** `@keyframes cursorDragPointer` — 0%: bottom (+30px, opacity 0), 12%: moves up (+15px, opacity 1), 22%: reaches card (translate(0,0), opacity 1), 27%: fades out (opacity 0), 100%: hidden
  6. **Rewrite** `@keyframes cursorDragGrab` — 0-22%: hidden, 27%: appears (translate(0,0), opacity 1), 55%: drags up (translate(0,-50px), opacity 1), 65%: fades out (opacity 0), 100%: hidden
  7. **Add** `@keyframes dragCardDrag` — 0-27%: still (translateY(0), opacity 1), 55%: moves up with grab (translateY(-50px), opacity 1), 65%: fades out (opacity 0), 100%: hidden
  8. Ensure triple-trigger pattern: `.cell[data-animation="cursor-drag"]:hover`, `.cell[data-animation="cursor-drag"].is-visible`, `.cell[data-animation="cursor-drag"]:focus-visible`

  **Must NOT do**:
  - Do NOT change any CSS outside the cursor-drag section (lines 162-262)

  **References**:
  - `styles.css:162-262` — Current cursor-drag section

  **QA Scenarios:**
  ```
  Scenario: Cursor drag animation visual
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. hover .cell[data-animation="cursor-drag"]
      2. wait 500ms — cursor should have entered from bottom
      3. wait 1500ms — grab hand should have appeared, card should be moving up
      4. wait 3000ms — animation should have looped (cursor back at bottom)
    Expected Result: Cursor appears from below, grabs card, drags up, loops
    Evidence: .omo/evidence/task-4-cursor-drag-timeline.mp4 (or 3 screenshots at t=0.5s, 1.5s, 3s)

  Scenario: No blue box
    Tool: Playwright
    Steps:
      1. Locate .cell[data-animation="cursor-drag"] .preview
      2. Assert no element with class drag-target exists
    Expected Result: Blue box (drag-target) removed
    Evidence: .omo/evidence/task-4-no-blue-box.png
  ```

  **Commit**: YES (groups with task 1)

- [x] 5. **Card Deck CSS — new animation section**

  **What to do**:
  In `styles.css`, add a new section between Cursor Drag (ends ~line 262) and Shake/Nudge (starts ~line 340):
  1. Add section header: `/* ============================================================ Animation: Card Deck ============================================================ */`
  2. Base `.deck-card` styles: 60×80px, absolute, `left: 50%`, `margin-left: -30px`, border-radius 8px, flex-center, font-size 1.5rem, `backface-visibility: hidden`
  3. Position each card vertically with `top`: card-1`25%`, card-2`30%`, card-3`35%`, card-4`40%`
  4. Colors/icons per card:
     - card-1: bg `#e8f0fe`, color `#4361ee`, border `2px solid #4361ee`
     - card-2: bg `#fce8e8`, color `#e63946`, border `2px solid #e63946`
     - card-3: bg `#e8fce8`, color `#2d6a4f`, border `2px solid #2d6a4f`
     - card-4: bg `#fef3e2`, color `#e07b39`, border `2px solid #e07b39`
  5. Hover trigger block: `.cell[data-animation="card-deck"]:hover .deck-card, .cell[data-animation="card-deck"].is-visible .deck-card, .cell[data-animation="card-deck"]:focus-visible .deck-card { animation: cardCycle 3s ease-in-out infinite; }`
  6. Staggered delays: card-1 `animation-delay: 0s`, card-2 `-0.75s`, card-3 `-1.5s`, card-4 `-2.25s` (negative delays so initial state is already staggered)
  7. `@keyframes cardCycle`:
     - 0%: `transform: scale(0.88) translateY(10px); opacity: 0.5; z-index: 1;` (at back)
     - 15%: `transform: scale(1) translateY(0); opacity: 1; z-index: 10;` (arrives at front)
     - 40%: same (stays at front)
     - 50%: `transform: scale(0.88) translateY(10px); opacity: 0.5; z-index: 1;` (goes to back)
     - 100%: same (stays at back)

  **Must NOT do**:
  - Do NOT modify any other CSS sections
  - Do NOT use 3D transforms (keep it simple 2D)

  **References**:
  - `styles.css:162-262` — Follow the animation section format (comments, selector patterns, keyframes)
  - `styles.css:264-338` — Pulse-ripple section (for reference on section structure, will be kept as-is)

  **QA Scenarios:**
  ```
  Scenario: Card deck visual — 4 cards visible and cycling
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. hover .cell[data-animation="card-deck"]
      2. wait 1000ms — should see 4 colored stacked cards
      3. screenshot at 0s, 0.75s, 1.5s, 2.25s — compare which card is at front
    Expected Result: 4 cards visible in stack, different card is front at each timestamp
    Evidence: .omo/evidence/task-5-card-deck-0s.png, -0.75s.png, -1.5s.png, -2.25s.png
  ```

  **Commit**: YES (groups with task 2)

- [x] 6. **Bounce-elastic seamless loop**

  **What to do**:
  In `styles.css`, modify the bounce-elastic section (around lines 770-792):
  1. Change `animation: bounce 1.5s cubic-bezier(0.28, 0.84, 0.42, 1) forwards` → `animation: bounce 2s cubic-bezier(0.28, 0.84, 0.42, 1) infinite`
  2. Rewrite `@keyframes bounce`:
     ```css
     @keyframes bounce {
       0%   { transform: translateY(0); }
       15%  { transform: translateY(-40px); }
       30%  { transform: translateY(0); }
       40%  { transform: translateY(-20px); }
       50%  { transform: translateY(0); }
       100% { transform: translateY(0); }
     }
     ```
     (Starts at rest, bounces, settles back to rest by 50%, then rests for remaining 50% — seamless loop)

  **Must NOT do**:
  - Do NOT change anything outside the bounce-elastic section

  **References**:
  - `styles.css:763-792` — Current bounce-elastic section

  **QA Scenarios:**
  ```
  Scenario: Bounce loops without snap
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. hover .cell[data-animation="bounce-elastic"]
      2. wait 2000ms (full cycle)
      3. screenshot ball position at 0% and 50% — both should be at rest (translateY(0))
      4. wait another 2000ms — verify ball is still bouncing (not stopped)
    Expected Result: Ball bounces from rest, returns to rest, no visible snap at any point
    Evidence: .omo/evidence/task-6-bounce-rest-0pct.png, -50pct.png
  ```

  **Commit**: YES (groups with task 7, 8)

- [x] 7. **Swipe-reveal slide-back loop**

  **What to do**:
  In `styles.css`, modify the swipe-reveal section (around lines 730-740):
  1. Change `animation: swipeReveal 1s ease-in-out forwards` → `animation: swipeReveal 3s ease-in-out infinite`
  2. Rewrite `@keyframes swipeReveal`:
     ```css
     @keyframes swipeReveal {
       0%   { transform: translateX(-100%); }
       30%  { transform: translateX(0); }
       45%  { transform: translateX(0); }
       75%  { transform: translateX(-100%); }
       100% { transform: translateX(-100%); }
     }
     ```
     (Reveals right 0-30%, holds until 45%, slides left 45-75%, holds until 100%)

  **Must NOT do**:
  - Do NOT change anything outside the swipe-reveal section

  **QA Scenarios:**
  ```
  Scenario: Swipe reveal loops smoothly
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. hover .cell[data-animation="swipe-reveal"]
      2. at 0.9s (30%) → mask should be at translateX(0) (fully revealed)
      3. at 1.35s (45%) → still revealed
      4. at 2.25s (75%) → mask back to translateX(-100%) (hidden)
      5. at 3s → loop restarts, mask should be hidden
    Expected Result: Mask slides right, holds, slides left, holds, repeats
    Evidence: .omo/evidence/task-7-swipe-reveal-timeline.png (annotated screenshots)
  ```

  **Commit**: YES (groups with task 6, 8)

- [x] 8. **Typing effect infinite loop**

  **What to do**:
  In `styles.css`, modify the typing-effect section (around lines 595-615):
  1. Change `animation: typing 2s steps(9) forwards, blink 0.5s step-end 4` → `animation: typing 6s steps(18) infinite, blink 0.5s step-end infinite`
  2. Rewrite `@keyframes typing`:
     ```css
     @keyframes typing {
       0%   { width: 0; }
       33%  { width: 100%; }   /* 2s: type out */
       50%  { width: 100%; }   /* 1s: hold */
       83%  { width: 0; }      /* 2s: delete (reverse steps) */
       100% { width: 0; }      /* 1s: hold empty */
     }
     ```
     (Total 6s: 2s type + 1s hold + 2s delete + 1s hold. `steps(18)` = 9 steps type + 9 steps delete.)
  3. Change `blink 0.5s step-end 4` → `blink 0.5s step-end infinite` (cursor blinks continuously)

  **Must NOT do**:
  - Do NOT change the `typing-text` or `typing-cursor` base styles

  **References**:
  - `styles.css:600-610` — Current typing trigger block
  - `styles.css:611-617` — Current @keyframes typing + @keyframes blink

  **QA Scenarios:**
  ```
  Scenario: Typing effect cycles
    Tool: Playwright
    Preconditions: Page loaded
    Steps:
      1. hover .cell[data-animation="typing-effect"]
      2. at 2s → text should be fully visible ("Pure CSS.")
      3. at 3s → still fully visible (hold phase)
      4. at 5s → text should be fully deleted (width: 0)
      5. at 6s → still empty, then starts typing again
    Expected Result: Text types out, holds, deletes, holds, repeats in 6s cycle
    Evidence: .omo/evidence/task-8-typing-type.png, -hold.png, -delete.png, -empty.png
  ```

  **Commit**: YES (groups with task 6, 7)

---

## Final Verification Wave

- [x] F1. **Visual QA — 5 modified animations** — `unspecified-high` (+ Playwright)
  Use Playwright to verify each of the 5 modified animations works correctly:
  1. Cursor-drag: hover → cursor enters bottom, grabs card, drags to top, loops
  2. Card-deck: hover → 4 cards cycle front-to-back
  3. Bounce-elastic: hover → ball bounces from rest, returns to rest, seamless
  4. Swipe-reveal: hover → mask slides right, holds, slides left, repeats
  5. Typing-effect: hover → types, holds, deletes, holds, repeats
  Screenshot each at phase boundaries. Save to `.omo/evidence/final-qa/`.

- [x] F2. **Console + reduced-motion + focus-visible** — `unspecified-high`
  1. Open browser console → expect 0 errors
  2. Enable `prefers-reduced-motion: reduce` in dev tools → hover each modified animation → verify it plays once and holds
  3. Tab through cells → verify `:focus-visible` triggers play animations
  4. Screenshot evidence for each

---

## Commit Strategy

- **Group 1** (Task 1, 4): `fix(cursor-drag): rewrite HTML + CSS — bottom-entry grab-and-drag, infinite loop`
- **Group 2** (Task 2, 3, 5): `feat(card-deck): add card-deck animation, move pulse-ripple to pos 14`
- **Group 3** (Task 6, 7, 8): `feat(looping): bounce-elastic, swipe-reveal, typing-effect — seamless infinite loops`

---

## Success Criteria

### Verification Commands
```bash
# Cell count
grep -c 'data-animation=' index.html
# Expected: 14

# Header text
grep '14 pure CSS' index.html
# Expected: 1 match

# No drag-target remaining
grep 'drag-target' styles.css index.html
# Expected: 0 matches

# All anims use infinite (not forwards) in hover triggers
grep 'animation:.*forwards' styles.css
# Expected: 0 matches

# No blue box
grep 'drag-target' styles.css
# Expected: 0 matches
```

### Final Checklist
- [ ] 14 cells in grid
- [ ] Card-deck at position 2
- [ ] Pulse-ripple at position 14
- [ ] No `.drag-target` elements
- [ ] No `forwards` animation declarations
- [ ] All 5 modified animations cycle infinitely on hover
- [ ] Bounce starts and ends at rest (seamless)
- [ ] Console: 0 errors
- [ ] Reduced-motion: animations play once
- [ ] Focus-visible triggers work
