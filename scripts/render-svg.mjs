// Renders the animated panels to assets/*.svg, with phone layouts in assets/mobile/.
// Needs no npm install. Usage: node scripts/render-svg.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { C, INK, text, tw, doc, headerBar } from '../src/svg.mjs';
import { hero } from '../src/hero.mjs';
import { about } from '../src/about.mjs';
import { universe } from '../src/universe.mjs';
import { wave } from '../src/wave.mjs';
import { repos } from '../src/repos.mjs';
import { footer } from '../src/footer.mjs';

const t = JSON.parse(readFileSync('data/telemetry.json', 'utf8'));

// Same box as the hits.sh view counter it sits beside: 28px tall, dark label, neon value
function followers() {
  const v = t.followers.toLocaleString('en-US'), a = tw('GITHUB FOLLOWERS', 12) + 24, b = tw(v, 13) + 24, w = Math.round(a + b);
  return doc(w, 28, `${v} GitHub followers`, `Synced ${t.synced}`, `<rect width="${w}" height="28" fill="#0b0620"/><rect x="${a}" width="${b}" height="28" fill="${C}"/>${text(12, 18.4, 'GITHUB FOLLOWERS', 12, INK)}${text(a + b / 2, 18.7, v, 13, '#04121a', { bold: true, anchor: 'middle' })}`, { clip: 0 });
}
const panels = {
  'hero-banner': hero, 'about-hud': about, 'language-universe': (m) => universe(t, m), 'activity-wave': (m) => wave(t, m), 'featured-repos': repos, 'footer-wave': footer,
  'snake-header': (m) => headerBar(m ? 600 : 1200, 'snake', 'CONTRIBUTION SNAKE //', m ? '' : 'eating my commits daily'),
};
mkdirSync('assets/mobile', { recursive: true });
for (const [name, draw] of Object.entries(panels)) {
  writeFileSync(`assets/${name}.svg`, draw(false));
  writeFileSync(`assets/mobile/${name}.svg`, draw(true));
}
writeFileSync('assets/pill-followers.svg', followers());
console.log(`rendered ${Object.keys(panels).length} panels x 2 + followers pill`);
