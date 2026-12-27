// Situazioni A2.

export default [
  {
    title: "Al ristorante: dalla prenotazione al conto",
    place: "Im Restaurant",
    register: "Sie",
    intro: `
      Sera in un ristorante bavarese. Entri senza prenotazione, chiedi un tavolo, ordini, chiedi un consiglio al cameriere, segnali un piccolo problema e paghi separatamente con un amico.
      È la scena più completa per il ristorante: impari le formule per ogni momento, dall'ingresso al saluto finale.
    `,
    goals: [
      "Chiedere un tavolo: «Haben Sie einen Tisch für zwei frei?»",
      "Chiedere un consiglio e ordinare antipasto, piatto principale e dessert",
      "Segnalare con cortesia un problema («Entschuldigung, aber …»)",
      "Pagare separatamente e lasciare la mancia",
    ],
    dialogue: [
      { s: "Kellnerin", de: "Guten Abend! Haben Sie reserviert?", it: "Buonasera! Avete prenotato?" },
      { s: "Tu", you: true, de: "Nein, leider nicht. Haben Sie noch einen Tisch für zwei Personen frei?", it: "No, purtroppo. Avete ancora un tavolo libero per due persone?" },
      { s: "Kellnerin", de: "Drinnen ist alles voll, aber auf der Terrasse ist noch ein Tisch frei.", it: "Dentro è tutto pieno, ma in terrazza c'è ancora un tavolo libero." },
      { s: "Tu", you: true, de: "Draußen ist super, danke.", it: "Fuori va benissimo, grazie." },
      { s: "Kellnerin", de: "Hier ist die Speisekarte. Was möchten Sie trinken?", it: "Ecco il menu. Cosa desiderate da bere?" },
      { s: "Tu", you: true, de: "Für mich ein Helles, bitte, und für meinen Freund eine Apfelschorle.", it: "Per me una birra chiara, per favore, e per il mio amico una Apfelschorle.", note: "«ein Helles» = una birra chiara bavarese. Apfelschorle = succo di mela con acqua frizzante." },
      { s: "Kellnerin", de: "Gern. Haben Sie schon gewählt?", it: "Volentieri. Avete già scelto?" },
      { s: "Tu", you: true, de: "Was können Sie uns empfehlen? Wir möchten etwas Typisches aus Bayern probieren.", it: "Cosa ci consiglia? Vorremmo assaggiare qualcosa di tipico bavarese." },
      { s: "Kellnerin", de: "Der Schweinebraten mit Knödeln ist sehr beliebt. Oder die Käsespätzle, die sind vegetarisch.", it: "L'arrosto di maiale con i canederli è molto apprezzato. Oppure gli Käsespätzle, che sono vegetariani." },
      { s: "Tu", you: true, de: "Dann nehme ich den Schweinebraten, und mein Freund nimmt die Käsespätzle.", it: "Allora io prendo l'arrosto di maiale e il mio amico prende gli Käsespätzle." },
      { s: "Tu", you: true, de: "Entschuldigung, aber das Essen ist leider kalt. Könnten Sie es bitte noch einmal warm machen?", it: "Mi scusi, ma il piatto purtroppo è freddo. Potrebbe riscaldarlo, per favore?", note: "Reclamo cortese: Entschuldigung + leider + Konjunktiv II (könnten)." },
      { s: "Kellnerin", de: "Oh, das tut mir leid! Ich bringe Ihnen sofort einen neuen Teller.", it: "Oh, mi dispiace! Le porto subito un piatto nuovo." },
      { s: "Kellnerin", de: "Hat es Ihnen geschmeckt? Darf es noch ein Nachtisch sein?", it: "Vi è piaciuto? Desiderate anche un dessert?" },
      { s: "Tu", you: true, de: "Es war sehr lecker, danke! Kein Nachtisch, nur die Rechnung, bitte.", it: "Era buonissimo, grazie! Niente dessert, solo il conto, per favore." },
      { s: "Kellnerin", de: "Zusammen oder getrennt?", it: "Insieme o separati?" },
      { s: "Tu", you: true, de: "Getrennt, bitte. Ich zahle den Schweinebraten und das Bier. Machen Sie zwanzig Euro.", it: "Separati, per favore. Io pago l'arrosto e la birra. Faccia venti euro." },
    ],
    phrases: [
      { de: "Haben Sie einen Tisch für zwei (Personen) frei?", it: "Avete un tavolo libero per due?" },
      { de: "Ich habe einen Tisch auf den Namen … reserviert.", it: "Ho prenotato un tavolo a nome …" },
      { de: "Die Speisekarte, bitte. / Haben Sie eine Karte auf Englisch?", it: "Il menu, per favore. / Avete un menu in inglese?" },
      { de: "Was können Sie (uns) empfehlen?", it: "Cosa (ci) consiglia?", note: "empfehlen: ich empfehle, Sie empfehlen, er empfiehlt." },
      { de: "Als Vorspeise / Hauptgericht / Nachtisch nehme ich …", it: "Come antipasto / piatto principale / dessert prendo …" },
      { de: "Ist das vegetarisch? / Ist da Fleisch drin?", it: "È vegetariano? / C'è carne dentro?" },
      { de: "Ich bin allergisch gegen Nüsse.", it: "Sono allergico alla frutta secca.", note: "allergisch gegen + accusativo." },
      { de: "Entschuldigung, aber … ist leider …", it: "Mi scusi, ma … purtroppo è …", note: "Struttura per un reclamo cortese." },
      { de: "Könnten Sie bitte …?", it: "Potrebbe per favore …?" },
      { de: "Hat es Ihnen geschmeckt? – Ja, sehr lecker!", it: "Vi è piaciuto? – Sì, buonissimo!" },
      { de: "Zusammen oder getrennt? – Getrennt, bitte.", it: "Insieme o separati? – Separati, per favore." },
    ],
    pitfalls: [
      { wrong: "Ich nehme der Schweinebraten.", right: "Ich nehme den Schweinebraten.", why: "nehmen regge l'accusativo: der → den. È l'errore di caso più frequente al ristorante." },
      { wrong: "Ich bin allergisch an Nüsse.", right: "Ich bin allergisch gegen Nüsse.", why: "La preposizione fissa è «gegen» (+ accusativo)." },
      { wrong: "Das Essen ist kalt! Bringen Sie ein neues!", right: "Entschuldigung, aber das Essen ist leider kalt. Könnten Sie …?", why: "Un reclamo diretto con l'imperativo è percepito come aggressivo. Entschuldigung + leider + Konjunktiv II ottiene molto di più." },
      { wrong: "Mi è piaciuto → Ich habe gemocht.", right: "Es hat mir geschmeckt.", why: "Per il cibo: schmecken + dativo (Es hat mir geschmeckt). «mögen» al passato si usa poco." },
      { wrong: "Eine Birra, bitte.", right: "Ein Bier, bitte. / Ein Helles, bitte.", why: "das Bier è neutro. In Baviera «ein Helles» è la birra chiara standard; «eine Halbe» = mezzo litro." },
    ],
    culture: `
      Nei ristoranti tedeschi spesso **ci si siede dove c'è posto** nelle birrerie e nelle trattorie (Wirtshaus), ma nei ristoranti si aspetta di essere accompagnati.
      Il cameriere non porta il conto finché non lo chiedi: non è lentezza, è cortesia.
      L'acqua del rubinetto (Leitungswasser) non è sempre servita gratis: chiedi «Ein Glas Leitungswasser, bitte».
      Piatti tipici bavaresi: Schweinebraten, Schweinshaxe, Knödel, Obatzda, Weißwurst (solo la mattina!), Käsespätzle, Kaiserschmarrn, Apfelstrudel.
    `,
    exercises: [
      { p: "Haben Sie noch ___ Tisch für vier Personen frei? (un)", a: ["einen"], e: "der Tisch, accusativo dopo haben → einen." },
      { p: "Ich nehme ___ Schweinebraten.", a: ["den"], c: ["den", "der", "dem"], e: "nehmen + accusativo maschile → den.", w: { "der": "«der» è nominativo (soggetto): qui il piatto è l'oggetto.", "dem": "«dem» è dativo: nehmen vuole l'accusativo." } },
      { p: "Was können Sie uns ___? (consigliare)", a: ["empfehlen"], e: "Modale + infinito in fondo: empfehlen." },
      { p: "Il piatto è troppo salato. Quale frase è più adatta?", a: ["Entschuldigung, aber die Suppe ist leider sehr salzig."], c: ["Entschuldigung, aber die Suppe ist leider sehr salzig.", "Die Suppe ist schlecht!", "Ich will eine andere Suppe."], e: "Cortesia tedesca: Entschuldigung + aber + leider.", w: { "Die Suppe ist schlecht!": "Troppo diretto e generico: suona offensivo.", "Ich will eine andere Suppe.": "«Ich will» è brusco; meglio «Könnten Sie mir bitte …?»." } },
      { p: "Hat es Ihnen ___? (piaciuto, cibo)", a: ["geschmeckt"], e: "schmecken → Perfekt: hat geschmeckt." },
      { p: "Ich bin allergisch ___ Milch.", a: ["gegen"], e: "allergisch gegen + accusativo." },
      { p: "Traduci: «Avete un tavolo libero per due?»", a: ["Haben Sie einen Tisch für zwei frei", "Haben Sie einen Tisch für zwei Personen frei", "Haben Sie noch einen Tisch für zwei frei", "Haben Sie noch einen Tisch für zwei Personen frei"], e: "«Haben Sie (noch) einen Tisch für zwei (Personen) frei?» — frei va in fondo." },
      { p: "Il cameriere chiede «Darf es noch ein Nachtisch sein?». Cosa vuole sapere?", a: ["se volete il dessert"], c: ["se volete il dessert", "se volete un altro tavolo", "se volete pagare"], e: "der Nachtisch = il dessert.", w: { "se volete un altro tavolo": "Tisch è nella parola, ma Nachtisch = «dopo-tavola», cioè il dessert.", "se volete pagare": "Sarebbe una domanda sulla Rechnung." } },
      { p: "Pagate separatamente: «___, bitte.»", a: ["Getrennt"], e: "getrennt = separatamente." },
    ],
    words: ["Restaurant", "Tisch", "Speisekarte", "Vorspeise", "Hauptgericht", "Nachtisch", "empfehlen", "reservieren", "Rechnung", "Trinkgeld", "schmecken", "lecker", "Gericht"],
  },

  {
    title: "Nel Biergarten",
    place: "Im Biergarten",
    register: "du e Sie",
    intro: `
      Il Biergarten è un'istituzione di Monaco: tavoli lunghi sotto i castagni, self-service e, nei Biergarten tradizionali, la possibilità di portarsi il cibo da casa.
      In questa scena chiedi se un posto è libero, prendi da bere al banco, capisci il Pfand sul boccale e fai due chiacchiere con dei vicini di tavolo.
    `,
    goals: [
      "Chiedere se un posto è libero: «Ist hier noch frei?»",
      "Ordinare al self-service: eine Maß, eine Halbe, ein Radler",
      "Capire il Pfand sul boccale",
      "Fare small talk e brindare: «Prost!»",
    ],
    dialogue: [
      { s: "Tu", you: true, de: "Entschuldigung, ist hier noch frei?", it: "Scusate, è libero qui?" },
      { s: "Mann", de: "Ja, klar, setz dich! Bist du zum ersten Mal hier?", it: "Sì, certo, siediti! È la prima volta che vieni qui?", note: "Nel Biergarten tra vicini di tavolo si passa facilmente al du." },
      { s: "Tu", you: true, de: "Ja, zum ersten Mal. Wo bekomme ich das Bier?", it: "Sì, la prima volta. Dove si prende la birra?" },
      { s: "Mann", de: "Da vorne am Ausschank. Und das Essen holst du an den Ständen daneben.", it: "Là davanti, al banco della birra. E il cibo lo prendi alle bancarelle lì accanto." },
      { s: "Schankkellner", de: "Servus! Was darf's sein?", it: "Ciao! Cosa ti do?" },
      { s: "Tu", you: true, de: "Eine Maß Helles, bitte.", it: "Un litro di birra chiara, per favore.", note: "die Maß = boccale da un litro (in Baviera si pronuncia «Mass» con la a breve)." },
      { s: "Schankkellner", de: "Zehn Euro achtzig, plus zwei Euro Pfand für den Krug.", it: "Dieci euro e ottanta, più due euro di cauzione per il boccale." },
      { s: "Tu", you: true, de: "Und wo gebe ich den Krug zurück?", it: "E dove restituisco il boccale?" },
      { s: "Schankkellner", de: "Da drüben bei der Krugrückgabe. Da bekommst du dein Pfand zurück.", it: "Laggiù, alla restituzione dei boccali. Lì ti ridanno la cauzione." },
      { s: "Mann", de: "Prost!", it: "Salute!" },
      { s: "Tu", you: true, de: "Prost! Hier ist es wirklich schön. Kommst du oft hierher?", it: "Salute! Qui è davvero bello. Vieni spesso qui?" },
      { s: "Mann", de: "Im Sommer fast jedes Wochenende. Probier mal den Obatzda, der ist super!", it: "D'estate quasi ogni fine settimana. Prova l'Obatzda, è fantastico!" },
    ],
    phrases: [
      { de: "Ist hier noch frei? / Ist der Platz noch frei?", it: "È libero qui? / È libero il posto?" },
      { de: "Darf ich mich dazusetzen?", it: "Posso sedermi con voi?" },
      { de: "eine Maß / eine Halbe", it: "un litro / mezzo litro (di birra)", note: "die Maß e die Halbe sono femminili." },
      { de: "ein Radler / ein Weißbier / ein Helles / ein Spezi", it: "birra con limonata / birra di frumento / birra chiara / cola e aranciata" },
      { de: "Wo bekomme ich …?", it: "Dove si prende …? / Dove trovo …?" },
      { de: "Prost! / Zum Wohl!", it: "Salute! (brindisi)", note: "Brindando ci si guarda negli occhi: è una tradizione presa sul serio." },
      { de: "Kommst du oft hierher?", it: "Vieni spesso qui?" },
      { de: "Probier mal …!", it: "Prova un po' …!", note: "Imperativo con du + mal (rende l'invito amichevole)." },
    ],
    pitfalls: [
      { wrong: "Ein Maß, bitte.", right: "Eine Maß, bitte.", why: "die Maß è femminile (in Baviera). «das Maß» con la a lunga significa «la misura»." },
      { wrong: "Posso sedermi? → Kann ich sitzen?", right: "Ist hier noch frei? / Darf ich mich dazusetzen?", why: "«sitzen» è lo stato (essere seduto). «sich setzen» è l'azione. E per chiedere un posto la formula naturale è «Ist hier noch frei?»." },
      { wrong: "Brindare senza guardarsi negli occhi.", right: "Prost! (guardando l'altro negli occhi)", why: "Secondo la tradizione, non guardarsi porta sette anni di sfortuna: lo prendono sul serio anche scherzando." },
    ],
    culture: `
      Nei **Biergarten tradizionali** è permesso portare il proprio cibo (non le bevande!): sui tavoli senza tovaglia si fa Brotzeit con cibo portato da casa; ai tavoli apparecchiati si ordina dal servizio.
      Il boccale si paga con una cauzione (Pfand) che si recupera restituendolo.
      Biergarten famosi: Chinesischer Turm (Englischer Garten), Augustiner-Keller, Hirschgarten (il più grande), Seehaus.
    `,
    exercises: [
      { p: "Vuoi sederti a un tavolo dove c'è gente. Cosa chiedi?", a: ["Entschuldigung, ist hier noch frei?"], c: ["Entschuldigung, ist hier noch frei?", "Kann ich hier sitzen sein?", "Ist hier leer?"], e: "La formula standard è «Ist hier noch frei?».", w: { "Kann ich hier sitzen sein?": "Due verbi all'infinito: non ha senso grammaticale.", "Ist hier leer?": "«leer» = vuoto (per contenitori): un posto è «frei»." } },
      { p: "Ich hätte gern ___ Maß. (una)", a: ["eine"], e: "die Maß è femminile → eine Maß." },
      { p: "Il cameriere dice «zwei Euro Pfand für den Krug». Cos'è?", a: ["una cauzione per il boccale"], c: ["una cauzione per il boccale", "il prezzo della birra", "la mancia"], e: "Pfand = cauzione: la recuperi restituendo il boccale.", w: { "il prezzo della birra": "Il prezzo è a parte (10,80 €).", "la mancia": "mancia = das Trinkgeld." } },
      { p: "Imperativo con du: «___ mal den Obatzda!» (probieren)", a: ["Probier", "Probiere"], e: "probieren → du probierst → Probier! (Probiere è più formale)." },
      { p: "Wo gebe ich den Krug ___? (restituire)", a: ["zurück"], e: "zurückgeben: il prefisso va in fondo." },
      { p: "Cos'è un «Radler»?", a: ["birra con limonata"], c: ["birra con limonata", "un ciclista", "un vino"], e: "Radler = birra chiara con limonata (anche «ciclista», ma al Biergarten è la bevanda!).", w: { "un ciclista": "È anche il significato letterale, ma al banco è la bevanda.", "un vino": "Il vino con acqua frizzante è la «Weinschorle»." } },
    ],
    words: ["Biergarten", "Bier", "frei", "Platz", "bekommen", "probieren", "Prost / Prosit", "Brotzeit", "a Maß", "Obatzda"],
  },

  {
    title: "In farmacia",
    place: "In der Apotheke",
    register: "Sie",
    intro: `
      Hai mal di gola e raffreddore e vai in farmacia. Il farmacista ti fa qualche domanda e ti spiega come prendere il medicinale.
      Impari a descrivere sintomi semplici, a capire la posologia (dreimal täglich, nach dem Essen) e a chiedere se serve la ricetta.
    `,
    goals: [
      "Descrivere sintomi: «Ich habe Halsschmerzen», «Mir ist schlecht»",
      "Dire da quanto tempo: «seit gestern», «seit drei Tagen»",
      "Capire la posologia",
      "Chiedere se serve una ricetta",
    ],
    dialogue: [
      { s: "Apotheker", de: "Guten Tag, was kann ich für Sie tun?", it: "Buongiorno, cosa posso fare per Lei?" },
      { s: "Tu", you: true, de: "Guten Tag. Ich habe Halsschmerzen und Schnupfen. Haben Sie etwas dagegen?", it: "Buongiorno. Ho mal di gola e raffreddore. Ha qualcosa per questo?", note: "«etwas dagegen» = qualcosa contro (questo)." },
      { s: "Apotheker", de: "Seit wann haben Sie die Beschwerden?", it: "Da quando ha questi disturbi?" },
      { s: "Tu", you: true, de: "Seit gestern. Fieber habe ich nicht.", it: "Da ieri. Febbre non ne ho." },
      { s: "Apotheker", de: "Nehmen Sie andere Medikamente? Sind Sie gegen etwas allergisch?", it: "Prende altri medicinali? È allergico a qualcosa?" },
      { s: "Tu", you: true, de: "Nein, ich nehme keine Medikamente und habe keine Allergien.", it: "No, non prendo medicinali e non ho allergie." },
      { s: "Apotheker", de: "Dann empfehle ich Ihnen diese Lutschtabletten. Nehmen Sie dreimal täglich eine Tablette, nach dem Essen.", it: "Allora le consiglio queste pastiglie da sciogliere in bocca. Ne prenda una tre volte al giorno, dopo i pasti." },
      { s: "Tu", you: true, de: "Dreimal täglich nach dem Essen. Brauche ich dafür ein Rezept?", it: "Tre volte al giorno dopo i pasti. Serve la ricetta?" },
      { s: "Apotheker", de: "Nein, die sind rezeptfrei. Und trinken Sie viel Tee. Wenn es in drei Tagen nicht besser ist, gehen Sie zum Arzt.", it: "No, sono senza ricetta. E beva molto tè. Se fra tre giorni non va meglio, vada dal medico." },
      { s: "Tu", you: true, de: "Alles klar, vielen Dank für die Beratung!", it: "Tutto chiaro, grazie mille per il consiglio!" },
      { s: "Apotheker", de: "Gern geschehen. Gute Besserung!", it: "Di niente. Pronta guarigione!" },
    ],
    phrases: [
      { de: "Ich habe Kopfschmerzen / Halsschmerzen / Bauchschmerzen.", it: "Ho mal di testa / di gola / di pancia.", note: "Si forma con parte del corpo + Schmerzen (plurale)." },
      { de: "Mir ist schlecht / schwindlig.", it: "Ho la nausea / mi gira la testa.", note: "Costruzione con il dativo: mir ist …" },
      { de: "Mir tut der Rücken weh.", it: "Mi fa male la schiena.", note: "wehtun + dativo della persona." },
      { de: "Ich habe Fieber / Husten / Schnupfen.", it: "Ho la febbre / la tosse / il raffreddore." },
      { de: "Seit gestern / seit drei Tagen.", it: "Da ieri / da tre giorni." },
      { de: "Haben Sie etwas gegen …?", it: "Ha qualcosa contro / per …?" },
      { de: "Brauche ich ein Rezept? – Das ist rezeptfrei / rezeptpflichtig.", it: "Serve la ricetta? – È senza ricetta / richiede la ricetta." },
      { de: "dreimal täglich / morgens und abends / vor / nach dem Essen", it: "tre volte al giorno / mattina e sera / prima / dopo i pasti" },
      { de: "Gute Besserung!", it: "Pronta guarigione!" },
    ],
    pitfalls: [
      { wrong: "Ich habe Schmerz am Kopf.", right: "Ich habe Kopfschmerzen.", why: "In tedesco si forma un composto: Kopf + Schmerzen (al plurale)." },
      { wrong: "Ich bin schlecht.", right: "Mir ist schlecht.", why: "«Ich bin schlecht» significa «sono cattivo / scarso». Per la nausea: mir ist schlecht (dativo)." },
      { wrong: "Ich bin seit gestern krank gewesen.", right: "Ich bin seit gestern krank.", why: "Con seit e un'azione che continua si usa il presente." },
      { wrong: "Ricetta = die Rezeption", right: "das Rezept", why: "das Rezept = ricetta (medica e di cucina). die Rezeption = la reception dell'hotel." },
    ],
    culture: `
      In Germania molti medicinali che in Italia si trovano al supermercato si vendono **solo in farmacia** (Apotheke, con la grande A rossa). Le farmacie di turno la notte si chiamano «Notdienst».
      Le farmacie tedesche consigliano molto: descrivere bene i sintomi è utile.
      Numero d'emergenza: **112**. Guardia medica fuori orario: **116 117**.
    `,
    exercises: [
      { p: "Ho mal di testa: «Ich habe ___.»", a: ["Kopfschmerzen"], e: "Kopf + Schmerzen → Kopfschmerzen." },
      { p: "Ho la nausea: «___ ist schlecht.»", a: ["Mir"], c: ["Mir", "Ich", "Mich"], e: "Costruzione con il dativo: Mir ist schlecht.", w: { "Ich": "«Ich bin schlecht» = sono cattivo/scarso.", "Mich": "«mich» è accusativo: qui serve il dativo." } },
      { p: "Mi fa male il ginocchio: «Mir tut das Knie ___.»", a: ["weh"], e: "wehtun: il prefisso weh va in fondo." },
      { p: "Ich habe ___ drei Tagen Husten.", a: ["seit"], e: "seit + dativo per una situazione che continua." },
      { p: "«Nehmen Sie zweimal täglich eine Tablette.» Quante volte al giorno?", a: ["due"], c: ["due", "tre", "una"], e: "zweimal täglich = due volte al giorno.", w: { "tre": "Tre volte = dreimal.", "una": "Una volta = einmal." } },
      { p: "Un collega è malato. Cosa gli auguri?", a: ["Gute Besserung!"], c: ["Gute Besserung!", "Viel Glück!", "Guten Appetit!"], e: "«Gute Besserung!» = pronta guarigione.", w: { "Viel Glück!": "«Buona fortuna»: non si usa per la salute.", "Guten Appetit!": "«Buon appetito»." } },
      { p: "Traduci: «Serve la ricetta?»", a: ["Brauche ich ein Rezept", "Braucht man ein Rezept", "Brauche ich dafür ein Rezept"], e: "«Brauche ich (dafür) ein Rezept?»" },
    ],
    words: ["Apotheke", "Medikament", "Tablette", "Rezept", "Schmerz", "Fieber", "Husten", "Schnupfen", "Erkältung", "Hals", "Kopf", "wehtun", "Gesundheit"],
  },

  {
    title: "Dal medico: telefonata e visita",
    place: "Beim Arzt",
    register: "Sie",
    intro: `
      Prima chiami lo studio del medico (die Praxis) per un appuntamento, poi alla visita descrivi i sintomi e capisci le domande e le istruzioni del medico.
      È una delle situazioni dove la comprensione conta di più: le frasi del medico sono spesso imperativi con Sie e domande al Perfekt.
    `,
    goals: [
      "Chiedere un appuntamento al telefono",
      "Presentarsi allo studio con la tessera sanitaria",
      "Descrivere sintomi e da quando ci sono",
      "Capire le istruzioni del medico (imperativi con Sie)",
    ],
    dialogue: [
      { s: "Sprechstundenhilfe", de: "Praxis Dr. Huber, guten Morgen, was kann ich für Sie tun?", it: "Studio del dottor Huber, buongiorno, cosa posso fare per Lei?" },
      { s: "Tu", you: true, de: "Guten Morgen, mein Name ist Rossi. Ich hätte gern einen Termin, so bald wie möglich.", it: "Buongiorno, mi chiamo Rossi. Vorrei un appuntamento, il prima possibile." },
      { s: "Sprechstundenhilfe", de: "Was haben Sie denn für Beschwerden?", it: "Che disturbi ha?" },
      { s: "Tu", you: true, de: "Ich habe seit vier Tagen hohes Fieber und Husten.", it: "Da quattro giorni ho la febbre alta e la tosse." },
      { s: "Sprechstundenhilfe", de: "Können Sie heute um halb elf kommen? Bringen Sie bitte Ihre Versicherungskarte mit.", it: "Può venire oggi alle dieci e mezza? Porti per favore la tessera sanitaria." },
      { s: "Tu", you: true, de: "Ja, um halb elf passt. Ich habe eine europäische Versicherungskarte. Ist das in Ordnung?", it: "Sì, alle dieci e mezza va bene. Ho la tessera sanitaria europea. Va bene?" },
      { s: "Sprechstundenhilfe", de: "Ja, das ist kein Problem. Bis später!", it: "Sì, nessun problema. A più tardi!" },
      { s: "Ärztin", de: "Guten Tag, Herr Rossi. Was fehlt Ihnen denn?", it: "Buongiorno, signor Rossi. Cosa si sente?", note: "«Was fehlt Ihnen?» = letteralmente «cosa le manca?»: domanda tipica del medico." },
      { s: "Tu", you: true, de: "Ich habe Fieber, Husten und mir tut alles weh.", it: "Ho la febbre, la tosse e mi fa male tutto." },
      { s: "Ärztin", de: "Machen Sie bitte den Oberkörper frei. Atmen Sie tief ein … und aus. Husten Sie bitte.", it: "Si scopra il busto, per favore. Respiri profondamente… ed espiri. Tossisca, per favore." },
      { s: "Ärztin", de: "Sie haben eine Bronchitis. Ich schreibe Ihnen ein Rezept. Bleiben Sie ein paar Tage im Bett und trinken Sie viel.", it: "Ha una bronchite. Le scrivo una ricetta. Resti qualche giorno a letto e beva molto." },
      { s: "Tu", you: true, de: "Wie oft muss ich das Medikament nehmen?", it: "Quante volte devo prendere il medicinale?" },
      { s: "Ärztin", de: "Morgens und abends eine Tablette, eine Woche lang. Gute Besserung!", it: "Una compressa mattina e sera, per una settimana. Pronta guarigione!" },
    ],
    phrases: [
      { de: "Ich hätte gern einen Termin.", it: "Vorrei un appuntamento." },
      { de: "so bald wie möglich / heute noch", it: "il prima possibile / ancora oggi" },
      { de: "Was haben Sie für Beschwerden? / Was fehlt Ihnen?", it: "Che disturbi ha? / Cosa si sente?" },
      { de: "die Versicherungskarte / die Krankenkasse", it: "la tessera sanitaria / la cassa malattia" },
      { de: "Machen Sie den Oberkörper frei.", it: "Si scopra il busto." },
      { de: "Atmen Sie tief ein und aus.", it: "Inspiri ed espiri profondamente." },
      { de: "Ich schreibe Ihnen ein Rezept / eine Krankmeldung.", it: "Le scrivo una ricetta / un certificato di malattia." },
      { de: "Wie oft muss ich … nehmen?", it: "Quante volte devo prendere …?" },
      { de: "eine Woche lang", it: "per una settimana" },
    ],
    pitfalls: [
      { wrong: "Ich habe seit vier Tagen Fieber gehabt.", right: "Ich habe seit vier Tagen Fieber.", why: "Ancora seit + presente per qualcosa che continua." },
      { wrong: "Ich möchte eine Verabredung mit dem Arzt.", right: "Ich hätte gern einen Termin.", why: "Termin = appuntamento ufficiale (medico, uffici); Verabredung = appuntamento con amici." },
      { wrong: "Was fehlt Ihnen? → «Niente mi manca»", right: "Ich habe Fieber und Husten.", why: "«Was fehlt Ihnen?» è un modo di chiedere «cosa ha?», non «cosa le manca?»." },
    ],
    culture: `
      In Germania si va prima dal medico di base (Hausarzt / Allgemeinarzt). Per molti specialisti serve l'appuntamento e i tempi possono essere lunghi.
      Con la **tessera sanitaria europea** (TEAM) i cittadini UE ricevono le cure necessarie durante un soggiorno temporaneo.
      Se lavori in Germania e sei malato, il medico ti dà la «Krankmeldung» (certificato) per il datore di lavoro.
    `,
    exercises: [
      { p: "Ich hätte gern ___ Termin. (un)", a: ["einen"], e: "der Termin → accusativo einen Termin." },
      { p: "Il medico dice «Atmen Sie tief ein.» Cosa devi fare?", a: ["inspirare profondamente"], c: ["inspirare profondamente", "tossire", "sdraiarti"], e: "einatmen = inspirare; ausatmen = espirare.", w: { "tossire": "tossire = husten.", "sdraiarti": "sdraiarsi = sich hinlegen." } },
      { p: "Termin o Verabredung? Dal dentista ho un ___.", a: ["Termin"], c: ["Termin", "Verabredung"], e: "Appuntamento professionale → der Termin.", w: { "Verabredung": "Verabredung è un appuntamento privato (con amici, un incontro)." } },
      { p: "Bleiben Sie im Bett und ___ Sie viel! (trinken)", a: ["trinken"], e: "Imperativo con Sie: trinken Sie!" },
      { p: "Wie oft ___ ich die Tabletten nehmen? (devo)", a: ["muss"], e: "müssen → ich muss." },
      { p: "Traduci: «Ho la febbre da due giorni.»", a: ["Ich habe seit zwei Tagen Fieber", "Seit zwei Tagen habe ich Fieber"], e: "«Ich habe seit zwei Tagen Fieber.» (presente + seit)" },
    ],
    words: ["Arzt", "Ärztin", "Termin", "Praxis", "Versicherung", "Fieber", "Husten", "Rezept", "Medikament", "Krankheit", "untersuchen"],
  },

  {
    title: "Comprare vestiti",
    place: "Im Kleidungsgeschäft",
    register: "Sie",
    intro: `
      Cerchi una giacca in un negozio di abbigliamento. Chiedi la taglia, provi, chiedi un altro colore e infine chiedi se si può cambiare.
      Impari molti aggettivi declinati (eine blaue Jacke, in Schwarz), i comparativi (größer, kleiner) e l'uso di passen / stehen / gefallen, tre verbi con il dativo che gli italiani confondono.
    `,
    goals: [
      "Chiedere taglia e colore",
      "Usare passen (taglia), stehen (aspetto), gefallen (piacere)",
      "Chiedere una taglia più grande o più piccola",
      "Chiedere il cambio o il rimborso",
    ],
    dialogue: [
      { s: "Verkäufer", de: "Hallo! Kann ich Ihnen helfen?", it: "Salve! Posso aiutarla?" },
      { s: "Tu", you: true, de: "Ja, gern. Ich suche eine warme Jacke für den Winter.", it: "Sì, volentieri. Cerco una giacca calda per l'inverno." },
      { s: "Verkäufer", de: "Welche Größe haben Sie?", it: "Che taglia porta?" },
      { s: "Tu", you: true, de: "Größe M, glaube ich. In Italien habe ich Größe 50.", it: "La M, credo. In Italia porto la 50." },
      { s: "Verkäufer", de: "Wie gefällt Ihnen diese hier? Die gibt es in Blau und in Schwarz.", it: "Come le sembra questa? C'è in blu e in nero." },
      { s: "Tu", you: true, de: "Die gefällt mir. Kann ich sie anprobieren?", it: "Mi piace. Posso provarla?" },
      { s: "Verkäufer", de: "Natürlich, die Umkleidekabinen sind dort hinten.", it: "Certo, i camerini sono là in fondo." },
      { s: "Tu", you: true, de: "Die Jacke passt mir leider nicht, sie ist zu eng. Haben Sie sie eine Nummer größer?", it: "La giacca purtroppo non mi va bene, è troppo stretta. Ce l'ha una taglia più grande?" },
      { s: "Verkäufer", de: "In L habe ich sie nur in Schwarz.", it: "In L ce l'ho solo nera." },
      { s: "Tu", you: true, de: "Schwarz ist auch gut. … Die passt perfekt! Steht sie mir?", it: "Va bene anche nera. … Questa va perfetta! Mi sta bene?" },
      { s: "Verkäufer", de: "Ja, die steht Ihnen sehr gut!", it: "Sì, le sta molto bene!" },
      { s: "Tu", you: true, de: "Dann nehme ich sie. Kann ich sie umtauschen, wenn meiner Frau die Farbe nicht gefällt?", it: "Allora la prendo. Posso cambiarla se a mia moglie il colore non piace?" },
      { s: "Verkäufer", de: "Ja, mit dem Kassenbon innerhalb von dreißig Tagen.", it: "Sì, con lo scontrino entro trenta giorni." },
    ],
    phrases: [
      { de: "Ich suche …", it: "Cerco …" },
      { de: "Welche Größe haben Sie? – Größe M / 40.", it: "Che taglia porta? – La M / la 40." },
      { de: "Kann ich das anprobieren? / Wo sind die Umkleidekabinen?", it: "Posso provarlo? / Dove sono i camerini?" },
      { de: "Das passt mir (nicht). Es ist zu eng / zu weit / zu lang / zu kurz.", it: "Mi va (non mi va) bene di taglia. È troppo stretto / largo / lungo / corto." },
      { de: "Haben Sie das eine Nummer größer / kleiner?", it: "Ce l'ha una taglia più grande / più piccola?" },
      { de: "Haben Sie das auch in Rot?", it: "Ce l'ha anche rosso?", note: "Con i colori: «in» + colore con la maiuscola (in Rot)." },
      { de: "Das steht dir / Ihnen gut.", it: "Ti / Le sta bene (di aspetto)." },
      { de: "Das gefällt mir.", it: "Mi piace." },
      { de: "Kann ich das umtauschen / zurückgeben?", it: "Posso cambiarlo / restituirlo?" },
    ],
    pitfalls: [
      { wrong: "Die Jacke steht mir nicht, sie ist zu klein.", right: "Die Jacke passt mir nicht, sie ist zu klein.", why: "passen = andare bene di TAGLIA. stehen = stare bene di ASPETTO (colore, stile). gefallen = piacere." },
      { wrong: "Ich suche eine warm Jacke.", right: "Ich suche eine warme Jacke.", why: "Aggettivo davanti al nome dopo «eine»: -e (accusativo femminile)." },
      { wrong: "Haben Sie sie in rot?", right: "Haben Sie sie in Rot?", why: "Il colore dopo «in» è un nome: si scrive con la maiuscola." },
      { wrong: "Kann ich sie provieren?", right: "Kann ich sie anprobieren?", why: "Provare un vestito = anprobieren. «probieren» è assaggiare o tentare." },
    ],
    culture: `
      Le taglie tedesche da uomo e da donna sono diverse da quelle italiane: per le donne la taglia tedesca è circa 6 numeri più bassa (la 42 italiana corrisponde alla 36 tedesca); per gli uomini la numerazione è simile (48, 50, 52).
      Il cambio non è un diritto per gli acquisti in negozio, ma quasi tutti i negozi lo concedono entro 14–30 giorni con lo scontrino.
    `,
    exercises: [
      { p: "La giacca è troppo piccola: «Die Jacke ___ mir nicht.»", a: ["passt"], c: ["passt", "steht", "gefällt"], e: "Problema di taglia → passen.", w: { "steht": "«steht mir nicht» = non mi dona (colore, stile).", "gefällt": "«gefällt mir nicht» = non mi piace." } },
      { p: "Il colore non ti dona: «Die Farbe ___ mir nicht.»", a: ["steht"], c: ["passt", "steht", "gefällt"], e: "Stare bene di aspetto → stehen.", w: { "passt": "passen riguarda la taglia.", "gefällt": "gefallen è «piacere» in generale; qui vuoi dire che non ti sta bene." } },
      { p: "Ich suche einen ___ Pullover. (grau)", a: ["grauen"], e: "Dopo einen (accusativo maschile) → -en: einen grauen Pullover." },
      { p: "Haben Sie die Hose eine Nummer ___? (più grande)", a: ["größer"], e: "groß → größer (comparativo con Umlaut)." },
      { p: "Kann ich das ___? (provare un vestito)", a: ["anprobieren"], e: "anprobieren = provare un capo." },
      { p: "Traduci: «Ce l'ha anche in nero?»", a: ["Haben Sie das auch in Schwarz", "Haben Sie die auch in Schwarz", "Haben Sie sie auch in Schwarz", "Haben Sie den auch in Schwarz", "Haben Sie es auch in Schwarz"], h: "il colore con la maiuscola", e: "«Haben Sie das auch in Schwarz?»" },
    ],
    words: ["Jacke", "Größe", "Farbe", "anprobieren", "passen", "stehen", "gefallen", "eng", "weit", "umtauschen", "Kassenbon"],
  },

  {
    title: "Alla stazione: il treno è in ritardo",
    place: "Am Bahnhof",
    register: "Sie",
    intro: `
      Devi andare da Monaco a Salisburgo, ma il treno ha un ritardo e perdi la coincidenza. Chiedi informazioni allo sportello della Deutsche Bahn.
      Impari a capire gli annunci («Der Zug hat circa zwanzig Minuten Verspätung»), a chiedere alternative e a capire «Gleis», «Anschluss», «umsteigen».
    `,
    goals: [
      "Capire gli annunci di ritardo e cambio binario",
      "Chiedere una coincidenza alternativa",
      "Chiedere se il biglietto vale ancora",
      "Usare Wann? Von welchem Gleis? Wie lange?",
    ],
    dialogue: [
      { s: "Durchsage", de: "Information zu ICE 517 nach Salzburg: Der Zug hat heute circa zwanzig Minuten Verspätung. Bitte beachten Sie: Er fährt heute von Gleis 14.", it: "Informazione sul treno ICE 517 per Salisburgo: il treno oggi ha circa venti minuti di ritardo. Attenzione: oggi parte dal binario 14." },
      { s: "Tu", you: true, de: "Entschuldigung, ich habe eine Frage. Mein Zug nach Salzburg hat Verspätung und ich verpasse meinen Anschluss in Freilassing.", it: "Mi scusi, ho una domanda. Il mio treno per Salisburgo è in ritardo e perdo la coincidenza a Freilassing." },
      { s: "Mitarbeiterin", de: "Zeigen Sie mir bitte Ihr Ticket. … Sie können auch den nächsten Regionalzug nehmen.", it: "Mi mostri il biglietto, per favore. … Può prendere anche il prossimo treno regionale." },
      { s: "Tu", you: true, de: "Gilt mein Ticket auch für den Regionalzug?", it: "Il mio biglietto vale anche per il regionale?" },
      { s: "Mitarbeiterin", de: "Ja, bei Verspätung ist die Zugbindung aufgehoben. Sie können jeden Zug nehmen.", it: "Sì, in caso di ritardo il vincolo del treno decade. Può prendere qualsiasi treno." },
      { s: "Tu", you: true, de: "Wann fährt der nächste Regionalzug und von welchem Gleis?", it: "Quando parte il prossimo regionale e da quale binario?" },
      { s: "Mitarbeiterin", de: "Um 14:32 von Gleis 5. Sie müssen nicht umsteigen, er fährt direkt bis Salzburg.", it: "Alle 14:32 dal binario 5. Non deve cambiare, va diretto fino a Salisburgo." },
      { s: "Tu", you: true, de: "Wie lange dauert die Fahrt?", it: "Quanto dura il viaggio?" },
      { s: "Mitarbeiterin", de: "Ungefähr zwei Stunden.", it: "Circa due ore." },
      { s: "Tu", you: true, de: "Kann ich wegen der Verspätung Geld zurückbekommen?", it: "Posso avere un rimborso per il ritardo?" },
      { s: "Mitarbeiterin", de: "Ab sechzig Minuten Verspätung am Ziel bekommen Sie eine Entschädigung. Das Formular gibt es online.", it: "Da sessanta minuti di ritardo all'arrivo riceve un indennizzo. Il modulo è online." },
    ],
    phrases: [
      { de: "Der Zug hat (zwanzig Minuten) Verspätung.", it: "Il treno ha (venti minuti di) ritardo." },
      { de: "Der Zug fällt aus.", it: "Il treno è soppresso.", note: "ausfallen: separabile." },
      { de: "Bitte beachten Sie die geänderte Wagenreihung.", it: "Attenzione all'ordine delle carrozze modificato.", note: "Annuncio molto frequente: le carrozze sono in ordine diverso dal solito." },
      { de: "Ich verpasse meinen Anschluss.", it: "Perdo la coincidenza." },
      { de: "Wann fährt der nächste Zug nach …?", it: "Quando parte il prossimo treno per …?" },
      { de: "Von welchem Gleis fährt der Zug ab?", it: "Da quale binario parte il treno?" },
      { de: "Gilt mein Ticket auch für …?", it: "Il mio biglietto vale anche per …?" },
      { de: "Wie lange dauert die Fahrt?", it: "Quanto dura il viaggio?" },
      { de: "Muss ich umsteigen? – Sie fahren direkt.", it: "Devo cambiare? – Va diretto." },
    ],
    pitfalls: [
      { wrong: "Der Zug ist in Verspätung.", right: "Der Zug hat Verspätung.", why: "Il ritardo «si ha»: Verspätung haben." },
      { wrong: "Ich habe die Coincidenza verloren.", right: "Ich habe meinen Anschluss verpasst.", why: "Coincidenza = der Anschluss; perdere un mezzo = verpassen (verlieren è perdere un oggetto)." },
      { wrong: "Von welchen Gleis?", right: "Von welchem Gleis?", why: "von + dativo; das Gleis è neutro → welchem." },
      { wrong: "Wie viel dauert die Fahrt?", right: "Wie lange dauert die Fahrt?", why: "Per la durata: wie lange. «wie viel» è per quantità e prezzi." },
    ],
    culture: `
      I treni a lunga percorrenza della Deutsche Bahn (ICE, IC) sono spesso in ritardo: controlla l'app «DB Navigator».
      Con un biglietto a prezzo ridotto (Sparpreis) sei legato a un treno preciso (Zugbindung), ma con un ritardo previsto di 20 minuti o più puoi prendere un altro treno.
      Indennizzi: 25% del prezzo da 60 minuti di ritardo, 50% da 120 minuti.
    `,
    exercises: [
      { p: "Der Zug ___ zehn Minuten Verspätung.", a: ["hat"], c: ["hat", "ist", "macht"], e: "Verspätung haben.", w: { "ist": "Calco dall'italiano «è in ritardo»: in tedesco si «ha» ritardo (oppure: «Der Zug ist zu spät»).", "macht": "«machen» non si usa con Verspätung." } },
      { p: "Ich habe meinen Anschluss ___. (perso)", a: ["verpasst"], c: ["verpasst", "verloren", "vergessen"], e: "Perdere un mezzo = verpassen → verpasst.", w: { "verloren": "verlieren = perdere un oggetto (chiavi, portafoglio).", "vergessen": "vergessen = dimenticare." } },
      { p: "Von ___ Gleis fährt der Zug? (quale, das Gleis)", a: ["welchem"], e: "von + dativo neutro → welchem." },
      { p: "Wie ___ dauert die Fahrt?", a: ["lange"], e: "Durata → wie lange." },
      { p: "L'annuncio dice «Der Zug fällt aus». Cosa succede?", a: ["il treno è soppresso"], c: ["il treno è soppresso", "il treno parte", "il treno esce dalla stazione"], e: "ausfallen = essere cancellato/soppresso.", w: { "il treno parte": "partire = abfahren.", "il treno esce dalla stazione": "Letteralmente «aus» = fuori, ma ausfallen = non avere luogo." } },
      { p: "Traduci: «Quando parte il prossimo treno per Salisburgo?»", a: ["Wann fährt der nächste Zug nach Salzburg", "Wann fährt der nächste Zug nach Salzburg ab"], e: "«Wann fährt der nächste Zug nach Salzburg (ab)?»" },
    ],
    words: ["Zug", "Bahnhof", "Gleis", "Verspätung", "Fahrplan", "Abfahrt", "Ankunft", "umsteigen", "verpassen", "Ticket", "dauern"],
  },

  {
    title: "Un problema in hotel: fare un reclamo",
    place: "Eine Beschwerde im Hotel",
    register: "Sie",
    intro: `
      Nella tua camera il riscaldamento non funziona e la stanza dà su una strada rumorosa. Vai alla reception per lamentarti e chiedere un'altra camera.
      Impari a formulare un reclamo **fermo ma cortese**, la combinazione che in Germania funziona meglio: fatto concreto, richiesta precisa, Konjunktiv II.
    `,
    goals: [
      "Descrivere un problema: «… funktioniert nicht», «… ist kaputt»",
      "Lamentarsi con cortesia: leider, Entschuldigung, aber …",
      "Fare una richiesta precisa con il Konjunktiv II",
      "Reagire alla proposta della reception",
    ],
    dialogue: [
      { s: "Tu", you: true, de: "Guten Abend. Ich habe leider ein Problem mit meinem Zimmer, Nummer 312.", it: "Buonasera. Purtroppo ho un problema con la mia camera, numero 312." },
      { s: "Rezeptionist", de: "Oh, das tut mir leid. Was ist denn los?", it: "Oh, mi dispiace. Cosa succede?" },
      { s: "Tu", you: true, de: "Die Heizung funktioniert nicht, und es ist sehr kalt im Zimmer. Außerdem ist es wegen der Straße sehr laut.", it: "Il riscaldamento non funziona e in camera fa molto freddo. Inoltre è molto rumoroso a causa della strada." },
      { s: "Rezeptionist", de: "Ich schicke sofort den Techniker.", it: "Le mando subito il tecnico." },
      { s: "Tu", you: true, de: "Das ist nett, aber ich muss morgen früh aufstehen. Wäre es möglich, ein anderes Zimmer zu bekommen? Am liebsten ein ruhiges.", it: "È gentile, ma domani devo alzarmi presto. Sarebbe possibile avere un'altra camera? Possibilmente tranquilla." },
      { s: "Rezeptionist", de: "Einen Moment, ich schaue nach. … Ja, ich habe ein Zimmer zum Innenhof, im vierten Stock.", it: "Un momento, controllo. … Sì, ho una camera sul cortile interno, al quarto piano." },
      { s: "Tu", you: true, de: "Das wäre super. Und könnten Sie mir beim Gepäck helfen?", it: "Sarebbe ottimo. E potrebbe aiutarmi con il bagaglio?" },
      { s: "Rezeptionist", de: "Selbstverständlich. Als Entschuldigung ist das Frühstück morgen für Sie kostenlos.", it: "Certamente. Per scusarci, domani la colazione per Lei è gratuita." },
      { s: "Tu", you: true, de: "Vielen Dank, das ist sehr freundlich.", it: "Grazie mille, è molto gentile." },
    ],
    phrases: [
      { de: "Ich habe leider ein Problem mit …", it: "Purtroppo ho un problema con …", note: "mit + dativo: mit meinem Zimmer." },
      { de: "… funktioniert nicht / ist kaputt.", it: "… non funziona / è rotto." },
      { de: "Es ist zu laut / zu kalt / schmutzig.", it: "È troppo rumoroso / freddo / sporco." },
      { de: "Wäre es möglich, …?", it: "Sarebbe possibile …?", note: "+ zu + infinito in fondo." },
      { de: "Könnten Sie bitte …?", it: "Potrebbe per favore …?" },
      { de: "Ich hätte gern ein anderes Zimmer.", it: "Vorrei un'altra camera." },
      { de: "Was ist denn los?", it: "Cosa succede?" },
      { de: "Das tut mir leid.", it: "Mi dispiace." },
      { de: "Selbstverständlich.", it: "Certamente / Naturalmente." },
    ],
    pitfalls: [
      { wrong: "Die Heizung geht nicht.", right: "Die Heizung funktioniert nicht.", why: "«geht nicht» si sente nel parlato, ma «funktioniert nicht» è più chiaro e preciso in un reclamo." },
      { wrong: "Ich will ein anderes Zimmer!", right: "Wäre es möglich, ein anderes Zimmer zu bekommen?", why: "Fermezza sì, ma la richiesta al Konjunktiv II è più efficace: «ich will» suona come un ordine." },
      { wrong: "Ich habe ein Problem mit mein Zimmer.", right: "Ich habe ein Problem mit meinem Zimmer.", why: "mit vuole sempre il dativo: das Zimmer → meinem Zimmer." },
      { wrong: "Wäre es möglich, ein anderes Zimmer bekommen?", right: "Wäre es möglich, ein anderes Zimmer zu bekommen?", why: "Dopo «Wäre es möglich» serve zu + infinito." },
    ],
    culture: `
      In Germania un reclamo concreto e calmo viene preso sul serio: descrivi il problema con precisione (numero di camera, cosa non funziona, da quando).
      Alzare la voce è controproducente. Le aziende spesso offrono un piccolo risarcimento (Entschädigung, Gutschein) senza che lo si debba chiedere.
    `,
    exercises: [
      { p: "Ich habe ein Problem mit ___ Dusche. (la mia)", a: ["meiner"], e: "mit + dativo femminile → meiner Dusche." },
      { p: "Wäre es möglich, das Zimmer zu ___? (wechseln)", a: ["wechseln"], e: "Wäre es möglich, … zu + infinito." },
      { p: "Quale frase è un reclamo «alla tedesca» (fermo ma cortese)?", a: ["Entschuldigung, aber das Zimmer ist leider sehr laut. Könnten Sie mir ein anderes geben?"], c: ["Entschuldigung, aber das Zimmer ist leider sehr laut. Könnten Sie mir ein anderes geben?", "Das Zimmer ist eine Katastrophe!", "Ich bezahle nicht für dieses Zimmer."], e: "Fatto concreto + leider + richiesta al Konjunktiv II.", w: { "Das Zimmer ist eine Katastrophe!": "Generico ed emotivo: non dice cosa non va.", "Ich bezahle nicht für dieses Zimmer.": "Minaccia: crea conflitto prima di cercare una soluzione." } },
      { p: "Die Lampe ist ___. (rotta)", a: ["kaputt"], e: "kaputt = rotto, guasto." },
      { p: "Il receptionist dice «Was ist denn los?». Cosa chiede?", a: ["cosa succede"], c: ["cosa succede", "dove sei", "quanto costa"], e: "Was ist los? = cosa succede?", w: { "dove sei": "Sarebbe «Wo sind Sie?».", "quanto costa": "Sarebbe «Was kostet das?»." } },
      { p: "Traduci: «Il riscaldamento non funziona.»", a: ["Die Heizung funktioniert nicht"], e: "die Heizung → «Die Heizung funktioniert nicht.»" },
    ],
    words: ["Heizung", "funktionieren", "kaputt", "laut", "ruhig", "Zimmer", "Problem", "kalt", "Gepäck", "kostenlos"],
  },

  {
    title: "Al telefono: prenotare e spostare un appuntamento",
    place: "Am Telefon",
    register: "Sie",
    intro: `
      Telefonare in una lingua straniera è difficile perché non si vedono gesti e labbra. In questa scena prenoti un tavolo per una cena di gruppo e poi richiami per spostarlo.
      Impari le formule fisse del telefono (presentarsi, chiedere di ripetere, confermare) e come spostare o disdire.
    `,
    goals: [
      "Presentarsi al telefono e chiedere di qualcuno",
      "Chiedere di ripetere o parlare più lentamente",
      "Prenotare, spostare, disdire (reservieren, verschieben, absagen)",
      "Confermare i dati ripetendoli",
    ],
    dialogue: [
      { s: "Restaurant", de: "Gasthaus zur Post, Müller am Apparat. Guten Tag!", it: "Gasthaus zur Post, sono Müller. Buongiorno!", note: "In Germania si risponde al telefono dicendo il proprio cognome o il nome della ditta." },
      { s: "Tu", you: true, de: "Guten Tag, hier spricht Roberto Rossi. Ich möchte für Freitagabend einen Tisch für sechs Personen reservieren.", it: "Buongiorno, sono Roberto Rossi. Vorrei prenotare un tavolo per sei persone per venerdì sera." },
      { s: "Restaurant", de: "Für Freitag, den zwölften? Um wie viel Uhr?", it: "Per venerdì dodici? A che ora?" },
      { s: "Tu", you: true, de: "Entschuldigung, können Sie bitte etwas langsamer sprechen?", it: "Mi scusi, può parlare un po' più lentamente, per favore?" },
      { s: "Restaurant", de: "Natürlich. Für Freitag, den zwölften. Um wie viel Uhr möchten Sie kommen?", it: "Certo. Per venerdì dodici. A che ora volete venire?" },
      { s: "Tu", you: true, de: "Um sieben Uhr, bitte.", it: "Alle sette, per favore." },
      { s: "Restaurant", de: "Das geht. Auf welchen Namen?", it: "Si può fare. A che nome?" },
      { s: "Tu", you: true, de: "Auf den Namen Rossi. Also: Freitag, zwölfter, um neunzehn Uhr, sechs Personen. Richtig?", it: "A nome Rossi. Quindi: venerdì dodici, alle diciannove, sei persone. Giusto?" },
      { s: "Restaurant", de: "Ganz genau. Bis Freitag!", it: "Esattamente. A venerdì!" },
      { s: "Tu", you: true, de: "Guten Tag, hier ist noch einmal Rossi. Ich habe für Freitag reserviert. Könnten wir die Reservierung auf Samstag verschieben?", it: "Buongiorno, sono di nuovo Rossi. Ho prenotato per venerdì. Potremmo spostare la prenotazione a sabato?", note: "Due giorni dopo richiami." },
      { s: "Restaurant", de: "Samstag um sieben ist leider schon voll. Um acht hätte ich noch einen Tisch.", it: "Sabato alle sette purtroppo è già pieno. Alle otto avrei ancora un tavolo." },
      { s: "Tu", you: true, de: "Um acht passt auch. Vielen Dank und auf Wiederhören!", it: "Anche alle otto va bene. Grazie mille e arrivederci!", note: "Al telefono si dice «Auf Wiederhören» (riascoltarsi), non «Wiedersehen»." },
    ],
    phrases: [
      { de: "Hier spricht … / Hier ist …", it: "Sono … (al telefono)" },
      { de: "Könnte ich bitte mit Frau / Herrn … sprechen?", it: "Potrei parlare con la signora / il signor …?" },
      { de: "Können Sie das bitte wiederholen?", it: "Può ripetere, per favore?" },
      { de: "Können Sie bitte etwas langsamer sprechen?", it: "Può parlare un po' più lentamente?" },
      { de: "Wie bitte?", it: "Come, scusi?", note: "Per chiedere di ripetere: mai «Was?», che è scortese." },
      { de: "Ich möchte … reservieren / verschieben / absagen.", it: "Vorrei prenotare / spostare / disdire …" },
      { de: "Auf welchen Namen? – Auf den Namen …", it: "A che nome? – A nome …" },
      { de: "Also: … Richtig?", it: "Quindi: … Giusto? (per confermare)" },
      { de: "Auf Wiederhören!", it: "Arrivederci! (al telefono)" },
    ],
    pitfalls: [
      { wrong: "Pronto? → Pronto!", right: "[Cognome] / Hallo?", why: "In Germania si risponde con il proprio cognome (in ufficio con il nome della ditta). «Hallo?» va bene per il cellulare privato." },
      { wrong: "Was?", right: "Wie bitte?", why: "«Was?» per far ripetere suona maleducato. Si dice «Wie bitte?»." },
      { wrong: "Auf Wiedersehen (al telefono)", right: "Auf Wiederhören", why: "Al telefono non ci si «rivede», ci si «risente»: Auf Wiederhören." },
      { wrong: "Ich möchte die Reservierung auf Samstag schieben.", right: "… auf Samstag verschieben.", why: "Spostare un appuntamento = verschieben (inseparabile: ich verschiebe, verschoben)." },
    ],
    culture: `
      Al telefono i tedeschi vanno subito al punto: dopo la presentazione si dice il motivo della chiamata, senza lunghi preamboli.
      Ripetere i dati per conferma (data, ora, numero di persone) è normale e apprezzato.
    `,
    exercises: [
      { p: "Rispondi al telefono in ufficio: «Firma Siemens, ___ am Apparat.»", a: ["Rossi"], h: "il tuo cognome", e: "Si risponde con il cognome: «Rossi am Apparat»." },
      { p: "Non hai capito. Cosa dici?", a: ["Wie bitte?"], c: ["Wie bitte?", "Was?", "Nochmal!"], e: "«Wie bitte?» è il modo cortese.", w: { "Was?": "Suona brusco e maleducato.", "Nochmal!": "Imperativo secco: meglio «Können Sie das bitte wiederholen?»." } },
      { p: "Ich möchte den Termin auf Montag ___. (spostare)", a: ["verschieben"], e: "spostare = verschieben." },
      { p: "Ich muss den Termin leider ___. (disdire)", a: ["absagen"], e: "disdire = absagen (separabile: ich sage ab)." },
      { p: "Come saluti alla fine di una telefonata?", a: ["Auf Wiederhören!"], c: ["Auf Wiederhören!", "Auf Wiedersehen!", "Gute Nacht!"], e: "Al telefono: Auf Wiederhören.", w: { "Auf Wiedersehen!": "Si usa quando ci si vede di persona.", "Gute Nacht!": "Solo prima di andare a dormire." } },
      { p: "Traduci: «Può parlare più lentamente, per favore?»", a: ["Können Sie bitte langsamer sprechen", "Können Sie bitte etwas langsamer sprechen", "Könnten Sie bitte langsamer sprechen", "Könnten Sie bitte etwas langsamer sprechen"], e: "«Können Sie bitte (etwas) langsamer sprechen?»" },
    ],
    words: ["Telefon", "anrufen", "reservieren", "verschieben", "absagen", "wiederholen", "langsam", "Termin", "Name"],
  },
];
