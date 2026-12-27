// Ситуа́ции A1.

export default [
  {
    title: "In un caffè a Mosca",
    place: "В кафе́, в Москве́",
    register: "вы con il cameriere",
    intro: `
      Sei in un caffè vicino all'Arbat. Ordini da bere e da mangiare, chiedi il conto e paghi con la carta.
      Imparerai a salutare, ordinare e pagare. Grammatica: **я хочу́ / я бы хоте́л**, **мо́жно…?**, **accusativo** (ча́шку ко́фе), **numeri**.
    `,
    goals: [
      "Salutare e farsi capire: Здра́вствуйте! Мо́жно меню́?",
      "Ordinare: Мне, пожа́луйста… / Я бы хоте́л…",
      "Chiedere il conto e pagare con la carta",
      "Ringraziare e congedarsi",
    ],
    dialogue: [
      { s: "Официа́нт", de: "Здра́вствуйте! Что вы бу́дете?", it: "Buongiorno! Che cosa prende?", note: "«Что вы бу́дете?» = che cosa prende? (lett. «che cosa sarà?»)." },
      { s: "Ты", you: true, de: "Здра́вствуйте! Мо́жно меню́, пожа́луйста?", it: "Buongiorno! Posso avere il menù, per favore?" },
      { s: "Официа́нт", de: "Вот, пожа́луйста.", it: "Ecco a lei." },
      { s: "Ты", you: true, de: "Мне, пожа́луйста, капучи́но и блины́ с варе́ньем.", it: "Per me, per favore, un cappuccino e dei blinì con la marmellata.", note: "«Мне…» (a me) è il modo più semplice di ordinare." },
      { s: "Официа́нт", de: "Капучи́но большо́й и́ли ма́ленький?", it: "Il cappuccino grande o piccolo?" },
      { s: "Ты", you: true, de: "Ма́ленький. И ещё стака́н воды́, пожа́луйста.", it: "Piccolo. E anche un bicchiere d'acqua, per favore." },
      { s: "Официа́нт", de: "Хорошо́. Что́-нибудь ещё?", it: "Bene. Qualcos'altro?" },
      { s: "Ты", you: true, de: "Нет, спаси́бо. Э́то всё.", it: "No, grazie. È tutto." },
      { s: "Ты", you: true, de: "Извини́те! Счёт, пожа́луйста. Мо́жно ка́ртой?", it: "Scusi! Il conto, per favore. Posso pagare con la carta?" },
      { s: "Официа́нт", de: "Коне́чно. С вас пятьсо́т со́рок рубле́й.", it: "Certo. Sono cinquecentoquaranta rubli.", note: "«С вас…» = lei deve… (il totale)." },
      { s: "Ты", you: true, de: "Спаси́бо, всё бы́ло о́чень вку́сно! До свида́ния!", it: "Grazie, era tutto buonissimo! Arrivederci!" },
    ],
    phrases: [
      { de: "Здра́вствуйте! / До свида́ния!", it: "Buongiorno! / Arrivederci!" },
      { de: "Мо́жно меню́, пожа́луйста?", it: "Posso avere il menù, per favore?" },
      { de: "Мне, пожа́луйста, …", it: "Per me, per favore, …" },
      { de: "Я бы хоте́л (хоте́ла) …", it: "Vorrei…" },
      { de: "Счёт, пожа́луйста.", it: "Il conto, per favore." },
      { de: "Мо́жно ка́ртой? / Нали́чными.", it: "Posso pagare con la carta? / In contanti." },
      { de: "Всё бы́ло о́чень вку́сно!", it: "Era tutto buonissimo!" },
    ],
    pitfalls: [
      { wrong: "«Пожа́луйста» solo come «prego».", right: "Пожа́луйста = per favore, prego, ecco a lei.", why: "È la parola jolly della cortesia: si usa in tutti e tre i casi." },
      { wrong: "Я хочу́ счёт!", right: "Счёт, пожа́луйста.", why: "«Я хочу́» suona brusco: si usa la formula con пожа́луйста." },
      { wrong: "Стака́н вода́.", right: "Стака́н воды́.", why: "Dopo una quantità ci vuole il genitivo: воды́." },
      { wrong: "Leggere «Здравствуйте» con tutte le lettere.", right: "«Здра́ствуйте» (la prima в non si pronuncia).", why: "Nella pronuncia la prima в cade." },
    ],
    culture: `
      Nei caffè russi si paga quasi sempre con la carta o con il telefono; la mancia (**чаевы́е**) del 10% è gradita ma non obbligatoria. I **блины́** (crespelle) si mangiano con panna acida (**смета́на**), marmellata (**варе́нье**) o caviale.
      **Здра́вствуйте** è il saluto formale a qualsiasi ora; tra amici si dice **Приве́т!**
    `,
    exercises: [
      { p: "Il conto, per favore: ___ , пожа́луйста.", a: ["Счёт", "Счет"], e: "счёт = conto." },
      { p: "Posso pagare con la carta? Мо́жно ___ ?", a: ["ка́ртой", "картой"], e: "ка́ртой = con la carta (strumentale)." },
      { p: "Per me un tè: ___ чай, пожа́луйста.", a: ["Мне"], e: "Мне… = a me, per me." },
      { p: "Il cameriere dice «С вас пятьсо́т рубле́й». Che cosa significa?", a: ["Lei deve 500 rubli"], c: ["Lei deve 500 rubli", "Le do 500 rubli", "Ha 500 rubli?"], e: "С вас… = il totale da pagare.", w: { "Le do 500 rubli": "Sarebbe il resto.", "Ha 500 rubli?": "Sarebbe una domanda: «У вас есть…?»" } },
      { p: "Un bicchiere d'acqua: стака́н ___", a: ["воды́", "воды"], e: "Genitivo dopo una quantità." },
      { p: "Buongiorno (formale): ___ !", a: ["Здра́вствуйте", "Здравствуйте"], e: "Здра́вствуйте." },
    ],
    words: ["кафе́", "меню́", "пожа́луйста", "блин", "варе́нье", "стака́н", "вода́", "счёт", "ка́рта", "вку́сно"],
  },
  {
    title: "Presentarsi al primo giorno di corso",
    place: "На ку́рсах ру́сского языка́, в Москве́",
    register: "ты tra studenti, вы con l'insegnante",
    intro: `
      Primo giorno al corso di russo. L'insegnante, О́льга Ива́новна, chiede a tutti di presentarsi; poi conosci Ке́вин, un compagno americano.
      Imparerai a dire nome, provenienza, lavoro e lingue. Grammatica: **меня́ зову́т**, **я из + genitivo**, **prepositivo** (живу́ в…), **presente**, **по-ру́сски**.
    `,
    goals: [
      "Presentarti: Меня́ зову́т…, Я из Ита́лии",
      "Dire dove vivi e che lavoro fai",
      "Dire quali lingue parli",
      "Fare domande a un compagno",
    ],
    dialogue: [
      { s: "Преподава́тель", de: "До́брое у́тро! Меня́ зову́т О́льга Ива́новна. Я ваш преподава́тель. А как вас зову́т?", it: "Buongiorno! Mi chiamo Ol'ga Ivanovna. Sono la vostra insegnante. E lei come si chiama?", note: "Con gli insegnanti si usa nome + patronimico: О́льга Ива́новна." },
      { s: "Ты", you: true, de: "Меня́ зову́т Роберто. Я из Ита́лии, из Мила́на.", it: "Mi chiamo Roberto. Sono italiano, di Milano.", note: "из + genitivo: из Ита́лии, из Мила́на." },
      { s: "Преподава́тель", de: "О́чень прия́тно! Где вы живёте в Москве́?", it: "Molto piacere! Dove vive a Mosca?" },
      { s: "Ты", you: true, de: "Я живу́ в це́нтре, недалеко́ от метро́ «Арба́тская».", it: "Vivo in centro, non lontano dalla metro «Arbatskaja»." },
      { s: "Преподава́тель", de: "А кем вы рабо́таете?", it: "E che lavoro fa?", note: "«Кем вы рабо́таете?» = che lavoro fa? (lett. «come chi lavora?»)." },
      { s: "Ты", you: true, de: "Я инжене́р. Я рабо́таю в италья́нской компа́нии.", it: "Sono ingegnere. Lavoro in un'azienda italiana." },
      { s: "Ке́вин", de: "Приве́т! Я Ке́вин, я из Аме́рики. Ты давно́ у́чишь ру́сский?", it: "Ciao! Sono Kevin, sono americano. Studi russo da tanto?" },
      { s: "Ты", you: true, de: "Нет, то́лько три ме́сяца. Я говорю́ по-англи́йски и немно́го по-неме́цки. А ты?", it: "No, solo da tre mesi. Parlo inglese e un po' di tedesco. E tu?" },
      { s: "Ке́вин", de: "Я говорю́ по-испа́нски. Ру́сский язы́к о́чень тру́дный, но интере́сный!", it: "Io parlo spagnolo. Il russo è molto difficile, ma interessante!" },
      { s: "Ты", you: true, de: "Согла́сен! Дава́й вме́сте де́лать дома́шнее зада́ние?", it: "D'accordo! Facciamo insieme i compiti?", note: "«Дава́й…» = dai, facciamo…" },
      { s: "Ке́вин", de: "Дава́й! Отли́чная иде́я.", it: "Dai! Ottima idea." },
    ],
    phrases: [
      { de: "Меня́ зову́т… / Как вас (тебя́) зову́т?", it: "Mi chiamo… / Come si chiama (ti chiami)?" },
      { de: "О́чень прия́тно!", it: "Molto piacere!" },
      { de: "Я из Ита́лии, из Мила́на.", it: "Sono italiano, di Milano (vengo dall'Italia)." },
      { de: "Я живу́ в це́нтре.", it: "Vivo in centro." },
      { de: "Кем вы рабо́таете? — Я инжене́р.", it: "Che lavoro fa? — Sono ingegnere." },
      { de: "Я говорю́ по-ру́сски / по-англи́йски.", it: "Parlo russo / inglese." },
      { de: "Дава́й…!", it: "Dai, facciamo…!" },
    ],
    pitfalls: [
      { wrong: "Я есть Роберто.", right: "Меня́ зову́т Роберто. / Я Роберто.", why: "Al presente il verbo «essere» non si usa." },
      { wrong: "Я из Ита́лия.", right: "Я из Ита́лии.", why: "из vuole il genitivo." },
      { wrong: "Я говорю́ ру́сский.", right: "Я говорю́ по-ру́сски.", why: "Con говори́ть si usa l'avverbio по-ру́сски." },
      { wrong: "Я рабо́таю как инжене́р.", right: "Я рабо́таю инжене́ром. / Я инжене́р.", why: "Con рабо́тать la professione va allo strumentale (A2)." },
    ],
    culture: `
      Ogni russo ha un **nome**, un **patronimico** (il nome del padre + -ович / -овна) e un cognome: О́льга Ива́новна Петро́ва. Nome + patronimico è il modo cortese di rivolgersi a insegnanti, colleghi più anziani e superiori.
      I diminutivi sono ovunque: Алекса́ндр → Са́ша, Мари́я → Ма́ша, Дми́трий → Ди́ма. Usarli significa dare del tu.
    `,
    exercises: [
      { p: "Mi chiamo Roberto: ___ зову́т Роберто.", a: ["Меня́", "Меня"], e: "Меня́ зову́т." },
      { p: "Sono dell'Italia: Я из ___ .", a: ["Ита́лии", "Италии"], e: "из + genitivo." },
      { p: "Parlo inglese: Я говорю́ ___ .", a: ["по-англи́йски", "по-английски"], e: "по-англи́йски." },
      { p: "Che lavoro fa? ___ вы рабо́таете?", a: ["Кем"], e: "Кем вы рабо́таете?" },
      { p: "Molto piacere: О́чень ___ !", a: ["прия́тно", "приятно"], e: "О́чень прия́тно." },
      { p: "«О́льга Ива́новна»: Ива́новна è…", a: ["il patronimico"], c: ["il patronimico", "il cognome", "un soprannome"], e: "Patronimico: figlia di Ivan.", w: { "il cognome": "Il cognome viene dopo (Петро́ва).", "un soprannome": "È parte ufficiale del nome." } },
    ],
    words: ["звать", "прия́тно", "из", "жить", "центр", "рабо́тать", "инжене́р", "говори́ть", "язы́к", "дава́й"],
  },
  {
    title: "In metropolitana a Mosca",
    place: "В моско́вском метро́",
    register: "вы con gli sconosciuti",
    intro: `
      Devi andare dalla stazione «Пло́щадь Револю́ции» al Parco Gor'kij. Chiedi a un passante come arrivarci, compri un biglietto e capisci gli annunci.
      Imparerai a chiedere indicazioni, a capire i cambi e gli annunci. Grammatica: **где / куда́**, **на + prepositivo** (на ста́нции), **на + accusativo** (на Кольцеву́ю ли́нию), **numeri**.
    `,
    goals: [
      "Fermare qualcuno: Извини́те, вы не подска́жете…?",
      "Chiedere come arrivare: Как дое́хать до…?",
      "Capire i cambi: переса́дка, ли́ния, остано́вка",
      "Capire l'annuncio: «Осторо́жно, две́ри закрыва́ются!»",
    ],
    dialogue: [
      { s: "Ты", you: true, de: "Извини́те, вы не подска́жете, как дое́хать до па́рка Го́рького?", it: "Mi scusi, saprebbe dirmi come arrivare al parco Gor'kij?", note: "«Вы не подска́жете…?» è il modo più cortese di chiedere un'informazione." },
      { s: "Прохо́жий", de: "Коне́чно. Сади́тесь на кра́сную ли́нию, пото́м переса́дка на Кольцеву́ю.", it: "Certo. Prenda la linea rossa, poi cambio sulla linea Circolare." },
      { s: "Ты", you: true, de: "Где на́до де́лать переса́дку?", it: "Dove bisogna cambiare?" },
      { s: "Прохо́жий", de: "На ста́нции «Парк культу́ры». Пото́м одна́ остано́вка — «Октя́брьская». Э́то о́чень бли́зко.", it: "Alla stazione «Park kul'tury». Poi una fermata: «Oktjabr'skaja». È molto vicino." },
      { s: "Ты", you: true, de: "Спаси́бо большо́е! А где мо́жно купи́ть биле́т?", it: "Grazie mille! E dove si può comprare il biglietto?" },
      { s: "Прохо́жий", de: "В ка́ссе, вон там. Но мо́жно и ка́ртой на турнике́те.", it: "Alla cassa, laggiù. Ma si può pagare anche con la carta al tornello." },
      { s: "Ты", you: true, de: "Здра́вствуйте! Оди́н биле́т, пожа́луйста. Ско́лько сто́ит?", it: "Buongiorno! Un biglietto, per favore. Quanto costa?" },
      { s: "Касси́р", de: "Девяно́сто рубле́й.", it: "Novanta rubli." },
      { s: "Объявле́ние", de: "Осторо́жно, две́ри закрыва́ются! Сле́дующая ста́нция — «Октя́брьская».", it: "Attenzione, le porte si chiudono! Prossima stazione: «Oktjabr'skaja»." },
      { s: "Ты", you: true, de: "Извини́те, вы сейча́с выхо́дите?", it: "Scusi, scende adesso?", note: "Formula classica per farsi strada verso l'uscita." },
      { s: "Пассажи́р", de: "Нет, проходи́те, пожа́луйста.", it: "No, passi pure." },
    ],
    phrases: [
      { de: "Извини́те, вы не подска́жете…?", it: "Mi scusi, saprebbe dirmi…?" },
      { de: "Как дое́хать до…?", it: "Come si arriva a…? (con un mezzo)" },
      { de: "переса́дка на… / ли́ния / ста́нция", it: "cambio su… / linea / stazione" },
      { de: "одна́ остано́вка / две остано́вки", it: "una fermata / due fermate" },
      { de: "Э́то далеко́? — Нет, бли́зко.", it: "È lontano? — No, è vicino." },
      { de: "Осторо́жно, две́ри закрыва́ются!", it: "Attenzione, le porte si chiudono!" },
      { de: "Вы сейча́с выхо́дите?", it: "Scende adesso?" },
    ],
    pitfalls: [
      { wrong: "Где я иду́ в парк?", right: "Как дое́хать до па́рка?", why: "Per chiedere la strada si usa «как дое́хать / дойти́ до + genitivo»." },
      { wrong: "На ста́нция «Парк культу́ры».", right: "На ста́нции «Парк культу́ры».", why: "Stato in luogo: на + prepositivo (-ия → -ии)." },
      { wrong: "Де́вяносто рубле́й (accento sulla prima).", right: "Девяно́сто рубле́й.", why: "L'accento è sulla terza sillaba: девяно́сто." },
      { wrong: "Leggere «метро́» con la o finale chiusa e piena.", right: "«Mietrò», accento sulla o finale.", why: "метро́ ha l'accento sull'ultima sillaba." },
    ],
    culture: `
      La metropolitana di Mosca è famosa per le sue **stazioni-palazzo** (Комсомо́льская, Маяко́вская, Пло́щадь Револю́ции con le statue di bronzo). Le linee hanno numero e colore; la **Кольцева́я** (circolare, marrone) collega tutte le altre.
      Negli annunci la voce **maschile** indica i treni verso il centro, quella **femminile** i treni verso la periferia; sulla linea circolare cambia con il senso di marcia.
    `,
    exercises: [
      { p: "Come si arriva al parco? Как ___ до па́рка?", a: ["дое́хать", "доехать"], e: "дое́хать до + genitivo." },
      { p: "Cambio: ___", a: ["переса́дка", "пересадка"], e: "переса́дка." },
      { p: "Alla stazione: на ___ (ста́нция)", a: ["ста́нции", "станции"], e: "Prepositivo: -ии." },
      { p: "Senti «Осторо́жно, две́ри закрыва́ются!». Che cosa significa?", a: ["Attenzione, le porte si chiudono!"], c: ["Attenzione, le porte si chiudono!", "Attenzione, il treno è in ritardo!", "Prossima fermata!"], e: "Annuncio classico del metrò.", w: { "Attenzione, il treno è in ritardo!": "Ritardo si dice «опа́здывает».", "Prossima fermata!": "Sarebbe «Сле́дующая ста́нция»." } },
      { p: "Una fermata: одна́ ___", a: ["остано́вка", "остановка"], e: "остано́вка." },
      { p: "È vicino: Э́то ___ .", a: ["бли́зко", "близко"], e: "бли́зко = vicino." },
    ],
    words: ["метро́", "ли́ния", "переса́дка", "ста́нция", "остано́вка", "биле́т", "ка́сса", "дое́хать", "бли́зко", "выходи́ть"],
  },
];
