// Situazioni A1. Ogni scena:
//   title, place, register, intro, goals[], culture,
//   dialogue: [{ s: chi parla, you?: true se è la tua battuta, de, it, note? }],
//   phrases:  [{ de, it, note? }]          frasi utili da imparare a memoria
//   pitfalls: [{ wrong, right, why }]      errori tipici degli italiani
//   exercises: [{ p, a, c?, h?, e, w? }]   w = perché ogni scelta sbagliata è sbagliata
//   words: parole del Lessico usate nella scena

export default [
  {
    title: "Al bar: ordinare un caffè e pagare",
    place: "Im Café",
    register: "Sie",
    intro: `
      Sei in un caffè nel centro di Monaco. Il cameriere viene al tavolo: in Germania di solito non si ordina al banco come in Italia, ma ci si siede e si aspetta.
      In questa scena impari la formula più naturale per ordinare («Ich hätte gern …»), come chiedere il conto e come si paga, compresa la mancia, che in Germania si dice a voce.
    `,
    goals: [
      "Salutare e rispondere al saluto bavarese «Grüß Gott»",
      "Ordinare con «Ich hätte gern …» e «Ich nehme …»",
      "Chiedere il conto e dire se si paga in contanti o con la carta",
      "Lasciare la mancia nel modo tedesco: dicendo la cifra totale",
    ],
    dialogue: [
      { s: "Kellner", de: "Grüß Gott! Was darf es sein?", it: "Buongiorno! Cosa desidera?" },
      { s: "Tu", you: true, de: "Grüß Gott! Ich hätte gern einen Cappuccino, bitte.", it: "Buongiorno! Vorrei un cappuccino, per favore." },
      { s: "Kellner", de: "Gern. Möchten Sie auch etwas essen?", it: "Volentieri. Desidera anche mangiare qualcosa?" },
      { s: "Tu", you: true, de: "Ja, ich nehme ein Stück Apfelkuchen.", it: "Sì, prendo una fetta di torta di mele.", note: "«ein Stück» = una fetta, un pezzo: das Stück, neutro." },
      { s: "Kellner", de: "Mit Sahne?", it: "Con la panna?" },
      { s: "Tu", you: true, de: "Nein, ohne Sahne, danke.", it: "No, senza panna, grazie." },
      { s: "Kellner", de: "Kommt sofort.", it: "Arriva subito." },
      { s: "Tu", you: true, de: "Entschuldigung, ich möchte bitte zahlen.", it: "Scusi, vorrei pagare, per favore.", note: "Dopo un po' si chiama il cameriere: «Entschuldigung!» oppure «Zahlen, bitte!»." },
      { s: "Kellner", de: "Das macht sieben Euro achtzig.", it: "Fanno sette euro e ottanta." },
      { s: "Tu", you: true, de: "Machen Sie neun Euro, bitte. Ich zahle mit Karte.", it: "Faccia nove euro, per favore. Pago con la carta.", note: "Così lasci 1,20 € di mancia: dici la cifra totale che vuoi pagare." },
      { s: "Kellner", de: "Vielen Dank! Schönen Tag noch!", it: "Grazie mille! Buona giornata!" },
      { s: "Tu", you: true, de: "Danke, Ihnen auch! Auf Wiedersehen!", it: "Grazie, anche a Lei! Arrivederci!" },
    ],
    phrases: [
      { de: "Was darf es sein?", it: "Cosa desidera?", note: "Domanda tipica di camerieri e commessi. Si risponde con «Ich hätte gern …»." },
      { de: "Ich hätte gern …", it: "Vorrei …", note: "La formula più naturale e gentile. Letteralmente «avrei volentieri». Segue l'accusativo: einen Kaffee, eine Cola, ein Wasser." },
      { de: "Ich nehme …", it: "Prendo …", note: "Altrettanto comune, neutra. Anche questa vuole l'accusativo." },
      { de: "Ich möchte …", it: "Vorrei …", note: "Va bene, un po' meno idiomatico di «ich hätte gern» quando si ordina." },
      { de: "Noch einen Kaffee, bitte.", it: "Un altro caffè, per favore.", note: "«noch ein(en)» = un altro." },
      { de: "Zahlen, bitte! / Die Rechnung, bitte!", it: "Il conto, per favore!" },
      { de: "Zusammen oder getrennt?", it: "Insieme o separati?", note: "Il cameriere chiede se pagate un conto unico o ognuno il suo. In Germania pagare separatamente è normalissimo." },
      { de: "Das macht … Euro.", it: "Fanno … euro." },
      { de: "Machen Sie … Euro. / Stimmt so.", it: "Faccia … euro. / Va bene così (tenga il resto).", note: "Il modo tedesco di lasciare la mancia. «Stimmt so» si usa quando lasci il resto di una banconota." },
      { de: "Bar oder mit Karte?", it: "In contanti o con la carta?" },
      { de: "Schönen Tag noch! – Danke, Ihnen auch!", it: "Buona giornata! – Grazie, anche a Lei!", note: "Con il du: «Dir auch!»." },
    ],
    pitfalls: [
      { wrong: "Ich will einen Kaffee.", right: "Ich hätte gern einen Kaffee.", why: "«Ich will» (voglio) al bar suona brusco, come un ordine. Si usa il Konjunktiv II di cortesia: hätte gern, möchte." },
      { wrong: "Ich hätte gern ein Cappuccino.", right: "Ich hätte gern einen Cappuccino.", why: "der Cappuccino è maschile e dopo «hätte gern» serve l'accusativo: einen. Femminile e neutro non cambiano (eine Cola, ein Wasser)." },
      { wrong: "Ein Kaffee, prego.", right: "Einen Kaffee, bitte.", why: "«bitte» vale sia «per favore» sia «prego». Inoltre la frase sottintende «ich hätte gern», quindi accusativo: einen." },
      { wrong: "Lascio la mancia sul tavolo senza dire niente.", right: "Machen Sie neun Euro, bitte. / Stimmt so.", why: "In Germania la mancia si dà al momento del pagamento, dicendo la cifra totale. Lasciare monete sul tavolo è insolito." },
      { wrong: "Il conto, per favore! → «Das Konto, bitte!»", right: "Die Rechnung, bitte!", why: "Falso amico: das Konto è il conto in banca. Il conto al ristorante è die Rechnung." },
    ],
    culture: `
      In Baviera e in Austria al posto di «Guten Tag» si dice spesso **«Grüß Gott»**, anche nei negozi e al bar. Rispondere allo stesso modo è cortese e apprezzato.
      La mancia (das Trinkgeld) è di solito tra il 5 e il 10 per cento: si arrotonda dicendo la cifra («Machen Sie neun Euro») o, se si paga in contanti, «Stimmt so» per lasciare il resto.
      Il caffè «normale» (ein Kaffee) è un caffè lungo filtrato. Per un espresso si chiede «einen Espresso».
    `,
    exercises: [
      { p: "Il cameriere chiede «Was darf es sein?». Cosa rispondi?", a: ["Ich hätte gern einen Tee, bitte."], c: ["Ich hätte gern einen Tee, bitte.", "Ich will Tee.", "Ein Tee, prego.", "Ich bin einen Tee."], e: "«Ich hätte gern einen Tee, bitte»: formula cortese + accusativo maschile (der Tee → einen Tee).", w: { "Ich will Tee.": "Grammaticalmente corretto, ma «ich will» al bar suona brusco.", "Ein Tee, prego.": "«prego» non è tedesco (si dice bitte) e serve l'accusativo: einen Tee.", "Ich bin einen Tee.": "«Ich bin» significa «io sono»: non ha senso qui." } },
      { p: "Ich hätte gern ___ Wasser. (un, das Wasser)", a: ["ein"], h: "das Wasser è neutro", e: "Neutro all'accusativo: ein (uguale al nominativo)." },
      { p: "Ich nehme ___ Cola. (una, die Cola)", a: ["eine"], e: "Femminile all'accusativo: eine (uguale al nominativo)." },
      { p: "Ich nehme ___ Espresso. (un, der Espresso)", a: ["einen"], e: "Maschile all'accusativo: einen. È l'unico genere che cambia." },
      { p: "Vuoi pagare. Come chiami il cameriere?", a: ["Entschuldigung, ich möchte bitte zahlen."], c: ["Entschuldigung, ich möchte bitte zahlen.", "Das Konto, bitte!", "Ich will bezahlen jetzt.", "Hallo, Rechnung!"], e: "«Entschuldigung, ich möchte bitte zahlen» è cortese e naturale. Va bene anche «Zahlen, bitte!».", w: { "Das Konto, bitte!": "Falso amico: das Konto è il conto bancario. Si dice die Rechnung.", "Ich will bezahlen jetzt.": "Brusco («voglio») e con l'ordine sbagliato: l'infinito va in fondo (Ich will jetzt bezahlen).", "Hallo, Rechnung!": "Troppo brusco e senza «bitte»: suona maleducato." } },
      { p: "Il conto è 7,80 €. Vuoi pagare 9 € in tutto. Completa: «___ Sie neun Euro, bitte.»", a: ["Machen"], e: "«Machen Sie neun Euro» = faccia nove euro: è il modo standard per includere la mancia." },
      { p: "Il cameriere chiede «Zusammen oder getrennt?». Cosa significa?", a: ["Pagate insieme o separatamente?"], c: ["Pagate insieme o separatamente?", "Volete sedervi insieme?", "Mangiate insieme o da soli?"], e: "zusammen = insieme, getrennt = separato: si riferisce al conto.", w: { "Volete sedervi insieme?": "La domanda arriva al momento del conto, non quando vi sedete.", "Mangiate insieme o da soli?": "No: «getrennt zahlen» = pagare ognuno il suo." } },
      { p: "Il cameriere dice «Schönen Tag noch!». Rispondi: «Danke, ___ auch!»", a: ["Ihnen"], h: "dativo di Sie", e: "«Ihnen auch» = anche a Lei (dativo della forma di cortesia). Con un amico: «Dir auch!»." },
      { p: "Traduci: «Un altro caffè, per favore.»", a: ["Noch einen Kaffee, bitte", "Noch einen Kaffee bitte"], h: "un altro = noch ein…", e: "«Noch einen Kaffee, bitte.»: noch + accusativo maschile." },
    ],
    words: ["Kaffee", "Tee", "Kuchen", "Sahne", "Rechnung", "Karte", "Wasser", "bezahlen", "zahlen", "bitte", "danke", "Entschuldigung", "Grüß Gott", "Trinkgeld"],
  },

  {
    title: "In panetteria: Brezen, Semmeln e quantità",
    place: "In der Bäckerei",
    register: "Sie",
    intro: `
      La mattina i tedeschi comprano il pane fresco in panetteria. Al banco la commessa chiede cosa desideri e alla fine «Sonst noch etwas?» (nient'altro?).
      In questa scena impari a chiedere quantità (zwei, ein halbes, ein Stück), a indicare quello che vuoi («das da», «davon») e le parole bavaresi del pane che sentirai a Monaco.
    `,
    goals: [
      "Chiedere quantità: zwei Semmeln, ein Stück, ein halbes Brot",
      "Indicare le cose: «das da», «davon», «die hier»",
      "Rispondere a «Sonst noch etwas?»",
      "Riconoscere le parole bavaresi: Semmel, Breze(n)",
    ],
    dialogue: [
      { s: "Verkäuferin", de: "Grüß Gott, was darf's sein?", it: "Buongiorno, cosa desidera?" },
      { s: "Tu", you: true, de: "Grüß Gott! Ich hätte gern zwei Brezen und vier Semmeln.", it: "Buongiorno! Vorrei due brezel e quattro panini." },
      { s: "Verkäuferin", de: "Normale Semmeln oder Vollkornsemmeln?", it: "Panini normali o integrali?" },
      { s: "Tu", you: true, de: "Normale, bitte. Und was ist das da?", it: "Normali, per favore. E quello lì cos'è?" },
      { s: "Verkäuferin", de: "Das ist ein Bauernbrot. Möchten Sie ein ganzes oder ein halbes?", it: "È un pane contadino. Lo vuole intero o mezzo?" },
      { s: "Tu", you: true, de: "Ein halbes, bitte. Ist es geschnitten?", it: "Mezzo, per favore. È affettato?" },
      { s: "Verkäuferin", de: "Ich kann es Ihnen schneiden. Sonst noch etwas?", it: "Glielo posso affettare. Nient'altro?" },
      { s: "Tu", you: true, de: "Ja, noch zwei Stück von dem Apfelstrudel da. Das ist alles.", it: "Sì, ancora due fette di quello strudel di mele. È tutto." },
      { s: "Verkäuferin", de: "Zum Mitnehmen oder zum Hieressen?", it: "Da portare via o da mangiare qui?" },
      { s: "Tu", you: true, de: "Zum Mitnehmen, bitte.", it: "Da portare via, per favore." },
      { s: "Verkäuferin", de: "Das macht zusammen elf Euro zwanzig.", it: "In tutto fanno undici euro e venti." },
      { s: "Tu", you: true, de: "Hier, bitte. Stimmt so.", it: "Ecco a Lei. Va bene così.", note: "Dai 11,50 € e lasci il resto." },
    ],
    phrases: [
      { de: "Was darf's sein?", it: "Cosa desidera?", note: "Forma parlata di «Was darf es sein?»." },
      { de: "Ich hätte gern zwei …", it: "Vorrei due …", note: "Dopo un numero il nome va al plurale: zwei Brezen, vier Semmeln." },
      { de: "ein ganzes / ein halbes Brot", it: "un pane intero / mezzo", note: "Aggettivo dopo «ein» al neutro: -es." },
      { de: "Was ist das da?", it: "Cos'è quello lì?", note: "«da» indica una cosa che si vede." },
      { de: "Davon zwei, bitte.", it: "Due di quelli, per favore.", note: "«davon» = di quelli/di questo." },
      { de: "Sonst noch etwas? – Nein, danke, das ist alles.", it: "Nient'altro? – No, grazie, è tutto." },
      { de: "Zum Mitnehmen oder zum Hieressen?", it: "Da portare via o da mangiare qui?" },
      { de: "Können Sie es mir schneiden?", it: "Me lo può affettare?" },
      { de: "Stimmt so.", it: "Va bene così (tenga il resto)." },
    ],
    pitfalls: [
      { wrong: "Ich hätte gern zwei Breze.", right: "Ich hätte gern zwei Brezen.", why: "Dopo un numero maggiore di uno serve il plurale. Il plurale di die Breze è die Brezen." },
      { wrong: "un pezzo di torta → ein Stück von Kuchen", right: "ein Stück Kuchen", why: "Con le misure (Stück, Glas, Tasse, Kilo, Flasche) il tedesco non usa «di»: ein Glas Wasser, ein Kilo Äpfel." },
      { wrong: "zwei Stücke Kuchen", right: "zwei Stück Kuchen", why: "Come unità di misura «Stück» resta al singolare: zwei Stück, drei Stück. Lo stesso per Kilo e Glas («zwei Glas Wein»)." },
      { wrong: "Das ist tutto.", right: "Das ist alles.", why: "«tutto» si dice alles. Attenzione anche a «alle» (tutti, plurale)." },
    ],
    culture: `
      In Baviera il panino si chiama **die Semmel** (al nord: das Brötchen) e il brezel **die Breze** o «Brezn» (al nord: die Brezel).
      Le panetterie aprono molto presto, spesso già alle 6, e la domenica mattina molte sono aperte per qualche ora.
      «Ein Stück» di torta è una fetta. Alle 15 molti tedeschi fanno «Kaffee und Kuchen»: caffè e torta del pomeriggio.
    `,
    exercises: [
      { p: "Ich hätte gern drei ___. (Semmel, plurale)", a: ["Semmeln"], e: "die Semmel → plurale die Semmeln (femminile → -n)." },
      { p: "Ich hätte gern ein ___ Brot. (mezzo)", a: ["halbes"], e: "Dopo ein, al neutro accusativo, l'aggettivo prende -es: ein halbes Brot." },
      { p: "La commessa chiede «Sonst noch etwas?». Hai finito. Cosa rispondi?", a: ["Nein, danke, das ist alles."], c: ["Nein, danke, das ist alles.", "Ja, das ist alles.", "Nein, nichts mehr Sonst.", "Doch, alles."], e: "«Nein, danke, das ist alles» = no grazie, è tutto.", w: { "Ja, das ist alles.": "«Ja» qui risponderebbe «sì, voglio altro», contraddicendo «è tutto». Si dice «Nein, danke».", "Nein, nichts mehr Sonst.": "«Sonst» non si ripete così. Si può dire «Nein, danke, nichts mehr».", "Doch, alles.": "«Doch» contraddice una domanda negativa: qui non ha senso." } },
      { p: "Traduci: «un bicchiere d'acqua»", a: ["ein Glas Wasser"], h: "senza «di»", e: "Con le misure non si usa preposizione: ein Glas Wasser." },
      { p: "Vorrei due fette di torta: «Ich hätte gern zwei ___ Kuchen.»", a: ["Stück"], e: "Come misura, Stück resta singolare: zwei Stück Kuchen." },
      { p: "«Zum Mitnehmen» significa…", a: ["da portare via"], c: ["da portare via", "da mangiare qui", "insieme"], e: "mitnehmen = portare con sé. Il contrario è «zum Hieressen».", w: { "da mangiare qui": "Questo è «zum Hieressen».", "insieme": "«insieme» è zusammen." } },
      { p: "Indichi un dolce: «Was ist ___ da?»", a: ["das"], e: "«Was ist das da?» = cos'è quello lì?" },
      { p: "Come si chiama il panino a Monaco?", a: ["die Semmel"], c: ["die Semmel", "das Brötchen", "die Brezel"], e: "In Baviera e Austria si dice die Semmel. «Das Brötchen» è la parola del nord, ma la capiscono tutti.", w: { "das Brötchen": "Si capisce, ma è la parola del nord e del tedesco standard: a Monaco sentirai «Semmel».", "die Brezel": "È il brezel (a Monaco: die Breze), non il panino." } },
    ],
    words: ["Brot", "Brötchen", "Breze", "Kuchen", "Stück", "Bäckerei", "schneiden", "mitbringen"],
  },

  {
    title: "Presentarsi e conoscere qualcuno",
    place: "Beim Kennenlernen",
    register: "du e Sie",
    intro: `
      Sei a una serata di un corso di lingua a Monaco e conosci Lena, una ragazza tedesca. Tra giovani e in contesti informali si passa subito al **du**. Poi incontri il suo professore, e con lui si usa il **Sie**.
      Impari a presentarti, a chiedere e dire provenienza, lavoro e da quanto tempo studi tedesco, e a capire quando usare du e quando Sie.
    `,
    goals: [
      "Presentarsi: nome, provenienza, lavoro",
      "Fare domande personali semplici con du e con Sie",
      "Usare «seit» per dire da quanto tempo fai qualcosa",
      "Capire quando si passa dal Sie al du",
    ],
    dialogue: [
      { s: "Lena", de: "Hallo! Ich bin Lena. Und wie heißt du?", it: "Ciao! Sono Lena. E tu come ti chiami?" },
      { s: "Tu", you: true, de: "Hallo Lena, ich heiße Roberto. Freut mich!", it: "Ciao Lena, mi chiamo Roberto. Piacere!" },
      { s: "Lena", de: "Freut mich auch! Woher kommst du?", it: "Piacere mio! Di dove sei?" },
      { s: "Tu", you: true, de: "Ich komme aus Italien, aus Mailand. Und du?", it: "Vengo dall'Italia, da Milano. E tu?" },
      { s: "Lena", de: "Ich bin aus Hamburg, aber ich wohne seit drei Jahren in München. Was machst du beruflich?", it: "Sono di Amburgo, ma abito a Monaco da tre anni. Che lavoro fai?" },
      { s: "Tu", you: true, de: "Ich arbeite im Büro, bei einer Firma in Mailand. Und ich lerne Deutsch.", it: "Lavoro in ufficio, in un'azienda a Milano. E studio tedesco." },
      { s: "Lena", de: "Du sprichst schon sehr gut! Wie lange lernst du schon Deutsch?", it: "Parli già molto bene! Da quanto tempo studi tedesco?" },
      { s: "Tu", you: true, de: "Danke! Ich lerne seit einem Jahr. Aber ich mache noch viele Fehler.", it: "Grazie! Studio da un anno. Ma faccio ancora molti errori." },
      { s: "Lena", de: "Das ist normal. Oh, das ist Herr Becker, mein Lehrer. Herr Becker, das ist Roberto.", it: "È normale. Oh, quello è il signor Becker, il mio insegnante. Signor Becker, questo è Roberto." },
      { s: "Tu", you: true, de: "Guten Abend, Herr Becker. Freut mich, Sie kennenzulernen.", it: "Buonasera, signor Becker. Piacere di conoscerla.", note: "Con un insegnante, una persona più anziana o in un contesto formale si usa il Sie." },
      { s: "Herr Becker", de: "Freut mich auch. Sind Sie zum ersten Mal in München?", it: "Piacere mio. È la prima volta che viene a Monaco?" },
      { s: "Tu", you: true, de: "Ja, zum ersten Mal. Die Stadt gefällt mir sehr gut!", it: "Sì, è la prima volta. La città mi piace moltissimo!" },
    ],
    phrases: [
      { de: "Wie heißt du? / Wie heißen Sie?", it: "Come ti chiami? / Come si chiama?" },
      { de: "Ich heiße … / Ich bin … / Mein Name ist …", it: "Mi chiamo … / Sono … / Il mio nome è …", note: "«Mein Name ist» è più formale." },
      { de: "Freut mich! / Freut mich, Sie kennenzulernen.", it: "Piacere! / Piacere di conoscerla." },
      { de: "Woher kommst du? – Ich komme aus …", it: "Di dove sei? – Vengo da …", note: "Con i paesi senza articolo: aus Italien. Con l'articolo: aus der Schweiz (dativo)." },
      { de: "Wo wohnst du? – Ich wohne in …", it: "Dove abiti? – Abito a …" },
      { de: "Was machst du beruflich? / Was sind Sie von Beruf?", it: "Che lavoro fai? / Che lavoro fa?" },
      { de: "Ich bin Ingenieur / Lehrerin.", it: "Sono ingegnere / insegnante.", note: "Per le professioni il tedesco NON usa l'articolo: «Ich bin Arzt», non «ein Arzt»." },
      { de: "Ich lerne seit einem Jahr Deutsch.", it: "Studio tedesco da un anno.", note: "seit + dativo + verbo al PRESENTE." },
      { de: "Wollen wir uns duzen?", it: "Ci diamo del tu?", note: "La proposta di passare al du la fa di solito la persona più anziana o con un ruolo più alto." },
      { de: "Das ist …", it: "Questo/a è … (per presentare qualcuno)" },
    ],
    pitfalls: [
      { wrong: "Ich bin ein Ingenieur.", right: "Ich bin Ingenieur.", why: "Con professioni, nazionalità e religione dopo «sein» non si usa l'articolo. Diversamente dall'inglese «I am an engineer»." },
      { wrong: "Ich habe 35 Jahre.", right: "Ich bin 35 Jahre alt.", why: "L'età si esprime con «sein … alt», non con «haben» (calco dall'italiano «ho 35 anni»)." },
      { wrong: "Ich lerne Deutsch da un anno → Ich habe seit einem Jahr Deutsch gelernt.", right: "Ich lerne seit einem Jahr Deutsch.", why: "Per un'azione iniziata nel passato che continua ancora, il tedesco usa il PRESENTE con seit, come l'italiano «studio da un anno»." },
      { wrong: "Wie heißt Sie?", right: "Wie heißen Sie?", why: "Il Sie di cortesia si coniuga come la 3ª persona plurale: heißen." },
      { wrong: "Ich komme von Italien.", right: "Ich komme aus Italien.", why: "Per la provenienza geografica si usa «aus». «von» indica il punto da cui si arriva («Ich komme gerade von der Arbeit»)." },
    ],
    culture: `
      **du o Sie?** Tra giovani, studenti, colleghi in molte aziende moderne, in palestra e online si usa il du. Con sconosciuti adulti, negozi, uffici, persone più anziane e superiori si usa il Sie. Nel dubbio si usa il Sie e si aspetta che l'altro proponga il du.
      Presentandosi ci si stringe la mano. Gli abbracci sono riservati agli amici.
      In Baviera tra conoscenti si sente molto «Servus!» sia come saluto sia come congedo.
    `,
    exercises: [
      { p: "Ich ___ 40 Jahre alt.", a: ["bin"], c: ["bin", "habe"], e: "L'età: sein + alt → ich bin 40 Jahre alt.", w: { "habe": "Calco dall'italiano «ho 40 anni»: in tedesco si usa sein." } },
      { p: "Sie ist ___ Ärztin. (scegli; «–» = nessun articolo)", a: ["–"], c: ["–", "eine", "die"], e: "Con le professioni dopo sein non si mette l'articolo: «Sie ist Ärztin».", w: { "eine": "Errore tipico (dall'inglese «a doctor»): con le professioni l'articolo si omette.", "die": "L'articolo determinativo qui significherebbe «è la dottoressa» (una precisa)." } },
      { p: "Ich wohne ___ zwei Jahren in Mailand.", a: ["seit"], c: ["seit", "vor", "für"], e: "Azione iniziata nel passato che continua → seit + dativo (zwei Jahren).", w: { "vor": "«vor zwei Jahren» = due anni fa (un momento preciso del passato).", "für": "«für zwei Jahre» = per (una durata decisa), di solito nel futuro." } },
      { p: "Ich komme ___ Italien.", a: ["aus"], c: ["aus", "von", "nach"], e: "Provenienza geografica → aus.", w: { "von": "«von» indica il punto di partenza di uno spostamento, non l'origine.", "nach": "«nach Italien» = verso l'Italia (moto a luogo)." } },
      { p: "Incontri il direttore di Lena (60 anni). Come lo saluti?", a: ["Guten Tag, freut mich, Sie kennenzulernen."], c: ["Guten Tag, freut mich, Sie kennenzulernen.", "Hallo, freut mich, dich kennenzulernen.", "Servus, wie geht's dir?"], e: "Persona adulta, contesto formale, prima conoscenza → Sie.", w: { "Hallo, freut mich, dich kennenzulernen.": "«dich» è del du: con un direttore sconosciuto è troppo confidenziale.", "Servus, wie geht's dir?": "Saluto da amici o conoscenti stretti, e con il du." } },
      { p: "Trasforma al Sie: «Woher kommst du?» → «Woher ___ Sie?»", a: ["kommen"], e: "Sie si coniuga come la 3ª plurale: kommen." },
      { p: "Traduci: «Che lavoro fai?»", a: ["Was machst du beruflich", "Was bist du von Beruf"], e: "«Was machst du beruflich?» oppure «Was bist du von Beruf?»." },
      { p: "Lena dice «Du sprichst sehr gut Deutsch!». Rispondi in modo naturale e modesto.", a: ["Danke! Aber ich mache noch viele Fehler."], c: ["Danke! Aber ich mache noch viele Fehler.", "Ja, ich weiß.", "Bitte!"], e: "Ringraziare e minimizzare è la risposta naturale.", w: { "Ja, ich weiß.": "Grammaticalmente giusto, ma suona presuntuoso.", "Bitte!": "«Bitte» risponde a «Danke», non a un complimento." } },
    ],
    words: ["heißen", "kommen", "wohnen", "Name", "Beruf", "Freund", "Freundin", "Italiener", "Deutsch", "seit", "Lehrer"],
  },

  {
    title: "Alla reception dell'hotel: il check-in",
    place: "An der Rezeption",
    register: "Sie",
    intro: `
      Arrivi in hotel a Monaco con una prenotazione. Alla reception ti chiedono il nome, un documento e ti spiegano colazione, Wi-Fi e camera.
      Impari a dire che hai una prenotazione, a fare lo spelling del cognome e a chiedere le informazioni che servono per il soggiorno.
    `,
    goals: [
      "Dire «Ho una prenotazione a nome di …»",
      "Fare lo spelling del cognome (Buchstabieren)",
      "Chiedere colazione, Wi-Fi e check-out",
      "Capire il piano (Stock) e il percorso verso la camera",
    ],
    dialogue: [
      { s: "Rezeptionistin", de: "Guten Abend! Herzlich willkommen. Wie kann ich Ihnen helfen?", it: "Buonasera! Benvenuto. Come posso aiutarla?" },
      { s: "Tu", you: true, de: "Guten Abend! Ich habe eine Reservierung auf den Namen Rossi.", it: "Buonasera! Ho una prenotazione a nome Rossi." },
      { s: "Rezeptionistin", de: "Können Sie das bitte buchstabieren?", it: "Può fare lo spelling, per favore?" },
      { s: "Tu", you: true, de: "R – O – S – S – I.", it: "R – O – S – S – I.", note: "In tedesco: er, o, es, es, i. Vedi l'alfabeto nella pagina Pronuncia." },
      { s: "Rezeptionistin", de: "Ah ja, Herr Rossi. Ein Einzelzimmer für drei Nächte, mit Frühstück. Ihren Ausweis, bitte.", it: "Ah sì, signor Rossi. Una singola per tre notti, con colazione. Il suo documento, prego." },
      { s: "Tu", you: true, de: "Hier, bitte. Wann gibt es Frühstück?", it: "Ecco. A che ora c'è la colazione?" },
      { s: "Rezeptionistin", de: "Von halb sieben bis zehn Uhr, im Erdgeschoss.", it: "Dalle sei e mezza alle dieci, al piano terra." },
      { s: "Tu", you: true, de: "Gibt es WLAN im Zimmer?", it: "C'è il Wi-Fi in camera?", note: "Wi-Fi in tedesco si dice «WLAN» (ve-laan)." },
      { s: "Rezeptionistin", de: "Ja, das Passwort steht auf der Karte. Ihr Zimmer ist im dritten Stock, Nummer 312. Der Aufzug ist links.", it: "Sì, la password è scritta sulla tessera. La sua camera è al terzo piano, numero 312. L'ascensore è a sinistra." },
      { s: "Tu", you: true, de: "Vielen Dank. Und bis wann muss ich auschecken?", it: "Grazie mille. E entro che ora devo fare il check-out?" },
      { s: "Rezeptionistin", de: "Bis elf Uhr. Einen schönen Aufenthalt!", it: "Entro le undici. Buon soggiorno!" },
    ],
    phrases: [
      { de: "Ich habe eine Reservierung auf den Namen …", it: "Ho una prenotazione a nome di …", note: "«auf den Namen» con accusativo: der Name → den Namen (n-Deklination)." },
      { de: "Können Sie das bitte buchstabieren?", it: "Può fare lo spelling?" },
      { de: "Wann gibt es Frühstück?", it: "A che ora c'è la colazione?" },
      { de: "Gibt es WLAN? Wie ist das Passwort?", it: "C'è il Wi-Fi? Qual è la password?" },
      { de: "Bis wann muss ich auschecken?", it: "Entro che ora devo lasciare la camera?" },
      { de: "Kann ich mein Gepäck hier lassen?", it: "Posso lasciare qui il bagaglio?" },
      { de: "im Erdgeschoss / im ersten Stock", it: "al piano terra / al primo piano", note: "In Germania il piano terra è «Erdgeschoss» (EG); il «primo piano» è quello sopra, come in Italia." },
      { de: "Der Aufzug ist links / rechts / geradeaus.", it: "L'ascensore è a sinistra / a destra / dritto." },
    ],
    pitfalls: [
      { wrong: "Ich habe eine Prenotation.", right: "Ich habe eine Reservierung / eine Buchung.", why: "Prenotazione = die Reservierung (o die Buchung per viaggi e hotel)." },
      { wrong: "Gibt es Wi-Fi? (pronunciato all'inglese)", right: "Gibt es WLAN?", why: "In Germania si dice WLAN, pronunciato «ve-laan». «Wi-Fi» lo capiscono, ma non è la parola comune." },
      { wrong: "im drei Stock", right: "im dritten Stock", why: "Con i piani si usa l'ordinale declinato: im (in dem) dritten Stock." },
      { wrong: "Ich möchte checkout machen.", right: "Ich möchte auschecken.", why: "Il verbo è auschecken (separabile): ich checke aus." },
    ],
    culture: `
      Negli hotel tedeschi la colazione (Frühstück) è spesso un ricco buffet e può essere inclusa o meno nel prezzo: chiedi «Ist das Frühstück inbegriffen?».
      Per lo spelling al telefono i tedeschi usano spesso parole («A wie Anton, B wie Berta»), ma basta conoscere bene i nomi delle lettere. Attenzione a quelli che confondono gli italiani: **E** si dice «e», **I** «i», **J** «iot», **V** «fau», **W** «ve», **Z** «tset».
    `,
    exercises: [
      { p: "Ich habe eine Reservierung auf ___ Namen Rossi.", a: ["den"], h: "auf + accusativo, der Name", e: "auf den Namen: accusativo maschile; Name segue la n-Deklination." },
      { p: "Das Zimmer ist im ___ Stock. (terzo)", a: ["dritten"], e: "im (dativo) + ordinale con -en: im dritten Stock." },
      { p: "Come si chiama il Wi-Fi in Germania?", a: ["WLAN"], c: ["WLAN", "Internet-Funk", "Netz"], e: "WLAN (pronuncia «ve-laan»).", w: { "Internet-Funk": "Parola inventata: non si usa.", "Netz": "«Netz» è la rete in generale (anche il campo del cellulare: «Ich habe kein Netz»)." } },
      { p: "Come si dice «V» quando fai lo spelling?", a: ["fau"], c: ["fau", "vu", "ve"], e: "V = «fau». W invece è «ve».", w: { "vu": "È la pronuncia italiana.", "ve": "«ve» è il nome della W." } },
      { p: "Vuoi sapere entro che ora lasciare la camera: «Bis ___ muss ich auschecken?»", a: ["wann"], e: "«Bis wann?» = entro quando, fino a quando." },
      { p: "Traduci: «Posso lasciare qui il bagaglio?»", a: ["Kann ich mein Gepäck hier lassen", "Kann ich das Gepäck hier lassen", "Darf ich mein Gepäck hier lassen"], e: "«Kann ich mein Gepäck hier lassen?»: modale in 2ª posizione, infinito in fondo." },
      { p: "La receptionist dice «im Erdgeschoss». Dove?", a: ["al piano terra"], c: ["al piano terra", "al primo piano", "nel seminterrato"], e: "Erdgeschoss = piano terra (Erde = terra).", w: { "al primo piano": "Il primo piano è «der erste Stock».", "nel seminterrato": "Il seminterrato/cantina è «das Untergeschoss» o «der Keller»." } },
    ],
    words: ["Hotel", "Zimmer", "Einzelzimmer", "Frühstück", "Ausweis", "Aufzug", "Stock", "Schlüssel", "Gepäck", "Rezeption", "buchen"],
  },

  {
    title: "Comprare un biglietto della metro",
    place: "Am Fahrkartenautomaten",
    register: "Sie",
    intro: `
      A Monaco i mezzi pubblici (U-Bahn, S-Bahn, Tram, Bus) sono gestiti dalla MVG/MVV e il biglietto vale per tutti. Non ci sono tornelli: il biglietto va comprato e **convalidato** prima di salire, e i controlli sono frequenti.
      Impari a chiedere informazioni sul biglietto giusto, a capire le parole del distributore e a chiedere la direzione.
    `,
    goals: [
      "Chiedere quale biglietto serve",
      "Capire: Einzelfahrt, Tageskarte, entwerten, Zone",
      "Chiedere quale linea e in che direzione prendere",
      "Capire «umsteigen» (cambiare) e «aussteigen» (scendere)",
    ],
    dialogue: [
      { s: "Tu", you: true, de: "Entschuldigung, können Sie mir helfen? Ich möchte zum Marienplatz fahren.", it: "Scusi, mi può aiutare? Vorrei andare a Marienplatz." },
      { s: "Passantin", de: "Klar. Fahren Sie heute noch mehr?", it: "Certo. Oggi farà altri viaggi?" },
      { s: "Tu", you: true, de: "Ja, ich fahre heute noch ins Museum und zurück zum Hotel.", it: "Sì, oggi vado ancora al museo e poi torno in hotel." },
      { s: "Passantin", de: "Dann nehmen Sie am besten eine Tageskarte. Die gilt den ganzen Tag.", it: "Allora le conviene un biglietto giornaliero. Vale tutto il giorno." },
      { s: "Tu", you: true, de: "Super. Und muss ich die Karte entwerten?", it: "Ottimo. E devo convalidare il biglietto?" },
      { s: "Passantin", de: "Am Automaten gekauft ist sie schon gültig. Nur Streifenkarten müssen Sie entwerten.", it: "Se lo compra al distributore è già valido. Solo i carnet a strisce vanno convalidati." },
      { s: "Tu", you: true, de: "Welche Linie fährt zum Marienplatz?", it: "Quale linea va a Marienplatz?" },
      { s: "Passantin", de: "Die U3 Richtung Fürstenried West. Das sind nur zwei Stationen.", it: "La U3 direzione Fürstenried West. Sono solo due fermate." },
      { s: "Tu", you: true, de: "Muss ich umsteigen?", it: "Devo cambiare?" },
      { s: "Passantin", de: "Nein, Sie fahren direkt. Am Marienplatz steigen Sie aus.", it: "No, va diretto. A Marienplatz scende." },
      { s: "Tu", you: true, de: "Vielen Dank für Ihre Hilfe!", it: "Grazie mille per l'aiuto!" },
      { s: "Passantin", de: "Gern geschehen! Gute Fahrt!", it: "Di niente! Buon viaggio!" },
    ],
    phrases: [
      { de: "Ich möchte zum / zur … fahren.", it: "Vorrei andare a …", note: "zum = zu dem (maschile/neutro), zur = zu der (femminile). Con le città: nach München." },
      { de: "Welche Fahrkarte brauche ich?", it: "Che biglietto mi serve?" },
      { de: "eine Einzelfahrt / eine Tageskarte", it: "una corsa singola / un biglietto giornaliero" },
      { de: "Muss ich die Karte entwerten?", it: "Devo convalidare il biglietto?" },
      { de: "Welche Linie fährt nach / zum …?", it: "Quale linea va a …?" },
      { de: "Richtung …", it: "direzione …", note: "Sui cartelli e negli annunci: «U3 Richtung Fürstenried West»." },
      { de: "Muss ich umsteigen? – Sie steigen am … um.", it: "Devo cambiare? – Cambia a …" },
      { de: "Wo muss ich aussteigen?", it: "Dove devo scendere?" },
      { de: "Nächster Halt: …", it: "Prossima fermata: …", note: "Lo senti negli annunci a bordo." },
      { de: "Gern geschehen!", it: "Di niente! / Prego!" },
    ],
    pitfalls: [
      { wrong: "Ich gehe zum Marienplatz mit der U-Bahn.", right: "Ich fahre mit der U-Bahn zum Marienplatz.", why: "Con un mezzo di trasporto si usa «fahren», non «gehen» (che è andare a piedi). E di solito il «come» (mit der U-Bahn) viene prima del «dove»." },
      { wrong: "Ich muss die Karte validieren.", right: "Ich muss die Karte entwerten.", why: "Convalidare il biglietto = entwerten (letteralmente «svalutare»: la timbratura lo rende non riutilizzabile)." },
      { wrong: "Ich steige am Marienplatz ab.", right: "Ich steige am Marienplatz aus.", why: "Scendere da un mezzo = aussteigen. Salire = einsteigen. Cambiare = umsteigen." },
      { wrong: "Danke! – Prego!", right: "Danke! – Bitte! / Gern geschehen!", why: "Per rispondere a un ringraziamento: «Bitte», «Bitte schön», «Gern geschehen», «Gerne»." },
    ],
    culture: `
      A Monaco il sistema è a **zone** (M, 1, 2…): il centro e l'aeroporto sono in zone diverse, controlla sempre la zona del tuo biglietto.
      Senza biglietto valido la multa (das erhöhte Beförderungsentgelt) è di 60 €. I controllori (Kontrolleure) sono spesso in borghese.
      Sulle scale mobili si sta **a destra** e si lascia libera la sinistra a chi cammina.
    `,
    exercises: [
      { p: "Ich möchte ___ Hauptbahnhof fahren. (zu + der Hauptbahnhof)", a: ["zum"], e: "zu + dem → zum (dativo maschile)." },
      { p: "Ich möchte ___ Universität fahren. (zu + die Universität)", a: ["zur"], e: "zu + der → zur (dativo femminile)." },
      { p: "Vai a Marienplatz in metro. Quale verbo usi?", a: ["fahren"], c: ["fahren", "gehen", "laufen"], e: "Con un mezzo di trasporto → fahren.", w: { "gehen": "«gehen» è andare a piedi (o «andare» in senso generale, ma non con un mezzo).", "laufen": "«laufen» è camminare o correre." } },
      { p: "Am Marienplatz steigen Sie ___. (scende)", a: ["aus"], e: "aussteigen = scendere: il prefisso va in fondo." },
      { p: "In Odeonsplatz devi cambiare linea: «Ich muss am Odeonsplatz ___.»", a: ["umsteigen"], e: "Con il modale l'infinito resta unito in fondo: umsteigen." },
      { p: "Qualcuno ti ringrazia. Cosa rispondi?", a: ["Gern geschehen!"], c: ["Gern geschehen!", "Prego!", "Danke auch!"], e: "«Gern geschehen» (o «Bitte!») risponde a un grazie.", w: { "Prego!": "È italiano: in tedesco «Bitte!».", "Danke auch!": "Non si usa per rispondere a un grazie." } },
      { p: "Traduci: «Quale linea va all'aeroporto?»", a: ["Welche Linie fährt zum Flughafen"], h: "der Flughafen → zum", e: "«Welche Linie fährt zum Flughafen?»" },
      { p: "Il biglietto a strisce va «entwertet». Significa…", a: ["convalidato"], c: ["convalidato", "comprato", "restituito"], e: "entwerten = convalidare/timbrare.", w: { "comprato": "comprare = kaufen.", "restituito": "restituire = zurückgeben." } },
    ],
    words: ["U-Bahn", "S-Bahn", "Fahrkarte", "Ticket", "Haltestelle", "fahren", "umsteigen", "aussteigen", "einsteigen", "Bahnhof", "Flughafen"],
  },

  {
    title: "Chiedere e capire la strada",
    place: "Nach dem Weg fragen",
    register: "Sie",
    intro: `
      Sei in Altstadt e cerchi l'Hofbräuhaus. Fermi un passante e gli chiedi la strada.
      Le indicazioni stradali sono piene di imperativi (Gehen Sie…, Biegen Sie… ab) e di preposizioni con il dativo (an der Ampel, bis zur Kreuzung). Imparerai a capirle e a ripeterle per conferma.
    `,
    goals: [
      "Chiedere educatamente la strada",
      "Capire: geradeaus, links, rechts, an der Ampel, die zweite Straße",
      "Usare l'imperativo con Sie",
      "Confermare ripetendo le indicazioni",
    ],
    dialogue: [
      { s: "Tu", you: true, de: "Entschuldigung, wie komme ich zum Hofbräuhaus?", it: "Scusi, come arrivo all'Hofbräuhaus?" },
      { s: "Passant", de: "Zum Hofbräuhaus? Das ist nicht weit, ungefähr fünf Minuten zu Fuß.", it: "All'Hofbräuhaus? Non è lontano, circa cinque minuti a piedi." },
      { s: "Passant", de: "Gehen Sie hier geradeaus bis zur Ampel. Dann biegen Sie links ab.", it: "Vada dritto fino al semaforo. Poi giri a sinistra." },
      { s: "Tu", you: true, de: "Bis zur Ampel und dann links. Und dann?", it: "Fino al semaforo e poi a sinistra. E poi?" },
      { s: "Passant", de: "Dann nehmen Sie die zweite Straße rechts. Das Hofbräuhaus ist auf der linken Seite, gegenüber dem Café.", it: "Poi prenda la seconda strada a destra. L'Hofbräuhaus è sul lato sinistro, di fronte al bar." },
      { s: "Tu", you: true, de: "Also: geradeaus, an der Ampel links, die zweite Straße rechts. Richtig?", it: "Quindi: dritto, al semaforo a sinistra, la seconda a destra. Giusto?" },
      { s: "Passant", de: "Genau! Sie können es nicht verfehlen.", it: "Esatto! Non può sbagliare." },
      { s: "Tu", you: true, de: "Vielen Dank! Ist es auch weit bis zum Viktualienmarkt?", it: "Grazie mille! È lontano anche il Viktualienmarkt?" },
      { s: "Passant", de: "Nein, der ist ganz in der Nähe, gleich hinter dem Marienplatz.", it: "No, è vicinissimo, subito dietro Marienplatz." },
      { s: "Tu", you: true, de: "Super, danke schön!", it: "Ottimo, grazie mille!" },
    ],
    phrases: [
      { de: "Wie komme ich zum / zur …?", it: "Come arrivo a …?", note: "La formula più semplice e naturale." },
      { de: "Ist es weit? – Nein, es ist ganz nah / in der Nähe.", it: "È lontano? – No, è vicinissimo / qui vicino." },
      { de: "Gehen Sie geradeaus.", it: "Vada dritto." },
      { de: "Biegen Sie links / rechts ab.", it: "Giri a sinistra / a destra.", note: "abbiegen è separabile: il prefisso «ab» va in fondo." },
      { de: "Nehmen Sie die erste / zweite Straße links.", it: "Prenda la prima / seconda strada a sinistra." },
      { de: "bis zur Ampel / bis zur Kreuzung", it: "fino al semaforo / all'incrocio", note: "bis zu + dativo: zur (die Ampel)." },
      { de: "an der Ecke / an der Kreuzung", it: "all'angolo / all'incrocio", note: "an + dativo (stato): an der." },
      { de: "auf der linken / rechten Seite", it: "sul lato sinistro / destro" },
      { de: "gegenüber / neben / hinter / vor …", it: "di fronte a / accanto a / dietro / davanti a …", note: "Tutte con il dativo quando indicano una posizione." },
      { de: "zu Fuß / mit dem Bus", it: "a piedi / in autobus" },
    ],
    pitfalls: [
      { wrong: "Wo ist der Weg für das Hofbräuhaus?", right: "Wie komme ich zum Hofbräuhaus?", why: "La domanda naturale è «Wie komme ich zu …?». «der Weg für» è un calco." },
      { wrong: "Gehen Sie dritto.", right: "Gehen Sie geradeaus.", why: "Dritto = geradeaus. «gerade» da solo significa «proprio ora» o «diritto/pari»." },
      { wrong: "Biegen Sie an die Ampel links ab.", right: "Biegen Sie an der Ampel links ab.", why: "Il semaforo è il luogo dove giri (wo?), non la meta: an + dativo → an der Ampel." },
      { wrong: "Es ist fünf Minuten a piedi → mit den Füßen", right: "fünf Minuten zu Fuß", why: "«a piedi» = zu Fuß (espressione fissa, singolare)." },
    ],
    culture: `
      Molti monacensi indicano la strada con i punti di riferimento più famosi: Marienplatz, Stachus (= Karlsplatz), Odeonsplatz, Sendlinger Tor, Isartor.
      «Sie können es nicht verfehlen» = non può sbagliare: frase tipica alla fine delle indicazioni.
    `,
    exercises: [
      { p: "Wie komme ich ___ Bahnhof? (zu + der Bahnhof)", a: ["zum"], e: "zu + dem → zum." },
      { p: "Gehen Sie bis ___ Kreuzung. (bis zu + die Kreuzung)", a: ["zur"], e: "bis zu + der → bis zur." },
      { p: "Biegen Sie an ___ Ampel rechts ab.", a: ["der"], c: ["der", "die", "den"], e: "an + dativo (stato in luogo): die Ampel → an der Ampel.", w: { "die": "«an die Ampel» indicherebbe movimento verso il semaforo (accusativo).", "den": "Ampel è femminile: «den» è maschile accusativo o dativo plurale." } },
      { p: "Imperativo con Sie: «___ Sie die zweite Straße links!» (nehmen)", a: ["Nehmen"], e: "Imperativo Sie = infinito + Sie: Nehmen Sie …!" },
      { p: "Completa il separabile: «Biegen Sie hier links ___!»", a: ["ab"], e: "abbiegen: il prefisso ab va in fondo." },
      { p: "«Das Café ist gegenüber dem Museum.» Dove si trova il bar?", a: ["di fronte al museo"], c: ["di fronte al museo", "dietro il museo", "dentro il museo"], e: "gegenüber = di fronte a (+ dativo).", w: { "dietro il museo": "dietro = hinter dem Museum.", "dentro il museo": "dentro = im Museum." } },
      { p: "Traduci: «È lontano?»", a: ["Ist es weit", "Ist das weit"], e: "«Ist es weit?»" },
      { p: "Ripeti per conferma: dritto, al semaforo a sinistra. «Also: ___, an der Ampel links.»", a: ["geradeaus"], e: "dritto = geradeaus." },
    ],
    words: ["Weg", "Straße", "Ampel", "Ecke", "Kreuzung", "links", "rechts", "geradeaus", "abbiegen", "nah", "weit"],
  },

  {
    title: "Al supermercato",
    place: "Im Supermarkt",
    register: "Sie",
    intro: `
      Fai la spesa in un supermercato tedesco. Non trovi un prodotto e chiedi a un commesso; poi alla cassa ti chiedono del sacchetto e dello scontrino.
      Imparerai anche il sistema del **Pfand** (cauzione sulle bottiglie), una cosa che per un italiano non è ovvia.
    `,
    goals: [
      "Chiedere dove si trova un prodotto",
      "Capire le domande alla cassa: Tüte, Bon, Karte",
      "Capire il sistema del Pfand",
      "Usare i numeri con i prezzi",
    ],
    dialogue: [
      { s: "Tu", you: true, de: "Entschuldigung, wo finde ich die Milch?", it: "Scusi, dove trovo il latte?" },
      { s: "Mitarbeiter", de: "Die Milch ist im Kühlregal, ganz hinten links.", it: "Il latte è nel banco frigo, in fondo a sinistra." },
      { s: "Tu", you: true, de: "Danke. Und haben Sie auch frisches Basilikum?", it: "Grazie. E avete anche basilico fresco?" },
      { s: "Mitarbeiter", de: "Ja, bei Obst und Gemüse, neben den Tomaten.", it: "Sì, nel reparto frutta e verdura, accanto ai pomodori." },
      { s: "Kassiererin", de: "Hallo! Brauchen Sie eine Tüte?", it: "Salve! Le serve un sacchetto?" },
      { s: "Tu", you: true, de: "Nein, danke, ich habe eine Tasche dabei.", it: "No, grazie, ho una borsa con me." },
      { s: "Kassiererin", de: "Das macht dreiundzwanzig Euro fünfundvierzig. Mit Karte?", it: "Fanno ventitré euro e quarantacinque. Con la carta?" },
      { s: "Tu", you: true, de: "Ja, mit Karte. Ach, und ich habe noch einen Pfandbon.", it: "Sì, con la carta. Ah, e ho anche uno scontrino del vuoto a rendere." },
      { s: "Kassiererin", de: "Danke, dann sind es nur noch einundzwanzig Euro fünfundneunzig. Möchten Sie den Kassenbon?", it: "Grazie, allora sono solo ventuno euro e novantacinque. Vuole lo scontrino?" },
      { s: "Tu", you: true, de: "Ja, gerne. Schönen Abend noch!", it: "Sì, volentieri. Buona serata!" },
    ],
    phrases: [
      { de: "Wo finde ich …?", it: "Dove trovo …?", note: "La domanda più comune nei negozi." },
      { de: "Haben Sie auch …?", it: "Avete anche …?" },
      { de: "ganz hinten / vorne / im Kühlregal", it: "in fondo / davanti / nel banco frigo" },
      { de: "Brauchen Sie eine Tüte?", it: "Le serve un sacchetto?" },
      { de: "Ich habe eine Tasche dabei.", it: "Ho una borsa con me.", note: "«dabeihaben» = avere con sé." },
      { de: "Möchten Sie den Kassenbon?", it: "Vuole lo scontrino?" },
      { de: "Kann ich mit Karte zahlen?", it: "Posso pagare con la carta?" },
      { de: "das Pfand / der Pfandautomat / der Pfandbon", it: "la cauzione / la macchina del vuoto a rendere / lo scontrino della cauzione", note: "das Pfand è neutro (nel parlato si sente anche «der Pfand»)." },
    ],
    pitfalls: [
      { wrong: "Dove trovo il latte → Wo finde ich das Milch?", right: "Wo finde ich die Milch?", why: "die Milch è femminile. Impara sempre il nome con l'articolo." },
      { wrong: "Ich habe eine Borsa.", right: "Ich habe eine Tasche dabei.", why: "La borsa (della spesa) = die Tasche; il sacchetto di plastica o carta = die Tüte." },
      { wrong: "23,45 € → dreiundzwanzig Komma fünfundvierzig Euro", right: "dreiundzwanzig Euro fünfundvierzig", why: "Nei prezzi si dice prima l'euro e poi i centesimi, senza «Komma»." },
    ],
    culture: `
      **Pfand**: su molte bottiglie e lattine si paga una cauzione (0,08–0,25 €). Le bottiglie vuote si inseriscono nel **Pfandautomat** del supermercato, che stampa un buono (Pfandbon) da usare alla cassa. Guarda il simbolo con la freccia sulla bottiglia.
      Alla cassa tedesca si è **veloci**: prepara la borsa e metti via la spesa subito. È normale che la cassiera inizi a passare i prodotti del cliente successivo.
      I supermercati chiudono la domenica (tranne in stazione e all'aeroporto).
    `,
    exercises: [
      { p: "Wo finde ich ___ Käse? (der Käse)", a: ["den"], e: "finden regge l'accusativo: der Käse → den Käse." },
      { p: "Die Tomaten sind neben ___ Gurken. (le, plurale)", a: ["den"], e: "neben + dativo (posizione); plurale → den." },
      { p: "La cassiera chiede «Brauchen Sie eine Tüte?». Cosa ti chiede?", a: ["se ti serve un sacchetto"], c: ["se ti serve un sacchetto", "se hai la tessera fedeltà", "se vuoi lo scontrino"], e: "die Tüte = il sacchetto.", w: { "se hai la tessera fedeltà": "Sarebbe «Haben Sie eine Kundenkarte?».", "se vuoi lo scontrino": "Sarebbe «Möchten Sie den Kassenbon?»." } },
      { p: "Scrivi in lettere il prezzo 12,90 €: «zwölf Euro ___»", a: ["neunzig"], e: "Prima gli euro, poi i centesimi: zwölf Euro neunzig." },
      { p: "Cos'è il Pfand?", a: ["una cauzione sulle bottiglie"], c: ["una cauzione sulle bottiglie", "uno sconto", "una tassa sui sacchetti"], e: "Pfand = cauzione: la recuperi riportando le bottiglie al Pfandautomat.", w: { "uno sconto": "sconto = der Rabatt.", "una tassa sui sacchetti": "I sacchetti si pagano, ma non è il Pfand." } },
      { p: "Traduci: «Avete anche pane senza glutine?»", a: ["Haben Sie auch glutenfreies Brot", "Haben Sie auch Brot ohne Gluten"], h: "senza glutine = glutenfrei", e: "«Haben Sie auch glutenfreies Brot?» (accusativo neutro senza articolo → -es)." },
    ],
    words: ["Supermarkt", "Milch", "Tomate", "Tüte", "Tasche", "Kasse", "Kassenbon", "Karte", "Preis", "Euro", "kaufen"],
  },

  {
    title: "Darsi appuntamento (via chat)",
    place: "Eine Verabredung",
    register: "du",
    intro: `
      Lena ti scrive su WhatsApp per vedervi nel fine settimana. Dovete mettervi d'accordo su giorno, ora e luogo.
      È una scena scritta e informale: impari a proporre, accettare, rifiutare con cortesia e a dire l'ora nel modo colloquiale (halb acht, Viertel nach…).
    `,
    goals: [
      "Proporre un'attività: «Hast du Lust, …?», «Wollen wir …?»",
      "Accettare e rifiutare con una motivazione",
      "Dire giorni e ore: am Samstag, um halb acht",
      "Scrivere messaggi brevi e naturali",
    ],
    dialogue: [
      { s: "Lena", de: "Hey Roberto! Hast du am Samstag Zeit?", it: "Ciao Roberto! Hai tempo sabato?" },
      { s: "Tu", you: true, de: "Hi Lena! Am Samstagvormittag leider nicht, aber am Nachmittag schon. Was hast du vor?", it: "Ciao Lena! Sabato mattina purtroppo no, ma il pomeriggio sì. Cosa hai in mente?" },
      { s: "Lena", de: "Hast du Lust, in den Englischen Garten zu gehen? Danach könnten wir in den Biergarten am Chinesischen Turm.", it: "Ti va di andare all'Englischer Garten? Dopo potremmo andare al Biergarten della Torre Cinese." },
      { s: "Tu", you: true, de: "Gute Idee! Wann treffen wir uns?", it: "Bella idea! A che ora ci vediamo?" },
      { s: "Lena", de: "Um halb drei am Odeonsplatz?", it: "Alle due e mezza a Odeonsplatz?" },
      { s: "Tu", you: true, de: "Um halb drei passt mir gut. Wo genau?", it: "Alle due e mezza mi va bene. Dove esattamente?" },
      { s: "Lena", de: "Vor der Feldherrnhalle. Ich bringe eine Decke mit.", it: "Davanti alla Feldherrnhalle. Porto una coperta." },
      { s: "Tu", you: true, de: "Perfekt, dann bis Samstag! Ich freue mich.", it: "Perfetto, allora a sabato! Non vedo l'ora." },
      { s: "Lena", de: "Ich mich auch! Und wenn es regnet, gehen wir ins Museum. 😊", it: "Anch'io! E se piove andiamo al museo. 😊" },
    ],
    phrases: [
      { de: "Hast du am … Zeit?", it: "Hai tempo …?" },
      { de: "Hast du Lust, … zu …?", it: "Ti va di …?", note: "Lust haben + zu + infinito in fondo." },
      { de: "Wollen wir … ?", it: "Vogliamo …? / Che ne dici di …?", note: "Proposta: «Wollen wir ins Kino gehen?»." },
      { de: "Gute Idee! / Gerne! / Klar!", it: "Bella idea! / Volentieri! / Certo!" },
      { de: "Leider kann ich nicht, ich muss arbeiten.", it: "Purtroppo non posso, devo lavorare." },
      { de: "Wann / Wo treffen wir uns?", it: "Quando / Dove ci vediamo?" },
      { de: "Passt dir … ? – Das passt mir gut.", it: "Ti va bene …? – Mi va bene.", note: "passen + dativo: mir, dir." },
      { de: "Bis Samstag! / Bis dann! / Bis später!", it: "A sabato! / A dopo! / A più tardi!" },
      { de: "Ich freue mich (darauf).", it: "Non vedo l'ora. / Mi fa piacere." },
    ],
    pitfalls: [
      { wrong: "um halb drei = 15:30", right: "um halb drei = 14:30", why: "«halb drei» è la mezz'ora PRIMA delle tre (mezza verso le tre). Gli italiani tendono a capire «le tre e mezza» e arrivano un'ora dopo." },
      { wrong: "Hast du Lust ins Kino gehen?", right: "Hast du Lust, ins Kino zu gehen?", why: "Dopo «Lust haben» serve zu + infinito (e la virgola)." },
      { wrong: "Samstag passt mich.", right: "Samstag passt mir.", why: "passen vuole il dativo: mir, dir, ihm." },
      { wrong: "Wir sehen uns am Samstag in der Nachmittag.", right: "am Samstagnachmittag / am Samstag am Nachmittag", why: "Le parti del giorno vogliono am (am Nachmittag), e si possono unire al giorno: Samstagnachmittag." },
    ],
    culture: `
      I tedeschi sono **puntuali**: arrivare con 10 minuti di ritardo senza avvisare è considerato scortese. Se fai tardi, scrivi: «Sorry, ich bin 10 Minuten später da!».
      Nei messaggi informali si scrivono spesso abbreviazioni: «hdl» (hab dich lieb), «lg» (liebe Grüße), «vlt» (vielleicht).
    `,
    exercises: [
      { p: "Hast du Lust, ins Kino ___ ___? (gehen)", a: ["zu gehen"], e: "Lust haben, … zu + infinito." },
      { p: "Ci vediamo alle 19:30: «Wir treffen uns um halb ___.»", a: ["acht"], h: "mezz'ora prima delle…", e: "19:30 = halb acht (mezza verso le otto)." },
      { p: "Freitag passt ___ leider nicht. (a me)", a: ["mir"], e: "passen + dativo: mir." },
      { p: "Lena propone il cinema ma non puoi. Rispondi gentilmente.", a: ["Leider kann ich nicht, ich muss arbeiten."], c: ["Leider kann ich nicht, ich muss arbeiten.", "Nein.", "Ich habe keine Lust auf dich."], e: "Rifiuto gentile con motivazione: leider + motivo.", w: { "Nein.": "Troppo secco: senza un motivo o un «leider» suona scortese.", "Ich habe keine Lust auf dich.": "Significa «non ho voglia di te»: offensivo!" } },
      { p: "Wann treffen ___ uns? (noi)", a: ["wir"], e: "sich treffen: wir treffen uns." },
      { p: "Traduci: «A sabato!»", a: ["Bis Samstag"], e: "«Bis Samstag!»" },
      { p: "Proponi: «Vogliamo andare al Biergarten?» → «___ wir in den Biergarten gehen?»", a: ["Wollen", "Sollen"], e: "«Wollen wir …?» è la proposta tipica. «Sollen wir …?» = dobbiamo/vogliamo…?" },
    ],
    words: ["Zeit", "Samstag", "Nachmittag", "treffen", "Lust", "Idee", "passen", "Biergarten", "Park", "Uhr"],
  },
];
