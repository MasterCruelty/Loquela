// Situazioni B1.

export default [
  {
    title: "Visitare una stanza in un appartamento condiviso",
    place: "Die WG-Besichtigung",
    register: "du",
    intro: `
      Cerchi una stanza in una WG (Wohngemeinschaft, appartamento condiviso) a Monaco. Gli inquilini ti mostrano la casa e ti fanno un piccolo «colloquio» per capire se andrete d'accordo.
      Impari a fare domande precise su affitto, spese, cauzione e regole della casa, e a parlare di te in modo naturale. Ripassi le Wechselpräpositionen e le domande indirette.
    `,
    goals: [
      "Chiedere informazioni su Miete, Nebenkosten, Kaution",
      "Fare domande indirette e cortesi («Darf ich fragen, ob …?»)",
      "Descrivere le proprie abitudini",
      "Capire le regole della convivenza (Putzplan)",
    ],
    dialogue: [
      { s: "Jonas", de: "Hi, du bist Roberto, oder? Komm rein! Ich bin Jonas, und das ist Mia.", it: "Ciao, sei Roberto, vero? Entra! Io sono Jonas e questa è Mia." },
      { s: "Tu", you: true, de: "Hallo, freut mich! Danke, dass ich die Wohnung anschauen darf.", it: "Ciao, piacere! Grazie per avermi permesso di vedere l'appartamento." },
      { s: "Mia", de: "Hier ist das Zimmer. Es hat vierzehn Quadratmeter und ist ab dem ersten November frei.", it: "Questa è la stanza. Ha quattordici metri quadrati ed è libera dal primo novembre." },
      { s: "Tu", you: true, de: "Es ist schön hell. Ist das Zimmer möbliert?", it: "È bella luminosa. La stanza è ammobiliata?" },
      { s: "Jonas", de: "Das Bett und der Schrank bleiben hier, den Rest musst du selbst mitbringen.", it: "Il letto e l'armadio restano, il resto lo devi portare tu." },
      { s: "Tu", you: true, de: "Darf ich fragen, wie hoch die Miete ist und ob die Nebenkosten schon drin sind?", it: "Posso chiedere quanto è l'affitto e se le spese sono già incluse?" },
      { s: "Mia", de: "Die Warmmiete ist 680 Euro, also mit Heizung, Wasser und Internet. Dazu kommen drei Monatsmieten Kaution.", it: "L'affitto «caldo» è 680 euro, cioè con riscaldamento, acqua e internet. In più tre mensilità di cauzione." },
      { s: "Tu", you: true, de: "Okay. Und wie organisiert ihr das Putzen?", it: "Ok. E come vi organizzate per le pulizie?" },
      { s: "Jonas", de: "Wir haben einen Putzplan. Jede Woche ist jemand anderes für Küche und Bad zuständig.", it: "Abbiamo un turno delle pulizie. Ogni settimana tocca a qualcun altro occuparsi di cucina e bagno." },
      { s: "Mia", de: "Und erzähl mal ein bisschen von dir. Was machst du so?", it: "E raccontaci un po' di te. Cosa fai?" },
      { s: "Tu", you: true, de: "Ich arbeite als Ingenieur und ziehe wegen eines neuen Jobs nach München. Ich koche gern und bin eher ruhig, aber ab und zu gehe ich gern mit Mitbewohnern in den Biergarten.", it: "Lavoro come ingegnere e mi trasferisco a Monaco per un nuovo lavoro. Mi piace cucinare e sono piuttosto tranquillo, ma ogni tanto vado volentieri al Biergarten con i coinquilini." },
      { s: "Jonas", de: "Klingt gut! Wir melden uns bis Sonntag bei dir.", it: "Sembra buono! Ti facciamo sapere entro domenica." },
      { s: "Tu", you: true, de: "Super, ich würde mich sehr freuen. Danke euch!", it: "Ottimo, ne sarei molto contento. Grazie a voi!" },
    ],
    phrases: [
      { de: "Ist das Zimmer möbliert?", it: "La stanza è ammobiliata?" },
      { de: "Wie hoch ist die Miete?", it: "A quanto ammonta l'affitto?", note: "Con Miete e Preis si usa «hoch», non «viel»." },
      { de: "die Kaltmiete / die Warmmiete / die Nebenkosten", it: "affitto senza spese / affitto con spese / spese accessorie" },
      { de: "die Kaution (drei Monatsmieten)", it: "la cauzione (tre mensilità)" },
      { de: "Darf ich fragen, ob / wie / wann …?", it: "Posso chiedere se / come / quando …?", note: "Domanda indiretta: verbo in fondo." },
      { de: "Ab wann ist das Zimmer frei?", it: "Da quando è libera la stanza?" },
      { de: "Wer ist für … zuständig?", it: "Chi si occupa di …?" },
      { de: "Ich bin eher ruhig / gesellig.", it: "Sono piuttosto tranquillo / socievole." },
      { de: "Wir melden uns bei dir.", it: "Ti faremo sapere." },
    ],
    pitfalls: [
      { wrong: "Wie viel ist die Miete?", right: "Wie hoch ist die Miete? / Was kostet das Zimmer?", why: "Per affitto, prezzo, stipendio, tasse si dice «hoch» (alto): Wie hoch ist …?" },
      { wrong: "Darf ich fragen, wie hoch ist die Miete?", right: "Darf ich fragen, wie hoch die Miete ist?", why: "Domanda indiretta = subordinata: il verbo va in fondo." },
      { wrong: "Ich arbeite wie Ingenieur.", right: "Ich arbeite als Ingenieur.", why: "«come» nel senso di ruolo/funzione = als. «wie» è paragone (come un ingegnere)." },
      { wrong: "Ich ziehe nach München wegen einem neuen Job.", right: "Ich ziehe wegen eines neuen Jobs nach München.", why: "Nello standard «wegen» vuole il genitivo (il dativo è colloquiale); e il «perché» viene di solito prima del «dove» (TeKaMoLo)." },
    ],
    culture: `
      Trovare casa a Monaco è difficile e caro: le WG fanno veri «casting» (WG-Casting). Presentarsi in modo simpatico e affidabile conta quanto i soldi.
      **Kaltmiete** = solo affitto; **Warmmiete** = con riscaldamento e spese. La cauzione (Kaution) per legge è al massimo tre mensilità di Kaltmiete.
      Dopo il trasloco bisogna registrarsi all'anagrafe entro due settimane (Anmeldung): è la prossima scena.
    `,
    exercises: [
      { p: "Wie ___ ist die Miete?", a: ["hoch"], c: ["hoch", "viel", "groß"], e: "Con Miete/Preis si usa hoch.", w: { "viel": "Si capisce, ma non è idiomatico: «Wie viel kostet …?» va bene, «Wie viel ist die Miete?» no.", "groß": "groß si usa per dimensioni (die Wohnung ist groß)." } },
      { p: "Trasforma in domanda indiretta: «Ist das Zimmer möbliert?» → «Darf ich fragen, …»", a: ["ob das Zimmer möbliert ist", "Darf ich fragen, ob das Zimmer möbliert ist"], e: "Domanda sì/no → ob + verbo in fondo: ob das Zimmer möbliert ist." },
      { p: "Ich arbeite ___ Lehrerin.", a: ["als"], c: ["als", "wie"], e: "Ruolo/funzione → als.", w: { "wie": "«wie eine Lehrerin» = come un'insegnante (paragone), non la tua professione." } },
      { p: "Das Bett steht schon ___ Zimmer. (in + das, stato)", a: ["im"], e: "Stato in luogo → in + dativo: im Zimmer." },
      { p: "Ich stelle den Schreibtisch ___ Fenster. (vor + das, movimento)", a: ["vors", "vor das"], e: "Movimento (wohin?) → accusativo: vor das (vors) Fenster." },
      { p: "Cosa significa «Warmmiete»?", a: ["affitto con riscaldamento e spese"], c: ["affitto con riscaldamento e spese", "affitto d'estate", "affitto senza spese"], e: "Warm = con le spese di riscaldamento (e di solito le altre Nebenkosten).", w: { "affitto d'estate": "Niente a che vedere con la stagione.", "affitto senza spese": "Questa è la Kaltmiete." } },
      { p: "Ti fanno sapere entro domenica: «Wir ___ uns bis Sonntag bei dir.»", a: ["melden"], e: "sich melden bei + dativo = farsi sentire." },
    ],
    words: ["Wohngemeinschaft", "Mitbewohner", "Miete", "Nebenkosten", "Kaution", "Zimmer", "Hausordnung", "zuständig", "sich melden", "umziehen"],
  },

  {
    title: "All'anagrafe: registrare la residenza",
    place: "Im Bürgerbüro",
    register: "Sie",
    intro: `
      In Germania chi si trasferisce deve registrare l'indirizzo all'ufficio comunale (Bürgerbüro; a Monaco il KVR) entro due settimane: è l'**Anmeldung**.
      È una conversazione burocratica tipica: il funzionario usa un linguaggio formale, spesso con il passivo e verbi al Präteritum. Impari a capire le richieste e a chiedere spiegazioni.
    `,
    goals: [
      "Capire le richieste di documenti",
      "Capire il passivo burocratico («muss ausgefüllt werden»)",
      "Chiedere chiarimenti senza imbarazzo",
      "Conoscere le parole chiave: Anmeldung, Meldebescheinigung, Wohnungsgeberbestätigung",
    ],
    dialogue: [
      { s: "Sachbearbeiterin", de: "Guten Morgen. Sie haben einen Termin zur Anmeldung?", it: "Buongiorno. Ha un appuntamento per l'iscrizione anagrafica?" },
      { s: "Tu", you: true, de: "Ja, genau. Ich bin vor einer Woche nach München gezogen und möchte mich anmelden.", it: "Sì, esatto. Mi sono trasferito a Monaco una settimana fa e vorrei registrarmi." },
      { s: "Sachbearbeiterin", de: "Haben Sie das Anmeldeformular ausgefüllt?", it: "Ha compilato il modulo di iscrizione?" },
      { s: "Tu", you: true, de: "Ja, hier ist es. Bei einem Feld war ich mir aber nicht sicher.", it: "Sì, eccolo. Su un campo però non ero sicuro." },
      { s: "Sachbearbeiterin", de: "Das schauen wir gleich an. Außerdem brauche ich Ihren Ausweis und die Wohnungsgeberbestätigung.", it: "Lo guardiamo subito. Inoltre mi servono il suo documento e la dichiarazione del locatore." },
      { s: "Tu", you: true, de: "Entschuldigung, was ist eine Wohnungsgeberbestätigung?", it: "Mi scusi, cos'è una «Wohnungsgeberbestätigung»?" },
      { s: "Sachbearbeiterin", de: "Das ist ein Formular, das von Ihrem Vermieter unterschrieben wird. Darin bestätigt er, dass Sie eingezogen sind.", it: "È un modulo che viene firmato dal suo padrone di casa. Lì conferma che Lei è entrato nell'appartamento." },
      { s: "Tu", you: true, de: "Ach so. Ja, die habe ich dabei.", it: "Ah, ecco. Sì, ce l'ho con me." },
      { s: "Sachbearbeiterin", de: "Gut. Das Feld \"Religion\" müssen Sie nicht ausfüllen, wenn Sie keiner Kirche angehören. Sonst wird Kirchensteuer berechnet.", it: "Bene. Il campo «Religione» non è obbligatorio se non appartiene a una chiesa. Altrimenti viene calcolata la tassa ecclesiastica." },
      { s: "Tu", you: true, de: "Danke für die Erklärung. Bekomme ich eine Bestätigung?", it: "Grazie per la spiegazione. Ricevo una conferma?" },
      { s: "Sachbearbeiterin", de: "Ja, hier ist Ihre Meldebescheinigung. Die brauchen Sie zum Beispiel für die Bank. Ihre Steuer-ID wird Ihnen per Post zugeschickt.", it: "Sì, ecco il certificato di residenza. Le serve per esempio per la banca. Il codice fiscale le verrà spedito per posta." },
    ],
    phrases: [
      { de: "Ich möchte mich anmelden / ummelden / abmelden.", it: "Vorrei registrare / cambiare / cancellare la residenza." },
      { de: "Ich bin am … nach München gezogen.", it: "Mi sono trasferito a Monaco il …", note: "ziehen (trasferirsi) → Perfekt con sein." },
      { de: "Das Formular muss ausgefüllt werden.", it: "Il modulo deve essere compilato.", note: "Passivo con modale: tipico dei testi burocratici." },
      { de: "Bei diesem Feld bin ich mir nicht sicher.", it: "Su questo campo non sono sicuro." },
      { de: "Entschuldigung, was bedeutet …? / Was ist …?", it: "Mi scusi, cosa significa …?" },
      { de: "Brauchen Sie noch etwas von mir?", it: "Le serve altro da me?" },
      { de: "Bekomme ich eine Bestätigung?", it: "Ricevo una conferma?" },
      { de: "Das wird Ihnen per Post zugeschickt.", it: "Le verrà spedito per posta." },
    ],
    pitfalls: [
      { wrong: "Ich habe nach München umgezogen.", right: "Ich bin nach München (um)gezogen.", why: "Trasferirsi è un movimento: Perfekt con sein." },
      { wrong: "Das Formular wird von meinem Vermieter unterschreibt.", right: "… wird von meinem Vermieter unterschrieben.", why: "unterschreiben è forte: participio unterschrieben (e senza ge- per il prefisso inseparabile)." },
      { wrong: "Ich bin nicht sicher bei diesem Feld.", right: "Bei diesem Feld bin ich mir nicht sicher.", why: "«sich sicher sein» con il dativo riflessivo: ich bin mir sicher." },
      { wrong: "Ich möchte mich registrieren.", right: "Ich möchte mich anmelden.", why: "All'anagrafe il verbo è sich anmelden (registrieren si usa per siti web)." },
    ],
    culture: `
      A Monaco l'Anmeldung si fa al **KVR** (Kreisverwaltungsreferat) o nei Bürgerbüro di quartiere, quasi sempre **con appuntamento online**.
      La **Meldebescheinigung** serve per aprire un conto, firmare contratti e altro. Dopo qualche settimana arriva per posta la **Steuer-ID** (codice fiscale tedesco).
      Il campo «religione» determina la **Kirchensteuer** (l'8% dell'imposta sul reddito in Baviera, il 9% in quasi tutti gli altri Länder): compilalo con attenzione.
    `,
    exercises: [
      { p: "Ich ___ letzten Monat nach München gezogen.", a: ["bin"], c: ["bin", "habe"], e: "ziehen (trasferirsi) = movimento → sein.", w: { "habe": "Con haben, «ziehen» significherebbe «tirare» qualcosa." } },
      { p: "Das Formular muss vom Vermieter ___ ___. (unterschreiben, passivo)", a: ["unterschrieben werden"], e: "Modale + participio + werden: unterschrieben werden." },
      { p: "Ihre Steuer-ID ___ Ihnen per Post zugeschickt. (passivo presente)", a: ["wird"], e: "Passivo presente: wird + participio." },
      { p: "Bei diesem Feld bin ich ___ nicht sicher.", a: ["mir"], e: "sich sicher sein → ich bin mir sicher." },
      { p: "Il funzionario usa una parola che non conosci. Cosa dici?", a: ["Entschuldigung, was bedeutet das?"], c: ["Entschuldigung, was bedeutet das?", "Ich verstehe nichts, sprechen Sie Englisch!", "Hä?"], e: "Chiedere il significato con cortesia è normale.", w: { "Ich verstehe nichts, sprechen Sie Englisch!": "Imperativo brusco; chiedi piuttosto «Könnten Sie das bitte erklären?».", "Hä?": "Molto colloquiale, scortese con un funzionario." } },
      { p: "Cos'è la «Meldebescheinigung»?", a: ["il certificato di residenza"], c: ["il certificato di residenza", "il contratto d'affitto", "la carta d'identità"], e: "melden = registrare; Bescheinigung = certificato.", w: { "il contratto d'affitto": "contratto d'affitto = der Mietvertrag.", "la carta d'identità": "carta d'identità = der Personalausweis." } },
    ],
    words: ["Amt", "Behörde", "Formular", "ausfüllen", "anmelden", "Ausweis", "Vermieter", "Steuer", "unterschreiben", "Bescheinigung"],
  },

  {
    title: "Il colloquio di lavoro",
    place: "Das Vorstellungsgespräch",
    register: "Sie",
    intro: `
      Hai un colloquio per un posto da ingegnere in un'azienda di Monaco. Devi presentare il tuo percorso, spiegare perché ti candidi, parlare dei tuoi punti di forza e fare domande.
      Ripassi Perfekt e Präteritum per raccontare il passato, «weil» e «da» per le motivazioni e il Konjunktiv II per parlare di ipotesi.
    `,
    goals: [
      "Raccontare il proprio percorso (Perfekt/Präteritum, seit, nachdem)",
      "Motivare la candidatura (weil, da, um … zu)",
      "Parlare di punti di forza e debolezza",
      "Fare domande sull'azienda e sul contratto",
    ],
    dialogue: [
      { s: "Frau Weber", de: "Guten Tag, Herr Rossi, schön, dass Sie da sind. Erzählen Sie doch bitte etwas über sich.", it: "Buongiorno, signor Rossi, bene che sia venuto. Ci racconti qualcosa di Lei." },
      { s: "Tu", you: true, de: "Gern. Ich habe in Mailand Maschinenbau studiert. Nachdem ich mein Studium abgeschlossen hatte, habe ich sechs Jahre bei einem Automobilzulieferer gearbeitet.", it: "Volentieri. Ho studiato ingegneria meccanica a Milano. Dopo aver concluso gli studi, ho lavorato sei anni presso un fornitore del settore automobilistico." },
      { s: "Frau Weber", de: "Und warum möchten Sie zu uns wechseln?", it: "E perché vorrebbe passare da noi?" },
      { s: "Tu", you: true, de: "Weil mich Ihre Projekte im Bereich Elektromobilität sehr interessieren. Außerdem möchte ich in einem internationalen Team arbeiten, um mich weiterzuentwickeln.", it: "Perché i vostri progetti nell'ambito della mobilità elettrica mi interessano molto. Inoltre vorrei lavorare in un team internazionale per crescere professionalmente." },
      { s: "Frau Weber", de: "Was sind Ihre Stärken?", it: "Quali sono i suoi punti di forza?" },
      { s: "Tu", you: true, de: "Ich bin zuverlässig und arbeite gern im Team. In meinem letzten Projekt war ich für die Koordination mit drei Abteilungen verantwortlich.", it: "Sono affidabile e mi piace lavorare in team. Nel mio ultimo progetto ero responsabile del coordinamento con tre reparti." },
      { s: "Frau Weber", de: "Und Ihre Schwächen?", it: "E i suoi punti deboli?" },
      { s: "Tu", you: true, de: "Mein Deutsch ist noch nicht perfekt, besonders am Telefon. Deshalb besuche ich seit einem Jahr einen Kurs und lerne jeden Tag.", it: "Il mio tedesco non è ancora perfetto, soprattutto al telefono. Per questo frequento un corso da un anno e studio ogni giorno." },
      { s: "Frau Weber", de: "Das merkt man kaum. Haben Sie noch Fragen an uns?", it: "Quasi non si nota. Ha ancora domande per noi?" },
      { s: "Tu", you: true, de: "Ja, ich würde gern wissen, wie die Einarbeitung aussieht und ob es die Möglichkeit gibt, teilweise im Homeoffice zu arbeiten.", it: "Sì, vorrei sapere come è organizzato l'inserimento e se c'è la possibilità di lavorare in parte da casa." },
      { s: "Frau Weber", de: "Die Einarbeitung dauert drei Monate, und zwei Tage Homeoffice pro Woche sind möglich. Wir melden uns nächste Woche bei Ihnen.", it: "L'inserimento dura tre mesi e due giorni a settimana da casa sono possibili. Le faremo sapere la settimana prossima." },
      { s: "Tu", you: true, de: "Vielen Dank für das Gespräch. Ich freue mich auf Ihre Rückmeldung.", it: "Grazie mille per il colloquio. Attendo il vostro riscontro." },
    ],
    phrases: [
      { de: "Ich habe … studiert / eine Ausbildung als … gemacht.", it: "Ho studiato … / ho fatto una formazione come …" },
      { de: "Ich arbeite seit … Jahren als … bei …", it: "Lavoro da … anni come … presso …" },
      { de: "Ich war für … verantwortlich / zuständig.", it: "Ero responsabile di …" },
      { de: "Mich interessiert besonders …", it: "Mi interessa particolarmente …" },
      { de: "Ich möchte mich (beruflich) weiterentwickeln.", it: "Vorrei crescere (professionalmente)." },
      { de: "Meine Stärken sind … / Eine Schwäche von mir ist …", it: "I miei punti di forza sono … / Un mio punto debole è …" },
      { de: "Ich würde gern wissen, ob / wie …", it: "Vorrei sapere se / come …" },
      { de: "Wie sieht die Einarbeitung aus?", it: "Come funziona l'inserimento?" },
      { de: "Ich freue mich auf Ihre Rückmeldung.", it: "Attendo il vostro riscontro." },
    ],
    pitfalls: [
      { wrong: "Ich bin Ingenieur seit sechs Jahren.", right: "Ich bin seit sechs Jahren Ingenieur.", why: "Il complemento di tempo va di solito subito dopo il verbo, prima del resto (TeKaMoLo)." },
      { wrong: "Weil mich interessieren Ihre Projekte.", right: "Weil mich Ihre Projekte interessieren.", why: "weil → verbo in fondo, anche nelle risposte brevi." },
      { wrong: "Ich interessiere mich an Ihren Projekten.", right: "Ich interessiere mich für Ihre Projekte. / Ihre Projekte interessieren mich.", why: "sich interessieren für + accusativo. Con «interessiert an» si usa l'aggettivo: Ich bin an … interessiert." },
      { wrong: "Ich habe Maschinenbau in Mailand studiert gehabt.", right: "Ich habe in Mailand Maschinenbau studiert.", why: "Il «Perfekt doppio» (studiert gehabt) è colloquiale/regionale: per raccontare basta il Perfekt." },
    ],
    culture: `
      I colloqui tedeschi sono strutturati e concreti: preparati a dare **esempi precisi** (progetti, numeri, responsabilità).
      Si usa il Sie salvo diversa indicazione; molte start-up passano al du subito.
      La puntualità è fondamentale: arrivare 5–10 minuti prima.
      In Germania si parla apertamente di **stipendio desiderato** (Gehaltsvorstellung): spesso è chiesto già nella candidatura.
    `,
    exercises: [
      { p: "Nachdem ich mein Studium abgeschlossen ___, habe ich bei Fiat gearbeitet.", a: ["hatte"], e: "Azione anteriore → Plusquamperfekt: abgeschlossen hatte." },
      { p: "Ich möchte zu Ihnen wechseln, weil mich die Projekte sehr ___.", a: ["interessieren"], e: "weil → verbo in fondo; soggetto plurale (die Projekte) → interessieren." },
      { p: "Ich war für das Budget ___. (responsabile)", a: ["verantwortlich", "zuständig"], e: "verantwortlich/zuständig für + accusativo." },
      { p: "Ich lerne Deutsch, ___ in Deutschland zu arbeiten.", a: ["um"], e: "Scopo con stesso soggetto → um … zu." },
      { p: "Ti chiedono «Was sind Ihre Schwächen?». Quale risposta è più efficace?", a: ["Mein Deutsch ist noch nicht perfekt, deshalb mache ich einen Kurs."], c: ["Mein Deutsch ist noch nicht perfekt, deshalb mache ich einen Kurs.", "Ich habe keine Schwächen.", "Ich bin oft zu spät."], e: "Un punto debole reale + cosa fai per migliorarlo.", w: { "Ich habe keine Schwächen.": "Suona arrogante o poco sincero.", "Ich bin oft zu spät.": "In Germania la puntualità è fondamentale: è la peggiore risposta possibile." } },
      { p: "Domanda indiretta: «Gibt es Homeoffice?» → «Ich würde gern wissen, ___ es Homeoffice gibt.»", a: ["ob"], e: "Domanda sì/no indiretta → ob." },
      { p: "Traduci: «Lavoro da sei anni come ingegnere.»", a: ["Ich arbeite seit sechs Jahren als Ingenieur"], e: "presente + seit + als: «Ich arbeite seit sechs Jahren als Ingenieur.»" },
    ],
    words: ["Vorstellungsgespräch", "Bewerbung", "Erfahrung", "Stelle", "Abteilung", "verantwortlich", "zuverlässig", "Projekt", "Gehalt", "sich bewerben", "Lebenslauf"],
  },

  {
    title: "Organizzare un fine settimana tra amici",
    place: "Wir planen einen Ausflug",
    register: "du",
    intro: `
      Con tre amici organizzate una gita nel weekend: Alpi o laghi? Treno o macchina? Dove dormire? Ognuno ha un'idea diversa e dovete metterla d'accordo.
      Impari a **proporre, accettare, obiettare e trovare un compromesso**, con Konjunktiv II («Wir könnten …»), connettivi (deshalb, trotzdem, außerdem) e frasi con «wenn».
    `,
    goals: [
      "Fare proposte: Wir könnten … / Wie wäre es mit …? / Ich schlage vor, …",
      "Esprimere accordo e disaccordo con garbo",
      "Argomentare con weil, deshalb, außerdem, trotzdem",
      "Trovare un compromesso e decidere",
    ],
    dialogue: [
      { s: "Anna", de: "Also, was machen wir am Wochenende? Ich hätte Lust auf die Berge.", it: "Allora, cosa facciamo nel fine settimana? Io avrei voglia di montagna." },
      { s: "Tu", you: true, de: "Wie wäre es mit einer Wanderung am Tegernsee? Da gibt es Berge und einen See.", it: "Che ne dite di un'escursione al Tegernsee? Lì ci sono montagne e un lago." },
      { s: "Felix", de: "Gute Idee, aber im Oktober ist es oben schon ziemlich kalt.", it: "Bella idea, ma a ottobre in quota fa già piuttosto freddo." },
      { s: "Tu", you: true, de: "Stimmt, aber wenn wir warme Sachen mitnehmen, ist das kein Problem. Außerdem soll das Wetter am Samstag sonnig sein.", it: "Vero, ma se portiamo vestiti caldi non è un problema. Inoltre sabato dovrebbe essere soleggiato." },
      { s: "Lisa", de: "Fahren wir mit dem Auto? Das wäre flexibler.", it: "Andiamo in macchina? Sarebbe più flessibile." },
      { s: "Tu", you: true, de: "Ich würde lieber mit dem Zug fahren. Am Wochenende gibt es immer Stau, und mit dem Bayern-Ticket ist es auch billiger.", it: "Io preferirei andare in treno. Nel fine settimana c'è sempre coda, e con il Bayern-Ticket costa anche meno." },
      { s: "Felix", de: "Da hast du recht. Und übernachten wir dort oder fahren wir abends zurück?", it: "Hai ragione. E dormiamo lì o torniamo la sera?" },
      { s: "Anna", de: "Ich schlage vor, dass wir eine Nacht in einer Berghütte bleiben. Das ist total gemütlich!", it: "Propongo di passare una notte in un rifugio. È super accogliente!" },
      { s: "Tu", you: true, de: "Die Idee finde ich toll, aber ich weiß nicht, ob es noch freie Plätze gibt. Soll ich gleich anrufen?", it: "L'idea mi piace molto, ma non so se ci sono ancora posti liberi. Chiamo subito?" },
      { s: "Lisa", de: "Ja, mach das! Und wenn die Hütte voll ist, nehmen wir eine Pension im Tal.", it: "Sì, fallo! E se il rifugio è pieno prendiamo una pensione a valle." },
      { s: "Tu", you: true, de: "Einverstanden. Dann ist alles klar: Samstag früh mit dem Zug, Wanderung, und eine Nacht in den Bergen.", it: "D'accordo. Allora è tutto chiaro: sabato presto in treno, escursione e una notte in montagna." },
    ],
    phrases: [
      { de: "Wie wäre es mit …? (+ Dat)", it: "Che ne dici / dite di …?" },
      { de: "Wir könnten … / Sollen wir …?", it: "Potremmo … / Facciamo …?" },
      { de: "Ich schlage vor, dass … / … zu …", it: "Propongo che … / di …" },
      { de: "Gute Idee! / Einverstanden! / Da hast du recht.", it: "Bella idea! / D'accordo! / Hai ragione." },
      { de: "Das finde ich gut, aber …", it: "Mi piace, ma …" },
      { de: "Ich würde lieber …", it: "Io preferirei …" },
      { de: "Ich bin dagegen, weil …", it: "Sono contrario perché …" },
      { de: "Und wenn …? / Was machen wir, wenn …?", it: "E se …? / Cosa facciamo se …?" },
      { de: "Dann ist alles klar.", it: "Allora è tutto chiaro." },
    ],
    pitfalls: [
      { wrong: "Wie wäre es mit eine Wanderung?", right: "Wie wäre es mit einer Wanderung?", why: "mit vuole il dativo: die Wanderung → einer Wanderung." },
      { wrong: "Ich würde mehr gern mit dem Zug fahren.", right: "Ich würde lieber mit dem Zug fahren.", why: "Il comparativo di gern è lieber (non «mehr gern»)." },
      { wrong: "Du hast Recht / Du hast die Ragione.", right: "Du hast recht.", why: "«recht haben» = avere ragione (oggi si scrive minuscolo)." },
      { wrong: "Ich schlage vor, dass wir bleiben eine Nacht.", right: "Ich schlage vor, dass wir eine Nacht bleiben.", why: "dass → verbo in fondo." },
    ],
    culture: `
      I monacensi amano le gite nelle Prealpi (Tegernsee, Schliersee, Garmisch) e sui laghi (Starnberger See, Ammersee), quasi tutti raggiungibili in treno.
      Il **Bayern-Ticket** permette a fino a 5 persone di viaggiare un giorno intero sui treni regionali bavaresi a un prezzo fisso.
      Nelle **Berghütten** (rifugi) si dorme spesso in camerata (Lager) e bisogna prenotare.
    `,
    exercises: [
      { p: "Wie wäre es mit ___ Ausflug an den See? (un)", a: ["einem"], e: "mit + dativo maschile → einem Ausflug." },
      { p: "Ich würde ___ zu Hause bleiben. (preferirei)", a: ["lieber"], e: "gern → lieber (comparativo)." },
      { p: "Es regnet, ___ gehen wir wandern. (lo stesso)", a: ["trotzdem"], c: ["trotzdem", "deshalb", "weil"], e: "Contrasto inatteso + inversione → trotzdem.", w: { "deshalb": "deshalb = perciò (conseguenza logica), qui contraddittorio.", "weil": "weil vuole il verbo in fondo, qui c'è inversione." } },
      { p: "Ich schlage vor, dass wir früh ___. (losfahren)", a: ["losfahren"], e: "dass → verbo in fondo, separabile riunito: losfahren." },
      { p: "Felix dice che fa freddo. Rispondi riconoscendo il punto ma insistendo.", a: ["Stimmt, aber wenn wir warme Sachen mitnehmen, ist das kein Problem."], c: ["Stimmt, aber wenn wir warme Sachen mitnehmen, ist das kein Problem.", "Nein, das ist falsch.", "Du hast immer Probleme."], e: "Concessione (Stimmt) + controargomento (aber, wenn …).", w: { "Nein, das ist falsch.": "Contraddizione secca, senza argomento.", "Du hast immer Probleme.": "Attacco personale: blocca la discussione." } },
      { p: "Wenn die Hütte voll ___, nehmen wir eine Pension.", a: ["ist"], e: "wenn → verbo in fondo: voll ist." },
      { p: "Traduci: «Che ne dite di una gita al lago?»", a: ["Wie wäre es mit einem Ausflug an den See", "Wie wäre es mit einem Ausflug zum See"], e: "«Wie wäre es mit einem Ausflug an den See?»" },
    ],
    words: ["Ausflug", "Berg", "See", "wandern", "Vorschlag", "vorschlagen", "einverstanden", "lieber", "übernachten", "Wetter"],
  },

  {
    title: "Alla posta: un pacco che non arriva",
    place: "Bei der Post",
    register: "Sie",
    intro: `
      Aspettavi un pacco da giorni. Il tracking dice «zugestellt» (consegnato), ma tu non l'hai ricevuto. Vai all'ufficio postale per capire cosa è successo.
      È una scena perfetta per il **passivo al passato** (wurde zugestellt, ist abgegeben worden) e per le congetture con i modali («Es könnte beim Nachbarn sein»).
    `,
    goals: [
      "Spiegare un problema con un ordine o una spedizione",
      "Capire e usare il passivo: wurde zugestellt, ist abgegeben worden",
      "Fare ipotesi: könnte, müsste, wahrscheinlich",
      "Chiedere cosa fare (Nachforschungsauftrag)",
    ],
    dialogue: [
      { s: "Tu", you: true, de: "Guten Tag, ich habe ein Problem mit einem Paket. Laut Sendungsverfolgung wurde es gestern zugestellt, aber ich habe nichts bekommen.", it: "Buongiorno, ho un problema con un pacco. Secondo il tracking è stato consegnato ieri, ma io non ho ricevuto niente." },
      { s: "Mitarbeiter", de: "Haben Sie die Sendungsnummer?", it: "Ha il numero di spedizione?" },
      { s: "Tu", you: true, de: "Ja, hier auf dem Handy.", it: "Sì, qui sul cellulare." },
      { s: "Mitarbeiter", de: "Hier steht: \"Die Sendung wurde beim Nachbarn abgegeben.\" Haben Sie eine Benachrichtigungskarte im Briefkasten gefunden?", it: "Qui c'è scritto: «La spedizione è stata consegnata al vicino». Ha trovato un avviso nella cassetta delle lettere?" },
      { s: "Tu", you: true, de: "Nein, leider nicht. Das heißt, das Paket könnte bei einem Nachbarn sein?", it: "No, purtroppo. Quindi il pacco potrebbe essere da un vicino?" },
      { s: "Mitarbeiter", de: "Ja, wahrscheinlich. Fragen Sie am besten zuerst im Haus nach. Manchmal wird die Karte vergessen.", it: "Sì, probabilmente. La cosa migliore è chiedere prima nel palazzo. A volte l'avviso viene dimenticato." },
      { s: "Tu", you: true, de: "Und wenn es dort nicht ist?", it: "E se lì non c'è?" },
      { s: "Mitarbeiter", de: "Dann muss der Absender einen Nachforschungsauftrag stellen. Das Paket wurde ja von ihm verschickt.", it: "Allora il mittente deve aprire una richiesta di ricerca. Il pacco è stato spedito da lui." },
      { s: "Tu", you: true, de: "Verstehe. Kann ich hier auch gleich ein Paket nach Italien aufgeben?", it: "Capisco. Posso anche spedire subito un pacco per l'Italia da qui?" },
      { s: "Mitarbeiter", de: "Natürlich. Was ist drin, und wie schwer ist es?", it: "Certo. Cosa contiene e quanto pesa?" },
      { s: "Tu", you: true, de: "Nur Bücher, ungefähr drei Kilo. Ich hätte es gern versichert.", it: "Solo libri, circa tre chili. Lo vorrei assicurato." },
    ],
    phrases: [
      { de: "Laut Sendungsverfolgung wurde das Paket zugestellt.", it: "Secondo il tracking il pacco è stato consegnato.", note: "laut + dativo (o genitivo) = secondo." },
      { de: "Das Paket wurde beim Nachbarn abgegeben.", it: "Il pacco è stato lasciato al vicino." },
      { de: "Ich habe keine Benachrichtigung bekommen.", it: "Non ho ricevuto nessun avviso." },
      { de: "Es könnte / müsste … sein.", it: "Potrebbe / dovrebbe essere …", note: "Congetture con Konjunktiv II dei modali." },
      { de: "Fragen Sie am besten …", it: "La cosa migliore è chiedere …" },
      { de: "einen Nachforschungsauftrag stellen", it: "aprire una richiesta di ricerca" },
      { de: "ein Paket aufgeben / verschicken", it: "spedire un pacco" },
      { de: "Wie schwer ist es? – Ungefähr drei Kilo.", it: "Quanto pesa? – Circa tre chili." },
    ],
    pitfalls: [
      { wrong: "Das Paket ist gestern zugestellt geworden.", right: "Das Paket ist gestern zugestellt worden. / Das Paket wurde gestern zugestellt.", why: "Perfekt passivo: sein + participio + worden (non geworden)." },
      { wrong: "Das Paket hat von dem Postboten gebracht worden.", right: "Das Paket ist vom Postboten gebracht worden.", why: "Il passivo al Perfekt usa sempre sein." },
      { wrong: "Ich möchte einen Pacco senden → ein Paket senden", right: "ein Paket aufgeben / verschicken", why: "«senden» è formale/tecnico; allo sportello si dice «ein Paket aufgeben»." },
      { wrong: "Es kann beim Nachbarn sein. (= forse è dal vicino)", right: "Es könnte beim Nachbarn sein.", why: "Per un'ipotesi più cauta si usa il Konjunktiv II: könnte. «kann» va bene, ma suona più sicuro." },
    ],
    culture: `
      In Germania il corriere, se non ti trova, consegna spesso il pacco a un **vicino** e lascia un avviso nella cassetta. Molti usano le **Packstation** (armadietti automatici) per evitare il problema.
      «Zugestellt» non significa sempre che il pacco sia nelle tue mani: controlla l'avviso.
    `,
    exercises: [
      { p: "Das Paket ___ gestern zugestellt. (Präteritum passivo)", a: ["wurde"], e: "Präteritum passivo → wurde + participio." },
      { p: "Das Paket ist beim Nachbarn abgegeben ___.", a: ["worden"], c: ["worden", "geworden", "gewesen"], e: "Perfekt passivo: ist … abgegeben worden.", w: { "geworden": "«geworden» è il participio di werden = diventare.", "gewesen": "«gewesen» è il participio di sein: sarebbe un'altra costruzione." } },
      { p: "Das Paket ___ bei Frau Huber sein. (potrebbe)", a: ["könnte"], e: "Ipotesi cauta → könnte." },
      { p: "___ Sendungsverfolgung ist das Paket in München. (secondo)", a: ["Laut"], e: "laut = secondo (+ dativo)." },
      { p: "Trasforma al passivo (Präteritum): «Der Absender verschickte das Paket.»", a: ["Das Paket wurde vom Absender verschickt", "Das Paket wurde von dem Absender verschickt"], e: "Das Paket wurde vom Absender verschickt." },
      { p: "Vuoi spedire un pacco: «Ich möchte ein Paket ___.»", a: ["aufgeben", "verschicken"], e: "Allo sportello: ein Paket aufgeben (o verschicken)." },
    ],
    words: ["Post", "Paket", "Nachbar", "Briefkasten", "schicken", "bekommen", "Nachricht", "Absender"],
  },

  {
    title: "Small talk in ufficio",
    place: "In der Kaffeeküche",
    register: "du",
    intro: `
      Lunedì mattina, nella cucina dell'ufficio. I colleghi chiacchierano del fine settimana, del tempo e dei programmi. È il momento in cui ci si integra davvero.
      Impari a raccontare al **Perfekt** in modo vivace, a fare domande di ritorno, a usare le particelle modali che rendono il tedesco naturale (ja, doch, mal, eigentlich) e a chiudere con «Feierabend».
    `,
    goals: [
      "Raccontare il weekend al Perfekt",
      "Fare domande di ritorno per mantenere la conversazione",
      "Usare le particelle: ja, doch, mal, eigentlich, denn",
      "Parlare del tempo e dei programmi",
    ],
    dialogue: [
      { s: "Tobias", de: "Morgen! Na, wie war dein Wochenende?", it: "Buongiorno! Allora, com'è andato il fine settimana?", note: "«Morgen!» è la forma breve e colloquiale di «Guten Morgen»." },
      { s: "Tu", you: true, de: "Morgen! Richtig schön, danke. Wir sind am Samstag zum Tegernsee gefahren und haben eine Wanderung gemacht.", it: "Buongiorno! Bellissimo, grazie. Sabato siamo andati al Tegernsee e abbiamo fatto un'escursione." },
      { s: "Tobias", de: "Ach, cool! Das Wetter war ja perfekt. Seid ihr auf den Wallberg gestiegen?", it: "Ah, fico! Il tempo era perfetto. Siete saliti sul Wallberg?" },
      { s: "Tu", you: true, de: "Nein, wir sind mit der Seilbahn hochgefahren, ehrlich gesagt. Und du? Was hast du gemacht?", it: "No, a dire il vero siamo saliti con la funivia. E tu? Cosa hai fatto?" },
      { s: "Tobias", de: "Nichts Besonderes. Ich war bei meinen Eltern in Augsburg, und am Sonntag habe ich nur gefaulenzt.", it: "Niente di speciale. Sono stato dai miei genitori ad Augusta, e domenica ho solo oziato." },
      { s: "Tu", you: true, de: "Das braucht man ja auch mal! Warst du eigentlich schon mal am Tegernsee?", it: "Ogni tanto ci vuole! Ma tu sei mai stato al Tegernsee?" },
      { s: "Tobias", de: "Klar, oft. Da musst du unbedingt mal ins Bräustüberl gehen, das ist Kult!", it: "Certo, spesso. Devi assolutamente andare al Bräustüberl, è un locale di culto!" },
      { s: "Tu", you: true, de: "Guter Tipp, das merke ich mir. Ich glaube, das machen wir nächstes Mal.", it: "Ottimo consiglio, me lo segno. Credo che lo faremo la prossima volta." },
      { s: "Tobias", de: "Hast du heute eigentlich viel zu tun?", it: "Hai molto da fare oggi?" },
      { s: "Tu", you: true, de: "Ja, ziemlich. Um zehn ist das Meeting mit den Kunden. Aber um fünf mache ich Feierabend.", it: "Sì, abbastanza. Alle dieci c'è la riunione con i clienti. Ma alle cinque stacco." },
      { s: "Tobias", de: "Na dann, viel Erfolg beim Meeting!", it: "Allora in bocca al lupo per la riunione!" },
    ],
    phrases: [
      { de: "Na, wie war dein Wochenende?", it: "Allora, com'è andato il fine settimana?" },
      { de: "Richtig schön! / Ganz okay. / Nichts Besonderes.", it: "Bellissimo! / Abbastanza bene. / Niente di speciale." },
      { de: "Und du? Was hast du gemacht?", it: "E tu? Cosa hai fatto?", note: "La domanda di ritorno è fondamentale nello small talk." },
      { de: "ehrlich gesagt", it: "a dire il vero" },
      { de: "Warst du schon mal in / am …?", it: "Sei mai stato a …?" },
      { de: "Das merke ich mir.", it: "Me lo segno / me lo ricordo." },
      { de: "Viel zu tun? – Ja, ziemlich.", it: "Molto da fare? – Sì, abbastanza." },
      { de: "Feierabend machen", it: "staccare (finire la giornata di lavoro)" },
      { de: "Viel Erfolg! / Schönen Feierabend!", it: "In bocca al lupo! / Buona serata (dopo il lavoro)!" },
    ],
    pitfalls: [
      { wrong: "Gute Tipp!", right: "Guter Tipp!", why: "der Tipp è maschile: senza articolo, al nominativo l'aggettivo prende -er (guter)." },
      { wrong: "Wir haben zum Tegernsee gefahren.", right: "Wir sind zum Tegernsee gefahren.", why: "fahren (spostarsi) → Perfekt con sein." },
      { wrong: "Ich bin zu Hause geblieben und habe nichts gemacht nichts.", right: "Ich bin zu Hause geblieben und habe nichts gemacht.", why: "Una sola negazione in tedesco." },
      { wrong: "Ich mache Feierabend alle cinque → Ich mache Feierabend um fünf Uhr.", right: "Um fünf mache ich Feierabend.", why: "Mettere l'orario in prima posizione è naturale; ricorda il verbo subito dopo." },
    ],
    culture: `
      Il lunedì mattina lo small talk sul weekend è quasi un rito. Le risposte sono brevi e si restituisce sempre la domanda.
      **Feierabend** è un concetto molto tedesco: la fine della giornata lavorativa, dopo la quale non ci si aspetta di essere contattati.
      Nella cucina dell'ufficio c'è spesso una «Kaffeekasse» dove si lasciano monete per il caffè.
    `,
    exercises: [
      { p: "Wir ___ am Samstag in die Berge gefahren.", a: ["sind"], c: ["sind", "haben"], e: "fahren → sein.", w: { "haben": "«haben … gefahren» solo se si guida qualcosa: «Ich habe das Auto gefahren»." } },
      { p: "Il collega ti racconta il suo weekend. Come mantieni viva la conversazione?", a: ["Und was hast du am Sonntag gemacht?"], c: ["Und was hast du am Sonntag gemacht?", "Okay.", "Mein Wochenende war besser."], e: "Fare una domanda di ritorno o di approfondimento.", w: { "Okay.": "Chiude la conversazione.", "Mein Wochenende war besser.": "Suona competitivo e scortese." } },
      { p: "Guter ___! (consiglio, der Tipp)", a: ["Tipp"], e: "«Guter Tipp!» = buon consiglio." },
      { p: "Warst du ___ schon mal in Wien? (particella: «ma tu…?» per curiosità)", a: ["eigentlich"], c: ["eigentlich", "halt", "doch"], e: "eigentlich nelle domande = «ma poi / ma tu…» (curiosità, cambio argomento).", w: { "halt": "halt esprime rassegnazione, non si usa così nelle domande.", "doch": "«Warst du doch…» non è naturale: doch sollecita o contraddice." } },
      { p: "Um fünf mache ich ___. (stacco dal lavoro)", a: ["Feierabend"], e: "Feierabend machen = staccare." },
      { p: "Traduci: «Niente di speciale.»", a: ["Nichts Besonderes"], e: "Dopo nichts l'aggettivo sostantivato prende -es: Nichts Besonderes." },
    ],
    words: ["Wochenende", "Feierabend", "Kollege", "wandern", "Wetter", "Erfolg", "Besprechung", "eigentlich", "ehrlich"],
  },
];
