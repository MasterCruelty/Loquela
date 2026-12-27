// Ситуа́ции B1.

export default [
  {
    title: "Cercare un appartamento in affitto",
    place: "По телефо́ну и в кварти́ре, в Москве́",
    register: "вы con la proprietaria",
    intro: `
      Ti trasferisci a Mosca per lavoro e cerchi un monolocale in affitto. Telefoni alla proprietaria per un annuncio, poi visiti l'appartamento e discutete le condizioni.
      Imparerai a chiedere di affitto, spese e contratto e a trattare con gentilezza. Grammatica: **condizionale con бы**, **кото́рый**, **participi passivi** (сдаётся, обста́влена), **numerali con i casi**.
    `,
    goals: [
      "Telefonare per un annuncio: Я по объявле́нию",
      "Chiedere affitto, spese, deposito e contratto",
      "Descrivere l'appartamento e i suoi difetti",
      "Trattare il prezzo con cortesia",
    ],
    dialogue: [
      { s: "Ты", you: true, de: "Алло́, здра́вствуйте! Я по объявле́нию. Кварти́ра ещё сдаётся?", it: "Pronto, buongiorno! Chiamo per l'annuncio. L'appartamento è ancora in affitto?", note: "«Я по объявле́нию» è la formula fissa per rispondere a un annuncio." },
      { s: "Хозя́йка", de: "Да, сдаётся. Одноко́мнатная, со́рок квадра́тных ме́тров, пять мину́т от метро́.", it: "Sì, è in affitto. Un monolocale, quaranta metri quadrati, a cinque minuti dalla metro." },
      { s: "Ты", you: true, de: "Ско́лько сто́ит аре́нда в ме́сяц? И коммуна́льные услу́ги включены́?", it: "Quanto costa l'affitto al mese? E le spese sono incluse?" },
      { s: "Хозя́йка", de: "Пятьдеся́т ты́сяч плюс коммуна́лка, при́мерно пять ты́сяч. И зало́г за оди́н ме́сяц.", it: "Cinquantamila più le spese, circa cinquemila. E un deposito di un mese.", note: "коммуна́лка è il modo colloquiale per коммуна́льные услу́ги." },
      { s: "Ты", you: true, de: "Я хоте́л бы посмотре́ть кварти́ру. Вам удо́бно за́втра ве́чером?", it: "Vorrei vedere l'appartamento. Le va bene domani sera?" },
      { s: "Хозя́йка", de: "Удо́бно. Приезжа́йте к семи́. Вот, проходи́те. Кварти́ра обста́влена: есть дива́н, стира́льная маши́на, холоди́льник.", it: "Va bene. Venga per le sette. Ecco, entri. L'appartamento è arredato: c'è il divano, la lavatrice, il frigorifero." },
      { s: "Ты", you: true, de: "Све́тлая кварти́ра. А окна́ выхо́дят во двор и́ли на у́лицу?", it: "È un appartamento luminoso. E le finestre danno sul cortile o sulla strada?" },
      { s: "Хозя́йка", de: "Во двор, поэ́тому здесь ти́хо. Ремо́нт сде́лали в про́шлом году́.", it: "Sul cortile, per questo qui è tranquillo. L'hanno ristrutturato l'anno scorso." },
      { s: "Ты", you: true, de: "Мне всё нра́вится. Но е́сли бы вы немно́го сни́зили це́ну, я бы подписа́л догово́р сра́зу.", it: "Mi piace tutto. Ma se abbassasse un po' il prezzo, firmerei il contratto subito." },
      { s: "Хозя́йка", de: "Хорошо́, со́рок во́семь ты́сяч, но без живо́тных и без шу́мных вечери́нок.", it: "Va bene, quarantottomila, ma niente animali e niente feste rumorose." },
      { s: "Ты", you: true, de: "Договори́лись! Когда́ я могу́ въе́хать?", it: "Affare fatto! Quando posso entrare?" },
    ],
    phrases: [
      { de: "Я по объявле́нию.", it: "Chiamo per l'annuncio." },
      { de: "Кварти́ра ещё сдаётся?", it: "L'appartamento è ancora in affitto?" },
      { de: "Коммуна́льные услу́ги включены́?", it: "Le spese sono incluse?" },
      { de: "Мо́жно посмотре́ть кварти́ру?", it: "Si può vedere l'appartamento?" },
      { de: "Е́сли бы вы сни́зили це́ну…", it: "Se abbassasse il prezzo…" },
      { de: "Договори́лись!", it: "D'accordo! / Affare fatto!" },
    ],
    pitfalls: [
      { wrong: "Я хочу́ взять кварти́ру в аре́нду (per un monolocale).", right: "Я хочу́ снять кварти́ру.", why: "«Prendere in affitto» = снять; «dare in affitto» = сдать (сдаётся = si affitta)." },
      { wrong: "Пятьдеся́т ты́сяча.", right: "Пятьдеся́т ты́сяч.", why: "Dopo 5+ il genitivo plurale: ты́сяч." },
      { wrong: "Одноко́мнатная = un appartamento con una camera da letto più soggiorno.", right: "Одноко́мнатная кварти́ра = un locale più cucina.", why: "In Russia si contano tutte le stanze, soggiorno compreso; la cucina no." },
    ],
    culture: `
      Gli annunci si cercano soprattutto online; spesso l'agente immobiliare (**риэ́лтор**) chiede una commissione pari a un mese d'affitto. Gli appartamenti si descrivono per numero di stanze: **одноко́мнатная** (monolocale con cucina), **двухко́мнатная**, **трёхко́мнатная**, chiamate anche **одну́шка, дву́шка, трёшка**.
      Molti palazzi hanno un ampio cortile interno (**двор**) con giochi per bambini e alberi.
    `,
    exercises: [
      { p: "Chiamo per l'annuncio: Я по ___", a: ["объявле́нию", "объявлению"], e: "по + dativo." },
      { p: "L'appartamento è ancora in affitto? Кварти́ра ещё ___ ?", a: ["сдаётся", "сдается"], e: "сдава́ться = essere affittato." },
      { p: "Vorrei vedere l'appartamento: Я ___ бы посмотре́ть кварти́ру.", a: ["хоте́л", "хотел", "хоте́ла", "хотела"], e: "Condizionale: passato + бы." },
      { p: "Cinquantamila: пятьдеся́т ___", a: ["ты́сяч", "тысяч"], e: "Genitivo plurale dopo 5+." },
      { p: "Voglio prendere in affitto un appartamento: Я хочу́ ___ кварти́ру.", a: ["снять"], e: "снять = prendere in affitto." },
      { p: "Affare fatto! ___ !", a: ["Договори́лись", "Договорились"], e: "Formula per chiudere un accordo." },
    ],
    words: ["объявле́ние", "сдава́ться", "аре́нда", "зало́г", "обста́вленный", "двор", "ремо́нт", "догово́р", "снять", "договори́ться"],
  },
  {
    title: "Il colloquio di lavoro",
    place: "В о́фисе компа́нии, в Москве́",
    register: "вы, registro formale",
    intro: `
      Hai un colloquio per un posto da ingegnere in un'azienda russa che lavora con l'Italia. La responsabile delle risorse umane ti fa domande su esperienza, competenze e motivazioni.
      Imparerai a parlare del tuo percorso e dei tuoi punti di forza. Grammatica: **aspetto** (рабо́тал / рабо́таю уже́…), **strumentale** (рабо́тать инжене́ром), **что́бы**, **date e anni**, **кото́рый**.
    `,
    goals: [
      "Presentare formazione ed esperienza",
      "Parlare delle proprie competenze e lingue",
      "Spiegare perché si vuole il posto",
      "Fare domande su orario, stipendio e prospettive",
    ],
    dialogue: [
      { s: "Ме́неджер", de: "До́брый день! Сади́тесь, пожа́луйста. Расскажи́те немно́го о себе́.", it: "Buongiorno! Si sieda, prego. Mi parli un po' di sé." },
      { s: "Ты", you: true, de: "До́брый день! Меня́ зову́т Роберто, я инжене́р. Я око́нчил Мила́нский политехни́ческий университе́т в две ты́сячи деся́том году́.", it: "Buongiorno! Mi chiamo Roberto, sono ingegnere. Mi sono laureato al Politecnico di Milano nel 2010." },
      { s: "Ты", you: true, de: "С тех пор я рабо́таю в компа́нии, кото́рая произво́дит обору́дование для заво́дов. После́дние пять лет я руковожу́ отде́лом.", it: "Da allora lavoro in un'azienda che produce macchinari per fabbriche. Negli ultimi cinque anni dirigo un reparto.", note: "руководи́ть + strumentale: руковожу́ отде́лом." },
      { s: "Ме́неджер", de: "Интере́сно. Почему́ вы хоти́те рабо́тать и́менно у нас?", it: "Interessante. Perché vuole lavorare proprio da noi?" },
      { s: "Ты", you: true, de: "Ва́ша компа́ния сотру́дничает с Ита́лией, и я хочу́ испо́льзовать свой о́пыт, что́бы развива́ть э́ти свя́зи.", it: "La vostra azienda collabora con l'Italia e voglio usare la mia esperienza per sviluppare questi rapporti." },
      { s: "Ме́неджер", de: "Каки́е языки́ вы зна́ете?", it: "Quali lingue conosce?" },
      { s: "Ты", you: true, de: "Италья́нский — родно́й, англи́йский свобо́дно, неме́цкий на сре́днем у́ровне. Ру́сский я учу́ уже́ три го́да.", it: "L'italiano è la mia madrelingua, l'inglese lo parlo correntemente, il tedesco a livello intermedio. Il russo lo studio da tre anni." },
      { s: "Ме́неджер", de: "Како́е у вас са́мое си́льное ка́чество?", it: "Qual è la sua qualità più forte?" },
      { s: "Ты", you: true, de: "Я уме́ю рабо́тать в кома́нде и реша́ть пробле́мы, да́же когда́ сро́ки о́чень коро́ткие.", it: "So lavorare in squadra e risolvere i problemi, anche quando le scadenze sono molto strette." },
      { s: "Ты", you: true, de: "Мо́жно зада́ть вопро́с? Како́й у вас гра́фик рабо́ты и есть ли возмо́жность расти́?", it: "Posso fare una domanda? Qual è l'orario di lavoro e c'è possibilità di crescita?" },
      { s: "Ме́неджер", de: "Пятидне́вка, с девяти́ до шести́. Возмо́жности, коне́чно, есть. Мы свя́жемся с ва́ми в тече́ние неде́ли.", it: "Settimana di cinque giorni, dalle nove alle sei. Le possibilità certo ci sono. La contatteremo entro una settimana." },
    ],
    phrases: [
      { de: "Расскажи́те о себе́.", it: "Mi parli di sé." },
      { de: "Я око́нчил (око́нчила) университе́т в… году́.", it: "Mi sono laureato (laureata) nel…" },
      { de: "У меня́ большо́й о́пыт рабо́ты в…", it: "Ho una grande esperienza di lavoro in…" },
      { de: "Я уме́ю рабо́тать в кома́нде.", it: "So lavorare in squadra." },
      { de: "Мо́жно зада́ть вопро́с?", it: "Posso fare una domanda?" },
      { de: "Мы свя́жемся с ва́ми.", it: "La contatteremo." },
    ],
    pitfalls: [
      { wrong: "Я рабо́тал здесь пять лет (lavoro ancora qui).", right: "Я рабо́таю здесь уже́ пять лет.", why: "Un'azione che continua si dice al presente con уже́." },
      { wrong: "Я рабо́таю как инжене́р.", right: "Я рабо́таю инжене́ром.", why: "«Come» professione: strumentale senza как." },
      { wrong: "Я учу́ ру́сский с трёх лет.", right: "Я учу́ ру́сский три го́да / уже́ три го́да.", why: "с трёх лет = dall'età di tre anni!" },
      { wrong: "Зада́ть вопро́с = «dare» una domanda.", right: "зада́ть вопро́с = fare una domanda.", why: "Collocazione fissa: зада́ть / задава́ть вопро́с." },
    ],
    culture: `
      Nei colloqui russi ci si presenta con nome e cognome; il selezionatore può rivolgersi a te con nome e patronimico se sei russo. Il curriculum si chiama **резюме́** (si legge «rezjumè»).
      La settimana lavorativa standard è di cinque giorni (**пятидне́вка**) e 40 ore; molte aziende offrono la **ДМС** (assicurazione sanitaria privata) come benefit.
    `,
    exercises: [
      { p: "Lavoro qui da tre anni: Я рабо́таю здесь ___ три го́да.", a: ["уже́", "уже"], e: "Azione che continua: presente + уже́." },
      { p: "Lavoro come ingegnere: Я рабо́таю ___", a: ["инжене́ром", "инженером"], e: "Strumentale." },
      { p: "Dirigo un reparto: Я руковожу́ ___", a: ["отде́лом", "отделом"], e: "руководи́ть + strumentale." },
      { p: "Posso fare una domanda? Мо́жно ___ вопро́с?", a: ["зада́ть", "задать"], e: "зада́ть вопро́с." },
      { p: "Mi sono laureato nel 2010: Я око́нчил университе́т в две ты́сячи деся́том ___", a: ["году́", "году"], e: "в + prepositivo: году́." },
      { p: "Voglio usare la mia esperienza per sviluppare i rapporti: …, ___ развива́ть свя́зи.", a: ["что́бы", "чтобы"], e: "Scopo: что́бы + infinito." },
    ],
    words: ["о́пыт", "око́нчить", "руководи́ть", "отде́л", "сотру́дничать", "у́ровень", "кома́нда", "срок", "гра́фик", "резюме́"],
  },
  {
    title: "Un problema con la banca",
    place: "В отделе́нии ба́нка",
    register: "вы con l'impiegato",
    intro: `
      Il bancomat ha trattenuto la tua carta e devi anche capire un addebito che non riconosci. Vai in filiale e spieghi il problema all'impiegato.
      Imparerai a descrivere un problema e a chiedere una soluzione. Grammatica: **verbi di moto con prefisso** (подойти́, зайти́), **discorso indiretto**, **participi passivi** (заблоки́рована, спи́саны), **frasi impersonali**.
    `,
    goals: [
      "Spiegare cosa è successo con il bancomat",
      "Contestare un addebito sconosciuto",
      "Capire la procedura e i tempi",
      "Riferire ciò che ti hanno detto",
    ],
    dialogue: [
      { s: "Сотру́дник", de: "Здра́вствуйте! Чем могу́ помо́чь?", it: "Buongiorno! Come posso aiutarla?" },
      { s: "Ты", you: true, de: "Здра́вствуйте! Банкома́т у вхо́да не верну́л мне ка́рту. Я ввёл ПИН-код, а пото́м на экра́не появи́лась оши́бка.", it: "Buongiorno! Il bancomat all'ingresso non mi ha restituito la carta. Ho inserito il PIN e poi sullo schermo è comparso un errore." },
      { s: "Сотру́дник", de: "Покажи́те, пожа́луйста, па́спорт. Да, ва́ша ка́рта у нас, но она́ заблоки́рована по соображе́ниям безопа́сности.", it: "Mi mostri il passaporto, per favore. Sì, la sua carta è da noi, ma è bloccata per motivi di sicurezza." },
      { s: "Ты", you: true, de: "Почему́? Я ничего́ не наруша́л.", it: "Perché? Non ho fatto niente di irregolare." },
      { s: "Сотру́дник", de: "Систе́ма заме́тила подозри́тельную опера́цию: вчера́ с ва́шего счёта бы́ли спи́саны три ты́сячи рубле́й в интерне́т-магази́не.", it: "Il sistema ha notato un'operazione sospetta: ieri dal suo conto sono stati addebitati tremila rubli in un negozio online." },
      { s: "Ты", you: true, de: "Я ничего́ не покупа́л в интерне́те! Мне ка́жется, э́то моше́нники.", it: "Non ho comprato niente online! Mi sembra che siano truffatori." },
      { s: "Сотру́дник", de: "Тогда́ на́до написа́ть заявле́ние. Запо́лните э́тот бланк, а мы проведём прове́рку. Де́ньги верну́т в тече́ние десяти́ рабо́чих дней.", it: "Allora bisogna fare una richiesta scritta. Compili questo modulo e noi faremo una verifica. I soldi saranno restituiti entro dieci giorni lavorativi." },
      { s: "Ты", you: true, de: "А когда́ я смогу́ получи́ть но́вую ка́рту?", it: "E quando potrò ricevere una carta nuova?" },
      { s: "Сотру́дник", de: "Че́рез пять дней. Мы пришлём СМС, когда́ она́ бу́дет гото́ва. Зайди́те к нам с па́спортом.", it: "Tra cinque giorni. Le manderemo un SMS quando sarà pronta. Passi da noi con il passaporto." },
      { s: "Ты", you: true, de: "Спаси́бо. Зна́чит, мне сказа́ли, что де́ньги верну́т, а ка́рта бу́дет че́рез пять дней.", it: "Grazie. Quindi mi avete detto che i soldi saranno restituiti e la carta sarà pronta tra cinque giorni.", note: "Discorso indiretto: il tempo resta quello del discorso diretto." },
    ],
    phrases: [
      { de: "Чем могу́ помо́чь?", it: "Come posso aiutarla?" },
      { de: "Банкома́т не верну́л ка́рту.", it: "Il bancomat non ha restituito la carta." },
      { de: "Ка́рта заблоки́рована.", it: "La carta è bloccata." },
      { de: "Я не соверша́л э́ту опера́цию.", it: "Non ho effettuato questa operazione." },
      { de: "Запо́лните бланк / заявле́ние.", it: "Compili il modulo / la richiesta." },
      { de: "в тече́ние десяти́ рабо́чих дней", it: "entro dieci giorni lavorativi" },
    ],
    pitfalls: [
      { wrong: "Мой счёт (per «il conto del ristorante»).", right: "счёт = conto bancario e conto da pagare.", why: "È la stessa parola: il contesto decide." },
      { wrong: "Я написа́л заявле́ние (= ho scritto una dichiarazione stampa).", right: "заявле́ние = richiesta o domanda scritta, denuncia.", why: "Nel linguaggio burocratico заявле́ние è la richiesta formale." },
      { wrong: "Де́ньги бу́дут верну́ть.", right: "Де́ньги верну́т.", why: "Il passivo si fa con la 3ª plurale impersonale: верну́т = (li) restituiranno." },
    ],
    culture: `
      In Russia i pagamenti sono quasi tutti digitali: carta, telefono e bonifici istantanei tramite il numero di telefono (**СБП**, il sistema di pagamenti veloci). Le truffe telefoniche sono frequenti: le banche ricordano sempre di non comunicare mai il codice SMS a nessuno.
      Il linguaggio burocratico ama le costruzioni passive e i nomi verbali: **проведе́ние прове́рки**, **возвра́т средств**.
    `,
    exercises: [
      { p: "La carta è bloccata: Ка́рта ___", a: ["заблоки́рована", "заблокирована"], e: "Participio passivo breve, femminile." },
      { p: "Mi sembra che siano truffatori: ___ ка́жется, что э́то моше́нники.", a: ["Мне"], e: "Impersonale con dativo." },
      { p: "Compili il modulo: ___ бланк.", a: ["Запо́лните", "Заполните"], e: "Imperativo di запо́лнить." },
      { p: "Entro dieci giorni: в ___ десяти́ дней", a: ["тече́ние", "течение"], e: "в тече́ние + genitivo." },
      { p: "Passi da noi: ___ к нам.", a: ["Зайди́те", "Зайдите"], e: "за- = fare un salto." },
      { p: "«Ci restituiranno i soldi» →", a: ["Нам верну́т де́ньги."], c: ["Нам верну́т де́ньги.", "Нам бу́дут верну́ть де́ньги.", "Нам вернёт де́ньги."], e: "Impersonale: 3ª plurale senza soggetto.", w: { "Нам бу́дут верну́ть де́ньги.": "бу́дут + perfettivo non esiste.", "Нам вернёт де́ньги.": "Manca il soggetto; per l'impersonale serve la 3ª plurale." } },
    ],
    words: ["банкома́т", "заблоки́ровать", "опера́ция", "списа́ть", "моше́нник", "заявле́ние", "бланк", "прове́рка", "получи́ть", "тече́ние"],
  },
  {
    title: "Discutere di un libro e di un film",
    place: "В кафе́, с подру́гой",
    register: "ты tra amici",
    intro: `
      Con l'amica На́стя parli del romanzo «Il maestro e Margherita» di Bulgakov e del suo adattamento cinematografico. Esprimete opinioni, siete d'accordo e in disaccordo.
      Imparerai a esprimere e motivare un'opinione. Grammatica: **comparativo**, **хотя́ / зато́ / несмотря́ на**, **gerundi**, **кото́рый**, **aspetto in profondità**.
    `,
    goals: [
      "Dire che cosa ne pensi: По-мо́ему…, Мне ка́жется…",
      "Essere d'accordo e in disaccordo con tatto",
      "Confrontare il libro e il film",
      "Raccontare la trama in breve",
    ],
    dialogue: [
      { s: "На́стя", de: "Ты уже́ ви́дел но́вый фильм по «Ма́стеру и Маргари́те»?", it: "Hai già visto il nuovo film tratto dal «Maestro e Margherita»?" },
      { s: "Ты", you: true, de: "Да, ходи́л в суббо́ту. Но снача́ла я прочита́л рома́н, что́бы сравни́ть.", it: "Sì, ci sono andato sabato. Ma prima ho letto il romanzo, per confrontare." },
      { s: "На́стя", de: "И как тебе́? По-мо́ему, фильм получи́лся о́чень уда́чный.", it: "E come ti è sembrato? Secondo me il film è venuto molto bene." },
      { s: "Ты", you: true, de: "Мне понра́вились актёры, осо́бенно Во́ланд. Хотя́ кни́га, коне́чно, глу́бже.", it: "Mi sono piaciuti gli attori, soprattutto Woland. Anche se il libro, ovviamente, è più profondo." },
      { s: "На́стя", de: "Не совсе́м согла́сна. Режиссёр мно́гое измени́л, зато́ сохрани́л дух рома́на.", it: "Non sono del tutto d'accordo. Il regista ha cambiato molto, in compenso ha conservato lo spirito del romanzo." },
      { s: "Ты", you: true, de: "Мо́жет быть. Но мне не хвата́ло иро́нии. Чита́я Булга́кова, я всё вре́мя смея́лся.", it: "Può darsi. Ma mi è mancata l'ironia. Leggendo Bulgakov, ridevo continuamente.", note: "не хвата́ть + genitivo = mancare: мне не хвата́ло иро́нии." },
      { s: "На́стя", de: "А о чём, по-тво́ему, э́тот рома́н?", it: "E di che cosa parla secondo te questo romanzo?" },
      { s: "Ты", you: true, de: "О свобо́де и о стра́хе. Ма́стер, кото́рый написа́л рома́н о Понти́и Пила́те, бои́тся и сжига́ет его́. А Маргари́та спаса́ет его́ любо́вью.", it: "Della libertà e della paura. Il Maestro, che ha scritto un romanzo su Ponzio Pilato, ha paura e lo brucia. E Margherita lo salva con l'amore." },
      { s: "На́стя", de: "«Ру́кописи не горя́т!» Э́то моя́ люби́мая фра́за.", it: "«I manoscritti non bruciano!» È la mia frase preferita." },
      { s: "Ты", you: true, de: "Пра́вда, кни́га сто́ит того́, что́бы её перечита́ть. Мо́жет, в сле́дующий раз обсу́дим Че́хова?", it: "Davvero, il libro vale una rilettura. La prossima volta discutiamo di Čechov?" },
    ],
    phrases: [
      { de: "По-мо́ему, … / Мне ка́жется, …", it: "Secondo me… / Mi sembra che…" },
      { de: "Как тебе́ фильм?", it: "Come ti è sembrato il film?" },
      { de: "Я согла́сен (согла́сна). / Не совсе́м согла́сен.", it: "Sono d'accordo. / Non del tutto d'accordo." },
      { de: "Мо́жет быть, но…", it: "Può darsi, ma…" },
      { de: "Мне не хвата́ло…", it: "Mi è mancato…" },
      { de: "Кни́га сто́ит того́, что́бы её прочита́ть.", it: "Il libro vale la pena di essere letto." },
    ],
    pitfalls: [
      { wrong: "Я ду́маю, что фильм хоро́ший, и я согла́сен с тобо́й (sempre con ду́мать).", right: "По-мо́ему…, Мне ка́жется…, На мой взгляд…", why: "Variare le formule rende il discorso più naturale." },
      { wrong: "Я согла́сен тебя́.", right: "Я согла́сен с тобо́й.", why: "согла́сен с + strumentale." },
      { wrong: "Фильм по рома́не.", right: "Фильм по рома́ну.", why: "по (tratto da) + dativo." },
      { wrong: "Мне не хвата́ет иро́ния.", right: "Мне не хвата́ет иро́нии.", why: "хвата́ть vuole il genitivo." },
    ],
    culture: `
      «**Ма́стер и Маргари́та**» di Michail Bulgakov (scritto negli anni Trenta, pubblicato solo nel 1966-67) è uno dei romanzi più amati in Russia; molte sue frasi sono diventate proverbiali: «Ру́кописи не горя́т», «Никогда́ ничего́ не проси́те».
      I russi leggono e citano molto i classici: Пу́шкин, Толсто́й, Достое́вский, Че́хов. Citare un verso a proposito è sempre apprezzato.
    `,
    exercises: [
      { p: "Secondo me: ___ , фильм хоро́ший.", a: ["По-мо́ему", "По-моему"], e: "по-мо́ему = secondo me." },
      { p: "Sono d'accordo con te: Я согла́сен с ___", a: ["тобо́й", "тобой"], e: "с + strumentale." },
      { p: "Il film tratto dal romanzo: фильм по ___", a: ["рома́ну", "роману"], e: "по + dativo." },
      { p: "Mi è mancata l'ironia: Мне не хвата́ло ___", a: ["иро́нии", "иронии"], e: "хвата́ть + genitivo." },
      { p: "Leggendo Bulgakov: ___ Булга́кова", a: ["Чита́я", "Читая"], e: "Gerundio imperfettivo." },
      { p: "Il libro è più profondo: Кни́га ___", a: ["глу́бже", "глубже"], e: "глубо́кий → глу́бже." },
      { p: "«Ру́кописи не горя́т» significa…", a: ["I manoscritti non bruciano"], c: ["I manoscritti non bruciano", "Le mani non bruciano", "Gli scrittori non mentono"], e: "ру́копись = manoscritto, горе́ть = bruciare.", w: { "Le mani non bruciano": "рука́ è nella parola, ma ру́копись = manoscritto.", "Gli scrittori non mentono": "Nessuna di queste parole è nella frase." } },
    ],
    words: ["рома́н", "актёр", "режиссёр", "сравни́ть", "уда́чный", "глубо́кий", "хвата́ть", "иро́ния", "свобо́да", "ру́копись"],
  },
];
