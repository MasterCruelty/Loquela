// Ситуа́ции A2.

export default [
  {
    title: "Al mercato e al supermercato",
    place: "На ры́нке, в Петербу́рге",
    register: "вы con la venditrice",
    intro: `
      Sabato mattina al mercato coperto. Compri frutta, verdura e formaggio fresco (**творо́г**), chiedi i prezzi e le quantità.
      Imparerai a chiedere quanto costa, a indicare le quantità e a dire che cosa non c'è. Grammatica: **genitivo** dopo quantità e нет, **numeri con рубль**, **кило́ / грамм**.
    `,
    goals: [
      "Chiedere il prezzo: Ско́лько сто́ит? Почём…?",
      "Indicare quantità: килогра́мм помидо́ров, две́сти гра́ммов сы́ра",
      "Assaggiare e scegliere: Мо́жно попро́бовать?",
      "Pagare e chiedere un sacchetto",
    ],
    dialogue: [
      { s: "Продавщи́ца", de: "До́брое у́тро! Что вам?", it: "Buongiorno! Che cosa le do?", note: "«Что вам?» = che cosa desidera? (lett. «che cosa a voi?»)." },
      { s: "Ты", you: true, de: "До́брое у́тро! Ско́лько сто́ят помидо́ры?", it: "Buongiorno! Quanto costano i pomodori?" },
      { s: "Продавщи́ца", de: "Две́сти рубле́й килогра́мм. Они́ о́чень сла́дкие.", it: "Duecento rubli al chilo. Sono molto dolci." },
      { s: "Ты", you: true, de: "Да́йте, пожа́луйста, килогра́мм помидо́ров и полкило́ огурцо́в.", it: "Mi dia, per favore, un chilo di pomodori e mezzo chilo di cetrioli.", note: "Dopo una quantità il genitivo plurale: помидо́ров, огурцо́в." },
      { s: "Продавщи́ца", de: "Ещё что́-нибудь?", it: "Qualcos'altro?" },
      { s: "Ты", you: true, de: "А творо́г у вас есть?", it: "E ha della ricotta (tvorog)?" },
      { s: "Продавщи́ца", de: "Творога́, к сожале́нию, сего́дня нет. Есть сыр. Хоти́те попро́бовать?", it: "Il tvorog purtroppo oggi non c'è. C'è il formaggio. Vuole assaggiare?", note: "нет + genitivo: творога́." },
      { s: "Ты", you: true, de: "Да, спаси́бо. О́чень вку́сный! Две́сти гра́ммов, пожа́луйста.", it: "Sì, grazie. Buonissimo! Duecento grammi, per favore." },
      { s: "Продавщи́ца", de: "Всё вме́сте шестьсо́т пятьдеся́т рубле́й. Паке́т ну́жен?", it: "In tutto seicentocinquanta rubli. Le serve un sacchetto?" },
      { s: "Ты", you: true, de: "Нет, спаси́бо, у меня́ есть су́мка. Мо́жно ка́ртой?", it: "No, grazie, ho la borsa. Posso pagare con la carta?" },
      { s: "Продавщи́ца", de: "Мо́жно. Приходи́те ещё!", it: "Sì. Torni ancora!" },
    ],
    phrases: [
      { de: "Ско́лько сто́ит / сто́ят…?", it: "Quanto costa / costano…?" },
      { de: "Почём помидо́ры?", it: "A quanto sono i pomodori? (colloquiale)" },
      { de: "Да́йте, пожа́луйста, килогра́мм…", it: "Mi dia, per favore, un chilo di…" },
      { de: "Мо́жно попро́бовать?", it: "Posso assaggiare?" },
      { de: "…, к сожале́нию, нет.", it: "…purtroppo non c'è." },
      { de: "Всё вме́сте…", it: "In tutto…" },
    ],
    pitfalls: [
      { wrong: "Килогра́мм помидо́ры.", right: "Килогра́мм помидо́ров.", why: "Dopo una quantità ci vuole il genitivo plurale." },
      { wrong: "Сто́ит помидо́ры?", right: "Ско́лько сто́ят помидо́ры?", why: "Il verbo concorda con il soggetto plurale: сто́ят." },
      { wrong: "Нет творо́г.", right: "Нет творога́.", why: "нет vuole il genitivo." },
      { wrong: "Две́сти грамм сы́р.", right: "Две́сти гра́ммов сы́ра.", why: "Nel parlato si sente «грамм», ma sia l'unità sia il prodotto vanno al genitivo." },
    ],
    culture: `
      Nei mercati russi (**ры́нок**) è normale assaggiare prima di comprare, soprattutto formaggi, miele (**мёд**) e frutta. Il **творо́г** è un formaggio fresco simile alla ricotta, base di molti dolci (сы́рники).
      Nei supermercati il sacchetto (**паке́т**) si paga; la cassiera chiede «Паке́т ну́жен?».
    `,
    exercises: [
      { p: "Quanto costano le mele? Ско́лько ___ я́блоки?", a: ["сто́ят", "стоят"], e: "Plurale: сто́ят." },
      { p: "Un chilo di pomodori: килогра́мм ___", a: ["помидо́ров", "помидоров"], e: "Genitivo plurale: -ов." },
      { p: "Posso assaggiare? Мо́жно ___ ?", a: ["попро́бовать", "попробовать"], e: "попро́бовать = assaggiare, provare." },
      { p: "Non c'è il formaggio: Сы́ра ___", a: ["нет"], e: "Genitivo + нет." },
      { p: "Mi dia (Lei): ___ , пожа́луйста…", a: ["Да́йте", "Дайте"], e: "Imperativo di дать: да́йте." },
      { p: "La venditrice chiede «Паке́т ну́жен?». Che cosa vuole sapere?", a: ["Se ti serve un sacchetto"], c: ["Se ti serve un sacchetto", "Se hai il resto", "Se vuoi assaggiare"], e: "паке́т = sacchetto, ну́жен = serve.", w: { "Se hai il resto": "Sarebbe «Без сда́чи?».", "Se vuoi assaggiare": "Sarebbe «Хоти́те попро́бовать?»." } },
    ],
    words: ["ры́нок", "помидо́р", "огуре́ц", "творо́г", "килогра́мм", "грамм", "паке́т", "попро́бовать", "сла́дкий", "к сожале́нию"],
  },
  {
    title: "Dal medico",
    place: "В поликли́нике",
    register: "вы con la dottoressa",
    intro: `
      Da due giorni hai mal di gola e la febbre. Vai al poliambulatorio (**поликли́ника**) e spieghi i sintomi alla dottoressa.
      Imparerai a dire che cosa ti fa male e da quando, e a capire i consigli. Grammatica: **у меня́ боли́т…**, **dativo** (мне пло́хо, вам на́до…), **imperativo**, **genitivo** (до́ма, без…).
    `,
    goals: [
      "Dire che cosa ti fa male: У меня́ боли́т го́рло",
      "Descrivere i sintomi e da quando li hai",
      "Capire le istruzioni del medico",
      "Chiedere della farmacia e delle medicine",
    ],
    dialogue: [
      { s: "Врач", de: "Здра́вствуйте! Сади́тесь. На что жа́луетесь?", it: "Buongiorno! Si sieda. Che disturbi ha?", note: "«На что жа́луетесь?» è la domanda tipica del medico (lett. «di che cosa si lamenta?»)." },
      { s: "Ты", you: true, de: "У меня́ боли́т го́рло и голова́. И температу́ра.", it: "Mi fa male la gola e la testa. E ho la febbre." },
      { s: "Врач", de: "Кака́я температу́ра? И как давно́?", it: "Quanta febbre? E da quanto tempo?" },
      { s: "Ты", you: true, de: "Три́дцать во́семь. Уже́ два дня.", it: "Trentotto. Già da due giorni." },
      { s: "Врач", de: "Откро́йте рот, скажи́те «а-а». Так… Ка́шель есть?", it: "Apra la bocca, dica «aa». Ecco… Ha la tosse?" },
      { s: "Ты", you: true, de: "Да, немно́го ка́шляю, осо́бенно но́чью.", it: "Sì, tossisco un po', soprattutto di notte." },
      { s: "Врач", de: "Э́то просту́да. Вам на́до лежа́ть три дня и пить мно́го тёплого ча́я.", it: "È un raffreddore. Deve stare a letto tre giorni e bere molto tè caldo." },
      { s: "Ты", you: true, de: "А лека́рства нужны́?", it: "E servono medicine?" },
      { s: "Врач", de: "Вот реце́пт. Принима́йте э́ти табле́тки два ра́за в день по́сле еды́.", it: "Ecco la ricetta. Prenda queste compresse due volte al giorno dopo i pasti." },
      { s: "Ты", you: true, de: "Спаси́бо, до́ктор! Где здесь ближа́йшая апте́ка?", it: "Grazie, dottoressa! Dov'è la farmacia più vicina?" },
      { s: "Врач", de: "На пе́рвом этаже́. Выздора́вливайте!", it: "Al pianterreno. Guarisca presto!", note: "Il pianterreno in Russia è il «primo piano»: пе́рвый эта́ж." },
    ],
    phrases: [
      { de: "У меня́ боли́т голова́ / го́рло / живо́т.", it: "Mi fa male la testa / la gola / la pancia." },
      { de: "У меня́ боля́т зу́бы.", it: "Mi fanno male i denti." },
      { de: "У меня́ температу́ра.", it: "Ho la febbre." },
      { de: "Мне пло́хо.", it: "Sto male." },
      { de: "Принима́йте два ра́за в день.", it: "Prenda due volte al giorno." },
      { de: "Выздора́вливайте!", it: "Guarisci presto! / Guarisca presto!" },
    ],
    pitfalls: [
      { wrong: "Я име́ю температу́ру.", right: "У меня́ температу́ра.", why: "«Avere» si rende con у меня́ (есть); и́меть non si usa per sintomi." },
      { wrong: "У меня́ боли́т зу́бы.", right: "У меня́ боля́т зу́бы.", why: "Il verbo concorda: soggetto plurale → боля́т." },
      { wrong: "Я пло́хо (per «sto male»).", right: "Мне пло́хо.", why: "Lo stato fisico è impersonale con il dativo." },
      { wrong: "На второ́м этаже́ = al primo piano.", right: "пе́рвый эта́ж = pianterreno.", why: "In Russia si conta dal pianterreno: il nostro primo piano è il второ́й эта́ж." },
    ],
    culture: `
      In Russia per le malattie comuni si va alla **поликли́ника** del quartiere; il medico di base si chiama **терапе́вт**. Per giustificare l'assenza dal lavoro serve il **больни́чный** (certificato di malattia).
      Rimedi di casa molto amati: tè con miele e limone, **мёд**, aglio, e i famosi **горчи́чники** (impacchi di senape).
    `,
    exercises: [
      { p: "Mi fa male la testa: У меня́ ___ голова́.", a: ["боли́т", "болит"], e: "Singolare: боли́т." },
      { p: "Mi fanno male i denti: У меня́ ___ зу́бы.", a: ["боля́т", "болят"], e: "Plurale: боля́т." },
      { p: "Deve stare a letto: Вам ___ лежа́ть.", a: ["на́до", "надо"], e: "Dativo + на́до + infinito." },
      { p: "Due volte al giorno: два ___ в день", a: ["ра́за", "раза"], e: "Dopo два: genitivo singolare (ра́за)." },
      { p: "Apra la bocca: ___ рот.", a: ["Откро́йте", "Откройте"], e: "Imperativo di откры́ть." },
      { p: "Sto male: ___ пло́хо.", a: ["Мне"], e: "Dativo." },
      { p: "Che cosa vuol dire «Выздора́вливайте!»?", a: ["Guarisca presto!"], c: ["Guarisca presto!", "Si sieda!", "Si spogli!"], e: "Augurio di guarigione.", w: { "Si sieda!": "Sarebbe «Сади́тесь!».", "Si spogli!": "Sarebbe «Раздева́йтесь!»." } },
    ],
    words: ["поликли́ника", "го́рло", "температу́ра", "ка́шель", "просту́да", "лека́рство", "реце́пт", "табле́тка", "боле́ть", "выздора́вливать"],
  },
  {
    title: "Alla stazione: un biglietto per San Pietroburgo",
    place: "На Ленингра́дском вокза́ле, в Москве́",
    register: "вы alla cassa e in treno",
    intro: `
      Vuoi andare da Mosca a San Pietroburgo con il treno veloce **«Сапса́н»**. Compri il biglietto alla cassa, cerchi il binario e trovi il tuo posto.
      Imparerai a chiedere orari, prezzi e posti. Grammatica: **verbi di moto** (е́хать, отправля́ться, прибыва́ть), **futuro**, **ora e date**, **genitivo** (до, из, с).
    `,
    goals: [
      "Comprare un biglietto: оди́н биле́т до Петербу́рга",
      "Chiedere partenza, arrivo e binario",
      "Capire gli annunci della stazione",
      "Trovare il proprio posto in treno",
    ],
    dialogue: [
      { s: "Ты", you: true, de: "Здра́вствуйте! Мне ну́жен оди́н биле́т до Петербу́рга на за́втра.", it: "Buongiorno! Mi serve un biglietto per San Pietroburgo per domani.", note: "до + genitivo = fino a, per (destinazione)." },
      { s: "Касси́р", de: "На како́й по́езд? Есть «Сапса́н» в семь три́дцать и в де́сять со́рок.", it: "Per quale treno? C'è il Sapsan alle sette e trenta e alle dieci e quaranta." },
      { s: "Ты", you: true, de: "В де́сять со́рок, пожа́луйста. Когда́ он прибыва́ет?", it: "Alle dieci e quaranta, per favore. Quando arriva?" },
      { s: "Касси́р", de: "В четы́рнадцать пятна́дцать. Вам ваго́н эконо́м и́ли би́знес?", it: "Alle quattordici e quindici. Vuole la carrozza economy o business?" },
      { s: "Ты", you: true, de: "Эконо́м. И ме́сто у окна́, е́сли мо́жно.", it: "Economy. E un posto vicino al finestrino, se possibile." },
      { s: "Касси́р", de: "Ваш па́спорт, пожа́луйста… Ваго́н пя́тый, ме́сто два́дцать два. Три ты́сячи пятьсо́т рубле́й.", it: "Il suo passaporto, per favore… Carrozza cinque, posto ventidue. Tremilacinquecento rubli.", note: "In Russia il biglietto del treno è nominativo: serve il documento." },
      { s: "Ты", you: true, de: "Спаси́бо. С како́й платфо́рмы отправля́ется по́езд?", it: "Grazie. Da quale binario parte il treno?" },
      { s: "Касси́р", de: "Смотри́те на табло́. Платфо́рму объявля́ют за полчаса́.", it: "Guardi il tabellone. Il binario lo annunciano mezz'ora prima." },
      { s: "Объявле́ние", de: "Внима́ние! Скоростно́й по́езд «Сапса́н» Москва́ — Санкт-Петербу́рг отправля́ется с тре́тьей платфо́рмы.", it: "Attenzione! Il treno veloce Sapsan Mosca–San Pietroburgo parte dal binario tre." },
      { s: "Ты", you: true, de: "Извини́те, э́то пя́тый ваго́н? Ка́жется, вы сиди́те на моём ме́сте.", it: "Scusi, è la carrozza cinque? Mi sembra che lei sia seduto al mio posto." },
      { s: "Пассажи́р", de: "Ой, извини́те! У меня́ шесто́й ваго́н.", it: "Oh, mi scusi! Io ho la carrozza sei." },
    ],
    phrases: [
      { de: "Оди́н биле́т до… на за́втра.", it: "Un biglietto per… per domani." },
      { de: "Когда́ отправля́ется / прибыва́ет по́езд?", it: "Quando parte / arriva il treno?" },
      { de: "С како́й платфо́рмы?", it: "Da quale binario?" },
      { de: "Ме́сто у окна́ / у прохо́да.", it: "Posto finestrino / corridoio." },
      { de: "Вы сиди́те на моём ме́сте.", it: "Lei è seduto al mio posto." },
      { de: "Внима́ние!", it: "Attenzione!" },
    ],
    pitfalls: [
      { wrong: "Биле́т в Петербу́рг (alla cassa).", right: "Биле́т до Петербу́рга.", why: "Per la destinazione di un biglietto si usa до + genitivo." },
      { wrong: "Я иду́ в Петербу́рг.", right: "Я е́ду в Петербу́рг.", why: "In treno si «va con un mezzo»: е́хать." },
      { wrong: "В де́сять со́рок часо́в.", right: "В де́сять со́рок.", why: "Con ore e minuti la parola час si omette." },
      { wrong: "Перро́н = binario.", right: "Платфо́рма (marciapiede), путь (binario).", why: "Gli annunci danno sia la платфо́рма sia il путь." },
    ],
    culture: `
      Il **Сапса́н** collega Mosca e San Pietroburgo in circa quattro ore. Per i viaggi lunghi i russi amano ancora i treni notturni con le cuccette: **плацка́рт** (vagone aperto), **купе́** (scompartimento da quattro), **СВ** (da due).
      A Mosca ci sono nove stazioni ferroviarie, ognuna dedicata a una direzione: per San Pietroburgo si parte dal **Ленингра́дский вокза́л**.
    `,
    exercises: [
      { p: "Un biglietto per Kazan: биле́т ___ Каза́ни", a: ["до"], e: "до + genitivo." },
      { p: "Quando parte il treno? Когда́ ___ по́езд?", a: ["отправля́ется", "отправляется"], e: "отправля́ться = partire (mezzi)." },
      { p: "Da quale binario? С како́й ___ ?", a: ["платфо́рмы", "платформы"], e: "с + genitivo." },
      { p: "Posto vicino al finestrino: ме́сто у ___", a: ["окна́", "окна"], e: "у + genitivo." },
      { p: "Vado a San Pietroburgo in treno: Я ___ в Петербу́рг.", a: ["е́ду", "еду"], e: "Con un mezzo, una direzione: е́хать." },
      { p: "Annuncio: «Внима́ние!» significa…", a: ["Attenzione!"], c: ["Attenzione!", "Benvenuti!", "In ritardo!"], e: "внима́ние = attenzione.", w: { "Benvenuti!": "Sarebbe «Добро́ пожа́ловать!».", "In ritardo!": "Sarebbe «опа́здывает»." } },
    ],
    words: ["касси́р", "ваго́н", "платфо́рма", "табло́", "па́спорт", "отправля́ться", "прибыва́ть", "внима́ние", "пассажи́р", "сиде́ть"],
  },
  {
    title: "A cena da amici russi",
    place: "В гостя́х, у друзе́й",
    register: "ты tra amici",
    intro: `
      Gli amici Ле́на e Серге́й ti invitano a cena. Porti dei fiori e una torta, fai i complimenti per la casa e per il cibo, e alla fine fai un brindisi.
      Imparerai le formule dell'ospitalità. Grammatica: **imperativo** di cortesia (проходи́, угоща́йся), **dativo** (мне нра́вится), **strumentale** (с удово́льствием), **comparativo**.
    `,
    goals: [
      "Entrare e salutare: Проходи́, раздева́йся!",
      "Fare complimenti e ringraziare",
      "Accettare e rifiutare il cibo con gentilezza",
      "Fare un brindisi: За дру́жбу!",
    ],
    dialogue: [
      { s: "Ле́на", de: "Приве́т! Проходи́, раздева́йся. Та́почки вот здесь.", it: "Ciao! Entra, togliti il cappotto. Le pantofole sono qui.", note: "In Russia ci si toglie le scarpe in casa; i padroni offrono le та́почки." },
      { s: "Ты", you: true, de: "Приве́т! Э́то тебе́ — цветы́. А э́то торт к ча́ю.", it: "Ciao! Questi sono per te, dei fiori. E questa è una torta per il tè." },
      { s: "Ле́на", de: "Ой, каки́е краси́вые! Спаси́бо большо́е! Серге́й, иди́ сюда́, гость пришёл!", it: "Oh, che belli! Grazie mille! Sergej, vieni, è arrivato l'ospite!" },
      { s: "Серге́й", de: "Здоро́во! Сади́сь за стол. Угоща́йся: сала́т, пирожки́, голубцы́…", it: "Ciao! Siediti a tavola. Serviti: insalata, pirožki, involtini di cavolo…" },
      { s: "Ты", you: true, de: "Как всё вку́сно! Ле́на, пирожки́ лу́чше, чем в рестора́не!", it: "Com'è tutto buono! Lena, i pirožki sono meglio che al ristorante!" },
      { s: "Ле́на", de: "Спаси́бо! Бери́ ещё, не стесня́йся.", it: "Grazie! Prendine ancora, non fare complimenti." },
      { s: "Ты", you: true, de: "Спаси́бо, я уже́ сыт. Но от ча́я не откажу́сь.", it: "Grazie, sono già sazio. Ma il tè non lo rifiuto." },
      { s: "Серге́й", de: "Дава́йте вы́пьем! За дру́жбу!", it: "Dai, beviamo! All'amicizia!" },
      { s: "Ты", you: true, de: "За дру́жбу! И за хозя́йку!", it: "All'amicizia! E alla padrona di casa!" },
      { s: "Ты", you: true, de: "Спаси́бо за прекра́сный ве́чер. Мне пора́.", it: "Grazie per la splendida serata. Devo andare." },
      { s: "Ле́на", de: "Приходи́ ещё! Мы всегда́ тебе́ ра́ды.", it: "Torna ancora! Sei sempre il benvenuto." },
    ],
    phrases: [
      { de: "Проходи́(те)! Раздева́йся (раздева́йтесь)!", it: "Entra (entri)! Togliti (si tolga) il cappotto!" },
      { de: "Угоща́йся (угоща́йтесь)!", it: "Serviti (si serva)!" },
      { de: "Не стесня́йся!", it: "Non fare complimenti!" },
      { de: "Я уже́ сыт (сыта́).", it: "Sono già sazio (sazia)." },
      { de: "За дру́жбу! За хозя́йку!", it: "All'amicizia! Alla padrona di casa!" },
      { de: "Спаси́бо за прекра́сный ве́чер. Мне пора́.", it: "Grazie della splendida serata. Devo andare." },
    ],
    pitfalls: [
      { wrong: "Regalare un numero pari di fiori.", right: "Un numero dispari: три, пять, семь цвето́в.", why: "I numeri pari si portano ai funerali." },
      { wrong: "Ва́ше здоро́вье! come brindisi sempre giusto.", right: "За… + accusativo: За дру́жбу! За вас!", why: "In Russia il brindisi ha quasi sempre un destinatario introdotto da за." },
      { wrong: "Спаси́бо за ве́чер (ascoltato in fretta) = «grazie, la sera».", right: "Спаси́бо за + accusativo = grazie per…", why: "за indica il motivo del ringraziamento." },
    ],
    culture: `
      Andare **в го́сти** (ospite a casa di qualcuno) è un rito: non si arriva a mani vuote (fiori in numero dispari, una torta, una bottiglia) e ci si toglie le scarpe all'ingresso. Il tavolo è sempre stracolmo: rifiutare il cibo troppo presto è scortese, meglio assaggiare un po' di tutto.
      I brindisi (**то́сты**) sono frequenti e spesso lunghi; il primo è per l'occasione, uno dei successivi per la padrona di casa (**за хозя́йку**).
    `,
    exercises: [
      { p: "Entra! (tu): ___ !", a: ["Проходи́", "Проходи"], e: "Invito: imperativo imperfettivo." },
      { p: "Serviti! ___ !", a: ["Угоща́йся", "Угощайся"], e: "угоща́ться + imperativo." },
      { p: "All'amicizia! За ___ !", a: ["дру́жбу", "дружбу"], e: "за + accusativo." },
      { p: "Grazie per la serata: Спаси́бо ___ ве́чер.", a: ["за"], e: "Спаси́бо за + accusativo." },
      { p: "Sono sazia: Я уже́ ___", a: ["сыта́", "сыта"], e: "Forma breve femminile." },
      { p: "Quanti fiori porti? ___ цвето́в", a: ["пять", "три", "семь"], c: ["пять", "четы́ре", "шесть"], e: "Numero dispari.", w: { "четы́ре": "Numero pari: si usa per i funerali.", "шесть": "Numero pari: si usa per i funerali." } },
    ],
    words: ["го́сти", "та́почки", "цвето́к", "торт", "угоща́ться", "пирожо́к", "сыт", "хозя́йка", "раздева́ться", "пора́"],
  },
];
