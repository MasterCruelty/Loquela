// Grammatica A2.

export default [
  {
    structure: "dem · der · dem · den …n — mir · dir · ihm · ihr",
    title: "Il dativo: articoli e pronomi",
    text: `
      Il **dativo** risponde alla domanda **wem?** (a chi?). È il caso del complemento di termine e di molte preposizioni.

      | | maschile | femminile | neutro | plurale |
      | determinativo | dem | der | dem | den …n |
      | indeterminativo | einem | einer | einem | – |
      | negativo / possessivo | keinem / meinem | keiner / meiner | keinem / meinem | keinen / meinen …n |

      Pronomi personali al dativo:
      | nom. | ich | du | er | sie | es | wir | ihr | sie/Sie |
      | dat. | mir | dir | ihm | ihr | ihm | uns | euch | ihnen/Ihnen |

      Tutti i nomi al **dativo plurale** prendono **-n** (se non finiscono già in -n o -s): den Kinder**n**, den Freunde**n**.
    `,
    compare: `Il dativo corrisponde al nostro «a qualcuno» e ai pronomi gli/le/mi/ti: «Ich gebe **dir** das Buch» = **ti** do il libro. Ma molti verbi che in italiano reggono il complemento oggetto in tedesco vogliono il dativo (helfen, danken: punto successivo).`,
    examples: [
      ["Ich schenke meiner Mutter Blumen.", "Regalo dei fiori a mia madre."],
      ["Kannst du mir helfen?", "Mi puoi aiutare?"],
      ["Das Auto gehört dem Nachbarn.", "L'auto appartiene al vicino."],
      ["Wir danken Ihnen für die Einladung.", "La ringraziamo per l'invito."],
    ],
    exercises: [
      { p: "Ich gebe ___ Kind einen Apfel. (al)", a: ["dem"], h: "das Kind", e: "Neutro al dativo → dem Kind." },
      { p: "Wie geht es ___? (a te)", a: ["dir"], e: "du → dir al dativo." },
      { p: "Ich schreibe ___ Freundin eine Nachricht. (alla mia)", a: ["meiner"], e: "die Freundin → dativo femminile: meiner." },
      { p: "Er hilft ___ Kollegen. (ai suoi, plurale)", a: ["seinen"], e: "Dativo plurale → seinen Kollegen." },
      { p: "Das gefällt ___ sehr. (a lui)", a: ["ihm"], e: "er → ihm al dativo." },
    ],
    tags: ["casi", "dativo", "pronomi"],
  },
  {
    structure: "helfen · danken · gefallen · gehören + Dativ",
    title: "I verbi con il dativo",
    text: `
      Alcuni verbi frequenti reggono **solo il dativo** (non l'accusativo):

      | verbo | esempio |
      | helfen | Ich helfe **dir**. (ti aiuto) |
      | danken | Ich danke **Ihnen**. |
      | gefallen | Die Stadt gefällt **mir**. |
      | gehören | Das Buch gehört **mir**. |
      | schmecken | Die Suppe schmeckt **mir**. |
      | passen | Die Hose passt **mir** nicht. / Passt **dir** Montag? |
      | antworten | Antworte **mir**! |
      | gratulieren | Ich gratuliere **dir**. |
      | fehlen | Du fehlst **mir**. (mi manchi) |
      | glauben (a qualcuno) | Ich glaube **dir**. |
      | wehtun | Der Kopf tut **mir** weh. |

      Con **gefallen, schmecken, fehlen, wehtun** la costruzione è come l'italiano «piacere»: la cosa è il **soggetto**, la persona è al **dativo**.
    `,
    compare: `«Aiutare qualcuno», «ringraziare qualcuno» in italiano hanno il complemento oggetto (lo aiuto, la ringrazio); in tedesco vogliono il dativo: Ich helfe **ihm**, ich danke **ihr**. È un classico errore degli italiani.`,
    examples: [
      ["Kann ich Ihnen helfen?", "Posso aiutarla?"],
      ["München gefällt mir sehr.", "Monaco mi piace molto."],
      ["Wem gehört die Tasche?", "Di chi è la borsa?"],
      ["Du fehlst mir.", "Mi manchi."],
    ],
    exercises: [
      { p: "Ich helfe ___ bei den Hausaufgaben. (lo aiuto)", a: ["ihm"], e: "helfen regge il dativo: er → ihm." },
      { p: "Die Schuhe gefallen ___ nicht. (a me)", a: ["mir"], e: "gefallen + dativo: mir." },
      { p: "Wir danken ___ für alles. (vi)", a: ["euch"], e: "danken + dativo: ihr → euch." },
      { p: "Gehört das Handy ___? (a te)", a: ["dir"], e: "gehören + dativo: dir." },
      { p: "Ich glaube ___ nicht. (a lei)", a: ["ihr"], e: "glauben (a una persona) + dativo: sie → ihr." },
    ],
    tags: ["casi", "dativo", "verbi"],
  },
  {
    structure: "Ich gebe dem Mann das Buch. → Ich gebe es ihm.",
    title: "Dativo e accusativo nella stessa frase",
    text: `
      Con verbi come **geben, schenken, zeigen, erklären, bringen, schicken, empfehlen** ci sono due complementi: la **persona** (dativo) e la **cosa** (accusativo). L'ordine dipende da nomi e pronomi:

      - **due nomi**: prima il dativo, poi l'accusativo → Ich gebe **dem Mann** **das Buch**.
      - **un pronome e un nome**: prima il pronome → Ich gebe **ihm** das Buch. / Ich gebe **es** dem Mann.
      - **due pronomi**: prima l'accusativo → Ich gebe **es ihm**.

      Regola breve: i pronomi vengono prima dei nomi; tra due pronomi l'accusativo va primo.
    `,
    compare: `In italiano i pronomi si fondono davanti al verbo («glielo do»); in tedesco seguono il verbo e l'ordine è accusativo + dativo: «Ich gebe **es ihm**» = glielo do.`,
    examples: [
      ["Ich zeige dem Touristen den Weg.", "Indico la strada al turista."],
      ["Ich zeige ihn ihm.", "Gliela indico."],
      ["Kannst du mir das Salz geben? – Ja, ich gebe es dir.", "Mi passi il sale? – Sì, te lo passo."],
      ["Der Kellner empfiehlt uns den Schweinebraten.", "Il cameriere ci consiglia l'arrosto di maiale."],
    ],
    exercises: [
      { p: "Riordina: Ich schenke (ein Buch / meiner Schwester).", a: ["Ich schenke meiner Schwester ein Buch"], e: "Due nomi: prima il dativo (meiner Schwester), poi l'accusativo." },
      { p: "Riordina con due pronomi: Ich erkläre (es / dir).", a: ["Ich erkläre es dir"], e: "Due pronomi: prima l'accusativo (es), poi il dativo (dir)." },
      { p: "Ich bringe ___ den Kaffee. (vi)", a: ["euch"], e: "Persona al dativo: euch." },
    ],
    tags: ["casi", "ordine delle parole"],
  },
  {
    structure: "für · ohne · durch · gegen · um · bis + Akk",
    title: "Le preposizioni con l'accusativo",
    text: `
      Queste preposizioni vogliono **sempre l'accusativo**:

      | preposizione | significato | esempio |
      | **durch** | attraverso | durch den Park |
      | **für** | per | für meinen Sohn |
      | **gegen** | contro; verso (ora) | gegen die Wand, gegen acht Uhr |
      | **ohne** | senza | ohne einen Euro |
      | **um** | intorno a; alle (ore) | um den Tisch, um 8 Uhr |
      | **bis** | fino a | bis nächsten Montag |
      | **entlang** | lungo (dopo il nome) | den Fluss entlang |

      Mnemonica: **DOGFUB** (durch, ohne, gegen, für, um, bis).
      Contrazioni: durch das → durchs, für das → fürs, um das → ums.
    `,
    examples: [
      ["Das Geschenk ist für meinen Vater.", "Il regalo è per mio padre."],
      ["Wir gehen durch die Altstadt.", "Passeggiamo per il centro storico."],
      ["Ich trinke Kaffee ohne Zucker.", "Bevo il caffè senza zucchero."],
      ["Ich bin gegen den Plan.", "Sono contrario al piano."],
    ],
    exercises: [
      { p: "Ich habe ein Geschenk für ___ Bruder. (mio)", a: ["meinen"], e: "für + accusativo; der Bruder → meinen Bruder." },
      { p: "Wir fahren durch ___ Tunnel.", a: ["den"], h: "der Tunnel", e: "durch + accusativo maschile → den Tunnel." },
      { p: "Er geht nie ohne ___ Handy aus. (suo)", a: ["sein"], h: "das Handy", e: "ohne + accusativo neutro → sein Handy (uguale al nominativo)." },
    ],
    tags: ["preposizioni", "accusativo"],
  },
  {
    structure: "aus · bei · mit · nach · seit · von · zu · gegenüber + Dat",
    title: "Le preposizioni con il dativo",
    text: `
      Queste preposizioni vogliono **sempre il dativo**, anche quando indicano movimento:

      | preposizione | significato | esempio |
      | **aus** | da (provenienza), fuori da | aus dem Haus |
      | **bei** | presso, da | bei meiner Tante |
      | **mit** | con | mit dem Zug |
      | **nach** | dopo; verso (città, paesi) | nach der Arbeit |
      | **seit** | da (tempo) | seit einer Woche |
      | **von** | da, di | von meinem Freund |
      | **zu** | a, verso | zur Post |
      | **gegenüber** | di fronte a | gegenüber dem Bahnhof |
      | **außer** | tranne | außer mir |

      Contrazioni obbligatorie nell'uso comune: **zum** (zu dem), **zur** (zu der), **beim** (bei dem), **vom** (von dem).
    `,
    compare: `«Vado da Maria» = Ich gehe **zu** Maria (moto), «sono da Maria» = ich bin **bei** Maria (stato). «Da» italiano ha almeno quattro traduzioni: von, aus, seit, bei/zu.`,
    examples: [
      ["Nach dem Frühstück fahren wir los.", "Dopo colazione partiamo."],
      ["Ich gehe zur Bank und dann zum Bäcker.", "Vado in banca e poi dal fornaio."],
      ["Sie kommt gerade vom Arzt.", "Sta tornando dal medico."],
      ["Das Café ist gegenüber dem Rathaus.", "Il bar è di fronte al municipio."],
    ],
    exercises: [
      { p: "Ich komme gerade aus ___ Büro.", a: ["dem"], h: "das Büro", e: "aus + dativo neutro → dem Büro." },
      { p: "Wir fahren mit ___ Straßenbahn.", a: ["der"], e: "mit + dativo femminile → der Straßenbahn." },
      { p: "Ich gehe ___ Apotheke. (zu + die)", a: ["zur"], e: "zu + der (dativo femminile) → zur." },
      { p: "Ich wohne seit ___ Jahr in München. (un)", a: ["einem"], h: "das Jahr", e: "seit + dativo neutro → seit einem Jahr." },
    ],
    tags: ["preposizioni", "dativo"],
  },
  {
    structure: "Wo? → Dativ · Wohin? → Akkusativ",
    title: "Le preposizioni con dativo o accusativo (Wechselpräpositionen)",
    text: `
      Nove preposizioni di luogo possono reggere **due casi**: **in, an, auf, über, unter, vor, hinter, neben, zwischen**.

      - **Wo?** (stato in luogo, posizione) → **dativo**: Das Buch liegt **auf dem** Tisch.
      - **Wohin?** (movimento verso una meta, cambio di posizione) → **accusativo**: Ich lege das Buch **auf den** Tisch.

      Coppie di verbi che vanno spesso insieme:
      | wohin? (accusativo) — azione | wo? (dativo) — stato |
      | stellen (mettere in piedi) | stehen (essere in piedi) |
      | legen (posare, sdraiare) | liegen (essere disteso) |
      | setzen (mettere a sedere) | sitzen (essere seduto) |
      | hängen, hängte (appendere) | hängen, hing (essere appeso) |
      | gehen, fahren (in …) | sein, wohnen, arbeiten (in …) |

      Contrazioni: in das → **ins**, in dem → **im**, an das → **ans**, an dem → **am**.
    `,
    compare: `L'italiano usa la stessa preposizione per «vado in città» e «sono in città»; il tedesco cambia caso: in **die** Stadt (acc.) / in **der** Stadt (dat.). Chiediti sempre: c'è un movimento verso una meta?`,
    examples: [
      ["Ich gehe in den Biergarten. – Ich sitze im Biergarten.", "Vado al Biergarten. – Sono seduto al Biergarten."],
      ["Stell die Flasche in den Kühlschrank!", "Metti la bottiglia in frigo!"],
      ["Die Flasche steht im Kühlschrank.", "La bottiglia è in frigo."],
      ["Ich hänge das Bild an die Wand.", "Appendo il quadro alla parete."],
      ["Die Katze schläft unter dem Sofa.", "Il gatto dorme sotto il divano."],
    ],
    exercises: [
      { p: "Ich lege das Handy auf ___ Tisch.", a: ["den"], c: ["den", "dem"], h: "Wohin?", e: "legen = movimento (wohin?) → accusativo: auf den Tisch.", w: { "dem": "dem è dativo (stato in luogo); legen è un movimento verso: accusativo." } },
      { p: "Das Handy liegt auf ___ Tisch.", a: ["dem"], c: ["den", "dem"], h: "Wo?", e: "liegen = posizione (wo?) → dativo: auf dem Tisch.", w: { "den": "den è accusativo (movimento); liegen è uno stato: dativo." } },
      { p: "Wir gehen heute Abend ___ Kino.", a: ["ins"], c: ["ins", "im"], e: "Movimento → in + das → ins.", w: { "im": "im Kino = dentro al cinema (stato); gehen vuole l'accusativo: ins." } },
      { p: "Er wartet vor ___ Tür.", a: ["der"], h: "die Tür; aspettare non è movimento", e: "warten = stato → dativo: vor der Tür." },
      { p: "Häng die Jacke an ___ Haken! (der Haken)", a: ["den"], e: "Movimento verso → accusativo: an den Haken." },
    ],
    tags: ["preposizioni", "casi", "luogo"],
  },
  {
    structure: "sich waschen · sich die Hände waschen",
    title: "I verbi riflessivi",
    text: `
      Il pronome riflessivo è **sich** alla 3ª persona (singolare e plurale) e alla forma Sie. Alle altre persone coincide con il pronome personale.

      | | accusativo | dativo |
      | ich | mich | mir |
      | du | dich | dir |
      | er/sie/es | sich | sich |
      | wir | uns | uns |
      | ihr | euch | euch |
      | sie/Sie | sich | sich |

      - Normalmente il riflessivo è all'**accusativo**: Ich wasche **mich**.
      - Se c'è già un complemento oggetto, il riflessivo va al **dativo**: Ich wasche **mir** die Hände. Ich putze **mir** die Zähne.
      - Nel Perfekt i verbi riflessivi usano **haben**: Ich habe **mich** gefreut.

      Molti verbi sono riflessivi in entrambe le lingue: sich beeilen (sbrigarsi), sich bewerben (candidarsi), sich interessieren für (interessarsi di), sich erkälten (raffreddarsi). Altri lo sono solo in tedesco: sich duschen (fare la doccia), sich erholen (riposare, riprendersi).
    `,
    compare: `Con le parti del corpo l'italiano usa l'articolo («mi lavo **le** mani»), il tedesco il riflessivo dativo + articolo: «Ich wasche **mir die** Hände».`,
    examples: [
      ["Ich freue mich auf das Wochenende.", "Non vedo l'ora che arrivi il fine settimana."],
      ["Beeil dich!", "Sbrigati!"],
      ["Wir treffen uns um acht.", "Ci vediamo alle otto."],
      ["Ich putze mir die Zähne.", "Mi lavo i denti."],
      ["Hast du dich gut erholt?", "Ti sei riposato bene?"],
    ],
    exercises: [
      { p: "Ich ziehe ___ schnell an. (mi vesto)", a: ["mich"], e: "Nessun altro oggetto → accusativo: mich." },
      { p: "Ich wasche ___ die Haare.", a: ["mir"], e: "C'è già l'oggetto (die Haare) → riflessivo al dativo: mir." },
      { p: "Interessierst du ___ für Kunst?", a: ["dich"], e: "du → dich." },
      { p: "Wir ___ uns gestern getroffen.", a: ["haben"], c: ["haben", "sind"], e: "I verbi riflessivi formano il Perfekt con haben.", w: { "sind": "I verbi riflessivi formano il Perfekt sempre con haben." } },
    ],
    tags: ["verbi", "riflessivi"],
  },
  {
    structure: "…, weil + … + Verb (am Ende)",
    title: "La subordinata con weil (verbo in fondo)",
    text: `
      Nelle **frasi subordinate** il verbo coniugato va **in fondo**. La prima che si impara è con **weil** (perché):

      - Ich lerne Deutsch. Ich **will** in München arbeiten.
      - Ich lerne Deutsch, **weil** ich in München arbeiten **will**.

      Dettagli:
      - prima di weil c'è sempre la **virgola**.
      - con un verbo separabile, il prefisso si **riattacca**: …, weil ich früh **aufstehe**.
      - con Perfekt o modali, l'ausiliare/modale va proprio in fondo: …, weil ich krank **gewesen bin**; …, weil ich arbeiten **muss**.
      - se la subordinata viene **prima**, la principale comincia con il verbo: **Weil** ich krank bin, **bleibe** ich zu Hause. (la subordinata occupa la posizione 1)

      **weil** (verbo in fondo) e **denn** (verbo in 2ª posizione) hanno lo stesso significato.
    `,
    compare: `Errore tipico italiano: «…, weil ich bin krank». Nella subordinata il verbo deve chiudere la frase: «…, weil ich krank **bin**». (Nel parlato tedesco informale si sente «weil» con verbo in 2ª posizione, ma per l'esame va in fondo.)`,
    examples: [
      ["Ich bleibe zu Hause, weil ich krank bin.", "Resto a casa perché sono malato."],
      ["Er kommt nicht, weil er arbeiten muss.", "Non viene perché deve lavorare."],
      ["Weil es regnet, nehmen wir die U-Bahn.", "Siccome piove, prendiamo la metro."],
      ["Ich bin müde, weil ich um fünf aufgestanden bin.", "Sono stanco perché mi sono alzato alle cinque."],
    ],
    exercises: [
      { p: "Ich gehe nicht mit, weil ich keine Zeit ___.", a: ["habe"], e: "Nella subordinata il verbo coniugato va in fondo: … keine Zeit habe." },
      { p: "Unisci con weil: Ich lerne Deutsch. Ich mag die Sprache.", a: ["Ich lerne Deutsch, weil ich die Sprache mag"], e: "…, weil ich die Sprache mag." },
      { p: "Unisci con weil: Er ist müde. Er steht früh auf.", a: ["Er ist müde, weil er früh aufsteht"], h: "il verbo separabile si riunisce", e: "In subordinata aufstehen si ricompone in fondo: …, weil er früh aufsteht." },
      { p: "Weil das Wetter schön ist, ___ wir spazieren. (gehen)", a: ["gehen"], e: "Dopo la subordinata in prima posizione viene subito il verbo della principale: … , gehen wir spazieren." },
    ],
    tags: ["subordinate", "ordine delle parole", "connettivi"],
  },
  {
    structure: "…, dass + … + Verb",
    title: "La subordinata con dass",
    text: `
      **dass** introduce una frase dichiarativa (= italiano «che»). Anche qui il **verbo va in fondo**.

      Si usa dopo verbi di opinione, conoscenza e sentimento:
      - Ich glaube / denke / finde / weiß / hoffe, **dass** …
      - Es ist wichtig / schön / schade, **dass** …
      - Ich freue mich, **dass** …

      - Ich glaube, **dass** er heute **kommt**.
      - Es ist schade, **dass** du nicht **mitkommen kannst**.

      Dopo glauben, denken, meinen il dass si può omettere: allora la frase segue l'ordine normale → «Ich glaube, er **kommt** heute».

      Non confondere **dass** (congiunzione, «che») con **das** (articolo/pronome).
    `,
    compare: `L'italiano dopo «credo che / spero che» usa il congiuntivo («credo che venga»); il tedesco no: indicativo con il verbo in fondo. Una difficoltà in meno!`,
    examples: [
      ["Ich hoffe, dass das Wetter morgen schön ist.", "Spero che domani il tempo sia bello."],
      ["Weißt du, dass Paul nach Berlin umzieht?", "Sai che Paul si trasferisce a Berlino?"],
      ["Es ist wichtig, dass du pünktlich bist.", "È importante che tu sia puntuale."],
      ["Ich finde, dass München zu teuer ist.", "Trovo che Monaco sia troppo cara."],
    ],
    exercises: [
      { p: "Ich denke, dass der Film sehr gut ___.", a: ["ist"], e: "Subordinata con dass: verbo in fondo." },
      { p: "Unisci con dass: Ich weiß. Du hast recht.", a: ["Ich weiß, dass du recht hast"], e: "…, dass du recht hast." },
      { p: "Ich glaube, ___ sie Italienerin ist.", a: ["dass"], c: ["dass", "das"], e: "Congiunzione «che» → dass (con doppia s).", w: { "das": "das è articolo o pronome; la congiunzione «che» si scrive dass." } },
    ],
    tags: ["subordinate", "ordine delle parole"],
  },
  {
    structure: "wenn … / als …",
    title: "Quando: wenn o als?",
    text: `
      «Quando» si traduce con **als** o **wenn** (entrambi con il verbo in fondo):

      | | presente/futuro | passato |
      | una sola volta | **wenn** | **als** |
      | più volte (ogni volta che) | **wenn** | **wenn** (immer wenn) |

      - **Als** ich Kind **war**, wohnte ich in Neapel. (un periodo unico nel passato)
      - **Wenn** ich nach München **komme**, besuche ich dich. (futuro)
      - **(Immer) wenn** ich in München **war**, habe ich Weißwurst gegessen. (ripetuto nel passato)

      **wenn** significa anche «**se**» (condizione): Wenn es regnet, bleiben wir zu Hause.

      Per le **domande** si usa sempre **wann**: Wann kommst du?
    `,
    compare: `Inglese: when (una volta) / whenever (ogni volta). L'italiano non distingue. Trucco: passato + una sola volta = als; tutto il resto = wenn.`,
    examples: [
      ["Als ich in Wien war, habe ich viel Kaffee getrunken.", "Quando ero a Vienna ho bevuto molto caffè."],
      ["Wenn ich Zeit habe, lese ich.", "Quando/se ho tempo leggo."],
      ["Immer wenn ich ihn sehe, lacht er.", "Ogni volta che lo vedo ride."],
      ["Ruf mich an, wenn du angekommen bist.", "Chiamami quando sei arrivato."],
    ],
    exercises: [
      { p: "___ ich 18 war, habe ich den Führerschein gemacht.", a: ["Als"], c: ["Als", "Wenn", "Wann"], e: "Evento unico nel passato → als.", w: { "Wenn": "wenn nel passato indica un fatto ripetuto; avere 18 anni accade una volta sola.", "Wann": "wann è solo interrogativo («quando?»)." } },
      { p: "___ du Hilfe brauchst, ruf mich an!", a: ["Wenn"], c: ["Als", "Wenn", "Wann"], e: "Condizione / futuro → wenn.", w: { "Als": "als si usa solo per il passato.", "Wann": "wann è solo interrogativo." } },
      { p: "___ beginnt das Konzert?", a: ["Wann"], c: ["Als", "Wenn", "Wann"], e: "Domanda → wann.", w: { "Als": "als introduce una subordinata al passato, non una domanda.", "Wenn": "wenn introduce una subordinata, non una domanda diretta." } },
      { p: "Immer ___ wir in Italien waren, war das Wetter schön.", a: ["wenn"], c: ["als", "wenn"], e: "Azione ripetuta nel passato → (immer) wenn.", w: { "als": "als indica un fatto unico; immer dice che si ripeteva." } },
    ],
    tags: ["subordinate", "connettivi", "tempo"],
  },
  {
    structure: "Ich weiß nicht, ob … · Kannst du mir sagen, wo …?",
    title: "Domande indirette (ob e W-)",
    text: `
      Le domande indirette sono subordinate: **verbo in fondo**.

      - Domanda sì/no → **ob** (se): «Kommt er?» → Ich weiß nicht, **ob** er **kommt**.
      - Domanda con W- → la parola W fa da congiunzione: «Wo ist der Bahnhof?» → Können Sie mir sagen, **wo** der Bahnhof **ist**?

      Sono il modo più **cortese** di chiedere informazioni:
      - Wissen Sie, **wann** der Zug **abfährt**?
      - Darf ich fragen, **wie viel** das **kostet**?

      Non confondere **ob** (se, dubbio) e **wenn** (se, condizione): «Ich weiß nicht, **ob** ich komme» / «**Wenn** ich Zeit habe, komme ich».
    `,
    compare: `«Se» italiano = ob (domanda indiretta) oppure wenn (condizione). Inglese: whether/if vs if.`,
    examples: [
      ["Können Sie mir sagen, wo die nächste Apotheke ist?", "Mi sa dire dov'è la farmacia più vicina?"],
      ["Weißt du, ob das Museum heute offen ist?", "Sai se il museo è aperto oggi?"],
      ["Ich frage mich, warum er nicht anruft.", "Mi chiedo perché non chiami."],
      ["Wissen Sie, wann der letzte Bus fährt?", "Sa quando parte l'ultimo autobus?"],
    ],
    exercises: [
      { p: "Ich weiß nicht, ___ er Zeit hat.", a: ["ob"], c: ["ob", "wenn", "dass"], e: "Domanda sì/no indiretta → ob.", w: { "wenn": "wenn è il «se» della condizione; qui il «se» è una domanda indiretta.", "dass": "dass = che: introduce un fatto, non un dubbio." } },
      { p: "Trasforma: «Wo wohnt Anna?» → Weißt du, …", a: ["Weißt du, wo Anna wohnt", "wo Anna wohnt"], e: "Weißt du, wo Anna wohnt? (verbo in fondo)" },
      { p: "Trasforma: «Wann beginnt der Kurs?» → Können Sie mir sagen, …", a: ["Können Sie mir sagen, wann der Kurs beginnt", "wann der Kurs beginnt"], e: "…, wann der Kurs beginnt?" },
    ],
    tags: ["subordinate", "domande"],
  },
  {
    structure: "schnell → schneller → am schnellsten",
    title: "Comparativo e superlativo",
    text: `
      - **Comparativo**: aggettivo + **-er** → schnell**er**, billig**er**. Il secondo termine è introdotto da **als**: Der Zug ist schneller **als** der Bus.
      - **Uguaglianza**: **so … wie** → Er ist **so** groß **wie** ich.
      - **Superlativo** (predicativo e avverbio): **am** + aggettivo + **-sten** → am schnellsten, am billigsten. Davanti a un nome: der/die/das + -ste: der schnellste Zug.

      Molti aggettivi brevi prendono l'**Umlaut**: alt → älter → am ältesten; groß → größer → am größten; jung → jünger; kalt → kälter; warm → wärmer; lang → länger; kurz → kürzer.

      Dopo **-d, -t, -s, -ß, -z** il superlativo prende **-esten**: am ältesten, am heißesten.

      Irregolari:
      | positivo | comparativo | superlativo |
      | gut | besser | am besten |
      | viel | mehr | am meisten |
      | gern | lieber | am liebsten |
      | hoch | höher | am höchsten |
      | nah | näher | am nächsten |
    `,
    compare: `Il tedesco funziona come l'inglese (fast-er, fast-est), anche con aggettivi lunghi: «interessanter» (non *«mehr interessant»), a differenza dell'inglese «more interesting». «Di» nel paragone = als (non «von»).`,
    examples: [
      ["München ist teurer als Mailand.", "Monaco è più cara di Milano."],
      ["Mein Bruder ist so alt wie ich.", "Mio fratello ha la mia stessa età."],
      ["Die Zugspitze ist der höchste Berg Deutschlands.", "La Zugspitze è la montagna più alta della Germania."],
      ["Am liebsten trinke ich Weißbier.", "Più di tutto mi piace la birra bianca."],
    ],
    exercises: [
      { p: "Berlin ist größer ___ München.", a: ["als"], c: ["als", "wie", "von"], e: "Comparativo di maggioranza → als.", w: { "wie": "wie si usa per l'uguaglianza (so groß wie).", "von": "Calco dell'italiano «più grande di»: in tedesco als." } },
      { p: "Der ICE ist ___ (schnell) als der Regionalzug.", a: ["schneller"], e: "schnell → schneller." },
      { p: "Mein Deutsch wird immer ___ (gut).", a: ["besser"], e: "gut → besser (irregolare)." },
      { p: "Im Juli ist es am ___ (warm).", a: ["wärmsten"], e: "warm → am wärmsten (con Umlaut)." },
      { p: "Er ist so alt ___ meine Schwester.", a: ["wie"], c: ["als", "wie"], e: "Uguaglianza: so … wie.", w: { "als": "als si usa con il comparativo (älter als); con so … si usa wie." } },
    ],
    tags: ["aggettivi", "comparativo"],
  },
  {
    structure: "der neue Tisch · die neue Lampe · das neue Auto",
    title: "Aggettivo dopo l'articolo determinativo",
    text: `
      Quando l'aggettivo sta **davanti al nome** si declina. Dopo **der/die/das** (e dieser, jeder, welcher, alle) le desinenze sono solo **-e** o **-en**:

      | | maschile | femminile | neutro | plurale |
      | nominativo | der neu**e** Tisch | die neu**e** Lampe | das neu**e** Auto | die neu**en** Autos |
      | accusativo | den neu**en** Tisch | die neu**e** Lampe | das neu**e** Auto | die neu**en** Autos |
      | dativo | dem neu**en** Tisch | der neu**en** Lampe | dem neu**en** Auto | den neu**en** Autos |
      | genitivo | des neu**en** Tisches | der neu**en** Lampe | des neu**en** Autos | der neu**en** Autos |

      Regola visiva: **-e** solo nei 5 casi «a forma di L» (nominativo singolare + accusativo femminile e neutro); **-en** in tutti gli altri.

      Dopo il verbo (sein, werden, bleiben) l'aggettivo **non si declina**: Der Tisch ist **neu**.
    `,
    compare: `L'italiano accorda l'aggettivo per genere e numero (nuovo/nuova/nuovi); il tedesco anche per caso, e solo quando sta davanti al nome. Il declinatore nel Prontuario genera tutte le forme.`,
    examples: [
      ["Der kleine Junge spielt im Garten.", "Il ragazzino gioca in giardino."],
      ["Ich nehme den roten Pullover.", "Prendo il maglione rosso."],
      ["Wir wohnen in dem gelben Haus.", "Abitiamo nella casa gialla."],
      ["Die alten Bücher sind im Regal.", "I libri vecchi sono sullo scaffale."],
    ],
    exercises: [
      { p: "Der ___ (alt) Mann wohnt neben uns.", a: ["alte"], e: "Nominativo maschile dopo der → -e: der alte Mann." },
      { p: "Ich kaufe den ___ (schwarz) Mantel.", a: ["schwarzen"], e: "Accusativo maschile → -en: den schwarzen Mantel." },
      { p: "Mit dem ___ (neu) Fahrrad fahre ich zur Arbeit.", a: ["neuen"], e: "Dativo → sempre -en." },
      { p: "Die ___ (schön) Blumen sind für dich.", a: ["schönen"], e: "Plurale → -en." },
    ],
    tags: ["aggettivi", "declinazione"],
  },
  {
    structure: "ein neuer Tisch · eine neue Lampe · ein neues Auto",
    title: "Aggettivo dopo l'articolo indeterminativo",
    text: `
      Dopo **ein, kein** e i **possessivi** (mein, dein…) l'aggettivo «mostra» il genere quando l'articolo non lo fa: **-er** (maschile) e **-es** (neutro) al nominativo, **-es** al neutro accusativo.

      | | maschile | femminile | neutro | plurale (kein/mein) |
      | nominativo | ein neu**er** Tisch | eine neu**e** Lampe | ein neu**es** Auto | keine neu**en** Autos |
      | accusativo | einen neu**en** Tisch | eine neu**e** Lampe | ein neu**es** Auto | keine neu**en** Autos |
      | dativo | einem neu**en** Tisch | einer neu**en** Lampe | einem neu**en** Auto | keinen neu**en** Autos |
      | genitivo | eines neu**en** Tisches | einer neu**en** Lampe | eines neu**en** Autos | keiner neu**en** Autos |

      Logica: **ein** non dice se il nome è maschile o neutro, quindi lo dice l'aggettivo (-er = der, -es = das).
    `,
    examples: [
      ["Das ist ein schöner Tag!", "È una bella giornata!"],
      ["Ich suche eine günstige Wohnung.", "Cerco un appartamento economico."],
      ["Sie hat ein kleines Kind.", "Ha un bambino piccolo."],
      ["Wir wohnen in einem alten Haus.", "Abitiamo in una casa vecchia."],
      ["Mein neuer Kollege kommt aus Graz.", "Il mio nuovo collega viene da Graz."],
    ],
    exercises: [
      { p: "Das ist ein ___ (gut) Restaurant.", a: ["gutes"], e: "Neutro nominativo dopo ein → -es: ein gutes Restaurant." },
      { p: "Ich habe einen ___ (neu) Job.", a: ["neuen"], e: "Accusativo maschile → -en." },
      { p: "Er ist ein ___ (nett) Mensch.", a: ["netter"], e: "Maschile nominativo dopo ein → -er." },
      { p: "Sie trinkt eine ___ (heiß) Schokolade.", a: ["heiße"], e: "Femminile accusativo → -e." },
    ],
    tags: ["aggettivi", "declinazione"],
  },
  {
    structure: "frischer Kaffee · kalte Milch · gutes Bier",
    title: "Aggettivo senza articolo",
    text: `
      Se **non c'è articolo** (es. con sostanze, plurali generici, dopo numeri), l'aggettivo prende le desinenze che avrebbe l'articolo determinativo:

      | | maschile | femminile | neutro | plurale |
      | nominativo | frisch**er** Kaffee | kalt**e** Milch | gut**es** Bier | alt**e** Freunde |
      | accusativo | frisch**en** Kaffee | kalt**e** Milch | gut**es** Bier | alt**e** Freunde |
      | dativo | frisch**em** Kaffee | kalt**er** Milch | gut**em** Bier | alt**en** Freunden |
      | genitivo | frisch**en** Kaffees | kalt**er** Milch | gut**en** Biers | alt**er** Freunde |

      Confronta: der → -er, die → -e, das → -es, dem → -em, den → -en.

      Tipico in espressioni fisse e sui menu: «Herzlichen Glückwunsch!», «Viele Grüße», «mit freundlichen Grüßen», «bayerisches Bier», «frische Brezen».
    `,
    examples: [
      ["Ich trinke gern kalte Milch.", "Mi piace bere latte freddo."],
      ["Hier gibt es frisches Brot.", "Qui c'è pane fresco."],
      ["Mit freundlichen Grüßen", "Cordiali saluti"],
      ["Wir haben nette Nachbarn.", "Abbiamo dei vicini simpatici."],
    ],
    exercises: [
      { p: "Ich mag ___ (italienisch) Kaffee.", a: ["italienischen"], h: "accusativo maschile", e: "Senza articolo, accusativo maschile → -en (come den)." },
      { p: "Hier gibt es ___ (gut) Wein.", a: ["guten"], e: "es gibt + accusativo, maschile → guten Wein." },
      { p: "Das ist ___ (frisch) Obst.", a: ["frisches"], e: "das Obst, nominativo neutro → -es (come das)." },
      { p: "Er trinkt Tee mit ___ (warm) Milch.", a: ["warmer"], e: "mit + dativo, femminile → -er (come der)." },
    ],
    tags: ["aggettivi", "declinazione"],
  },
  {
    structure: "ich konnte · musste · wollte · durfte · sollte",
    title: "Il Präteritum dei verbi modali",
    text: `
      Come per sein e haben, nel passato dei modali si usa quasi sempre il **Präteritum**. Si forma con la radice **senza Umlaut** + **-te**:

      | | können | müssen | wollen | dürfen | sollen | mögen |
      | ich/er | konnte | musste | wollte | durfte | sollte | mochte |
      | du | konntest | musstest | wolltest | durftest | solltest | mochtest |
      | wir/sie | konnten | mussten | wollten | durften | sollten | mochten |
      | ihr | konntet | musstet | wolltet | durftet | solltet | mochtet |

      L'infinito resta in fondo: «Ich **musste** gestern lange **arbeiten**.»

      Attenzione: **ich sollte** è anche il Konjunktiv II di sollen («dovrei»): «Du **solltest** mehr schlafen» = dovresti dormire di più.
    `,
    examples: [
      ["Ich konnte gestern nicht kommen.", "Ieri non sono potuto venire."],
      ["Als Kind wollte ich Pilot werden.", "Da bambino volevo fare il pilota."],
      ["Wir mussten eine Stunde warten.", "Abbiamo dovuto aspettare un'ora."],
      ["Durftest du als Kind lange fernsehen?", "Da bambino potevi guardare la TV a lungo?"],
    ],
    exercises: [
      { p: "Gestern ___ ich nicht schlafen. (non potevo)", a: ["konnte"], e: "können → ich konnte (senza Umlaut)." },
      { p: "Wir ___ den Zug nehmen. (abbiamo dovuto)", a: ["mussten"], e: "müssen → wir mussten." },
      { p: "Er ___ nicht mitkommen. (non voleva)", a: ["wollte"], e: "wollen → er wollte." },
    ],
    tags: ["verbi", "modali", "Präteritum"],
  },
  {
    structure: "angekommen · verstanden · studiert",
    title: "Il Perfekt: separabili, inseparabili, -ieren",
    text: `
      Ricapitolazione dei participi «speciali»:

      | tipo | regola | esempi |
      | separabili | prefisso + **ge** + verbo | aufgestanden, eingekauft, angerufen, ferngesehen |
      | inseparabili (be-, ver-, er-, ent-, emp-, ge-, zer-, miss-) | **senza ge-** | bezahlt, verstanden, erklärt, bekommen, gehört |
      | verbi in -ieren | **senza ge-** | studiert, telefoniert, passiert, probiert |
      | separabile + -ieren | prefisso + participio senza ge | ausprobiert |

      Il participio di un verbo con prefisso inseparabile può coincidere con l'infinito: bekommen → **bekommen**, vergessen → **vergessen**, gefallen → **gefallen**.

      Come capire se un prefisso è separabile? Ascolta l'accento: i separabili sono accentati (**AUF**machen), gli inseparabili no (be**ZAH**len).
    `,
    examples: [
      ["Wann bist du angekommen?", "Quando sei arrivato?"],
      ["Ich habe das nicht verstanden.", "Non l'ho capito."],
      ["Was ist passiert?", "Cos'è successo?"],
      ["Hast du den neuen Käse schon probiert?", "Hai già assaggiato il formaggio nuovo?"],
      ["Wir haben die Stadt besichtigt.", "Abbiamo visitato la città."],
    ],
    exercises: [
      { p: "Ich habe dich gestern ___. (anrufen)", a: ["angerufen"], e: "Separabile: an-ge-rufen." },
      { p: "Hast du alles ___? (verstehen)", a: ["verstanden"], e: "Inseparabile ver- → niente ge-: verstanden." },
      { p: "Ich habe mit meiner Mutter ___. (telefonieren)", a: ["telefoniert"], e: "-ieren → telefoniert." },
      { p: "Er hat sich für die Stelle ___. (bewerben)", a: ["beworben"], h: "be- è inseparabile; werben è forte", e: "bewerben: niente ge- e participio forte → beworben." },
      { p: "Der Kuchen hat mir sehr gut ___. (gefallen)", a: ["gefallen"], e: "gefallen: prefisso ge- inseparabile, il participio è uguale all'infinito." },
    ],
    tags: ["verbi", "Perfekt"],
  },
  {
    structure: "werden + … + Infinitiv",
    title: "Il futuro (Futur I) e il presente con valore di futuro",
    text: `
      Il futuro si forma con **werden** coniugato + **infinito in fondo**:
      - Ich **werde** nächstes Jahr in München **arbeiten**.

      | ich werde | du wirst | er wird | wir werden | ihr werdet | sie werden |

      Ma nella lingua di tutti i giorni il futuro si esprime soprattutto con il **presente** + un'indicazione di tempo:
      - Morgen **fahre** ich nach Salzburg.

      **werden** + infinito si usa invece per:
      - promesse e intenzioni decise: «Ich **werde** dir **helfen**!»
      - previsioni: «Es **wird** morgen **regnen**.»
      - supposizioni sul presente (B1): «Er **wird** wohl krank **sein**.» (sarà malato)

      Non confondere con **werden** = diventare: «Es wird dunkel.»
    `,
    examples: [
      ["Morgen gehe ich ins Museum.", "Domani vado al museo."],
      ["Ich werde nie wieder so viel Bier trinken!", "Non berrò mai più tanta birra!"],
      ["Es wird bald schneien.", "Presto nevicherà."],
      ["Was wirst du nach dem Kurs machen?", "Cosa farai dopo il corso?"],
    ],
    exercises: [
      { p: "Ich ___ dich morgen anrufen. (futuro)", a: ["werde"], e: "werden → ich werde + infinito in fondo." },
      { p: "Du ___ sehen, das klappt! (futuro)", a: ["wirst"], e: "werden → du wirst." },
      { p: "Riordina: (wird / regnen / es / morgen)", a: ["Morgen wird es regnen", "Es wird morgen regnen"], e: "werden in 2ª posizione, infinito in fondo." },
    ],
    tags: ["verbi", "futuro"],
  },
  {
    structure: "warten auf + Akk · Worauf? · Darauf!",
    title: "Verbi con preposizione; wo(r)- e da(r)-",
    text: `
      Molti verbi si usano con una **preposizione fissa** che determina il caso. Vanno imparati come unità:

      | verbo | preposizione | esempio |
      | warten | auf + Akk | Ich warte auf den Bus. |
      | sich freuen | auf + Akk (futuro) / über + Akk (presente/passato) | Ich freue mich auf die Reise. |
      | denken | an + Akk | Ich denke an dich. |
      | sich interessieren | für + Akk | Ich interessiere mich für Kunst. |
      | sich erinnern | an + Akk | Erinnerst du dich an mich? |
      | sprechen | über + Akk / mit + Dat | Wir sprechen über Politik. |
      | träumen | von + Dat | Ich träume von einem Haus am See. |
      | Angst haben | vor + Dat | Ich habe Angst vor Spinnen. |
      | teilnehmen | an + Dat | Ich nehme am Kurs teil. |

      **Domande e pronomi**:
      - per **cose**: **wo(r)** + preposizione / **da(r)** + preposizione: Worauf wartest du? – Ich warte **darauf**. (la -r- si inserisce davanti a vocale: wo**r**an, da**r**über)
      - per **persone**: preposizione + pronome: **Auf wen** wartest du? – **Auf ihn**.
    `,
    compare: `Le preposizioni spesso non coincidono con l'italiano: «aspettare qualcuno» = warten **auf** + Akk; «pensare a» = denken **an**; «interessarsi di» = sich interessieren **für**. L'inglese aiuta a volte (wait **for**, dream **of**).`,
    examples: [
      ["Ich warte schon seit zwanzig Minuten auf dich.", "Ti aspetto già da venti minuti."],
      ["Wir freuen uns auf das Oktoberfest.", "Non vediamo l'ora dell'Oktoberfest."],
      ["Worüber sprecht ihr? – Über den Urlaub.", "Di cosa parlate? – Delle vacanze."],
      ["Denkst du an den Termin? – Ja, ich denke daran.", "Ti ricordi dell'appuntamento? – Sì, ci penso."],
    ],
    exercises: [
      { p: "Ich warte ___ den Zug.", a: ["auf"], e: "warten auf + accusativo." },
      { p: "Sie interessiert sich ___ Fußball.", a: ["für"], e: "sich interessieren für + accusativo." },
      { p: "___ freust du dich? – Auf die Ferien.", a: ["Worauf"], e: "Cosa + auf → worauf (la r davanti a vocale)." },
      { p: "Hast du Angst vor dem Hund? – Ja, ich habe Angst ___.", a: ["vor ihm", "davor"], h: "il cane è una cosa o «una persona»?", e: "Per gli animali entrambi sono possibili: vor ihm (lo si tratta come persona) o davor." },
      { p: "Erinnerst du dich ___ unseren ersten Urlaub?", a: ["an"], e: "sich erinnern an + accusativo." },
    ],
    tags: ["verbi", "preposizioni"],
  },
  {
    structure: "Ich hätte gern … · Könnten Sie …? · Würden Sie …?",
    title: "Il Konjunktiv II di cortesia",
    text: `
      Per chiedere qualcosa in modo **gentile** si usa il Konjunktiv II (= il nostro condizionale):

      | forma | uso | esempio |
      | ich hätte gern | ordinare, chiedere | Ich hätte gern ein Bier. |
      | ich möchte | desiderio | Ich möchte zahlen. |
      | könnten Sie …? | richiesta cortese | Könnten Sie mir helfen? |
      | würden Sie …? | richiesta cortese | Würden Sie das Fenster schließen? |
      | wäre es möglich, …? | richiesta molto formale | Wäre es möglich, früher einzuchecken? |
      | Sie sollten … / du solltest … | consiglio | Du solltest mehr schlafen. |

      Coniugazione di **würde**: ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden.

      A B1 vedremo il Konjunktiv II per ipotesi e desideri irreali (Wenn ich reich wäre…).
    `,
    compare: `Come il condizionale italiano di cortesia («vorrei», «potrebbe…?»). «Ich hätte gern» (letteralmente «avrei volentieri») è la formula più naturale al bar e al ristorante, più di «ich will», che suona brusco.`,
    examples: [
      ["Ich hätte gern zwei Brezen, bitte.", "Vorrei due brezel, per favore."],
      ["Könnten Sie das bitte wiederholen?", "Potrebbe ripetere, per favore?"],
      ["Würden Sie mir die Rechnung bringen?", "Mi porterebbe il conto?"],
      ["Du solltest den Englischen Garten besuchen.", "Dovresti visitare l'Englischer Garten."],
    ],
    exercises: [
      { p: "___ Sie mir bitte helfen? (potrebbe)", a: ["Könnten"], e: "Richiesta cortese → Könnten Sie …?" },
      { p: "Ich ___ gern eine Apfelschorle. (vorrei, al bar)", a: ["hätte"], e: "Ordinare → Ich hätte gern …" },
      { p: "Du ___ zum Arzt gehen. (dovresti)", a: ["solltest"], e: "Consiglio → du solltest." },
      { p: "Was ___ Sie mir empfehlen? (consiglierebbe)", a: ["würden"], e: "würden + infinito: Was würden Sie mir empfehlen?" },
    ],
    tags: ["Konjunktiv II", "cortesia", "verbi"],
  },
  {
    structure: "Peters Auto · das Auto von Peter · das Auto des Vaters",
    title: "Esprimere il possesso: genitivo e von",
    text: `
      Tre modi per dire «di»:

      - **Nome proprio + -s** (senza apostrofo): **Peters** Auto, **Annas** Bruder, **Münchens** Altstadt.
      - **von + dativo** (lingua parlata): das Auto **von** meinem Vater, die Wohnung **von** Anna.
      - **Genitivo** (lingua scritta e formale): das Auto **des** Vater**s**, die Farbe **der** Tasche.

      | | maschile | femminile | neutro | plurale |
      | genitivo | des …(e)s | der | des …(e)s | der |
      | indeterminativo | eines …(e)s | einer | eines …(e)s | – |

      I maschili e neutri aggiungono **-s** (o **-es** dopo una sillaba sola o una sibilante): des Mannes, des Hauses, des Autos.

      Domanda: **wessen?** (di chi?) → Wessen Tasche ist das?
    `,
    compare: `La costruzione «Peters Auto» ricorda il genitivo sassone inglese (Peter's car), ma senza apostrofo. Nel parlato si usa molto «von», più vicino all'italiano «di».`,
    examples: [
      ["Das ist Marias Fahrrad.", "Questa è la bici di Maria."],
      ["Die Wohnung von meinem Bruder ist groß.", "L'appartamento di mio fratello è grande."],
      ["Der Name des Hotels ist schwer.", "Il nome dell'hotel è difficile."],
      ["Wessen Jacke ist das?", "Di chi è questa giacca?"],
    ],
    exercises: [
      { p: "Das ist ___ Handy. (di Paul)", a: ["Pauls"], e: "Nome proprio + -s: Pauls Handy." },
      { p: "Das ist das Haus ___ Familie Huber. (della)", a: ["der"], e: "Genitivo femminile → der." },
      { p: "Die Farbe ___ Autos gefällt mir. (dell')", a: ["des"], e: "das Auto → genitivo des Autos." },
    ],
    tags: ["casi", "genitivo", "possesso"],
  },
  {
    structure: "man · jemand · niemand · etwas · nichts · alles",
    title: "I pronomi indefiniti",
    text: `
      | pronome | significato | nota |
      | **man** | si (impersonale) | verbo alla 3ª singolare: Man spricht hier Deutsch. |
      | **jemand** | qualcuno | Ist jemand da? |
      | **niemand** | nessuno | Niemand weiß es. |
      | **etwas** (was) | qualcosa | Möchtest du etwas trinken? |
      | **nichts** | niente | Ich habe nichts gesagt. |
      | **alles** | tutto | Alles klar! |
      | **alle** | tutti | Alle sind gekommen. |
      | **viel / wenig** | molto / poco | Ich weiß wenig darüber. |

      - **man** è solo soggetto; all'accusativo diventa **einen**, al dativo **einem**: «Das freut einen.»
      - In tedesco c'è **una sola negazione**: «Ich habe **nichts** gesehen» (non *«ich habe nicht nichts…»).
      - Dopo etwas/nichts/viel/wenig l'aggettivo si sostantiva con **-es**: etwas **Neues**, nichts **Besonderes**, viel **Gutes**.
    `,
    compare: `Il tedesco non accetta la doppia negazione italiana («non ho visto niente» = ich habe **nichts** gesehen). «Man» è come il «si» impersonale («qui si parla tedesco» = hier spricht man Deutsch).`,
    examples: [
      ["Wie sagt man das auf Deutsch?", "Come si dice in tedesco?"],
      ["Hat jemand meinen Schirm gesehen?", "Qualcuno ha visto il mio ombrello?"],
      ["Niemand hat angerufen.", "Non ha chiamato nessuno."],
      ["Gibt es etwas Neues?", "Ci sono novità?"],
    ],
    exercises: [
      { p: "Ich verstehe ___. (niente)", a: ["nichts"], e: "Una sola negazione: Ich verstehe nichts." },
      { p: "Hier darf ___ nicht parken. (si)", a: ["man"], e: "Soggetto impersonale → man." },
      { p: "Es ist ___ zu Hause. (nessuno)", a: ["niemand"], e: "nessuno → niemand." },
      { p: "Ich wünsche dir alles ___ (gut)!", a: ["Gute"], h: "aggettivo sostantivato dopo alles", e: "Dopo alles l'aggettivo sostantivato prende -e: alles Gute!" },
    ],
    tags: ["pronomi"],
  },
  {
    structure: "Es ist schwer, … zu + Infinitiv",
    title: "L'infinito con zu",
    text: `
      Dopo molti verbi, nomi e aggettivi l'infinito si costruisce con **zu**, in fondo alla frase:

      - verbi: anfangen, aufhören, versuchen, vergessen, vorhaben, hoffen, beginnen, Lust haben, Zeit haben
        → Ich **versuche**, mehr Deutsch **zu sprechen**.
      - aggettivi con es: es ist schwer/leicht/wichtig/schön …
        → **Es ist schwer**, früh auf**zu**stehen.
      - nomi: Lust, Zeit, Angst, die Möglichkeit …
        → Hast du **Lust**, ins Kino **zu gehen**?

      Con i **verbi separabili** lo zu va **in mezzo**: auf**zu**stehen, an**zu**rufen, ein**zu**kaufen.

      **Senza zu**: dopo i verbi modali (Ich kann schwimmen), dopo werden, lassen, e dopo gehen/sehen/hören (Ich gehe schwimmen).
    `,
    compare: `Corrisponde all'infinito italiano con «di/a» («cerco di parlare», «ho voglia di andare») e all'inglese «to». La differenza: in tedesco l'infinito va in fondo.`,
    examples: [
      ["Ich habe vergessen, dich anzurufen.", "Ho dimenticato di chiamarti."],
      ["Es ist wichtig, regelmäßig zu üben.", "È importante esercitarsi regolarmente."],
      ["Hast du Zeit, mir zu helfen?", "Hai tempo di aiutarmi?"],
      ["Er hat aufgehört zu rauchen.", "Ha smesso di fumare."],
    ],
    exercises: [
      { p: "Ich habe keine Lust, heute ___ ___. (kochen)", a: ["zu kochen"], e: "Lust haben + zu + infinito: zu kochen." },
      { p: "Vergiss nicht, die Tür ___. (abschließen)", a: ["abzuschließen"], e: "Verbo separabile: zu in mezzo → abzuschließen." },
      { p: "Ich kann gut ___. (kochen)", a: ["kochen"], h: "dopo un modale", e: "Dopo i modali niente zu: Ich kann gut kochen." },
    ],
    tags: ["infinito", "verbi"],
  },
  {
    structure: "deshalb · trotzdem · dann · danach + Verb + Subjekt",
    title: "Avverbi connettivi: deshalb, trotzdem, dann…",
    text: `
      Alcuni connettivi sono **avverbi**: occupano la **posizione 1**, quindi subito dopo viene il **verbo** e poi il soggetto (inversione).

      | avverbio | significato |
      | deshalb / deswegen / darum | perciò, per questo |
      | trotzdem | comunque, lo stesso |
      | dann / danach | poi / dopo |
      | sonst | altrimenti |
      | außerdem | inoltre |
      | zuerst … dann … zum Schluss | prima … poi … alla fine |

      - Es regnet, **deshalb bleiben wir** zu Hause.
      - Es regnet, **trotzdem gehen wir** spazieren.

      Confronta i tre tipi di connettivi:
      | tipo | esempio | posizione del verbo |
      | coordinante (und, aber, denn…) | …, **denn** ich **bin** müde. | 2ª (dopo il soggetto) |
      | avverbio (deshalb, trotzdem…) | …, **deshalb bin** ich müde. | subito dopo il connettivo |
      | subordinante (weil, obwohl…) | …, **weil** ich müde **bin**. | in fondo |
    `,
    examples: [
      ["Ich habe Hunger, deshalb koche ich jetzt.", "Ho fame, perciò ora cucino."],
      ["Das Hotel ist teuer, trotzdem bleiben wir.", "L'hotel è caro, ma restiamo lo stesso."],
      ["Zuerst frühstücken wir, dann gehen wir ins Museum.", "Prima facciamo colazione, poi andiamo al museo."],
      ["Beeil dich, sonst kommen wir zu spät!", "Sbrigati, altrimenti arriviamo tardi!"],
    ],
    exercises: [
      { p: "Ich bin krank, deshalb ___ ich zu Hause. (bleiben)", a: ["bleibe"], e: "Dopo deshalb viene subito il verbo: deshalb bleibe ich." },
      { p: "Unisci con trotzdem: Es ist kalt. Wir gehen schwimmen.", a: ["Es ist kalt, trotzdem gehen wir schwimmen"], e: "trotzdem + verbo + soggetto: trotzdem gehen wir schwimmen." },
      { p: "Er hat viel gelernt, ___ hat er die Prüfung nicht bestanden.", a: ["trotzdem"], c: ["deshalb", "trotzdem", "denn"], e: "Contrasto (risultato inatteso) → trotzdem.", w: { "deshalb": "deshalb = perciò: darebbe una conseguenza logica, qui c'è un contrasto.", "denn": "denn = perché: introduce una causa, e dopo denn il soggetto resta prima del verbo." } },
    ],
    tags: ["connettivi", "ordine delle parole"],
  },
  {
    structure: "der erste · am ersten Mai · der dritte Stock",
    title: "I numeri ordinali e le date",
    text: `
      Gli ordinali si formano con:
      - **-te** da 1 a 19: zwei**te**, vier**te**, zehn**te** — irregolari: **erste**, **dritte**, **siebte**, **achte**
      - **-ste** da 20 in poi: zwanzig**ste**, einunddreißig**ste**, hundert**ste**

      Si declinano come aggettivi: der erste Tag, am ersten Tag, im dritten Stock.

      Nella scrittura si usa il **punto**: der 3. Mai = der dritte Mai.

      Date:
      - Der Wievielte ist heute? – Heute ist **der dritte** Oktober. (nominativo)
      - Wann hast du Geburtstag? – **Am dritten** Oktober. (am + dativo → -en)
      - Nelle lettere: München, **den** 3. Oktober 2026.
    `,
    examples: [
      ["Heute ist der erste Mai.", "Oggi è il primo maggio."],
      ["Ich habe am zwanzigsten Juni Geburtstag.", "Compio gli anni il venti giugno."],
      ["Wir wohnen im vierten Stock.", "Abitiamo al quarto piano."],
      ["Das ist mein dritter Besuch in München.", "È la mia terza visita a Monaco."],
    ],
    exercises: [
      { p: "Heute ist der ___ (3.) Juli.", a: ["dritte"], e: "3 → dritte (irregolare), nominativo → -e." },
      { p: "Ich komme am ___ (7.) August.", a: ["siebten"], e: "7 → siebte; am + dativo → siebten." },
      { p: "Wir feiern am ___ (1.) Januar.", a: ["ersten"], e: "1 → erste; am ersten." },
      { p: "Das ist der ___ (20.) Geburtstag.", a: ["zwanzigste"], e: "Da 20 in poi → -ste: zwanzigste." },
    ],
    tags: ["numeri", "date"],
  },
];
