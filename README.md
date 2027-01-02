# Loquela: corsi di lingua per italiani

Applicazione ispirata a un lavoro di [@archetipico](https://github.com/archetipico) (Edoardo Ferrari)

**Loquela** è un'unica app per studiare più lingue partendo dall'italiano. Il nome è la parola di Dante per «parlata» (*Inferno*, X). Un selettore in alto sceglie la lingua del momento; ogni lingua ha il suo percorso, la sua grammatica, le sue situazioni, il suo lessico e i suoi progressi. Interfaccia, spiegazioni e traduzioni sono in italiano, con l'equivalente inglese quando aiuta.

| Lingua | Livelli | Stato |
| --- | --- | --- |
| 🇩🇪 Tedesco | A1 → B2 | completo: 91 argomenti, 26 situazioni, circa 2.370 parole |
| 🇪🇸 Spagnolo | A1 → C1 | completo: 62 argomenti, 20 situazioni, circa 1.800 parole |
| 🇫🇷 Francese | A1 → B2 | completo: 48 argomenti, 15 situazioni, circa 1.580 parole |
| 🇷🇺 Russo | A1 → B1 | completo: 36 argomenti, 11 situazioni, circa 1.100 parole |
| Cimbro dei Sette Comuni | A1 → A2 | 29 argomenti, 7 situazioni, circa 765 parole, senza voce; forme ed esempi dal dizionario di Roana, forme incerte segnate «da verificare» |
| Cimbro di Luserna | A1 «primi passi» | modulo introduttivo: 10 argomenti, 2 situazioni, circa 215 parole, senza voce; forme incerte segnate «da verificare» |

Il progetto deriva da **Tebiki**, un'app per il giapponese. Fino alla versione 1 si chiamava Leitfaden, poi Lingue: vedi «Aggiornare dalla versione 1».

Gira tutto in Docker: sul computer serve solo **Docker** (Docker Desktop su macOS e Windows, Docker Engine con il plugin Compose su Linux). Non serve installare Node, Python o altro.

## Il metodo

Ogni lingua usa lo stesso ciclo di apprendimento:

1. **Capire**: grammatica confrontata con l'italiano, poi una situazione reale che la usa.
2. **Automatizzare**: *Forme* genera domande senza fine su verbi e casi con le parole del corso; *Frasi* fa completare, riordinare, scrivere sotto dettatura e tradurre le frasi di esempi e dialoghi.
3. **Ricordare**: *Ripasso* ripropone parole ed esercizi sbagliati dopo 1, 3, 7, 16, 35 e 90 giorni.
4. **Misurare**: *Verifica di livello*, venti domande miste senza aiuti. Con l'80% si passa oltre; serve anche a capire da dove partire.

I limiti: l'app non ti ascolta parlare e non corregge testi liberi. I livelli sono orientati al Quadro comune europeo, ma il lessico è più ridotto di quello che un esame richiede, soprattutto dal B1 in su: affianca letture, ascolti e conversazione.

## Avvio

```bash
docker compose up -d --build
```

Poi apri **http://localhost:8080**.

Il primo avvio impiega qualche minuto: Docker scarica le immagini di base, compila l'app e scarica le voci di tedesco, spagnolo, francese e russo (circa 260 MB in tutto). Dal secondo avvio parte in pochi secondi, e ripartirà da sola anche dopo un riavvio del computer, finché non la fermi.

| Comando | Cosa fa |
| --- | --- |
| `docker compose up -d --build` | compila (se serve) e avvia |
| `docker compose ps` | stato dei due servizi |
| `docker compose logs -f` | log in tempo reale |
| `docker compose down` | ferma tutto |
| `docker compose down --rmi all` | ferma e cancella anche le immagini |

Le impostazioni e i progressi sono salvati nel browser, non nei container: fermare o ricompilare non li cancella.

### Aggiornare dalla versione 1

Il progetto Docker ha cambiato nome. **Prima** di avviare questa versione, ferma la vecchia dalla sua cartella con `docker compose down`, altrimenti la porta 8080 resta occupata. Se usavi un file `.env`, rinomina `LEITFADEN_PORT` e `LEITFADEN_BIND` in `LOQUELA_PORT` e `LOQUELA_BIND`. Progressi e impostazioni passano da soli, purché apra l'app allo stesso indirizzo di prima.

### Usarla dal telefono o dal tablet

Copia `.env.example` in `.env`, imposta `LOQUELA_BIND=0.0.0.0`, poi `docker compose up -d`. Dal telefono, sulla stessa rete Wi-Fi, apri `http://<IP-del-computer>:8080`.

## Cambiare lingua

Il selettore in alto passa da una lingua all'altra **restando sulla stessa pagina**: dalla grammatica di tedesco vai alla grammatica di spagnolo. Lo stesso dalla palette dei comandi (Ctrl+K → «Spagnolo»). Gli indirizzi contengono la lingua (`/es/grammatica`, `/de/lessico`) e si possono salvare nei preferiti. L'app ricorda l'ultima lingua usata.

I progressi sono separati per lingua.

## Cosa c'è per ogni lingua

- **Percorso** (pagina iniziale). Spiega come studiare da solo, propone una settimana tipo e divide ogni livello in **tappe**: qualche argomento di grammatica, una situazione reale che li mette in pratica e gli argomenti di lessico collegati. Mostra cosa hai già completato.
- **Progressi salvati.** Un argomento o una situazione riceve la spunta ✓ quando ne risolvi tutti gli esercizi (riprovare è permesso, mostrare la soluzione no). «Rifai gli esercizi» ti fa esercitare di nuovo senza perdere la spunta; puoi anche segnarlo a mano. Esportazione e importazione (ripasso e verifiche compresi) da Impostazioni → Progressi.
- **Situazioni**, in cinque passi: contesto e cultura; dialogo da ascoltare con **gioco di ruolo**; frasi utili; errori tipici degli italiani; esercizi in cui anche le risposte sbagliate hanno la loro spiegazione.
- **Grammatica**: spiegazione in italiano, riquadro di **confronto con l'italiano**, esempi da ascoltare, esercizi con correzione immediata e spiegazione dell'errore.
- **Ripasso, Frasi, Forme, Verifica di livello**: vedi «Il metodo».
- **Lessico** con flashcard, ricerca che riconosce le **forme flesse**, esempi tradotti.
- **Allenatore del genere** (der · die · das, el · la) con le regole che prevedono il genere dalle desinenze.
- **Pronuncia** spiegata partendo dall'italiano, con alfabeto e **dettato**.
- **Prontuario** con il **coniugatore** per qualsiasi verbo e le tabelle di riferimento.
- **Dizionario completo** (Ctrl+Shift+K): **ogni parola della lingua studiata usata nel corso ha la sua voce**, anche quelle citate nelle spiegazioni in italiano. Un test lo verifica a ogni compilazione.
- **Voce locale** (Piper, nel container `tts`, senza cloud), con la voce del browser come alternativa.

### Tedesco

- Situazioni a Monaco: bar, metro, medico, WG, anagrafe, colloquio, Oktoberfest con il bavarese da capire.
- La correzione segnala le **maiuscole sbagliate** e accetta «ae/oe/ue/ss» al posto di ä/ö/ü/ß, ma distingue *konnte* / *könnte* e *schon* / *schön*.
- Lessico con articolo, plurale, declinazione completa, forme verbali, reggenze («warten auf + Akk»).
- Prontuario: coniugatore (forti, misti, separabili, riflessivi, Konjunktiv II, passivo) e **declinatore** articolo + aggettivo + nome.

### Spagnolo

- Spagnolo di Spagna, con le varianti americane spiegate dove servono (voseo argentino, lessico messicano). Pensato anche per chi **ripassa** verso B2/C1: livelli A più snelli, B2 e C1 completi.
- Situazioni in Spagna e America: tapas a Madrid, mercato di Valencia, affitto di un appartamento, colloquio a Barcellona, reclamo all'aeroporto, conto in banca, riunione, dibattito sul turismo di massa, conflitto con il vicino, voseo a Buenos Aires, presentazione a un congresso, negoziazione a Bilbao, intervista radio, ironia messicana.
- Grammatica fino al C1: tutti gli usi del congiuntivo, periodo ipotetico, concordanza dei tempi, discorso indiretto, ser/estar, valori di «se», perifrasi, registro formale, enfasi, verbi con preposizione, espressioni idiomatiche, varietà.
- La correzione perdona un accento dimenticato (*dificil*), ma non quando cambia la parola: *hablo* / *habló*, *si* / *sí*.
- Coniugatore completo: tutti i tempi dell'indicativo e del congiuntivo (forme in -ra e in -se), imperativo affermativo e negativo, cambi vocalici, composti (mantener, devolver), verbi pronominali.
- La ricerca riconosce anche pronomi attaccati (dímelo, pásenos), superlativi (riquísimo), voseo (tenés) e numeri (doscientas).

### Francese

- Francese di Francia, con il Belgio, la Svizzera e il Québec dove cambiano (septante, souper, char, fin de semaine).
- Situazioni in Francia, Belgio, Svizzera e Québec: boulangerie a Parigi, coworking a Lione, métro, mercato in Provenza, treno soppresso, medico e farmacia, affitto con il «dossier», colloquio a Bruxelles, apéro da amici, reclamo al servizio clienti, riunione a Ginevra, dibattito sulla settimana di quattro giorni, danno da acqua e assemblea di condominio, weekend a Montréal.
- Grammatica fino al B2: passé composé e imparfait con l'accordo del participio, pronomi (anche y, en e doppi), congiuntivo e i suoi casi (je pense que / je ne pense pas que), periodo ipotetico, discorso indiretto, passivo, messa in rilievo, passé simple da riconoscere, registri e varietà.
- La pronuncia spiega lettere mute, vocali nasali, liaison ed elisione partendo dall'italiano.
- La correzione perdona un accento dimenticato (*tres*), ma non quando cambia la parola (*parle* / *parlé*, *ou* / *où*), e accetta l'apostrofo tipografico (j’ai).
- Coniugatore completo per qualsiasi verbo: i tre gruppi con le regole ortografiche (commençons, lève, appelle, préfère, nettoie), gli irregolari e i loro composti, i pronominali con l'elisione (je m'appelle), tutti i tempi con l'ausiliare giusto.
- La ricerca riconosce anche elisioni (l'école, qu'il), gruppi con trattino (dis-moi, a-t-il, quatre-vingt-dix) e femminili e plurali (meilleure, journaux).

