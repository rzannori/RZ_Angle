# RZ Angle + RZXiao «Dual sensor» — Guida
**Versione della guida V2.0 — 24 dicembre 2026** · app **RZ Angle V4.0** · firmware **RZXiao V3.4** (`RZXiao_v3.4`)

Revisione V4: la correzione di un lato funziona come sul hub (V20.5). Il firmware delle XIAO è lo stesso della V3 (V3.4).

---

## 1. Che cos'è
- **RZXiao**: un incidenzimetro grande quanto una scatoletta da 3 cm. Dentro c'è una **Seeed XIAO nRF52840 Sense**, con un sensore di inclinazione, una piccola batteria LiPo e un interruttore. Si fissa alla superficie mobile **con un magnete**.
- **RZ Angle**: l'app che legge le XIAO via **Bluetooth**, da telefono o da PC. Non servono il hub né un account.
- Con **due XIAO** (SX e DX) si misurano le due superfici **insieme** (alettoni, flap, elevatore, V-tail…). La DX si collega da sola alla SX e il telefono vede solo la SX («RZXiao-SX»).

## 2. Guida d'uso in breve

### Colori del LED della XIAO
| LED | Significato |
|---|---|
| blu lampeggiante | accesa, aspetta il telefono |
| verde | collegata al telefono |
| viola lampeggiante | XIAO DX che cerca la SX |
| rosso lampeggiante (cavo USB) | in carica (il Bluetooth resta spento) |
| verde fisso (cavo USB) | carica finita |

### Collegare
1. Accendi la XIAO (o le due XIAO) con l'interruttore.
2. Apri RZ Angle e premi **«Collega RZXiao»**. Scegli **RZXiao-SX** e conferma.
3. Se il collegamento cade, l'app prova da sola a ricollegarsi; altrimenti premi «Ricollega».
4. Il hub deve essere spento: la XIAO accetta un solo collegamento alla volta.

### Goniometro
1. Menu → **Goniometro**, con la superficie ferma al neutro: lo zero si fa da solo in 2 secondi.
2. Muovi la superficie. Il numero grande sono i **mm al bordo d'uscita**, sotto ci sono i gradi.
3. **R** è la distanza dalla cerniera al punto dove appoggia la XIAO: si cambia nel campo R in qualsiasi momento.
4. Con la **DX collegata** vedi due quadranti uno di fronte all'altro (SX a sinistra, DX a destra) con le due letture.

### Escursioni con un solo sensore
1. Menu → **Escursioni**, con la XIAO sulla SX al neutro: zero automatico.
2. Fondo corsa in su → **Registra Max**; in giù → **Registra min**; poi **Avanti**.
3. Sposta la XIAO sulla DX al neutro: l'app se ne accorge. Porta a 0 la differenza col trim, poi registra Max e min.
4. **Risultato**: verde = uguale alla SX entro la tolleranza, rosso = diversa.

### Due sensori in diretta
1. Monta le due XIAO sulle due superfici, al neutro. Menu → **«2 sensori (diretta)»**: lo zero di SX e DX si fa insieme.
2. Porta lo stick a un fondo corsa e premi **Registra**, poi all'altro fondo corsa e di nuovo **Registra**. Ogni superficie si segna da sola come **Max** (in su) o **min** (in giù), anche con gli alettoni che vanno in verso opposto.
3. Controllo: con la superficie in su il numero deve essere **positivo** su tutte e due. Se una è al contrario, premi **Inverti SX** o **Inverti DX**.
4. **Risultato**: si confronta Max con Max e min con min.
5. Se c'è una differenza **rossa** si apre la finestra **«Differenze rosse»** con la tabella:
    - **Va bene così**: resta il Risultato e puoi salvare;
    - **Correggi** → scegli **Correggi SX** o **Correggi DX**.
6. Se preferisci, in Set up → «Due sensori» c'è la registrazione **automatica**: muovi lo stick più volte e la misura si chiude da sola quando 3 corse sono uguali.

