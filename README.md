# RZ Angle

App per telefono dell'incidenzimetro **RZXiao** (Seeed XIAO nRF52840 Sense): la si usa **senza il hub**, collegandosi via **Bluetooth**.
È una PWA (pagina web installabile) pubblicata su GitHub Pages: **https://rzannori.github.io/RZ_Angle/**

Fa le stesse cose del hub RZ Hub (pagine 12–15 del display):
- **Goniometro**: mm al bordo d'uscita e gradi, con R modificabile in qualsiasi momento;
- **Escursioni SX/DX**: zero automatico sulla SX, Registra Max / min, zero DX da portare a 0 col trim, confronto verde/rosso, risultato;
- **salvataggio** sul telefono e su Google Drive in `RZ Dati / misure / escursioni.csv` (stesso file e formato del hub, più la colonna `uid`);
- esportazione CSV per Excel, lingue IT/EN/FR, colori come RZ Ballast Archive, parametri della XIAO, guida;
- **XIAO finta** (demo) per provare l'app senza la scheda;
- aspetto di **RZ Flight Dashboard** (dalla V1.1): tema Blu, schermata iniziale col cielo, bottoni in metallo con la spia, animazioni, quadrante con la lancetta che segue la lettura (semicerchio verticale: +90° in alto … −90° in basso dalla V1.6).


> **Guida completa** (uso, installazione su PC e telefono, firmware, costruzione dei sensori): [`GUIDA.md`](GUIDA.md) · PDF da stampare: [`RZ-Angle-Guida-V4.pdf`](RZ-Angle-Guida-V4.pdf).
> **Video** della V4.0 (1 min 55 s): [`video/RZ-Angle-V4.0.mp4`](video/RZ-Angle-V4.0.mp4) — sensori, Goniometro a due quadranti, diretta con Registra, «Differenze rosse» e correzione della DX.
> Revisione **V3 «Dual sensor» chiusa** il 22/12/2026 con app V3.1 e firmware RZXiao V3.4. **V4.0** (24/12/2026): correzione di un lato come il hub V20.5; il firmware delle XIAO non cambia (V3.4).

## Edizioni
| Edizione | Versioni | Cosa fa | Dove |
|---|---|---|---|
| **Single sensor** | V1.x – V2.x | una XIAO: SX poi DX | ultima: V2.0, ramo GitHub **`v2-single-sensor`** |
| **Dual sensor** | V3.x | in più: due XIAO («RZXiao-SX» + «RZXiao-DX») in diretta; la modalità a 1 sensore resta | ultima: V3.1 (chiusa il 22/12/2026) |
| **Dual sensor** (correzione come il hub) | V4.x | come la V3, con la correzione di un lato del hub V20.5 | ramo `main`: **V4.0**, provata con le XIAO vere il 24/12/2026 (serve il firmware RZXiao **V3.4** su tutte e due le XIAO) |