### Russo

- Tutto il testo russo porta l'**accento tonico** (molóko → молоко́); l'audio e la ricerca lo ignorano. Il cirillico usa caratteri inclusi nell'app (Golos Text e PT Serif) che mettono l'accento sopra la vocale giusta.
- La **pronuncia** parte dall'alfabeto: lettere uguali all'italiano, «falsi amici» (В, Н, Р, С, У, Х), lettere nuove, vocali dure e molli, riduzione di о ed е non accentate.
- **Tastiera cirillica** (ЙЦУКЕН) sotto gli esercizi. Si può anche scrivere in caratteri latini: privet, spasibo, horosho, zdravstvujte, šči. La risposta viene accettata, segnalando la grafia.
- Situazioni a Mosca e Pietroburgo: caffè, presentazioni al corso, metropolitana, mercato, medico, treno Sapsan, cena da amici, affitto, colloquio di lavoro, problema in banca, discussione sul «Maestro e Margherita».
- Grammatica fino al B1: i sei casi al singolare e al plurale, aspetto (anche nei casi difficili), verbi di moto con e senza prefisso, imperativo, verbi in -ся, comparativo, кото́рый, condizionale con бы, что́бы, participi, gerundi, discorso indiretto con ли, frasi impersonali, numerali con date e anni.
- Il **coniugatore** mostra presente (o futuro semplice dei perfettivi), passato, futuro composto, imperativo e gerundio, con il partner d'aspetto. Il **prontuario** ha le tabelle di casi, preposizioni, pronomi, aspetto, verbi di moto, numeri e aggettivi.
- Il trainer **он · она́ · оно́** allena il genere dei nomi con le regole delle desinenze e le eccezioni (па́па, пальто́, nomi in -ь).
- La ricerca riconosce le forme declinate e coniugate (в Москве́ → Москва́, напишу́ → писа́ть, друзья́ми → друг, ушла́ → уйти́).

