/* Genera le icone dell'app (icons/*.png), con Playwright.  Uso:  node tools/icona/genera.mjs
   Storico:
     V1.1  (2026-12-03) stile delle altre app (RZ Flight Dashboard, RZ Meteo): esagono in metallo 3D con il vetrino blu,
           angolo verde luminoso e scala da goniometro (lo stesso logo «rzA» della schermata iniziale, preso da index.html),
           su sfondo blu scuro con la griglia leggera.
     V1.0  (2026-11-25) esagono verde piatto con l'angolo bianco. */
import { createRequire } from "module"; import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const require = createRequire(process.env.PW_PATH || "/opt/node22/lib/node_modules/");
const { chromium } = require("playwright");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const sym = html.match(/<symbol id="rzA"[\s\S]*?<\/symbol>/)[0];      // logo 3D della schermata iniziale
/* scala = quanto è grande il logo (1 = tutto il quadrato); per l'icona «maskable» di Android serve margine */
const page = (scala, griglia) => `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;width:100%;height:100%;overflow:hidden}
body{background:radial-gradient(ellipse at 50% 40%,#15406a 0,#0a1f36 60%,#040a12 100%)}
.g{position:absolute;inset:0;${griglia ? "background:linear-gradient(rgba(88,180,255,.08) 1px,transparent 1px) 0 0/16.66% 16.66%,linear-gradient(90deg,rgba(88,180,255,.08) 1px,transparent 1px) 0 0/16.66% 16.66%" : ""}}
svg.l{position:absolute;left:${(1 - scala) * 50}%;top:${(1 - scala) * 50 + 1}%;width:${scala * 100}%;height:${scala * 100}%}
</style></head><body><div class="g"></div>
<svg width="0" height="0" style="position:absolute">${sym}</svg>
<svg class="l" viewBox="0 0 400 400"><use href="#rzA"/></svg></body></html>`;
const b = await chromium.launch();
const out = [["icon-512.png", 512, 1.04, true], ["icon-192.png", 192, 1.04, true], ["apple-touch-icon.png", 180, 1.04, true],
             ["favicon-32.png", 32, 1.2, false], ["icon-maskable-512.png", 512, 0.8, true]];
for (const [f, s, scala, griglia] of out) {
  const p = await b.newPage({ viewport: { width: s, height: s } });
  await p.setContent(page(scala, griglia)); await p.waitForTimeout(100);
  await p.screenshot({ path: path.join(root, "icons", f) });
  await p.close(); console.log("icons/" + f);
}
await b.close();