### Correggere un lato
1. In grande e sul quadrante vedi **solo il lato da regolare**. I segni vuoti sul quadrante sono l'**obiettivo** (l'altro lato).
2. In tabella l'altro lato è bianco. Il lato che regoli è **grigio** (valori vecchi) finché non registri. La differenza è verde o rossa.
3. Regola la corsa col radiocomando. Porta la superficie a fondo corsa: la riga dice «Max: differenza x mm» (o «min»), verde o rossa dal vivo.
4. Premi **Registra**: in su diventa il Max nuovo, in giù il min nuovo. Al neutro non registra niente. Se registri di nuovo, il valore viene sostituito.
5. Quando Max e min sono **verdi** compare **«Torna al confronto»**. Se all'inizio era rosso solo il Max, basta registrare il Max; se erano rossi tutti e due, vanno sistemati tutti e due.
6. «Torna al confronto» riporta al **Risultato coi valori nuovi**, ed è con quelli che si salva. **Annulla** (prima di registrare) torna al Risultato com'era; **Ripeti** cancella i valori nuovi e resti nella regolazione.

### Salvare e archivio
- **Salva**: scegli il modello e la superficie. La misura resta sul telefono (**Archivio**, con esportazione CSV per Excel).
- Con **Google Drive** collegato (Archivio → «Collega Google Drive», account del modellismo) la misura va anche in `RZ Dati / misure / escursioni.csv`, lo stesso file del hub. Collega il Drive **prima** di misurare o a misure finite: passando da Google, il Bluetooth si interrompe.

### Set up
Qui trovi lingua (IT / EN / FR), colori, tolleranze, la sezione «Due sensori» (stato della DX, scelta del lato, Pulsante / Automatica) e la copia di sicurezza.

## 3. Installare l'app
L'indirizzo dell'app è **https://rzannori.github.io/RZ_Angle/**. Non va scaricato niente da uno store: è una pagina web che si installa come app. Quando esce una versione nuova compare «Nuova versione disponibile»: premi **Aggiorna**.

### PC (Windows / Mac)
1. Apri **Chrome** o **Edge**: Firefox non ha il Bluetooth per le pagine web.
2. Vai su https://rzannori.github.io/RZ_Angle/.
3. Installala: icona **«Installa»** a destra nella barra dell'indirizzo, oppure menu ⋮ → «Installa RZ Angle». Comparirà come programma, con la sua icona.
4. Il Bluetooth del PC deve essere acceso. Se il PC non ce l'ha, basta una chiavetta USB Bluetooth 4.0 o superiore.

### Telefono Android
1. Apri **Chrome** e vai su https://rzannori.github.io/RZ_Angle/.
2. Menu ⋮ → **«Installa app»** (o «Aggiungi a schermata Home»).
3. Al primo collegamento concedi i permessi di **Bluetooth** e **posizione**: Android li chiede per cercare i dispositivi Bluetooth.

### iPhone / iPad
1. Safari e Chrome per iPhone **non** possono usare il Bluetooth dalle pagine web.
2. Installa dall'App Store l'app gratuita **«Bluefy – Web BLE Browser»**.
3. In Bluefy apri https://rzannori.github.io/RZ_Angle/ e salvala nei **preferiti** di Bluefy. Apri sempre l'app da lì: l'icona «Aggiungi a Home» di Safari si apre senza Bluetooth.

## 4. Caricare il firmware sulle XIAO (PC, Arduino IDE)
1. Installa **Arduino IDE** 2.x.
2. File → Preferenze → «URL aggiuntivi per il Gestore schede»: aggiungi
   `https://files.seeedstudio.com/arduino/package_seeeduino_boards_index.json`
