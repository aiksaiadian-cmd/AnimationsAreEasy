# Learnings — AnimationsAreEasy

## Project Setup
- Greenfield project, empty directory at /home/aik/css-animations
- Pure HTML/CSS/JS — no frameworks, no build tools
- Two output files: index.html, styles.css

## Key Decisions
- Phosphor icons via CDN (unpkg @phosphor-icons/web@2.1.1)
- Grid breakpoints: 1 col ≤480, 2 col ≤768, 3 col ≤1024, 4 col >1024
- All animations GPU-composited (transform, opacity, clip-path only)
- Hover triggers on desktop, Intersection Observer on mobile
- prefers-reduced-motion disables all animations

## Task 1 — Base Stylesheet (complete)
- Created `/home/aik/css-animations/styles.css`
- Contains: CSS reset, 14 custom properties, body layout, header, responsive grid (4 breakpoints), cell cards with hover, preview frame (1:1), figcaption, footer
- No @keyframes added
- Grid breakpoints: default 1fr, ≥481px 2col, ≥769px 3col, ≥1025px 4col

## Task: Cursor Drag Animation (complete)
- Appended `@keyframes cursorDragCursor` and `@keyframes cursorDragHand` to `styles.css`
- Uses hover-triggered crossfade from pointer → grab hand → drag upward → fade away
- All movement uses `transform: translate()` for GPU compositing
- No base styles modified; animation appended to end of file
