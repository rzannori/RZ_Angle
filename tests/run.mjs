/* Prove automatiche di RZ Angle V3.1 (Playwright + Chromium).
   Uso:  node tests/run.mjs        (dalla cartella principale; serve Playwright: npm i -g playwright)
   Avvia un piccolo server locale, apre l'app con un telefono simulato e fa una misura completa con la XIAO finta
   (Escursioni SX/DX, zero DX col trim, risultato, salvataggio, archivio, CSV). Esce con codice 1 se qualcosa fallisce.
   SHOTS=<cartella> salva anche le schermate. */
import { createRequire } from "module";
import crypto from "crypto";
import http from "http"; import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const require = createRequire(process.env.PW_PATH || "/opt/node22/lib/node_modules/");
const { chromium } = require("playwright");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mime = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png" };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url === "/" ? "index.html" : decodeURIComponent(q.url.split("?")[0]));
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { "content-type": mime[path.extname(f)] || "text/plain" }); r.end(d); } }); });
await new Promise(res => srv.listen(0, res));
const url = "http://localhost:" + srv.address().port + "/";
let fails = 0; const ok = (c, m) => { console.log((c ? "  ok   " : "  FAIL ") + m); if (!c) fails++; };
const SHOTS = process.env.SHOTS; let nShot = 0;

// CSP: l'hash dello script inline nella meta deve essere quello attuale (altrimenti l'app resta vuota)
{ const html = fs.readFileSync(path.join(root, "index.html"), "utf8"); const sc = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const h = "sha256-" + crypto.createHash("sha256").update(sc, "utf8").digest("base64");
  console.log("CSP"); ok(html.includes("'" + h + "'"), "hash dello script aggiornato (se fallisce: python3 tools/csp.py)");
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8"), v = html.match(/RZ Angle V(\d+\.\d+)/)[1];
  ok(sw.includes('"rz-angle-v' + v + '"'), "CACHE di sw.js = versione dell'app (V" + v + ")"); }

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, acceptDownloads: true, locale: "it-IT" });
const p = await ctx.newPage();
const errs = []; p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
await p.addInitScript(() => document.addEventListener("securitypolicyviolation", e => (window.__v = window.__v || []).push(e.violatedDirective + " | " + e.blockedURI)));
const text = async sel => (await p.textContent(sel)).replace(/\s+/g, " ").trim();
const shot = async n => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, String(++nShot).padStart(2, "0") + "-" + n + ".png") }); };
const until = async (fn, arg, ms = 9000) => { try { await p.waitForFunction(fn, arg, { timeout: ms }); return true; } catch (e) { return false; } };
const scr = () => p.evaluate(() => window.RZA.V && window.RZA.V[0]);
const surf = async d => { await p.evaluate(d => { window.RZA.fake.surf = d; }, d); await p.waitForTimeout(1500); };   // il filtro della XIAO si assesta
const goHome = async () => { for (let i = 0; i < 6 && !(await p.isVisible("#vHome")); i++) { await p.click("#back"); await p.waitForTimeout(500); } };

console.log("Protocollo");
await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(300);
if (errs.length) console.log(errs);
const pl = await p.evaluate(() => {
  const l = "RZN1;rzstick;RZXiao;7;7;1;50;1294;1500;87;0;100;1294;-1050;0;0;1294;-1050;-1294;1050;1;1;12;50;50;100;1;1;1";
  const m = window.RZA.parseLine(l); return { n: m && m.v.length, r: m && m.v[2], v31: m && m.v[31], bad: window.RZA.parseLine("RZN1;rzstick;x;1;2;3"), other: window.RZA.parseLine(l.replace("rzstick", "cgscale")) }; });
ok(pl.n === 33 && pl.r === 50 && pl.v31 === 0, "riga di stato V2.x (25 valori): completata a 33, R = 50");
ok(pl.bad === null && pl.other === null, "righe corte o di altri dispositivi scartate");
ok(await p.evaluate(() => window.RZA.iDx(1294, -1290) === 1290 && window.RZA.iDx(-1050, 1040) === -1040 && window.RZA.iDiff(1294, 1290) === -4),
  "valore DX col segno della SX, differenza |DX| − |SX|");

