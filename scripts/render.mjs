// Renders the static 3D panels to assets/*.png. The animated ones: render-svg.mjs.  Usage: node scripts/render.mjs [name ...]
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { LINKS } from '../src/config.mjs';
import { W } from '../src/lib.mjs';
import { tech, telemetry } from '../src/panels.mjs';
import { connect } from '../src/connect.mjs';

const DATA = 'data/telemetry.json';
const jobs = {
  'tech-spectrum': tech,
  telemetry: () => telemetry(JSON.parse(readFileSync(DATA, 'utf8'))),
  ...Object.fromEntries(LINKS.map((l) => [`connect-${l.id}`, () => connect(l)])),
};
const names = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(jobs);
for (const n of names) if (!jobs[n]) throw new Error(`unknown panel "${n}". Known: ${Object.keys(jobs).join(', ')}`);
if (names.includes('telemetry') && !existsSync(DATA)) throw new Error(`${DATA} missing: run scripts/fetch-telemetry.mjs first`);

mkdirSync('assets', { recursive: true });
const tmp = resolve('.render.html'); // in the repo root so relative asset URLs resolve
const browser = await chromium.launch({
  channel: 'chrome', // preinstalled on GitHub's ubuntu runners
  args: ['--allow-file-access-from-files'],
});
try {
  for (const name of names) {
    const { w = W, h, html } = jobs[name]();
    writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="src/styles.css"><body><div id="stage" style="width:${w}px;height:${h}px">${html}</div>`);

    // README column is ~850px wide and panels are authored at 1324px: 2x here is ~3x on the page
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => errors.push(`failed to load ${r.url()}`));
    await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const el of document.querySelectorAll('[data-fit]')) { // exact text widths via tracking
        const gap = +el.dataset.fit - el.getBoundingClientRect().width;
        el.style.letterSpacing = `${(parseFloat(getComputedStyle(el).letterSpacing) || 0) + gap / el.textContent.length}px`;
      }
    });
    if (errors.length) throw new Error(`${name}: ${errors.join('; ')}`);

    const png = await page.locator('#stage').screenshot({ omitBackground: true });
    await sharp(png).png({ compressionLevel: 9, effort: 10 }).toFile(`assets/${name}.png`);
    console.log(`assets/${name}.png`);
    await page.close();
  }
} finally {
  await browser.close();
  rmSync(tmp, { force: true });
}
