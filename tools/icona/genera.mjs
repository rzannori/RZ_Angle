/* Genera le icone dell'app (icons/*.png) da un SVG, con Playwright.  Uso:  node tools/icona/genera.mjs */
import { createRequire } from "module"; import path from "path"; import { fileURLToPath } from "url";
const require = createRequire(process.env.PW_PATH || "/opt/node22/lib/node_modules/");
const { chromium } = require("playwright");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
/* esagono verde RZ con un angolo (goniometro) al centro; pad = margine per l'icona «maskable» */
const svg = pad => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
 <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0c1e30"/><stop offset="1" stop-color="#14405f"/></linearGradient></defs>
 <rect width="100" height="100" fill="url(#g)"/>
 <g transform="translate(50 50) scale(${(1 - pad) * 1})">
  <polygon points="0,-40 34.6,-20 34.6,20 0,40 -34.6,20 -34.6,-20" fill="none" stroke="#2be06a" stroke-width="4.2"/>
  <path d="M-19 15 H21" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <path d="M-19 15 L15 -12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <path d="M1 15 A20 20 0 0 0 -3.34 2.56" fill="none" stroke="#2be06a" stroke-width="4.2" stroke-linecap="round"/>
 </g></svg>`;
const b = await chromium.launch();
const out = [["icon-512.png", 512, 0.02], ["icon-192.png", 192, 0.02], ["apple-touch-icon.png", 180, 0.06], ["favicon-32.png", 32, -0.15], ["icon-maskable-512.png", 512, 0.22]];
for (const [f, s, pad] of out) {
  const p = await b.newPage({ viewport: { width: s, height: s } });
  await p.setContent(`<html><body style="margin:0">${svg(pad)}</body></html>`);
  await p.screenshot({ path: path.join(root, "icons", f) });
  await p.close(); console.log("icons/" + f);
}
await b.close();
