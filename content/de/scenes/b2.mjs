// Situazioni B2.

export default [
  {
    title: "In riunione: proporre, obiettare, trovare un accordo",
    place: "In der Besprechung",
    register: "Sie (tra colleghi anche du)",
    intro: `
      Riunione di progetto: il lancio di un prodotto è in ritardo e il team deve decidere se rimandare la data o ridurre le funzioni. Tu hai una proposta.
      A livello B2 conta il **registro**: obiettare senza offendere, sostenere un'opinione con argomenti, riformulare e sintetizzare. Imparerai le formule (Redemittel) che usano i madrelingua in ufficio, con Konjunktiv II, connettivi avanzati e stile nominale.
    `,
    goals: [
      "Prendere la parola e fare una proposta in modo strutturato",
      "Esprimere disaccordo con cortesia («Da bin ich anderer Meinung, …»)",
      "Argomentare: einerseits … andererseits, zwar … aber, angesichts",
      "Riassumere e fissare i passi successivi",
    ],
    dialogue: [
      { s: "Frau Keller", de: "Wie Sie wissen, sind wir mit dem Projekt etwa drei Wochen im Verzug. Wir müssen heute entscheiden, wie es weitergeht.", it: "Come sapete, siamo in ritardo di circa tre settimane con il progetto. Oggi dobbiamo decidere come procedere." },
      { s: "Herr Brandt", de: "Meiner Meinung nach sollten wir den Starttermin auf Januar verschieben.", it: "Secondo me dovremmo spostare la data di lancio a gennaio." },
      { s: "Tu", you: true, de: "Darf ich kurz etwas dazu sagen? Ich verstehe das Argument, aber eine Verschiebung hätte erhebliche Folgen für unsere Kunden.", it: "Posso dire una cosa a riguardo? Capisco l'argomento, ma uno spostamento avrebbe conseguenze notevoli per i nostri clienti." },
      { s: "Herr Brandt", de: "Welche Alternative schlagen Sie vor?", it: "Che alternativa propone?" },
      { s: "Tu", you: true, de: "Ich schlage vor, dass wir pünktlich starten, allerdings mit einer reduzierten Version. Die übrigen Funktionen könnten im Februar nachgeliefert werden.", it: "Propongo di partire puntuali, però con una versione ridotta. Le restanti funzioni potrebbero essere consegnate a febbraio." },
      { s: "Frau Keller", de: "Das klingt interessant. Gibt es dabei Risiken?", it: "Sembra interessante. Ci sono dei rischi?" },
      { s: "Tu", you: true, de: "Einerseits ist der Aufwand für zwei Releases höher, andererseits behalten wir das Vertrauen der Kunden. Angesichts der Verträge halte ich das für die bessere Lösung.", it: "Da un lato l'impegno per due rilasci è maggiore, dall'altro manteniamo la fiducia dei clienti. Considerati i contratti, la ritengo la soluzione migliore." },
      { s: "Herr Brandt", de: "Da bin ich ehrlich gesagt anderer Meinung. Das Team ist jetzt schon überlastet.", it: "Su questo, a dire il vero, non sono d'accordo. Il team è già sovraccarico." },
      { s: "Tu", you: true, de: "Das ist ein berechtigter Einwand. Wie wäre es, wenn wir für zwei Monate eine externe Unterstützung hinzuziehen würden?", it: "È un'obiezione legittima. Che ne direste se coinvolgessimo un supporto esterno per due mesi?" },
      { s: "Frau Keller", de: "Das wäre ein Kompromiss. Fassen wir zusammen: Wir starten im Dezember mit der Basisversion und prüfen bis Freitag, ob externe Hilfe möglich ist.", it: "Sarebbe un compromesso. Riassumiamo: partiamo a dicembre con la versione base e verifichiamo entro venerdì se è possibile un aiuto esterno." },
      { s: "Tu", you: true, de: "Einverstanden. Ich kümmere mich um die Angebote und schicke Ihnen bis Donnerstag eine Übersicht.", it: "D'accordo. Mi occupo dei preventivi e vi mando un riepilogo entro giovedì." },
    ],
    phrases: [
      { de: "Darf ich kurz etwas dazu sagen?", it: "Posso dire una cosa a riguardo?" },
      { de: "Meiner Meinung / Ansicht nach …", it: "Secondo me …", note: "Dopo «Meiner Meinung nach» viene subito il verbo (è la posizione 1)." },
      { de: "Ich verstehe das Argument, aber …", it: "Capisco l'argomento, ma …" },
      { de: "Da bin ich anderer Meinung.", it: "Non sono d'accordo su questo.", note: "Disaccordo esplicito ma cortese." },
      { de: "Das ist ein berechtigter Einwand.", it: "È un'obiezione legittima." },
      { de: "Ich halte das für … / Ich halte es für sinnvoll, … zu …", it: "Lo ritengo … / Ritengo sensato …", note: "halten für + accusativo." },
      { de: "Einerseits …, andererseits …", it: "Da un lato …, dall'altro …" },
      { de: "Wie wäre es, wenn wir …?", it: "Che ne direste se …?" },
      { de: "Fassen wir zusammen: …", it: "Riassumiamo: …" },
      { de: "Ich kümmere mich um …", it: "Mi occupo io di …" },
    ],
    pitfalls: [
      { wrong: "Meiner Meinung nach wir sollten verschieben.", right: "Meiner Meinung nach sollten wir verschieben.", why: "«Meiner Meinung nach» occupa la posizione 1: il verbo viene subito dopo." },
      { wrong: "Ich bin nicht einverstanden mit Ihnen, das ist falsch.", right: "Da bin ich anderer Meinung, weil …", why: "In un contesto professionale «das ist falsch» è troppo diretto: si esprime disaccordo motivandolo." },
      { wrong: "Ich halte das als die beste Lösung.", right: "Ich halte das für die beste Lösung.", why: "halten für + accusativo = ritenere qualcosa …" },
      { wrong: "Ich kümmere mich für die Angebote.", right: "Ich kümmere mich um die Angebote.", why: "sich kümmern um + accusativo." },
    ],
    culture: `
      Nelle riunioni tedesche si apprezza la **chiarezza**: si dice apertamente se si è contrari, ma con argomenti e senza attacchi personali. Le decisioni si fissano a fine riunione con responsabile e scadenza («Wer macht was bis wann?»).
      Interrompere è considerato scortese: si chiede la parola («Darf ich kurz …?»).
    `,
    exercises: [
      { p: "Meiner Meinung nach ___ wir das Budget erhöhen. (dovremmo)", a: ["sollten"], e: "Posizione 1 = Meiner Meinung nach → verbo subito: sollten." },
      { p: "Il collega fa una proposta che non condividi. La reazione più professionale è…", a: ["Ich verstehe Ihren Punkt, aber ich sehe das etwas anders, weil die Kosten zu hoch sind."], c: ["Ich verstehe Ihren Punkt, aber ich sehe das etwas anders, weil die Kosten zu hoch sind.", "Das ist Unsinn.", "Ja, vielleicht, ich weiß nicht."], e: "Riconoscere + disaccordo motivato.", w: { "Das ist Unsinn.": "«È una sciocchezza»: offensivo.", "Ja, vielleicht, ich weiß nicht.": "Troppo vago: non si capisce la tua posizione." } },
      { p: "Ich halte das ___ eine gute Idee.", a: ["für"], e: "halten für + accusativo." },
      { p: "___ ist es teurer, andererseits sparen wir Zeit.", a: ["Einerseits"], e: "einerseits … andererseits." },
      { p: "Wie wäre es, wenn wir die Besprechung auf Montag ___ ___? (verschieben, Konj. II)", a: ["verschieben würden"], e: "Wie wäre es, wenn … würden: verschieben würden." },
      { p: "Ich kümmere mich ___ die Präsentation.", a: ["um"], e: "sich kümmern um + accusativo." },
      { p: "Riassumi: «Fassen wir ___: …»", a: ["zusammen"], e: "zusammenfassen: il prefisso va in fondo." },
    ],
    words: ["Besprechung", "Projekt", "Vorschlag", "vorschlagen", "Kompromiss", "Einfluss", "Folge", "einerseits", "andererseits", "angesichts", "Lösung", "Argument"],
  },

  {
    title: "Reclamo formale con il padrone di casa",
    place: "Ein Problem mit dem Vermieter",
    register: "Sie",
    intro: `
      In bagno c'è muffa (Schimmel) e la finestra non chiude bene. L'hai già segnalato due volte senza risposta. Ora telefoni al padrone di casa: devi essere chiaro, fermo e preciso, conoscendo i tuoi diritti.
      Ripassi il passivo e lo stato (ist beschädigt), le congiunzioni falls, sofern, sodass, la scadenza (bis spätestens) e le formule formali che usano anche le lettere ufficiali.
    `,
    goals: [
      "Descrivere un danno in modo oggettivo",
      "Fare riferimento a comunicazioni precedenti",
      "Fissare una scadenza e annunciare le conseguenze con cortesia",
      "Capire le parole chiave: Mangel, Mietminderung, Frist",
    ],
    dialogue: [
      { s: "Herr Pohl", de: "Pohl.", it: "Pohl.", note: "Risponde con il cognome, come si usa in Germania." },
      { s: "Tu", you: true, de: "Guten Tag, Herr Pohl, hier spricht Roberto Rossi aus der Goethestraße 12, zweiter Stock. Ich rufe wegen des Schimmels im Badezimmer an.", it: "Buongiorno, signor Pohl, sono Roberto Rossi di via Goethe 12, secondo piano. La chiamo per la muffa in bagno." },
      { s: "Herr Pohl", de: "Ah, Herr Rossi. Ja, ich habe Ihre E-Mail bekommen.", it: "Ah, signor Rossi. Sì, ho ricevuto la sua e-mail." },
      { s: "Tu", you: true, de: "Ich habe Ihnen den Mangel bereits am 3. und am 17. September schriftlich mitgeteilt, aber bisher ist leider nichts passiert.", it: "Le ho già segnalato il difetto per iscritto il 3 e il 17 settembre, ma finora purtroppo non è successo niente." },
      { s: "Herr Pohl", de: "Schimmel entsteht oft, wenn nicht genug gelüftet wird.", it: "La muffa nasce spesso quando non si arieggia abbastanza." },
      { s: "Tu", you: true, de: "Ich lüfte täglich mehrmals. Das Problem ist, dass das Fenster undicht ist, sodass Feuchtigkeit in die Wand kommt. Das wurde auch vom Hausmeister bestätigt.", it: "Arieggio più volte al giorno. Il problema è che la finestra non è a tenuta, così l'umidità entra nel muro. Lo ha confermato anche il custode." },
      { s: "Herr Pohl", de: "Hm. Ich schicke jemanden vorbei, sobald ich einen Handwerker finde.", it: "Mh. Manderò qualcuno appena trovo un artigiano." },
      { s: "Tu", you: true, de: "Ich verstehe, dass das nicht einfach ist. Ich bitte Sie aber, den Mangel bis spätestens Ende Oktober beheben zu lassen.", it: "Capisco che non sia facile. Le chiedo però di far eliminare il difetto entro e non oltre la fine di ottobre." },
      { s: "Tu", you: true, de: "Falls bis dahin nichts geschieht, müsste ich leider die Miete mindern. Das möchte ich natürlich vermeiden.", it: "Se entro allora non succede nulla, purtroppo dovrei ridurre l'affitto. Naturalmente vorrei evitarlo." },
      { s: "Herr Pohl", de: "Schon gut, schon gut. Der Handwerker kommt nächste Woche. Passt Ihnen Dienstagvormittag?", it: "Va bene, va bene. L'artigiano viene la settimana prossima. Le va bene martedì mattina?" },
      { s: "Tu", you: true, de: "Ja, das passt. Vielen Dank. Ich bestätige Ihnen den Termin noch kurz per E-Mail.", it: "Sì, va bene. Grazie mille. Le confermo brevemente l'appuntamento per e-mail." },
    ],
    phrases: [
      { de: "Ich rufe wegen … an.", it: "La chiamo per … / a proposito di …", note: "wegen + genitivo: wegen des Schimmels." },
      { de: "Ich habe Ihnen den Mangel bereits am … mitgeteilt.", it: "Le ho già comunicato il difetto il …" },
      { de: "Bisher ist leider nichts passiert.", it: "Finora purtroppo non è successo niente." },
      { de: "Das wurde von … bestätigt.", it: "È stato confermato da …" },
      { de: "Ich bitte Sie, … bis spätestens … zu …", it: "Le chiedo di … entro e non oltre …" },
      { de: "den Mangel beheben (lassen)", it: "eliminare il difetto / farlo eliminare" },
      { de: "Falls bis dahin nichts geschieht, …", it: "Se entro allora non succede nulla, …" },
      { de: "die Miete mindern / die Mietminderung", it: "ridurre l'affitto / la riduzione dell'affitto" },
      { de: "Ich bestätige Ihnen das schriftlich.", it: "Glielo confermo per iscritto." },
    ],
    pitfalls: [
      { wrong: "Ich rufe wegen dem Schimmel an.", right: "Ich rufe wegen des Schimmels an.", why: "Nel registro formale wegen vuole il genitivo (il dativo è colloquiale)." },
      { wrong: "Wenn Sie nichts machen, zahle ich nicht!", right: "Falls bis dahin nichts geschieht, müsste ich leider die Miete mindern.", why: "Le conseguenze si annunciano al Konjunktiv II, in modo oggettivo: è più efficace e non suona come una minaccia." },
      { wrong: "Ich bitte Sie, den Mangel bis Ende Oktober beheben lassen.", right: "Ich bitte Sie, den Mangel bis Ende Oktober beheben zu lassen.", why: "Dopo «Ich bitte Sie, …» serve zu + infinito: beheben zu lassen." },
      { wrong: "Das Fenster ist kaputt geworden worden.", right: "Das Fenster ist beschädigt. / Das Fenster wurde beschädigt.", why: "Stato → sein + participio (Zustandspassiv); evento → wurde + participio." },
    ],
    culture: `
      In Germania l'inquilino ha diritti solidi: un difetto (Mangel) va segnalato **per iscritto** al locatore; se non viene riparato in tempi ragionevoli è possibile la **Mietminderung** (riduzione dell'affitto), ma è meglio informarsi prima presso un'associazione inquilini (Mieterverein).
      Le comunicazioni importanti si confermano sempre per iscritto (E-Mail o lettera): «schriftlich» è una parola chiave.
    `,
    exercises: [
      { p: "Ich rufe wegen ___ Heizung an. (la)", a: ["der"], e: "wegen + genitivo femminile → der Heizung." },
      { p: "Ich bitte Sie, das Fenster reparieren zu ___. (farlo riparare)", a: ["lassen"], e: "Far fare qualcosa = lassen + infinito; con zu: reparieren zu lassen." },
      { p: "Das Problem wurde vom Hausmeister ___. (bestätigen)", a: ["bestätigt"], e: "Passivo Präteritum: wurde bestätigt." },
      { p: "___ bis Freitag nichts passiert, rufe ich noch einmal an. (nel caso in cui)", a: ["Falls"], e: "falls = nel caso in cui (verbo in fondo)." },
      { p: "Das Fenster ist undicht, ___ Feuchtigkeit in die Wand kommt. (così che)", a: ["sodass"], e: "sodass = così che (conseguenza)." },
      { p: "Quale frase annuncia le conseguenze in modo professionale?", a: ["Andernfalls müsste ich leider die Miete mindern."], c: ["Andernfalls müsste ich leider die Miete mindern.", "Dann zahle ich keine Miete mehr!", "Sie sind ein schlechter Vermieter."], e: "Konjunktiv II + leider: fermo ma cortese.", w: { "Dann zahle ich keine Miete mehr!": "Minaccia e anche illegale: la riduzione dev'essere proporzionata.", "Sie sind ein schlechter Vermieter.": "Attacco personale: non porta a una soluzione." } },
      { p: "Le chiedo di confermarlo per iscritto: «Bitte bestätigen Sie das ___.»", a: ["schriftlich"], e: "schriftlich = per iscritto." },
    ],
    words: ["Vermieter", "Mieter", "Miete", "Wand", "Fenster", "bestätigen", "Problem", "falls", "sodass", "spätestens", "beheben"],
  },

  {
    title: "All'Oktoberfest con i bavaresi",
    place: "Auf der Wiesn",
    register: "du (tra sconosciuti in tenda è normale)",
    intro: `
      Sei all'Oktoberfest (die Wiesn) con un amico in una tenda (Bierzelt) e ti siedi accanto a un gruppo di bavaresi. Parlano tedesco con forte accento e qualche parola dialettale.
      L'obiettivo qui non è parlare bavarese ma **capirlo**: per ogni battuta dialettale c'è la versione in tedesco standard. Imparerai le parole che sentirai davvero a Monaco.
    `,
    goals: [
      "Riconoscere le forme bavaresi più comuni: i, mia, des, ned, a, oa",
      "Capire saluti ed espressioni: Servus, Grüß di, Pfiat di, fei, gell, passt scho",
      "Ordinare e brindare all'Oktoberfest",
      "Reagire con naturalezza senza imitare il dialetto",
    ],
    dialogue: [
      { s: "Sepp", de: "Servus! Seid's ihr zum ersten Mal auf da Wiesn?", it: "Ciao! È la prima volta che venite all'Oktoberfest?", note: "Standard: «Seid ihr zum ersten Mal auf der Wiesn?»." },
      { s: "Tu", you: true, de: "Servus! Ja, zum ersten Mal. Wir kommen aus Italien.", it: "Ciao! Sì, la prima volta. Veniamo dall'Italia." },
      { s: "Sepp", de: "Ah, Italiener! Des is fei schee. Habt's ihr scho a Maß?", it: "Ah, italiani! Che bello. Avete già un litro di birra?", note: "Standard: «Das ist wirklich schön. Habt ihr schon eine Maß?». «fei» rafforza: davvero." },
      { s: "Tu", you: true, de: "Noch nicht. Bei wem bestellt man hier?", it: "Non ancora. A chi si ordina qui?" },
      { s: "Sepp", de: "Bei da Bedienung. Wart's, i ruaf's. Resi! Zwoa Maß für de zwoa, bittschön!", it: "Alla cameriera. Aspettate, la chiamo io. Resi! Due litri per questi due, per favore!", note: "Standard: «Bei der Bedienung. Wartet, ich rufe sie. Zwei Maß für die zwei, bitte schön!»." },
      { s: "Bedienung", de: "Zwoa Maß, macht dreißg Euro.", it: "Due litri, fanno trenta euro.", note: "Standard: «Zwei Maß, macht dreißig Euro». Una Maß costa circa 15 euro." },
      { s: "Tu", you: true, de: "Hier sind zweiunddreißig. Passt scho!", it: "Ecco trentadue. Va bene così!", note: "«Passt scho» (= passt schon) è il modo bavarese di dire «tenga il resto». Usarlo fa sorridere: è gradito." },
      { s: "Sepp", de: "Oans, zwoa, g'suffa! Prost!", it: "Uno, due, beviamo! Salute!", note: "Grido tradizionale di brindisi: «Eins, zwei, gesoffen!»." },
      { s: "Tu", you: true, de: "Prost! Entschuldigung, ich habe nicht alles verstanden. Was heißt \"fei\"?", it: "Salute! Scusa, non ho capito tutto. Cosa significa «fei»?" },
      { s: "Sepp", de: "Des is so wia \"wirklich\" oder \"aber\". Des is fei guad = Das ist wirklich gut, gell?", it: "È come «davvero» o «però». «Des is fei guad» = è davvero buono, no?" },
      { s: "Tu", you: true, de: "Ah, jetzt verstehe ich! Und \"gell\" ist so wie \"oder?\".", it: "Ah, ora capisco! E «gell» è come «vero?»." },
      { s: "Sepp", de: "Genau! Du lernst schnell. Pfiat di, und vui Spaß no!", it: "Esatto! Impari in fretta. Ciao, e divertitevi ancora!", note: "Standard: «Behüt dich Gott, und viel Spaß noch!»." },
    ],
    phrases: [
      { de: "i = ich · mia = wir · des = das · ned = nicht", it: "io · noi · questo · non", note: "Le trasformazioni più frequenti del bavarese." },
      { de: "a = ein/eine · oa/oans = ein/eins · zwoa = zwei", it: "un/una · uno · due" },
      { de: "scho = schon · no = noch · guad = gut · schee = schön", it: "già · ancora · buono · bello" },
      { de: "Servus / Grüß di / Grüß Gott", it: "Ciao (saluto) / Ciao / Buongiorno" },
      { de: "Pfiat di / Pfiat eich", it: "Ciao / Ciao a voi (congedo, «Dio ti protegga»)" },
      { de: "fei", it: "davvero, proprio (rafforza)" },
      { de: "gell? / gell!", it: "vero? / no?" },
      { de: "Passt scho!", it: "Va bene così! / Tenga il resto!" },
      { de: "die Wiesn / das Bierzelt / die Bedienung", it: "l'Oktoberfest / il tendone / la cameriera (o il cameriere)" },
      { de: "O'zapft is!", it: "È spillata! (apertura ufficiale dell'Oktoberfest)" },
    ],
    pitfalls: [
      { wrong: "Imitare il bavarese per fare simpatia.", right: "Parlare tedesco standard, usando al massimo «Servus» e «Passt scho».", why: "Imitare il dialetto può sembrare una presa in giro. Capirlo e usare qualche saluto è apprezzato." },
      { wrong: "Oktoberfest a ottobre.", right: "L'Oktoberfest comincia a metà settembre.", why: "Dura circa 16–18 giorni e finisce la prima domenica di ottobre (o il 3 ottobre)." },
      { wrong: "Ein Maß, bitte.", right: "Eine Maß, bitte.", why: "die Maß è femminile; in bavarese si sente «a Maß»." },
    ],
    culture: `
      All'Oktoberfest per servirti devi sedere a un tavolo: la birra si serve solo da seduti, in boccali da un litro (Maß).
      Nelle tende si canta sulle panche ma **non** si sale sui tavoli. Le prenotazioni dei tavoli si fanno mesi prima; la mattina dei giorni feriali è più facile trovare posto.
      Tradizioni: **O'zapft is!** (apertura col sindaco, il primo sabato a mezzogiorno), l'abito tradizionale (Dirndl, Lederhose), il fiocco del Dirndl (a sinistra = libera, a destra = impegnata).
    `,
    exercises: [
      { p: "In tedesco standard, «Des is fei guad» è…", a: ["Das ist wirklich gut."], c: ["Das ist wirklich gut.", "Das ist sehr fein.", "Das ist fast gut."], e: "des = das, is = ist, fei = wirklich, guad = gut.", w: { "Das ist sehr fein.": "«fei» non è «fein»: è una particella che rafforza.", "Das ist fast gut.": "«fei» non significa «quasi»." } },
      { p: "«I ruaf's» in standard è «Ich ___ sie.»", a: ["rufe"], e: "i = ich, ruaf = rufe." },
      { p: "Vuoi lasciare il resto in modo bavarese: «___ scho!»", a: ["Passt"], e: "«Passt scho!» = va bene così." },
      { p: "«Zwoa Maß» significa…", a: ["due litri di birra"], c: ["due litri di birra", "venti birre", "una birra media"], e: "zwoa = zwei; die Maß = un litro di birra.", w: { "venti birre": "venti = zwanzig.", "una birra media": "mezzo litro = a Halbe / eine Halbe." } },
      { p: "Qualcuno dice «Pfiat di!». Sta…", a: ["salutando per andare via"], c: ["salutando per andare via", "brindando", "chiedendo da bere"], e: "Pfiat di = ciao/arrivederci (congedo).", w: { "brindando": "Il brindisi è «Prost!».", "chiedendo da bere": "Chiedere da bere: «A Maß, bittschön!»." } },
      { p: "Quando inizia l'Oktoberfest?", a: ["a metà settembre"], c: ["a metà settembre", "il 1° ottobre", "a fine ottobre"], e: "Inizia il sabato dopo il 15 settembre e finisce la prima domenica di ottobre (o il 3 ottobre).", w: { "il 1° ottobre": "A quel punto è quasi finita.", "a fine ottobre": "È già finita da settimane." } },
    ],
    words: ["Servus", "Pfiat di", "fei", "gell", "passt scho", "a Maß", "Tracht", "Dirndl", "Lederhose", "Prost / Prosit", "Fest"],
  },

  {
    title: "Discutere di attualità: l'auto in città",
    place: "Eine Diskussion",
    register: "du",
    intro: `
      Una cena tra amici: si discute se il centro di Monaco debba diventare senza auto. Ognuno ha una posizione e la difende.
      È l'esercizio tipico dell'esame B2 (orale): esprimere un'opinione, argomentarla con dati ed esempi, reagire agli argomenti altrui, concedere un punto e concludere. Lessico di ambiente e società, Konjunktiv II, Konnektoren e Nominalstil.
    `,
    goals: [
      "Esprimere e motivare un'opinione articolata",
      "Citare dati e fonti: laut einer Studie, Untersuchungen zeigen",
      "Concedere e controbattere: zwar …, aber; das mag sein, trotzdem",
      "Concludere: alles in allem, unterm Strich",
    ],
    dialogue: [
      { s: "Jana", de: "Ich finde, die Innenstadt sollte komplett autofrei werden. Die Luft wäre viel besser.", it: "Secondo me il centro dovrebbe diventare completamente senza auto. L'aria sarebbe molto migliore." },
      { s: "Max", de: "Das mag sein, aber was ist mit den Geschäften? Viele Kunden kommen doch mit dem Auto.", it: "Può darsi, ma i negozi? Molti clienti vengono in macchina." },
      { s: "Tu", you: true, de: "Laut einer Studie, die ich neulich gelesen habe, steigt der Umsatz in Fußgängerzonen eher, weil die Leute länger bleiben.", it: "Secondo uno studio che ho letto di recente, nelle zone pedonali il fatturato tende ad aumentare, perché la gente si ferma più a lungo." },
      { s: "Max", de: "Kann sein, aber das gilt nicht für alle. Handwerker zum Beispiel sind auf ihr Auto angewiesen.", it: "Può essere, ma non vale per tutti. Gli artigiani, per esempio, dipendono dalla loro auto." },
      { s: "Tu", you: true, de: "Das ist ein wichtiger Punkt. Man könnte Ausnahmen für Lieferverkehr und Handwerker machen.", it: "È un punto importante. Si potrebbero fare eccezioni per le consegne e gli artigiani." },
      { s: "Jana", de: "Genau! In Kopenhagen funktioniert das ja auch.", it: "Esatto! A Copenaghen funziona." },
      { s: "Max", de: "Trotzdem: Wer am Stadtrand wohnt, braucht bessere Verbindungen. Sonst ist das ungerecht.", it: "Comunque: chi abita in periferia ha bisogno di collegamenti migliori. Altrimenti è ingiusto." },
      { s: "Tu", you: true, de: "Da gebe ich dir recht. Der Ausbau des Nahverkehrs müsste zuerst kommen. Alles in allem bin ich aber dafür, wenn es schrittweise eingeführt wird.", it: "Su questo ti do ragione. Il potenziamento del trasporto locale dovrebbe venire prima. Tutto sommato però sono favorevole, se viene introdotto gradualmente." },
      { s: "Jana", de: "Also sind wir uns eigentlich einig: autofrei ja, aber mit guten Alternativen.", it: "Quindi in fondo siamo d'accordo: senza auto sì, ma con buone alternative." },
      { s: "Max", de: "Na gut, unter diesen Bedingungen könnte ich mir das vorstellen.", it: "Va bene, a queste condizioni potrei immaginarmelo." },
    ],
    phrases: [
      { de: "Ich finde / bin der Meinung, dass …", it: "Trovo / sono dell'opinione che …" },
      { de: "Laut einer Studie … / Untersuchungen zeigen, dass …", it: "Secondo uno studio … / Le ricerche mostrano che …" },
      { de: "Das mag sein, aber … / Kann sein, aber …", it: "Può darsi, ma …" },
      { de: "Das ist ein wichtiger Punkt.", it: "È un punto importante." },
      { de: "Da gebe ich dir recht.", it: "Su questo ti do ragione." },
      { de: "Das gilt nicht für alle.", it: "Non vale per tutti." },
      { de: "Ich bin dafür / dagegen, dass …", it: "Sono favorevole / contrario a che …" },
      { de: "unter diesen Bedingungen", it: "a queste condizioni" },
      { de: "Alles in allem … / Unterm Strich …", it: "Tutto sommato … / In conclusione …" },
      { de: "Wir sind uns einig.", it: "Siamo d'accordo." },
    ],
    pitfalls: [
      { wrong: "Ich bin für dass die Stadt autofrei wird.", right: "Ich bin dafür, dass die Stadt autofrei wird.", why: "Davanti a una frase con dass si usa il correlato dafür (da + für)." },
      { wrong: "Laut einer Studie, ich habe gelesen, …", right: "Laut einer Studie, die ich gelesen habe, …", why: "Serve una relativa con il verbo in fondo: die ich gelesen habe." },
      { wrong: "Ich gebe dir Recht in diesem Punkt.", right: "Da / In diesem Punkt gebe ich dir recht.", why: "Espressione fissa: jemandem recht geben; il complemento si mette spesso in posizione 1." },
      { wrong: "Die Leute sind angewiesen von ihrem Auto.", right: "Die Leute sind auf ihr Auto angewiesen.", why: "angewiesen sein auf + accusativo." },
    ],
    culture: `
      La mobilità è un tema molto discusso in Germania: Monaco ha ampliato le zone pedonali e le piste ciclabili, e l'abbonamento nazionale «Deutschlandticket» ha reso i mezzi pubblici più convenienti.
      Nelle discussioni i tedeschi apprezzano gli **argomenti fattuali** (dati, esempi di altre città) più di quelli emotivi.
    `,
    exercises: [
      { p: "Ich bin ___, dass mehr Radwege gebaut werden. (favorevole)", a: ["dafür"], e: "Correlato davanti a dass: dafür." },
      { p: "Laut einer Studie, ___ ich gelesen habe, … (die Studie)", a: ["die"], e: "Relativo femminile accusativo: die." },
      { p: "Handwerker sind ___ ihr Auto angewiesen.", a: ["auf"], e: "angewiesen sein auf + accusativo." },
      { p: "Max fa un'osservazione valida. Come la riconosci prima di controbattere?", a: ["Das ist ein wichtiger Punkt, aber …"], c: ["Das ist ein wichtiger Punkt, aber …", "Nein, du hast unrecht.", "Egal."], e: "Riconoscere l'argomento rende la tua replica più convincente.", w: { "Nein, du hast unrecht.": "Contraddizione secca senza argomento.", "Egal.": "«Non importa»: chiude la discussione." } },
      { p: "Conclusione: «Alles in ___ bin ich dafür.»", a: ["allem"], e: "Alles in allem = tutto sommato." },
      { p: "Nominalizza: «weil der Nahverkehr ausgebaut wird» → «wegen des ___ des Nahverkehrs»", a: ["Ausbaus"], h: "der Ausbau", e: "der Ausbau → genitivo des Ausbaus." },
      { p: "Da gebe ich dir ___. (ragione)", a: ["recht"], e: "jemandem recht geben = dare ragione." },
    ],
    words: ["Umwelt", "Verkehr", "Luft", "Studie", "Argument", "Vorteil", "Nachteil", "angewiesen", "gerecht", "Meinung", "laut"],
  },
];
