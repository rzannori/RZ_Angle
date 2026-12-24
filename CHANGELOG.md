# Storico delle versioni

## Video V4.0 — 24 dicembre 2026
- Nuovo `video/RZ-Angle-V4.0.mp4` (1 min 55 s, verticale, con musica scelta da Roberto): foto dei due sensori e del fissaggio a magnete, Goniometro a due quadranti, diretta con Registra, finestra «Differenze rosse», correzione della DX e Risultato coi valori nuovi. Girato con la XIAO finta, senza le schermate demo. Link nel `README.md`. Codice dell'app invariato (V4.0).

## V4.0 «Dual sensor» — 24 dicembre 2026 (nuova revisione principale)
- Richiesta di Roberto: correggere un lato come sul hub (firmware hub V20.0 → V20.5). Il firmware delle XIAO **non cambia** (RZXiao V3.4).
  - Risultato con differenze rosse: finestra **«Differenze rosse»** con la tabella in grande (Max/min, SX, DX, Diff. verde/rossa) e i bottoni **«Va bene così»** (resta il Risultato, si può salvare) / **«Correggi»** → **«Correggi SX / DX»**.
  - Regolazione: in grande e sul quadrante **solo il lato da regolare**, con i segni dell'obiettivo (l'altro lato) e dei valori nuovi; in tabella l'altro lato bianco, il lato regolato **grigio** finché non si registra, differenza verde/rossa; riga di stato «Max/min: differenza x mm», «regola il rosso e Registra», «ancora rosso…», «tutto verde: Torna al confronto».
  - **Registra** lo fa l'app: ≥ +2 mm = Max nuovo, ≤ −2 mm = min nuovo, al neutro niente; registrare di nuovo sostituisce.
  - **«Torna al confronto»** solo con almeno un valore nuovo e Max e min verdi (dove non si è registrato vale il valore di prima): manda `blu`, il Risultato mostra **e salva** i valori nuovi; se fosse ancora rosso la finestra si riapre. **«Annulla»** (prima di registrare) torna al Risultato com'era, **«Ripeti»** cancella i valori nuovi.
  - In più rispetto al hub: le correzioni fatte prima restano (la regolazione parte dal Risultato mostrato, non dai valori della XIAO).
- Prove `node tests/run.mjs`: tutte passate (due valori rossi, un solo rosso, valore registrato ancora rosso, Annulla, Ripeti, Salva coi valori nuovi).
- **Provata da Roberto con le due XIAO vere il 24/12/2026: riuscita.**
- File: `index.html` V4.0, `sw.js` (CACHE `rz-angle-v4.0`), `tests/run.mjs` V4.0, `GUIDA.md` V2.0, `RZ-Angle-Guida-V4.pdf` (prima `…-V3.pdf`), `README.md`.

## GUIDA V1.0 — 22 dicembre 2026 · chiusura della revisione V3 «Dual sensor»
- Nuovi `GUIDA.md` V1.0 e `RZ-Angle-Guida-V3.pdf`: guida d'uso breve, installazione dell'app su PC, Android e iPhone (Bluefy), caricamento del firmware con l'Arduino IDE, scelta del lato DX, costruzione del sensore (XIAO nRF52840 Sense, LiPo 401520, interruttore SS12D00G3, magnete, ricarica).
- Revisione V3 chiusa da Roberto con app **V3.1** e firmware **RZXiao V3.4**; le prossime modifiche saranno V4. Codice dell'app invariato.

## V3.0 «Dual sensor» — 22 dicembre 2026
- **Provata da Roberto con le due XIAO vere (firmware RZXiao V3.3) lo stesso giorno: riuscita.**
- Decisione di Roberto: **due sensori in diretta** (`rz-hub/docs/rzxiao-app.md` sezione 8), passo 2 del piano. Serve il firmware **RZXiao V3.3** su tutte e due le XIAO; con una XIAO V2.x l'app funziona come prima.
- **Menu**: con la DX collegata compare **«2 sensori (diretta)»** e la batteria della DX (anche in fondo alla misura).
- **Diretta**: zero di SX e DX insieme; due letture grandi (SX azzurra, DX arancione) e due lancette; tabella Max/min di SX e DX con i **pallini** delle corse uguali; il **verso** (stesso verso = elevatore/butterfly, verso opposto = alettoni) riconosciuto da solo; **Inverti SX / Inverti DX**; **Fine adesso**, **Ricomincia**, Menu. La misura si chiude da sola quando le ultime corse sono uguali.
- **Risultato «2 sensori»**: Max con Max e min con min, senza la riga dello zero DX; con differenze fuori tolleranza **«Correggi SX» / «Correggi DX»** → **«Regola la SX / DX»**: si vede dal vivo solo quel lato con l'obiettivo preso dall'altro (Max se la superficie è in su, min se in giù) e la differenza verde/rossa → **«Torna al confronto»** (corse azzerate, zeri uguali) → nuovo Risultato. Si salva come sempre (stesso file del hub, zero DX vuoto).
- **Set up**: «Corse uguali per chiudere» e «Tolleranza delle corse» tra i parametri della XIAO; nuova sezione **«Due sensori»** (stato della DX, «Questa XIAO diventa la DX», «Rimetti la XIAO DX come SX», verso della DX).
- **XIAO finta**: bottone «Accendi la XIAO DX»: stick che muove le due superfici (col differenziale), movimento automatico con sosta a fondo corsa, corsa della DX in %, alettoni/elevatore.
- Guida: capitolo 11 «Due sensori in diretta» (IT/EN/FR). Etichetta «Dual sensor» nella pagina di benvenuto.
- Prove `node tests/run.mjs`: tutte passate (aggiunte 22 prove della diretta con la XIAO finta). File: `index.html` V3.0, `sw.js` (CACHE `rz-angle-v3.0`), `tests/run.mjs` V3.0, `README.md`.

