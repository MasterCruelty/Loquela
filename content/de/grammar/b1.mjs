// Grammatica B1.

export default [
  {
    structure: "ich ging · ich machte · ich brachte",
    title: "Il Präteritum di tutti i verbi (narrazione)",
    text: `
      Il **Präteritum** è il passato della **lingua scritta**: romanzi, giornali, biografie, fiabe. Nel parlato si usa solo per sein, haben, i modali e pochi verbi frequenti (es gab, ich wusste, ich dachte, ich fand).

      **Verbi deboli**: radice + **-te** + desinenze
      | ich machte | du machtest | er machte | wir machten | ihr machtet | sie machten |
      (radice in -t/-d: arbeit**ete**)

      **Verbi forti**: radice con **cambio vocalico**, nessuna desinenza a ich/er
      | ich kam | du kamst | er kam | wir kamen | ihr kamt | sie kamen |

      **Verbi misti**: cambio vocalico + -te: bringen → brach**te**, denken → dach**te**, kennen → kann**te**, wissen → wuss**te**.

      Forti frequenti: gehen → ging, kommen → kam, sehen → sah, geben → gab, nehmen → nahm, finden → fand, sprechen → sprach, fahren → fuhr, schreiben → schrieb, bleiben → blieb, stehen → stand, sitzen → saß, liegen → lag, essen → aß, trinken → trank, lesen → las, laufen → lief, rufen → rief, schlafen → schlief.

      Il coniugatore del Prontuario mostra il Präteritum di qualsiasi verbo.
    `,
    compare: `Il Präteritum copre sia l'imperfetto sia il passato remoto italiano: «Er kam nach Hause» = tornava / tornò a casa. Il tedesco non distingue aspetto (durata) come l'italiano.`,
    examples: [
      ["Es war einmal ein König, der hatte drei Töchter.", "C'era una volta un re che aveva tre figlie."],
      ["Mozart kam 1756 in Salzburg zur Welt.", "Mozart nacque a Salisburgo nel 1756."],
      ["Als ich ankam, regnete es.", "Quando arrivai, pioveva."],
      ["Er nahm den Koffer und ging.", "Prese la valigia e se ne andò."],
    ],
    exercises: [
      { p: "Gestern ___ (gehen) ich früh ins Bett.", a: ["ging"], e: "gehen → ging (forte)." },
      { p: "Wir ___ (wohnen) damals in Rom.", a: ["wohnten"], e: "Debole: wohn-te-n → wir wohnten." },
      { p: "Er ___ (bringen) Blumen mit.", a: ["brachte"], e: "Misto: bringen → brachte." },
      { p: "Sie ___ (schreiben) einen langen Brief.", a: ["schrieb"], e: "schreiben → schrieb." },
      { p: "Ich ___ (wissen) das nicht.", a: ["wusste"], e: "wissen → wusste." },
    ],
    tags: ["verbi", "Präteritum", "passato"],
  },
  {
    structure: "hatte/war + Partizip II · nachdem …",
    title: "Il Plusquamperfekt e nachdem",
    text: `
      Il **Plusquamperfekt** (trapassato) indica un'azione **anteriore** a un'altra nel passato. Si forma con il Präteritum di **haben/sein** + participio:

      - Ich **hatte** schon **gegessen**, als er kam. (avevo già mangiato)
      - Der Zug **war** schon **abgefahren**. (era già partito)

      Si usa spesso con **nachdem** (dopo che), che vuole il **verbo in fondo**. Concordanza dei tempi:
      | subordinata con nachdem | principale |
      | Plusquamperfekt | Präteritum o Perfekt |
      | Perfekt | Präsens |

      - **Nachdem** wir **gegessen hatten**, **gingen** wir spazieren.
      - **Nachdem** ich die Arbeit **beendet habe**, **gehe** ich nach Hause.
    `,
    compare: `Come il trapassato prossimo italiano («avevo mangiato»), con la stessa scelta di ausiliare. Attenzione a «dopo + infinito passato» («dopo aver mangiato»): in tedesco serve una frase completa con nachdem.`,
    examples: [
      ["Als ich am Bahnhof ankam, war der Zug schon abgefahren.", "Quando arrivai in stazione il treno era già partito."],
      ["Nachdem er das Studium beendet hatte, zog er nach München.", "Dopo aver finito gli studi si trasferì a Monaco."],
      ["Ich hatte die Tür nicht abgeschlossen.", "Non avevo chiuso la porta a chiave."],
    ],
    exercises: [
      { p: "Nachdem wir gefrühstückt ___, fuhren wir los.", a: ["hatten"], e: "Azione anteriore nel passato → Plusquamperfekt: gefrühstückt hatten." },
      { p: "Er war müde, weil er schlecht geschlafen ___.", a: ["hatte"], e: "schlafen usa haben → hatte geschlafen." },
      { p: "Als wir kamen, ___ die anderen schon gegangen.", a: ["waren"], e: "gehen usa sein → waren gegangen." },
    ],
    tags: ["verbi", "passato", "subordinate"],
  },
  {
    structure: "werden + Partizip II (… wird gebaut)",
    title: "Il passivo presente (Vorgangspassiv)",
    text: `
      Il passivo mette al centro **l'azione** o l'oggetto che la subisce, non chi la compie. Si forma con **werden** + **participio passato** in fondo.

      | attivo | passivo |
      | Der Koch **macht** die Pizza. | Die Pizza **wird** (vom Koch) **gemacht**. |

      Coniugazione di werden: ich werde, du wirst, er **wird**, wir werden, ihr werdet, sie werden.

      - L'**oggetto** (accusativo) della frase attiva diventa **soggetto** (nominativo): den Tisch → **der** Tisch wird …
      - Chi compie l'azione (spesso omesso) si esprime con **von + dativo** (persone) o **durch + accusativo** (mezzo, causa).
      - Il passivo è frequentissimo in descrizioni di **processi**, ricette, istruzioni, notizie: «In Bayern wird viel Bier getrunken.»
      - **Passivo impersonale** (senza soggetto): «Hier wird nicht geraucht.» = qui non si fuma. «Sonntags wird nicht gearbeitet.»
    `,
    compare: `L'italiano forma il passivo con «essere» o «venire» («la pizza viene fatta»): il tedesco usa werden, proprio come il nostro «venire». Non usare sein, che indica uno stato (vedi B2, Zustandspassiv). Il passivo impersonale si traduce col «si»: «Hier wird gefeiert» = qui si fa festa.`,
    examples: [
      ["Das Oktoberfest wird jedes Jahr in München gefeiert.", "L'Oktoberfest viene festeggiata ogni anno a Monaco."],
      ["Die Weißwurst wird vor zwölf Uhr gegessen.", "La Weißwurst si mangia prima di mezzogiorno."],
      ["Die Brücke wird gerade repariert.", "Il ponte è in riparazione."],
      ["Hier wird Deutsch gesprochen.", "Qui si parla tedesco."],
      ["Das Paket wird morgen vom Postboten gebracht.", "Il pacco verrà portato domani dal postino."],
    ],
    exercises: [
      { p: "Das Haus ___ gerade renoviert.", a: ["wird"], c: ["wird", "ist", "hat"], e: "Passivo presente → werden: das Haus wird renoviert.", w: { "ist": "ist renoviert descrive il risultato (è già ristrutturata); gerade dice che i lavori sono in corso.", "hat": "hat renoviert è attivo: sarebbe la casa a ristrutturare qualcosa." } },
      { p: "Trasforma al passivo: Man baut hier ein Hotel.", a: ["Hier wird ein Hotel gebaut", "Ein Hotel wird hier gebaut"], e: "ein Hotel (acc.) diventa soggetto: Hier wird ein Hotel gebaut." },
      { p: "Die Briefe ___ heute verschickt. (plurale)", a: ["werden"], e: "Soggetto plurale → werden." },
      { p: "Im Biergarten wird viel ___. (trinken)", a: ["getrunken"], e: "Passivo impersonale: es wird getrunken." },
      { p: "Der Patient wird ___ dem Arzt untersucht.", a: ["von"], c: ["von", "durch", "mit"], e: "Agente persona → von + dativo.", w: { "durch": "durch indica il mezzo o la causa (durch einen Sturm); la persona che agisce vuole von.", "mit": "mit indica lo strumento (mit einem Gerät)." } },
    ],
    tags: ["passivo", "verbi"],
  },
  {
    structure: "wurde + Partizip II · ist … worden",
    title: "Il passivo al passato (Präteritum e Perfekt)",
    text: `
      **Präteritum passivo**: **wurde** + participio
      - Das Schloss **wurde** im 19. Jahrhundert **gebaut**.

      **Perfekt passivo**: **sein** + participio + **worden** (non «geworden»!)
      - Das Schloss **ist** im 19. Jahrhundert **gebaut worden**.

      | tempo | forma | esempio |
      | Präsens | wird + P II | Das Auto wird repariert. |
      | Präteritum | wurde + P II | Das Auto wurde repariert. |
      | Perfekt | ist + P II + worden | Das Auto ist repariert worden. |
      | Plusquamperfekt | war + P II + worden | Das Auto war repariert worden. |

      Nei racconti scritti e nelle notizie si preferisce il **Präteritum** (wurde).

      **worden** si usa solo nel passivo; **geworden** è il participio di werden = diventare: «Er ist Arzt geworden» (è diventato medico).
    `,
    compare: `«È stato costruito» = ist gebaut worden. L'italiano usa due volte «essere», il tedesco sein + worden. Errore tipico: *«ist gebaut geworden».`,
    examples: [
      ["Neuschwanstein wurde von König Ludwig II. gebaut.", "Neuschwanstein fu costruito da re Ludwig II."],
      ["Mein Fahrrad ist gestohlen worden!", "Mi hanno rubato la bici!"],
      ["Der Flug wurde wegen des Wetters gestrichen.", "Il volo è stato cancellato a causa del maltempo."],
      ["Wann ist das Rathaus gebaut worden?", "Quando è stato costruito il municipio?"],
    ],
    exercises: [
      { p: "Das Fenster ___ gestern repariert. (Präteritum)", a: ["wurde"], e: "Präteritum passivo → wurde + participio." },
      { p: "Der Täter ist gestern verhaftet ___.", a: ["worden"], c: ["worden", "geworden", "gewesen"], e: "Perfekt passivo → sein + participio + worden.", w: { "geworden": "geworden è il participio di werden = diventare; nel passivo si perde il ge-: worden.", "gewesen": "gewesen è il participio di sein: ist verhaftet gewesen descriverebbe uno stato." } },
      { p: "Trasforma al Perfekt passivo: Man hat die Straße gesperrt.", a: ["Die Straße ist gesperrt worden"], e: "die Straße → soggetto; ist … gesperrt worden." },
      { p: "Die Bücher ___ 1990 gedruckt. (Präteritum, plurale)", a: ["wurden"], e: "Plurale → wurden." },
    ],
    tags: ["passivo", "verbi", "passato"],
  },
  {
    structure: "Modalverb + Partizip II + werden",
    title: "Il passivo con i verbi modali",
    text: `
      Con un modale, il passivo si forma con **modale coniugato** + **participio** + **werden** (infinito passivo) in fondo:

      - Man **muss** das Auto **reparieren**. → Das Auto **muss repariert werden**.
      - Man **kann** das Problem **lösen**. → Das Problem **kann gelöst werden**.
      - Hier **darf nicht geraucht werden**.

      Al passato si usa il Präteritum del modale:
      - Das Formular **musste** bis Freitag **ausgefüllt werden**.

      Nelle subordinate il modale va in fondo: …, weil das Auto repariert werden **muss**.
    `,
    compare: `«Deve essere riparato» = muss repariert werden. L'ordine finale (participio + werden) è l'inverso di quello italiano («essere riparato»).`,
    examples: [
      ["Die Rechnung muss bis Ende des Monats bezahlt werden.", "La fattura deve essere pagata entro fine mese."],
      ["Tickets können online gekauft werden.", "I biglietti si possono comprare online."],
      ["Im Museum darf nicht fotografiert werden.", "Nel museo non si possono fare foto."],
      ["Der Termin musste verschoben werden.", "Si è dovuto rimandare l'appuntamento."],
    ],
    exercises: [
      { p: "Die Wohnung muss renoviert ___.", a: ["werden"], e: "Modale + participio + werden." },
      { p: "Trasforma: Man kann das Fenster öffnen.", a: ["Das Fenster kann geöffnet werden"], e: "Das Fenster kann geöffnet werden." },
      { p: "Hier ___ nicht geparkt werden. (non si può)", a: ["darf"], e: "Divieto → darf nicht … werden." },
    ],
    tags: ["passivo", "modali"],
  },
  {
    structure: "der Mann, der … · die Frau, die … · das Kind, das …",
    title: "Le frasi relative: nominativo e accusativo",
    text: `
      Le **frasi relative** danno informazioni su un nome. Il pronome relativo è quasi identico all'articolo determinativo, e il **verbo va in fondo** (è una subordinata, preceduta da virgola).

      Il pronome relativo prende:
      - **genere e numero** dal nome a cui si riferisce;
      - **caso** dalla sua funzione **dentro la relativa**.

      | | maschile | femminile | neutro | plurale |
      | nominativo | der | die | das | die |
      | accusativo | **den** | die | das | die |

      - Das ist der Mann. **Der** Mann wohnt neben mir. → Das ist der Mann, **der** neben mir **wohnt**. (soggetto → nominativo)
      - Das ist der Mann. Ich habe **den** Mann gestern gesehen. → Das ist der Mann, **den** ich gestern gesehen **habe**. (oggetto → accusativo)

      La relativa si mette subito dopo il nome, anche in mezzo alla frase principale: «Der Film, **den** wir gesehen haben, war super.»
    `,
    compare: `L'italiano ha «che» per soggetto e oggetto («l'uomo che abita… / l'uomo che ho visto»); il tedesco distingue: der / den. E la virgola è obbligatoria, anche dove l'italiano non la mette.`,
    examples: [
      ["Das ist der Kollege, der aus Wien kommt.", "Questo è il collega che viene da Vienna."],
      ["Wie heißt das Restaurant, das du mir empfohlen hast?", "Come si chiama il ristorante che mi hai consigliato?"],
      ["Die Frau, die dort steht, ist meine Lehrerin.", "La donna che sta lì è la mia insegnante."],
      ["Der Kuchen, den Oma gebacken hat, ist lecker.", "La torta che ha fatto la nonna è buonissima."],
      ["Die Leute, die hier wohnen, sind sehr nett.", "Le persone che abitano qui sono molto gentili."],
    ],
    exercises: [
      { p: "Das ist der Zug, ___ nach Salzburg fährt.", a: ["der"], c: ["der", "den", "die"], e: "Il treno è soggetto della relativa → nominativo maschile: der.", w: { "den": "den è accusativo; qui il relativo è il soggetto di fährt.", "die": "die è femminile o plurale; der Zug è maschile." } },
      { p: "Das ist der Zug, ___ ich jeden Tag nehme.", a: ["den"], c: ["der", "den", "die"], e: "Il treno è oggetto di nehmen → accusativo maschile: den.", w: { "der": "der è nominativo; qui il soggetto è ich e il relativo è l'oggetto.", "die": "die è femminile o plurale; der Zug è maschile." } },
      { p: "Ich suche eine Wohnung, ___ einen Balkon hat.", a: ["die"], e: "die Wohnung, soggetto → die." },
      { p: "Das Buch, ___ du mir geschenkt hast, ist toll.", a: ["das"], e: "das Buch, oggetto → das (neutro: nominativo = accusativo)." },
      { p: "Unisci: Ich kenne den Mann. Der Mann arbeitet bei Siemens.", a: ["Ich kenne den Mann, der bei Siemens arbeitet"], e: "…, der bei Siemens arbeitet (verbo in fondo)." },
    ],
    tags: ["relative", "subordinate"],
  },
  {
    structure: "dem · der · denen · dessen · deren · mit dem …",
    title: "Le frasi relative: dativo, genitivo e con preposizione",
    text: `
      Al **dativo** e al **genitivo** i pronomi relativi si distinguono dall'articolo in alcune forme (in grassetto):

      | | maschile | femminile | neutro | plurale |
      | nominativo | der | die | das | die |
      | accusativo | den | die | das | die |
      | dativo | dem | der | dem | **denen** |
      | genitivo | **dessen** | **deren** | **dessen** | **deren** |

      - **Dativo**: Das ist die Freundin, **der** ich das Buch geschenkt habe. (a cui)
      - **Plurale dativo**: Die Kollegen, mit **denen** ich arbeite, sind nett.
      - **Genitivo** (= «il cui»): Der Mann, **dessen** Auto kaputt ist, … / Die Frau, **deren** Sohn …

      Con una **preposizione**, questa va **davanti** al pronome e ne decide il caso:
      - Die Stadt, **in der** ich wohne, … (wohnen in + dat.)
      - Der Freund, **auf den** ich warte, … (warten auf + acc.)
      - Das Thema, **über das** wir sprechen, …
    `,
    compare: `Come «a cui / con cui / di cui / il cui» in italiano, la preposizione sta prima del pronome. In tedesco non si può lasciarla in fondo come in inglese («the friend I'm waiting for»).`,
    examples: [
      ["Das ist der Kollege, mit dem ich das Projekt mache.", "Questo è il collega con cui faccio il progetto."],
      ["Die Stadt, in der ich geboren bin, liegt am Meer.", "La città in cui sono nato è sul mare."],
      ["Der Nachbar, dessen Hund immer bellt, ist umgezogen.", "Il vicino il cui cane abbaia sempre si è trasferito."],
      ["Die Freunde, denen ich geholfen habe, haben mich eingeladen.", "Gli amici che ho aiutato mi hanno invitato."],
      ["Das ist etwas, worüber ich nicht sprechen möchte.", "È qualcosa di cui non vorrei parlare."],
    ],
    exercises: [
      { p: "Der Mann, ___ ich geholfen habe, war sehr dankbar.", a: ["dem"], h: "helfen + dativo", e: "helfen regge il dativo → maschile dem." },
      { p: "Die Leute, mit ___ ich arbeite, kommen aus Spanien.", a: ["denen"], e: "mit + dativo plurale → denen." },
      { p: "Die Frau, ___ Tochter in Berlin studiert, ist Ärztin.", a: ["deren"], e: "«la cui» riferito a femminile → deren." },
      { p: "Das Kind, ___ Fahrrad gestohlen wurde, weint.", a: ["dessen"], e: "«il cui» riferito a neutro → dessen." },
      { p: "Das Hotel, in ___ wir wohnen, ist sehr ruhig.", a: ["dem"], h: "wohnen in + dativo", e: "in + dativo neutro → in dem (anche: in dem = wo)." },
    ],
    tags: ["relative", "subordinate", "casi"],
  },
  {
    structure: "…, wo … · …, was … · Wer …, (der) …",
    title: "Relative con wo, was e wer",
    text: `
      - **wo** si usa per **luoghi** (al posto di in dem/in der): Die Stadt, **wo** ich wohne, … È obbligatorio dopo nomi di città e paesi: München, **wo** ich arbeite, …
      - **was** si usa dopo **alles, nichts, etwas, vieles, das** e dopo un **superlativo neutro sostantivato**:
        - Alles, **was** du sagst, stimmt.
        - Das ist das Beste, **was** ich je gegessen habe.
        - e per riferirsi a **un'intera frase**: Er ist nicht gekommen, **was** mich ärgert. (cosa che mi irrita)
      - **wer … (der)** = chi (generico): **Wer** zu spät kommt, (**der**) muss zahlen. Wer A1 gemacht hat, kann A2 machen.
    `,
    compare: `«Tutto ciò che» = alles, was (non *«alles, das»). «Il che» riferito a una frase = was.`,
    examples: [
      ["Das ist das Café, wo wir uns kennengelernt haben.", "Questo è il bar dove ci siamo conosciuti."],
      ["Ich habe nichts gefunden, was mir gefällt.", "Non ho trovato niente che mi piaccia."],
      ["Er hat die Prüfung bestanden, was alle überrascht hat.", "Ha superato l'esame, il che ha sorpreso tutti."],
      ["Wer viel übt, macht schnell Fortschritte.", "Chi si esercita molto fa progressi rapidi."],
    ],
    exercises: [
      { p: "Das ist alles, ___ ich weiß.", a: ["was"], c: ["was", "das", "wo"], e: "Dopo alles → was.", w: { "das": "Dopo alles, nichts, etwas il relativo è was.", "wo": "wo si riferisce a un luogo." } },
      { p: "In Salzburg, ___ Mozart geboren wurde, gibt es viele Touristen.", a: ["wo"], c: ["wo", "was", "die"], e: "Riferito a una città → wo.", w: { "was": "was si riferisce a parole come alles o a un'intera frase, non a un luogo.", "die": "Con i nomi di città il relativo di luogo è wo." } },
      { p: "___ nicht arbeitet, soll auch nicht essen.", a: ["Wer"], c: ["Wer", "Was", "Der"], e: "Soggetto generico «chi» → wer.", w: { "Was": "was = ciò che: si riferisce a cose.", "Der": "Senza un nome a cui riferirsi, «chi» si dice wer." } },
    ],
    tags: ["relative"],
  },
  {
    structure: "Wenn ich … hätte/wäre/würde …",
    title: "Konjunktiv II presente: desideri e ipotesi irreali",
    text: `
      Il **Konjunktiv II** esprime ciò che **non è reale**: desideri, ipotesi, condizioni irreali. Corrisponde a congiuntivo imperfetto + condizionale italiani.

      **Forme**:
      - per quasi tutti i verbi: **würde** + infinito → ich würde fahren, er würde kommen
      - forme proprie molto usate: **wäre** (sein), **hätte** (haben), e i modali **könnte, müsste, dürfte, sollte, wollte, möchte**
      - forme proprie più rare (scritto): käme, ginge, wüsste, gäbe, bliebe

      | | sein | haben | können |
      | ich | wäre | hätte | könnte |
      | du | wärst | hättest | könntest |
      | er | wäre | hätte | könnte |
      | wir | wären | hätten | könnten |

      **Periodo ipotetico irreale**:
      - **Wenn** ich Zeit **hätte**, **würde** ich mehr **reisen**.
      - (senza wenn, verbo in 1ª posizione) **Hätte** ich Zeit, würde ich mehr reisen.

      **Desideri**:
      - Wenn ich doch mehr Zeit **hätte**! / Ich **wünschte**, ich **wäre** in München!
    `,
    compare: `«Se avessi tempo, viaggerei di più»: in italiano congiuntivo nella condizione e condizionale nella conseguenza. In tedesco Konjunktiv II in **entrambe** le parti (hätte … würde). Mai «würde» dopo «wenn» con sein/haben: «wenn ich reich wäre», non *«wenn ich reich sein würde».`,
    examples: [
      ["Wenn ich reich wäre, würde ich ein Haus am Starnberger See kaufen.", "Se fossi ricco comprerei una casa sul lago di Starnberg."],
      ["Wenn das Wetter besser wäre, könnten wir wandern.", "Se il tempo fosse migliore potremmo fare un'escursione."],
      ["Ich hätte gern mehr Freizeit.", "Vorrei avere più tempo libero."],
      ["Wenn ich du wäre, würde ich das nicht machen.", "Se fossi in te non lo farei."],
      ["Ich wünschte, ich könnte besser Deutsch sprechen.", "Vorrei saper parlare meglio il tedesco."],
    ],
    exercises: [
      { p: "Wenn ich Zeit ___, würde ich dich besuchen. (avessi)", a: ["hätte"], e: "haben → hätte." },
      { p: "Wenn es nicht so teuer ___, würden wir bleiben. (fosse)", a: ["wäre"], e: "sein → wäre." },
      { p: "Wenn ich mehr Geld hätte, ___ ich eine Weltreise machen.", a: ["würde"], e: "Conseguenza → würde + infinito." },
      { p: "An deiner Stelle ___ ich zum Arzt gehen.", a: ["würde"], e: "Consiglio ipotetico → würde." },
      { p: "Trasforma in desiderio irreale: Ich habe kein Auto.", a: ["Wenn ich doch ein Auto hätte", "Ich wünschte, ich hätte ein Auto", "Wenn ich nur ein Auto hätte"], e: "Wenn ich doch ein Auto hätte! / Ich wünschte, ich hätte ein Auto." },
    ],
    tags: ["Konjunktiv II", "periodo ipotetico"],
  },
  {
    structure: "hätte/wäre + Partizip II",
    title: "Konjunktiv II passato: ipotesi sul passato",
    text: `
      Per parlare di qualcosa che **non è successo** nel passato si usa il Konjunktiv II passato:

      **hätte / wäre** + participio passato (stessa scelta di ausiliare del Perfekt)

      - **Wenn** ich das **gewusst hätte**, **wäre** ich **gekommen**.
        (Se l'avessi saputo, sarei venuto.)
      - **Hätte** ich das gewusst, hätte ich dir geholfen.

      Usi tipici:
      - rimpianti: Ich **hätte** mehr **lernen sollen**. (vedi B2: doppio infinito)
      - rimproveri: Du **hättest** mich **anrufen können**!
      - sollievo: Fast **wäre** ich **zu spät gekommen**!

      È molto frequente nei testi storici e politici: «Wenn die Regierung früher gehandelt hätte, …».
    `,
    compare: `Corrisponde esattamente al nostro «se avessi saputo, sarei venuto» (congiuntivo trapassato + condizionale passato), ma con lo stesso verbo hätte/wäre in entrambe le metà.`,
    examples: [
      ["Wenn wir früher losgefahren wären, hätten wir den Zug erreicht.", "Se fossimo partiti prima, avremmo preso il treno."],
      ["Ich hätte dich angerufen, aber ich hatte keinen Akku mehr.", "Ti avrei chiamato, ma avevo il cellulare scarico."],
      ["Ohne deine Hilfe hätte ich das nicht geschafft.", "Senza il tuo aiuto non ce l'avrei fatta."],
      ["Fast wäre ich gefallen!", "Per poco non cadevo!"],
    ],
    exercises: [
      { p: "Wenn ich das gewusst ___, wäre ich nicht gekommen.", a: ["hätte"], e: "wissen usa haben → hätte gewusst." },
      { p: "Wenn du früher gekommen ___, hättest du ihn getroffen.", a: ["wärst", "wärest"], e: "kommen usa sein → wärst gekommen." },
      { p: "Wir ___ fast den Flug verpasst. (avremmo)", a: ["hätten"], e: "verpassen usa haben → hätten verpasst." },
      { p: "Trasforma in ipotesi irreale: Ich bin nicht mitgefahren, deshalb habe ich die Berge nicht gesehen.", a: ["Wenn ich mitgefahren wäre, hätte ich die Berge gesehen"], e: "Wenn ich mitgefahren wäre, hätte ich die Berge gesehen." },
    ],
    tags: ["Konjunktiv II", "periodo ipotetico", "passato"],
  },
  {
    structure: "um … zu · ohne … zu · statt … zu",
    title: "Frasi infinitive: um … zu, ohne … zu, statt … zu",
    text: `
      Tre costruzioni con **zu + infinito in fondo**, possibili solo se il **soggetto è lo stesso** nelle due frasi:

      | costruzione | significato | esempio |
      | **um … zu** | per, al fine di | Ich lerne Deutsch, **um** in München **zu** arbeiten. |
      | **ohne … zu** | senza | Er ging, **ohne** sich **zu** verabschieden. |
      | **(an)statt … zu** | invece di | **Statt** zu lernen, sieht er fern. |

      Con i verbi separabili lo zu va in mezzo: um früh **aufzustehen**.

      Se i soggetti sono diversi serve una subordinata: **damit** (scopo), **ohne dass**, **anstatt dass** (vedi punto successivo e B2).
    `,
    compare: `«Per fare» si traduce «um … zu machen», non con «für» (che regge solo nomi): *«für zu arbeiten» è un errore tipico.`,
    examples: [
      ["Ich spare, um im Sommer nach Bayern zu fahren.", "Risparmio per andare in Baviera d'estate."],
      ["Sie hat das Zimmer gebucht, ohne die Preise zu vergleichen.", "Ha prenotato la camera senza confrontare i prezzi."],
      ["Statt den Bus zu nehmen, gehe ich zu Fuß.", "Invece di prendere l'autobus vado a piedi."],
    ],
    exercises: [
      { p: "Ich gehe in die Bäckerei, ___ Brot zu kaufen.", a: ["um"], c: ["um", "für", "damit"], e: "Scopo, stesso soggetto → um … zu.", w: { "für": "für non regge mai un infinito: calco dell'italiano «per comprare».", "damit": "damit vuole una frase con soggetto e verbo coniugato, non zu + infinito." } },
      { p: "Er ist gegangen, ohne ein Wort ___ ___.", a: ["zu sagen"], e: "ohne … zu + infinito: zu sagen." },
      { p: "Unisci con um … zu: Ich stehe früh auf. Ich will den ersten Zug nehmen.", a: ["Ich stehe früh auf, um den ersten Zug zu nehmen"], e: "…, um den ersten Zug zu nehmen." },
    ],
    tags: ["infinito", "subordinate"],
  },
  {
    structure: "damit … / um … zu",
    title: "Lo scopo: damit o um … zu?",
    text: `
      - **um … zu**: soggetto **uguale** nelle due frasi.
        Ich spreche langsam, um verstanden zu werden.
      - **damit** + verbo in fondo: soggetti **diversi** (ma possibile anche con soggetto uguale).
        Ich spreche langsam, **damit** du mich **verstehst**.

      | soggetto | costruzione |
      | stesso | um … zu (preferito) oppure damit |
      | diverso | solo damit |

      Con damit non si usano modali di volontà (wollen, sollen): già lo scopo è espresso.
    `,
    compare: `damit = «affinché/perché + congiuntivo» («parlo piano perché tu mi capisca»), ma in tedesco con l'indicativo.`,
    examples: [
      ["Ich gebe dir meine Nummer, damit du mich anrufen kannst.", "Ti do il mio numero così puoi chiamarmi."],
      ["Wir fahren früh los, damit wir einen Parkplatz finden.", "Partiamo presto per trovare parcheggio."],
      ["Ich lerne Vokabeln, um besser zu sprechen.", "Studio i vocaboli per parlare meglio."],
    ],
    exercises: [
      { p: "Ich schreibe es auf, ___ du es nicht vergisst.", a: ["damit"], c: ["um", "damit"], e: "Soggetti diversi (ich / du) → damit.", w: { "um": "um … zu vuole un infinito e lo stesso soggetto; qui i soggetti sono due." } },
      { p: "Er spart, ___ ein Auto zu kaufen.", a: ["um"], c: ["um", "damit"], e: "Stesso soggetto + zu → um.", w: { "damit": "damit vuole un verbo coniugato: damit er ein Auto kauft." } },
      { p: "Die Mutter kocht, damit die Kinder etwas zu essen ___.", a: ["haben"], e: "damit → verbo in fondo: haben." },
    ],
    tags: ["subordinate", "connettivi"],
  },
  {
    structure: "obwohl … (Verb am Ende) · trotzdem (Verb, Subjekt)",
    title: "La concessione: obwohl e trotzdem",
    text: `
      Esprimono un contrasto: succede qualcosa di **inatteso**.

      - **obwohl** è una congiunzione subordinante → **verbo in fondo**:
        **Obwohl** es **regnet**, gehen wir spazieren.
      - **trotzdem** è un avverbio → **inversione** (verbo subito dopo):
        Es regnet, **trotzdem gehen** wir spazieren.
      - **trotz** è una preposizione + **genitivo** (nel parlato anche dativo):
        **Trotz des Regens** gehen wir spazieren.

      Tre modi per dire la stessa cosa — ottimi per variare lo stile.
    `,
    compare: `obwohl = benché/sebbene, ma con l'indicativo («benché piova» = obwohl es regnet). trotzdem = lo stesso/comunque.`,
    examples: [
      ["Obwohl ich müde war, bin ich auf die Party gegangen.", "Benché fossi stanco, sono andato alla festa."],
      ["Ich war müde, trotzdem bin ich auf die Party gegangen.", "Ero stanco, ma sono andato lo stesso alla festa."],
      ["Trotz der Müdigkeit bin ich auf die Party gegangen.", "Nonostante la stanchezza sono andato alla festa."],
    ],
    exercises: [
      { p: "___ er krank ist, arbeitet er.", a: ["Obwohl"], c: ["Obwohl", "Trotzdem", "Trotz"], e: "Subordinata con verbo in fondo (ist) → obwohl.", w: { "Trotzdem": "trotzdem è un avverbio: apre una principale con il verbo subito dopo.", "Trotz": "trotz è una preposizione: vuole un nome al genitivo." } },
      { p: "Er ist krank, ___ arbeitet er.", a: ["trotzdem"], c: ["obwohl", "trotzdem", "trotz"], e: "Inversione (arbeitet er) → trotzdem.", w: { "obwohl": "obwohl manderebbe il verbo in fondo: obwohl er arbeitet.", "trotz": "trotz è una preposizione: vuole un nome." } },
      { p: "___ des schlechten Wetters fahren wir.", a: ["Trotz"], c: ["Obwohl", "Trotzdem", "Trotz"], e: "Seguito da genitivo → trotz.", w: { "Obwohl": "obwohl introduce una frase con verbo, non un nome.", "Trotzdem": "trotzdem è un avverbio e non regge un nome." } },
      { p: "Unisci con obwohl: Das Hotel ist teuer. Wir buchen es.", a: ["Obwohl das Hotel teuer ist, buchen wir es", "Wir buchen das Hotel, obwohl es teuer ist", "Wir buchen es, obwohl das Hotel teuer ist"], e: "Obwohl das Hotel teuer ist, buchen wir es." },
    ],
    tags: ["connettivi", "subordinate"],
  },
  {
    structure: "sowohl … als auch · weder … noch · entweder … oder · zwar … aber · nicht nur … sondern auch",
    title: "I connettivi doppi",
    text: `
      | connettivo | significato | esempio |
      | **sowohl … als auch** | sia … sia | Ich spreche sowohl Englisch als auch Deutsch. |
      | **weder … noch** | né … né | Er hat weder Zeit noch Lust. |
      | **entweder … oder** | o … o | Entweder kommst du mit, oder du bleibst hier. |
      | **zwar … aber** | sì … ma; è vero che … però | Das Hotel ist zwar teuer, aber schön. |
      | **nicht nur … sondern auch** | non solo … ma anche | Sie singt nicht nur, sondern tanzt auch. |
      | **je … desto/umso** | più … più | Je mehr ich übe, desto besser spreche ich. |

      **je … desto**: dopo **je** il verbo va in fondo (subordinata); dopo **desto** + comparativo viene subito il verbo:
      - **Je** älter ich **werde**, **desto** weniger **schlafe** ich.

      **weder … noch** è già negativo: niente nicht/kein in più.
    `,
    compare: `«Né… né» italiano vuole anche «non» («non ho né tempo né voglia»); in tedesco basta weder … noch: «Ich habe weder Zeit noch Lust».`,
    examples: [
      ["In München gibt es sowohl Biergärten als auch Weinstuben.", "A Monaco ci sono sia Biergarten sia enoteche."],
      ["Ich trinke weder Kaffee noch Tee.", "Non bevo né caffè né tè."],
      ["Je früher wir losfahren, desto weniger Stau gibt es.", "Prima partiamo, meno coda troviamo."],
      ["Er spricht zwar gut Deutsch, aber mit starkem Akzent.", "Parla bene tedesco, è vero, ma con un forte accento."],
    ],
    exercises: [
      { p: "Ich habe ___ Hunger noch Durst.", a: ["weder"], e: "né … né → weder … noch." },
      { p: "Je mehr du liest, ___ mehr Wörter lernst du.", a: ["desto", "umso"], e: "je … desto (o umso)." },
      { p: "Wir fahren ___ mit dem Zug oder mit dem Auto.", a: ["entweder"], e: "o … o → entweder … oder." },
      { p: "Sie ist nicht nur intelligent, ___ auch sehr nett.", a: ["sondern"], e: "nicht nur … sondern auch." },
    ],
    tags: ["connettivi"],
  },
  {
    structure: "wegen · trotz · während · statt + Genitiv",
    title: "Il genitivo e le sue preposizioni",
    text: `
      Il **genitivo** è soprattutto della lingua scritta. Oltre al possesso (das Auto **des Vaters**), lo richiedono alcune preposizioni:

      | preposizione | significato |
      | **wegen** | a causa di |
      | **trotz** | nonostante |
      | **während** | durante |
      | **(an)statt** | invece di |
      | **innerhalb / außerhalb** | entro, dentro / fuori da |
      | **aufgrund** (B2) | a causa di, in base a |

      Forme del genitivo:
      | | maschile | femminile | neutro | plurale |
      | articolo | des …(e)s | der | des …(e)s | der |
      | aggettivo dopo articolo | -en | -en | -en | -en |
      | senza articolo | -en …(e)s | -er | -en …(e)s | -er |

      Nel **parlato** con wegen, trotz, statt si usa spesso il dativo: «wegen dem Wetter» (accettato nella lingua colloquiale, ma all'esame usa il genitivo).
    `,
    examples: [
      ["Wegen des Streiks fahren heute keine Züge.", "A causa dello sciopero oggi non ci sono treni."],
      ["Während der Fahrt darf man nicht mit dem Fahrer sprechen.", "Durante il viaggio non si può parlare con l'autista."],
      ["Innerhalb einer Woche bekommen Sie eine Antwort.", "Entro una settimana riceverà una risposta."],
      ["Statt eines Hotels haben wir eine Ferienwohnung gemietet.", "Invece di un hotel abbiamo preso in affitto una casa vacanze."],
    ],
    exercises: [
      { p: "Wegen ___ Regens bleiben wir zu Hause.", a: ["des"], h: "der Regen", e: "wegen + genitivo maschile → des Regens." },
      { p: "Während ___ Woche arbeite ich viel.", a: ["der"], e: "während + genitivo femminile → der Woche." },
      { p: "Trotz ___ Verspätung kamen wir pünktlich an. (la)", a: ["der"], e: "trotz + genitivo femminile → der Verspätung." },
      { p: "Das ist das Auto meines ___. (Bruder)", a: ["Bruders"], e: "Genitivo maschile → -s: meines Bruders." },
    ],
    tags: ["casi", "genitivo", "preposizioni"],
  },
  {
    structure: "der Junge → den Jungen · der Student → dem Studenten",
    title: "La n-Deklination (nomi deboli)",
    text: `
      Alcuni **nomi maschili** prendono **-(e)n in tutti i casi tranne il nominativo singolare**. Si chiamano «nomi deboli».

      | | singolare | plurale |
      | nominativo | der Junge | die Jungen |
      | accusativo | den Junge**n** | die Jungen |
      | dativo | dem Junge**n** | den Jungen |
      | genitivo | des Junge**n** | der Jungen |

      Quali sono?
      - maschili in **-e** che indicano persone o animali: der Junge, der Kollege, der Kunde, der Löwe, der Neffe (attenzione: der Deutsche non è di questo gruppo, si declina come un aggettivo: ein Deutscher)
      - maschili stranieri in **-ent, -ant, -ist, -at, -oge, -graf**: der Student, der Präsident, der Polizist, der Tourist, der Soldat, der Biologe, der Fotograf
      - alcuni altri: der Mensch, der Herr (→ dem Herr**n**), der Nachbar, der Bauer, der Held

      Casi particolari con -ns al genitivo: der Name → des Name**ns**, der Gedanke, der Glaube.
    `,
    compare: `Errore tipico: *«Ich habe den Student gefragt». Corretto: den Studenten. Nelle lettere: «Sehr geehrter Herr Müller» ma «an Herrn Müller».`,
    examples: [
      ["Kennst du den neuen Kollegen?", "Conosci il nuovo collega?"],
      ["Ich habe mit dem Polizisten gesprochen.", "Ho parlato con il poliziotto."],
      ["Der Brief ist für Herrn Weber.", "La lettera è per il signor Weber."],
      ["Wie ist der Name des Kunden?", "Qual è il nome del cliente?"],
    ],
    exercises: [
      { p: "Ich frage den ___. (Student)", a: ["Studenten"], e: "n-Deklination: accusativo → den Studenten." },
      { p: "Das Fahrrad gehört dem ___. (Junge)", a: ["Jungen"], e: "Dativo → dem Jungen." },
      { p: "Ich schreibe eine E-Mail an Herr___ Schmidt.", a: ["Herrn", "n"], h: "scrivi la parola intera", e: "Herr → Herrn in tutti i casi tranne il nominativo." },
      { p: "Der ___ (Tourist) fragt nach dem Weg.", a: ["Tourist"], h: "trabocchetto", e: "Nominativo singolare → nessuna desinenza: der Tourist." },
    ],
    tags: ["nomi", "declinazione", "casi"],
  },
  {
    structure: "bevor · während · seitdem · bis · sobald + Verb am Ende",
    title: "Le congiunzioni temporali",
    text: `
      Tutte introducono subordinate con il **verbo in fondo**:

      | congiunzione | significato | esempio |
      | **als** | quando (una volta, passato) | Als ich ankam, … |
      | **wenn** | quando (presente/futuro/ripetuto) | Wenn ich ankomme, … |
      | **bevor** | prima che / prima di | Bevor ich esse, … |
      | **nachdem** | dopo che | Nachdem ich gegessen habe, … |
      | **während** | mentre | Während ich koche, … |
      | **seit(dem)** | da quando | Seit ich hier wohne, … |
      | **bis** | finché (non), fino a quando | Warte, bis ich komme. |
      | **sobald** | (non) appena | Sobald ich ankomme, rufe ich an. |
      | **solange** | finché, per tutto il tempo che | Solange es regnet, bleiben wir drin. |

      Attenzione: **bis** + verbo positivo = «finché non»: «Warte, bis ich **komme**» = aspetta finché non arrivo.
    `,
    compare: `«Prima di mangiare» (infinito italiano) diventa una frase intera: «Bevor ich esse». «Finché non arrivo» = bis ich komme (senza negazione).`,
    examples: [
      ["Bevor wir losfahren, tanken wir.", "Prima di partire facciamo benzina."],
      ["Während ich telefoniere, kannst du schon essen.", "Mentre telefono puoi già mangiare."],
      ["Seitdem ich in München wohne, fahre ich Fahrrad.", "Da quando abito a Monaco vado in bici."],
      ["Sobald ich mehr weiß, sage ich dir Bescheid.", "Appena ne so di più ti faccio sapere."],
      ["Wir warten, bis der Regen aufhört.", "Aspettiamo finché la pioggia non smette."],
    ],
    exercises: [
      { p: "___ ich schlafen gehe, lese ich ein bisschen.", a: ["Bevor"], c: ["Bevor", "Nachdem", "Bis"], e: "Prima di → bevor.", w: { "Nachdem": "nachdem = dopo che: l'ordine dei fatti sarebbe rovesciato.", "Bis": "bis = finché." } },
      { p: "Ruf mich an, ___ du in München bist.", a: ["sobald"], c: ["sobald", "seitdem", "während"], e: "Appena → sobald.", w: { "seitdem": "seitdem = da quando: vuole un'azione che dura dal passato a oggi.", "während": "während = mentre: chiede due azioni contemporanee che durano." } },
      { p: "Ich bleibe hier, ___ du zurückkommst.", a: ["bis"], c: ["bis", "bevor", "als"], e: "Finché non → bis.", w: { "bevor": "bevor = prima che: non indica fino a quando resti.", "als": "als si usa per un fatto unico del passato." } },
      { p: "___ ich Deutsch lerne, verstehe ich die Nachrichten.", a: ["Seitdem", "Seit"], c: ["Seitdem", "Nachdem", "Bevor"], e: "Da quando → seitdem.", w: { "Nachdem": "nachdem vuole un'azione già conclusa, con un tempo anteriore.", "Bevor": "bevor = prima di: il senso sarebbe rovesciato." } },
    ],
    tags: ["subordinate", "connettivi", "tempo"],
  },
  {
    structure: "lassen + Infinitiv",
    title: "Il verbo lassen (far fare, lasciare)",
    text: `
      **lassen** (lässt, ließ, gelassen) ha diversi significati:

      - **far fare** (da qualcun altro): Ich **lasse** mein Auto **reparieren**. (faccio riparare)
      - **permettere, lasciar fare**: Meine Eltern **lassen** mich nicht **ausgehen**.
      - **lasciare** (non portare con sé): Ich **lasse** den Schirm zu Hause.
      - **lass uns …** = proposta: **Lass uns** gehen! (andiamo!)
      - **sich lassen** = si può (B2): Das Fenster **lässt sich** nicht öffnen.

      Con un infinito, nel Perfekt si usa il **doppio infinito**: Ich **habe** mein Auto **reparieren lassen** (non «gelassen»).
    `,
    compare: `«Farsi tagliare i capelli» = sich die Haare schneiden lassen. Come l'italiano «far fare», ma l'infinito va in fondo.`,
    examples: [
      ["Ich lasse mir die Haare schneiden.", "Mi faccio tagliare i capelli."],
      ["Lass mich in Ruhe!", "Lasciami in pace!"],
      ["Lass uns morgen in den Biergarten gehen!", "Andiamo al Biergarten domani!"],
      ["Wir haben das Paket liefern lassen.", "Ci siamo fatti consegnare il pacco."],
    ],
    exercises: [
      { p: "Ich ___ mein Fahrrad reparieren. (faccio)", a: ["lasse"], e: "far fare → lassen + infinito." },
      { p: "___ uns ins Kino gehen!", a: ["Lass"], e: "Proposta → Lass uns …!" },
      { p: "Er hat seine Wohnung renovieren ___.", a: ["lassen"], c: ["lassen", "gelassen"], e: "Con un altro infinito → doppio infinito: renovieren lassen.", w: { "gelassen": "Con un altro infinito lassen non usa il participio ma l'infinito (doppio infinito)." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "werden + Infinitiv (+ wohl)",
    title: "Il futuro per fare supposizioni",
    text: `
      **werden + infinito**, spesso con **wohl, sicher, wahrscheinlich, vielleicht**, esprime una **supposizione sul presente**:

      - Wo ist Max? – Er **wird wohl** noch im Büro **sein**. (sarà ancora in ufficio)
      - Das **wird** sicher teuer **sein**.

      Per supposizioni sul passato si usa il **Futur II** (B2): Er **wird** den Zug **verpasst haben**. (avrà perso il treno)
    `,
    compare: `Identico al futuro epistemico italiano: «sarà stanco» = er wird müde sein.`,
    examples: [
      ["Es klingelt. Das wird der Postbote sein.", "Suonano. Sarà il postino."],
      ["Sie wird wohl krank sein.", "Sarà malata."],
      ["Er wird jetzt schon in München sein.", "A quest'ora sarà già a Monaco."],
    ],
    exercises: [
      { p: "Anna antwortet nicht. Sie ___ wohl schlafen.", a: ["wird"], e: "Supposizione → wird + infinito." },
      { p: "Das Restaurant ist voll. Das Essen wird gut ___.", a: ["sein"], e: "werden + infinito: gut sein." },
    ],
    tags: ["verbi", "futuro"],
  },
  {
    structure: "brauchen nicht zu … / müssen nicht",
    title: "Non dover fare: brauchen nicht zu",
    text: `
      Per dire che **non è necessario** fare qualcosa si usa:
      - **nicht müssen**: Du **musst** nicht **kommen**.
      - **nicht brauchen + zu + infinito** (più comune nel parlato): Du **brauchst** nicht **zu kommen**.
      - **nur brauchen + zu**: Du **brauchst** mich **nur** an**zu**rufen. (basta che mi chiami)

      brauchen + zu si usa solo con **nicht, kein, nur**. In positivo si usa müssen: «Du musst kommen».
    `,
    compare: `«Non c'è bisogno che tu venga» = du brauchst nicht zu kommen. Non confondere con «du darfst nicht kommen» (non devi venire = divieto).`,
    examples: [
      ["Sie brauchen keinen Termin zu machen.", "Non c'è bisogno che prenda appuntamento."],
      ["Du brauchst nur auf den Knopf zu drücken.", "Basta premere il pulsante."],
      ["Wir brauchen heute nicht früh aufzustehen.", "Oggi non dobbiamo alzarci presto."],
    ],
    exercises: [
      { p: "Du brauchst nicht ___ ___. (warten)", a: ["zu warten"], e: "brauchen nicht + zu + infinito." },
      { p: "Sie ___ keine Angst zu haben.", a: ["brauchen"], e: "Non c'è bisogno → brauchen keine … zu." },
    ],
    tags: ["verbi", "modali"],
  },
  {
    structure: "das gekochte Ei · der lachende Mann",
    title: "Il participio usato come aggettivo",
    text: `
      Entrambi i participi possono stare davanti a un nome e si declinano come aggettivi:

      - **Participio II** (ge-…-t/-en) → significato **passivo o concluso**:
        das **gekocht**e Ei (l'uovo cotto), die **geschlossen**e Tür, ein **gebraucht**es Auto
      - **Participio I** (infinito + **-d**) → azione **in corso, contemporanea**:
        der **lachend**e Mann (l'uomo che ride), das **schlafend**e Kind, **fließend**es Wasser

      Il participio I si usa anche come avverbio: Er spricht **fließend** Deutsch. Sie kam **lachend** herein.
    `,
    compare: `Il participio I corrisponde al nostro participio presente/gerundio («acqua corrente», «entrò ridendo»), ma è molto più produttivo in tedesco.`,
    examples: [
      ["Ich nehme die gefüllten Paprika.", "Prendo i peperoni ripieni."],
      ["Das ist ein gut bezahlter Job.", "È un lavoro ben pagato."],
      ["Sie spricht fließend Deutsch.", "Parla tedesco fluentemente."],
      ["Vorsicht vor dem fahrenden Zug!", "Attenzione al treno in movimento!"],
    ],
    exercises: [
      { p: "Ich kaufe ein ___ Auto. (gebraucht → usato)", a: ["gebrauchtes"], e: "ein + neutro accusativo → -es: ein gebrauchtes Auto." },
      { p: "Das ___ Kind (schlafen, participio I) liegt im Bett.", a: ["schlafende"], e: "Participio I: schlafend + -e (dopo das)." },
      { p: "Die Tür ist ___. (schließen, participio II)", a: ["geschlossen"], e: "Dopo sein l'aggettivo non si declina: geschlossen." },
    ],
    tags: ["participio", "aggettivi"],
  },
  {
    structure: "Te-Ka-Mo-Lo (temporal · kausal · modal · lokal)",
    title: "L'ordine dei complementi nel centro della frase",
    text: `
      Quando ci sono più complementi tra il verbo coniugato e la fine della frase, l'ordine tipico è **TeKaMoLo**:

      | Te | Ka | Mo | Lo |
      | temporale (wann?) | causale (warum?) | modale (wie?) | locale (wo/wohin?) |
      | morgen | wegen des Staus | mit dem Zug | nach München |

      → Ich fahre **morgen wegen des Staus mit dem Zug nach München**.

      Altre tendenze:
      - i **pronomi** vengono prima dei nomi (Ich gebe **es ihm** …);
      - **nicht** sta prima del complemento di luogo e del modo: Ich fahre morgen **nicht** mit dem Auto.
      - qualunque elemento può andare in **posizione 1** per dargli enfasi: «**Mit dem Zug** fahre ich morgen nach München (non in macchina).»
    `,
    compare: `In italiano l'ordine dei complementi è molto libero; in tedesco «quando» viene di solito prima di «dove»: «Ich gehe **heute** **ins Kino**», non *«ins Kino heute».`,
    examples: [
      ["Ich bin gestern wegen der Arbeit spät nach Hause gekommen.", "Ieri sono tornato a casa tardi per il lavoro."],
      ["Wir fahren am Wochenende mit Freunden in die Berge.", "Nel fine settimana andiamo in montagna con amici."],
      ["Er arbeitet seit Jahren gern in diesem Büro.", "Lavora volentieri in quest'ufficio da anni."],
    ],
    exercises: [
      { p: "Riordina: Ich fahre (mit dem Bus / zur Arbeit / jeden Tag).", a: ["Ich fahre jeden Tag mit dem Bus zur Arbeit"], e: "Te (jeden Tag) – Mo (mit dem Bus) – Lo (zur Arbeit)." },
      { p: "Riordina: Wir gehen (ins Kino / heute Abend).", a: ["Wir gehen heute Abend ins Kino"], e: "Prima il tempo, poi il luogo: heute Abend ins Kino." },
    ],
    tags: ["ordine delle parole"],
  },
  {
    structure: "ein größeres Haus · der beste Freund",
    title: "Comparativo e superlativo davanti al nome",
    text: `
      Davanti a un nome, comparativo e superlativo si **declinano come aggettivi normali**:

      - comparativo: radice + **-er** + desinenza → ein **größer**es Haus, mit einem **schneller**en Zug, **besser**e Ideen
      - superlativo: der/die/das + radice + **-st** + desinenza → der **größt**e Berg, die **schönst**e Stadt, mit dem **best**en Freund

      **am …sten** si usa solo **senza nome** (dopo il verbo o come avverbio): Dieser Berg ist **am höchsten**. Er läuft **am schnellsten**.

      Attenzione: **hoch** → das hohe Haus, ein höheres Haus, das höchste Haus.
    `,
    examples: [
      ["Wir suchen eine größere Wohnung.", "Cerchiamo un appartamento più grande."],
      ["München ist die drittgrößte Stadt Deutschlands.", "Monaco è la terza città più grande della Germania."],
      ["Das war der schönste Tag meines Lebens.", "È stato il giorno più bello della mia vita."],
      ["Hast du keine bessere Idee?", "Non hai un'idea migliore?"],
    ],
    exercises: [
      { p: "Ich brauche einen ___ (groß, comparativo) Koffer.", a: ["größeren"], e: "größer + -en (accusativo maschile dopo einen)." },
      { p: "Das ist der ___ (gut, superlativo) Biergarten der Stadt.", a: ["beste"], e: "gut → best- + -e (nominativo dopo der)." },
      { p: "Welcher Zug ist am ___ (schnell)?", a: ["schnellsten"], e: "Senza nome → am schnellsten." },
    ],
    tags: ["aggettivi", "comparativo", "declinazione"],
  },
  {
    structure: "Worauf? · Darauf · Ich freue mich darauf, dass …",
    title: "Pronominaladverbien: darauf, daran, dafür… come rimandi",
    text: `
      **da(r)- + preposizione** sostituisce una **cosa** già nominata o annuncia una frase che segue:

      - Ich warte auf den Bus. → Ich warte **darauf**.
      - Ich freue mich **darauf**, dass du kommst. (rimanda alla frase con dass)
      - Ich freue mich **darauf**, dich **zu sehen**. (rimanda all'infinito con zu)

      Forme frequenti: dafür, dagegen, damit, davon, dazu, danach, dabei, darauf, daran, darüber, darum, darin, daraus.

      Nelle domande: **wo(r)- + preposizione** per le cose: **Wofür** interessierst du dich? **Woran** denkst du?
      Per le **persone** si usa preposizione + pronome: **An wen** denkst du? – **An dich**.
    `,
    compare: `«Ci/ne» italiani a volte corrispondono: «ci penso» = ich denke daran; «ne parliamo» = wir sprechen darüber. La frase con dass viene spesso annunciata da da(r)-: in italiano non serve.`,
    examples: [
      ["Ich habe keine Lust darauf.", "Non ne ho voglia."],
      ["Denk daran, die Tickets mitzunehmen!", "Ricordati di portare i biglietti!"],
      ["Wofür brauchst du das Geld? – Für eine Reise.", "A cosa ti servono i soldi? – Per un viaggio."],
      ["Es kommt darauf an, ob es regnet.", "Dipende se piove."],
    ],
    exercises: [
      { p: "Sprecht ihr über das Wetter? – Ja, wir sprechen ___.", a: ["darüber"], e: "über + cosa → darüber." },
      { p: "___ denkst du? – An die Prüfung.", a: ["Woran"], e: "Domanda su cosa + an → woran." },
      { p: "Ich freue mich ___, dass du kommst.", a: ["darauf", "darüber"], h: "sich freuen auf (futuro)", e: "Annuncia la frase con dass: darauf (evento atteso) o darüber (fatto già certo)." },
      { p: "___ wartest du? – Auf meinen Bruder.", a: ["Auf wen"], h: "persona", e: "Per persone: preposizione + wen → Auf wen?" },
    ],
    tags: ["preposizioni", "pronomi", "verbi"],
  },
];