console.log("Schermata iniziale");
ok(await p.isVisible("#vHome"), "si apre la schermata iniziale");
ok(/Collega RZXiao/.test(await text("#hConnect")), "bottone «Collega RZXiao»");
await p.waitForTimeout(1200); await shot("home");

console.log("Misura completa con la XIAO finta");
await p.click("#hDemo");
ok(await until(() => window.RZA.V && window.RZA.view === "meas"), "demo: arrivano le righe (unite dai pezzi di 20 caratteri)");
ok(/Menu della XIAO/.test(await text("#mTitT")) && /Goniometro/.test(await text("#bA")) && /Escursioni/.test(await text("#bB")), "menu: bottoni Goniometro / Escursioni");
ok(/DEMO 87%/.test(await text("#conn")), "barra: DEMO e batteria");
await shot("menu");
await p.click("#bB");
ok(await until(() => window.RZA.pop === "stab"), "Escursioni: finestra «Calcolo dello zero»");
await shot("zero");
ok(await until(() => window.RZA.pop === "taraok"), "zero calcolato (2 s fermo)");
ok(/escursione SX/.test(await text("#popX")), "finestra: prossima fase escursione SX");
await p.click("#popA");
ok(await until(() => !window.RZA.pop && window.RZA.V[0] === 7), "registrazione SX");
ok(/Max: da registrare/.test(await text("#l1")) && /Registra Max/.test(await text("#bA")), "prima si registra il Max");
await surf(15); await p.click("#bA"); await p.waitForTimeout(400);
ok(/Max 12,9\d mm/.test(await text("#l1")) && /Registra min/.test(await text("#bA")), "Max SX 12,94 mm (R 50, 15°), poi il min");
ok(/\+12,9\d/.test(await text("#mBig")), "lettura grande col segno: " + await text("#mBig"));
{ const st = await p.getAttribute("#sfBar", "style"); ok(/rotate\(-1[45]/.test(st), "quadrante: superficie in su (+15°) = lancetta in alto (" + st + ")"); }
await surf(-12); await p.click("#bA"); await p.waitForTimeout(400);
ok(/min −10,[34]\d mm/.test(await text("#l2")) && /Avanti/.test(await text("#bA")) && /Ripeti/.test(await text("#bB")), "min SX ≈ −10,40: bottoni Avanti / Ripeti");
await shot("rec-sx");
await surf(0); await p.click("#bA");
ok(await until(() => window.RZA.pop === "sxok"), "finestra «Escursione SX registrata»");
ok(/Pronto/.test(await text("#popA")) && /Ripeti SX/.test(await text("#popB")), "bottoni Pronto / Ripeti SX");
await shot("sx-ok");
await p.evaluate(() => window.RZA.fake.moveSide());              // la XIAO si sposta sulla DX (sotto c'è la finestra)
ok(await until(() => window.RZA.V[0] === 9, null, 9000), "la XIAO si accorge da sola di essere sulla DX");
ok(await until(() => !window.RZA.pop), "la finestra si chiude da sola");
ok(/Zero DX: regola col trim/.test(await text("#mTitT")) && (await p.getAttribute("#l1", "class")) === "bad", "zero DX diverso: rosso, da regolare col trim");
await shot("zero-dx");
await surf(1.3);
ok(await until(() => window.RZA.pop === "zerook", null, 6000), "zero DX portato a 0 col «trim»: si prosegue da soli");
await p.click("#popA");
ok(await until(() => window.RZA.V[0] === 10 && !window.RZA.pop), "confronto DX");
await surf(1.3 + 15); await p.click("#bA"); await p.waitForTimeout(400);
ok(/Max SX 12,9\d DX 12,9\d/.test(await text("#l1")) && (await p.getAttribute("#l1", "class")) === "ok", "Max DX col segno della SX, verde");
ok(/^\+12,9\d$/.test(await text("#mBig")), "DX: lettura grande col segno della SX (XIAO girata): " + await text("#mBig"));
await surf(1.3 - 9); await p.click("#bA"); await p.waitForTimeout(400);
ok((await p.getAttribute("#l2", "class")) === "bad", "min DX diverso dalla SX: rosso");
ok(/Risultato/.test(await text("#bA")), "con Max e min: bottone Risultato");
await shot("cmp-dx");
await p.click("#bA");
ok(await until(() => window.RZA.view === "res"), "pagina Risultato");
await p.waitForTimeout(1800);                                     // i numeri «salgono» (animazione come Flight Dashboard)
ok(/\+12,9\d/.test(await text("#rXs")) && /−10,[34]\d/.test(await text("#rNs")), "tabella: SX");
ok((await p.getAttribute("#rXf", "class")) === "ok" && (await p.getAttribute("#rNf", "class")) === "bad", "differenze: Max verde, min rosso");
await shot("risultato");

console.log("Salvataggio e archivio");
await p.click("#rSave");
await p.click("#svOk"); await p.waitForTimeout(200);
ok(await p.evaluate(() => window.RZA.rows.length === 0), "senza nome del modello non salva");
await p.fill("#svModel", "Pike Precision 2");
await p.click("#svSup button[data-sup='1']");
await shot("salva");
await p.click("#svOk");
ok(/Pike Precision 2 – Flap salvato/.test(await text("#msgX")), "messaggio «salvato»");
await p.click("#msgOk");
const rows = await p.evaluate(() => window.RZA.rows.map(r => window.RZA.csvRow(r)));
ok(rows.length === 1, "una riga nell'archivio del telefono");
const c = (rows[0] || "").split(";");
ok(c.length === 14 && c[3] === "Pike Precision 2" && c[4] === "Flap" && c[5] === "50" && /^12,9\d$/.test(c[6]) && /^12,9\d$/.test(c[7]) && /^-10,[34]\d$/.test(c[9]) && /^angle-\d+$/.test(c[13]),
  "riga CSV come il hub + uid: " + rows[0]);
ok(/^\d\d\/\d\d\/\d{4}$/.test(c[0]) && /^\d\d:\d\d$/.test(c[1]) && c[2] === "", "data, ora; id vuoto per un modello non in elenco");
await p.click("#rNew");
ok(await until(() => window.RZA.view === "meas" && window.RZA.V[0] === 6), "Nuova misura: di nuovo la SX");
await p.click("#back"); await p.click("#back");
ok(await until(() => window.RZA.V[0] === 1), "freccia: menu della XIAO");
await p.click("#back");
ok(await p.isVisible("#vHome") && /Misura/.test(await text("#hContinue")), "seconda freccia: schermata iniziale, XIAO ancora collegata");
await p.click("#hArch");
ok(/Pike Precision 2 · Flap/.test(await text("#archList")), "archivio: la misura c'è");
ok(/Non collegato/.test(await text("#drvSt")) && /Da inviare al Drive: 1/.test(await text("#drvSt")), "Drive non collegato: 1 misura in coda");
await shot("archivio");
const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#archExport")]);
const csv = fs.readFileSync(await dl.path(), "utf8");
ok(csv.charCodeAt(0) === 0xFEFF && csv.slice(1).startsWith("data;ora;id_modello;modello;superficie;R_mm;max_sx_mm;max_dx_mm;diff_max_mm;min_sx_mm;min_dx_mm;diff_min_mm;zero_dx_sx_mm;uid\r\n") && csv.includes(rows[0] + "\r\n"),
  "CSV esportato: BOM, intestazione di escursioni.csv, riga");

console.log("Goniometro, R, parametri");
await p.click("#back"); await p.evaluate(() => { const f = window.RZA.fake; f.side = 0; f.mountOff = 3; f.surf = 0; }); await p.waitForTimeout(1500);
await p.click("#hContinue");
await p.click("#bA");
ok(await until(() => window.RZA.pop === "goniook"), "Goniometro: zero calcolato");
ok(await until(() => !window.RZA.pop, null, 4000), "la finestra si chiude da sola");
await p.fill("#mR", "100"); await p.press("#mR", "Enter");
ok(await until(() => window.RZA.V[2] === 100), "R 100 mm mandata alla XIAO (setr)");
await surf(10); ok(/\+17,3\d/.test(await text("#mBig")) && /10,0°/.test(await text("#mDeg")), "mm e gradi con R 100: " + await text("#mBig") + " " + await text("#mDeg"));
await shot("goniometro");
await goHome(); await p.click("#hSetup");
ok(await p.isVisible("#rail .tab[data-v=setup][aria-selected=true]"), "barra dei pomelli: Set up acceso");
await p.click(".acc-h[data-acc=xiao]"); await p.click(".acc-h[data-acc=dir]");
ok(await p.inputValue("#pCtol") === "0.50", "parametri letti dalla XIAO (tolleranza 0,50)");
await p.fill("#pCtol", "0.8"); await p.click("#pSend");
ok(await until(() => window.RZA.V[19] === 80), "nuova tolleranza mandata (setp;ctol)");
await p.click("#dxCome"); ok(await p.evaluate(() => localStorage.getItem("ang_dxgirata")) === "false" && (await p.getAttribute("#dxCome", "class")).includes("pri"), "Setup: XIAO sulla DX «come sulla SX» salvato");
await p.click("#dxGir"); ok(await p.evaluate(() => localStorage.getItem("ang_dxgirata")) === "true", "Setup: XIAO sulla DX «girata» (predefinito)");
await p.selectOption("#modeSel", "dark"); ok(await p.evaluate(() => getComputedStyle(document.body).backgroundColor) === "rgb(27, 31, 37)", "tema Scuro (come Flight Dashboard)");
await p.click("#vSetup [data-lang=en]");
ok(/XIAO parameters/.test(await text("#vSetup")), "lingua inglese");
await shot("setup");
await p.click("#vSetup [data-lang=fr]"); ok(/Paramètres de la XIAO/.test(await text("#vSetup")), "lingua francese");
await p.click("#vSetup [data-lang=it]"); await p.selectOption("#modeSel", "blue");
{ const [dl2] = await Promise.all([p.waitForEvent("download"), p.click(".acc-h[data-acc=bk]").then(() => p.click("#bkExport"))]);
  const bk = JSON.parse(fs.readFileSync(await dl2.path(), "utf8"));
  ok(bk.format === "rz-angle-backup" && bk.rows.length === 1 && bk.settings.ang_mode === "blue", "copia di sicurezza: impostazioni e misure in un file"); }
await p.click("#rail .tab[data-v=guide]"); ok(/Bluefy/.test(await text("#guideBody")), "guida: istruzioni per Bluefy");

console.log("Due sensori (V3.x «Dual sensor»)");
await goHome(); await p.click("#hContinue"); await p.waitForTimeout(300);
if (await scr() !== 1) await p.click("#back");
ok(await until(() => window.RZA.V[0] === 1), "menu della XIAO");
ok(!(await p.isVisible("#bC")), "senza DX: niente bottone «2 sensori»");
await p.click("#dDx");
ok(await until(() => window.RZA.V[25] === 1), "XIAO DX finta accesa: valore 25 = 1 (collegata)");
ok(await until(() => document.getElementById("bC").offsetParent !== null) && /2 sensori/.test(await text("#bC")) && /DX collegata/.test(await text("#l3")), "menu: bottone «2 sensori (diretta)» e batteria della DX");
await p.click("#bA");
ok(await until(() => window.RZA.pop === "goniook"), "Goniometro con la DX: zero calcolato");
await p.click("#popA");
await p.evaluate(() => { window.RZA.fake.stick = 1; }); await p.waitForTimeout(1600);
ok(await p.isVisible("#dials2") && !(await p.isVisible("#surf")) && await p.isVisible("#mDual"), "Goniometro con la DX: due quadranti e due letture");
{ const tl = await p.getAttribute("#sfBar_L", "transform"), tr = await p.getAttribute("#sfBar_R", "transform");
  ok(/rotate\(-(19|20)\./.test(tl) && /rotate\((11|12)\./.test(tr), "lancette: SX su 20°, DX giù 12° (alettoni) (" + tl + " / " + tr + ")"); }
ok(/\+34,[12]\d/.test(await text("#dNs")) && /20,0°/.test(await text("#dGs")), "SX: mm e gradi (" + await text("#mDual") + ")");
await shot("goniometro-2");
await p.evaluate(() => { window.RZA.fake.stick = 0; }); await p.click("#bB");
ok(await until(() => window.RZA.V[0] === 1), "di nuovo il menu");
await p.click("#bC");
ok(await until(() => window.RZA.pop === "stab") && /Zero di SX e DX/.test(await text("#popT")), "zero di SX e DX insieme");
ok(await until(() => window.RZA.pop === "dirok"), "zero fatto: finestra della diretta");
await p.click("#popA");
ok(await until(() => window.RZA.V[0] === 12 && !window.RZA.pop), "schermata 12 «Diretta»");
ok(await p.isVisible("#mDual") && await p.isVisible("#dTab") && !(await p.isVisible("#mOne")), "due letture (SX, DX) e tabella Max/min");
ok(/Registra/.test(await text("#bA")) && /Menu/.test(await text("#bB")), "registrazione col pulsante (predefinita): Registra / Menu");
ok(await p.isVisible("#sfBar2"), "diretta: c'è anche la lancetta della DX");
const stick = async u => { await p.evaluate(u => { window.RZA.fake.stick = u; }, u); await p.waitForTimeout(1600); };
await stick(1);
ok(/Verso opposto/.test(await text("#l2")), "alettoni: «Verso opposto» riconosciuto da solo");
await p.click("#bA"); await p.waitForTimeout(400);
ok(/\+34,[12]\d/.test(await text("#dXs")) && /−19,[2-4]\d/.test(await text("#dMd")) && /–/.test(await text("#dMs")), "Registra (stick a destra): Max SX e min DX insieme");
await stick(-1); await p.click("#bA"); await p.waitForTimeout(400);
ok(/Risultato/.test(await text("#bA")) && /Ripeti/.test(await text("#bB")) && /registrati/.test(await text("#l1")), "Registra (stick a sinistra): tutti e quattro, bottoni Risultato / Ripeti");
await shot("diretta");
await stick(0); await p.click("#bA");
ok(await until(() => window.RZA.view === "res"), "Risultato");
await p.waitForTimeout(1800);
ok(/2 sensori/.test(await text("#vRes h2")) && !(await p.isVisible("#rZbox")), "Risultato «2 sensori», senza riga dello zero DX");
ok(/\+34,[12]\d/.test(await text("#rXs")) && /\+31,[89]\d|\+32,0\d/.test(await text("#rXd")) && (await p.getAttribute("#rXf", "class")) === "bad",
  "Max SX 34,2 / DX 93 % = 31,9 mm (R 100): differenza rossa (" + await text("#rXs") + " / " + await text("#rXd") + ")");
ok(await p.isVisible("#rFix") && /Correggi DX/.test(await text("#rFixD")), "differenze fuori tolleranza: «Correggi SX» / «Correggi DX»");
await shot("risultato-2");
await p.evaluate(() => { const f = window.RZA.fake; f.auto = false; f.gain = 1; f.stick = -1; });
await p.click("#rFixD");
ok(await until(() => window.RZA.view === "meas" && window.RZA.V[0] === 14), "Correggi DX: schermata 14 «Regola la DX»");
await p.waitForTimeout(1600);
ok(/Regola la DX/.test(await text("#mTitT")) && /Obiettivo: Max SX = \+34,[12]\d/.test(await text("#l1")), "obiettivo: il Max della SX (" + await text("#l1") + ")");
ok((await p.getAttribute("#l2", "class")) === "ok", "corsa DX regolata (100 %): differenza verde (" + await text("#l2") + ")");
await shot("regola-dx");
await p.click("#bA");
ok(await until(() => window.RZA.V[0] === 12), "«Torna al confronto»: di nuovo la diretta, registrazioni azzerate");
await stick(1); await p.click("#bA"); await stick(-1); await p.click("#bA"); await p.waitForTimeout(400); await stick(0); await p.click("#bA");
ok(await until(() => window.RZA.view === "res"), "nuovo Risultato");
await p.waitForTimeout(1800);
ok((await p.getAttribute("#rXf", "class")) === "ok" && (await p.getAttribute("#rNf", "class")) === "ok" && !(await p.isVisible("#rFix")), "ora SX e DX uguali: tutto verde, niente «Correggi»");
await p.evaluate(() => { window.RZA.fake.auto = false; window.RZA.fake.stick = 0; });
await p.click("#rSave"); await p.fill("#svModel", "Pike Precision 2"); await p.click("#svSup button[data-sup='0']"); await p.click("#svOk"); await p.click("#msgOk");
{ const r = await p.evaluate(() => window.RZA.csvRow(window.RZA.rows[window.RZA.rows.length - 1])).then(x => x.split(";"));
  ok(r[4] === "Alettoni" && /^34,[12]\d$/.test(r[6]) && /^34,[12]\d$/.test(r[7]) && r[12] === "", "salvata come il hub (zero DX vuoto): " + r.join(";")); }
await goHome(); await p.click("#hSetup"); await p.click(".acc-h[data-acc=dual]");
ok(/collegata · batteria 72%/.test(await text("#dualSt")) && await p.inputValue("#pNcor") === "3" && await p.inputValue("#pAtol") === "0.30", "Set up: stato della DX, corse 3, tolleranza 0,30");
await p.click("#vSetup [data-lang=en]"); ok(/Two sensors/.test(await text("#vSetup")), "testi in inglese"); await p.click("#vSetup [data-lang=it]");
ok((await p.getAttribute("#dRegP", "class")).includes("pri"), "Set up: registrazione col pulsante (predefinita)");
await p.click("#dRegA");
ok(await until(() => window.RZA.V[32] === 1), "Set up: registrazione automatica scelta (setp;dauto;1)");
await p.click("#rail .tab[data-v=meas]"); await p.waitForTimeout(300);
if (await p.evaluate(() => window.RZA.view) === "res") await p.click("#rMenu"); else if (await scr() !== 1) await p.click("#back");
ok(await until(() => window.RZA.V[0] === 1 && window.RZA.view === "meas"), "di nuovo il menu della XIAO");
await p.click("#bC"); await until(() => window.RZA.pop === "dirok"); await p.click("#popA");
ok(/Fine adesso/.test(await text("#bA")), "automatica: bottoni Fine adesso / Ricomincia");
await p.click("#dAuto");
ok(await until(() => document.querySelectorAll("#dTab .dots i.on").length >= 4, null, 12000), "pallini delle corse uguali");
ok(await until(() => window.RZA.view === "res", null, 40000), "automatica: la misura si chiude da sola (3 corse uguali)");
await p.evaluate(() => { window.RZA.fake.auto = false; window.RZA.fake.stick = 0; });

console.log("Browser senza Bluetooth (Safari su iPhone)");
const p2 = await ctx.newPage(); await p2.addInitScript(() => { try { delete Navigator.prototype.bluetooth; } catch (e) {} Object.defineProperty(navigator, "bluetooth", { value: undefined }); });
await p2.goto(url); await p2.waitForTimeout(300);
ok(await p2.isVisible("#noBt") && /Bluefy/.test(await p2.textContent("#noBt")), "avviso con le istruzioni per Bluefy");
ok(await p2.isDisabled("#hConnect"), "«Collega» disattivato, la demo resta");
if (SHOTS) await p2.screenshot({ path: path.join(SHOTS, String(++nShot).padStart(2, "0") + "-senza-bluetooth.png") });

console.log("Avviso di nuova versione");
{ const p3 = await ctx.newPage();
  await p3.route(/index\.html\?ver=/, r => r.fulfill({ status: 200, contentType: "text/html", body: "<span>RZ Angle V9.9</span>" }));
  await p3.goto(url); await p3.waitForTimeout(2600);
  ok(await p3.isVisible("#upd") && /9\.9/.test(await p3.textContent("#updT")), "versione nuova pubblicata: compare «Nuova versione 9.9 disponibile»");
  const p4 = await ctx.newPage(); await p4.goto(url); await p4.waitForTimeout(2600);
  ok(!(await p4.isVisible("#upd")), "stessa versione: nessun avviso");
  if (SHOTS) await p3.screenshot({ path: path.join(SHOTS, String(++nShot).padStart(2, "0") + "-aggiorna.png") }); }

console.log("Errori");
const v = await p.evaluate(() => window.__v || []);
ok(v.length === 0, "nessuna violazione della CSP" + (v.length ? ": " + v.join(", ") : ""));
ok(errs.length === 0, "nessun errore nella pagina" + (errs.length ? ": " + errs.join(" | ") : ""));
await b.close(); srv.close();
console.log(fails ? `\n${fails} prove FALLITE` : "\nTutte le prove passate");
process.exit(fails ? 1 : 0);