## Due sensori (dalla V3.0)
Con la XIAO DX accesa e collegata alla SX il **Goniometro** mostra due quadranti uno di fronte all'altro (V3.1) e nel menu compare
**«2 sensori (diretta)»**: zero di SX e DX insieme, poi stick a un fondo corsa → **Registra**, all'altro → **Registra** (V3.1: ogni
superficie si segna da sola come Max o min dal suo segno); in Set up si può scegliere la registrazione **automatica** (corse ripetute,
si chiude da sola con 3 corse uguali entro 0,3 mm). Il Risultato confronta Max con Max e min con min; con differenze rosse
si apre la finestra **«Differenze rosse»** (V4.0, come il hub V20.5): **«Va bene così»** oppure **«Correggi»** → **SX / DX**. Nella regolazione
si vede solo quel lato; **Registra** (lo fa l'app) prende il Max o il min nuovo, e quando Max e min sono verdi **«Torna al confronto»**
riporta al Risultato coi valori nuovi (anche nel Salva). La scelta SX/DX
di ogni XIAO si fa una volta (Set up → «Due sensori»). La XIAO finta ha anche la DX (stick, movimento automatico, corsa della DX).

## Aspetto (dalla V2.0)
Come **RZ Flight Dashboard v2**: barra con i pomelli in metallo (a sinistra sul PC, in basso sul telefono), benvenuto «cabina» con il titolo grande e le strisce LED (che mostrano la batteria della XIAO), Set up a sezioni: **Aspetto** (lingua, tema Blu / Chiaro / Scuro, animazioni, benvenuto all'avvio), **Parametri della XIAO**, **Verso e montaggio**, **Copia di sicurezza** (impostazioni, modelli e misure in un file, per cambiare telefono o passare al PC).

## Quale browser
| Telefono | Browser |
|---|---|
| Android | **Chrome** (si può installare come app: menu ⋮ → Installa app) |
| iPhone / iPad | **Bluefy – Web BLE Browser** (gratis, App Store). Safari e Chrome per iPhone **non** hanno il Web Bluetooth. Salvare l'indirizzo nei preferiti di Bluefy. |
| Computer (Windows, Mac) | **Chrome o Edge** aggiornati, con il Bluetooth del PC acceso (sul PC la misura mostra numero e quadrante grandi, uno accanto all'altro) |

La XIAO accetta **una sola connessione alla volta**: o il hub o il telefono.

## Versioni
| File | Versione |
|---|---|
| `index.html` (tutta l'app) | **V4.0** «Dual sensor» |
| `sw.js` (offline, pagina prima dalla rete; `CACHE = rz-angle-v4.0`) | V1.5 (solo `CACHE` cambiata) |
| `tests/run.mjs` (prove) | V4.0 |
| `video/RZ-Angle-V4.0.mp4` (video dimostrativo) | V4.0 |
| `GUIDA.md` + `RZ-Angle-Guida-V4.pdf` (guida d'uso, installazione, firmware, costruzione dei sensori) | V2.0 |

Storico in `CHANGELOG.md`; ogni rilascio ha un tag `vX.Y`. Il firmware della XIAO e la documentazione del protocollo stanno nel repository **rz-hub** (`firmware/nodi/RZXiao_v3.4/`, `docs/rzxiao-app.md`).

## Struttura
- `index.html` — tutta l'app (HTML, stile e un solo script).
- `manifest.json`, `sw.js`, `icons/` — installazione e funzionamento offline.
- `tools/csp.py` — **dopo ogni modifica a `index.html`**: `python3 tools/csp.py` (aggiorna l'hash dello script nella Content-Security-Policy, altrimenti l'app resta vuota).
- `tools/icona/genera.mjs` (V1.1) — rigenera le icone dal logo 3D della schermata iniziale (`<symbol id="rzA">` in `index.html`).
- `tests/run.mjs` — prove automatiche: `node tests/run.mjs` (Playwright + Chromium; con `SHOTS=<cartella>` salva le schermate). Fanno una misura completa con la XIAO finta.
- Nuova versione: cambiare la versione in `index.html` (storico in cima, `APP_VER` nello script, «v x.y» e «RZ Angle Vx.y» nella schermata iniziale) e `CACHE` in `sw.js`. L'app confronta `APP_VER` con «RZ Angle Vx.y» della pagina pubblicata e, se è più nuova, mostra «Aggiorna».

## Protocollo (in breve)
Servizio UART Nordic `6e400001-b5a3-f393-e0a9-e50e24dcca9e`: la XIAO **notifica** sulla TX (`…0003`) 4 volte al secondo una riga
`RZN1;rzstick;RZXiao-SX;<num>;<25 valori (firmware V2.x) o fino a 33 (V3.x: DX, corse, modo di registrazione)>` (mm e gradi in centesimi); il telefono **scrive** sulla RX (`…0002`) i comandi `RZH1;…`
(`gonio`, `incl`, `menu`, `dx`, `blu`, `setr;<R>`, `rec;max`, `rec;min`, `recclr`, `setp;<chiave>;<valore>`, `pdef`, `snd;0/1`; dalla V3.0 anche `incl2`, `regsx`, `regdx`, `confronto`, `setp;inv;t`, `lato;dx`, `adx;…`).
Dettagli in rz-hub `docs/rzxiao-app.md`.

## Google Drive
Stesso progetto Google Cloud «RZ Dati» (client OAuth) di RZ Ballast Archive e RZ Flight Dashboard. Nel progetto va aggiunto
l'**URI di reindirizzamento autorizzato** `https://rzannori.github.io/RZ_Angle/` (l'origine `https://rzannori.github.io` c'è già).
