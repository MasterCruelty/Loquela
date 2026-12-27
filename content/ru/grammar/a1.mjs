// Грамма́тика A1.

export default [
  {
    structure: "я · ты · он · она́ · э́то",
    title: "Pronomi personali, «essere» al presente ed э́то",
    text: `
      | pronome | italiano |
      | я | io |
      | ты | tu |
      | он / она́ / оно́ | lui / lei / esso |
      | мы | noi |
      | вы | voi; Lei (cortesia) |
      | они́ | loro |

      **Il verbo «essere» al presente non si usa**: «Io sono Roberto» → **Я Роберто**. «Lui è ingegnere» → **Он инжене́р**. Nello scritto al suo posto si può mettere un trattino tra due nomi: Москва́ — столи́ца Росси́и.

      **Э́то** = «questo è / questi sono» (invariabile): **Э́то** мой брат. **Э́то** мои́ друзья́. Domanda: **Кто э́то?** (chi è?) per le persone, **Что э́то?** (che cos'è?) per le cose.

      **Ты o вы?** Come in italiano: ты con amici, famiglia, bambini; **вы** con sconosciuti, colleghi, persone più anziane (corrisponde al nostro «Lei»). Nella scrittura di cortesia si scrive con la maiuscola: **Вы**.

      Il russo **non ha articoli**: «un libro», «il libro» → кни́га.
    `,
    compare: `Due semplificazioni rispetto all'italiano: niente verbo «essere» al presente (Я ру́сский = sono russo) e niente articoli. Il soggetto però si esprime quasi sempre: «sono stanco» → **я** уста́л.`,
    examples: [
      ["Я Роберто. Я италья́нец.", "Sono Roberto. Sono italiano."],
      ["Кто э́то? — Э́то мой брат.", "Chi è? — È mio fratello."],
      ["Что э́то? — Э́то кни́га.", "Che cos'è? — È un libro."],
      ["Вы инжене́р? — Да, я инжене́р.", "Lei è ingegnere? — Sì, sono ingegnere."],
      ["Мы до́ма.", "Siamo a casa."],
    ],
    exercises: [
      { p: "Io sono Anna: ___ А́нна.", a: ["Я"], e: "Al presente il verbo «essere» non si usa." },
      { p: "Chi è? ___ э́то?", a: ["Кто"], e: "Per le persone: кто." },
      { p: "Che cos'è? ___ э́то?", a: ["Что"], e: "Per le cose: что." },
      { p: "Noi: ___", a: ["мы"], e: "мы = noi." },
      { p: "Forma di cortesia («Lei»): ___", a: ["вы", "Вы"], e: "вы, anche con la maiuscola nella scrittura cortese." },
      { p: "«Lui è medico» →", a: ["Он врач."], c: ["Он врач.", "Он есть врач.", "Он э́то врач."], e: "Senza verbo essere al presente.", w: { "Он есть врач.": "есть si usa solo per «c'è / ho», non come «è».", "Он э́то врач.": "э́то presenta qualcosa (questo è), non va con он." } },
    ],
    tags: ["pronomi", "frasi"],
  },
  {
    structure: "он · она́ · оно́ · мой · моя́ · моё",
    title: "Il genere dei nomi e i possessivi",
    text: `
      Il genere si riconosce dalla desinenza:
      | genere | desinenza | esempi | pronome |
      | maschile | consonante, -й, (-ь) | стол, дом, музе́й, слова́рь | **он** |
      | femminile | -а, -я, (-ь) | ма́ма, ко́мната, неде́ля, пло́щадь | **она́** |
      | neutro | -о, -е, (-мя) | окно́, мо́ре, вре́мя | **оно́** |

      I nomi in **-ь** possono essere maschili o femminili: vanno imparati (vedi il trainer он · она́ · оно́).
      I nomi di uomini in -а sono maschili: па́па, де́душка, мужчи́на.

      **Possessivi** (concordano con la cosa posseduta):
      | | m | f | n | plurale |
      | mio | мой | моя́ | моё | мои́ |
      | tuo | твой | твоя́ | твоё | твои́ |
      | nostro | наш | на́ша | на́ше | на́ши |
      | vostro / Suo | ваш | ва́ша | ва́ше | ва́ши |

      **Его́** (di lui), **её** (di lei), **их** (di loro) sono **invariabili**: его́ маши́на, его́ дом.
    `,
    compare: `In italiano il genere si vede soprattutto dall'articolo; in russo dalla desinenza del nome. E «suo» si sdoppia: **его́** (di lui) / **её** (di lei), che non cambiano: «sua madre (di lui)» → **его́** ма́ма; «suo padre (di lei)» → **её** па́па.`,
    examples: [
      ["Э́то мой дом, а э́то моя́ маши́на.", "Questa è la mia casa, e questa è la mia macchina."],
      ["Где твоё письмо́? — Вот оно́.", "Dov'è la tua lettera? — Eccola."],
      ["Э́то на́ши де́ти.", "Questi sono i nostri figli."],
      ["Его́ сестра́ живёт в Москве́.", "Sua sorella (di lui) vive a Mosca."],
      ["Её муж врач.", "Suo marito (di lei) è medico."],
    ],
    exercises: [
      { p: "ко́мната → ___ (pronome)", a: ["она́", "она"], e: "-а → femminile: она́." },
      { p: "музе́й → ___ (pronome)", a: ["он"], e: "-й → maschile." },
      { p: "окно́ → ___ (pronome)", a: ["оно́", "оно"], e: "-о → neutro." },
      { p: "___ сестра́ (mia)", a: ["моя́", "моя"], e: "Femminile: моя́." },
      { p: "___ дом (nostro)", a: ["наш"], e: "Maschile: наш." },
      { p: "La macchina di lui: ___ маши́на", a: ["его́", "его"], e: "его́ è invariabile." },
      { p: "Il genere di «па́па» è…", a: ["maschile"], c: ["maschile", "femminile", "neutro"], e: "Indica un uomo: maschile (мой па́па).", w: { femminile: "La desinenza -а inganna: è un uomo.", neutro: "Non è un neutro." } },
    ],
    tags: ["nomi", "pronomi"],
  },
  {
    structure: "стол → столы́ · ма́ма → ма́мы · окно́ → о́кна",
    title: "Il plurale dei nomi",
    text: `
      | singolare | plurale | esempi |
      | consonante dura, -а | **-ы** | стол → столы́, ма́ма → ма́мы |
      | -й, -ь, -я | **-и** | музе́й → музе́и, слова́рь → словари́, неде́ля → неде́ли |
      | dopo г, к, х, ж, ш, ч, щ | **-и** (mai ы) | кни́га → кни́ги, врач → врачи́ |
      | -о | **-а** | окно́ → о́кна, письмо́ → пи́сьма |
      | -е | **-я** | мо́ре → моря́ |

      **Regola ortografica dei sette**: dopo **г к х ж ш ч щ** non si scrive mai **ы**, ma **и**.

      **Plurali irregolari** da imparare:
      - in -а accentata: дом → **дома́**, го́род → **города́**, глаз → **глаза́**, по́езд → **поезда́**
      - in -ья: брат → **бра́тья**, стул → **сту́лья**, друг → **друзья́**
      - diversi: челове́к → **лю́ди**, ребёнок → **де́ти**

      L'accento spesso si sposta al plurale: окно́ → о́кна, письмо́ → пи́сьма.
    `,
    compare: `In italiano il plurale cambia la vocale finale (libro → libri); in russo si aggiunge o si cambia la desinenza secondo regole simili. Attenzione allo spostamento d'accento, che in italiano non esiste: окно́ → **о́**кна.`,
    examples: [
      ["У меня́ два бра́та и три сестры́.", "Ho due fratelli e tre sorelle."],
      ["Э́ти кни́ги о́чень интере́сные.", "Questi libri sono molto interessanti."],
      ["В Москве́ больши́е дома́.", "A Mosca ci sono case grandi."],
      ["Мои́ друзья́ живу́т в Петербу́рге.", "I miei amici vivono a San Pietroburgo."],
      ["Здесь мно́го люде́й.", "Qui c'è molta gente."],
    ],
    exercises: [
      { p: "студе́нт → ___", a: ["студе́нты", "студенты"], e: "Consonante dura → -ы." },
      { p: "кни́га → ___", a: ["кни́ги", "книги"], e: "Dopo г si scrive и." },
      { p: "окно́ → ___", a: ["о́кна", "окна"], e: "-о → -а (con spostamento d'accento)." },
      { p: "музе́й → ___", a: ["музе́и", "музеи"], e: "-й → -и." },
      { p: "дом → ___", a: ["дома́", "дома"], e: "Plurale in -а accentata." },
      { p: "Il plurale di «челове́к» è…", a: ["лю́ди"], c: ["лю́ди", "челове́ки", "челове́ка"], e: "Plurale irregolare: лю́ди.", w: { "челове́ки": "Non esiste.", "челове́ка": "È il genitivo singolare." } },
    ],
    tags: ["nomi"],
  },
  {
    structure: "я чита́ю · ты чита́ешь",
    title: "Il presente: prima coniugazione",
    text: `
      I verbi della **prima coniugazione** (per esempio quasi tutti quelli in **-ать**, **-ять**) hanno la vocale **е** nelle desinenze.

      | persona | чита́ть (leggere) | жить (vivere) |
      | я | чита́**ю** | жив**у́** |
      | ты | чита́**ешь** | жив**ёшь** |
      | он / она́ | чита́**ет** | жив**ёт** |
      | мы | чита́**ем** | жив**ём** |
      | вы | чита́**ете** | жив**ёте** |
      | они́ | чита́**ют** | жив**у́т** |

      - Dopo vocale: **-ю, -ют** (чита́ю); dopo consonante: **-у, -ут** (живу́).
      - Se l'accento cade sulla desinenza, **е** diventa **ё**: живёшь.
      - Molti verbi cambiano la radice: писа́ть → **пишу́, пи́шешь**; жить → **живу́, живёшь**. Per questo nel lessico trovi sempre **le prime due persone**: da queste si ricavano tutte le altre.

      Verbi utili: рабо́тать (lavorare), де́лать (fare), знать (sapere), понима́ть (capire), отдыха́ть (riposare), слу́шать (ascoltare), гуля́ть (passeggiare), игра́ть (giocare, suonare), за́втракать / обе́дать / у́жинать (fare colazione / pranzare / cenare).
    `,
    compare: `Come in italiano, la persona si vede dalla desinenza, e le desinenze sono regolari. La differenza è che la radice può cambiare in modo non prevedibile (писа́ть → пишу́): impara sempre le prime due persone, come in italiano si impara «vengo, vieni».`,
    examples: [
      ["Я рабо́таю в ба́нке.", "Lavoro in banca."],
      ["Что ты де́лаешь? — Я чита́ю.", "Che cosa fai? — Leggo."],
      ["Мы живём в Мила́не.", "Viviamo a Milano."],
      ["Они́ хорошо́ понима́ют по-ру́сски.", "Capiscono bene il russo."],
      ["Ве́чером я пишу́ пи́сьма.", "La sera scrivo lettere."],
    ],
    exercises: [
      { p: "Я ___ (рабо́тать) в о́фисе.", a: ["рабо́таю", "работаю"], e: "я: -ю dopo vocale." },
      { p: "Ты ___ (знать) его́?", a: ["зна́ешь", "знаешь"], e: "ты: -ешь." },
      { p: "Мы ___ (жить) в Москве́.", a: ["живём", "живем"], e: "жить: живу́, живёшь → мы живём." },
      { p: "Они́ ___ (игра́ть) в футбо́л.", a: ["игра́ют", "играют"], e: "они́: -ют." },
      { p: "Он ___ (писа́ть) письмо́.", a: ["пи́шет", "пишет"], h: "пишу́, пи́шешь", e: "La radice cambia: пиш-." },
      { p: "Вы ___ (понима́ть)?", a: ["понима́ете", "понимаете"], e: "вы: -ете." },
    ],
    tags: ["verbi", "presente"],
  },
  {
    structure: "я говорю́ · ты говори́шь",
    title: "Il presente: seconda coniugazione",
    text: `
      I verbi della **seconda coniugazione** (soprattutto quelli in **-ить** e alcuni in -еть, -ать) hanno la vocale **и** nelle desinenze.

      | persona | говори́ть (parlare) | смотре́ть (guardare) |
      | я | говор**ю́** | смотр**ю́** |
      | ты | говор**и́шь** | смо́тр**ишь** |
      | он / она́ | говор**и́т** | смо́тр**ит** |
      | мы | говор**и́м** | смо́тр**им** |
      | вы | говор**и́те** | смо́тр**ите** |
      | они́ | говор**я́т** | смо́тр**ят** |

      **Alternanza alla 1ª persona**: alcune consonanti cambiano **solo** con я:
      - б, п, в, ф, м → **+л**: люби́ть → **люблю́**, лю́бишь; гото́вить → **гото́влю**, гото́вишь
      - д → ж: ви́деть → **ви́жу**, ви́дишь
      - с → ш: проси́ть → **прошу́**, про́сишь
      - т → ч: отве́тить → **отве́чу**, отве́тишь

      **Dopo ж, ш, ч, щ** si scrive **-у, -ат**: слы́шать → слы́шу, слы́шат; учи́ть → учу́, у́чат.

      L'accento spesso si sposta dalla prima persona alle altre: смотрю́, **смо́**тришь.
    `,
    compare: `Le alternanze consonantiche ricordano l'italiano «vedo / vedi» o «esco / esci», ma colpiscono solo la prima persona (ви́жу, ви́дишь, ви́дит…). Le due coniugazioni si distinguono dalla vocale delle desinenze: **е** (чита́ешь) o **и** (говори́шь).`,
    examples: [
      ["Вы говори́те по-италья́нски?", "Parla italiano?"],
      ["Я люблю́ ру́сскую литерату́ру.", "Amo la letteratura russa."],
      ["Ве́чером мы смо́трим фильм.", "La sera guardiamo un film."],
      ["Я пло́хо ви́жу без очко́в.", "Vedo male senza occhiali."],
      ["Де́ти у́чат стихи́.", "I bambini imparano delle poesie."],
    ],
    exercises: [
      { p: "Я ___ (говори́ть) по-ру́сски.", a: ["говорю́", "говорю"], e: "II coniugazione: я -ю." },
      { p: "Ты ___ (люби́ть) ко́фе?", a: ["лю́бишь", "любишь"], e: "люби́ть: люблю́, лю́бишь." },
      { p: "Я ___ (люби́ть) чай.", a: ["люблю́", "люблю"], e: "Alternanza б → бл alla 1ª persona." },
      { p: "Они́ ___ (смотре́ть) телеви́зор.", a: ["смо́трят", "смотрят"], e: "они́: -ят." },
      { p: "Я ___ (ви́деть) мо́ре.", a: ["ви́жу", "вижу"], e: "д → ж alla 1ª persona." },
      { p: "Мы ___ (звони́ть) ма́ме.", a: ["звони́м", "звоним"], e: "мы: -им." },
      { p: "Quale forma è corretta per «слы́шать», они́?", a: ["слы́шат"], c: ["слы́шат", "слы́шят", "слы́шут"], e: "Dopo ш: -ат.", w: { "слы́шят": "Dopo ш non si scrive я.", "слы́шут": "È una desinenza della prima coniugazione." } },
    ],
    tags: ["verbi", "presente"],
  },
  {
    structure: "где? — в Москве́, на рабо́те, о фи́льме",
    title: "Il caso prepositivo: dove? e di che cosa?",
    text: `
      Il **prepositivo** si usa dopo **в** e **на** per dire **dove** (stato in luogo) e dopo **о (об)** per dire **di che cosa** si parla.

      | nominativo | prepositivo | esempio |
      | consonante: стол | **-е**: столе́ | на столе́ |
      | -а / -я: Москва́, неде́ля | **-е**: Москве́, неде́ле | в Москве́ |
      | -о / -е: окно́, мо́ре | **-е**: окне́, мо́ре | на мо́ре |
      | -ь (f): пло́щадь | **-и**: пло́щади | на пло́щади |
      | -ия, -ие: Росси́я, зда́ние | **-ии**: Росси́и, зда́нии | в Росси́и |

      **в o на?**
      - **в** = dentro: в до́ме, в шко́ле, в Ита́лии, в па́рке
      - **на** = su una superficie, luoghi aperti, eventi e alcune parole fisse: на столе́, на у́лице, на рабо́те, на по́чте, на вокза́ле, на конце́рте, на ку́хне

      **о / об**: о фи́льме, о ма́ме; **об** davanti a vocale: об Ита́лии, об э́том.

      Domanda: **Где?** (dove?) → в/на + prepositivo. **О чём?** (di che cosa?) **О ком?** (di chi?)
    `,
    compare: `In italiano la preposizione basta («a Mosca»); in russo cambia anche la desinenza del nome: «a Mosca» → в **Москве́**. La scelta tra в e на ricorda quella tra «in» e «a/su»: «al lavoro» → **на** рабо́те, «in ufficio» → **в** о́фисе.`,
    examples: [
      ["Я живу́ в Росси́и, в Москве́.", "Vivo in Russia, a Mosca."],
      ["Па́па на рабо́те, а ма́ма в магази́не.", "Papà è al lavoro e mamma è al negozio."],
      ["Кни́га на столе́.", "Il libro è sul tavolo."],
      ["Мы говори́м о фи́льме.", "Parliamo del film."],
      ["Ле́том мы отдыха́ем на мо́ре.", "D'estate andiamo in vacanza al mare."],
    ],
    exercises: [
      { p: "Я живу́ в ___ (Ита́лия).", a: ["Ита́лии", "Италии"], e: "-ия → -ии." },
      { p: "Он рабо́тает в ___ (банк).", a: ["ба́нке", "банке"], e: "Consonante → -е." },
      { p: "Мы на ___ (рабо́та).", a: ["рабо́те", "работе"], e: "на рабо́те (parola fissa con на)." },
      { p: "Ко́шка на ___ (пло́щадь).", a: ["пло́щади", "площади"], e: "-ь femminile → -и." },
      { p: "Я ду́маю о ___ (Москва́).", a: ["Москве́", "Москве"], e: "о + prepositivo." },
      { p: "«Parliamo dell'Italia» →", a: ["Мы говори́м об Ита́лии."], c: ["Мы говори́м об Ита́лии.", "Мы говори́м о Ита́лия.", "Мы говори́м в Ита́лии."], e: "об davanti a vocale + prepositivo.", w: { "Мы говори́м о Ита́лия.": "Ci vuole il prepositivo e об davanti a vocale.", "Мы говори́м в Ита́лии.": "Significa «parliamo in Italia»." } },
    ],
    tags: ["casi"],
  },
  {
    structure: "что? — кни́гу, газе́ту, чай",
    title: "L'accusativo: l'oggetto diretto",
    text: `
      L'**accusativo** indica l'oggetto diretto: io leggo **che cosa**? — **кни́гу**.

      | nominativo | accusativo | esempio |
      | maschile inanimato: стол, чай | **uguale**: стол, чай | Я пью чай. |
      | neutro: письмо́ | **uguale**: письмо́ | Я пишу́ письмо́. |
      | femminile -а: кни́га | **-у**: кни́гу | Я чита́ю кни́гу. |
      | femminile -я: пе́сня | **-ю**: пе́сню | Я пою́ пе́сню. |
      | femminile -ь: пло́щадь | **uguale** | Я ви́жу пло́щадь. |

      Quindi al livello A1 cambiano **solo i femminili in -а / -я**.

      Gli **aggettivi** femminili: -ая → **-ую** (но́вую кни́гу); i possessivi: моя́ → **мою́**, твоя́ → **твою́**, на́ша → **на́шу**.

      I **maschili animati** (persone, animali) hanno un accusativo diverso (Я ви́жу бра́та): lo vedremo all'A2.

      **Pronomi all'accusativo**: меня́, тебя́, его́, её, нас, вас, их: Я **тебя́** люблю́.
    `,
    compare: `L'italiano non ha casi, ma i pronomi funzionano in modo simile (io → mi, tu → ti). In russo anche il nome femminile cambia quando è oggetto: «leggo **la rivista**» → я чита́ю **журна́л** (maschile, uguale) ma «leggo **il giornale**» → я чита́ю **газе́ту** (femminile, cambia).`,
    examples: [
      ["Я чита́ю интере́сную кни́гу.", "Leggo un libro interessante."],
      ["Ты зна́ешь Москву́?", "Conosci Mosca?"],
      ["Мы смо́трим но́вый фильм.", "Guardiamo un film nuovo."],
      ["Она́ слу́шает му́зыку.", "Ascolta musica."],
      ["Я тебя́ люблю́.", "Ti amo."],
    ],
    exercises: [
      { p: "Я чита́ю ___ (газе́та).", a: ["газе́ту", "газету"], e: "Femminile -а → -у." },
      { p: "Он пьёт ___ (чай).", a: ["чай"], e: "Maschile inanimato: uguale." },
      { p: "Мы лю́бим ___ (му́зыка).", a: ["му́зыку", "музыку"], e: "-а → -у." },
      { p: "Она́ поёт ___ (пе́сня).", a: ["пе́сню", "песню"], e: "-я → -ю." },
      { p: "Я зна́ю ___ (она́).", a: ["её"], e: "Pronome accusativo: её." },
      { p: "Я ви́жу ___ (на́ша шко́ла).", a: ["на́шу шко́лу", "нашу школу"], e: "Aggettivo e nome femminili: -у." },
    ],
    tags: ["casi"],
  },
  {
    structure: "кто? что? где? когда́? как? почему́?",
    title: "Le domande",
    text: `
      Una domanda sì/no ha **lo stesso ordine** di una frase affermativa: cambia solo l'**intonazione**, che sale sulla parola che si chiede.
      - Ты рабо́таешь? (lavori?) — Да. / Нет.

      **Parole interrogative**:
      | parola | significato | esempio |
      | кто | chi | Кто э́то? |
      | что | che cosa | Что ты де́лаешь? |
      | где | dove (stato) | Где ты живёшь? |
      | куда́ | dove (moto a luogo) | Куда́ ты идёшь? |
      | отку́да | da dove | Отку́да вы? |
      | когда́ | quando | Когда́ конце́рт? |
      | как | come | Как тебя́ зову́т? Как дела́? |
      | почему́ / заче́м | perché / a che scopo | Почему́ ты не рабо́таешь? |
      | ско́лько | quanto | Ско́лько сто́ит? |
      | како́й / кака́я / како́е / каки́е | quale, che | Како́й э́то го́род? |
      | чей / чья / чьё / чьи | di chi | Чья э́то су́мка? |

      **Risposte**: да (sì), нет (no), коне́чно (certo), мо́жет быть (forse). La risposta a «почему́?» è **потому́ что**.
    `,
    compare: `Dove → **где** (stato) o **куда́** (moto): l'italiano usa la stessa parola, il russo no. «Dove vai?» → **Куда́** ты идёшь? «Dove sei?» → **Где** ты?`,
    examples: [
      ["Как вас зову́т? — Меня́ зову́т Ма́рко.", "Come si chiama? — Mi chiamo Marco."],
      ["Отку́да вы? — Я из Ита́лии.", "Di dov'è? — Sono italiano."],
      ["Где здесь метро́?", "Dov'è la metro qui?"],
      ["Куда́ вы идёте?", "Dove andate?"],
      ["Ско́лько сто́ит биле́т?", "Quanto costa il biglietto?"],
    ],
    exercises: [
      { p: "___ ты живёшь? — В Москве́.", a: ["Где"], e: "Stato in luogo: где." },
      { p: "___ ты идёшь? — В шко́лу.", a: ["Куда́", "Куда"], e: "Moto a luogo: куда́." },
      { p: "___ сто́ит ко́фе? (quanto)", a: ["Ско́лько", "Сколько"], e: "ско́лько = quanto." },
      { p: "___ вы? — Из Ита́лии. (da dove)", a: ["Отку́да", "Откуда"], e: "отку́да = da dove." },
      { p: "___ тебя́ зову́т? (come)", a: ["Как"], e: "Как тебя́ зову́т? = come ti chiami?" },
      { p: "Почему́ ты до́ма? — ___ я бо́лен. (perché)", a: ["Потому́ что", "Потому что"], e: "Risposta: потому́ что." },
    ],
    tags: ["frasi", "domande"],
  },
  {
    structure: "но́вый · но́вая · но́вое · но́вые",
    title: "Gli aggettivi",
    text: `
      Gli aggettivi concordano con il nome in genere, numero e caso. Al nominativo:

      | | maschile | femminile | neutro | plurale |
      | duro | но́в**ый** | но́в**ая** | но́в**ое** | но́в**ые** |
      | accento sulla desinenza | молод**о́й** | молод**а́я** | молод**о́е** | молод**ы́е** |
      | dopo г, к, х | ру́сск**ий** | ру́сск**ая** | ру́сск**ое** | ру́сск**ие** |
      | molle | си́н**ий** | си́н**яя** | си́н**ее** | си́н**ие** |
      | dopo ж, ш, ч, щ | хоро́ш**ий** | хоро́ш**ая** | хоро́ш**ее** | хоро́ш**ие** |

      L'aggettivo va di solito **prima** del nome: интере́сная кни́га, ста́рый го́род.

      **Како́й?** (quale? che tipo di?) concorda come un aggettivo: Кака́я пого́да? Како́е сего́дня число́?

      **Avverbi**: dall'aggettivo si forma l'avverbio in **-о**: хоро́ший → **хорошо́**, плохо́й → **пло́хо**, бы́стрый → **бы́стро**. Con le lingue: **по-ру́сски**, **по-италья́нски** (in russo, in italiano).
    `,
    compare: `L'aggettivo concorda come in italiano, ma va quasi sempre **prima** del nome: «una città antica» → **ста́рый** го́род. E le lingue si dicono con un avverbio: «parlo russo» → я говорю́ **по-ру́сски** (non «ру́сский»).`,
    examples: [
      ["Э́то о́чень краси́вый го́род.", "È una città molto bella."],
      ["У меня́ но́вая рабо́та.", "Ho un lavoro nuovo."],
      ["Кака́я сего́дня пого́да? — Хоро́шая.", "Che tempo fa oggi? — Bello."],
      ["Ру́сские пе́сни о́чень краси́вые.", "Le canzoni russe sono molto belle."],
      ["Ты хорошо́ говори́шь по-ру́сски!", "Parli bene il russo!"],
    ],
    exercises: [
      { p: "___ (но́вый) маши́на", a: ["но́вая", "новая"], e: "Femminile: -ая." },
      { p: "___ (ру́сский) язы́к", a: ["ру́сский", "русский"], e: "Maschile: -ий dopo к." },
      { p: "___ (большо́й) окно́", a: ["большо́е", "большое"], e: "Neutro con accento sulla desinenza: -о́е." },
      { p: "___ (хоро́ший) друзья́", a: ["хоро́шие", "хорошие"], e: "Plurale dopo ш: -ие." },
      { p: "Parlo italiano: Я говорю́ ___ .", a: ["по-италья́нски", "по-итальянски"], e: "Con le lingue: по- + -ски." },
      { p: "Avverbio di «хоро́ший»:", a: ["хорошо́", "хорошо"], e: "хорошо́ = bene." },
    ],
    tags: ["aggettivi"],
  },
  {
    structure: "у меня́ есть · у меня́ нет",
    title: "Avere: у меня́ есть / нет",
    text: `
      Il russo di solito **non usa un verbo «avere»**. Dice «presso di me c'è»: **у** + genitivo del possessore + **есть** + nominativo della cosa.

      | possessore | |
      | у меня́ | io ho |
      | у тебя́ | tu hai |
      | у него́ / у неё | lui / lei ha |
      | у нас | noi abbiamo |
      | у вас | voi avete, Lei ha |
      | у них | loro hanno |

      - **У меня́ есть** маши́на. (ho una macchina) **У тебя́ есть** вре́мя? (hai tempo?)
      - Quando l'accento è sulla **qualità** e non sull'esistenza, **есть** si omette: У меня́ **больша́я** семья́.

      **Non avere**: **у меня́ нет** + **genitivo**:
      - маши́на → У меня́ нет **маши́ны**. брат → У меня́ нет **бра́та**. вре́мя → У меня́ нет **вре́мени**.
      - genitivo singolare: -а/-я per maschili e neutri (бра́та, окна́), -ы/-и per i femminili (маши́ны, неде́ли).

      Con un nome: **у А́нны** есть кот (Anna ha un gatto).
    `,
    compare: `«Ho un fratello» → **У меня́ есть брат** (lett. «presso di me c'è un fratello»). È la costruzione più diversa dall'italiano al livello A1: abituati a girare la frase. E «non ho» richiede il **genitivo**: нет бра́та, нет вре́мени.`,
    examples: [
      ["У меня́ есть брат и сестра́.", "Ho un fratello e una sorella."],
      ["У тебя́ есть план на ве́чер?", "Hai un programma per stasera?"],
      ["У нас нет вре́мени.", "Non abbiamo tempo."],
      ["У А́нны больша́я семья́.", "Anna ha una famiglia numerosa."],
      ["У него́ нет маши́ны.", "Lui non ha la macchina."],
    ],
    exercises: [
      { p: "Ho un gatto: У ___ есть кот.", a: ["меня́", "меня"], e: "у меня́ = io ho." },
      { p: "Hai una penna? У ___ есть ру́чка?", a: ["тебя́", "тебя"], e: "у тебя́ = tu hai." },
      { p: "Non ho la macchina: У меня́ нет ___ (маши́на).", a: ["маши́ны", "машины"], e: "нет + genitivo: -а → -ы." },
      { p: "Non abbiamo un cane: У нас нет ___ (соба́ка).", a: ["соба́ки", "собаки"], e: "Dopo к: -и." },
      { p: "Lui non ha un fratello: У него́ нет ___ (брат).", a: ["бра́та", "брата"], e: "Maschile: -а." },
      { p: "«Loro hanno una casa» →", a: ["У них есть дом."], c: ["У них есть дом.", "Они́ име́ют дом.", "У их есть дом."], e: "у + genitivo (них) + есть.", w: { "Они́ име́ют дом.": "име́ть esiste ma suona libresco per il possesso quotidiano.", "У их есть дом.": "Dopo una preposizione: них." } },
    ],
    tags: ["casi", "frasi"],
  },
  {
    structure: "я чита́л · она́ чита́ла · мы чита́ли",
    title: "Il passato",
    text: `
      Il passato non cambia per persona, ma per **genere e numero**: si toglie **-ть** dall'infinito e si aggiunge:

      | soggetto | desinenza | чита́ть | быть |
      | я, ты, он (maschile) | **-л** | чита́л | был |
      | я, ты, она́ (femminile) | **-ла** | чита́ла | была́ |
      | оно́ (neutro) | **-ло** | чита́ло | бы́ло |
      | мы, вы, они́ (plurale) | **-ли** | чита́ли | бы́ли |

      Con **я** e **ты** il genere è quello di chi parla: Роберто: «Я **был** в Москве́». Анна: «Я **была́** в Москве́».
      Con **вы** di cortesia si usa sempre il plurale: Вы **бы́ли** в Росси́и?

      **Быть** al passato serve anche per «essere stato» e «c'era»: Вчера́ **был** конце́рт. **Где** ты **был**?
      Con нет al passato: **не́ было** + genitivo: Вчера́ **не́ было** уро́ка.

      Passati irregolari frequenti: идти́ → **шёл, шла**; мочь → **мог, могла́**; есть → **ел, е́ла**.
    `,
    compare: `Un solo passato al posto di passato prossimo, remoto e imperfetto (l'aspetto, che vedremo all'A2, fa la differenza). E il passato concorda come un participio italiano: «io ero» → я **был** (uomo) / я **была́** (donna), proprio come «sono stato / sono stata».`,
    examples: [
      ["Вчера́ я рабо́тал до́ма.", "Ieri ho lavorato a casa."],
      ["Где ты была́? — Я была́ в теа́тре.", "Dove sei stata? — Ero a teatro."],
      ["Ра́ньше мы жи́ли в Ри́ме.", "Prima vivevamo a Roma."],
      ["Ле́том бы́ло о́чень жа́рко.", "D'estate faceva molto caldo."],
      ["Вчера́ не́ было уро́ка.", "Ieri non c'era lezione."],
    ],
    exercises: [
      { p: "Он ___ (чита́ть) газе́ту.", a: ["чита́л", "читал"], e: "Maschile: -л." },
      { p: "Она́ ___ (рабо́тать) в ба́нке.", a: ["рабо́тала", "работала"], e: "Femminile: -ла." },
      { p: "Мы ___ (быть) в Петербу́рге.", a: ["бы́ли", "были"], e: "Plurale: -ли." },
      { p: "Anna dice: «Я ___ (быть) до́ма».", a: ["была́", "была"], e: "Chi parla è una donna: была́." },
      { p: "Вы ___ (смотре́ть) э́тот фильм?", a: ["смотре́ли", "смотрели"], e: "вы: plurale." },
      { p: "Ieri non c'era lezione: Вчера́ ___ уро́ка.", a: ["не́ было", "не было"], e: "не́ было + genitivo." },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "хочу́ · могу́ · мне два́дцать лет · ско́лько вре́мени?",
    title: "Хоте́ть, мочь, i numeri e l'ora",
    text: `
      **Хоте́ть** (volere) e **мочь** (potere) sono irregolari e frequentissimi:
      | persona | хоте́ть | мочь |
      | я | хочу́ | могу́ |
      | ты | хо́чешь | мо́жешь |
      | он / она́ | хо́чет | мо́жет |
      | мы | хоти́м | мо́жем |
      | вы | хоти́те | мо́жете |
      | они́ | хотя́т | мо́гут |

      Per chiedere con cortesia: **Я хоте́л бы** / **Я хоте́ла бы** (vorrei). **Мо́жно**…? (si può…? posso…?)

      **Numeri 1–10**: оди́н, два, три, четы́ре, пять, шесть, семь, во́семь, де́вять, де́сять.
      **Оди́н** concorda: оди́н брат, одна́ сестра́, одно́ окно́. Два / две: **два** бра́та, **две** сестры́.

      **Età** (al dativo): **Мне** два́дцать пять **лет**. **Ско́лько тебе́ лет?** Con 1: **год** (мне два́дцать оди́н год); con 2–4: **го́да** (ему́ три го́да); con 5+: **лет**.

      **L'ora**: **Ско́лько сейча́с вре́мени?** / **Кото́рый час?** — Сейча́с **два часа́**. **Пять часо́в**. **В** семь часо́в (alle sette).
    `,
    compare: `L'età si dice «a me venticinque anni»: **мне** два́дцать пять лет. E il nome dopo i numeri cambia caso: 1 час, 2 часа́, 5 часо́в. Per ora ricorda i modelli più comuni; la regola completa è nel prontuario (Numeri).`,
    examples: [
      ["Я хочу́ ко́фе.", "Voglio un caffè."],
      ["Ты мо́жешь мне помо́чь?", "Puoi aiutarmi?"],
      ["Мне три́дцать во́семь лет.", "Ho trentotto anni."],
      ["Ско́лько сейча́с вре́мени? — Три часа́.", "Che ore sono? — Le tre."],
      ["Мо́жно войти́?", "Posso entrare?"],
    ],
    exercises: [
      { p: "Я ___ (хоте́ть) чай.", a: ["хочу́", "хочу"], e: "хоте́ть: хочу́." },
      { p: "Мы ___ (хоте́ть) спать.", a: ["хоти́м", "хотим"], e: "хоте́ть: мы хоти́м." },
      { p: "Ты ___ (мочь) прийти́?", a: ["мо́жешь", "можешь"], e: "мочь: мо́жешь." },
      { p: "Они́ не ___ (мочь).", a: ["мо́гут", "могут"], e: "мочь: они́ мо́гут." },
      { p: "Ho 30 anni: ___ три́дцать лет.", a: ["Мне"], e: "Età al dativo: мне." },
      { p: "___ сестры́ (due)", a: ["две"], e: "Con un femminile: две." },
      { p: "«Sono le cinque» →", a: ["Сейча́с пять часо́в."], c: ["Сейча́с пять часо́в.", "Сейча́с пять часа́.", "Сейча́с пять час."], e: "Dopo 5: часо́в.", w: { "Сейча́с пять часа́.": "часа́ si usa dopo 2, 3, 4.", "Сейча́с пять час.": "час si usa dopo 1." } },
    ],
    tags: ["verbi", "numeri"],
  },
];
