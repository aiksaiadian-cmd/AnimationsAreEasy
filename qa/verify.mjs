import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const EVIDENCE = join(__dirname, '.omo', 'evidence', 'final-qa');
const HTML = `file://${join(__dirname, '..', 'index.html')}`;

mkdirSync(EVIDENCE, { recursive: true });

const consoleLines = [];
let consoleErrors = [];

async function run() {
  const browser = await chromium.launch({ headless: true });
  let passed = 0;
  let failed = 0;

  function pass(msg) { passed++; console.log(`  ✅ ${msg}`); }
  function fail(msg) { failed++; console.log(`  ❌ ${msg}`); }

  // ============================================================
  // A. Console Check
  // ============================================================
  console.log('\n=== A. Console Check ===');
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    page.on('console', msg => {
      const text = `[${msg.type()}] ${msg.text()}`;
      consoleLines.push(text);
      if (msg.type() === 'error') consoleErrors.push(text);
    });
    page.on('pageerror', err => {
      const text = `[PAGE_ERROR] ${err.message}`;
      consoleLines.push(text);
      consoleErrors.push(text);
    });

    await page.goto(HTML, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    const report = consoleLines.join('\n');
    writeFileSync(join(EVIDENCE, 'console-report.txt'), report, 'utf-8');

    if (consoleErrors.length === 0) {
      pass('0 console errors');
    } else {
      fail(`${consoleErrors.length} console error(s) found`);
      for (const e of consoleErrors) console.log(`       ${e}`);
    }
    await page.close();
  }

  // ============================================================
  // B. Reduced Motion Verification
  // ============================================================
  console.log('\n=== B. Reduced Motion Verification ===');
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(HTML, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    // B1. Typing Effect - hover, wait 7s, screenshot
    const typingCell = page.locator('.cell[data-animation="typing-effect"]');
    await typingCell.hover({ force: true });
    await page.waitForTimeout(7000);
    await page.screenshot({ path: join(EVIDENCE, 'reduced-motion-typing.png') });
    // Check animation played - typing text should have full width at final state
    const typingTextWidth = await typingCell.locator('.typing-text').evaluate(el => el.offsetWidth);
    if (typingTextWidth > 0) {
      pass('typing-effect animation held final state (reduced motion)');
    } else {
      fail('typing-effect did not hold final state');
    }

    // B2. Bounce Elastic - hover, wait 3s, screenshot
    const bounceCell = page.locator('.cell[data-animation="bounce-elastic"]');
    await bounceCell.hover({ force: true });
    await page.waitForTimeout(3000);
    await page.screenshot({ path: join(EVIDENCE, 'reduced-motion-bounce.png') });
    // Ball should be at rest (translateY(0))
    const ballTransform = await bounceCell.locator('.bounce-ball').evaluate(el => {
      const style = window.getComputedStyle(el);
      return style.transform;
    });
    if (ballTransform === 'none' || ballTransform.includes('matrix(1, 0, 0, 1, 0, 0)')) {
      pass('bounce-elastic ball at rest (reduced motion)');
    } else {
      fail(`bounce-elastic ball not at rest: transform=${ballTransform}`);
    }

    await page.close();
  }

  // ============================================================
  // C. Focus-visible Verification
  // ============================================================
  console.log('\n=== C. Focus-visible Verification ===');
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(HTML, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    const focusTargets = [
      { name: 'cursor-drag', file: 'focus-cursor-drag.png' },
      { name: 'card-deck',   file: 'focus-card-deck.png' },
      { name: 'bounce-elastic', file: 'focus-bounce.png' },
      { name: 'swipe-reveal', file: 'focus-swipe.png' },
      { name: 'typing-effect', file: 'focus-typing.png' },
      { name: 'emoji-spiral',  file: 'focus-emoji-spiral.png' },
    ];

    // Tab enough times to cycle through all focusable cells
    // There are 14 cells with tabindex="0", plus potential other focusable
    // elements. Tab ~25 times to be safe and cycle.
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);

      const focused = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el) return null;
        return el.getAttribute('data-animation');
      });

      const match = focusTargets.find(t => t.name === focused);
      if (match) {
        // Check that animation is playing via :focus-visible
        const isPlaying = await page.evaluate((name) => {
          const cell = document.querySelector(`.cell[data-animation="${name}"]`);
          if (!cell) return false;
          if (cell.matches(':focus-visible')) {
            // Check if any child has a non-initial animation
            const children = cell.querySelectorAll('.preview > *, .preview > * > *');
            for (const child of children) {
              const anim = window.getComputedStyle(child).animationName;
              if (anim && anim !== 'none') return true;
            }
          }
          return false;
        }, match.name);

        await page.screenshot({ path: join(EVIDENCE, match.file) });

        if (isPlaying) {
          pass(`${match.name} focus-visible triggers animation`);
        } else {
          fail(`${match.name} focus-visible animation not playing`);
        }
      }
    }

    await page.close();
  }

  // ============================================================
  // D. Grid Layout Check
  // ============================================================
  console.log('\n=== D. Grid Layout Check ===');
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(HTML, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    await page.screenshot({
      path: join(EVIDENCE, 'grid-layout.png'),
      fullPage: true,
    });

    const cellCount = await page.locator('.cell').count();
    if (cellCount === 14) {
      pass(`Grid has all ${cellCount} cells visible`);
    } else {
      fail(`Expected 14 cells, found ${cellCount}`);
    }

    await page.close();
  }

  await browser.close();

  // Summary
  console.log(`\n${'='.repeat(50)}`);
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log(`Evidence saved to: ${EVIDENCE}`);
  process.exit(failed > 0 ? 1 : 0);
}

run().catch(err => {
  console.error('Fatal:', err);
  process.exit(1);
});
