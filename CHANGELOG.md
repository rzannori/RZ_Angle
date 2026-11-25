# Storico delle versioni

## V1.0 — 25 novembre 2026
- Prima versione (strada «A» decisa da Roberto il 25/11/2026: PWA su GitHub Pages con Web Bluetooth, iPhone tramite Bluefy).
- Collegamento Bluetooth alla XIAO (servizio UART Nordic): righe unite dai pezzi delle notifiche, comandi in coda uno alla volta,
  nuovo tentativo automatico se il collegamento cade, schermo tenuto acceso durante la misura (dove il browser lo permette).
- Goniometro ed Escursioni SX/DX con la **stessa logica del hub** V14.1 (`inclAggiorna`, comandi 0x71/0x72, `popAggiorna`,
  `popBottone`, `risMostra`, `iSalvaConferma`): riga Max/min scelta dall'app, valori DX col segno della SX, differenze |DX| − |SX|,
  finestre di fase, risultato. Sul telefono i numeri hanno il «+».
- Salvataggio sul telefono e su Google Drive in `RZ Dati/misure/escursioni.csv` (formato del hub + `uid`, righe mai doppie);
  modelli da `RZ Dati/modelli.json`; esportazione CSV.
- XIAO finta per la demo (stessa logica di RZXiao.ino V2.0), lingue IT/EN/FR, Setup colori (come RZ Ballast) e parametri della XIAO,
  guida con le istruzioni per Bluefy, avviso se il browser non ha il Bluetooth.
- Prove automatiche `tests/run.mjs` (51 controlli, misura completa con la XIAO finta). Non ancora provata con la XIAO vera.
