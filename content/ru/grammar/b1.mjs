// Грамма́тика B1.

export default [
  {
    structure: "ipf: fatto, ripetizione, negazione · pf: risultato, sequenza",
    title: "L'aspetto in profondità",
    text: `
      All'A2 hai visto la regola di base (processo / risultato). Ecco i casi che mettono in difficoltà:

      | situazione | aspetto | esempio |
      | **constatare un fatto** (è successo o no?) | ipf | Ты чита́л «А́нну Каре́нину»? — Да, чита́л. |
      | **azione annullata** (andata e ritorno, aperto e richiuso) | ipf | Кто-то открыва́л окно́? (ora è chiuso) |
      | **sequenza di azioni concluse** | pf | Он встал, умы́лся и пошёл на рабо́ту. |
      | **azioni contemporanee** | ipf | Он чита́л, а она́ гото́вила у́жин. |
      | **dopo нача́ть, ко́нчить, продолжа́ть, устава́ть, нра́виться** | ipf (infinito) | Я на́чал **рабо́тать** в 2010 году́. |
      | **не на́до / не сто́ит** (non è necessario) | ipf | Не на́до **звони́ть**. |
      | **нельзя́ = è impossibile** | pf | Нельзя́ **откры́ть** окно́ (è bloccata). |
      | **нельзя́ = è vietato** | ipf | Нельзя́ **открыва́ть** окно́ (è vietato). |

      Con la **negazione** si usa spesso l'imperfettivo: Я не **звони́л** ему́ (non l'ho proprio fatto). Il perfettivo negato indica un risultato mancato: Я не **дозвони́лся** (ho provato, ma non ci sono riuscito).
    `,
    compare: `«Hai letto Anna Karenina?» in italiano è sempre passato prossimo; in russo, se chiedi soltanto se è successo, si usa l'**imperfettivo**: Ты **чита́л**…? Il perfettivo (прочита́л) sottolinea che l'hai finito.`,
    examples: [
      ["Ты когда́-нибудь был в Москве́? — Да, я е́здил туда́ два ра́за.", "Sei mai stato a Mosca? — Sì, ci sono stato due volte."],
      ["Он встал, вы́пил ко́фе и вы́шел из до́ма.", "Si è alzato, ha bevuto il caffè ed è uscito di casa."],
      ["Пока́ я гото́вил у́жин, де́ти смотре́ли мультфи́льмы.", "Mentre preparavo la cena, i bambini guardavano i cartoni animati."],
      ["Я на́чал изуча́ть ру́сский три го́да наза́д.", "Ho cominciato a studiare il russo tre anni fa."],
      ["Не на́до мне помога́ть, я сам.", "Non c'è bisogno di aiutarmi, faccio da solo."],
      ["Здесь нельзя́ кури́ть.", "Qui è vietato fumare."],
    ],
    exercises: [
      { p: "Hai visto «Il maestro e Margherita»? Ты ___ «Ма́стера и Маргари́ту»? (смотре́ть / посмотре́ть, solo il fatto)", a: ["смотре́л", "смотрел"], e: "Constatazione di un fatto: imperfettivo." },
      { p: "Ho cominciato a lavorare: Я на́чал ___ (рабо́тать)", a: ["рабо́тать", "работать"], e: "Dopo нача́ть: infinito imperfettivo." },
      { p: "Si è alzato e ha bevuto il caffè: Он встал и ___ ко́фе. (пил / вы́пил)", a: ["вы́пил", "выпил"], e: "Sequenza di azioni concluse: perfettivo." },
      { p: "Non c'è bisogno di telefonare: Не на́до ___ (звони́ть / позвони́ть)", a: ["звони́ть", "звонить"], e: "не на́до + imperfettivo." },
      { p: "Qui è vietato parcheggiare: Здесь нельзя́ ___ (ста́вить / поста́вить) маши́ну.", a: ["ста́вить", "ставить"], e: "Divieto: imperfettivo." },
      { p: "«Qualcuno ha aperto la finestra? (ora è chiusa)» →", a: ["Кто-то открыва́л окно́?"], c: ["Кто-то открыва́л окно́?", "Кто-то откры́л окно́?"], e: "Azione annullata: imperfettivo.", w: { "Кто-то откры́л окно́?": "Il perfettivo direbbe che la finestra è ancora aperta." } },
    ],
    tags: ["verbi", "aspetto"],
  },
  {
    structure: "при- · у- · в- · вы- · под- · от- · пере- · про- · за- · до-",
    title: "I verbi di moto con prefisso",
    text: `
      Il prefisso dà una **direzione** al movimento. Dal verbo «una direzione» (идти́, е́хать) nasce il **perfettivo**, dal verbo «più direzioni» (ходи́ть, е́здить) l'**imperfettivo**:

      | prefisso | significato | ipf | pf | preposizione |
      | **при-** | arrivare | приходи́ть, приезжа́ть | прийти́, прие́хать | в/на, к |
      | **у-** | andarsene | уходи́ть, уезжа́ть | уйти́, уе́хать | из/с, от |
      | **в-** | entrare | входи́ть, въезжа́ть | войти́, въе́хать | в |
      | **вы-** | uscire | выходи́ть, выезжа́ть | вы́йти, вы́ехать | из |
      | **под-** | avvicinarsi | подходи́ть, подъезжа́ть | подойти́, подъе́хать | к |
      | **от-** | allontanarsi | отходи́ть, отъезжа́ть | отойти́, отъе́хать | от |
      | **пере-** | attraversare; traslocare | переходи́ть, переезжа́ть | перейти́, перее́хать | че́рез / в |
      | **про-** | passare (oltre) | проходи́ть, проезжа́ть | пройти́, прое́хать | ми́мо, че́рез |
      | **за-** | fare un salto da | заходи́ть, заезжа́ть | зайти́, зае́хать | к, в |
      | **до-** | arrivare fino a | доходи́ть, доезжа́ть | дойти́, дое́хать | до |
      | **об-** | fare il giro | обходи́ть, объезжа́ть | обойти́, объе́хать | вокру́г |

      Attenzione alla forma: **-йти** (прийти́, уйти́) con -идти́ diventato -йти; con un mezzo **-езжа́ть** (ipf) / **-е́хать** (pf); davanti a е si scrive **ъ**: въе́хать, подъе́хать, объе́хать.
    `,
    compare: `L'italiano usa verbi diversi (arrivare, uscire, entrare, attraversare); il russo costruisce tutto da due radici, come in tedesco (an-kommen, aus-gehen). Basta imparare dieci prefissi.`,
    examples: [
      ["Когда́ ты придёшь домо́й?", "Quando arrivi a casa?"],
      ["Он уже́ ушёл с рабо́ты.", "È già andato via dal lavoro."],
      ["Перейди́те у́лицу на зелёный свет.", "Attraversate la strada con il verde."],
      ["Мы перее́хали в но́вую кварти́ру.", "Ci siamo trasferiti in un nuovo appartamento."],
      ["Зайди́ ко мне по́сле рабо́ты!", "Passa da me dopo il lavoro!"],
      ["Авто́бус подъе́хал к остано́вке.", "L'autobus si è avvicinato alla fermata."],
    ],
    exercises: [
      { p: "È arrivato (a piedi) a casa: Он ___ домо́й.", a: ["пришёл", "пришел"], e: "при- + идти́ → прийти́: пришёл." },
      { p: "Sono partiti (in auto) per Mosca: Они́ ___ в Москву́.", a: ["уе́хали", "уехали"], e: "у- = andarsene." },
      { p: "Entri, prego! ___ , пожа́луйста!", a: ["Входи́те", "Входите"], e: "в- = entrare; invito: imperfettivo." },
      { p: "Ci siamo trasferiti: Мы ___ в Петербу́рг.", a: ["перее́хали", "переехали"], e: "пере- = traslocare." },
      { p: "Passa da me! ___ ко мне!", a: ["Зайди́", "Зайди"], e: "за- = fare un salto." },
      { p: "Esca dal bus alla prossima: ___ на сле́дующей.", a: ["Выходи́те", "Выходите", "Вы́йдите", "Выйдите"], e: "вы- = uscire, scendere." },
      { p: "Si scrive «подъе́хать» o «подее́хать»?", a: ["подъе́хать"], c: ["подъе́хать", "подее́хать", "подье́хать"], e: "Dopo un prefisso in consonante, davanti a е: ъ.", w: { "подее́хать": "Non si raddoppia la е.", "подье́хать": "Dopo un prefisso si usa il segno duro ъ." } },
    ],
    tags: ["verbi", "moto"],
  },
  {
    structure: "-ов / -ей / zero · -ам · -ами · -ах",
    title: "I casi al plurale",
    text: `
      Al plurale dativo, strumentale e prepositivo hanno **le stesse desinenze per tutti i generi**:
      | dat. | **-ам / -ям** | стола́м, ма́мам, о́кнам, неде́лям |
      | strum. | **-ами / -ями** | стола́ми, ма́мами, о́кнами, неде́лями |
      | prep. | **-ах / -ях** | стола́х, ма́мах, о́кнах, неде́лях |

      Il **genitivo plurale** è più vario:
      | nominativo singolare | genitivo plurale | esempi |
      | m in consonante | **-ов** | стол → столо́в, го́род → городо́в |
      | m in -й, m/f in -ь, m in ж, ш, ч, щ | **-ев / -ей** | музе́й → музе́ев, слова́рь → словаре́й, пло́щадь → площаде́й, врач → враче́й |
      | f in -а, n in -о | **zero** | ма́ма → мам, кни́га → книг, окно́ → о́кон |
      | f in -ка, -на; n in -ло, -но | zero con **vocale mobile** | ру́чка → ру́чек, окно́ → о́кон, письмо́ → пи́сем |

      L'**accusativo plurale animato** = genitivo plurale (Я ви́жу **студе́нтов**, **де́вушек**); inanimato = nominativo (Я ви́жу **дома́**).
      Irregolari da sapere: **люде́й, дете́й, друзе́й, бра́тьев, лет, раз, челове́к** (пять челове́к).
      Aggettivi al plurale: **-ых** (gen., prep., acc. animato), **-ым** (dat.), **-ыми** (strum.).
    `,
    compare: `Il genitivo plurale «zero» è la sorpresa più grande: «molte mamme» → мно́го **мам**, «senza libri» → без **книг**, la parola si accorcia invece di allungarsi.`,
    examples: [
      ["В на́шем го́роде мно́го музе́ев и теа́тров.", "Nella nostra città ci sono molti musei e teatri."],
      ["Я пишу́ письмо́ друзья́м.", "Scrivo una lettera agli amici."],
      ["Мы говори́ли о но́вых фи́льмах.", "Parlavamo dei film nuovi."],
      ["На у́лице бы́ло пять челове́к.", "Per strada c'erano cinque persone."],
      ["Я люблю́ гуля́ть с детьми́.", "Mi piace passeggiare con i bambini."],
    ],
    exercises: [
      { p: "Molti musei: мно́го ___", a: ["музе́ев", "музеев"], e: "-й → -ев." },
      { p: "Senza libri: без ___", a: ["книг"], e: "f in -а: genitivo zero." },
      { p: "Ai bambini: ___ (де́ти, dativo)", a: ["де́тям", "детям"], e: "Dativo plurale: -ям." },
      { p: "Con gli amici: с ___", a: ["друзья́ми", "друзьями"], e: "Strumentale plurale: -ями." },
      { p: "Nelle città: в ___", a: ["города́х", "городах"], e: "Prepositivo plurale: -ах." },
      { p: "Cinque studentesse: пять ___", a: ["студе́нток", "студенток"], e: "-ка → zero con vocale mobile: студе́нток." },
      { p: "Molte persone: мно́го ___", a: ["люде́й", "людей"], e: "Irregolare." },
      { p: "«Vedo gli studenti» →", a: ["Я ви́жу студе́нтов."], c: ["Я ви́жу студе́нтов.", "Я ви́жу студе́нты.", "Я ви́жу студе́нтам."], e: "Plurale animato: accusativo = genitivo.", w: { "Я ви́жу студе́нты.": "Per le persone l'accusativo plurale non è uguale al nominativo.", "Я ви́жу студе́нтам.": "È il dativo." } },
    ],
    tags: ["casi", "plurale"],
  },
  {
    structure: "кото́рый · кото́рая · кото́рое · кото́рые",
    title: "Le relative con кото́рый",
    text: `
      **Кото́рый** (che, il quale) introduce le relative. Prende il **genere e il numero** dalla parola a cui si riferisce, e il **caso** dalla sua funzione nella relativa:

      | | esempio |
      | nom. | Э́то друг, **кото́рый** живёт в Москве́. (il quale vive) |
      | gen. | Э́то друг, у **кото́рого** есть да́ча. (che ha una dacia) |
      | dat. | Э́то подру́га, **кото́рой** я звони́л. (a cui ho telefonato) |
      | acc. | Э́то кни́га, **кото́рую** я чита́ю. (che leggo) |
      | strum. | Э́то колле́га, с **кото́рым** я рабо́таю. (con cui lavoro) |
      | prep. | Э́то го́род, в **кото́ром** я роди́лся. (in cui sono nato) |

      Si declina come un aggettivo: кото́рый, кото́рая, кото́рое, кото́рые. Nello scritto la relativa è **sempre preceduta dalla virgola**.
      Con **тот, кто / то, что / все, кто** si usano **кто** e **что**: **Тот, кто** ра́но встаёт… **Всё, что** ты сказа́л, пра́вда.
    `,
    compare: `L'italiano «che» non cambia mai; кото́рый invece concorda come un aggettivo e si declina come «il quale / del quale / al quale». Pensa sempre a «il quale» e trovi il caso giusto.`,
    examples: [
      ["Где кни́га, кото́рую ты мне дал?", "Dov'è il libro che mi hai dato?"],
      ["Э́то де́вушка, о кото́рой я тебе́ расска́зывал.", "È la ragazza di cui ti ho parlato."],
      ["Я живу́ в до́ме, кото́рый постро́или в 1900 году́.", "Vivo in una casa costruita nel 1900."],
      ["Лю́ди, с кото́рыми я рабо́таю, о́чень ми́лые.", "Le persone con cui lavoro sono molto gentili."],
      ["Всё, что он говори́т, интере́сно.", "Tutto quello che dice è interessante."],
    ],
    exercises: [
      { p: "Il film che ho visto: фильм, ___ я посмотре́л", a: ["кото́рый", "который"], e: "m, accusativo inanimato = nominativo." },
      { p: "La ragazza che vive qui: де́вушка, ___ живёт здесь", a: ["кото́рая", "которая"], e: "f, soggetto: nominativo." },
      { p: "L'amico con cui lavoro: друг, с ___ я рабо́таю", a: ["кото́рым", "которым"], e: "с + strumentale m." },
      { p: "La città in cui sono nato: го́род, в ___ я роди́лся", a: ["кото́ром", "котором"], e: "в + prepositivo." },
      { p: "La lettera che scrivo: письмо́, ___ я пишу́", a: ["кото́рое", "которое"], e: "n, accusativo = nominativo." },
      { p: "Le persone a cui telefono: лю́ди, ___ я звоню́", a: ["кото́рым", "которым"], e: "Dativo plurale: кото́рым." },
      { p: "Tutto ciò che sai: всё, ___ ты зна́ешь", a: ["что"], e: "Dopo всё: что." },
    ],
    tags: ["frasi", "relative"],
  },
  {
    structure: "е́сли бы + passato, … бы + passato",
    title: "Il condizionale con бы",
    text: `
      Il condizionale russo è semplicissimo: **passato + бы**, per tutte le persone e per presente e passato insieme.

      | | esempio |
      | desiderio | Я **хоте́л бы** пое́хать в Сиби́рь. (vorrei) |
      | consiglio | На твоём ме́сте я **бы** отдохну́л. (al tuo posto mi riposerei) |
      | richiesta cortese | Вы не **могли́ бы** мне помо́чь? (potrebbe aiutarmi?) |
      | ipotesi irreale | **Е́сли бы** у меня́ **бы́ло** вре́мя, я **бы** чита́л бо́льше. |

      Nel periodo ipotetico irreale **бы** compare in entrambe le parti: **Е́сли бы** я знал, я **бы** пришёл. (Se l'avessi saputo, sarei venuto / Se lo sapessi, verrei.) Il tempo si capisce dal contesto.
      Per un'ipotesi **reale** (possibile) non si usa бы, ma il futuro: **Е́сли** за́втра **бу́дет** хоро́шая пого́да, мы **пое́дем** на да́чу.
      **Бы** può stare dopo il verbo o dopo la prima parola importante: Я бы хоте́л / Я хоте́л бы.
    `,
    compare: `In italiano il periodo ipotetico usa congiuntivo e condizionale (se avessi… farei…). In russo entrambe le parti hanno **lo stesso passato + бы**. E «se domani piove» (realtà possibile) si dice con il **futuro**: е́сли за́втра **бу́дет** дождь.`,
    examples: [
      ["Я хоте́л бы заказа́ть сто́лик на двои́х.", "Vorrei prenotare un tavolo per due."],
      ["Вы не могли́ бы говори́ть ме́дленнее?", "Potrebbe parlare più lentamente?"],
      ["Е́сли бы я жил в Москве́, я бы ча́сто ходи́л в теа́тр.", "Se vivessi a Mosca, andrei spesso a teatro."],
      ["Е́сли бы ты позвони́л, я бы тебя́ встре́тил.", "Se avessi telefonato, sarei venuto a prenderti."],
      ["Е́сли за́втра бу́дет дождь, мы оста́немся до́ма.", "Se domani piove, restiamo a casa."],
    ],
    exercises: [
      { p: "Vorrei (f): Я ___ бы…", a: ["хоте́ла", "хотела"], e: "Passato femminile + бы." },
      { p: "Potrebbe aiutarmi? Вы не ___ бы мне помо́чь?", a: ["могли́", "могли"], e: "могли́ бы (cortesia, plurale)." },
      { p: "Se avessi tempo: Е́сли ___ у меня́ бы́ло вре́мя…", a: ["бы"], e: "Ipotesi irreale: е́сли бы." },
      { p: "Se domani fa bel tempo, andremo al mare: Е́сли за́втра ___ хоро́шая пого́да, мы пое́дем на мо́ре.", a: ["бу́дет", "будет"], e: "Ipotesi reale: futuro, senza бы." },
      { p: "Al tuo posto non lo farei: На твоём ме́сте я ___ э́то не де́лал.", a: ["бы"], e: "Consiglio: бы + passato." },
      { p: "«Se lo sapessi, te lo direi» →", a: ["Е́сли бы я знал, я бы тебе́ сказа́л."], c: ["Е́сли бы я знал, я бы тебе́ сказа́л.", "Е́сли я бы знал, я скажу́ тебе́.", "Е́сли бы я зна́ю, я бы сказа́л."], e: "Passato + бы in entrambe le parti.", w: { "Е́сли я бы знал, я скажу́ тебе́.": "La seconda parte deve avere бы + passato.", "Е́сли бы я зна́ю, я бы сказа́л.": "Dopo бы ci vuole il passato." } },
    ],
    tags: ["verbi", "condizionale"],
  },
  {
    structure: "что́бы + infinito · что́бы + passato",
    title: "Scopo e desiderio: что́бы",
    text: `
      **Что́бы** significa «per, affinché, perché (scopo)» e introduce anche ciò che si vuole da un'altra persona.

      | caso | costruzione | esempio |
      | stesso soggetto | **что́бы + infinito** | Я учу́ ру́сский, **что́бы чита́ть** Толсто́го. |
      | soggetti diversi | **что́бы + passato** | Я учу́ ру́сский, **что́бы** моя́ жена́ меня́ **понима́ла**. |
      | volere, chiedere che un altro… | хоте́ть / проси́ть / сказа́ть, **что́бы + passato** | Я хочу́, **что́бы** ты **пришёл**. Ма́ма про́сит, **что́бы** мы **позвони́ли**. |

      Con i verbi di moto lo scopo si esprime anche con il **solo infinito**: Я пришёл **поговори́ть**. Мы пое́хали **отдыха́ть**.
      Non confondere **что́бы** (affinché) con **что** (che): Он сказа́л, **что** придёт (ha detto che verrà) / Он сказа́л, **что́бы** я пришёл (mi ha detto di venire).
    `,
    compare: `Dove l'italiano usa il **congiuntivo** («voglio che tu venga»), il russo usa **что́бы + passato**: Я хочу́, что́бы ты **пришёл**. Il passato qui non indica il tempo: è solo la forma richiesta da что́бы.`,
    examples: [
      ["Я пришёл, что́бы помо́чь тебе́.", "Sono venuto per aiutarti."],
      ["Я хочу́, что́бы ты был сча́стлив.", "Voglio che tu sia felice."],
      ["Учи́тель сказа́л, что́бы мы написа́ли сочине́ние.", "L'insegnante ci ha detto di scrivere un tema."],
      ["Говори́ гро́мче, что́бы все слы́шали.", "Parla più forte, perché tutti sentano."],
      ["Мы пое́хали в Петербу́рг посмотре́ть Эрмита́ж.", "Siamo andati a Pietroburgo a vedere l'Ermitage."],
    ],
    exercises: [
      { p: "Studio per lavorare in Russia: Я учу́сь, ___ рабо́тать в Росси́и.", a: ["что́бы", "чтобы"], e: "Scopo, stesso soggetto: что́бы + infinito." },
      { p: "Voglio che tu venga: Я хочу́, что́бы ты ___ (прийти́)", a: ["пришёл", "пришел"], e: "Soggetti diversi: что́бы + passato." },
      { p: "La mamma chiede che telefoniamo: Ма́ма про́сит, что́бы мы ___", a: ["позвони́ли", "позвонили"], e: "что́бы + passato plurale." },
      { p: "Ha detto che verrà: Он сказа́л, ___ придёт.", a: ["что"], e: "Fatto riferito: что." },
      { p: "Mi ha detto di venire: Он сказа́л, ___ я пришёл.", a: ["что́бы", "чтобы"], e: "Ordine o desiderio: что́бы." },
      { p: "«Voglio che tu sia felice» →", a: ["Я хочу́, что́бы ты был сча́стлив."], c: ["Я хочу́, что́бы ты был сча́стлив.", "Я хочу́, что ты бу́дешь сча́стлив.", "Я хочу́ ты быть сча́стлив."], e: "Desiderio rivolto a un altro: что́бы + passato.", w: { "Я хочу́, что ты бу́дешь сча́стлив.": "Con хоте́ть + altra persona serve что́бы.", "Я хочу́ ты быть сча́стлив.": "Costruzione impossibile in russo." } },
    ],
    tags: ["frasi", "congiunzioni"],
  },
  {
    structure: "чита́ющий · чита́вший · прочи́танный · напи́сан",
    title: "I participi",
    text: `
      I participi sono **aggettivi verbali**: si declinano come aggettivi e sostituiscono una relativa con кото́рый. Sono tipici della lingua scritta.

      | participio | formazione | esempio | = кото́рый… |
      | attivo presente (ipf) | 3ª pl. senza -т + **-щий** | чита́ют → **чита́ющий** | кото́рый чита́ет |
      | attivo passato | tema del passato + **-вший** (-ший) | чита́-л → **чита́вший**; нёс → **нёсший** | кото́рый чита́л |
      | passivo passato (pf) | **-нный / -тый** | прочита́ть → **прочи́танный**; откры́ть → **откры́тый** | кото́рый прочита́ли |
      | passivo, forma breve | **-н / -т** | Кни́га **прочи́тана**. Магази́н **откры́т**. | è stato letto / è aperto |

      La **forma breve passiva** si usa come predicato, con быть al passato e al futuro: Дом **был постро́ен** в 1900 году́. Рабо́та **бу́дет око́нчена** за́втра.
      Riconoscere i participi è più importante che formarli: nei giornali e nei libri sono ovunque. Il passivo presente (**-емый / -имый**: люби́мый, уважа́емый) vive soprattutto in parole fisse: **Уважа́емые пассажи́ры!**
    `,
    compare: `Come l'italiano «leggente, letto», ma molto più usati: «lo studente che legge un libro» → студе́нт, **чита́ющий** кни́гу. Nel parlato si preferisce comunque кото́рый.`,
    examples: [
      ["Челове́к, чита́ющий газе́ту, — мой сосе́д.", "L'uomo che legge il giornale è il mio vicino."],
      ["Я нашёл кни́гу, забы́тую в метро́.", "Ho trovato un libro dimenticato in metro."],
      ["Магази́н закры́т на ремо́нт.", "Il negozio è chiuso per lavori."],
      ["Э́тот собо́р был постро́ен в девятна́дцатом ве́ке.", "Questa cattedrale è stata costruita nel diciannovesimo secolo."],
      ["Уважа́емые пассажи́ры! По́езд отправля́ется.", "Gentili passeggeri! Il treno parte."],
    ],
    exercises: [
      { p: "Che legge (attivo presente di чита́ть): ___", a: ["чита́ющий", "читающий"], e: "чита́ют → чита́ющий." },
      { p: "Che ha vissuto (attivo passato di жить): ___", a: ["жи́вший", "живший"], e: "жи-л → жи́вший." },
      { p: "Scritto (passivo di написа́ть): ___", a: ["напи́санный", "написанный"], e: "-нный." },
      { p: "Il negozio è chiuso: Магази́н ___", a: ["закры́т", "закрыт"], e: "Forma breve passiva." },
      { p: "La casa è stata costruita: Дом был ___", a: ["постро́ен", "построен"], e: "постро́ить → постро́ен." },
      { p: "Gentili passeggeri! ___ пассажи́ры!", a: ["Уважа́емые", "Уважаемые"], e: "Formula fissa: уважа́емый." },
      { p: "«студе́нт, чита́ющий кни́гу» significa…", a: ["lo studente che legge un libro"], c: ["lo studente che legge un libro", "lo studente che ha letto un libro", "il libro letto dallo studente"], e: "Attivo presente.", w: { "lo studente che ha letto un libro": "Sarebbe чита́вший / прочита́вший.", "il libro letto dallo studente": "Sarebbe кни́га, прочи́танная студе́нтом." } },
    ],
    tags: ["verbi", "participi"],
  },
  {
    structure: "чита́я · прочита́в",
    title: "I gerundi (дееприча́стия)",
    text: `
      Il **gerundio** russo è invariabile e indica un'azione dello **stesso soggetto** del verbo principale.

      | aspetto | formazione | esempio | significato |
      | imperfettivo | tema del presente + **-я / -а** | чита́ть → **чита́я**; говори́ть → **говоря́**; слы́шать → **слы́ша** | azione contemporanea (mentre…) |
      | perfettivo | tema del passato + **-в** (-вшись) | прочита́ть → **прочита́в**; верну́ться → **верну́вшись** | azione precedente (dopo aver…) |

      - **Гуля́я** по го́роду, я встре́тил дру́га. (Passeggiando per la città, ho incontrato un amico.)
      - **Прочита́в** письмо́, она́ запла́кала. (Dopo aver letto la lettera, si è messa a piangere.)

      Il soggetto deve essere lo stesso! «Uscendo di casa, ha cominciato a piovere» in russo non va: il gerundio si riferisce sempre al soggetto della frase principale.
      Alcuni verbi non hanno gerundio imperfettivo (писа́ть, ждать, мочь…): si usa una frase con когда́.
    `,
    compare: `L'italiano «leggendo» corrisponde a чита́я; «avendo letto / dopo aver letto» a прочита́в. La regola dello stesso soggetto è la stessa dell'italiano corretto, ma il russo è più severo.`,
    examples: [
      ["Слу́шая му́зыку, я гото́влю у́жин.", "Ascoltando la musica, preparo la cena."],
      ["Верну́вшись домо́й, он сра́зу лёг спать.", "Tornato a casa, è andato subito a dormire."],
      ["Сказа́в «до свида́ния», она́ ушла́.", "Detto «arrivederci», se n'è andata."],
      ["Он говори́л, не смотря́ на меня́.", "Parlava senza guardarmi."],
    ],
    exercises: [
      { p: "Leggendo (чита́ть): ___", a: ["чита́я", "читая"], e: "чита́-ют → чита́я." },
      { p: "Parlando (говори́ть): ___", a: ["говоря́", "говоря"], e: "говор-я́т → говоря́." },
      { p: "Dopo aver letto (прочита́ть): ___", a: ["прочита́в", "прочитав"], e: "Perfettivo: -в." },
      { p: "Tornato (верну́ться): ___", a: ["верну́вшись", "вернувшись"], e: "Riflessivo perfettivo: -вшись." },
      { p: "Senza guardare: не ___ (смотре́ть)", a: ["смотря́", "смотря"], e: "смотр-я́т → смотря́." },
      { p: "«Гуля́я по па́рку, я ду́мал о тебе́» significa…", a: ["Passeggiando nel parco, pensavo a te"], c: ["Passeggiando nel parco, pensavo a te", "Dopo la passeggiata nel parco, ho pensato a te", "Mentre tu passeggiavi, pensavo a te"], e: "Gerundio imperfettivo: azione contemporanea, stesso soggetto.", w: { "Dopo la passeggiata nel parco, ho pensato a te": "Sarebbe il gerundio perfettivo: погуля́в.", "Mentre tu passeggiavi, pensavo a te": "Il gerundio ha lo stesso soggetto: io." } },
    ],
    tags: ["verbi", "gerundi"],
  },
  {
    structure: "сказа́л, что… · спроси́л, ли… · сказа́л, что́бы…",
    title: "Il discorso indiretto",
    text: `
      In russo il discorso indiretto **non cambia il tempo** del verbo: si mantiene quello del discorso diretto.

      | discorso diretto | discorso indiretto |
      | «Я уста́л». | Он сказа́л, **что** уста́л. |
      | «Я приду́ за́втра». | Он сказа́л, **что** придёт за́втра. (futuro mantenuto!) |
      | «Где ты живёшь?» | Он спроси́л, **где** я живу́. |
      | «Ты придёшь?» | Он спроси́л, приду́ **ли** я. |
      | «Позвони́ мне!» | Он попроси́л, **что́бы** я ему́ позвони́л. |

      **Ли** sostituisce l'italiano «se» nelle domande indirette: si mette **dopo la parola su cui cade la domanda**, all'inizio della subordinata: Не зна́ю, **до́ма ли** он (se è a casa). Я не по́мню, **закры́л ли** я дверь.
      Attenzione: «se» ipotetico è **е́сли**, «se» interrogativo è **ли**. Я не зна́ю, **е́сли** он придёт ✗ → Я не зна́ю, **придёт ли** он ✓.
    `,
    compare: `In italiano si fa la concordanza dei tempi («ha detto che sarebbe venuto»); in russo no: Он сказа́л, что **придёт** (lett. «ha detto che verrà»). E il «se» delle domande indirette è **ли**, mai е́сли.`,
    examples: [
      ["Она́ сказа́ла, что живёт в Москве́.", "Ha detto che vive (viveva) a Mosca."],
      ["Он сказа́л, что позвони́т ве́чером.", "Ha detto che avrebbe telefonato in serata."],
      ["Я спроси́л, ско́лько сто́ит биле́т.", "Ho chiesto quanto costava il biglietto."],
      ["Не зна́ю, смогу́ ли я прийти́.", "Non so se riuscirò a venire."],
      ["Врач сказа́л, что́бы я лежа́л три дня.", "Il medico mi ha detto di restare a letto tre giorni."],
    ],
    exercises: [
      { p: "«Sono stanco». → Он сказа́л, что ___ уста́л.", a: ["он"], e: "Il pronome cambia, il tempo no." },
      { p: "«Verrò domani». → Она́ сказа́ла, что ___ за́втра.", a: ["придёт", "придет"], e: "Il futuro resta futuro." },
      { p: "«Verrai?» → Он спроси́л, приду́ ___ я.", a: ["ли"], e: "Domanda sì/no indiretta: ли." },
      { p: "Non so se è a casa: Не зна́ю, до́ма ___ он.", a: ["ли"], e: "ли dopo la parola interrogata." },
      { p: "«Chiamami!» → Он попроси́л, ___ я ему́ позвони́л.", a: ["что́бы", "чтобы"], e: "Richiesta: что́бы + passato." },
      { p: "«Non so se verrà» →", a: ["Я не зна́ю, придёт ли он."], c: ["Я не зна́ю, придёт ли он.", "Я не зна́ю, е́сли он придёт.", "Я не зна́ю, что он придёт ли."], e: "«Se» interrogativo = ли.", w: { "Я не зна́ю, е́сли он придёт.": "е́сли è il «se» ipotetico.", "Я не зна́ю, что он придёт ли.": "ли va subito dopo la prima parola della subordinata." } },
    ],
    tags: ["frasi", "discorso indiretto"],
  },
  {
    structure: "мне хо́лодно · мне ка́жется · мне не спи́тся · говоря́т",
    title: "Le frasi impersonali",
    text: `
      Il russo ama le frasi **senza soggetto grammaticale**: la persona va al **dativo** (o manca del tutto) e il verbo è alla 3ª persona singolare neutra.

      | tipo | esempi |
      | stati e sensazioni | **Мне** хо́лодно. **Ему́** ску́чно. **Нам** бы́ло ве́село. |
      | necessità, possibilità | **Тебе́** на́до / ну́жно / мо́жно / нельзя́… |
      | verbi impersonali | **Мне** ка́жется… (mi sembra), **Мне** везёт (ho fortuna), **Ему́** не хо́чется (non ha voglia) |
      | -ся + dativo (riuscire, avere voglia) | **Мне** не спи́тся (non riesco a dormire). **Как тебе́** живётся? |
      | fenomeni naturali | Темне́ет (fa buio). Света́ет. Похолода́ло. |
      | «si dice», «si sa» | **Говоря́т**, что… (dicono che). Здесь не **ку́рят**. (3ª plurale senza soggetto) |

      Al passato e al futuro si usa **бы́ло / бу́дет**: Мне **бы́ло** хо́лодно. За́втра **бу́дет** жа́рко.
    `,
    compare: `«Ho freddo» in russo è «a me è freddo»: **мне хо́лодно**. «Non ho voglia» → **мне не хо́чется**. Lo schema «a me + stato» copre molte frasi che in italiano hanno «io» come soggetto.`,
    examples: [
      ["Мне хо́лодно, закро́й окно́.", "Ho freddo, chiudi la finestra."],
      ["Ей бы́ло ску́чно на конце́рте.", "Al concerto si annoiava."],
      ["Мне не хо́чется идти́ на рабо́ту.", "Non ho voglia di andare al lavoro."],
      ["Зимо́й ра́но темне́ет.", "D'inverno fa buio presto."],
      ["Говоря́т, что за́втра бу́дет снег.", "Dicono che domani nevicherà."],
      ["Тебе́ повезло́!", "Hai avuto fortuna!"],
    ],
    exercises: [
      { p: "Ho freddo: ___ хо́лодно.", a: ["Мне"], e: "Dativo + stato." },
      { p: "Si annoiava (lei): ___ бы́ло ску́чно.", a: ["Ей"], e: "Dativo di она́." },
      { p: "Non ho voglia: Мне не ___ (хоте́ться)", a: ["хо́чется", "хочется"], e: "Verbo impersonale in -ся." },
      { p: "Ieri faceva caldo: Вчера́ ___ жа́рко.", a: ["бы́ло", "было"], e: "Passato impersonale: бы́ло." },
      { p: "Dicono che…: ___ , что…", a: ["Говоря́т", "Говорят"], e: "3ª plurale senza soggetto." },
      { p: "Mi sembra: Мне ___", a: ["ка́жется", "кажется"], e: "каза́ться, impersonale." },
      { p: "«Ho freddo» →", a: ["Мне хо́лодно."], c: ["Мне хо́лодно.", "Я хо́лодно.", "Я холо́дный."], e: "Stato fisico: dativo + avverbio.", w: { "Я хо́лодно.": "Il soggetto non va al nominativo.", "Я холо́дный.": "Significa «sono una persona fredda»." } },
    ],
    tags: ["frasi"],
  },
  {
    structure: "два / пять + gen. · в 1990 году́ · пе́рвого ма́я",
    title: "I numerali con i nomi, le date e gli anni",
    text: `
      Il caso del nome dipende dall'ultima cifra del numero:

      | numero | nome | esempio |
      | 1 (21, 31…) | nominativo singolare | оди́н **рубль**, два́дцать оди́н **год** |
      | 2, 3, 4 (22, 33…) | **genitivo singolare** | два **рубля́**, три **го́да**, четы́ре **ко́мнаты** |
      | 5–20, 25…, мно́го, ско́лько | **genitivo plurale** | пять **рубле́й**, де́сять **лет**, оди́ннадцать **книг** |

      Con **два / две** il genere conta: **два** бра́та, **две** сестры́. L'aggettivo dopo 2–4 va al **genitivo plurale** (m, n): два **больши́х** до́ма; al femminile più spesso al nominativo plurale: две **но́вые** кни́ги.

      **Date**: il giorno è un ordinale **neutro** (sottinteso число́), il mese al genitivo:
      - Сего́дня **пе́рвое ма́я**. (oggi è il primo maggio)
      - Я роди́лся **пя́того ма́рта**. («in che data?» → ordinale al genitivo)

      **Anni**: **в** + ordinale al prepositivo + **году́**: в **две ты́сячи двадца́том году́** (nel 2020), в **ты́сяча девятьсо́т девяно́стом году́** (nel 1990). Si declina solo l'ultima parola.
    `,
    compare: `In italiano il nome dopo il numero è sempre al plurale; in russo dopo 2–4 c'è il **genitivo singolare** (три го́да) e dopo 5 il **genitivo plurale** (пять лет). Per le date l'ordinale si mette al genitivo: «il 5 marzo» → **пя́того ма́рта**.`,
    examples: [
      ["Мне три́дцать два го́да.", "Ho trentadue anni."],
      ["У нас две ко́мнаты и одна́ ку́хня.", "Abbiamo due stanze e una cucina."],
      ["Биле́т сто́ит пятьсо́т рубле́й.", "Il biglietto costa cinquecento rubli."],
      ["Я роди́лся двадца́того октября́.", "Sono nato il venti ottobre."],
      ["Мы перее́хали в Мила́н в две ты́сячи пятна́дцатом году́.", "Ci siamo trasferiti a Milano nel 2015."],
    ],
    exercises: [
      { p: "Tre anni: три ___", a: ["го́да", "года"], e: "2–4: genitivo singolare." },
      { p: "Cinque anni: пять ___", a: ["лет"], e: "5+: genitivo plurale (лет)." },
      { p: "Due sorelle: ___ сестры́", a: ["две"], e: "Femminile: две." },
      { p: "Ventuno rubli: два́дцать оди́н ___", a: ["рубль"], e: "Termina in 1: nominativo singolare." },
      { p: "Oggi è il primo maggio: Сего́дня ___ ма́я.", a: ["пе́рвое", "первое"], e: "Ordinale neutro al nominativo." },
      { p: "Sono nato il 5 marzo: Я роди́лся ___ ма́рта.", a: ["пя́того", "пятого"], e: "«In che data?»: genitivo." },
      { p: "Nel 2020: в две ты́сячи двадца́том ___", a: ["году́", "году"], e: "в + prepositivo: году́." },
    ],
    tags: ["numeri", "date"],
  },
  {
    structure: "хотя́ · поэ́тому · так как · несмотря́ на · пока́ · как то́лько",
    title: "Il periodo complesso: congiunzioni utili",
    text: `
      | relazione | congiunzioni | esempio |
      | causa | **потому́ что, так как, поско́льку**, **из-за** + gen. (causa negativa), **благодаря́** + dat. | Мы оста́лись до́ма, **так как** шёл дождь. |
      | conseguenza | **поэ́тому, так что** | Шёл дождь, **поэ́тому** мы оста́лись до́ма. |
      | concessione | **хотя́**, **несмотря́ на** + acc., **несмотря́ на то, что** | **Хотя́** бы́ло по́здно, мы пошли́ гуля́ть. |
      | tempo | **когда́, пока́** (mentre), **пока́ не** (finché non), **как то́лько** (appena), **по́сле того́ как**, **пе́ред тем как** | Позвони́, **как то́лько** прие́дешь. |
      | contrasto | **а, но, одна́ко, зато́** (in compenso) | Дорого́, **зато́** вку́сно. |

      **Пока́ не** + perfettivo = «finché non»: Жди, **пока́** я **не** приду́. (La negazione non è una vera negazione.)
      **Из-за** (per colpa di) e **благодаря́** (grazie a) introducono una causa con un nome: **Из-за** дождя́ мы опозда́ли. **Благодаря́** тебе́ я сдал экза́мен.
    `,
    compare: `«Mentre» = пока́, «finché non» = пока́ не (con una negazione che in italiano non c'è). «Grazie a» e «per colpa di» hanno parole diverse: благодаря́ (+ dativo) e из-за (+ genitivo).`,
    examples: [
      ["Хотя́ он уста́л, он продолжа́л рабо́тать.", "Benché fosse stanco, continuava a lavorare."],
      ["Несмотря́ на пого́ду, мы пое́хали на да́чу.", "Nonostante il tempo, siamo andati alla dacia."],
      ["Позвони́ мне, как то́лько бу́дешь до́ма.", "Chiamami appena sei a casa."],
      ["Я подожду́, пока́ ты не вернёшься.", "Aspetterò finché non torni."],
      ["Из-за пробо́к мы опозда́ли на час.", "A causa del traffico siamo arrivati con un'ora di ritardo."],
      ["Кварти́ра ма́ленькая, зато́ в це́нтре.", "L'appartamento è piccolo, in compenso è in centro."],
    ],
    exercises: [
      { p: "Benché fosse tardi: ___ бы́ло по́здно…", a: ["Хотя́", "Хотя"], e: "Concessione: хотя́." },
      { p: "Pioveva, per questo siamo rimasti a casa: Шёл дождь, ___ мы оста́лись до́ма.", a: ["поэ́тому", "поэтому"], e: "Conseguenza: поэ́тому." },
      { p: "Appena arrivi: как ___ прие́дешь", a: ["то́лько", "только"], e: "как то́лько = appena." },
      { p: "Grazie a te: ___ тебе́", a: ["благодаря́", "благодаря"], e: "Causa positiva + dativo." },
      { p: "A causa della pioggia: ___ дождя́", a: ["из-за"], e: "Causa negativa + genitivo." },
      { p: "Aspetta finché non torno: Жди, пока́ я ___ верну́сь.", a: ["не"], e: "пока́ не + perfettivo." },
      { p: "È caro, in compenso è buono: Дорого́, ___ вку́сно.", a: ["зато́", "зато"], e: "зато́ = in compenso." },
    ],
    tags: ["frasi", "congiunzioni"],
  },
];
