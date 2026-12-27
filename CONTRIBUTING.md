# Lavorare sul progetto

## Comandi

```bash
npm ci
npm run dev       # http://localhost:5173, voce del browser
npm test          # contenuti + test
npm run lint
npm run build
docker compose up -d --build
```

## Regole

- L'interfaccia e le spiegazioni sono in italiano; codice e commenti in inglese.
- Tutto ciò che cambia da una lingua all'altra sta in `src/languages/<lingua>/` (contratto in `types.ts`). Le pagine in `src/features/` non nominano mai una lingua.
- I contenuti stanno in `content/` e non si modificano mai in `public/content/`, che è generato.
- Ogni parola straniera usata nel corso deve avere una voce nel lessico. Per l'elenco di quelle mancanti:
  ```bash
  COVERAGE_REPORT=/tmp/mancanti npx vitest run src/lib/coverage.test.ts   # scrive /tmp/mancanti.<lingua>
  ```
  Nomi propri e simili vanno in `content/<lingua>/check/allowed.txt`.
- Una parola che ricompare a un livello più alto con un nuovo significato arricchisce la voce esistente.
- In un esercizio a scelta, ogni opzione sbagliata ha il suo perché (`w`). Una sola opzione deve essere giusta: se un'altra è difendibile, si cambia la frase.
- Il testo russo porta sempre l'accento tonico, tranne sulle parole di una sillaba e su «ё».
- Le forme cimbre vengono solo da fonti pubbliche citate nei Crediti; quelle incerte sono segnate «da verificare».

## Identificatori da non cambiare

I dati salvati nel browser puntano al contenuto tramite id. Cambiarli fa perdere i progressi.

- Unità: `g:A1:01`, `s:A2:03`, con il prefisso della lingua dopo il tedesco (`es:g:A1:01`). Il numero è la posizione nel file: **i nuovi argomenti si aggiungono in fondo**.
- Parole: livello, categoria e parola.
- Esercizi nel ripasso: unità più il testo della domanda.
- Chiavi di `localStorage`: `loquela-progress`, `loquela-review`, `loquela-settings`, `loquela-language`. Se cambiano, si aggiunge il passaggio in `src/store/migrate.ts`.

## Aggiungere una lingua

1. `content/<codice>/` con lessico, grammatica, situazioni e `check/allowed.txt`.
2. `src/languages/<codice>/` con un `LanguagePack`, comprese le forme da allenare in `drills.ts`.
3. Il codice in `LangCode`, in `LANGUAGES` (`registry.ts`), nelle espressioni di `src/store/review.ts` e nelle voci di `docker-compose.yml`.

### Aggiungere una variante

Una variante (per esempio il cimbro di Luserna e quello dei Sette Comuni) è un corso a sé: si seguono gli stessi passi, con un codice proprio (`cim-7comuni`), lo stesso `name` e il campo `variety` nel `LanguagePack`. Il selettore raggruppa da solo i corsi con lo stesso nome. Le forme di varianti diverse non si mescolano mai nello stesso corso.