## Edizioni — 22 dicembre 2026
- Richiesta di Roberto: **V1.x–V2.x = «Single sensor»**, **V3.x = «Dual sensor»** (due XIAO in diretta, `rz-hub/docs/rzxiao-app.md` sezione 8). L'ultima «Single sensor», la **V2.0**, resta nel ramo GitHub **`v2-single-sensor`**; `main` diventerà la V3.0 «Dual sensor». Solo `README.md` e `CHANGELOG.md`: l'app non cambia.

## V2.0 «Single sensor» — 5 dicembre 2026
- Richiesta di Roberto: **stesse impostazioni, colori, formati e pulsanti di RZ Flight Dashboard** (v2.0.33) e uso anche dal **PC**.
  - **Barra con i pomelli** in metallo e la spia (Home, Misura, Archivio, Guida, Set up): a sinistra sul PC (si allarga col mouse e mostra i nomi), in basso sul telefono.
  - **Barra in alto** come Flight Dashboard: logo, versione e nome della pagina.
  - **Benvenuto «cabina»**: logo RZ 3D, bandierine, «Vai all'app», titolo grande in rilievo, griglia, strisce LED ai lati (mostrano la batteria della XIAO), logo esagonale al centro e pomelli rotondi Collega / Demo / Archivio / Guida, pomello Set up in basso a sinistra.
  - **Set up a sezioni** che si aprono e chiudono: Aspetto (lingua con le bandierine, **tema Blu / Chiaro / Scuro** come Flight Dashboard, animazioni sì/no, pagina di benvenuto all'avvio sì/no), Parametri della XIAO, Verso e montaggio, **Copia di sicurezza** (Esporta / Importa: impostazioni, modelli e misure in un file .json). I vecchi colori a scelta (sfondo, colore principale, barra) sono sostituiti dai tre temi.
  - **PC** (Chrome o Edge con il Bluetooth): nella misura numero e quadrante grandi uno accanto all'altro, bottoni più grandi; sul PC i file si scaricano, sul telefono si condividono.
- Prove: barra dei pomelli, tema Scuro, copia di sicurezza. File: index.html V2.0, sw.js (`CACHE = rz-angle-v2.0`), tests/run.mjs V2.0.

## V1.7 — 3 dicembre 2026
- Richiesta di Roberto: **icona nuova** nello stile delle altre app (RZ Flight Dashboard, RZ Meteo): esagono in metallo 3D con il vetrino blu, l'angolo verde luminoso e la scala da goniometro, su sfondo blu scuro con la griglia leggera. È lo stesso logo della schermata iniziale. Tutte le misure: 512, 192, 180 (iPhone), 32 (favicon) e «maskable» per Android.
- File: `icons/*.png`, `tools/icona/genera.mjs` V1.1, index.html V1.7 (solo versione), sw.js (`CACHE = rz-angle-v1.7`).

## V1.6 — 3 dicembre 2026
- Prova di Roberto con la XIAO vera:
  - **Quadrante specchiato**: positivi in alto, negativi in basso (superficie in su = lancetta in su = numero positivo).
  - Setup → **«Verso della lettura»** (Normale / Invertito): manda `setp;inv;0/1` alla XIAO, dove resta salvato (vale anche col hub). Serve se alzando la superficie il numero esce negativo.
  - Setup → **«XIAO sulla superficie DX»**: «Montata girata» (predefinito, come il hub: sulla DX la lettura dal vivo si inverte) oppure «Come sulla SX» (nessuna inversione). Riguarda solo numero grande, gradi, zero DX e lancetta sulla DX; confronti, risultato e CSV non cambiano (usano |DX| col segno della SX).
- File: index.html V1.6, sw.js (`CACHE = rz-angle-v1.6`), tests/run.mjs V1.6.

## V1.5 — 3 dicembre 2026
- Roberto non vedeva arrivare la V1.4 sul telefono (pubblicata correttamente: il telefono, in particolare Bluefy, teneva la copia vecchia).
  - **Controllo della versione**: all'apertura e ogni volta che si torna all'app (al massimo una volta al minuto), l'app scarica la pagina pubblicata senza cache e confronta il numero di versione; se è più nuova compare in basso **«Nuova versione x.y disponibile · Aggiorna»**. «Aggiorna» cancella la copia salvata e ricarica.
  - **sw.js V1.5**: la pagina si prende **prima dalla rete** (senza la cache del browser); la copia salvata serve solo senza internet o se la rete non risponde entro 4 s.
- Prove: avviso con una versione nuova finta e nessun avviso con la stessa versione. File: index.html V1.5, sw.js V1.5, tests/run.mjs V1.5.

## V1.4 — 2 dicembre 2026
- Prova di Roberto: nelle Escursioni la lettura della **DX era invertita**. Sulla DX la XIAO è montata girata: ora numero grande, gradi, «Zero DX / SX» e finestra «Zero DX OK» si mostrano **col segno della SX**, come già il quadrante, i confronti e il risultato. Nel file CSV niente cambia (stesso formato del hub).
- **Schermi alti** (iPhone 15 Pro): la pagina della misura usa tutta l'altezza: quadrante grande sotto il numero (R accanto al numero), righe più leggibili, bottoni in fondo comodi col pollice; sugli schermi bassi resta il quadrante accanto al numero.
- Prove: nuovo controllo del segno della DX. File: index.html V1.4, sw.js V1.4 (`CACHE = rz-angle-v1.4`), tests/run.mjs V1.4.

## V1.3 — 2 dicembre 2026
- Richiesta di Roberto: quadrante **ruotato di 90° a destra**: perno a sinistra, lancetta orizzontale a 0° (come la superficie), −90° in alto e +90° in basso. Messo **accanto al numero grande**, con R sotto il numero: la scheda della misura è più bassa.
- File: index.html V1.3, sw.js V1.3 (`CACHE = rz-angle-v1.3`). Prove: tutte passate.

## V1.2 — 2 dicembre 2026
- Richiesta di Roberto: oltre i 30° la lancetta della misura usciva dal riquadro e la sua forma non piaceva.
  - Il disegno diventa un **quadrante a semicerchio** da −90° a +90° (lancetta in alto = 0°, positivo a destra): ogni angolo resta visibile, anche flap e crow.
  - **Lancetta nuova**: sottile, in metallo, con la punta verde luminosa e il perno in metallo al centro; scala con tacche ogni 5° e numeri ogni 30°.
  - Tacche di Max e min sul bordo, con la scritta fuori dal quadrante: SX azzurre vuote, DX verdi o rosse come il confronto.
  - Numero grande e righe sotto un po' più compatti.
- File: index.html V1.2, sw.js V1.2 (`CACHE = rz-angle-v1.2`). Prove: tutte passate.

## V1.1 — 26 novembre 2026
- Richiesta di Roberto: **stesso aspetto ed effetti di RZ Flight Dashboard**.
  - Tema **Blu** scuro predefinito (gli altri sfondi restano nel Setup; chi aveva già scelto un tema riparte dal Blu una volta).
  - **Schermata iniziale** come Flight Dashboard: cielo con le montagne, barra di vetro, bandierine IT/EN/FR, logo esagonale 3D
    (con un angolo verde al posto dell'aliante), titolo grande, **schede di vetro** con le icone colorate (Collega, Demo, Archivio, Guida);
    con la XIAO collegata: riga «collegata · batteria» con Scollega e scheda «Continua la misura» che pulsa in verde.
  - **Bottoni in metallo con la spia** (verde = bottone principale) che si abbassano quando si premono; superficie e lingua scelte
    «incassate» con la scritta verde luminosa; bottone «?» rotondo in metallo.
  - **Animazioni**: gli elementi di ogni pagina entrano dal basso uno dopo l'altro; nel Risultato i numeri «salgono» da zero;
    finestre e badge si aprono «a scatto»; barra di avanzamento dello zero luminosa.
- Misura: numeri con caratteri da strumento, barra colorata in cima alla scheda (verde, ambra durante lo zero, rossa se scollegata o
  zero DX da regolare) e **disegno della superficie** che si muove dal vivo (cerniera a sinistra, scala ±25°): tacche di Max/min
  registrati sulla SX; sulla DX le tacche della SX tratteggiate in azzurro e quelle della DX verdi o rosse come il confronto.
- Prove: 55 controlli (attesa della nuova animazione del risultato; decimali con tolleranza per il «rumore» della XIAO finta).
- File: index.html V1.1, sw.js V1.1 (`CACHE = rz-angle-v1.1`), tests/run.mjs V1.1.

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
