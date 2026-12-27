// Gramática B1.

export default [
  {
    structure: "hable · coma · viva · tenga · sea",
    title: "Il presente del congiuntivo: le forme",
    text: `
      Il congiuntivo presente si forma dalla **1ª persona del presente indicativo** (yo): si toglie la **-o** e si aggiunge la vocale «opposta»: **-ar → -e**, **-er / -ir → -a**.

      | persona | hablar (hablo) | comer (como) | vivir (vivo) |
      | yo | hable | coma | viva |
      | tú | hables | comas | vivas |
      | él / ella / usted | hable | coma | viva |
      | nosotros | hablemos | comamos | vivamos |
      | vosotros | habléis | comáis | viváis |
      | ellos / ustedes | hablen | coman | vivan |

      **Perché partire dalla 1ª persona**: le irregolarità di yo passano a tutto il congiuntivo: tengo → **tenga**, hago → **haga**, digo → **diga**, pongo → **ponga**, salgo → **salga**, conozco → **conozca**, veo → **vea**.

      **Verbi con cambio vocalico**: si comportano come al presente (la vocale cambia dove cade l'accento): quiera, quieras, quiera, **queramos, queráis**, quieran. I verbi in -ir cambiano anche in nosotros/vosotros: pida → **pidamos**; duerma → **durmamos**; sienta → **sintamos**.

      **Ortografia** (per conservare il suono): busco → bus**qu**e, llego → lle**gu**e, empiezo → empie**c**e, cojo → coja.

      **Sei irregolari da sapere a memoria**: ser → **sea**, estar → **esté**, ir → **vaya**, haber → **haya**, saber → **sepa**, dar → **dé**.
    `,
    compare: `In italiano il congiuntivo è spesso sostituito dall'indicativo nel parlato («penso che è vero»). In spagnolo **no**: dove ci vuole, il congiuntivo è obbligatorio anche nella lingua di tutti i giorni. La buona notizia: le regole d'uso sono più nette di quelle italiane.`,
    examples: [
      ["Espero que tengas un buen viaje.", "Spero che tu faccia un buon viaggio."],
      ["Quiero que vengáis a cenar.", "Voglio che veniate a cena."],
      ["Es importante que lo sepa.", "È importante che lo sappia."],
      ["Ojalá haga buen tiempo mañana.", "Speriamo che domani faccia bel tempo."],
      ["No creo que estén en casa.", "Non credo che siano a casa."],
    ],
    exercises: [
      { p: "hablar → que yo ___", a: ["hable"], e: "-ar → -e: hable." },
      { p: "tener → que tú ___", a: ["tengas"], h: "parti da tengo", e: "tengo → teng- → tengas." },
      { p: "hacer → que nosotros ___", a: ["hagamos"], e: "hago → hag- → hagamos." },
      { p: "ir → que ellos ___", a: ["vayan"], e: "ir è irregolare: vaya, vayas, vaya, vayamos, vayáis, vayan." },
      { p: "pedir → que nosotros ___", a: ["pidamos"], h: "-ir con cambio e → i", e: "I verbi in -ir cambiano anche in nosotros: pidamos." },
      { p: "buscar → que yo ___", a: ["busque"], e: "c → qu davanti a e: busque." },
      { p: "Quale forma è corretta per «saber», yo?", a: ["sepa"], c: ["sepa", "sabe", "saba"], e: "saber → sepa (irregolare).", w: { sabe: "È l'indicativo (él sabe).", saba: "Non esiste: il congiuntivo di saber è sepa." } },
      { p: "dormir → que vosotros ___", a: ["durmáis"], e: "o → u in nosotros e vosotros: durmamos, durmáis." },
    ],
    tags: ["verbi", "congiuntivo"],
  },
  {
    structure: "quiero que + congiuntivo",
    title: "Congiuntivo per desideri, volontà e consigli",
    text: `
      Il congiuntivo appare quando la frase principale esprime **volontà, desiderio, richiesta, consiglio, permesso o divieto** su un'altra persona.

      | verbo principale | esempio |
      | querer que | Quiero que me llames. |
      | esperar que | Espero que te guste. |
      | preferir que | Prefiero que vengas mañana. |
      | pedir que | Te pido que no se lo digas. |
      | aconsejar / recomendar que | Te recomiendo que pruebes el pulpo. |
      | necesitar que | Necesito que me ayudes. |
      | permitir / prohibir que | No permiten que fumemos aquí. |

      **Regola dei due soggetti**: se il soggetto è **lo stesso**, si usa l'**infinito**: Quiero **ir** (voglio andare io). Se è **diverso**, **que + congiuntivo**: Quiero que **vayas** (voglio che vada tu).

      Anche dopo **ojalá** (magari, speriamo): Ojalá **llegue** a tiempo.

      Con gli auguri si usa **que + congiuntivo** senza verbo principale: ¡Que **te mejores**! (guarisci presto), ¡Que **aproveche**! (buon appetito), ¡Que **lo pases** bien!
    `,
    compare: `Uguale all'italiano «voglio che tu venga». Attenzione al calco «Voglio che vieni»: in spagnolo **Quiero que vienes** è un errore netto. E le formule d'augurio (¡Que te mejores!) corrispondono all'italiano «che tu…» solo in parte: memorizzale come blocchi.`,
    examples: [
      ["Mis padres quieren que estudie Medicina.", "I miei genitori vogliono che studi Medicina."],
      ["Te aconsejo que reserves con antelación.", "Ti consiglio di prenotare in anticipo."],
      ["Prefiero quedarme en casa.", "Preferisco restare a casa."],
      ["¡Que tengas un buen día!", "Buona giornata!"],
      ["Ojalá podamos vernos pronto.", "Speriamo di poterci vedere presto."],
    ],
    exercises: [
      { p: "Quiero que tú ___ (venir) a la fiesta.", a: ["vengas"], e: "Soggetti diversi → congiuntivo: vengas." },
      { p: "Quiero ___ (ir) a la fiesta.", a: ["ir"], e: "Stesso soggetto → infinito." },
      { p: "Te pido que no ___ (llegar) tarde.", a: ["llegues"], e: "pedir que + congiuntivo; g → gu: llegues." },
      { p: "Ojalá ___ (hacer) sol mañana.", a: ["haga"], e: "ojalá + congiuntivo." },
      { p: "Il tuo amico è malato. Gli dici…", a: ["¡Que te mejores!"], c: ["¡Que te mejores!", "¡Que aproveche!", "¡Que te mejoras!"], e: "Augurio di guarigione: ¡Que te mejores!", w: { "¡Que aproveche!": "Si dice a chi sta mangiando: buon appetito.", "¡Que te mejoras!": "Ci vuole il congiuntivo: mejores." } },
      { p: "El médico me recomienda que ___ (beber) más agua.", a: ["beba"], e: "recomendar que + congiuntivo." },
      { p: "Necesitamos que nos ___ (ayudar, vosotros).", a: ["ayudéis"], e: "vosotros: ayudéis." },
    ],
    tags: ["congiuntivo"],
  },
  {
    structure: "me alegra que · es normal que + congiuntivo",
    title: "Congiuntivo per emozioni e giudizi",
    text: `
      Il congiuntivo segue anche le espressioni di **sentimento** e di **valutazione**.

      **Sentimenti** (spesso con struttura come gustar):
      - me alegra que / me alegro de que…
      - me molesta que, me preocupa que, me da pena que, me sorprende que
      - siento que (mi dispiace che), tengo miedo de que

      **Giudizi impersonali** (es + aggettivo + que):
      - es normal / lógico / raro / importante / necesario / mejor / una pena que…
      - **está bien / mal que**…

      **Attenzione**: le espressioni che affermano **verità o certezza** vogliono l'**indicativo**: es verdad que, es cierto que, es evidente que, está claro que, es obvio que → Es verdad que **es** caro.

      Anche qui vale la regola dei soggetti: **Me alegra verte** (io sono contento di vederti) / **Me alegra que vengas** (sono contento che tu venga). Con i giudizi generali: **Es importante dormir bien** (in generale).
    `,
    compare: `L'italiano fa lo stesso («sono contento che tu sia qui»). La differenza è con **es verdad que / está claro que**: in italiano a volte si sente il congiuntivo («è chiaro che sia così»), in spagnolo solo l'indicativo.`,
    examples: [
      ["Me alegra que hayas venido.", "Sono contento che tu sia venuto."],
      ["Me molesta que la gente hable en el cine.", "Mi dà fastidio che la gente parli al cinema."],
      ["Es normal que estés cansado.", "È normale che tu sia stanco."],
      ["Es una pena que no puedas venir.", "È un peccato che tu non possa venire."],
      ["Está claro que tiene razón.", "È chiaro che ha ragione."],
    ],
    exercises: [
      { p: "Me alegra que ___ (estar, tú) mejor.", a: ["estés"], e: "Sentimento → congiuntivo: estés." },
      { p: "Es importante que ___ (dormir, vosotros) ocho horas.", a: ["durmáis"], e: "Giudizio → congiuntivo; dormir → durmáis." },
      { p: "Es verdad que ___ (ser) caro.", a: ["es"], e: "Verità → indicativo." },
      { p: "Me preocupa que no ___ (contestar, él) al teléfono.", a: ["conteste"], e: "preocupar que + congiuntivo." },
      { p: "Quale frase è corretta?", a: ["Está claro que no quiere venir."], c: ["Está claro que no quiere venir.", "Está claro que no quiera venir.", "Es normal que no quiere venir."], e: "Certezza → indicativo; giudizio (es normal) → congiuntivo.", w: { "Está claro que no quiera venir.": "«Está claro» afferma una certezza: indicativo.", "Es normal que no quiere venir.": "«Es normal que» vuole il congiuntivo: quiera." } },
      { p: "Siento que no ___ (poder, tú) venir.", a: ["puedas"], e: "sentir que (dispiacere) + congiuntivo." },
    ],
    tags: ["congiuntivo"],
  },
  {
    structure: "no me lo digas · no te vayas",
    title: "L'imperativo negativo e i pronomi",
    text: `
      L'imperativo **negativo** usa le forme del **congiuntivo presente** per tutte le persone:

      | | affermativo | negativo |
      | tú | habla | **no hables** |
      | usted | hable | no hable |
      | nosotros | hablemos | no hablemos |
      | vosotros | hablad | **no habléis** |
      | ustedes | hablen | no hablen |

      **Posizione dei pronomi**:
      - imperativo **affermativo**: pronomi **attaccati dopo** (díme**lo**, siénta**te**, cómpr**alo**), spesso con accento scritto;
      - imperativo **negativo**: pronomi **staccati prima** del verbo: **no me lo digas**, **no te sientes**, **no lo compres**.

      **Ordine**: indiretto prima del diretto (me lo, te la); **le / les + lo, la → se lo, se la**: No **se lo** digas a nadie.
    `,
    compare: `In italiano il «tu» negativo usa l'infinito («non parlare»); in spagnolo **mai l'infinito**: no hables. Errore tipico degli italiani: «No hablar» (che si legge solo sui cartelli impersonali: No fumar).`,
    examples: [
      ["No te preocupes, todo va a salir bien.", "Non preoccuparti, andrà tutto bene."],
      ["No me lo digas, ya lo sé.", "Non dirmelo, lo so già."],
      ["No toquéis nada.", "Non toccate niente."],
      ["Cómpralo, pero no lo compres caro.", "Compralo, ma non comprarlo caro."],
      ["No se lo cuentes a tu hermana.", "Non raccontarlo a tua sorella."],
    ],
    exercises: [
      { p: "(tú, hablar) No ___ tan alto.", a: ["hables"], e: "Negativo di tú = congiuntivo: no hables." },
      { p: "(tú, preocuparse) No ___ ___ .", a: ["te preocupes"], e: "Pronome prima del verbo: no te preocupes." },
      { p: "(vosotros, ir) ¡No os ___ todavía!", a: ["vayáis"], e: "ir → vayáis." },
      { p: "(tú, decir + me + lo, affermativo) ¡___!", a: ["Dímelo"], e: "Affermativo: pronomi attaccati, con accento: dímelo." },
      { p: "(tú, decir + me + lo, negativo) No ___ .", a: ["me lo digas"], e: "Negativo: pronomi prima: no me lo digas." },
      { p: "Non dirlo a lui: No ___ lo digas.", a: ["se"], e: "le + lo → se lo." },
      { p: "Quale frase è corretta?", a: ["No lo abras."], c: ["No lo abras.", "No ábrelo.", "No abrirlo."], e: "Negativo: pronome prima + congiuntivo.", w: { "No ábrelo.": "Il negativo non usa l'imperativo affermativo.", "No abrirlo.": "L'infinito negativo è un calco dall'italiano." } },
    ],
    tags: ["verbi", "pronomi"],
  },
  {
    structure: "hablaría · me gustaría · deberías",
    title: "Il condizionale semplice",
    text: `
      Si forma come il futuro: **infinito + -ía, -ías, -ía, -íamos, -íais, -ían**, uguale per tutte le coniugazioni.

      | persona | hablar | ser |
      | yo | hablaría | sería |
      | tú | hablarías | serías |
      | él / ella / usted | hablaría | sería |
      | nosotros | hablaríamos | seríamos |
      | vosotros | hablaríais | seríais |
      | ellos / ustedes | hablarían | serían |

      **Irregolari** (stessa radice del futuro): tendría, pondría, saldría, vendría, podría, sabría, habría, querría, haría, diría, cabría, valdría.

      **Usi**:
      - **cortesia**: ¿Podría ayudarme? Me gustaría un café.
      - **consigli**: Yo que tú, **iría** al médico. **Deberías** descansar.
      - **desideri e ipotesi**: Viviría en Sevilla. ¿Qué harías tú?
      - **futuro nel passato**: Dijo que **vendría** (disse che sarebbe venuto).
    `,
    compare: `Il «futuro nel passato» italiano usa il condizionale **composto** («disse che sarebbe venuto»); lo spagnolo il condizionale **semplice**: «Dijo que vendría». È uno degli errori più frequenti degli italiani: «habría venido» qui sarebbe sbagliato.`,
    examples: [
      ["Me gustaría reservar una mesa.", "Vorrei prenotare un tavolo."],
      ["Yo que tú, no lo compraría.", "Se fossi in te, non lo comprerei."],
      ["Deberías dormir más.", "Dovresti dormire di più."],
      ["Me dijo que me llamaría.", "Mi ha detto che mi avrebbe chiamato."],
      ["¿Qué harías con un millón de euros?", "Cosa faresti con un milione di euro?"],
    ],
    exercises: [
      { p: "Me ___ (gustar) viajar a Chile.", a: ["gustaría"], e: "gustar al condizionale: gustaría." },
      { p: "¿___ (poder, usted) abrir la ventana?", a: ["Podría"], e: "Cortesia: podría." },
      { p: "Tú ___ (deber) estudiar más.", a: ["deberías"], e: "Consiglio: deberías." },
      { p: "Yo que tú, se lo ___ (decir).", a: ["diría"], h: "radice irregolare dir-", e: "decir → diría." },
      { p: "Ana dijo que ___ (venir) a las ocho. (sarebbe venuta)", a: ["vendría"], e: "Futuro nel passato: condizionale semplice." },
      { p: "Nosotros ___ (hacer) un viaje largo.", a: ["haríamos"], e: "hacer → haríamos." },
      { p: "«Disse che avrebbe pagato lui»:", a: ["Dijo que pagaría él."], c: ["Dijo que pagaría él.", "Dijo que habría pagado él.", "Dijo que pagará él."], e: "Futuro nel passato → condizionale semplice.", w: { "Dijo que habría pagado él.": "Calco del condizionale composto italiano.", "Dijo que pagará él.": "Possibile solo se il pagamento è ancora nel futuro di chi parla; la forma standard nel racconto è pagaría." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "había hecho",
    title: "Il pretérito pluscuamperfecto",
    text: `
      Corrisponde al **trapassato prossimo** italiano: **haber all'imperfetto + participio**.

      | persona | haber | + participio |
      | yo | había | llegado |
      | tú | habías | comido |
      | él / ella / usted | había | salido |
      | nosotros | habíamos | visto |
      | vosotros | habíais | hecho |
      | ellos / ustedes | habían | dicho |

      Esprime un'azione **anteriore a un'altra passata**: Cuando llegué, el tren **ya había salido**.

      Usi tipici:
      - con **ya** (già) e **todavía no** (non ancora): Todavía no **había terminado**.
      - per spiegare cause nel racconto: Estaba cansado porque **había dormido** poco.
      - nelle esperienze: Nunca **había visto** algo así (non avevo mai visto niente del genere).
    `,
    compare: `Identico all'italiano, con le solite due differenze: ausiliare **sempre haber** (había ido = ero andato) e participio **invariabile** (Las chicas habían salido).`,
    examples: [
      ["Cuando llegamos, la película ya había empezado.", "Quando siamo arrivati, il film era già cominciato."],
      ["Nunca había probado el pulpo.", "Non avevo mai assaggiato il polpo."],
      ["Me dijo que había perdido las llaves.", "Mi disse che aveva perso le chiavi."],
      ["No había estado nunca en Asturias.", "Non ero mai stato nelle Asturie."],
    ],
    exercises: [
      { p: "Cuando llegué, ellos ya ___ (cenar).", a: ["habían cenado"], e: "habían + participio." },
      { p: "Nunca ___ (yo, ver) una ciudad tan bonita.", a: ["había visto"], e: "Participio irregolare: visto." },
      { p: "Estaba triste porque ___ (perder, él) el trabajo.", a: ["había perdido"], e: "Causa anteriore: pluscuamperfecto." },
      { p: "Las chicas ___ (salir) antes.", a: ["habían salido"], e: "Ausiliare haber, participio invariabile." },
      { p: "Quale frase è corretta?", a: ["Cuando llegó Ana, ya habíamos comido."], c: ["Cuando llegó Ana, ya habíamos comido.", "Cuando llegó Ana, ya éramos comido.", "Cuando llegó Ana, ya hemos comido."], e: "Anteriorità nel passato → pluscuamperfecto.", w: { "Cuando llegó Ana, ya éramos comido.": "L'ausiliare è haber.", "Cuando llegó Ana, ya hemos comido.": "Il perfecto non indica anteriorità rispetto a un passato." } },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "que · quien · donde · lo que · el que",
    title: "Le frasi relative",
    text: `
      | relativo | uso | esempio |
      | **que** | il più comune: persone e cose | El libro **que** leo. La chica **que** vive aquí. |
      | **quien / quienes** | persone, dopo preposizione o tra virgole | La persona **con quien** hablé. |
      | **el que / la que / los que / las que** | dopo preposizione; = colui che, quello che | La casa **en la que** vivo. **Los que** quieran, pueden venir. |
      | **lo que** | = ciò che, quello che (idea neutra) | **Lo que** dices es verdad. No entiendo **lo que** pasa. |
      | **donde** | luogo | El pueblo **donde** nací. |
      | **cuyo / cuya** | il cui (concorda con la cosa posseduta) | El autor **cuya** novela leí. |

      **Dopo una preposizione** non si usa «que» da solo: la casa **en la que** (o **donde**) vivo; el amigo **con el que / con quien** salgo.

      **Indicativo o congiuntivo?** Se l'antecedente è **conosciuto** → indicativo (Busco al chico que **trabaja** aquí); se è **ipotetico o sconosciuto** → congiuntivo (Busco un piso que **tenga** terraza). Questo punto si approfondisce al B2.
    `,
    compare: `«Ciò che / quello che» = **lo que** (mai «el que» per un'idea): «Quello che voglio è riposare» → **Lo que** quiero es descansar. E «il cui» = **cuyo**, che concorda come un aggettivo: la ciudad cuy**os** museos…`,
    examples: [
      ["El restaurante que me recomendaste estaba cerrado.", "Il ristorante che mi hai consigliato era chiuso."],
      ["Es la amiga con quien viajé a Perú.", "È l'amica con cui ho viaggiato in Perù."],
      ["Lo que más me gusta de Madrid es la gente.", "Quello che mi piace di più di Madrid è la gente."],
      ["Esta es la calle donde vivía de niño.", "Questa è la via dove abitavo da bambino."],
      ["Es un escritor cuyos libros son muy famosos.", "È uno scrittore i cui libri sono molto famosi."],
    ],
    exercises: [
      { p: "No entiendo ___ quieres decir. (ciò che)", a: ["lo que"], e: "Idea neutra: lo que." },
      { p: "La empresa en ___ trabajo es grande.", a: ["la que"], e: "Dopo preposizione: en la que." },
      { p: "El chico con ___ salgo es argentino. (persona)", a: ["quien", "el que"], e: "Persona dopo preposizione: con quien / con el que." },
      { p: "El pueblo ___ nací es muy pequeño.", a: ["donde", "en el que"], e: "Luogo: donde." },
      { p: "Una ciudad ___ playas son famosas. (le cui)", a: ["cuyas"], e: "cuyo concorda con playas: cuyas." },
      { p: "Busco un piso que ___ (tener) ascensor.", a: ["tenga"], h: "il piso non lo conosco ancora", e: "Antecedente ipotetico → congiuntivo." },
    ],
    tags: ["frasi"],
  },
  {
    structure: "cuando llegues · cuando llegas · cuando llegaste",
    title: "Cuando + congiuntivo (futuro)",
    text: `
      Dopo **cuando** e le altre congiunzioni di tempo, lo spagnolo usa il **congiuntivo** se l'azione è **futura**:

      | tempo | modo | esempio |
      | futuro | **congiuntivo** | Cuando **llegues**, llámame. |
      | abituale | indicativo presente | Cuando **llego** a casa, me ducho. |
      | passato | indicativo passato | Cuando **llegué**, no había nadie. |

      Stesse regole per: **en cuanto** (non appena), **hasta que** (finché), **mientras** (mentre, finché), **después de que**, **tan pronto como**, **siempre que** (ogni volta che).

      **Antes de que** vuole **sempre** il congiuntivo (l'azione non è ancora avvenuta): Vete antes de que **llueva**.

      **Mai il futuro dopo cuando**: ~~Cuando llegarás~~ → **Cuando llegues**.

      La domanda **¿cuándo?** (con accento) usa invece il futuro: ¿Cuándo **llegarás**?
    `,
    compare: `L'italiano usa il futuro: «quando arriverai, chiamami». Lo spagnolo **mai**: «cuando llegues». È l'errore numero uno degli italiani al livello B1. Pensa così: dopo cuando, futuro = congiuntivo presente.`,
    examples: [
      ["Cuando termine la carrera, buscaré trabajo.", "Quando finirò l'università, cercherò lavoro."],
      ["En cuanto sepa algo, te aviso.", "Appena so qualcosa, ti avviso."],
      ["Espera aquí hasta que vuelva.", "Aspetta qui finché torno."],
      ["Cuando era pequeño, vivía en el campo.", "Quando ero piccolo, vivevo in campagna."],
      ["Llámame antes de que salgas.", "Chiamami prima di uscire."],
    ],
    exercises: [
      { p: "Cuando ___ (tener, yo) tiempo, te escribiré.", a: ["tenga"], e: "Futuro → congiuntivo." },
      { p: "Cuando ___ (tener, yo) tiempo, leo. (di solito)", a: ["tengo"], e: "Abituale → indicativo." },
      { p: "Cuando ___ (llegar, nosotros) ayer, estaba lloviendo.", a: ["llegamos"], e: "Passato → indicativo." },
      { p: "En cuanto ___ (saber, tú) el resultado, dímelo.", a: ["sepas"], e: "en cuanto + futuro → congiuntivo." },
      { p: "Vámonos antes de que ___ (empezar) a llover.", a: ["empiece"], e: "antes de que + sempre congiuntivo; z → c." },
      { p: "Quale frase è corretta?", a: ["Cuando vengas a Milán, te enseño la ciudad."], c: ["Cuando vengas a Milán, te enseño la ciudad.", "Cuando vendrás a Milán, te enseño la ciudad.", "Cuando vienes a Milán, te enseño la ciudad."], e: "Futuro dopo cuando → congiuntivo.", w: { "Cuando vendrás a Milán, te enseño la ciudad.": "Il futuro dopo cuando è un calco dall'italiano.", "Cuando vienes a Milán, te enseño la ciudad.": "L'indicativo presente indica un'abitudine, non un evento futuro." } },
    ],
    tags: ["congiuntivo", "frasi"],
  },
  {
    structure: "para que + congiuntivo · porque · como",
    title: "Frasi finali e causali",
    text: `
      **Finali** (scopo):
      - stesso soggetto: **para + infinito** → Estudio **para aprender**.
      - soggetto diverso: **para que + congiuntivo** → Te lo explico **para que lo entiendas**.
      - anche: a fin de que, con el objetivo de que (formali).

      **Causali** (motivo):
      | connettivo | posizione | esempio |
      | **porque** | dopo la principale | No voy **porque** estoy cansado. |
      | **como** | **all'inizio** della frase | **Como** estaba cansado, no fui. |
      | **ya que / puesto que** | più formali, ovunque | **Ya que** estás aquí, ayúdame. |
      | **es que** | parlato, per giustificarsi | No puedo, **es que** tengo que trabajar. |
      | **por + nome / infinito** | causa | Lo despidieron **por llegar** tarde. |

      **Como** causale va sempre all'inizio (in italiano: «siccome»). Per chiedere il perché: **¿por qué?** (separato e accentato); la risposta: **porque** (unito).
    `,
    compare: `«Siccome» = **como** (mai «siccome» → «sicomo»!). E attenzione alle quattro grafie: **¿por qué?** (perché?, domanda), **porque** (perché, risposta), **el porqué** (il motivo), **por que** (raro: per cui).`,
    examples: [
      ["Te dejo mi coche para que no llegues tarde.", "Ti lascio la mia macchina perché tu non arrivi tardi."],
      ["Ahorro para comprarme una casa.", "Risparmio per comprarmi una casa."],
      ["Como no había mesa, nos fuimos.", "Siccome non c'era un tavolo, ce ne siamo andati."],
      ["Ya que lo preguntas, te lo digo.", "Visto che lo chiedi, te lo dico."],
      ["No sé el porqué de su decisión.", "Non so il perché della sua decisione."],
    ],
    exercises: [
      { p: "Hablo despacio para que me ___ (entender, tú).", a: ["entiendas"], e: "Soggetto diverso: para que + congiuntivo." },
      { p: "Voy a España para ___ (aprender) español.", a: ["aprender"], e: "Stesso soggetto: para + infinito." },
      { p: "___ llovía, nos quedamos en casa. (siccome)", a: ["Como"], e: "Causa all'inizio: como." },
      { p: "¿___ no viniste? (perché, domanda)", a: ["Por qué"], e: "Domanda: por qué, separato e accentato." },
      { p: "No vine ___ estaba enfermo.", a: ["porque"], e: "Risposta: porque." },
      { p: "Quale frase è corretta?", a: ["Te llamo para que me cuentes todo."], c: ["Te llamo para que me cuentes todo.", "Te llamo para que me cuentas todo.", "Te llamo para contarme todo."], e: "Soggetti diversi → para que + congiuntivo.", w: { "Te llamo para que me cuentas todo.": "Dopo para que ci vuole il congiuntivo.", "Te llamo para contarme todo.": "Con l'infinito il soggetto sarebbe lo stesso (io racconterei a me stesso)." } },
    ],
    tags: ["frasi", "congiuntivo"],
  },
  {
    structure: "dice que… · me preguntó si…",
    title: "Il discorso indiretto (al presente)",
    text: `
      Quando riferisci ciò che **qualcuno dice adesso** (verbo introduttivo al presente o al perfecto), i tempi **non cambiano**, cambiano solo persone, pronomi e indicatori:

      - «Estoy cansado.» → **Dice que está** cansado.
      - «Vendré mañana.» → **Dice que vendrá** mañana.

      **Domande**:
      - con interrogativo: «¿Dónde vives?» → Me pregunta **dónde vivo** (l'accento resta).
      - sì/no: «¿Tienes hambre?» → Me pregunta **si tengo** hambre.

      **Ordini e richieste** → **que + congiuntivo**:
      - «Llámame.» → Dice **que lo llame**.
      - «No hagáis ruido.» → Dice **que no hagamos** ruido.

      **Verbi introduttivi utili**: decir, contar, explicar, preguntar, pedir, recomendar, comentar, asegurar.
    `,
    compare: `Come in italiano («dice che è stanco»). Attenzione agli ordini: in italiano spesso «mi dice **di** chiamarlo», in spagnolo **Me dice que lo llame** (que + congiuntivo, non de + infinito).`,
    examples: [
      ["Marta dice que llegará tarde.", "Marta dice che arriverà tardi."],
      ["Me pregunta si quiero ir al cine.", "Mi chiede se voglio andare al cinema."],
      ["Mi madre dice que me ponga el abrigo.", "Mia madre mi dice di mettermi il cappotto."],
      ["Te pregunta cuándo vuelves.", "Ti chiede quando torni."],
    ],
    exercises: [
      { p: "«Tengo frío.» → Dice que ___ frío.", a: ["tiene"], e: "Il tempo resta presente, cambia la persona." },
      { p: "«¿Vienes?» → Me pregunta ___ voy.", a: ["si"], e: "Domanda sì/no → si." },
      { p: "«Cierra la puerta.» → Me dice que ___ la puerta.", a: ["cierre"], e: "Ordine → que + congiuntivo." },
      { p: "«¿Dónde está el baño?» → Pregunta ___ está el baño.", a: ["dónde"], e: "L'interrogativo mantiene l'accento." },
      { p: "«No gritéis.» → Dice que no ___ (nosotros).", a: ["gritemos"], e: "Ordine negativo → que no + congiuntivo." },
      { p: "Mi dice di aspettarlo:", a: ["Me dice que lo espere."], c: ["Me dice que lo espere.", "Me dice de esperarlo.", "Me dice que lo espero."], e: "Ordine riferito: que + congiuntivo.", w: { "Me dice de esperarlo.": "Calco dall'italiano «di».", "Me dice que lo espero.": "Con l'indicativo diventa un'informazione (dice che lo aspetto), non un ordine." } },
    ],
    tags: ["frasi"],
  },
  {
    structure: "creo que es · no creo que sea",
    title: "Opinioni: creo que / no creo que",
    text: `
      **Affermativo** (opinione, percezione, certezza) → **indicativo**:
      - creo que, pienso que, me parece que, opino que, estoy seguro de que, supongo que
      - Creo que **tienes** razón.

      **Negativo** → **congiuntivo**:
      - no creo que, no pienso que, no me parece que, no estoy seguro de que
      - No creo que **tengas** razón.

      **Dubbio** → sempre **congiuntivo**: dudo que, es posible que, puede que, es probable que.
      - **Puede que** llueva. **Es posible que** no venga.

      **Quizás / tal vez / a lo mejor**:
      - **a lo mejor** + indicativo (A lo mejor **viene**).
      - **quizás / tal vez** + indicativo o congiuntivo (più dubbio con il congiuntivo).
    `,
    compare: `Qui lo spagnolo è **opposto all'italiano**: «Credo che **sia** vero» (congiuntivo in italiano) → **Creo que es verdad** (indicativo in spagnolo!). Solo al negativo il congiuntivo: «No creo que sea verdad». Ripetilo finché diventa automatico: **creo que + indicativo**.`,
    examples: [
      ["Creo que el museo cierra a las seis.", "Credo che il museo chiuda alle sei."],
      ["No creo que el museo abra el lunes.", "Non credo che il museo apra il lunedì."],
      ["Me parece que es una buena idea.", "Mi sembra che sia una buona idea."],
      ["Dudo que consigamos entradas.", "Dubito che riusciamo a trovare i biglietti."],
      ["A lo mejor nos vemos en la fiesta.", "Magari ci vediamo alla festa."],
    ],
    exercises: [
      { p: "Creo que Juan ___ (estar) en casa.", a: ["está"], e: "creo que → indicativo." },
      { p: "No creo que Juan ___ (estar) en casa.", a: ["esté"], e: "no creo que → congiuntivo." },
      { p: "Pienso que ___ (ser) un buen plan.", a: ["es"], e: "pienso que → indicativo." },
      { p: "Es posible que ___ (llover) mañana.", a: ["llueva"], e: "Possibilità → congiuntivo." },
      { p: "A lo mejor ___ (ir, nosotros) a la playa.", a: ["vamos"], e: "a lo mejor + indicativo." },
      { p: "«Credo che abbia ragione» si dice…", a: ["Creo que tiene razón."], c: ["Creo que tiene razón.", "Creo que tenga razón.", "Creo de tener razón."], e: "Affermativo → indicativo.", w: { "Creo que tenga razón.": "Calco del congiuntivo italiano: in spagnolo è un errore.", "Creo de tener razón.": "Non si usa «de» + infinito." } },
      { p: "Dudo que ___ (venir, ellos).", a: ["vengan"], e: "dudar que → congiuntivo." },
    ],
    tags: ["congiuntivo"],
  },
  {
    structure: "ser listo ≠ estar listo",
    title: "Ser e estar: aggettivi che cambiano significato",
    text: `
      Alcuni aggettivi cambiano **significato** a seconda del verbo:

      | aggettivo | con ser | con estar |
      | listo | intelligente, sveglio | pronto |
      | malo | cattivo (persona), di cattiva qualità | malato; andato a male |
      | bueno | buono, bravo | buono (di sapore); attraente (colloquiale) |
      | rico | ricco | delizioso |
      | aburrido | noioso | annoiato |
      | cansado | faticoso | stanco |
      | despierto | sveglio (intelligente) | sveglio (non dorme) |
      | orgulloso | superbo | orgoglioso (di qualcosa) |
      | verde | verde (colore) | acerbo; inesperto |
      | interesado | interessato (a ottenere vantaggi) | interessato (a qualcosa) |
      | atento | gentile, premuroso | attento |
      | vivo | vivace, sveglio | vivo (non morto) |

      Ricorda la logica: **ser** = come è la persona o la cosa (identità, carattere); **estar** = come si trova adesso (stato, risultato).
    `,
    compare: `In italiano «essere» copre tutto, quindi il significato deve venire dal verbo spagnolo. Due trappole: «Soy aburrido» (sono noioso!) quando vuoi dire «Estoy aburrido» (mi annoio); «La paella es rica» si capisce, ma per dire «è squisita» si usa **está rica**.`,
    examples: [
      ["¿Estás listo? Nos vamos.", "Sei pronto? Andiamo."],
      ["Tu hermana es muy lista.", "Tua sorella è molto intelligente."],
      ["Esta película es aburrida.", "Questo film è noioso."],
      ["Estoy aburrido, no hay nada que hacer.", "Mi annoio, non c'è niente da fare."],
      ["La sopa está riquísima.", "La zuppa è buonissima."],
    ],
    exercises: [
      { p: "La cena ___ lista. (è pronta)", a: ["está"], e: "listo con estar = pronto." },
      { p: "Mi sobrino ___ muy listo. (intelligente)", a: ["es"], e: "listo con ser = intelligente." },
      { p: "El examen ___ aburrido. (noioso)", a: ["es"], e: "aburrido con ser = noioso." },
      { p: "Este jamón ___ muy rico. (delizioso)", a: ["está"], e: "rico con estar = delizioso." },
      { p: "Hoy no voy a clase, ___ malo. (malato)", a: ["estoy"], e: "malo con estar = malato." },
      { p: "«Sono molto orgogliosa di te» →", a: ["Estoy muy orgullosa de ti."], c: ["Estoy muy orgullosa de ti.", "Soy muy orgullosa de ti."], e: "Orgoglio per qualcosa: estar.", w: { "Soy muy orgullosa de ti.": "Con ser significa «sono superba»: carattere." } },
    ],
    tags: ["verbi", "ser/estar"],
  },
  {
    structure: "se vende · se habla español",
    title: "Il se impersonale e passivo",
    text: `
      **Se impersonale**: soggetto generico (si, la gente, uno). Il verbo è **alla 3ª singolare**.
      - **Se vive** bien en Valencia. ¿Cómo **se dice** «grazie»? Aquí no **se puede** fumar.

      **Se passivo** (pasiva refleja): il verbo concorda con la cosa:
      - **Se vende** piso. **Se venden** pisos.
      - **Se alquila** habitación. **Se buscan** camareros.

      **Altre forme impersonali** frequenti:
      - **3ª plurale**: **Dicen** que va a llover. Te **llaman** por teléfono (qualcuno ti chiama).
      - **uno / una** (con i verbi già riflessivi): **Uno se acostumbra** a todo.
      - **tú generico** (parlato): Cuando **vives** fuera, **aprendes** mucho.

      Se il verbo è già riflessivo (levantarse, acostumbrarse), il «se» impersonale non si raddoppia: si usa **uno / la gente**.
    `,
    compare: `Funziona come il «si» italiano: «si vive bene», «si vendono case». Differenza: in italiano «ci si alza presto»; in spagnolo **no** «se se levanta»: si dice **uno se levanta** o **la gente se levanta** temprano.`,
    examples: [
      ["En España se cena muy tarde.", "In Spagna si cena molto tardi."],
      ["Se alquilan apartamentos en la playa.", "Si affittano appartamenti al mare."],
      ["¿Cómo se escribe tu apellido?", "Come si scrive il tuo cognome?"],
      ["Dicen que el nuevo restaurante es buenísimo.", "Dicono che il nuovo ristorante sia buonissimo."],
      ["Uno se cansa de esperar.", "Ci si stanca di aspettare."],
    ],
    exercises: [
      { p: "En Italia ___ (comer) mucha pasta.", a: ["se come"], e: "Se impersonale: se come." },
      { p: "Se ___ (vender) coches usados.", a: ["venden"], e: "Concorda con coches: venden." },
      { p: "¿Cómo ___ ___ (decir) «tenedor» en italiano?", a: ["se dice"], e: "se dice." },
      { p: "___ que mañana hay huelga. (dicono)", a: ["Dicen"], e: "3ª plurale impersonale." },
      { p: "«Ci si abitua a tutto»:", a: ["Uno se acostumbra a todo."], c: ["Uno se acostumbra a todo.", "Se se acostumbra a todo.", "Se acostumbra a todo uno se."], e: "Con verbi riflessivi: uno se…", w: { "Se se acostumbra a todo.": "Il doppio se non esiste.", "Se acostumbra a todo uno se.": "Ordine sbagliato." } },
      { p: "Se ___ (necesitar) profesores de inglés.", a: ["necesitan"], e: "Plurale: se necesitan." },
    ],
    tags: ["verbi", "frasi"],
  },
  {
    structure: "ponerse · volverse · hacerse · quedarse · llegar a ser",
    title: "I verbi di cambiamento (diventare)",
    text: `
      Lo spagnolo non ha un unico «diventare»: si sceglie in base al **tipo di cambiamento**.

      | verbo | tipo di cambiamento | esempi |
      | **ponerse** + aggettivo | improvviso, temporaneo (emozioni, aspetto) | ponerse rojo, nervioso, triste, contento, enfermo |
      | **quedarse** + aggettivo | risultato di un fatto, spesso negativo | quedarse ciego, sordo, sin trabajo, embarazada, dormido, solo |
      | **volverse** + aggettivo | profondo, di carattere, spesso negativo | volverse loco, egoísta, desconfiado |
      | **hacerse** + nome / aggettivo | volontario, graduale (professione, idee, ricchezza) | hacerse médico, rico, famoso, vegetariano, mayor |
      | **llegar a ser** | dopo un percorso lungo, con sforzo | llegó a ser presidente |
      | **convertirse en** + nome | trasformazione | convertirse en un problema |

      Altri utili: **cumplir años** (compiere), **hacerse tarde** (farsi tardi), **ponerse a + infinito** (mettersi a).
    `,
    compare: `«È diventato rosso» → **se puso rojo**; «è diventato medico» → **se hizo médico**; «è diventato matto» → **se volvió loco**; «è rimasta incinta» → **se quedó embarazada** (attenzione: «embarazada» non significa imbarazzata!).`,
    examples: [
      ["Cuando la vi, me puse muy nervioso.", "Quando l'ho vista, sono diventato molto nervoso."],
      ["Se quedó sin trabajo el año pasado.", "È rimasto senza lavoro l'anno scorso."],
      ["Con los años se ha vuelto muy desconfiado.", "Con gli anni è diventato molto diffidente."],
      ["Mi prima se hizo vegetariana.", "Mia cugina è diventata vegetariana."],
      ["Llegó a ser director de la empresa.", "Arrivò a diventare direttore dell'azienda."],
    ],
    exercises: [
      { p: "Cuando habla en público, ___ ___ rojo. (diventa)", a: ["se pone"], e: "Cambiamento improvviso: ponerse." },
      { p: "Mi abuelo ___ ___ sordo. (è diventato, risultato)", a: ["se quedó", "se ha quedado"], e: "quedarse sordo." },
      { p: "Estudió mucho y ___ ___ abogado.", a: ["se hizo"], e: "Professione, sforzo volontario: hacerse." },
      { p: "Con tanto estrés ___ ___ ___ loco. (sto diventando)", a: ["me estoy volviendo"], e: "volverse loco." },
      { p: "Il bruco è diventato farfalla: La oruga ___ ___ en mariposa.", a: ["se convirtió"], e: "Trasformazione: convertirse en." },
      { p: "«Si è fatto tardi»:", a: ["Se ha hecho tarde."], c: ["Se ha hecho tarde.", "Se ha puesto tarde.", "Se ha vuelto tarde."], e: "Espressione fissa: hacerse tarde.", w: { "Se ha puesto tarde.": "ponerse si usa per emozioni e aspetto.", "Se ha vuelto tarde.": "volverse indica cambi di carattere." } },
    ],
    tags: ["verbi"],
  },
];
