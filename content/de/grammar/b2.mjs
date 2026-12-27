// Grammatica B2.

export default [
  {
    structure: "sein + Partizip II (Die Tür ist geschlossen.)",
    title: "Il passivo di stato (Zustandspassiv)",
    text: `
      Il tedesco distingue due passivi:
      - **Vorgangspassiv** (werden + P II): descrive l'**azione/il processo** → Die Tür **wird** geschlossen. (qualcuno la sta chiudendo)
      - **Zustandspassiv** (sein + P II): descrive lo **stato risultante** → Die Tür **ist** geschlossen. (è chiusa)

      | | processo | stato risultante |
      | presente | Das Geschäft wird geöffnet. | Das Geschäft ist geöffnet. |
      | passato | Das Geschäft wurde geöffnet. | Das Geschäft war geöffnet. |

      Lo Zustandspassiv è frequentissimo in avvisi e descrizioni: «Geöffnet von 9 bis 18 Uhr», «Der Tisch ist reserviert», «Die Straße ist gesperrt».
    `,
    compare: `L'italiano usa «essere» per entrambi («la porta è chiusa» / «la porta è stata chiusa»), e «venire» solo per il processo. Regola pratica: dove in italiano puoi dire «viene» → werden; dove c'è solo uno stato → sein.`,
    examples: [
      ["Der Tisch ist für 20 Uhr reserviert.", "Il tavolo è prenotato per le 20."],
      ["Wann wird das Museum geöffnet? – Es ist schon geöffnet.", "Quando apre il museo? – È già aperto."],
      ["Die Brücke war wochenlang gesperrt.", "Il ponte è rimasto chiuso per settimane."],
      ["Alles ist vorbereitet, wir können anfangen.", "È tutto pronto, possiamo cominciare."],
    ],
    exercises: [
      { p: "Keine Sorge, die Rechnung ___ schon bezahlt. (stato)", a: ["ist"], c: ["ist", "wird"], e: "Stato risultante → sein: ist bezahlt.", w: { "wird": "wird … bezahlt direbbe che qualcuno la sta pagando; schon indica un risultato." } },
      { p: "Die Wohnung ___ gerade renoviert. (processo)", a: ["wird"], c: ["ist", "wird"], e: "Azione in corso (gerade) → werden.", w: { "ist": "ist renoviert direbbe che i lavori sono finiti; gerade indica un processo." } },
      { p: "Das Restaurant ___ gestern geschlossen, wir mussten woanders essen. (stato al passato)", a: ["war"], c: ["war", "wurde"], e: "Stato nel passato → war geschlossen.", w: { "wurde": "wurde geschlossen = qualcuno lo chiuse; qui si descrive com'era." } },
    ],
    tags: ["passivo"],
  },
  {
    structure: "man · sich lassen · -bar · sein + zu",
    title: "Alternative al passivo",
    text: `
      Per variare lo stile (soprattutto nello scritto) il passivo si può sostituire con:

      | costruzione | valore | esempio | = passivo |
      | **man** + attivo | generico | Man repariert das Auto. | Das Auto wird repariert. |
      | **sich lassen** + infinito | possibilità | Das Problem lässt sich lösen. | … kann gelöst werden. |
      | aggettivo in **-bar** | possibilità | Das Problem ist lösbar. | … kann gelöst werden. |
      | **sein + zu** + infinito | possibilità o necessità | Das Problem ist zu lösen. | … kann/muss gelöst werden. |
      | **es gibt … zu** | necessità | Es gibt viel zu tun. | Viel muss getan werden. |

      - «Die Tür **lässt sich** nicht **öffnen**.» = la porta non si apre / non si riesce ad aprire.
      - «Der Antrag **ist** bis Freitag **einzureichen**.» = la domanda va presentata entro venerdì (tipico linguaggio burocratico).
      - Aggettivi frequenti: machbar, essbar, trinkbar, erreichbar, vergleichbar, unvorstellbar.
    `,
    compare: `«Sein + zu» corrisponde al nostro «da + infinito» («è da fare», «la domanda è da presentare»). «Sich lassen» corrisponde al «si» passivante con «potere» («si può risolvere»).`,
    examples: [
      ["Das lässt sich leicht erklären.", "Si spiega facilmente."],
      ["Der Text ist schwer zu verstehen.", "Il testo è difficile da capire."],
      ["Die Altstadt ist zu Fuß gut erreichbar.", "Il centro storico si raggiunge facilmente a piedi."],
      ["Die Formulare sind vollständig auszufüllen.", "I moduli vanno compilati completamente."],
    ],
    exercises: [
      { p: "Das Fenster ___ sich nicht öffnen.", a: ["lässt"], e: "sich lassen + infinito = possibilità." },
      { p: "Das Wasser ist trink___. (si può bere)", a: ["trinkbar", "bar"], h: "scrivi la parola intera", e: "trinken + -bar → trinkbar." },
      { p: "Trasforma con «sein + zu»: Die Miete muss bis zum 3. bezahlt werden.", a: ["Die Miete ist bis zum 3. zu bezahlen"], e: "Die Miete ist bis zum 3. zu bezahlen." },
    ],
    tags: ["passivo", "stile"],
  },
  {
    structure: "Er sagt, er sei krank / er habe keine Zeit.",
    title: "Il Konjunktiv I e il discorso indiretto",
    text: `
      Il **Konjunktiv I** serve soprattutto a riportare le parole altrui in modo neutrale (giornali, notiziari, testi formali).

      Formazione: radice dell'infinito + desinenze -e, -est, -e, -en, -et, -en. Nella pratica si usa quasi solo la **3ª persona singolare**:
      | infinito | Konjunktiv I (er/sie) |
      | sein | **sei** |
      | haben | habe |
      | werden | werde |
      | können | könne |
      | kommen | komme |
      | wissen | wisse |

      - Diretto: Der Minister sagt: «Ich **bin** zufrieden.»
      - Indiretto: Der Minister sagt, er **sei** zufrieden.

      Tempi:
      - passato: Konjunktiv I di haben/sein + P II → Er sagt, er **habe** nichts **gewusst**.
      - futuro: werde + infinito → Sie sagt, sie **werde** morgen **kommen**.

      Se il Konjunktiv I coincide con l'indicativo (es. sie haben, wir kommen), si usa il **Konjunktiv II**: Sie sagen, sie **hätten** keine Zeit.

      Nel parlato si usa l'indicativo o il Konjunktiv II: «Er hat gesagt, dass er krank ist / wäre».
    `,
    compare: `Il Konjunktiv I non ha equivalente italiano: corrisponde al congiuntivo/condizionale del discorso indiretto giornalistico («il ministro ha dichiarato di essere soddisfatto / che sarebbe soddisfatto»). Riconoscerlo è fondamentale per leggere i giornali tedeschi.`,
    examples: [
      ["Der Sprecher sagte, die Lage sei unter Kontrolle.", "Il portavoce ha detto che la situazione è sotto controllo."],
      ["Sie behauptet, sie habe den Brief nie bekommen.", "Sostiene di non aver mai ricevuto la lettera."],
      ["Die Polizei teilte mit, niemand sei verletzt worden.", "La polizia ha comunicato che nessuno è rimasto ferito."],
      ["Er meinte, er könne erst morgen kommen.", "Ha detto che può venire solo domani."],
    ],
    exercises: [
      { p: "Er sagt: «Ich bin müde.» → Er sagt, er ___ müde.", a: ["sei"], e: "sein → Konjunktiv I: er sei." },
      { p: "Sie sagt: «Ich habe keine Zeit.» → Sie sagt, sie ___ keine Zeit.", a: ["habe"], e: "haben → sie habe." },
      { p: "Die Firma erklärt, man ___ die Preise erhöhen. (werde)", a: ["werde"], e: "Futuro nel discorso indiretto → werde + infinito." },
      { p: "Sie sagen: «Wir haben das nicht gewusst.» → Sie sagen, sie ___ das nicht gewusst.", a: ["hätten"], h: "sie haben = indicativo", e: "Konjunktiv I «sie haben» coincide con l'indicativo → Konjunktiv II: hätten." },
    ],
    tags: ["Konjunktiv I", "discorso indiretto"],
  },
  {
    structure: "hätte … machen sollen/können/müssen",
    title: "Konjunktiv II passato con i modali (doppio infinito)",
    text: `
      Per esprimere **rimpianti, rimproveri o possibilità mancate** con un modale:

      **hätte** + infinito del verbo + **infinito del modale** (non il participio!)
      - Du **hättest** mich **anrufen sollen**. (avresti dovuto chiamarmi)
      - Wir **hätten** früher **losfahren können**. (saremmo potuti partire prima)
      - Ich **hätte** das nicht **sagen dürfen**. (non avrei dovuto dirlo)

      Con un modale l'ausiliare è sempre **hätte**, anche se il verbo principale vuole sein: «Ich **hätte** früher **kommen** sollen».

      Nelle subordinate **hätte** si mette **prima** dei due infiniti (eccezione alla regola del verbo in fondo):
      - …, weil ich mehr **hätte** lernen sollen.
      - …, dass du mich **hättest** fragen können.
    `,
    compare: `«Avrei dovuto saperlo» = ich hätte es wissen müssen. Nota che l'italiano usa «essere» con i verbi di movimento («sarei dovuto andare»), il tedesco sempre «hätte … gehen sollen».`,
    examples: [
      ["Ich hätte den Tisch reservieren sollen.", "Avrei dovuto prenotare il tavolo."],
      ["Das hättest du mir sagen können!", "Avresti potuto dirmelo!"],
      ["Wir hätten nicht so viel essen dürfen.", "Non avremmo dovuto mangiare così tanto."],
      ["Ich weiß, dass ich ihn hätte anrufen sollen.", "So che avrei dovuto chiamarlo."],
    ],
    exercises: [
      { p: "Du ___ früher aufstehen sollen.", a: ["hättest"], e: "Rimprovero → hättest + infinito + sollen." },
      { p: "Ich hätte gestern kommen ___. (avrei potuto)", a: ["können"], c: ["können", "gekonnt"], e: "Doppio infinito: kommen können (non gekonnt).", w: { "gekonnt": "Con un altro infinito (kommen) il modale resta all'infinito: kommen können." } },
      { p: "Er ___ den Zug nehmen müssen. (avrebbe dovuto)", a: ["hätte"], e: "Con i modali sempre hätte, anche con verbi di movimento." },
    ],
    tags: ["Konjunktiv II", "modali"],
  },
  {
    structure: "hat … kommen müssen · dass er hat kommen müssen",
    title: "Perfekt dei modali e il doppio infinito",
    text: `
      Quando un modale ha un altro verbo all'infinito, nel **Perfekt** il participio del modale è sostituito dal suo **infinito** (doppio infinito):

      - Ich **habe** gestern lange **arbeiten müssen**. (non «gemusst»)
      - Er **hat** nicht **kommen können**.

      Lo stesso con **lassen**, e spesso con **sehen, hören, helfen**:
      - Ich **habe** mein Auto **reparieren lassen**.
      - Ich **habe** ihn **kommen sehen**.

      Senza altro infinito si usa il participio normale: «Ich **habe** das nicht **gewollt**».

      Nelle subordinate l'ausiliare va **prima** dei due infiniti: …, weil er nicht **hat** kommen können.

      Nella pratica il Perfekt dei modali è raro: si preferisce il Präteritum (Ich musste lange arbeiten).
    `,
    examples: [
      ["Ich habe nicht schlafen können.", "Non sono riuscito a dormire."],
      ["Wir haben den Film nicht sehen wollen.", "Non abbiamo voluto vedere il film."],
      ["Sie hat ihr Fahrrad reparieren lassen.", "Si è fatta riparare la bici."],
      ["Ich weiß, dass er hat arbeiten müssen.", "So che ha dovuto lavorare."],
    ],
    exercises: [
      { p: "Ich habe gestern nicht kommen ___.", a: ["können"], c: ["können", "gekonnt"], e: "Doppio infinito: kommen können.", w: { "gekonnt": "gekonnt si usa solo se il modale è da solo; con kommen serve l'infinito." } },
      { p: "Ich habe das nicht ___. (wollen, senza altro verbo)", a: ["gewollt"], c: ["wollen", "gewollt"], e: "Senza un altro infinito → participio normale gewollt.", w: { "wollen": "Il doppio infinito serve solo con un altro verbo; da solo il modale fa il participio." } },
      { p: "Er sagt, dass er lange ___ warten müssen.", a: ["hat"], e: "In subordinata l'ausiliare precede il doppio infinito: hat warten müssen." },
    ],
    tags: ["modali", "Perfekt", "ordine delle parole"],
  },
  {
    structure: "die seit Jahren in München lebende Familie",
    title: "Il participio attributo esteso",
    text: `
      Nella lingua scritta (giornali, testi tecnici) una frase relativa può essere **compressa** in un participio con complementi, **tra l'articolo e il nome**:

      - die Familie, **die seit Jahren in München lebt** → die **seit Jahren in München lebende** Familie
      - das Buch, **das im letzten Jahr veröffentlicht wurde** → das **im letzten Jahr veröffentlichte** Buch

      Come leggerlo:
      1. trova l'articolo (die …) e il nome a cui si riferisce (… Familie);
      2. il participio è l'ultima parola prima del nome (lebende);
      3. tutto quello che sta in mezzo sono i complementi del participio.

      - Participio I (-end) → attivo, contemporaneo: die **steigenden** Preise (i prezzi che aumentano)
      - Participio II → passivo o concluso: die **gestiegenen** Preise (i prezzi aumentati)
      - **zu + participio I** → necessità: die **zu erledigenden** Aufgaben (i compiti da sbrigare)
    `,
    compare: `L'italiano mette il participio dopo il nome («la famiglia residente da anni a Monaco»); il tedesco tutto prima. Per tradurre, sciogli in una relativa.`,
    examples: [
      ["Die im Jahr 1810 gegründete Wiesn ist heute ein Weltereignis.", "La Wiesn, fondata nel 1810, oggi è un evento mondiale."],
      ["Die ständig steigenden Mieten sind ein Problem.", "Gli affitti in continuo aumento sono un problema."],
      ["Der vom Arzt empfohlene Tee hilft wirklich.", "Il tè consigliato dal medico aiuta davvero."],
      ["Die noch zu klärenden Fragen besprechen wir morgen.", "Le questioni ancora da chiarire le discutiamo domani."],
    ],
    exercises: [
      { p: "Trasforma in relativa: der schnell fahrende Zug → der Zug, der …", a: ["der schnell fährt", "der Zug, der schnell fährt"], e: "der Zug, der schnell fährt." },
      { p: "das gestern ___ (kaufen) Brot = il pane comprato ieri", a: ["gekaufte"], e: "Participio II + -e (dopo das): gekaufte." },
      { p: "die ___ (wachsen, participio I) Stadt = la città che cresce", a: ["wachsende"], e: "Participio I + -e: wachsende." },
    ],
    tags: ["participio", "stile", "lettura"],
  },
  {
    structure: "entscheiden → die Entscheidung · nach dem Essen",
    title: "Nominalisierung: stile verbale e nominale",
    text: `
      Il tedesco formale (scuola, lavoro, giornali) **trasforma verbi e frasi in nomi**. Saper passare da uno stile all'altro è tipico dell'esame B2.

      Come si formano i nomi:
      | da | suffisso / forma | esempi |
      | verbo | infinito sostantivato (neutro) | das Essen, das Lernen, beim Fahren |
      | verbo | -ung (femminile) | entscheiden → die Entscheidung, lösen → die Lösung |
      | verbo | radice (spesso maschile) | anfangen → der Anfang, besuchen → der Besuch |
      | aggettivo | -heit / -keit (femminile) | frei → die Freiheit, möglich → die Möglichkeit |

      Trasformazioni tipiche:
      | stile verbale (subordinata) | stile nominale (preposizione) |
      | **weil** es regnet | **wegen** des Regens |
      | **obwohl** er krank war | **trotz** seiner Krankheit |
      | **wenn** man raucht | **beim** Rauchen |
      | **nachdem** wir angekommen waren | **nach** unserer Ankunft |
      | **bevor** der Kurs beginnt | **vor** Beginn des Kurses |
      | **während** wir essen | **während** des Essens |
      | **damit** man Zeit spart | **zur** Zeitersparnis |

      Il soggetto della frase diventa un genitivo o un possessivo: weil der Zug Verspätung hatte → wegen **der Verspätung des Zuges**.
    `,
    compare: `Simile all'italiano burocratico («a seguito dell'arrivo» invece di «dopo che siamo arrivati»). Nel parlato si preferisce lo stile verbale; nello scritto formale quello nominale.`,
    examples: [
      ["Nach der Ankunft in München fuhren wir ins Hotel.", "Dopo l'arrivo a Monaco andammo in hotel."],
      ["Beim Autofahren darf man nicht telefonieren.", "Mentre si guida non si può telefonare."],
      ["Die Entscheidung der Regierung wurde kritisiert.", "La decisione del governo è stata criticata."],
      ["Wegen der hohen Nachfrage sind die Tickets ausverkauft.", "A causa dell'alta domanda i biglietti sono esauriti."],
    ],
    exercises: [
      { p: "Nominalizza: Weil es stark schneite, … → Wegen ___ …", a: ["des starken Schneefalls", "des starken Schnees"], h: "der Schneefall", e: "Wegen des starken Schneefalls …" },
      { p: "Nominalizza: Bevor die Prüfung beginnt, … → Vor ___ der Prüfung …", a: ["Beginn", "dem Beginn"], e: "Vor (dem) Beginn der Prüfung …" },
      { p: "frei → die ___", a: ["Freiheit"], e: "Aggettivo + -heit → die Freiheit." },
      { p: "lösen → die ___", a: ["Lösung"], e: "Verbo + -ung → die Lösung." },
    ],
    tags: ["stile", "nomi", "scritto"],
  },
  {
    structure: "zur Verfügung stellen · in Frage kommen · eine Entscheidung treffen",
    title: "I Funktionsverbgefüge",
    text: `
      Nel linguaggio formale molti verbi semplici sono sostituiti da **nome + verbo «vuoto»** (stellen, bringen, kommen, nehmen, treffen, finden…). Il significato sta nel nome.

      | Funktionsverbgefüge | = verbo semplice | significato |
      | eine Entscheidung treffen | entscheiden | prendere una decisione |
      | in Frage kommen | möglich sein | entrare in considerazione |
      | zur Verfügung stellen | geben, bereitstellen | mettere a disposizione |
      | zur Verfügung stehen | verfügbar sein | essere a disposizione |
      | Kritik üben an | kritisieren | criticare |
      | in Anspruch nehmen | nutzen; brauchen | usufruire; richiedere |
      | zum Ausdruck bringen | ausdrücken | esprimere |
      | Abschied nehmen von | sich verabschieden | congedarsi |
      | Rücksicht nehmen auf | berücksichtigen | avere riguardo |
      | in Kraft treten | gültig werden | entrare in vigore |
      | eine Rolle spielen | wichtig sein | avere importanza |
      | Bescheid geben/sagen | informieren | far sapere |
      | zur Sprache bringen | ansprechen | sollevare (un tema) |
      | Anwendung finden | angewendet werden | trovare applicazione |

      Si imparano come blocchi fissi: preposizione e articolo non cambiano.
    `,
    compare: `Anche l'italiano formale li usa («prendere una decisione», «mettere a disposizione», «entrare in vigore»): spesso la corrispondenza è quasi letterale.`,
    examples: [
      ["Die neue Regelung tritt am 1. Januar in Kraft.", "Il nuovo regolamento entra in vigore il 1° gennaio."],
      ["Ein Umzug kommt für uns nicht in Frage.", "Un trasloco per noi è fuori discussione."],
      ["Das Hotel stellt Fahrräder kostenlos zur Verfügung.", "L'hotel mette a disposizione biciclette gratuitamente."],
      ["Wir müssen bis Freitag eine Entscheidung treffen.", "Dobbiamo prendere una decisione entro venerdì."],
    ],
    exercises: [
      { p: "Das Gesetz tritt nächste Woche in ___.", a: ["Kraft"], e: "in Kraft treten = entrare in vigore." },
      { p: "Ich stehe Ihnen gern zur ___.", a: ["Verfügung"], e: "zur Verfügung stehen = essere a disposizione." },
      { p: "Wir müssen eine Entscheidung ___.", a: ["treffen"], c: ["treffen", "machen", "nehmen"], e: "eine Entscheidung treffen (non machen).", w: { "machen": "Calco dell'italiano: la collocazione fissa è eine Entscheidung treffen.", "nehmen": "Calco di «prendere una decisione»: in tedesco si dice treffen." } },
      { p: "Er hat seine Meinung klar zum ___ gebracht.", a: ["Ausdruck"], e: "zum Ausdruck bringen = esprimere." },
    ],
    tags: ["stile", "lessico", "scritto"],
  },
  {
    structure: "falls · sofern · indem · sodass · so … dass · ohne dass · anstatt dass",
    title: "Connettivi subordinanti avanzati",
    text: `
      | connettivo | significato | esempio |
      | **falls** | nel caso in cui | Falls es regnet, nehmen wir den Schirm mit. |
      | **sofern** | purché, sempre che | Sofern nichts dazwischenkommt, komme ich. |
      | **indem** | (modo/mezzo) facendo… | Man lernt, indem man viel übt. |
      | **sodass / so … dass** | così che, tanto … che | Es war so laut, dass ich nichts hörte. |
      | **ohne dass** | senza che | Er ging, ohne dass ich es merkte. |
      | **(an)statt dass** | invece che | Anstatt dass er hilft, schaut er zu. |
      | **als ob / als wenn** | come se (+ Konj. II) | Er tut so, als ob er nichts wüsste. |
      | **je nachdem** | a seconda di | Je nachdem, wie das Wetter ist, … |
      | **wohingegen / während** | mentre (contrasto) | Er ist ruhig, während sie sehr lebhaft ist. |

      Tutti vogliono il **verbo in fondo**.

      **indem** risponde a «wie?» (in che modo?) e traduce il gerundio strumentale italiano: «Er hat sein Deutsch verbessert, **indem** er jeden Tag Zeitung **gelesen** hat» = leggendo il giornale ogni giorno.
    `,
    compare: `Il gerundio italiano non ha un equivalente unico: «leggendo» può diventare indem (mezzo), während (tempo), weil (causa) oppure un participio I.`,
    examples: [
      ["Man kann Energie sparen, indem man das Licht ausschaltet.", "Si può risparmiare energia spegnendo la luce."],
      ["Der Zug hatte Verspätung, sodass wir den Anschluss verpasst haben.", "Il treno era in ritardo, così abbiamo perso la coincidenza."],
      ["Falls du Hilfe brauchst, ruf mich an.", "Se ti serve aiuto, chiamami."],
      ["Er sah aus, als ob er die ganze Nacht nicht geschlafen hätte.", "Sembrava che non avesse dormito tutta la notte."],
    ],
    exercises: [
      { p: "Ich habe Deutsch gelernt, ___ ich viele Filme gesehen habe.", a: ["indem"], c: ["indem", "sodass", "falls"], e: "Modo/mezzo (wie?) → indem.", w: { "sodass": "sodass introduce una conseguenza (cosicché), non il mezzo.", "falls": "falls introduce un'ipotesi (nel caso che)." } },
      { p: "Es war ___ kalt, dass der See zugefroren ist.", a: ["so"], e: "so … dass = tanto … che." },
      { p: "Er tut so, als ob er krank ___. (fosse)", a: ["wäre"], e: "als ob + Konjunktiv II: wäre." },
      { p: "Er hat das Auto genommen, ___ dass er gefragt hat.", a: ["ohne"], e: "ohne dass = senza che." },
    ],
    tags: ["connettivi", "subordinate"],
  },
  {
    structure: "Er soll … · Sie will … · Das dürfte … · Er muss …",
    title: "L'uso soggettivo dei verbi modali",
    text: `
      Oltre al significato di base, i modali esprimono il **grado di certezza** di chi parla o un'**informazione riportata**:

      | modale | valore soggettivo | esempio | italiano |
      | **müssen** | quasi certezza | Er muss krank sein. | dev'essere malato |
      | **dürfte** | forte probabilità | Das dürfte stimmen. | dovrebbe essere giusto |
      | **können** | possibilità | Das kann sein. | può darsi |
      | **könnte** | possibilità debole | Er könnte noch kommen. | potrebbe ancora venire |
      | **sollen** | si dice che (fonte esterna) | Das Hotel soll gut sein. | pare che l'hotel sia buono |
      | **wollen** | lui/lei afferma (con dubbio) | Er will nichts gesehen haben. | sostiene di non aver visto niente |

      Al passato: modale + **infinito passato** (P II + haben/sein):
      - Er **muss** den Zug **verpasst haben**. (deve aver perso il treno)
      - Sie **soll** sehr reich **gewesen sein**. (si dice che fosse molto ricca)
    `,
    compare: `«Sollen» = «si dice che / pare che», molto usato nei giornali. «Wollen» soggettivo esprime scetticismo sulle parole di qualcuno: «Er will Millionär sein» = sostiene di essere milionario (ma chissà).`,
    examples: [
      ["Der neue Biergarten soll sehr schön sein.", "Dicono che il nuovo Biergarten sia molto bello."],
      ["Es ist dunkel bei Huber, sie müssen im Urlaub sein.", "Da Huber è buio, devono essere in vacanza."],
      ["Er will den Unfall nicht gesehen haben.", "Sostiene di non aver visto l'incidente."],
      ["Das dürfte etwa zwei Stunden dauern.", "Dovrebbe durare circa due ore."],
    ],
    exercises: [
      { p: "Ich habe gehört, das Restaurant ___ sehr gut sein. (si dice)", a: ["soll"], c: ["soll", "will", "muss"], e: "Informazione riportata → sollen.", w: { "will": "will riferisce ciò che uno sostiene di sé: un ristorante non può sostenerlo.", "muss": "muss esprime una deduzione tua, non una voce che hai sentito." } },
      { p: "Er ___ Arzt sein, aber ich glaube ihm nicht. (sostiene)", a: ["will"], c: ["soll", "will", "muss"], e: "Affermazione del soggetto, con dubbio → wollen.", w: { "soll": "soll riferisce ciò che dicono altri di lui; qui è lui a sostenerlo.", "muss": "muss esprime una deduzione quasi certa, in contrasto con «non gli credo»." } },
      { p: "Das Licht ist an, er ___ zu Hause sein. (quasi certo)", a: ["muss"], c: ["muss", "soll", "könnte"], e: "Deduzione quasi certa → müssen.", w: { "soll": "soll riferisce una voce; qui deduci da un indizio (la luce).", "könnte": "könnte esprime una possibilità debole, non una quasi certezza." } },
      { p: "Sie muss den Termin vergessen ___.", a: ["haben"], e: "Supposizione sul passato: vergessen haben." },
    ],
    tags: ["modali", "supposizioni"],
  },
  {
    structure: "werden + Partizip II + haben/sein",
    title: "Il futuro anteriore (Futur II)",
    text: `
      Il **Futur II** si forma con **werden + participio + haben/sein**.

      Usi:
      - **supposizione sul passato** (uso principale): Er **wird** den Bus **verpasst haben**. (avrà perso l'autobus)
      - azione conclusa prima di un momento futuro: Bis Freitag **werde** ich den Bericht **geschrieben haben**.

      Nella seconda funzione si usa spesso il Perfekt: «Bis Freitag habe ich den Bericht geschrieben».
    `,
    compare: `Identico al futuro anteriore italiano: «avrà perso l'autobus» / «entro venerdì avrò scritto il rapporto».`,
    examples: [
      ["Sie wird es vergessen haben.", "Se ne sarà dimenticata."],
      ["Bis zum Sommer werde ich B2 erreicht haben.", "Entro l'estate avrò raggiunto il B2."],
      ["Der Zug wird schon abgefahren sein.", "Il treno sarà già partito."],
    ],
    exercises: [
      { p: "Er ist nicht da. Er wird den Termin vergessen ___.", a: ["haben"], e: "Futur II: vergessen haben." },
      { p: "Sie werden schon angekommen ___.", a: ["sein"], e: "ankommen usa sein → angekommen sein." },
    ],
    tags: ["futuro", "supposizioni"],
  },
  {
    structure: "stolz auf · interessiert an · bekannt für",
    title: "Aggettivi con preposizione",
    text: `
      Come i verbi, molti aggettivi hanno una **preposizione fissa**:

      | aggettivo | preposizione | esempio |
      | stolz | auf + Akk | Ich bin stolz auf dich. |
      | interessiert | an + Dat | Sie ist an Kunst interessiert. |
      | bekannt | für + Akk | München ist bekannt für sein Bier. |
      | zufrieden | mit + Dat | Ich bin mit dem Ergebnis zufrieden. |
      | abhängig | von + Dat | Das ist abhängig vom Wetter. |
      | verantwortlich | für + Akk | Wer ist für das Projekt verantwortlich? |
      | gespannt | auf + Akk | Ich bin gespannt auf den Film. |
      | neidisch / eifersüchtig | auf + Akk | Er ist neidisch auf seinen Bruder. |
      | begeistert | von + Dat | Wir sind begeistert von der Stadt. |
      | überzeugt | von + Dat | Ich bin davon überzeugt. |
      | gewöhnt | an + Akk | Ich bin an die Kälte gewöhnt. |
      | bereit | zu + Dat | Bist du bereit zum Gehen? |
      | reich | an + Dat | Das Land ist reich an Kultur. |
      | böse | auf + Akk | Bist du böse auf mich? |

      Anche qui: da(r)- per rimandare a cose o frasi («Ich bin stolz **darauf**, dass …»).
    `,
    examples: [
      ["Ich bin sehr gespannt auf das Oktoberfest.", "Sono molto curioso di vedere l'Oktoberfest."],
      ["Wir waren begeistert von der Aussicht.", "Eravamo entusiasti del panorama."],
      ["Bist du an einem Deutschkurs interessiert?", "Ti interessa un corso di tedesco?"],
      ["Ich bin froh darüber, dass alles geklappt hat.", "Sono contento che sia andato tutto bene."],
    ],
    exercises: [
      { p: "Sie ist stolz ___ ihre Kinder.", a: ["auf"], e: "stolz auf + accusativo." },
      { p: "Ich bin ___ die Kälte nicht gewöhnt.", a: ["an"], e: "gewöhnt an + accusativo: an die Kälte." },
      { p: "München ist bekannt ___ seine Biergärten.", a: ["für"], e: "bekannt für + accusativo." },
      { p: "Bist du zufrieden ___ deinem neuen Job?", a: ["mit"], e: "zufrieden mit + dativo." },
    ],
    tags: ["aggettivi", "preposizioni"],
  },
  {
    structure: "obwohl · obgleich · zwar … aber · trotz · dennoch · auch wenn",
    title: "Esprimere concessione e contrasto (sintesi B2)",
    text: `
      | tipo | connettivo | posizione del verbo | esempio |
      | subordinata | obwohl / obgleich / obschon | in fondo | Obwohl er reich ist, lebt er bescheiden. |
      | subordinata | auch wenn / selbst wenn | in fondo | Auch wenn es regnet, gehen wir. |
      | avverbio | trotzdem / dennoch / allerdings | subito dopo | Er ist reich, dennoch lebt er bescheiden. |
      | coppia | zwar … aber | normale | Er ist zwar reich, aber er lebt bescheiden. |
      | preposizione | trotz + Gen | – | Trotz seines Reichtums lebt er bescheiden. |
      | contrasto | während / wohingegen | in fondo | Er spart, während sie alles ausgibt. |
      | contrasto | jedoch / hingegen | 2ª posizione o dopo | Sie hingegen gibt alles aus. |

      **auch wenn** = anche se (ipotesi), **obwohl** = sebbene (fatto reale). Con un'ipotesi irreale: **selbst wenn** + Konjunktiv II: Selbst wenn ich Zeit hätte, würde ich nicht gehen.
    `,
    examples: [
      ["Auch wenn das Wetter schlecht ist, findet das Fest statt.", "Anche se il tempo è brutto, la festa si tiene."],
      ["Das Hotel war zwar alt, aber sehr gemütlich.", "L'hotel era vecchio, è vero, ma molto accogliente."],
      ["Die Mieten steigen, die Löhne hingegen bleiben gleich.", "Gli affitti salgono, mentre i salari restano uguali."],
    ],
    exercises: [
      { p: "___ wenn du dich beeilst, schaffst du den Zug nicht mehr.", a: ["Auch", "Selbst"], e: "Ipotesi → auch wenn / selbst wenn." },
      { p: "Er hat viel trainiert, ___ hat er verloren.", a: ["dennoch", "trotzdem"], e: "Avverbio concessivo + inversione → dennoch/trotzdem." },
      { p: "Die Wohnung ist ___ klein, aber hell.", a: ["zwar"], e: "zwar … aber." },
    ],
    tags: ["connettivi", "stile"],
  },
  {
    structure: "Es freut mich, dass … · Ich bestehe darauf, dass …",
    title: "es e da(r)- come correlati",
    text: `
      Spesso una frase principale **annuncia** la subordinata (dass, ob, zu + infinito) con un elemento correlato:

      **es** come soggetto o oggetto «segnaposto»:
      - **Es** freut mich, **dass** du da bist. (ma: Dass du da bist, freut mich. → senza es)
      - Ich finde **es** schade, **dass** …
      - **Es** ist wichtig, pünktlich zu sein.

      **es** come soggetto formale (che sparisce se un altro elemento va in posizione 1):
      - **Es** kamen viele Gäste. → Gestern kamen viele Gäste.
      - **Es** wird hier nicht geraucht. → Hier wird nicht geraucht.

      **da(r)- + preposizione** quando il verbo ha una preposizione fissa:
      - Ich bestehe **darauf**, **dass** du mitkommst. (bestehen auf)
      - Es kommt **darauf** an, **ob** … (ankommen auf)
      - Ich habe mich **daran** gewöhnt, früh aufzustehen. (sich gewöhnen an)

      Con alcuni verbi il correlato è obbligatorio, con altri facoltativo: imparali con il verbo.
    `,
    compare: `L'italiano non ha correlati espliciti: «insisto che tu venga» → Ich bestehe **darauf**, dass du mitkommst. Dimenticare il da(r)- è un errore tipico a livello B2.`,
    examples: [
      ["Es tut mir leid, dass ich zu spät bin.", "Mi dispiace di essere in ritardo."],
      ["Ich verlasse mich darauf, dass du pünktlich bist.", "Conto sul fatto che tu sia puntuale."],
      ["Es ist nicht leicht, in München eine Wohnung zu finden.", "Non è facile trovare casa a Monaco."],
      ["Er hat sich darüber beschwert, dass es zu laut war.", "Si è lamentato che ci fosse troppo rumore."],
    ],
    exercises: [
      { p: "Ich freue mich ___, dass du kommst.", a: ["darüber", "darauf"], h: "sich freuen über/auf", e: "darüber (fatto presente) o darauf (evento futuro)." },
      { p: "Ich habe mich ___ gewöhnt, Deutsch zu sprechen.", a: ["daran"], e: "sich gewöhnen an → daran." },
      { p: "___ ist schön, dich wiederzusehen.", a: ["Es"], e: "Soggetto segnaposto: Es ist schön, …" },
    ],
    tags: ["pronomi", "subordinate", "verbi"],
  },
  {
    structure: "doch · mal · ja · eben · halt · denn · schon · wohl",
    title: "Le particelle modali (la lingua parlata)",
    text: `
      Le **particelle modali** non cambiano il contenuto ma il **tono** della frase: sono ciò che fa suonare naturale il tedesco parlato. Stanno nel centro della frase, di solito subito dopo il verbo e i pronomi.

      | particella | effetto | esempio |
      | **doch** | sollecita, incoraggia; ricorda qualcosa di noto | Komm **doch** mit! · Das weißt du **doch**! |
      | **mal** | ammorbidisce un invito o una richiesta | Schau **mal**! · Kannst du **mal** kommen? |
      | **ja** | sorpresa; cosa ovvia | Das ist **ja** toll! · Du kennst ihn **ja**. |
      | **denn** | interesse nelle domande | Was ist **denn** los? · Wo warst du **denn**? |
      | **eben / halt** | rassegnazione: «è così» (halt al Sud) | Das ist **halt** so. |
      | **schon** | rassicura; concede | Das klappt **schon**. · Das ist **schon** richtig, aber … |
      | **wohl** | supposizione | Er ist **wohl** krank. |
      | **eigentlich** | domanda di passaggio | Wie heißt du **eigentlich**? |
      | **ruhig** | permesso rilassato | Du kannst **ruhig** fragen. |
      | **bloß / nur** | avvertimento, desiderio | Mach das **bloß** nicht! |

      Combinazioni frequenti: **doch mal** (Komm doch mal vorbei!), **ja wohl**, **halt mal**.

      A Monaco sentirai continuamente **halt**, **fei** e **gell**: «Des is halt so, gell?»
    `,
    compare: `Corrispondono a sfumature che in italiano diamo con intonazione o parole come «dai», «ma», «pure», «un po'», «tanto»: «Komm doch!» = dai, vieni! «Was ist denn los?» = ma che succede?`,
    examples: [
      ["Setz dich doch!", "Ma siediti!"],
      ["Gib mir mal bitte das Salz.", "Passami un attimo il sale."],
      ["Du bist ja ganz nass!", "Ma sei tutto bagnato!"],
      ["Was machst du denn hier?", "Ma che ci fai qui?"],
      ["Dann nehmen wir halt den nächsten Zug.", "Allora prendiamo il prossimo treno, pazienza."],
    ],
    exercises: [
      { p: "Ammorbidisci l'invito: Komm ___ mit!", a: ["doch"], c: ["doch", "denn", "wohl"], e: "Invito incoraggiante → doch.", w: { "denn": "denn si usa solo nelle domande.", "wohl": "wohl esprime una supposizione, non un invito." } },
      { p: "Was ist ___ passiert? (interesse)", a: ["denn"], c: ["denn", "halt", "mal"], e: "Domanda con interesse → denn.", w: { "halt": "halt esprime rassegnazione («è così e basta»), non interesse.", "mal": "mal ammorbidisce richieste e imperativi, non una domanda di questo tipo." } },
      { p: "Das ist ___ eine Überraschung! (sorpresa)", a: ["ja"], c: ["ja", "denn", "mal"], e: "Sorpresa in un'esclamazione → ja.", w: { "denn": "denn si usa solo nelle domande.", "mal": "mal si usa con richieste e imperativi." } },
      { p: "Hilf mir ___ bitte! (richiesta leggera)", a: ["mal"], c: ["mal", "ja", "denn"], e: "Richiesta ammorbidita → mal.", w: { "ja": "ja non accentato non ammorbidisce una richiesta; accentato suona come una minaccia.", "denn": "denn si usa solo nelle domande." } },
    ],
    tags: ["parlato", "particelle"],
  },
  {
    structure: "un- · -los · -bar · -lich · -ig · -sam",
    title: "Formazione delle parole: prefissi e suffissi",
    text: `
      Riconoscere prefissi e suffissi permette di capire migliaia di parole nuove.

      **Aggettivi**
      | elemento | significato | esempi |
      | un- | contrario | unmöglich, unbekannt, unzufrieden |
      | -los | senza | arbeitslos, kostenlos, sinnlos |
      | -bar | che si può | machbar, essbar, lesbar |
      | -lich | qualità, relazione | freundlich, täglich, ärgerlich |
      | -ig | che ha, caratterizzato da | sonnig, ruhig, lustig |
      | -sam | tendenza | langsam, einsam, sparsam |
      | -voll | pieno di | sinnvoll, wertvoll, liebevoll |
      | -reich / -arm | ricco/povero di | erfolgreich, fettarm |

      **Nomi** (genere fisso dal suffisso!)
      | suffisso | genere | esempi |
      | -ung, -heit, -keit, -schaft, -ion, -tät | die | Wohnung, Freiheit, Möglichkeit, Freundschaft |
      | -er (agente), -ling, -ismus | der | Lehrer, Frühling, Tourismus |
      | -chen, -lein, -ment, -um, Ge- | das | Mädchen, Dokument, Zentrum, Gebäude |

      **Verbi** (prefissi inseparabili che cambiano il significato)
      - **ver-**: spesso «sbagliato» o «trasformare»: sich verlaufen (perdersi), verschlafen (non svegliarsi), verkaufen (vendere ↔ kaufen)
      - **er-**: risultato raggiunto: erreichen, erkennen, erleben
      - **ent-**: allontanamento, togliere: entfernen, entdecken, entlassen
      - **zer-**: distruzione: zerbrechen, zerstören
      - **miss-**: fallimento: missverstehen, misslingen
    `,
    compare: `Molti suffissi hanno corrispondenti diretti: -los = «senza»/-less (kostenlos = costless), -bar = «-bile»/-able (machbar = fattibile), un- = «in-»/un- (unmöglich = impossibile).`,
    examples: [
      ["Der Eintritt ist kostenlos.", "L'ingresso è gratuito."],
      ["Das ist leider nicht machbar.", "Purtroppo non è fattibile."],
      ["Ich habe heute verschlafen.", "Stamattina non mi sono svegliato in tempo."],
      ["Das war ein Missverständnis.", "È stato un malinteso."],
    ],
    exercises: [
      { p: "senza lavoro → arbeits___", a: ["los", "arbeitslos"], e: "-los = senza: arbeitslos." },
      { p: "che si può mangiare → ess___", a: ["bar", "essbar"], e: "-bar = che si può: essbar." },
      { p: "Genere di «Gesundheit»: ___", a: ["die"], c: ["der", "die", "das"], e: "-heit → sempre femminile.", w: { "der": "I nomi in -heit e -keit sono sempre femminili.", "das": "I nomi in -heit e -keit sono sempre femminili." } },
      { p: "Ich habe den Wecker nicht gehört und ___. (dormire troppo)", a: ["verschlafen"], e: "ver- + schlafen = non svegliarsi in tempo." },
    ],
    tags: ["lessico", "formazione delle parole"],
  },
  {
    structure: "aufgrund · infolge · angesichts · bezüglich · mithilfe + Gen",
    title: "Preposizioni con il genitivo (registro formale)",
    text: `
      Nello scritto formale (lettere, giornali, esame B2) ricorrono preposizioni con il **genitivo**:

      | preposizione | significato | esempio |
      | **aufgrund** | a causa di, sulla base di | aufgrund des Wetters |
      | **infolge** | in seguito a | infolge eines Unfalls |
      | **angesichts** | in considerazione di, di fronte a | angesichts der Lage |
      | **bezüglich / hinsichtlich** | riguardo a | bezüglich Ihrer Anfrage |
      | **mithilfe / anhand** | con l'aiuto di / sulla base di | anhand eines Beispiels |
      | **anlässlich** | in occasione di | anlässlich des Jubiläums |
      | **innerhalb / außerhalb** | entro, dentro / fuori | innerhalb von zwei Tagen |
      | **oberhalb / unterhalb** | sopra / sotto | oberhalb der Stadt |
      | **zugunsten** | a favore di | zugunsten der Kinder |
      | **einschließlich / ausschließlich** | incluso / escluso | einschließlich Frühstück |
      | **mangels** | per mancanza di | mangels Beweisen |

      Al plurale senza articolo, quando il genitivo non si riconosce, si usa **von + dativo**: innerhalb **von** zwei Tagen.
    `,
    examples: [
      ["Aufgrund technischer Probleme fällt der Zug aus.", "A causa di problemi tecnici il treno è soppresso."],
      ["Bezüglich Ihrer E-Mail möchte ich Folgendes mitteilen.", "In merito alla sua e-mail vorrei comunicare quanto segue."],
      ["Angesichts der hohen Kosten verzichten wir auf das Projekt.", "In considerazione dei costi elevati rinunciamo al progetto."],
      ["Der Preis versteht sich einschließlich Mehrwertsteuer.", "Il prezzo si intende IVA inclusa."],
    ],
    exercises: [
      { p: "___ des Streiks fallen viele Flüge aus.", a: ["Aufgrund", "Infolge", "Wegen"], e: "Causa → aufgrund (+ Gen)." },
      { p: "Innerhalb ___ Woche erhalten Sie eine Antwort. (una)", a: ["einer"], e: "innerhalb + genitivo femminile → einer Woche." },
      { p: "Angesichts ___ Situation müssen wir handeln. (la)", a: ["der"], e: "angesichts + genitivo femminile → der Situation." },
    ],
    tags: ["preposizioni", "genitivo", "scritto"],
  },
  {
    structure: "Sehr geehrte Damen und Herren, … Mit freundlichen Grüßen",
    title: "La lettera formale e le formule di cortesia",
    text: `
      Struttura tipica di una **lettera/e-mail formale** (esame B1/B2, uffici, lavoro):

      - **Betreff** (oggetto): Betreff: Anfrage zur Wohnung in der Goethestraße
      - **Anrede**: Sehr geehrte Frau Huber, / Sehr geehrter Herr Huber, / Sehr geehrte Damen und Herren, (se non si conosce il destinatario) — dopo la virgola si continua **in minuscolo**.
      - **Introduzione**: ich wende mich an Sie, weil … / mit großem Interesse habe ich Ihre Anzeige gelesen.
      - **Richiesta**: Könnten Sie mir bitte mitteilen, ob …? / Ich wäre Ihnen dankbar, wenn Sie …
      - **Reclamo**: Leider muss ich mich über … beschweren. / Ich erwarte, dass …
      - **Chiusura**: Für Rückfragen stehe ich Ihnen gern zur Verfügung. / Ich freue mich auf Ihre Antwort.
      - **Saluto**: Mit freundlichen Grüßen (senza virgola dopo!) + nome

      Il **Sie** e i possessivi **Ihr/Ihnen** vanno sempre con la maiuscola. Il du/dein nelle lettere si può scrivere minuscolo o maiuscolo.

      Registro **informale**: Liebe Anna, / Lieber Paul, / Hallo Max, … Viele Grüße / Liebe Grüße / Bis bald.
    `,
    compare: `«Gentile signora Huber» = Sehr geehrte Frau Huber (lett. «molto onorata»). Dopo la virgola dell'intestazione si scrive in minuscolo, come in italiano, ma il saluto finale non vuole virgola.`,
    examples: [
      ["Sehr geehrte Damen und Herren, hiermit möchte ich mein Abonnement kündigen.", "Gentili signore e signori, con la presente desidero disdire il mio abbonamento."],
      ["Ich wäre Ihnen sehr dankbar, wenn Sie mir weitere Informationen schicken könnten.", "Le sarei molto grato se potesse inviarmi ulteriori informazioni."],
      ["Für Rückfragen stehe ich Ihnen gern zur Verfügung.", "Resto a disposizione per eventuali domande."],
      ["Mit freundlichen Grüßen, Roberto Rossi", "Cordiali saluti, Roberto Rossi"],
    ],
    exercises: [
      { p: "Sehr ___ Herr Schneider, (intestazione formale)", a: ["geehrter"], e: "Herr è maschile → Sehr geehrter." },
      { p: "Ich wäre Ihnen dankbar, wenn Sie mir antworten ___. (potesse)", a: ["könnten"], e: "Formula cortese con Konjunktiv II: könnten." },
      { p: "Mit freundlichen ___", a: ["Grüßen"], e: "Saluto standard: Mit freundlichen Grüßen." },
    ],
    tags: ["scritto", "comunicazione"],
  },
];