### Cimbro

Il cimbro ha **due corsi separati**, uno per variante. Nel selettore stanno sotto la stessa lingua, ma lessico, grammatica, grafia e progressi sono distinti.

#### Dei Sette Comuni (Altopiano di Asiago)

- Copre **A1 e A2**. Forme ed esempi vengono dal [dizionario online](https://dizionario.cimbri7comuni.it/) dell'Istituto di Cultura Cimbra di Roana, curato da Luca Panieri, nella sua grafia normalizzata. Le frasi composte per il corso e le forme dedotte sono segnate **«da verificare»**.
- A1: grafia e pronuncia, saluti, *sainan* e *haban*, generi e aggettivi, plurali e diminutivi, presente, domande e pronomi attaccati al verbo, negazione, modali, preposizioni e possessivi, passato, numeri e calendario, confronto con Luserna. Tre situazioni sull'Altopiano.
- A2: pronomi oggetto attaccati, imperativo, riflessivi, verbi con particella, comparativi, luoghi, relative con *ba*, discorso indiretto e congiuntivo, frasi con se e quando, condizionale, futuro, passivo, gerundio, quantità, e una lettura dal catechismo cimbro del 1842. Quattro situazioni: il dottore, il mercato di Asiago, la malga, la leggenda delle donnette beate.
- Un prontuario e le forme da allenare (presente, participi, plurali, condizionale, comparativo).
- Altre fonti, di pubblico dominio: [Dar kloane catechismo](https://archive.org/details/bub_gb_qW0HAAAAQAAJ) (Padova 1842), J. A. Schmeller, [dizionario cimbro](https://archive.org/details/10922281bsb) (Vienna 1855), B. Frescura, [Fra i Cimbri dei Sette Comuni vicentini](https://archive.org/details/FrescuraFraCimbri) (1898). Per tempi e modi del verbo: L. Panieri, [Studi Germanici 27](https://apeiron.iulm.it/bitstream/10808/66847/1/06.SG27_Panieri.pdf) (2025).
- Riferimenti per proseguire, non consultabili online: L. Panieri, *De Zimbrische Zunga von Siban Komaün. Grammatica* (Roana 2022).
- **Non c'è una voce sintetica**: i pulsanti di ascolto e il dettato non compaiono.

#### Di Luserna

- È un **modulo introduttivo** (A1 «primi passi»), pensato come complemento alle video-lezioni gratuite del Kulturinstitut Lusérn (corsi.istitutocimbro.it), che restano il corso di riferimento.
- La grammatica normativa (L. Panieri e altri, *Bar lirnen z'schraiba un zo reda az be biar*, 2006) e il dizionario Zimbarbort completo non sono consultabili online. Il modulo usa solo forme trovate in fonti pubbliche, elencate nei Crediti: dizionario e pubblicazioni dell'Istituto Cimbro, dizionario della scuola di Folgaria-Lavarone-Luserna, Wikipedia, studi di linguistica. Dove le fonti non bastano o si contraddicono, il testo dice **«da verificare»**.
- A1: grafia e pronuncia, saluti e presentazioni, pronomi, *soin* e *håm*, articoli e genere, presente regolare, modali, ordine delle parole e negazione, passato, numeri, colori, mesi e stagioni. Due situazioni a Luserna, un prontuario con le tabelle.
- **Non c'è una voce sintetica**: i pulsanti di ascolto e il dettato non compaiono. Per l'ascolto servono i video dei corsi KIL.
- Con la grammatica di Panieri o i materiali dei corsi KIL il modulo si può estendere ad A1 completo e A2: basta aggiungere i file in `content/cim/`.

## Struttura

```
content/<lingua>/vocab/a1.txt …    lessico, una parola per riga (formato nell'intestazione dello script)
content/<lingua>/grammar/a1.mjs …  argomenti di grammatica con esempi ed esercizi
content/<lingua>/scenes/a1.mjs …   situazioni: dialoghi, frasi utili, errori tipici, esercizi
content/<lingua>/check/allowed.txt eccezioni per il controllo del dizionario (nomi propri, desinenze…)
content/shared/italian.txt         parole italiane, per distinguere le spiegazioni dal testo da studiare
scripts/build-content.mjs          valida i contenuti e genera public/content/<lingua>/*.json
src/languages/<lingua>/            il «pacchetto» di ogni lingua: coniugazione, forme, pronuncia,
                                   regole del genere, prontuario, forme da allenare
src/languages/registry.ts          elenco delle lingue disponibili (le varianti di una lingua sono corsi con lo stesso nome)
src/features/                      le pagine (comuni a tutte le lingue); training/ ha ripasso, frasi, forme, verifica
src/store/                         dati salvati nel browser: progressi, ripasso, impostazioni
tts/                               server vocale (Python + Piper, una voce per lingua) e il suo Dockerfile
docker/nginx.conf                  nginx: app + proxy verso il server vocale
Dockerfile, docker-compose.yml     compilazione e avvio
```

## Aggiungere o correggere contenuti

1. Modifica i file in `content/<lingua>/`. Per esempio, una nuova parola in `content/es/vocab/a2.txt`:
   ```
   n | nevera | f | neveras | frigorifero | fridge | La leche está en la nevera. = Il latte è in frigo.
   ```
2. Ricompila: `docker compose up -d --build`.

La compilazione si ferma se un contenuto è incompleto (un nome senza genere o plurale, un esercizio senza la risposta tra le opzioni, un esempio senza traduzione), se un test del coniugatore fallisce, o se nel corso compare una **parola della lingua studiata senza voce nel dizionario**. Il messaggio dice la parola e dove si trova: aggiungila nel lessico oppure, se è un nome proprio o una parola straniera, in `content/<lingua>/check/allowed.txt`.

## Problemi

- **La pagina non si apre.** Controlla `docker compose ps`: `app` deve essere «running». Se la porta 8080 è occupata, imposta `LOQUELA_PORT=8090` in `.env`.
- **Non sento la voce.** Vai in Impostazioni → Audio: la riga «Motore locale» dice se il servizio vocale risponde per la lingua attuale. Al primo uso di una lingua servono alcuni secondi per caricarne la voce. Puoi controllare con `docker compose logs tts`. Nel frattempo l'app usa la voce del browser, se l'opzione è attiva.
- **La compilazione di `tts` fallisce durante il download delle voci.** Serve la connessione a huggingface.co. Se la tua rete la blocca, in `.env` puoi indicare un altro indirizzo con `TTS_VOICE_BASE_URL`.
- **Voce diversa.** In `.env` cambia `TTS_VOICES` (per esempio `es=es_MX-ald-medium` per lo spagnolo messicano; vedi `.env.example`), poi `docker compose build tts && docker compose up -d`.

## Sviluppo (facoltativo, richiede Node 22)

```bash
npm ci
npm test          # contenuti, coniugatori, correzione, ripasso, copertura del dizionario
npm run dev       # http://localhost:5173 (la voce funziona tramite la voce del browser)
```

Regole e convenzioni: [`CONTRIBUTING.md`](CONTRIBUTING.md). Cosa manca: [`ROADMAP.md`](ROADMAP.md).

## Licenze

Il codice è MIT, come Tebiki (vedi `LICENSE` e `LICENSE.tebiki`). Il motore Piper è GPL-3.0; le voci sono indicate con le loro licenze nella pagina **Crediti** dell'app. I caratteri Fraunces e Hanken Grotesk sono SIL OFL 1.1. I contenuti didattici sono stati scritti per questo progetto.
