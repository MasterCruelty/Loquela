// Grammatica A1. Ogni punto: structure, title, text, compare?, examples [[de, it]], exercises [{ p, a, c?, h?, e }].
// Nel testo: righe "- " diventano elenchi, righe "| a | b |" tabelle, **grassetto**.

export default [
  {
    structure: "ich bin · du bist · er ist …",
    title: "Pronomi personali e il verbo sein",
    text: `
      Il verbo **sein** (essere) è irregolare e va imparato a memoria. In tedesco il pronome soggetto è **obbligatorio**: non si può dire solo «bin müde», ma «ich bin müde».

      | persona | sein | italiano |
      | ich | bin | io sono |
      | du | bist | tu sei |
      | er / sie / es | ist | lui / lei / esso è |
      | wir | sind | noi siamo |
      | ihr | seid | voi siete |
      | sie / Sie | sind | loro sono / Lei è |

      - **du** si usa con amici, famiglia, bambini e tra giovani.
      - **Sie** (sempre maiuscolo) è la forma di cortesia, per singolare e plurale, e si coniuga come la 3ª plurale.
      - **sie** minuscolo significa «lei» (con verbo al singolare) oppure «loro» (con verbo al plurale): sie ist / sie sind.
    `,
    compare: `In italiano il soggetto si omette («sono stanco»); in tedesco no. E la forma di cortesia usa la 3ª persona **plurale** (Sie sind), non la 3ª singolare come il nostro «Lei è».`,
    examples: [
      ["Ich bin Roberto. Ich bin Italiener.", "Sono Roberto. Sono italiano."],
      ["Bist du müde?", "Sei stanco?"],
      ["Sind Sie Frau Weber?", "È Lei la signora Weber?"],
      ["Wir sind in München.", "Siamo a Monaco."],
      ["Das ist mein Bruder.", "Questo è mio fratello."],
    ],
    exercises: [
      { p: "Wir ___ aus Italien.", a: ["sind"], h: "noi → 1ª plurale", e: "wir sind: noi siamo." },
      { p: "___ du Student?", a: ["Bist"], h: "domanda con du", e: "du bist; nella domanda sì/no il verbo va in prima posizione: Bist du …?" },
      { p: "Herr Braun, ___ Sie aus Berlin?", a: ["sind"], h: "forma di cortesia", e: "Sie (cortesia) si coniuga come la 3ª plurale: Sie sind." },
      { p: "Ihr ___ sehr nett.", a: ["seid"], e: "ihr seid: voi siete." },
    ],
    tags: ["verbi", "sein"],
  },
  {
    structure: "ich wohne · du wohnst · er wohnt",
    title: "Il presente dei verbi regolari",
    text: `
      L'infinito tedesco finisce quasi sempre in **-en** (wohnen, lernen). Togliendo -en si ottiene la **radice** (wohn-), a cui si aggiungono le desinenze.

      | persona | desinenza | wohnen |
      | ich | -e | wohne |
      | du | -st | wohnst |
      | er/sie/es | -t | wohnt |
      | wir | -en | wohnen |
      | ihr | -t | wohnt |
      | sie/Sie | -en | wohnen |

      Casi particolari:
      - radice in **-t / -d** (arbeiten, finden) o consonante + m/n (öffnen, atmen): si inserisce una **e** → du arbeit**e**st, er arbeit**e**t, ihr arbeit**e**t.
      - radice in **-s, -ß, -z, -x** (heißen, tanzen, reisen): alla 2ª singolare basta **-t** → du heißt, du tanzt.
      - verbi in **-eln / -ern** (sammeln, ändern): wir/sie sammel**n**, ändern; ich samm**le**.
    `,
    compare: `Il presente tedesco copre anche il nostro «sto facendo» e spesso il futuro: «Ich lerne Deutsch» = studio / sto studiando tedesco; «Morgen fahre ich nach München» = domani vado a Monaco.`,
    examples: [
      ["Ich wohne in Mailand.", "Abito a Milano."],
      ["Was machst du am Wochenende?", "Cosa fai nel fine settimana?"],
      ["Er arbeitet bei BMW.", "Lavora alla BMW."],
      ["Wie heißt du?", "Come ti chiami?"],
      ["Wir lernen zusammen Deutsch.", "Studiamo tedesco insieme."],
    ],
    exercises: [
      { p: "Du ___ (lernen) sehr schnell.", a: ["lernst"], e: "du + -st: du lernst." },
      { p: "Sie ___ (arbeiten) im Krankenhaus. (lei)", a: ["arbeitet"], h: "radice in -t", e: "Radice arbeit- termina in -t: si inserisce la e → sie arbeitet." },
      { p: "Wie ___ (heißen) du?", a: ["heißt"], h: "radice in -ß", e: "Radice heiß- termina in -ß: du heißt (non «heißst»)." },
      { p: "Ihr ___ (spielen) gut Fußball.", a: ["spielt"], e: "ihr + -t: ihr spielt." },
      { p: "Ich ___ (sammeln) Briefmarken.", a: ["sammle", "sammele"], h: "verbo in -eln", e: "I verbi in -eln perdono la e alla 1ª persona: ich sammle." },
    ],
    tags: ["verbi", "presente"],
  },
  {
    structure: "fahren → du fährst · sprechen → du sprichst",
    title: "Verbi con cambio vocalico al presente",
    text: `
      Molti verbi forti cambiano la vocale della radice **solo alla 2ª e 3ª persona singolare** (du, er/sie/es). Le altre persone restano regolari.

      | tipo | infinito | du | er/sie/es |
      | a → ä | fahren | fährst | fährt |
      | a → ä | schlafen | schläfst | schläft |
      | au → äu | laufen | läufst | läuft |
      | e → i | sprechen | sprichst | spricht |
      | e → i | essen | isst | isst |
      | e → ie | sehen | siehst | sieht |
      | e → ie | lesen | liest | liest |
      | irregolare | nehmen | nimmst | nimmt |

      Altri verbi frequenti: geben (gibt), helfen (hilft), treffen (trifft), vergessen (vergisst), tragen (trägt), waschen (wäscht), halten (hält), werden (wird).

      Il cambio vocalico non si vede nel dizionario: va imparato con il verbo. Il **coniugatore** del Prontuario lo mostra per ogni verbo.
    `,
    examples: [
      ["Fährst du mit dem Zug oder mit dem Auto?", "Vai in treno o in macchina?"],
      ["Er spricht sehr gut Italienisch.", "Parla molto bene l'italiano."],
      ["Das Kind schläft schon.", "Il bambino dorme già."],
      ["Was isst du zum Frühstück?", "Cosa mangi a colazione?"],
      ["Sie liest jeden Abend.", "Legge ogni sera."],
    ],
    exercises: [
      { p: "Er ___ (fahren) morgen nach Wien.", a: ["fährt"], e: "fahren: a → ä alla 3ª singolare → er fährt." },
      { p: "___ (sprechen) du Englisch?", a: ["Sprichst"], e: "sprechen: e → i → du sprichst." },
      { p: "Sie ___ (lesen) die Zeitung. (lei)", a: ["liest"], e: "lesen: e → ie → sie liest." },
      { p: "Wir ___ (nehmen) den Bus.", a: ["nehmen"], h: "Attenzione: il cambio riguarda solo du ed er/sie/es.", e: "Con wir non c'è cambio vocalico: wir nehmen." },
      { p: "Du ___ (geben) mir das Buch.", a: ["gibst"], e: "geben: e → i → du gibst." },
    ],
    tags: ["verbi", "presente"],
  },
  {
    structure: "der · die · das",
    title: "Gli articoli determinativi e il genere",
    text: `
      Il tedesco ha **tre generi**: maschile (**der**), femminile (**die**) e neutro (**das**). Al plurale l'articolo è sempre **die**.

      | genere | articolo | esempio |
      | maschile | der | der Tisch, der Mann |
      | femminile | die | die Lampe, die Frau |
      | neutro | das | das Buch, das Kind |
      | plurale | die | die Bücher |

      Il genere tedesco spesso **non coincide** con quello italiano: der Tisch (il tavolo) va bene, ma die Sonne (il sole), der Mond (la luna), das Mädchen (la ragazza!).

      Consigli pratici:
      - impara **sempre** il nome con il suo articolo e il plurale: «der Tisch, die Tische».
      - alcune desinenze rivelano il genere: -ung, -heit, -keit, -schaft, -ion → die; -chen, -lein → das; -er (persona), -ling, -ismus → der. Vedi la pagina **der/die/das**.
      - nei nomi composti decide l'**ultima** parola: das Haus + die Tür → die Haustür.
      - tutti i nomi si scrivono con la **maiuscola**.
    `,
    compare: `«Das Mädchen» è neutro per via del diminutivo -chen, anche se indica una ragazza. In inglese il genere grammaticale è scomparso (the): l'italiano qui aiuta più dell'inglese, ma solo a metà.`,
    examples: [
      ["Der Tisch ist neu.", "Il tavolo è nuovo."],
      ["Die Sonne scheint.", "Il sole splende."],
      ["Das Mädchen heißt Lea.", "La ragazza si chiama Lea."],
      ["Die Kinder spielen im Garten.", "I bambini giocano in giardino."],
      ["Die Haustür ist offen.", "La porta di casa è aperta."],
    ],
    exercises: [
      { p: "___ Zeitung ist auf dem Tisch.", a: ["Die"], c: ["Der", "Die", "Das"], h: "Zeitung finisce in -ung", e: "I nomi in -ung sono sempre femminili: die Zeitung.", w: { "Der": "der è maschile, ma i nomi in -ung sono sempre femminili.", "Das": "das è neutro, ma i nomi in -ung sono sempre femminili." } },
      { p: "___ Brötchen ist frisch.", a: ["Das"], c: ["Der", "Die", "Das"], h: "-chen", e: "I diminutivi in -chen sono sempre neutri: das Brötchen.", w: { "Der": "der è maschile: i diminutivi in -chen sono neutri.", "Die": "die sarebbe il plurale (die Brötchen), ma il verbo ist è al singolare." } },
      { p: "___ Lehrer kommt aus Hamburg.", a: ["Der"], c: ["Der", "Die", "Das"], e: "I nomi di persona in -er sono maschili: der Lehrer.", w: { "Die": "die Lehrer è il plurale, ma il verbo kommt è al singolare. Per una donna: die Lehrerin.", "Das": "I nomi di persona in -er sono maschili, non neutri." } },
      { p: "___ Kinderzimmer ist klein.", a: ["Das"], c: ["Der", "Die", "Das"], h: "Composto: decide l'ultima parola.", e: "die Kinder + das Zimmer → das Kinderzimmer.", w: { "Der": "Conta l'ultima parola del composto: das Zimmer, neutro.", "Die": "die Kinder è solo la prima parte: il genere lo dà l'ultima, das Zimmer." } },
    ],
    tags: ["articoli", "genere"],
  },
  {
    structure: "ein · eine · kein · keine",
    title: "Articolo indeterminativo e negazione con kein",
    text: `
      L'articolo indeterminativo è **ein** (maschile e neutro) ed **eine** (femminile). Non esiste al plurale: «Ich habe Kinder» = ho dei figli.

      Per negare un nome con articolo indeterminativo, o un nome senza articolo, si usa **kein** («nessuno, non… un»), che si declina come ein e ha anche il plurale **keine**.

      | | maschile | femminile | neutro | plurale |
      | nominativo | ein / kein | eine / keine | ein / kein | – / keine |
      | accusativo | einen / keinen | eine / keine | ein / kein | – / keine |

      - Ich habe **ein** Auto. → Ich habe **kein** Auto.
      - Ich habe Zeit. → Ich habe **keine** Zeit.
      - Das ist **eine** gute Idee. → Das ist **keine** gute Idee.

      Con l'articolo determinativo, i nomi propri, i verbi e gli aggettivi si usa invece **nicht** (punto successivo).
    `,
    compare: `«Kein» corrisponde all'inglese «no» in «I have no time». L'italiano invece usa «non» + verbo: «non ho tempo» = Ich habe keine Zeit.`,
    examples: [
      ["Hast du ein Fahrrad? – Nein, ich habe kein Fahrrad.", "Hai una bici? – No, non ho una bici."],
      ["Ich trinke keinen Kaffee.", "Non bevo caffè."],
      ["Wir haben keine Kinder.", "Non abbiamo figli."],
      ["Das ist kein Problem.", "Non è un problema."],
    ],
    exercises: [
      { p: "Ich habe ___ Hunger. (non ho fame)", a: ["keinen"], h: "Hunger è maschile, accusativo", e: "der Hunger → accusativo maschile: keinen Hunger." },
      { p: "Das ist ___ Katze, das ist ein Hund!", a: ["keine"], h: "die Katze", e: "die Katze → keine Katze." },
      { p: "Hast du ___ Bruder?", a: ["einen"], h: "der Bruder, oggetto di haben", e: "haben regge l'accusativo: der Bruder → einen Bruder." },
      { p: "Wir haben heute ___ Zeit.", a: ["keine"], e: "die Zeit, senza articolo nella frase positiva → keine Zeit." },
    ],
    tags: ["articoli", "negazione"],
  },
  {
    structure: "… nicht · nicht + Adjektiv",
    title: "La negazione con nicht",
    text: `
      **nicht** nega verbi, aggettivi, avverbi, nomi con articolo determinativo e nomi propri.

      Dove va nicht?
      - per negare **tutta la frase**: il più possibile **alla fine** → Ich komme heute **nicht**. Ich verstehe das **nicht**.
      - ma **prima** di: aggettivi (Das ist **nicht** teuer), complementi di luogo e direzione (Er wohnt **nicht** in Berlin), verbi separabili e infiniti/participi in fondo alla frase (Ich kann **nicht** kommen; Er ruft **nicht** an).
      - per negare **una parola sola** si mette davanti a quella parola, spesso con **sondern**: Ich trinke **nicht** Wein, sondern Bier.

      Ricorda: nome con ein o senza articolo → **kein**; tutto il resto → **nicht**.
    `,
    compare: `In italiano «non» sta sempre prima del verbo. In tedesco nicht tende a stare verso la fine della frase: è una delle cose da allenare di più.`,
    examples: [
      ["Ich verstehe dich nicht.", "Non ti capisco."],
      ["Das Hotel ist nicht teuer.", "L'hotel non è caro."],
      ["Er wohnt nicht in München.", "Non abita a Monaco."],
      ["Ich kann heute nicht kommen.", "Oggi non posso venire."],
      ["Ich trinke nicht Wein, sondern Bier.", "Non bevo vino, ma birra."],
    ],
    exercises: [
      { p: "Riordina: (ich / heute / arbeite / nicht)", a: ["Ich arbeite heute nicht", "Heute arbeite ich nicht"], h: "nicht va il più possibile alla fine", e: "Ich arbeite heute nicht. Il verbo coniugato è al secondo posto, nicht va in fondo." },
      { p: "Das Essen ist ___ gut.", a: ["nicht"], c: ["nicht", "kein", "keine"], e: "Si nega un aggettivo: nicht gut.", w: { "kein": "kein nega un nome (kein Brot); gut è un aggettivo.", "keine": "keine nega un nome femminile o plurale; gut è un aggettivo." } },
      { p: "Ich habe ___ Auto.", a: ["kein"], c: ["nicht", "kein", "keine"], e: "Nome con articolo indeterminativo (ein Auto) → kein Auto.", w: { "nicht": "Un nome senza articolo o con ein si nega con kein, non con nicht.", "keine": "keine è femminile o plurale: das Auto è neutro." } },
      { p: "Er ruft heute ___ an.", a: ["nicht"], h: "Il prefisso separabile sta in fondo.", e: "nicht va prima della parte finale del verbo: Er ruft heute nicht an." },
    ],
    tags: ["negazione", "ordine delle parole"],
  },
  {
    structure: "das Buch → die Bücher",
    title: "Il plurale dei nomi",
    text: `
      Il plurale tedesco ha diverse forme. L'articolo al plurale è sempre **die**. Le tendenze principali:

      | forma | tipico per | esempi |
      | -(e)n | quasi tutti i femminili | die Frau → Frauen, die Lampe → Lampen |
      | -e (spesso con Umlaut) | molti maschili | der Tisch → Tische, der Stuhl → Stühle |
      | -er (con Umlaut se possibile) | molti neutri monosillabici | das Kind → Kinder, das Buch → Bücher |
      | – (nessuna, a volte Umlaut) | maschili/neutri in -er, -el, -en, -chen, -lein | der Lehrer → Lehrer, der Vater → Väter |
      | -s | parole straniere, sigle, nomi in vocale | das Auto → Autos, das Hotel → Hotels |

      Non c'è una regola sicura al 100%: impara il plurale insieme al nome. Nel Lessico ogni nome ha il suo plurale.

      Al **dativo plurale** si aggiunge una **-n** (se il plurale non finisce già in -n o -s): mit den Kinder**n**.
    `,
    examples: [
      ["Ich habe zwei Brüder und eine Schwester.", "Ho due fratelli e una sorella."],
      ["Die Hotels in München sind teuer.", "Gli hotel a Monaco sono cari."],
      ["Wie viele Zimmer hat die Wohnung?", "Quante stanze ha l'appartamento?"],
      ["Ich spiele mit den Kindern.", "Gioco con i bambini."],
    ],
    exercises: [
      { p: "das Kind → die ___", a: ["Kinder"], e: "Neutro monosillabico → -er: die Kinder." },
      { p: "die Zeitung → die ___", a: ["Zeitungen"], e: "Femminile → -en: die Zeitungen." },
      { p: "der Lehrer → die ___", a: ["Lehrer"], h: "maschile in -er", e: "I maschili in -er non cambiano: die Lehrer." },
      { p: "das Auto → die ___", a: ["Autos"], e: "Nome che finisce in vocale (non -e) → -s: die Autos." },
      { p: "Ich fahre mit den ___ (Freund, plurale).", a: ["Freunden"], h: "dativo plurale", e: "die Freunde → al dativo plurale si aggiunge -n: mit den Freunden." },
    ],
    tags: ["nomi", "plurale"],
  },
  {
    structure: "W-Wort + Verb + Subjekt …?",
    title: "Le domande con W- (wer, was, wo, wann…)",
    text: `
      Le parole interrogative tedesche iniziano quasi tutte per **W**. Nella domanda: **parola W in 1ª posizione, verbo coniugato in 2ª**, poi il soggetto.

      | parola | significato | esempio |
      | wer? | chi? | Wer ist das? |
      | was? | che cosa? | Was machst du? |
      | wo? | dove? (stato) | Wo wohnst du? |
      | woher? | da dove? | Woher kommen Sie? |
      | wohin? | dove? (moto) | Wohin fährst du? |
      | wann? | quando? | Wann beginnt der Film? |
      | wie? | come? | Wie heißt du? |
      | wie viel? | quanto? | Wie viel kostet das? |
      | warum? | perché? | Warum lernst du Deutsch? |
      | welcher/welche/welches? | quale? | Welche Farbe magst du? |

      **wo / woher / wohin**: l'italiano usa «dove» per tutto, il tedesco distingue stato (wo), provenienza (woher) e direzione (wohin).
    `,
    compare: `Attenzione ai falsi amici: «wer» = chi (non «where»!), «wo» = dove. E «wie» = come, non «we».`,
    examples: [
      ["Woher kommst du? – Aus Italien.", "Da dove vieni? – Dall'Italia."],
      ["Wohin fährt der Bus?", "Dove va l'autobus?"],
      ["Wann fährt der nächste Zug nach Salzburg?", "Quando parte il prossimo treno per Salisburgo?"],
      ["Wer ist der Mann dort?", "Chi è l'uomo laggiù?"],
    ],
    exercises: [
      { p: "___ wohnst du? – In Mailand.", a: ["Wo"], c: ["Wo", "Woher", "Wohin"], e: "Stato in luogo → wo.", w: { "Woher": "Woher chiede la provenienza (da dove?).", "Wohin": "Wohin chiede la direzione (verso dove?): qui non c'è movimento." } },
      { p: "___ fährst du am Wochenende? – Nach Salzburg.", a: ["Wohin"], c: ["Wo", "Woher", "Wohin"], e: "Moto a luogo → wohin.", w: { "Wo": "Wo chiede lo stato in luogo; fahren indica un movimento.", "Woher": "Woher chiede la provenienza; la risposta «nach Salzburg» è una destinazione." } },
      { p: "___ ist das? – Das ist mein Chef.", a: ["Wer"], c: ["Wer", "Was", "Wie"], e: "Si chiede di una persona → wer.", w: { "Was": "Was chiede di una cosa; la risposta è una persona.", "Wie": "Wie significa «come»." } },
      { p: "___ kostet die Fahrkarte?", a: ["Wie viel"], c: ["Wie viel", "Wie viele", "Wann"], e: "Prezzo (quantità non numerabile) → wie viel.", w: { "Wie viele": "Wie viele vuole un nome plurale numerabile (wie viele Karten?). Per il prezzo: wie viel.", "Wann": "Wann chiede quando." } },
    ],
    tags: ["domande", "ordine delle parole"],
  },
  {
    structure: "Verb + Subjekt …? — Ja / Nein / Doch",
    title: "Domande sì/no e la risposta doch",
    text: `
      Nelle domande chiuse (risposta sì/no) il **verbo coniugato va in prima posizione**:
      - Du kommst. → **Kommst** du?
      - Sie sprechen Deutsch. → **Sprechen** Sie Deutsch?

      Risposte:
      - **ja** = sì; **nein** = no.
      - **doch** = sì, a una domanda **negativa**: «Kommst du nicht? – **Doch**!» (Non vieni? – Sì che vengo!).
    `,
    compare: `L'italiano distingue la domanda solo con l'intonazione («Parli tedesco?»). Il tedesco cambia l'ordine delle parole, come l'inglese «Do you…?», ma senza ausiliare: basta spostare il verbo.`,
    examples: [
      ["Hast du heute Zeit? – Ja, klar.", "Hai tempo oggi? – Sì, certo."],
      ["Ist das Restaurant gut? – Nein, leider nicht.", "Il ristorante è buono? – No, purtroppo."],
      ["Hast du keinen Hunger? – Doch, sehr!", "Non hai fame? – Sì, tanta!"],
      ["Sprechen Sie Italienisch?", "Parla italiano?"],
    ],
    exercises: [
      { p: "Kommst du nicht mit? – ___, ich komme mit!", a: ["Doch"], c: ["Ja", "Nein", "Doch"], e: "Risposta affermativa a una domanda negativa → doch.", w: { "Ja": "Dopo una domanda negativa ja è ambiguo: per contraddire si usa doch.", "Nein": "Nein confermerebbe che non vieni, ma la frase continua con «vengo»." } },
      { p: "Riordina: (du / Deutsch / lernst)?", a: ["Lernst du Deutsch"], e: "Domanda sì/no: verbo coniugato in prima posizione → Lernst du Deutsch?" },
      { p: "Bist du müde? – ___, ich bin fit.", a: ["Nein"], c: ["Ja", "Nein", "Doch"], e: "Domanda positiva, risposta negativa → nein.", w: { "Ja": "Ja contraddice «sono in forma».", "Doch": "Doch risponde solo a una domanda o frase negativa; questa è affermativa." } },
    ],
    tags: ["domande"],
  },
  {
    structure: "Position 1 + Verb (Position 2) + …",
    title: "Il verbo in seconda posizione (V2)",
    text: `
      Regola d'oro della frase principale tedesca: il **verbo coniugato è sempre il secondo elemento**. Al primo posto può esserci il soggetto, ma anche un complemento di tempo, di luogo o un oggetto. In quel caso il soggetto **va dopo il verbo** (inversione).

      | posizione 1 | verbo | soggetto | resto |
      | Ich | fahre | – | morgen nach München. |
      | Morgen | fahre | ich | nach München. |
      | Nach München | fahre | ich | morgen. |

      - «Posizione» vuol dire **elemento**, non parola: «Am nächsten Montag» è un solo elemento.
      - **und, aber, oder, denn, sondern** non contano come posizione: «Ich bin müde, **aber** ich arbeite noch.»
    `,
    compare: `In italiano «Domani io vado a Monaco» è normale; in tedesco *«Morgen ich fahre» è un errore tipico degli italiani (e degli inglesi, che dicono «Tomorrow I go»). Dopo un elemento in prima posizione viene subito il verbo.`,
    examples: [
      ["Heute habe ich keine Zeit.", "Oggi non ho tempo."],
      ["Am Wochenende besuchen wir die Großeltern.", "Nel fine settimana andiamo a trovare i nonni."],
      ["In München gibt es viele Biergärten.", "A Monaco ci sono molti Biergarten."],
      ["Ich bin müde, aber ich lerne noch.", "Sono stanco, ma studio ancora."],
    ],
    exercises: [
      { p: "Riordina iniziando con «Morgen»: (ich / morgen / ins Kino / gehe)", a: ["Morgen gehe ich ins Kino"], h: "Dopo «Morgen» viene subito il verbo.", e: "Morgen (1) – gehe (2) – ich – ins Kino." },
      { p: "Correggi: «Heute ich arbeite nicht.»", a: ["Heute arbeite ich nicht"], e: "Il verbo deve essere al secondo posto: Heute arbeite ich nicht." },
      { p: "Riordina iniziando con «Um acht Uhr»: (der Kurs / beginnt / um acht Uhr)", a: ["Um acht Uhr beginnt der Kurs"], e: "Um acht Uhr (1) – beginnt (2) – der Kurs." },
    ],
    tags: ["ordine delle parole"],
  },
  {
    structure: "den · einen · keinen · ihn",
    title: "L'accusativo (complemento oggetto)",
    text: `
      Il **complemento oggetto** va in **accusativo**. La buona notizia: cambia solo il **maschile**. Femminile, neutro e plurale sono uguali al nominativo.

      | | maschile | femminile | neutro | plurale |
      | nominativo | der / ein | die / eine | das / ein | die |
      | accusativo | **den / einen** | die / eine | das / ein | die |

      Pronomi personali all'accusativo:
      | nom. | ich | du | er | sie | es | wir | ihr | sie/Sie |
      | acc. | mich | dich | **ihn** | sie | es | uns | euch | sie/Sie |

      Verbi frequenti con l'accusativo: haben, brauchen, kaufen, nehmen, sehen, suchen, besuchen, essen, trinken, kennen, mögen, es gibt.
    `,
    compare: `Come in italiano «lo/la/li», ma con il pronome in fondo al verbo: «Ich sehe **ihn**» = **lo** vedo. Domanda tipica: chi/che cosa? (Wen? Was?)`,
    examples: [
      ["Ich brauche einen Stift.", "Mi serve una penna."],
      ["Kennst du den Mann? – Ja, ich kenne ihn.", "Conosci quell'uomo? – Sì, lo conosco."],
      ["Wir besuchen die Großeltern.", "Andiamo a trovare i nonni."],
      ["Es gibt einen Biergarten im Park.", "Nel parco c'è un Biergarten."],
    ],
    exercises: [
      { p: "Ich kaufe ___ Rock. (un)", a: ["einen"], h: "der Rock", e: "Maschile all'accusativo: einen Rock." },
      { p: "Siehst du ___ Kirche? (la)", a: ["die"], h: "die Kirche", e: "Femminile: nominativo e accusativo sono uguali → die Kirche." },
      { p: "Wo ist der Schlüssel? Ich finde ___ nicht.", a: ["ihn"], e: "der Schlüssel → pronome accusativo maschile: ihn." },
      { p: "Liebst du ___? (mi)", a: ["mich"], e: "ich → mich all'accusativo." },
      { p: "Hier gibt es ___ guten Bäcker. (un)", a: ["einen"], h: "es gibt + accusativo", e: "«es gibt» regge l'accusativo: einen guten Bäcker." },
    ],
    tags: ["casi", "accusativo"],
  },
  {
    structure: "mein · dein · sein · ihr · unser · euer · ihr/Ihr",
    title: "Gli aggettivi possessivi",
    text: `
      I possessivi si scelgono in base al **possessore** e si declinano come **ein/kein** in base al **nome posseduto**.

      | possessore | possessivo |
      | ich | mein |
      | du | dein |
      | er / es | sein |
      | sie (lei) | ihr |
      | wir | unser |
      | ihr | euer (eure) |
      | sie (loro) | ihr |
      | Sie | Ihr |

      Desinenze come ein: mein Vater, mein**e** Mutter, mein Kind, mein**e** Eltern; all'accusativo maschile mein**en** Vater.

      - **sein** = di lui; **ihr** = di lei/di loro. Il genere che conta è quello del **possessore**: «Peter und **seine** Schwester», «Anna und **ihr** Bruder».
      - Non si usa articolo davanti al possessivo: «mein Haus» (non *«das mein Haus»).
    `,
    compare: `Come in inglese (his/her) e diversamente dall'italiano: «suo fratello» si dice «sein Bruder» se è di un uomo, «ihr Bruder» se è di una donna.`,
    examples: [
      ["Das ist meine Frau und das ist unser Sohn.", "Questa è mia moglie e questo è nostro figlio."],
      ["Wie ist Ihr Name?", "Qual è il suo nome?"],
      ["Anna besucht ihren Bruder.", "Anna va a trovare suo fratello."],
      ["Marco ruft seine Mutter an.", "Marco chiama sua madre."],
    ],
    exercises: [
      { p: "Lisa und ___ Freund gehen ins Kino.", a: ["ihr"], h: "il ragazzo di Lisa", e: "Possessore femminile (Lisa) → ihr; der Freund, nominativo → ihr Freund." },
      { p: "Ich suche ___ Schlüssel. (la mia chiave, der)", a: ["meinen"], e: "der Schlüssel all'accusativo → meinen Schlüssel." },
      { p: "Herr Kurz, ist das ___ Koffer?", a: ["Ihr"], e: "Forma di cortesia → Ihr (maiuscolo)." },
      { p: "Wir besuchen ___ Eltern. (i nostri)", a: ["unsere"], e: "Plurale → unsere Eltern." },
    ],
    tags: ["possessivi", "articoli"],
  },
  {
    structure: "Ich kann … (Infinitiv am Ende)",
    title: "I verbi modali e la parentesi verbale",
    text: `
      I verbi modali esprimono possibilità, obbligo, volontà. Il modale si coniuga in **2ª posizione**, l'altro verbo va **all'infinito in fondo** alla frase: è la «parentesi verbale» (Satzklammer).

      | modale | significato | ich/er | du |
      | können | potere, saper fare | kann | kannst |
      | müssen | dovere (necessità) | muss | musst |
      | wollen | volere | will | willst |
      | dürfen | potere (permesso) | darf | darfst |
      | sollen | dovere (consiglio, ordine altrui) | soll | sollst |
      | mögen | piacere | mag | magst |
      | möchten | vorrei | möchte | möchtest |

      - **ich** e **er/sie/es** hanno la stessa forma, senza desinenza: ich kann, er kann.
      - **nicht müssen** = non essere obbligato («Du musst nicht kommen» = non serve che tu venga); **nicht dürfen** = divieto («Du darfst nicht rauchen» = non devi fumare!).
    `,
    compare: `Attenzione a «muss nicht»: in italiano «non devi» suona come un divieto, ma in tedesco «du musst nicht» significa solo «non sei obbligato». Il divieto è «du darfst nicht». L'inglese ha lo stesso contrasto: «you don't have to» / «you mustn't».`,
    examples: [
      ["Ich kann gut schwimmen.", "So nuotare bene."],
      ["Wir müssen um acht am Bahnhof sein.", "Dobbiamo essere alla stazione alle otto."],
      ["Darf ich hier parken?", "Posso parcheggiare qui?"],
      ["Ich möchte ein Zimmer reservieren.", "Vorrei prenotare una camera."],
      ["Du musst nicht kommen, aber du darfst nicht zu spät kommen.", "Non sei obbligato a venire, ma non devi arrivare tardi."],
    ],
    exercises: [
      { p: "Ich ___ heute nicht kommen. (non posso)", a: ["kann"], e: "können → ich kann; l'infinito kommen va in fondo." },
      { p: "Riordina: (musst / du / lernen / mehr)", a: ["Du musst mehr lernen"], e: "Modale in 2ª posizione, infinito in fondo: Du musst mehr lernen." },
      { p: "Hier ___ man nicht rauchen. (divieto)", a: ["darf"], c: ["muss", "darf", "will"], e: "Divieto → nicht dürfen: Hier darf man nicht rauchen.", w: { "muss": "man muss nicht significa «non è necessario», non un divieto.", "will": "will = vuole: esprime volontà, non un divieto." } },
      { p: "Morgen ist Sonntag, du ___ nicht arbeiten. (non sei obbligato)", a: ["musst"], c: ["musst", "darfst", "sollst"], e: "Assenza di obbligo → nicht müssen.", w: { "darfst": "du darfst nicht = non ti è permesso: è un divieto.", "sollst": "du sollst nicht = ti è stato detto di non farlo, non «non sei obbligato»." } },
      { p: "Er ___ Arzt werden. (vuole)", a: ["will"], e: "wollen → er will (senza desinenza)." },
    ],
    tags: ["verbi", "modali", "ordine delle parole"],
  },
  {
    structure: "anrufen → Ich rufe dich an.",
    title: "I verbi separabili",
    text: `
      Molti verbi hanno un **prefisso** che nella frase principale si **stacca** e va **in fondo**: anrufen → «Ich **rufe** dich morgen **an**».

      Prefissi separabili frequenti: **ab, an, auf, aus, bei, ein, mit, nach, vor, weg, zu, zurück, fern** …
      - aufstehen → Ich **stehe** um sieben **auf**.
      - einkaufen → Wir **kaufen** im Supermarkt **ein**.
      - fernsehen → Er **sieht** jeden Abend **fern**.

      Il prefisso **non si stacca**:
      - con un modale (infinito in fondo): Ich muss morgen früh **aufstehen**.
      - nelle subordinate: …, weil ich morgen früh **aufstehe**.

      Prefissi **inseparabili** (non si staccano mai): be-, ge-, er-, ver-, zer-, ent-, emp-, miss- → bezahlen, verstehen, erklären.

      Nella lingua parlata il prefisso separabile porta l'**accento**: **AN**rufen, ma be**ZAH**len.
    `,
    compare: `Ricorda i phrasal verbs inglesi («I get up at seven»), solo che in tedesco la particella può finire molto lontano dal verbo: «Ich rufe dich morgen nach der Arbeit an».`,
    examples: [
      ["Der Zug fährt um 9 Uhr ab.", "Il treno parte alle 9."],
      ["Ich lade dich zum Essen ein.", "Ti invito a cena."],
      ["Kommst du mit?", "Vieni con noi?"],
      ["Ich möchte morgen einkaufen.", "Domani vorrei fare la spesa."],
    ],
    exercises: [
      { p: "Ich ___ um sieben Uhr ___. (aufstehen)", a: ["stehe auf", "stehe … auf", "stehe ... auf"], h: "Scrivi le due parti separate da uno spazio.", e: "aufstehen → ich stehe … auf." },
      { p: "Wann ___ der Film ___? (anfangen)", a: ["fängt an", "fängt … an", "fängt ... an"], e: "anfangen → der Film fängt … an (anche cambio vocalico a → ä)." },
      { p: "Riordina: (ich / an / heute Abend / dich / rufe)", a: ["Ich rufe dich heute Abend an", "Heute Abend rufe ich dich an"], e: "Verbo in 2ª posizione, prefisso in fondo: Ich rufe dich heute Abend an." },
      { p: "Ich muss morgen ___. (einkaufen)", a: ["einkaufen"], e: "Con un modale l'infinito resta unito: einkaufen." },
    ],
    tags: ["verbi", "separabili", "ordine delle parole"],
  },
  {
    structure: "Komm! · Kommt! · Kommen Sie!",
    title: "L'imperativo",
    text: `
      L'imperativo ha tre forme:

      | a chi | come si forma | esempio |
      | du | radice (senza -st, senza du) | Komm! Mach! Warte! |
      | ihr | forma di ihr, senza pronome | Kommt! Macht! Wartet! |
      | Sie | infinito + Sie | Kommen Sie! Machen Sie! |

      - I verbi con cambio **e → i/ie** lo mantengono nella forma du: geben → **Gib**!, nehmen → **Nimm**!, lesen → **Lies**!, essen → **Iss**!
      - Quelli con **a → ä** no: fahren → **Fahr**!, schlafen → **Schlaf**!
      - **sein**: Sei! Seid! Seien Sie!
      - Con i verbi separabili il prefisso va in fondo: **Ruf** mich **an**! **Steigen** Sie hier **aus**!
      - Per ammorbidire si aggiungono **bitte**, **mal** o **doch**: «Komm doch mit!», «Gib mir mal das Salz.»
    `,
    examples: [
      ["Hilf mir bitte!", "Aiutami, per favore!"],
      ["Nehmen Sie Platz!", "Si accomodi!"],
      ["Seid leise, das Baby schläft!", "Fate silenzio, il bambino dorme!"],
      ["Mach bitte das Fenster zu!", "Chiudi la finestra, per favore!"],
    ],
    exercises: [
      { p: "(du, nehmen) ___ den Regenschirm mit!", a: ["Nimm"], e: "nehmen → du nimmst → Nimm!" },
      { p: "(Sie, warten) ___ ___ bitte hier!", a: ["Warten Sie"], e: "Forma Sie: infinito + Sie → Warten Sie!" },
      { p: "(ihr, sein) ___ pünktlich!", a: ["Seid"], e: "sein → ihr seid → Seid!" },
      { p: "(du, fahren) ___ langsam!", a: ["Fahr", "Fahre"], h: "a → ä non resta all'imperativo", e: "fahren → Fahr! (senza Umlaut)." },
    ],
    tags: ["verbi", "imperativo"],
  },
  {
    structure: "um 8 Uhr · am Montag · im Mai · von … bis",
    title: "Le preposizioni di tempo",
    text: `
      | preposizione | uso | esempio |
      | **um** | ora esatta | um 8 Uhr, um halb neun |
      | **am** | giorni, date, parti del giorno | am Montag, am 3. Mai, am Abend, am Wochenende |
      | **im** | mesi, stagioni, anni con «Jahr» | im Mai, im Sommer, im Jahr 2024 |
      | **in der** | notte, settimana | in der Nacht, in der Woche |
      | **von … bis** | da … a | von 9 bis 17 Uhr |
      | **ab** | a partire da | ab Montag |
      | **vor** | fa | vor zwei Jahren |
      | **seit** | da (azione che continua) | seit einem Jahr |
      | **nach / vor** | dopo / prima di | nach dem Essen, vor dem Kurs |

      Gli anni da soli non vogliono preposizione: «**2024** war ich in Berlin» oppure «im Jahr 2024».

      L'ora informale: **Viertel nach** acht (8:15), **Viertel vor** acht (7:45), **halb neun** (8:30 = «mezza verso le nove»!).
    `,
    compare: `«Halb neun» significa le **otto e mezza**, non le nove e mezza: si conta la mezz'ora che manca all'ora successiva. È uno degli errori più frequenti degli italiani.`,
    examples: [
      ["Der Kurs beginnt um halb neun.", "Il corso comincia alle otto e mezza."],
      ["Am Samstag gehen wir auf den Markt.", "Sabato andiamo al mercato."],
      ["Im August ist das Büro geschlossen.", "Ad agosto l'ufficio è chiuso."],
      ["Ich lerne seit drei Monaten Deutsch.", "Studio tedesco da tre mesi."],
      ["Vor zwei Jahren war ich in Wien.", "Due anni fa ero a Vienna."],
    ],
    exercises: [
      { p: "Wir treffen uns ___ 10 Uhr.", a: ["um"], c: ["um", "am", "im"], e: "Ora esatta → um.", w: { "am": "am si usa con i giorni e le parti del giorno.", "im": "im si usa con mesi e stagioni." } },
      { p: "___ Dienstag habe ich einen Termin.", a: ["Am"], c: ["Um", "Am", "Im"], e: "Giorni della settimana → am.", w: { "Um": "um si usa con l'ora esatta.", "Im": "im si usa con mesi e stagioni." } },
      { p: "___ Winter fahren wir Ski.", a: ["Im"], c: ["Um", "Am", "Im"], e: "Stagioni → im.", w: { "Um": "um si usa con l'ora esatta.", "Am": "am si usa con i giorni." } },
      { p: "Es ist 7:30 Uhr. Es ist halb ___.", a: ["acht"], h: "mezz'ora verso l'ora successiva", e: "7:30 = halb acht (mezza verso le otto)." },
      { p: "Ich wohne ___ fünf Jahren in Mailand.", a: ["seit"], c: ["seit", "vor", "ab"], e: "Azione iniziata nel passato che continua → seit.", w: { "vor": "vor fünf Jahren = cinque anni fa: l'azione sarebbe finita.", "ab": "ab indica un inizio, di solito futuro (ab Montag = da lunedì in poi)." } },
    ],
    tags: ["preposizioni", "tempo"],
  },
  {
    structure: "nach Berlin · in die Stadt · zum Arzt · aus Italien",
    title: "Dove vai? Da dove vieni? (nach, in, zu, aus, von)",
    text: `
      **Moto a luogo (wohin?)**
      | uso | preposizione | esempio |
      | città e paesi senza articolo | **nach** | nach München, nach Italien |
      | paesi con articolo, luoghi chiusi | **in** + acc. | in die Schweiz, ins Kino |
      | persone, negozi, istituzioni | **zu** + dat. | zum Arzt, zur Arbeit, zu Oma |
      | a casa | **nach Hause** | Ich gehe nach Hause. |

      **Stato in luogo (wo?)**
      | uso | preposizione | esempio |
      | città, paesi, luoghi chiusi | **in** + dat. | in Berlin, im Kino, in der Schweiz |
      | persone, negozi | **bei** + dat. | beim Arzt, bei Oma |
      | a casa | **zu Hause** | Ich bin zu Hause. |

      **Provenienza (woher?)**
      - **aus**: luogo di origine o da cui si esce → aus Italien, aus dem Kino.
      - **von**: da una persona o un punto → vom Arzt, von der Arbeit.

      Contrazioni: zu dem → **zum**, zu der → **zur**, in das → **ins**, in dem → **im**, bei dem → **beim**, von dem → **vom**.
    `,
    compare: `In italiano «vado dal medico» e «sono dal medico» usano la stessa preposizione; il tedesco distingue: zum Arzt (moto) / beim Arzt (stato). Così come «a casa»: nach Hause (moto) / zu Hause (stato).`,
    examples: [
      ["Ich fahre nächste Woche nach München.", "La settimana prossima vado a Monaco."],
      ["Gehen wir ins Kino?", "Andiamo al cinema?"],
      ["Ich muss zum Arzt. – Ich war gestern beim Arzt.", "Devo andare dal medico. – Ieri sono stato dal medico."],
      ["Ich komme aus Mailand.", "Vengo da Milano."],
      ["Ich gehe jetzt nach Hause. Ich bin um acht zu Hause.", "Ora vado a casa. Alle otto sono a casa."],
    ],
    exercises: [
      { p: "Wir fliegen ___ Berlin.", a: ["nach"], c: ["nach", "in", "zu"], e: "Città senza articolo → nach.", w: { "in": "in + città indica lo stato in luogo (ich bin in Berlin).", "zu": "zu si usa con persone ed edifici, non con le città." } },
      { p: "Ich gehe ___ Bäcker. (dal fornaio)", a: ["zum"], c: ["zum", "beim", "nach"], e: "Moto verso un negozio/persona → zu + dem → zum.", w: { "beim": "beim Bäcker = stato in luogo (sono dal fornaio); qui c'è movimento.", "nach": "nach si usa con città, paesi senza articolo e nach Hause, non con le persone." } },
      { p: "Sie arbeitet ___ Siemens.", a: ["bei"], c: ["bei", "zu", "nach"], e: "Stato presso un'azienda o una persona → bei.", w: { "zu": "zu indica movimento verso qualcuno.", "nach": "nach indica una destinazione geografica." } },
      { p: "Ich bleibe heute ___ Hause.", a: ["zu"], c: ["zu", "nach"], e: "Stato in luogo → zu Hause.", w: { "nach": "nach Hause = verso casa (movimento). Con bleiben si resta: zu Hause." } },
      { p: "Er fährt ___ Schweiz.", a: ["in die"], h: "die Schweiz ha l'articolo", e: "Paesi con articolo → in + accusativo: in die Schweiz." },
    ],
    tags: ["preposizioni", "luogo"],
  },
  {
    structure: "mit dem · mit der · mit den …n",
    title: "Il dativo: primo approccio",
    text: `
      Il **dativo** è il caso del complemento di termine («a chi?») e di molte preposizioni. Le preposizioni **aus, bei, mit, nach, seit, von, zu** (più gegenüber) vogliono **sempre il dativo**.

      | | maschile | femminile | neutro | plurale |
      | nominativo | der / ein | die / eine | das / ein | die |
      | dativo | **dem / einem** | **der / einer** | **dem / einem** | **den** + -n |

      - mit **dem** Bus, mit **der** U-Bahn, mit **dem** Auto, mit **den** Kinder**n**.
      - Al plurale il nome aggiunge **-n**: mit den Freunde**n** (ma: mit den Autos).

      Trucco per ricordare le preposizioni: «aus-bei-mit-nach-seit-von-zu» si canta sulla melodia del Danubio blu — prova!
    `,
    examples: [
      ["Ich fahre mit dem Fahrrad zur Arbeit.", "Vado al lavoro in bicicletta."],
      ["Wir wohnen seit einem Jahr in München.", "Abitiamo a Monaco da un anno."],
      ["Das Geschenk ist von meiner Schwester.", "Il regalo è di mia sorella."],
      ["Nach dem Kurs gehen wir in den Biergarten.", "Dopo il corso andiamo al Biergarten."],
    ],
    exercises: [
      { p: "Ich fahre mit ___ U-Bahn.", a: ["der"], h: "die U-Bahn", e: "mit + dativo; femminile → der." },
      { p: "Er wohnt bei ___ Eltern. (suoi)", a: ["seinen"], e: "bei + dativo plurale → seinen Eltern." },
      { p: "Seit ___ Woche regnet es. (una)", a: ["einer"], h: "die Woche", e: "seit + dativo; femminile → einer Woche." },
      { p: "Ich spiele mit den ___. (Kind, plurale)", a: ["Kindern"], e: "Dativo plurale: die Kinder → den Kindern." },
    ],
    tags: ["casi", "dativo", "preposizioni"],
  },
  {
    structure: "haben + … + Partizip II (ge-…-t)",
    title: "Il Perfekt con haben (verbi regolari)",
    text: `
      Il **Perfekt** è il passato della lingua parlata: corrisponde sia al passato prossimo sia, spesso, al passato remoto/imperfetto italiano nel racconto orale.

      Si forma con **haben** (o sein) coniugato in **2ª posizione** + **participio passato in fondo**.

      Participio dei verbi regolari: **ge- + radice + -t**
      - machen → **ge**mach**t**, kaufen → **ge**kauf**t**, spielen → **ge**spiel**t**
      - radice in -t/-d: arbeiten → **ge**arbeit**et**
      - verbi in **-ieren**: senza ge- → studiert, telefoniert, fotografiert
      - prefissi inseparabili (be-, ver-, er-…): senza ge- → bezahlt, verkauft, erklärt
      - prefissi separabili: il ge- va **in mezzo** → ein**ge**kauft, auf**ge**macht
    `,
    compare: `Struttura come il passato prossimo italiano (ho comprato = habe gekauft), ma il participio va **in fondo alla frase**: «Ich habe gestern im Supermarkt Brot gekauft.»`,
    examples: [
      ["Ich habe gestern viel gearbeitet.", "Ieri ho lavorato molto."],
      ["Was hast du am Wochenende gemacht?", "Cosa hai fatto nel fine settimana?"],
      ["Wir haben in Bologna studiert.", "Abbiamo studiato a Bologna."],
      ["Hast du schon bezahlt?", "Hai già pagato?"],
      ["Ich habe im Supermarkt eingekauft.", "Ho fatto la spesa al supermercato."],
    ],
    exercises: [
      { p: "Wir haben Pizza ___. (machen)", a: ["gemacht"], e: "machen → gemacht." },
      { p: "Ich habe die Rechnung schon ___. (bezahlen)", a: ["bezahlt"], h: "prefisso inseparabile be-", e: "be- è inseparabile → niente ge-: bezahlt." },
      { p: "Er hat in Wien ___. (studieren)", a: ["studiert"], e: "Verbi in -ieren → senza ge-: studiert." },
      { p: "Hast du schon ___? (einkaufen)", a: ["eingekauft"], e: "Separabile: ge- tra prefisso e radice → eingekauft." },
      { p: "Sie hat den ganzen Tag ___. (arbeiten)", a: ["gearbeitet"], e: "Radice in -t → ge-arbeit-et." },
    ],
    tags: ["verbi", "Perfekt", "passato"],
  },
  {
    structure: "sein + … + Partizip II · ge-…-en",
    title: "Il Perfekt con sein e i participi forti",
    text: `
      Alcuni verbi formano il Perfekt con **sein**:
      - verbi di **movimento** da un luogo a un altro: gehen, fahren, fliegen, kommen, laufen, reisen, aussteigen…
      - verbi di **cambiamento di stato**: aufstehen, einschlafen, aufwachen, werden, sterben, wachsen…
      - e inoltre: **sein, bleiben, passieren**.

      I **verbi forti** formano il participio in **-en**, spesso con cambio vocalico:
      | infinito | participio | ausiliare |
      | gehen | gegangen | sein |
      | kommen | gekommen | sein |
      | fahren | gefahren | sein |
      | bleiben | geblieben | sein |
      | sein | gewesen | sein |
      | essen | gegessen | haben |
      | trinken | getrunken | haben |
      | sehen | gesehen | haben |
      | schreiben | geschrieben | haben |
      | nehmen | genommen | haben |

      I verbi **misti** hanno ge-…-t con cambio vocalico: bringen → gebracht, denken → gedacht, wissen → gewusst, kennen → gekannt.
    `,
    compare: `Come in italiano, i verbi di movimento usano «essere» (sono andato = ich bin gegangen). Ma attenzione: «ho viaggiato» → ich **bin** gereist; «sono stato» → ich **bin** gewesen. Al Sud (Baviera) si sente anche «ich bin gesessen/gestanden/gelegen».`,
    examples: [
      ["Wir sind nach München gefahren.", "Siamo andati a Monaco."],
      ["Ich bin um sechs aufgestanden.", "Mi sono alzato alle sei."],
      ["Wo bist du gestern gewesen?", "Dove sei stato ieri?"],
      ["Er hat ein Weißbier getrunken.", "Ha bevuto una birra bianca."],
      ["Was ist passiert?", "Cos'è successo?"],
    ],
    exercises: [
      { p: "Ich ___ gestern ins Kino gegangen.", a: ["bin"], c: ["bin", "habe"], e: "gehen è un verbo di movimento → sein: ich bin gegangen.", w: { "habe": "gehen indica uno spostamento: il Perfekt si forma con sein." } },
      { p: "Wir haben im Restaurant Fisch ___. (essen)", a: ["gegessen"], e: "essen → gegessen (forte)." },
      { p: "Der Zug ___ pünktlich angekommen.", a: ["ist"], c: ["ist", "hat"], e: "ankommen = movimento → sein.", w: { "hat": "ankommen è un verbo di movimento: Perfekt con sein." } },
      { p: "Ich habe dir eine E-Mail ___. (schreiben)", a: ["geschrieben"], e: "schreiben → geschrieben." },
      { p: "Wie lange ___ ihr in Berlin geblieben?", a: ["seid"], e: "bleiben vuole sein → ihr seid geblieben." },
    ],
    tags: ["verbi", "Perfekt", "passato"],
  },
  {
    structure: "ich war · ich hatte",
    title: "Il Präteritum di sein e haben",
    text: `
      Anche nella lingua parlata, per **sein** e **haben** (e per i modali) si preferisce il **Präteritum** al Perfekt: «Ich **war** in Berlin» è più naturale di «Ich bin in Berlin gewesen».

      | persona | sein | haben |
      | ich | war | hatte |
      | du | warst | hattest |
      | er/sie/es | war | hatte |
      | wir | waren | hatten |
      | ihr | wart | hattet |
      | sie/Sie | waren | hatten |

      Ricorda: **ich** ed **er** hanno la stessa forma (war, hatte).
    `,
    compare: `«Ich war» copre sia «ero» sia «sono stato» (e «fui»): il tedesco non distingue imperfetto e passato prossimo come l'italiano.`,
    examples: [
      ["Gestern war ich sehr müde.", "Ieri ero molto stanco."],
      ["Wir hatten keine Zeit.", "Non avevamo tempo."],
      ["Wie war der Urlaub? – Super!", "Com'è andata la vacanza? – Fantastica!"],
      ["Warst du schon mal in Bayern?", "Sei mai stato in Baviera?"],
    ],
    exercises: [
      { p: "Letzte Woche ___ ich krank. (ero)", a: ["war"], e: "sein → ich war." },
      { p: "___ du gestern Zeit? (avevi)", a: ["Hattest"], e: "haben → du hattest." },
      { p: "Wir ___ im Sommer in Italien. (eravamo)", a: ["waren"], e: "sein → wir waren." },
      { p: "Ihr ___ Glück! (avete avuto)", a: ["hattet"], e: "haben → ihr hattet." },
    ],
    tags: ["verbi", "Präteritum", "passato"],
  },
  {
    structure: "eins, zwei, drei … einundzwanzig",
    title: "I numeri e i prezzi",
    text: `
      - 0–12: null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf
      - 13–19: drei**zehn**, vier**zehn** … (attenzione: **sech**zehn, **sieb**zehn)
      - decine: zwanzig, dreißig (con ß!), vierzig, fünfzig, **sech**zig, **sieb**zig, achtzig, neunzig, hundert
      - **21–99: prima l'unità, poi la decina**: 21 = **ein**und**zwanzig** («uno-e-venti»), 47 = siebenundvierzig
      - 100 = (ein)hundert, 1000 = (ein)tausend, 1.000.000 = eine Million

      Prezzi: 3,50 € = «drei Euro fünfzig». Anni: 1998 = neunzehnhundertachtundneunzig; 2024 = zweitausendvierundzwanzig.

      I numeri si scrivono come una sola parola: 345 = dreihundertfünfundvierzig.
    `,
    compare: `L'inversione unità-decina (vierundzwanzig = «quattro e venti») esiste anche nell'inglese antico («four-and-twenty blackbirds»). Per gli italiani è la difficoltà principale nei numeri di telefono e nei prezzi: esercitati ad ascoltarli.`,
    examples: [
      ["Das kostet vierundzwanzig Euro neunzig.", "Costa ventiquattro euro e novanta."],
      ["Meine Telefonnummer ist null-acht-neun …", "Il mio numero di telefono è zero-otto-nove …"],
      ["Ich bin fünfunddreißig Jahre alt.", "Ho trentacinque anni."],
      ["Wir wohnen in der Goethestraße 17.", "Abitiamo in via Goethe 17."],
    ],
    exercises: [
      { p: "Scrivi in lettere: 21", a: ["einundzwanzig"], e: "Unità + und + decina: ein-und-zwanzig." },
      { p: "Scrivi in lettere: 67", a: ["siebenundsechzig"], e: "sieben-und-sechzig (sechzig senza s finale di sechs)." },
      { p: "Scrivi in lettere: 30", a: ["dreißig"], e: "30 = dreißig, con ß (non -zig)." },
      { p: "«Achtundfünfzig» è il numero…", a: ["58"], c: ["85", "58", "48"], e: "acht (8) und fünfzig (50) = 58.", w: { "85": "85 è fünfundachtzig: in tedesco le unità si dicono prima delle decine.", "48": "48 è achtundvierzig: fünfzig = 50." } },
    ],
    tags: ["numeri"],
  },
  {
    structure: "…, und / aber / oder / denn / sondern …",
    title: "I connettivi coordinanti (posizione 0)",
    text: `
      Questi cinque connettivi collegano due frasi principali **senza cambiare l'ordine delle parole**: occupano la cosiddetta «posizione 0» e dopo di loro il verbo resta in 2ª posizione.

      | connettivo | significato |
      | **und** | e |
      | **aber** | ma |
      | **oder** | o, oppure |
      | **denn** | perché, poiché (spiegazione) |
      | **sondern** | ma, bensì (dopo una negazione) |

      - Ich bleibe zu Hause, **denn** ich **bin** krank. (verbo in 2ª posizione)
      - Confronta con **weil** (A2), dopo cui il verbo va in fondo: …, weil ich krank **bin**.
      - **aber** vs **sondern**: «Ich komme nicht heute, **sondern** morgen» (correzione); «Das Hotel ist klein, **aber** schön» (contrasto).
    `,
    compare: `Mnemonica: «ADUSO» (aber, denn, und, sondern, oder) — i connettivi che non contano. In italiano «perché» va bene sia per denn sia per weil; in tedesco cambiano l'ordine delle parole.`,
    examples: [
      ["Ich lerne Deutsch, denn ich will in München arbeiten.", "Studio tedesco perché voglio lavorare a Monaco."],
      ["Möchtest du Tee oder Kaffee?", "Vuoi tè o caffè?"],
      ["Das Essen war gut, aber teuer.", "Il cibo era buono, ma caro."],
      ["Er kommt nicht aus Österreich, sondern aus der Schweiz.", "Non viene dall'Austria, ma dalla Svizzera."],
    ],
    exercises: [
      { p: "Ich trinke keinen Wein, ___ Bier.", a: ["sondern"], c: ["aber", "sondern", "denn"], e: "Dopo una negazione, per correggere → sondern.", w: { "aber": "aber aggiunge un contrasto, ma non sostituisce ciò che è stato negato: dopo kein/nicht si usa sondern.", "denn": "denn introduce una causa (perché)." } },
      { p: "Ich gehe ins Bett, ___ ich bin müde.", a: ["denn"], c: ["denn", "aber", "oder"], e: "Spiegazione con verbo in 2ª posizione → denn.", w: { "aber": "aber = ma: qui serve la causa.", "oder": "oder = oppure: qui serve la causa." } },
      { p: "Riordina: Wir gehen spazieren, aber (regnet / es)", a: ["es regnet", "Wir gehen spazieren, aber es regnet"], e: "Dopo aber l'ordine non cambia: es regnet." },
    ],
    tags: ["connettivi", "ordine delle parole"],
  },
  {
    structure: "gern · lieber · am liebsten",
    title: "Esprimere preferenze: gern, lieber, am liebsten",
    text: `
      Per dire che una cosa ci **piace fare** si usa il verbo + **gern**:
      - Ich schwimme **gern**. = Mi piace nuotare.
      - Ich schwimme **nicht gern**. = Non mi piace nuotare.

      Gradi: **gern → lieber → am liebsten**
      - Ich trinke gern Tee, aber ich trinke **lieber** Kaffee. Am **liebsten** trinke ich Wasser.

      Per i **nomi** (cibi, persone, cose) si usa **mögen**: «Ich **mag** Käse», «Ich **mag** dich». Per desideri cortesi si usa **möchten** (vorrei): «Ich **möchte** einen Tee».

      Con le cose che piacciono per l'aspetto si usa **gefallen** + dativo: «Die Stadt **gefällt mir**.»
    `,
    compare: `«Mi piace» non ha un unico equivalente: azioni → gern; cibi e persone → mögen; aspetto/esperienza → gefallen; sapore → schmecken («Das schmeckt mir» = mi piace questo cibo).`,
    examples: [
      ["Ich koche gern italienisch.", "Mi piace cucinare italiano."],
      ["Gehst du lieber ins Kino oder ins Theater?", "Preferisci andare al cinema o a teatro?"],
      ["Am liebsten esse ich Pizza.", "Più di tutto mi piace mangiare la pizza."],
      ["Wie gefällt dir München? – Sehr gut!", "Ti piace Monaco? – Moltissimo!"],
    ],
    exercises: [
      { p: "Ich tanze ___. (mi piace ballare)", a: ["gern", "gerne"], e: "Azione che piace → verbo + gern." },
      { p: "Ich trinke gern Bier, aber ___ trinke ich Wein. (più di tutto)", a: ["am liebsten"], e: "Grado massimo → am liebsten." },
      { p: "Ich ___ Schokolade. (mi piace, nome)", a: ["mag"], c: ["mag", "möchte", "gern"], e: "Con un nome → mögen: ich mag Schokolade.", w: { "möchte": "ich möchte Schokolade = vorrei della cioccolata (adesso), non un gusto generale.", "gern": "gern è un avverbio e vuole un verbo: ich esse gern Schokolade." } },
    ],
    tags: ["preferenze", "verbi"],
  },
];