3. Gestore schede: installa **«Seeed nRF52 Boards»**. **Non** installare la versione «mbed-enabled».
4. Scarica il repository `rz-hub` da GitHub (Code → Download ZIP) e apri `firmware/nodi/RZXiao_v3.4/RZXiao_v3.4.ino`. La cartella deve chiamarsi come il file. Non servono altre librerie.
5. Strumenti → Scheda → «Seeed nRF52 Boards» → **«Seeed XIAO nRF52840 Sense»**; scegli la porta e premi **Carica**.
6. Se la porta non compare, fai un **doppio clic veloce** sul tastino RESET della XIAO. Il LED pulsa e compare la porta: riprova.
7. Il Monitor seriale (115200) all'avvio deve dire **V3.4**.
8. Carica lo **stesso** firmware su tutte e due le XIAO.
9. **Una volta sola**, scegli quale XIAO è la DX:
    1. tieni accesa solo la seconda XIAO e collegala col telefono;
    2. vai in Set up → «Due sensori» → **«Questa XIAO diventa la DX»** (oppure scrivi `lato dx` nel Monitor seriale).
    3. Si riavvia e lampeggia viola. Da quel momento cerca da sola la SX e il telefono non la vede più.

    Segna la DX sulla scatola (per esempio scatola di colore diverso) per non confonderle.

## 5. Realizzazione dei sensori (per ogni XIAO)

### Materiale
| Pezzo | Scelta | Note |
|---|---|---|
| Scheda | **Seeed XIAO nRF52840 Sense** | la versione «Sense», con il sensore LSM6DS3TR-C |
| Batteria | **LiPo 1S 3,7 V con protezione**, tipo **401520** (circa 100 mAh, 20 × 15 × 4 mm) | non sotto 50 mAh: la XIAO ricarica a circa 50 mA |
| Interruttore | **SS12D00G3**, a slitta, piccolo | va sul + della batteria |
| Scatola | stampata 3D (le tue: blu e verde) | foro per USB-C e interruttore, foro per vedere il LED |
| Fissaggio | **magnete** (con perno) incollato sotto la scatola | |
| Altro | filo sottile (AWG 28–30), guaina termorestringente o nastro kapton | |

### Collegamenti
```
  LiPo  + (rosso) ──── piedino CENTRALE dell'interruttore SS12D00G3
  interruttore piedino LATERALE ──── pad BAT+ (sotto la XIAO)
  LiPo  − (nero)  ──────────────────── pad BAT− (sotto la XIAO)
```
- I pad **BAT+** e **BAT−** sono **sotto** la XIAO, vicino al connettore USB-C, e sono indicati sulla scheda.
- Il terzo piedino dell'interruttore resta libero.
- **Attenzione alla polarità**: se inverti + e − la XIAO si rompe. Controlla con il tester prima di saldare l'ultimo filo.
- Salda veloce sui pad, poi isola con guaina o kapton. La batteria non deve toccare i componenti della scheda.

### Ricarica
- Si ricarica dal **connettore USB-C** della XIAO, con l'**interruttore su acceso**: da spento la batteria è staccata e non si carica.
- Durante la carica il LED lampeggia **rosso**, a carica finita diventa **verde fisso**. Col cavo collegato il Bluetooth resta spento. Staccato il cavo, riparte da solo.
- La batteria % si vede nell'app: per la DX accanto a quella della SX.

### Montaggio nella scatola
1. Fissa la XIAO **piatta** sul fondo della scatola, sempre nello **stesso verso** in tutte e due le scatole, con l'USB-C verso il foro.
2. Metti la batteria sopra o accanto alla scheda, ferma con nastro biadesivo, e l'interruttore nel suo foro.
3. Incolla il **magnete** sotto la scatola. Tienilo lontano dall'antenna, cioè dal lato opposto all'USB-C, se possibile. Sulla superficie va una piastrina o un secondo magnete, alla distanza **R** dalla cerniera.
4. Prima prova: Goniometro, superficie in su = numero **positivo**. Se è al contrario: **Inverti** nell'app. La scelta resta salvata nella XIAO.

---
*File: `RZ_Angle/GUIDA.md` V2.0. Dettagli tecnici: `README.md` di RZ_Angle e `rz-hub/docs/rzxiao-app.md`.*
