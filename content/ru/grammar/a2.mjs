// Грамма́тика A2.

export default [
  {
    structure: "нет + gen. · мно́го + gen. · у + gen. · из, без, для, до, от, по́сле",
    title: "Il genitivo singolare: «di», assenza e quantità",
    text: `
      Il **genitivo** (роди́тельный паде́ж) risponde a **кого́? чего́?** (di chi? di che cosa?). Si usa:
      - per il possesso e il «di»: кни́га **бра́та** (il libro del fratello), центр **го́рода**;
      - dopo **нет** (non c'è / non ho): У меня́ нет **маши́ны**;
      - dopo le quantità: стака́н **воды́**, мно́го **вре́мени**, ма́ло **сна**;
      - dopo le preposizioni **у, из, без, для, до, от, по́сле, о́коло, напро́тив**.

      | genere | nominativo | genitivo |
      | m (consonante) | стол, брат | стол**а́**, бра́т**а** |
      | m (-й, -ь) | музе́й, слова́рь | музе́**я**, словар**я́** |
      | n (-о / -е) | окно́, мо́ре | окн**а́**, мо́р**я** |
      | f (-а) | ма́ма, кни́га | ма́м**ы**, кни́г**и** |
      | f (-я, -ь) | неде́ля, пло́щадь | неде́л**и**, пло́щад**и** |

      Dopo **г, к, х, ж, ш, ч, щ** si scrive **и**, mai ы: кни́г**и**, ру́чк**и**.
      Gli aggettivi al genitivo: **-ого** (m, n; si legge «-ova») e **-ой** (f): нет **но́вого** до́ма, нет **но́вой** маши́ны.
    `,
    compare: `In italiano «di» è una preposizione; in russo è una **desinenza**: «la macchina del papà» → маши́на **па́пы**. E «non ho tempo» non usa «avere»: **у меня́ нет вре́мени** (presso di me non c'è tempo).`,
    examples: [
      ["Э́то маши́на моего́ бра́та.", "Questa è la macchina di mio fratello."],
      ["У меня́ нет вре́мени.", "Non ho tempo."],
      ["Я из Мила́на, а моя́ жена́ из Москвы́.", "Io sono di Milano, mia moglie di Mosca."],
      ["Ко́фе без са́хара, пожа́луйста.", "Un caffè senza zucchero, per favore."],
      ["По́сле обе́да мы гуля́ем.", "Dopo pranzo passeggiamo."],
      ["Апте́ка напро́тив вокза́ла.", "La farmacia è di fronte alla stazione."],
    ],
    exercises: [
      { p: "Non ho la macchina: У меня́ нет ___ (маши́на)", a: ["маши́ны", "машины"], e: "-а → -ы." },
      { p: "Il centro della città: центр ___ (го́род)", a: ["го́рода", "города"], e: "Maschile: + а." },
      { p: "Un regalo per la mamma: пода́рок для ___", a: ["ма́мы", "мамы"], e: "для + genitivo." },
      { p: "Senza latte: без ___ (молоко́)", a: ["молока́", "молока"], e: "Neutro -о → -а." },
      { p: "Molto tempo: мно́го ___ (вре́мя)", a: ["вре́мени", "времени"], e: "вре́мя → вре́мени (nomi in -мя)." },
      { p: "Il libro di Anna: кни́га ___", a: ["А́нны", "Анны"], e: "-а → -ы." },
      { p: "Quale forma è corretta? «Нет ___ (кни́га)»", a: ["кни́ги"], c: ["кни́ги", "кни́гы", "кни́га"], e: "Dopo к si scrive и.", w: { "кни́гы": "Dopo г, к, х non si scrive ы.", "кни́га": "Dopo нет ci vuole il genitivo." } },
      { p: "Non c'è una nuova lettera: нет ___ письма́", a: ["но́вого", "нового"], e: "Aggettivo m/n al genitivo: -ого." },
    ],
    tags: ["casi", "genitivo"],
  },
  {
    structure: "кому́? · мне нра́вится · мне два́дцать лет · к + dat. · по + dat.",
    title: "Il dativo: a chi?",
    text: `
      Il **dativo** (да́тельный паде́ж) risponde a **кому́? чему́?** (a chi? a che cosa?). Si usa:
      - per il complemento di termine: Я звоню́ **ма́ме**. Я дарю́ пода́рок **бра́ту**;
      - con **нра́виться** (piacere): **Мне** нра́вится Москва́;
      - per l'età: **Мне** три́дцать лет;
      - con **на́до / ну́жно / мо́жно / нельзя́**: **Тебе́** на́до отдохну́ть;
      - dopo **к** (verso, da qualcuno) e **по** (lungo, per mezzo di): Я иду́ **к врачу́**. Мы гуля́ем **по го́роду**. Говори́ть **по телефо́ну**.

      | genere | nominativo | dativo |
      | m | брат, музе́й | бра́т**у**, музе́**ю** |
      | n | окно́, мо́ре | окн**у́**, мо́р**ю** |
      | f (-а, -я) | ма́ма, неде́ля | ма́м**е**, неде́л**е** |
      | f (-ь) | мать, пло́щадь | ма́тер**и**, пло́щад**и** |
      | f (-ия) | Мари́я | Мари́**и** |

      Pronomi: мне, тебе́, ему́, ей, нам, вам, им. Aggettivi: **-ому** (m, n), **-ой** (f): моему́ ста́рому дру́гу, мое́й но́вой подру́ге.
    `,
    compare: `«Mi piace» funziona come in italiano: chi piace è il soggetto, la persona va al dativo. **Мне** нра́вится му́зыка = **a me** piace la musica. Al plurale: Мне нра́вят**ся** ру́сские фи́льмы.`,
    examples: [
      ["Я звоню́ ма́ме ка́ждый день.", "Telefono alla mamma ogni giorno."],
      ["Мне о́чень нра́вится Петербу́рг.", "Mi piace molto Pietroburgo."],
      ["Ско́лько тебе́ лет? — Мне два́дцать пять.", "Quanti anni hai? — Venticinque."],
      ["Ему́ на́до рабо́тать.", "Deve lavorare."],
      ["За́втра я иду́ к врачу́.", "Domani vado dal medico."],
      ["Мы до́лго гуля́ли по го́роду.", "Abbiamo passeggiato a lungo per la città."],
    ],
    exercises: [
      { p: "Telefono al fratello: Я звоню́ ___", a: ["бра́ту", "брату"], e: "Maschile: + у." },
      { p: "Scrivo alla sorella: Я пишу́ ___", a: ["сестре́", "сестре"], e: "-а → -е." },
      { p: "Mi piace: ___ нра́вится", a: ["Мне"], e: "Dativo di я: мне." },
      { p: "Lui ha 30 anni: ___ три́дцать лет.", a: ["Ему́", "Ему"], e: "Dativo di он: ему́." },
      { p: "Vado dalla mamma: Я иду́ к ___", a: ["ма́ме", "маме"], e: "к + dativo." },
      { p: "Passeggiamo per il parco: Мы гуля́ем по ___", a: ["па́рку", "парку"], e: "по + dativo." },
      { p: "Le piacciono i film russi: Ей ___ ру́сские фи́льмы.", a: ["нра́вятся", "нравятся"], e: "Soggetto plurale: нра́вятся." },
      { p: "«Ho bisogno di riposare» →", a: ["Мне на́до отдохну́ть."], c: ["Мне на́до отдохну́ть.", "Я на́до отдохну́ть.", "Меня́ на́до отдохну́ть."], e: "на́до vuole il dativo.", w: { "Я на́до отдохну́ть.": "на́до non ha soggetto al nominativo.", "Меня́ на́до отдохну́ть.": "меня́ è accusativo/genitivo." } },
    ],
    tags: ["casi", "dativo"],
  },
  {
    structure: "с + strum. · быть / стать / рабо́тать + strum. · занима́ться",
    title: "Lo strumentale: con chi? con che cosa?",
    text: `
      Lo **strumentale** (твори́тельный паде́ж) risponde a **кем? чем?** Si usa:
      - per il mezzo: писа́ть **ру́чкой**, е́хать **авто́бусом**, плати́ть **ка́ртой**;
      - dopo **с** (con): чай **с лимо́ном**, я гуля́ю **с дру́гом**;
      - dopo **ме́жду, над, под, пе́ред, за, ря́дом с**: Кот **под столо́м**. Встре́тимся **пе́ред теа́тром**;
      - con **рабо́тать, быть, стать** (lavorare come, essere stato, diventare): Он рабо́тает **врачо́м**. Я хочу́ стать **инжене́ром**;
      - con **занима́ться** (occuparsi di) e **интересова́ться** (interessarsi di): Я занима́юсь **спо́ртом**.

      | genere | nominativo | strumentale |
      | m | брат, музе́й | бра́т**ом**, музе́**ем** |
      | n | окно́, мо́ре | окн**о́м**, мо́р**ем** |
      | f (-а, -я) | ма́ма, неде́ля | ма́м**ой**, неде́л**ей** |
      | f (-ь) | мать, пло́щадь | ма́тер**ью**, пло́щад**ью** |

      Dopo ж, ш, ч, щ, ц senza accento si scrive **-ем / -ей**: с му́ж**ем**, с у́лиц**ей**; con l'accento **-о́м / -о́й**: с врач**о́м**.
      Pronomi: мной, тобо́й, им, ей, на́ми, ва́ми, и́ми. Con с: **со мной**. Aggettivi: **-ым** (m, n), **-ой** (f).
    `,
    compare: `«Lavoro **come** medico» in russo non ha «come»: рабо́таю **врачо́м**, con la desinenza dello strumentale. E «andare in autobus» si può dire sia **на авто́бусе** sia **авто́бусом**.`,
    examples: [
      ["Я пью чай с молоко́м.", "Bevo il tè con il latte."],
      ["Ве́чером я гуля́ю с соба́кой.", "La sera passeggio con il cane."],
      ["Моя́ сестра́ рабо́тает учи́тельницей.", "Mia sorella fa l'insegnante."],
      ["Он хо́чет стать врачо́м.", "Vuole diventare medico."],
      ["Кот спит под столо́м.", "Il gatto dorme sotto il tavolo."],
      ["Пойдёшь со мной в кино́?", "Vieni con me al cinema?"],
    ],
    exercises: [
      { p: "Con il fratello: с ___", a: ["бра́том", "братом"], e: "Maschile: + ом." },
      { p: "Con la mamma: с ___", a: ["ма́мой", "мамой"], e: "-а → -ой." },
      { p: "Scrivo con la penna: Я пишу́ ___", a: ["ру́чкой", "ручкой"], e: "Strumento: strumentale, senza preposizione." },
      { p: "Lavora come ingegnere: Он рабо́тает ___", a: ["инжене́ром", "инженером"], e: "рабо́тать + strumentale." },
      { p: "Con me: со ___", a: ["мной"], e: "со мной." },
      { p: "Faccio sport: Я занима́юсь ___", a: ["спо́ртом", "спортом"], e: "занима́ться + strumentale." },
      { p: "Sotto il tavolo: под ___", a: ["столо́м", "столом"], e: "под + strumentale (stato)." },
      { p: "Con il marito: с ___", a: ["му́жем", "мужем"], c: ["му́жем", "му́жом", "му́жам"], e: "Dopo ж senza accento: -ем.", w: { "му́жом": "La regola: dopo ж non accentato si scrive е.", "му́жам": "È il dativo plurale." } },
    ],
    tags: ["casi", "strumentale"],
  },
  {
    structure: "ви́жу бра́та · люблю́ ма́му · кого́?",
    title: "L'accusativo degli esseri animati e dei pronomi",
    text: `
      All'A1 hai visto l'accusativo delle cose: Я чита́ю кни́г**у**, Я ви́жу дом. Per i **nomi maschili di esseri animati** (persone, animali) l'accusativo è **uguale al genitivo**:

      | | cosa (inanimato) | persona, animale (animato) |
      | m | Я ви́жу **дом**. | Я ви́жу **бра́та**, **кота́**. |
      | f | Я ви́жу **маши́ну**. | Я ви́жу **ма́му**. (sempre -у/-ю) |
      | aggettivo m | но́в**ый** дом | но́в**ого** дру́га |

      Il femminile in -а/-я fa sempre **-у/-ю**, animato o no. I maschili in -а (па́па, де́душка) seguono il femminile: Я люблю́ **па́пу**.

      **Pronomi all'accusativo**: меня́, тебя́, его́, её, нас, вас, их. Dopo una preposizione: **на него́, про неё, за них** (si aggiunge н-).
      Domanda: **кого́?** per le persone, **что?** per le cose: **Кого́** ты ждёшь? — **Дру́га**.
    `,
    compare: `In italiano «vedo il fratello» e «vedo il tavolo» hanno la stessa forma. In russo il maschile animato cambia: стол → ви́жу **стол**, ma брат → ви́жу **бра́та**. È come se il russo «segnalasse» la persona.`,
    examples: [
      ["Я люблю́ моего́ бра́та.", "Voglio bene a mio fratello."],
      ["Ты зна́ешь Ива́на? — Да, я его́ хорошо́ зна́ю.", "Conosci Ivan? — Sì, lo conosco bene."],
      ["Кого́ ты ждёшь? — Я жду дру́га.", "Chi aspetti? — Aspetto un amico."],
      ["Мы ви́дели твою́ сестру́.", "Abbiamo visto tua sorella."],
      ["Я ду́маю о нём, а он не ду́мает обо мне́.", "Penso a lui, ma lui non pensa a me."],
    ],
    exercises: [
      { p: "Vedo il fratello: Я ви́жу ___", a: ["бра́та", "брата"], e: "Maschile animato: come il genitivo." },
      { p: "Vedo la casa: Я ви́жу ___", a: ["дом"], e: "Inanimato: uguale al nominativo." },
      { p: "Amo papà: Я люблю́ ___", a: ["па́пу", "папу"], e: "па́па segue il femminile: -у." },
      { p: "Aspetto il medico: Я жду ___", a: ["врача́", "врача"], e: "Animato: врача́." },
      { p: "Ti amo: Я ___ люблю́.", a: ["тебя́", "тебя"], e: "Accusativo di ты." },
      { p: "Chi cerchi? ___ ты и́щешь?", a: ["Кого́", "Кого"], e: "Persone: кого́." },
      { p: "Conosco il nuovo collega: Я зна́ю ___ колле́гу.", a: ["но́вого", "нового"], e: "колле́га è maschile animato in -а: l'aggettivo al genitivo -ого, il nome in -у." },
      { p: "Aspetto la sorella: Я жду ___", a: ["сестру́", "сестру"], c: ["сестру́", "сестры́", "сестра́"], e: "Femminile: -у.", w: { "сестры́": "La regola animato = genitivo vale solo per il maschile (e per tutti al plurale).", "сестра́": "Serve l'accusativo." } },
    ],
    tags: ["casi", "accusativo"],
  },
  {
    structure: "чита́ть ↔ прочита́ть · process vs risultato",
    title: "L'aspetto del verbo: imperfettivo e perfettivo",
    text: `
      Quasi ogni verbo russo ha **due forme**: l'**imperfettivo** (несоверше́нный вид, ipf) e il **perfettivo** (соверше́нный вид, pf).

      | imperfettivo: il processo | perfettivo: il risultato |
      | azione in corso, ripetuta, abituale | azione unica e conclusa |
      | Вчера́ я **чита́л** кни́гу. (leggevo / ho letto un po') | Вчера́ я **прочита́л** кни́гу. (l'ho finita) |
      | Я ка́ждый день **покупа́ю** хлеб. | Сего́дня я **купи́л** хлеб. |

      Come si formano le coppie:
      - con un **prefisso**: де́лать → **с**де́лать, писа́ть → **на**писа́ть, чита́ть → **про**чита́ть, смотре́ть → **по**смотре́ть;
      - con un **suffisso**: отвеча́ть → отве́тить, понима́ть → поня́ть, встава́ть → встать;
      - con **due verbi diversi**: говори́ть → сказа́ть, брать → взять.

      Parole che chiedono l'imperfettivo: **ка́ждый день, всегда́, ча́сто, обы́чно, до́лго**. Parole che chiedono il perfettivo: **наконе́ц, уже́** (risultato), **вдруг**, **сра́зу**.
    `,
    compare: `Assomiglia alla coppia italiana **imperfetto / passato prossimo**: «leggevo» (ipf) / «ho letto (tutto)» (pf). Ma in russo l'aspetto vale per **tutti i tempi**, anche per l'infinito e l'imperativo.`,
    examples: [
      ["Что ты де́лал вчера́? — Я писа́л письмо́.", "Che cosa hai fatto ieri? — Scrivevo una lettera."],
      ["Я написа́л письмо́ и пошёл гуля́ть.", "Ho scritto la lettera e sono uscito a passeggiare."],
      ["Обы́чно я встаю́ в семь, но сего́дня встал в де́вять.", "Di solito mi alzo alle sette, ma oggi mi sono alzato alle nove."],
      ["Ты уже́ посмотре́л э́тот фильм?", "Hai già visto questo film?"],
      ["Он до́лго реша́л зада́чу и наконе́ц реши́л.", "Ha cercato a lungo di risolvere il problema e alla fine l'ha risolto."],
    ],
    exercises: [
      { p: "Ogni giorno leggo il giornale: Ка́ждый день я ___ газе́ту. (чита́ть / прочита́ть)", a: ["чита́ю", "читаю"], e: "Azione abituale: imperfettivo." },
      { p: "Ieri ho finito di leggere il libro: Вчера́ я ___ кни́гу.", a: ["прочита́л", "прочитал"], e: "Risultato: perfettivo." },
      { p: "Coppia di писа́ть: ___", a: ["написа́ть", "написать"], e: "Prefisso на-." },
      { p: "Coppia di говори́ть (dire): ___", a: ["сказа́ть", "сказать"], e: "Due verbi diversi." },
      { p: "Coppia di де́лать: ___", a: ["сде́лать", "сделать"], e: "Prefisso с-." },
      { p: "Hai già comprato il pane? Ты уже́ ___ хлеб? (покупа́ть / купи́ть)", a: ["купи́л", "купил"], e: "уже́ + risultato: perfettivo." },
      { p: "«Guardavo la tv tutta la sera» →", a: ["Я весь ве́чер смотре́л телеви́зор."], c: ["Я весь ве́чер смотре́л телеви́зор.", "Я весь ве́чер посмотре́л телеви́зор."], e: "Durata (весь ве́чер): imperfettivo.", w: { "Я весь ве́чер посмотре́л телеви́зор.": "Con un'azione che dura il perfettivo non va." } },
    ],
    tags: ["verbi", "aspetto"],
  },
  {
    structure: "бу́ду чита́ть · прочита́ю",
    title: "Il futuro: composto e semplice",
    text: `
      Il futuro dipende dall'aspetto:

      | imperfettivo: **бу́ду** + infinito | perfettivo: forme del «presente» |
      | я **бу́ду** чита́ть | я **прочита́ю** |
      | ты **бу́дешь** чита́ть | ты **прочита́ешь** |
      | он **бу́дет** чита́ть | он **прочита́ет** |
      | мы **бу́дем** чита́ть | мы **прочита́ем** |
      | вы **бу́дете** чита́ть | вы **прочита́ете** |
      | они́ **бу́дут** чита́ть | они́ **прочита́ют** |

      Il **perfettivo non ha presente**: le sue forme coniugate indicano il futuro. **Я напишу́** = scriverò (e finirò).
      L'imperfettivo usa **бу́ду + infinito**: processo o abitudine nel futuro. **За́втра я бу́ду рабо́тать весь день.**
      **Быть** al futuro: я бу́ду до́ма (sarò a casa), бу́дет хо́лодно (farà freddo).
    `,
    compare: `Attenzione: **я напишу́** sembra un presente, ma è un futuro! «Scrivo» = пишу́ (ipf), «scriverò» = напишу́ (pf) oppure бу́ду писа́ть (ipf, senza garanzia di finire).`,
    examples: [
      ["За́втра я бу́ду рабо́тать до ве́чера.", "Domani lavorerò fino a sera."],
      ["Я позвоню́ тебе́ ве́чером.", "Ti telefono stasera."],
      ["Что ты бу́дешь де́лать в суббо́ту?", "Che cosa farai sabato?"],
      ["Мы ку́пим биле́ты и пое́дем на мо́ре.", "Compreremo i biglietti e andremo al mare."],
      ["Ле́том я бу́ду в Москве́.", "D'estate sarò a Mosca."],
    ],
    exercises: [
      { p: "Domani lavorerò: За́втра я ___ рабо́тать.", a: ["бу́ду", "буду"], e: "Imperfettivo: бу́ду + infinito." },
      { p: "Ti telefonerò: Я тебе́ ___ (позвони́ть)", a: ["позвоню́", "позвоню"], e: "Perfettivo: la forma «presente» vale come futuro." },
      { p: "Che cosa farete? Что вы ___ де́лать?", a: ["бу́дете", "будете"], e: "вы бу́дете." },
      { p: "Leggerò (fino alla fine) il libro: Я ___ кни́гу.", a: ["прочита́ю", "прочитаю"], e: "Futuro perfettivo." },
      { p: "Domani farà freddo: За́втра ___ хо́лодно.", a: ["бу́дет", "будет"], e: "Impersonale: бу́дет." },
      { p: "«Я бу́ду написа́ть» è corretto?", a: ["No"], c: ["No", "Sì"], e: "бу́ду si usa solo con l'imperfettivo: бу́ду писа́ть oppure напишу́.", w: { "Sì": "Il perfettivo non si combina con бу́ду." } },
    ],
    tags: ["verbi", "futuro"],
  },
  {
    structure: "идти́ / ходи́ть · е́хать / е́здить",
    title: "I verbi di moto: una direzione o andata e ritorno",
    text: `
      Il russo distingue **a piedi** e **con un mezzo**, e poi un **movimento in una direzione** e un **movimento ripetuto o di andata e ritorno**.

      | | una direzione, ora | più direzioni, abitudine, andata e ritorno |
      | a piedi | **идти́**: иду́, идёшь | **ходи́ть**: хожу́, хо́дишь |
      | con un mezzo | **е́хать**: е́ду, е́дешь | **е́здить**: е́зжу, е́здишь |
      | in aereo | **лете́ть**: лечу́, лети́шь | **лета́ть**: лета́ю |
      | portare (a piedi) | **нести́**: несу́, несёшь | **носи́ть**: ношу́, но́сишь |
      | portare (con un mezzo) | **везти́**: везу́, везёшь | **вози́ть**: вожу́, во́зишь |

      - **Сейча́с я иду́ в магази́н.** (sto andando, ora)
      - **Я ча́сто хожу́ в магази́н.** (abitudine)
      - **Вчера́ я ходи́л в кино́.** (= sono andato e tornato: «sono stato al cinema»)
      - **За́втра я е́ду в Петербу́рг.** (programma vicino)

      Il passato di идти́: **шёл, шла, шли**. Il «partire» è perfettivo: **пойти́** (a piedi), **пое́хать** (con un mezzo): Мы **пое́хали**! (Partiamo!)
    `,
    compare: `L'italiano «andare» copre tutto. In russo devi scegliere: a piedi o no, e una volta in una direzione o in generale. **Я ходи́л в теа́тр** equivale a «sono stato a teatro».`,
    examples: [
      ["Куда́ ты идёшь? — Я иду́ на рабо́ту.", "Dove vai? — Vado al lavoro."],
      ["Я ка́ждый день хожу́ на рабо́ту пешко́м.", "Ogni giorno vado al lavoro a piedi."],
      ["Ле́том мы е́здили в Ита́лию.", "D'estate siamo stati in Italia."],
      ["За́втра я лечу́ в Москву́.", "Domani volo a Mosca."],
      ["Что ты несёшь? — Я несу́ пода́рок.", "Che cosa porti? — Porto un regalo."],
      ["Де́ти лю́бят бе́гать в па́рке.", "Ai bambini piace correre nel parco."],
    ],
    exercises: [
      { p: "Adesso vado (a piedi) a casa: Сейча́с я ___ домо́й.", a: ["иду́", "иду"], e: "Una direzione, ora: идти́." },
      { p: "Vado spesso (a piedi) in palestra: Я ча́сто ___ в спортза́л.", a: ["хожу́", "хожу"], e: "Abitudine: ходи́ть." },
      { p: "Domani andiamo (in treno) a Kazan: За́втра мы ___ в Каза́нь.", a: ["е́дем", "едем"], e: "Una direzione, con un mezzo: е́хать." },
      { p: "Ogni estate vanno al mare (in auto): Ка́ждое ле́то они́ ___ на мо́ре.", a: ["е́здят", "ездят"], e: "Abitudine con un mezzo: е́здить." },
      { p: "Ieri sono stata al museo: Вчера́ я ___ в музе́й.", a: ["ходила", "ходи́ла"], e: "Andata e ritorno al passato: ходи́ла." },
      { p: "Volo a Roma: Я ___ в Рим.", a: ["лечу́", "лечу"], e: "лете́ть: лечу́." },
      { p: "«Ieri sono stato a Mosca (in treno)» →", a: ["Вчера́ я е́здил в Москву́."], c: ["Вчера́ я е́здил в Москву́.", "Вчера́ я е́хал в Москву́.", "Вчера́ я ходи́л в Москву́."], e: "Andata e ritorno con un mezzo: е́здил.", w: { "Вчера́ я е́хал в Москву́.": "е́хал = ero in viaggio verso Mosca (processo, una direzione).", "Вчера́ я ходи́л в Москву́.": "A Mosca a piedi? Serve un mezzo." } },
    ],
    tags: ["verbi", "moto"],
  },
  {
    structure: "чита́й(те) · пиши́(те) · дава́й(те)",
    title: "L'imperativo",
    text: `
      L'imperativo si forma dal **tema del presente** (dalla 3ª persona plurale senza la desinenza):

      | tema | regola | esempio |
      | finisce in vocale (чита́-ют) | + **й** | чита́**й**, чита́**йте** |
      | consonante, accento sulla desinenza nella 1ª persona (пиш-у́) | + **и** | пиши́, пиши́те |
      | consonante, accento sul tema (ся́д-ут) | + **ь** | сядь, ся́дьте |

      Per «voi» o per il «Lei» si aggiunge **-те**: чита́й → чита́й**те**.
      Irregolari: **дай** (дать), **ешь** (есть), **пей** (пить), **поезжа́й** (е́хать), **будь** (быть).
      **Дава́й(те)** + infinito imperfettivo o 1ª plurale perfettivo = «facciamo…»: **Дава́й пойдём** в кино́!

      Aspetto all'imperativo: il **perfettivo** per una richiesta concreta (**Закро́йте** дверь, пожа́луйста), l'**imperfettivo** per inviti e cortesia (**Проходи́те, сади́тесь!**) e con la negazione: **Не открыва́йте** окно́!
    `,
    compare: `Il «Lei» di cortesia all'imperativo coincide con il plurale: **Скажи́те, пожа́луйста…** (mi dica). Gli inviti (entri, si sieda, mangi) sono quasi sempre imperfettivi: **Проходи́те! Ку́шайте!**`,
    examples: [
      ["Скажи́те, пожа́луйста, где вокза́л?", "Mi dica, per favore, dov'è la stazione?"],
      ["Проходи́те, сади́тесь!", "Prego, entri, si accomodi!"],
      ["Позвони́ мне за́втра!", "Chiamami domani!"],
      ["Не забу́дь ключи́!", "Non dimenticare le chiavi!"],
      ["Дава́йте познако́мимся!", "Facciamo conoscenza!"],
    ],
    exercises: [
      { p: "Leggi! (чита́ть, tu): ___ !", a: ["Чита́й", "Читай"], e: "Tema in vocale + й." },
      { p: "Scriva! (писа́ть, Lei): ___ !", a: ["Пиши́те", "Пишите"], e: "пиш-у́ → пиши́ + те." },
      { p: "Dammi! (дать, tu): ___ !", a: ["Дай"], e: "Irregolare: дай." },
      { p: "Si sieda! (сесть, Lei): ___ !", a: ["Ся́дьте", "Сядьте"], e: "ся́д-ут → сядь + те." },
      { p: "Dai, andiamo! ___ пойдём!", a: ["Дава́й", "Давай"], e: "Дава́й + 1ª plurale." },
      { p: "Non aprite la finestra! Не ___ окно́!", a: ["открыва́йте", "открывайте"], e: "Divieto: imperfettivo." },
    ],
    tags: ["verbi", "imperativo"],
  },
  {
    structure: "-ся / -сь · учи́ться · нра́виться · встреча́ться",
    title: "I verbi in -ся",
    text: `
      Il suffisso **-ся** (dopo vocale **-сь**) si attacca alla fine del verbo, dopo la desinenza:

      | | занима́ться |
      | я | занима́ю**сь** |
      | ты | занима́ешь**ся** |
      | он / она́ | занима́ет**ся** |
      | мы | занима́ем**ся** |
      | вы | занима́ете**сь** |
      | они́ | занима́ют**ся** |
      | passato | занима́л**ся**, занима́ла**сь** |

      Significati principali:
      - **riflessivo** (sé stesso): мы́ть**ся** (lavarsi), одева́ть**ся** (vestirsi);
      - **reciproco**: встреча́ть**ся** (incontrarsi), знако́мить**ся** (conoscersi), целова́ть**ся**;
      - **senza oggetto**: начина́ть**ся** (cominciare: il film comincia), конча́ть**ся**, открыва́ть**ся**;
      - verbi che esistono **solo** con -ся: смея́ть**ся** (ridere), нра́вить**ся**, боя́ть**ся** (avere paura).

      Pronuncia: **-ться** e **-тся** si leggono entrambi «-ца».
    `,
    compare: `Spesso corrisponde al «si» italiano: lavarsi = мы́ться, il negozio si apre = магази́н открыва́ется. Ma non sempre: учи́ться (studiare) e смея́ться (ridere) in italiano non sono riflessivi.`,
    examples: [
      ["Фильм начина́ется в во́семь.", "Il film comincia alle otto."],
      ["Где ты у́чишься? — Я учу́сь в университе́те.", "Dove studi? — Studio all'università."],
      ["Мы встреча́емся по суббо́там.", "Ci vediamo il sabato."],
      ["Я бою́сь соба́к.", "Ho paura dei cani."],
      ["Магази́н открыва́ется в де́вять.", "Il negozio apre alle nove."],
    ],
    exercises: [
      { p: "Il film comincia: Фильм ___ (начина́ться)", a: ["начина́ется", "начинается"], e: "он: -ет + ся." },
      { p: "Studio all'università: Я ___ в университе́те.", a: ["учу́сь", "учусь"], e: "Dopo vocale: -сь." },
      { p: "Ci incontriamo: Мы ___ (встреча́ться)", a: ["встреча́емся", "встречаемся"], e: "мы: -ем + ся." },
      { p: "Lei rideva: Она́ ___ (смея́ться, passato)", a: ["смея́лась", "смеялась"], e: "Passato f: -ла + сь." },
      { p: "Pronuncia di «занима́ться»:", a: ["zanimátsa"], c: ["zanimátsa", "zanimát'sja"], e: "-ться si legge «-ца».", w: { "zanimát'sja": "Si scrive così, ma si legge «-ца»." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "меня́ · мне · мной · обо мне́",
    title: "I pronomi personali in tutti i casi",
    text: `
      | nom. | я | ты | он / оно́ | она́ | мы | вы | они́ |
      | gen. / acc. | меня́ | тебя́ | его́ | её | нас | вас | их |
      | dat. | мне | тебе́ | ему́ | ей | нам | вам | им |
      | strum. | мной | тобо́й | им | ей | на́ми | ва́ми | и́ми |
      | prep. | обо мне́ | о тебе́ | о нём | о ней | о нас | о вас | о них |

      **Dopo una preposizione** i pronomi di 3ª persona prendono **н-**: у **него́**, к **нему́**, с **ней**, для **них**. Ma il possessivo **его́ / её / их** (di lui, di lei, di loro) non cambia mai: у **его́** бра́та (presso suo fratello).
      **Себя́** (sé) è il riflessivo per tutte le persone: Он ду́мает то́лько о **себе́**.
    `,
    compare: `In italiano «lo / gli / a lui / con lui» sono già forme diverse; in russo ce ne sono sei. Il trucco: genitivo e accusativo coincidono sempre (меня́, тебя́, его́…).`,
    examples: [
      ["У него́ есть сестра́.", "Lui ha una sorella."],
      ["Я пойду́ с ней в кино́.", "Andrò al cinema con lei."],
      ["Мы о вас ча́сто ду́маем.", "Pensiamo spesso a voi."],
      ["Позвони́ мне, когда́ бу́дешь до́ма.", "Chiamami quando sarai a casa."],
      ["Э́то пода́рок для них.", "È un regalo per loro."],
    ],
    exercises: [
      { p: "Lui ha: У ___ есть…", a: ["него́", "него"], e: "Dopo preposizione: н + его́." },
      { p: "Con lei: с ___", a: ["ней"], e: "Strumentale di она́ dopo с: ней." },
      { p: "Chiamami! Позвони́ ___ !", a: ["мне"], e: "Dativo di я." },
      { p: "Parliamo di lui: Мы говори́м о ___", a: ["нём", "нем"], e: "Prepositivo: о нём." },
      { p: "Per loro: для ___", a: ["них"], e: "Genitivo dopo preposizione: них." },
      { p: "«presso suo fratello (di lui)» →", a: ["у его́ бра́та"], c: ["у его́ бра́та", "у него́ бра́та"], e: "Il possessivo non prende н-.", w: { "у него́ бра́та": "него́ è il pronome «lui», non il possessivo «suo»." } },
    ],
    tags: ["pronomi", "casi"],
  },
  {
    structure: "бо́льше · лу́чше · интере́снее · чем · са́мый",
    title: "Il comparativo e il superlativo",
    text: `
      **Comparativo semplice**: si aggiunge **-ее** al tema dell'aggettivo; è **invariabile**.
      | aggettivo | comparativo |
      | интере́сный | интере́сн**ее** |
      | бы́стрый | быстр**е́е** |
      | тёплый | тепл**е́е** |

      Molti comparativi frequenti sono **irregolari**:
      | хоро́ший → **лу́чше** | плохо́й → **ху́же** |
      | большо́й → **бо́льше** | ма́ленький → **ме́ньше** |
      | дорого́й → **доро́же** | дешёвый → **деше́вле** |
      | молодо́й → **моло́же** | ста́рый → **ста́рше** (persone) |
      | высо́кий → **вы́ше** | лёгкий → **ле́гче** |

      Il secondo termine: **чем** + nominativo (Москва́ бо́льше, **чем** Рим) oppure il **genitivo** senza чем (Москва́ бо́льше **Ри́ма**).
      **Superlativo**: **са́мый** + aggettivo, concordato: **са́мый** большо́й го́род, **са́мая** краси́вая у́лица.
    `,
    compare: `«Più interessante» è una sola parola: **интере́снее**. E «di» nel paragone («più grande di Roma») si traduce con **чем** o con il genitivo: бо́льше **Ри́ма**.`,
    examples: [
      ["Москва́ бо́льше, чем Петербу́рг.", "Mosca è più grande di Pietroburgo."],
      ["Сего́дня тепле́е, чем вчера́.", "Oggi fa più caldo di ieri."],
      ["Мой брат ста́рше меня́.", "Mio fratello è più grande di me."],
      ["Э́то са́мый краси́вый го́род в ми́ре.", "È la città più bella del mondo."],
      ["Говори́те, пожа́луйста, ме́дленнее.", "Parli più lentamente, per favore."],
    ],
    exercises: [
      { p: "Più interessante: ___", a: ["интере́снее", "интереснее"], e: "-ее." },
      { p: "Meglio / migliore: ___", a: ["лу́чше", "лучше"], e: "Irregolare." },
      { p: "Più caro: ___", a: ["доро́же", "дороже"], e: "Irregolare." },
      { p: "Più grande di me: ста́рше ___", a: ["меня́", "меня"], e: "Genitivo senza чем." },
      { p: "La via più bella: ___ краси́вая у́лица", a: ["са́мая", "самая"], e: "са́мый concorda: f са́мая." },
      { p: "Più lentamente, per favore: ___ , пожа́луйста.", a: ["Ме́дленнее", "Медленнее"], e: "ме́дленный → ме́дленнее." },
      { p: "Mosca è più grande di Roma: Москва́ бо́льше, ___ Рим.", a: ["чем"], e: "чем + nominativo." },
    ],
    tags: ["aggettivi"],
  },
  {
    structure: "где? · куда́? · отку́да? · в/на + acc. · из/с + gen. · у/к/от",
    title: "Dove, verso dove, da dove",
    text: `
      Il russo distingue sempre lo **stato** (где?), il **moto a luogo** (куда́?) e il **moto da luogo** (отку́да?):

      | | где? (prep.) | куда́? (acc.) | отку́да? (gen.) |
      | luoghi con в | **в** шко́ле | **в** шко́лу | **из** шко́лы |
      | luoghi con на | **на** рабо́те | **на** рабо́ту | **с** рабо́ты |
      | persone | **у** врача́ (gen.) | **к** врачу́ (dat.) | **от** врача́ (gen.) |
      | avverbi | **здесь, там, до́ма** | **сюда́, туда́, домо́й** | **отсю́да, отту́да, из до́ма** |

      **На** si usa con: eventi (на конце́рт, на уро́к), aperti (на у́лицу, на пло́щадь), punti cardinali (на юг), alcune parole da imparare (на рабо́ту, на по́чту, на вокза́л, на ста́нцию). Ciò che prende **на** prende **с** nel moto da luogo; ciò che prende **в** prende **из**.
    `,
    compare: `In italiano «a scuola» vale sia per «sono a scuola» sia per «vado a scuola». In russo cambia il caso: я **в шко́ле** / я иду́ **в шко́лу**. Lo stesso per «a casa»: **до́ма** / **домо́й**.`,
    examples: [
      ["Где ты? — Я на рабо́те.", "Dove sei? — Sono al lavoro."],
      ["Куда́ ты идёшь? — На по́чту.", "Dove vai? — Alla posta."],
      ["Отку́да ты идёшь? — С по́чты.", "Da dove vieni? — Dalla posta."],
      ["Я иду́ к дру́гу, а пото́м домо́й.", "Vado da un amico e poi a casa."],
      ["Он прие́хал из Ита́лии.", "È arrivato dall'Italia."],
    ],
    exercises: [
      { p: "Vado a scuola: Я иду́ в ___", a: ["шко́лу", "школу"], e: "куда́? accusativo." },
      { p: "Sono a scuola: Я в ___", a: ["шко́ле", "школе"], e: "где? prepositivo." },
      { p: "Torno dal lavoro: Я иду́ ___ рабо́ты.", a: ["с"], e: "на → с." },
      { p: "Vengo dalla Russia: Я прие́хал ___ Росси́и.", a: ["из"], e: "в → из." },
      { p: "Vado dal medico: Я иду́ ___ врачу́.", a: ["к"], e: "Persone: к + dativo." },
      { p: "Vado a casa: Я иду́ ___", a: ["домо́й", "домой"], e: "куда́?: домо́й." },
      { p: "«Vado al concerto» →", a: ["Я иду́ на конце́рт."], c: ["Я иду́ на конце́рт.", "Я иду́ в конце́рт.", "Я иду́ на конце́рте."], e: "Evento: на + accusativo.", w: { "Я иду́ в конце́рт.": "Gli eventi vogliono на.", "Я иду́ на конце́рте.": "Prepositivo = stato (где?)." } },
    ],
    tags: ["casi", "preposizioni"],
  },
];
