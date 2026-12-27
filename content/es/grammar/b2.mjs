// Gramática B2.

export default [
  {
    structure: "hablara · comiera · tuviera · fuera",
    title: "L'imperfetto del congiuntivo",
    text: `
      Si forma dalla **3ª persona plurale dell'indefinido**: si toglie **-ron** e si aggiunge **-ra, -ras, -ra, -ramos, -rais, -ran**. Così tutte le irregolarità dell'indefinido passano al congiuntivo.

      | indefinido (ellos) | radice | yo | nosotros |
      | hablaron | habla- | hablara | habláramos |
      | comieron | comie- | comiera | comiéramos |
      | tuvieron | tuvie- | tuviera | tuviéramos |
      | fueron (ser / ir) | fue- | fuera | fuéramos |
      | dijeron | dije- | dijera | dijéramos |
      | pidieron | pidie- | pidiera | pidiéramos |
      | durmieron | durmie- | durmiera | durmiéramos |
      | leyeron | leye- | leyera | leyéramos |

      **nosotros** porta sempre l'accento: habl**á**ramos, tuvi**é**ramos.

      **Forma in -se**: esiste una seconda forma equivalente: hablase, comiese, tuviese, fuese. In Spagna si usano entrambe; la forma in **-ra** è più frequente nel parlato e l'unica in buona parte dell'America.

      **Quando si usa**: negli stessi casi del congiuntivo presente, ma quando il verbo principale è **al passato o al condizionale**: Quería que **vinieras**. Me gustaría que **vinieras**.
    `,
    compare: `Corrisponde al congiuntivo imperfetto italiano («volevo che tu venissi» → **quería que vinieras**). La differenza: in italiano ha una sola forma, in spagnolo due (vinieras / vinieses), e si costruisce dall'indefinido, non dall'infinito.`,
    examples: [
      ["Quería que me ayudaras con la mudanza.", "Volevo che mi aiutassi con il trasloco."],
      ["Me pidió que no dijera nada.", "Mi chiese di non dire niente."],
      ["Me gustaría que fuéramos juntos.", "Mi piacerebbe che andassimo insieme."],
      ["Era importante que lo supieran todos.", "Era importante che lo sapessero tutti."],
      ["Si tuviese tiempo, te ayudaría.", "Se avessi tempo, ti aiuterei."],
    ],
    exercises: [
      { p: "hablar → que yo ___ (forma in -ra)", a: ["hablara"], e: "hablaron → habla- → hablara." },
      { p: "tener → que tú ___", a: ["tuvieras", "tuvieses"], e: "tuvieron → tuvie- → tuvieras." },
      { p: "ser → que nosotros ___", a: ["fuéramos", "fuésemos"], h: "accento su nosotros", e: "fueron → fue- → fuéramos." },
      { p: "decir → que ellos ___", a: ["dijeran", "dijesen"], e: "dijeron → dije- → dijeran (senza i)." },
      { p: "Quería que ___ (venir, tú) a la fiesta.", a: ["vinieras", "vinieses"], e: "Principale al passato → congiuntivo imperfetto." },
      { p: "Me gustaría que ___ (hablar, vosotros) más despacio.", a: ["hablarais", "hablaseis"], e: "Principale al condizionale → congiuntivo imperfetto." },
      { p: "leer → que él ___", a: ["leyera", "leyese"], e: "leyeron → leye- → leyera." },
      { p: "Quale forma corrisponde a «tuviera»?", a: ["tuviese"], c: ["tuviese", "tuvese", "tenga"], e: "-ra e -se sono equivalenti.", w: { tuvese: "Manca la i: tuvie- + se.", tenga: "È il congiuntivo presente." } },
    ],
    tags: ["verbi", "congiuntivo"],
  },
  {
    structure: "si tuviera… haría · si hubiera tenido… habría hecho",
    title: "Il periodo ipotetico",
    text: `
      | tipo | si + … | principale | esempio |
      | **reale** | presente indicativo | presente / futuro / imperativo | Si **llueve**, **me quedo** en casa. |
      | **possibile** | **imperfetto congiuntivo** | **condizionale** | Si **tuviera** dinero, **viajaría**. |
      | **irreale passato** | **trapassato congiuntivo** | **condizionale composto** | Si **hubiera estudiado**, **habría aprobado**. |
      | **misto** | trapassato congiuntivo | condizionale semplice | Si **hubiera aceptado** el trabajo, ahora **viviría** en Madrid. |

      **Regole d'oro**:
      - dopo **si** (se) **mai** il futuro né il condizionale: ~~Si tendría~~ → **Si tuviera**.
      - **mai** il congiuntivo presente dopo si: ~~Si tenga~~.
      - nel parlato, nell'irreale passato si sente anche **hubiera** nella principale: Si lo hubiera sabido, **te lo hubiera dicho** (= habría dicho).

      **De + infinito** può sostituire «si»: **De haberlo sabido**, habría venido (se l'avessi saputo).
    `,
    compare: `Uguale all'italiano: «se avessi… farei», «se avessi avuto… avrei fatto». Gli errori tipici vengono dal parlato italiano: «se lo sapevo, venivo» (imperfetto indicativo) **non** si può fare in spagnolo: Si lo hubiera sabido, habría venido.`,
    examples: [
      ["Si me toca la lotería, dejo de trabajar.", "Se vinco alla lotteria, smetto di lavorare."],
      ["Si viviera en Sevilla, iría a la playa cada fin de semana.", "Se vivessi a Siviglia, andrei al mare ogni fine settimana."],
      ["Si hubieras llegado antes, habrías visto a Laura.", "Se fossi arrivato prima, avresti visto Laura."],
      ["Si hubiera estudiado Medicina, ahora sería médico.", "Se avessi studiato medicina, ora sarei medico."],
      ["De haberlo sabido, no habría venido.", "Se l'avessi saputo, non sarei venuto."],
    ],
    exercises: [
      { p: "Si ___ (tener, yo) más tiempo, aprendería ruso.", a: ["tuviera", "tuviese"], e: "Possibile: si + congiuntivo imperfetto." },
      { p: "Si tuviera más tiempo, ___ (aprender) ruso.", a: ["aprendería"], e: "Principale: condizionale." },
      { p: "Si ___ (saber, yo) la verdad, te lo habría dicho.", a: ["hubiera sabido", "hubiese sabido"], e: "Irreale passato: trapassato congiuntivo." },
      { p: "Si hace buen tiempo, ___ (ir, nosotros) a la playa.", a: ["iremos", "vamos"], e: "Reale: presente o futuro." },
      { p: "Si hubieras venido, te ___ (divertir).", a: ["habrías divertido", "hubieras divertido"], e: "Irreale passato: condizionale composto." },
      { p: "Quale frase è corretta?", a: ["Si fuera rico, compraría una casa."], c: ["Si fuera rico, compraría una casa.", "Si sería rico, compraría una casa.", "Si sea rico, compraré una casa."], e: "si + congiuntivo imperfetto, principale al condizionale.", w: { "Si sería rico, compraría una casa.": "Mai il condizionale dopo si.", "Si sea rico, compraré una casa.": "Mai il congiuntivo presente dopo si." } },
      { p: "Si hubiera aceptado el trabajo, ahora ___ (vivir, yo) en Londres.", a: ["viviría"], e: "Periodo misto: conseguenza nel presente → condizionale semplice." },
    ],
    tags: ["congiuntivo", "frasi"],
  },
  {
    structure: "quiero que venga · quería que viniera",
    title: "La concordanza dei tempi",
    text: `
      Il tempo del congiuntivo nella subordinata dipende dal tempo del verbo principale.

      | verbo principale | subordinata (contemporanea o posteriore) | subordinata (anteriore) |
      | presente, futuro, perfecto, imperativo | **presente** congiuntivo: que venga | **perfecto** congiuntivo: que haya venido |
      | indefinido, imperfetto, pluscuamperfecto, condizionale | **imperfetto** congiuntivo: que viniera | **trapassato** congiuntivo: que hubiera venido |

      Esempi:
      - Espero que **llegue** bien. / Espero que **haya llegado** bien.
      - Esperaba que **llegara** bien. / Esperaba que **hubiera llegado** bien.
      - Me gustaría que **vinieras**. / Me habría gustado que **vinieras**.

      **Eccezione naturale**: se il fatto è ancora attuale o futuro, il presente congiuntivo è possibile anche dopo un passato: Me pidió que lo **llame** mañana (domani non è ancora arrivato).

      Il **perfecto de subjuntivo** si forma con **haya, hayas, haya, hayamos, hayáis, hayan + participio**.
    `,
    compare: `Le regole coincidono con quelle italiane. La differenza è d'uso: dove l'italiano parlato tende a evitare il congiuntivo, lo spagnolo lo mantiene sempre. E il perfecto de subjuntivo (**haya hecho**) è molto più frequente dell'italiano «abbia fatto».`,
    examples: [
      ["No creo que haya terminado todavía.", "Non credo che abbia già finito."],
      ["No creía que hubiera terminado.", "Non credevo che avesse finito."],
      ["Le dije que me esperara en la puerta.", "Gli dissi di aspettarmi alla porta."],
      ["Me alegro de que hayas aprobado.", "Sono contento che tu sia stato promosso."],
      ["Me habría gustado que me lo contaras.", "Mi sarebbe piaciuto che me lo raccontassi."],
    ],
    exercises: [
      { p: "Quiero que ___ (venir, tú).", a: ["vengas"], e: "Principale al presente → congiuntivo presente." },
      { p: "Quería que ___ (venir, tú).", a: ["vinieras", "vinieses"], e: "Principale al passato → congiuntivo imperfetto." },
      { p: "Espero que ___ (dormir, tú) bien anoche.", a: ["hayas dormido"], e: "Fatto anteriore, principale al presente → perfecto de subjuntivo." },
      { p: "Dudaba que ___ (decir, él) la verdad. (prima)", a: ["hubiera dicho", "hubiese dicho"], e: "Anteriore, principale al passato → trapassato congiuntivo." },
      { p: "Me gustaría que me ___ (llamar, tú) más.", a: ["llamaras", "llamases"], e: "Condizionale → congiuntivo imperfetto." },
      { p: "Me alegro de que ___ (aprobar, vosotros).", a: ["hayáis aprobado"], e: "Fatto già avvenuto: perfecto de subjuntivo." },
    ],
    tags: ["congiuntivo"],
  },
  {
    structure: "dijo que estaba · dijo que vendría · dijo que había ido",
    title: "Il discorso indiretto al passato",
    text: `
      Se il verbo introduttivo è al **passato** (dijo, contó, preguntó), i tempi si spostano «indietro»:

      | discorso diretto | indiretto (dijo que…) |
      | presente: «Estoy cansado» | **imperfetto**: estaba cansado |
      | perfecto / indefinido: «He perdido / Perdí el tren» | **pluscuamperfecto**: había perdido |
      | futuro: «Vendré» | **condizionale**: vendría |
      | imperfetto: «Vivía en Roma» | resta: vivía |
      | imperativo: «Llámame» | **congiuntivo imperfetto**: que lo llamara |
      | congiuntivo presente: «Espero que venga» | **congiuntivo imperfetto**: esperaba que viniera |

      **Cambiano anche gli indicatori di tempo e luogo**:
      hoy → **aquel día**; ayer → **el día anterior**; mañana → **al día siguiente**; aquí → **allí**; este → **aquel**; ahora → **entonces**.

      **Verbi introduttivi più precisi**: afirmar, asegurar, reconocer, admitir, negar, sugerir, advertir, prometer, confesar, quejarse de.
    `,
    compare: `Come in italiano («disse che era stanco», «disse che sarebbe venuto»), con la solita differenza: il futuro nel passato è il **condizionale semplice** (vendría), non composto («sarebbe venuto»).`,
    examples: [
      ["Me dijo que estaba muy ocupado.", "Mi disse che era molto occupato."],
      ["Nos contó que había vivido en México.", "Ci raccontò che aveva vissuto in Messico."],
      ["Prometió que llegaría a tiempo.", "Promise che sarebbe arrivato in tempo."],
      ["Me pidió que le enviara el informe al día siguiente.", "Mi chiese di mandargli la relazione il giorno dopo."],
      ["Preguntó si alguien había visto sus llaves.", "Chiese se qualcuno avesse visto le sue chiavi."],
    ],
    exercises: [
      { p: "«Tengo hambre.» → Dijo que ___ hambre.", a: ["tenía"], e: "Presente → imperfetto." },
      { p: "«He perdido el móvil.» → Dijo que ___ el móvil.", a: ["había perdido"], e: "Perfecto → pluscuamperfecto." },
      { p: "«Te llamaré.» → Dijo que me ___ .", a: ["llamaría"], e: "Futuro → condizionale." },
      { p: "«Cierra la ventana.» → Me pidió que ___ la ventana.", a: ["cerrara", "cerrase"], e: "Imperativo → congiuntivo imperfetto." },
      { p: "«Mañana voy a Toledo.» → Dijo que ___ iba a Toledo.", a: ["al día siguiente"], e: "mañana → al día siguiente." },
      { p: "«¿Has comido?» → Me preguntó si ___ .", a: ["había comido"], e: "Domanda sì/no: si + pluscuamperfecto." },
    ],
    tags: ["frasi"],
  },
  {
    structure: "busco a alguien que hable… · no hay nadie que sepa…",
    title: "Congiuntivo nelle frasi relative",
    text: `
      Nelle relative la scelta dipende da **che cosa sai dell'antecedente**:

      | antecedente | modo | esempio |
      | conosciuto, esistente | **indicativo** | Tengo un amigo que **habla** chino. |
      | sconosciuto, cercato, ipotetico | **congiuntivo** | Busco a alguien que **hable** chino. |
      | negato (nadie, nada, ningún) | **congiuntivo** | No hay nadie que **hable** chino. |
      | indefinito generale | **congiuntivo** | Haz lo que **quieras**. |

      **Formule utilissime con il congiuntivo**:
      - lo que quieras (quello che vuoi), como quieras (come vuoi), cuando quieras, donde quieras;
      - el que llegue primero… (chi arriverà primo…);
      - **sea como sea** (comunque sia), **pase lo que pase** (qualunque cosa accada), **digan lo que digan** (dicano quel che dicano).

      Nota la **a personale**: Busco **a** una persona (persona concreta) / Busco una persona (qualsiasi).
    `,
    compare: `L'italiano fa la stessa distinzione («cerco qualcuno che parli cinese» / «conosco qualcuno che parla cinese»), ma nel parlato spesso usa l'indicativo in entrambi i casi. In spagnolo la differenza è **obbligatoria**: Busco un hotel que **tenga** piscina.`,
    examples: [
      ["Necesitamos un piso que tenga tres habitaciones.", "Ci serve un appartamento che abbia tre stanze."],
      ["Vivimos en un piso que tiene tres habitaciones.", "Abitiamo in un appartamento che ha tre stanze."],
      ["No conozco a nadie que haya estado en Bolivia.", "Non conosco nessuno che sia stato in Bolivia."],
      ["Haz lo que te parezca mejor.", "Fai ciò che ti sembra meglio."],
      ["Pase lo que pase, te apoyaré.", "Qualunque cosa succeda, ti appoggerò."],
    ],
    exercises: [
      { p: "Busco un hotel que ___ (estar) cerca del centro.", a: ["esté"], e: "Antecedente cercato → congiuntivo." },
      { p: "Me alojo en un hotel que ___ (estar) cerca del centro.", a: ["está"], e: "Antecedente conosciuto → indicativo." },
      { p: "No hay nada que me ___ (gustar) más.", a: ["guste"], e: "Antecedente negato → congiuntivo." },
      { p: "Ven cuando ___ (querer, tú).", a: ["quieras"], e: "Formula indefinita: cuando quieras." },
      { p: "___ lo que digan, no cambiaré de opinión. (dicano quel che dicano)", a: ["Digan"], h: "lo stesso verbo due volte", e: "Digan lo que digan." },
      { p: "Quale frase è corretta?", a: ["¿Hay alguien aquí que sepa alemán?"], c: ["¿Hay alguien aquí que sepa alemán?", "¿Hay alguien aquí que sabe alemán?", "¿Hay alguien aquí que saber alemán?"], e: "Non sai se esiste: congiuntivo.", w: { "¿Hay alguien aquí que sabe alemán?": "L'indicativo darebbe per scontato che esista.", "¿Hay alguien aquí que saber alemán?": "Ci vuole un verbo coniugato." } },
    ],
    tags: ["congiuntivo", "frasi"],
  },
  {
    structure: "aunque llueve · aunque llueva",
    title: "Le frasi concessive",
    text: `
      **Aunque** (anche se, sebbene) può reggere indicativo o congiuntivo, e il significato cambia:

      | modo | significato | esempio |
      | **indicativo** | il fatto è **vero e conosciuto** | Aunque **llueve**, salgo. (piove davvero) |
      | **congiuntivo presente** | fatto **possibile** o **non importante** | Aunque **llueva**, saldré. (anche se dovesse piovere) |
      | **congiuntivo imperfetto** | fatto **improbabile o irreale** | Aunque **lloviera**, saldría. |
      | **congiuntivo trapassato** | irreale nel passato | Aunque **hubiera llovido**, habría salido. |

      Altre concessive:
      - **a pesar de que** / **pese a que** (nonostante): stesse regole di aunque;
      - **a pesar de + infinito / nome**: A pesar de estar cansado, fue.
      - **por mucho que / por más que + congiuntivo** (per quanto): Por mucho que insistas, no iré.
      - **aun así** (ciononostante), **y eso que + indicativo** (e pensare che): Ha suspendido, y eso que estudió mucho.
      - **si bien** (formale, + indicativo): Si bien es caro, merece la pena.
    `,
    compare: `«Sebbene» in italiano vuole sempre il congiuntivo («sebbene piova»). In spagnolo **aunque + indicativo** è normale quando il fatto è certo: **Aunque es tarde, me quedo** (è tardi, ma resto). Il congiuntivo aggiunge l'idea di «anche se fosse».`,
    examples: [
      ["Aunque estoy cansado, voy a ir a la fiesta.", "Anche se sono stanco, andrò alla festa."],
      ["Aunque me lo pidas de rodillas, no te lo daré.", "Anche se me lo chiedessi in ginocchio, non te lo darei."],
      ["A pesar de que hacía frío, nos bañamos.", "Nonostante facesse freddo, abbiamo fatto il bagno."],
      ["Por mucho que lo intente, no me sale.", "Per quanto ci provi, non mi riesce."],
      ["No aprobó, y eso que estudió todo el verano.", "Non è stato promosso, e pensare che ha studiato tutta l'estate."],
    ],
    exercises: [
      { p: "Aunque ___ (ser) caro, lo compro. (so che è caro)", a: ["es"], e: "Fatto vero → indicativo." },
      { p: "Aunque ___ (ser) caro, lo compraré. (non so il prezzo)", a: ["sea"], e: "Fatto possibile → congiuntivo." },
      { p: "Por mucho que ___ (correr, tú), no llegarás a tiempo.", a: ["corras"], e: "por mucho que + congiuntivo." },
      { p: "___ estar enfermo, fue a trabajar. (nonostante)", a: ["A pesar de"], e: "a pesar de + infinito." },
      { p: "Aunque ___ (tener, yo) un millón de euros, no me compraría ese coche. (irreale)", a: ["tuviera", "tuviese"], e: "Irreale → congiuntivo imperfetto." },
      { p: "«Ha perso, e pensare che era il favorito»:", a: ["Ha perdido, y eso que era el favorito."], c: ["Ha perdido, y eso que era el favorito.", "Ha perdido, y eso que fuera el favorito.", "Ha perdido, a pesar de era el favorito."], e: "y eso que + indicativo.", w: { "Ha perdido, y eso que fuera el favorito.": "Dopo y eso que il fatto è certo: indicativo.", "Ha perdido, a pesar de era el favorito.": "a pesar de vuole infinito o nome; con un verbo coniugato: a pesar de que." } },
    ],
    tags: ["congiuntivo", "frasi"],
  },
  {
    structure: "estará en casa · serían las diez",
    title: "Futuro e condizionale di probabilità",
    text: `
      Il **futuro** e il **condizionale** servono anche a fare **supposizioni**:

      | supposizione su… | tempo | esempio | = |
      | il presente | **futuro semplice** | ¿Dónde está Ana? — **Estará** en casa. | probablemente está |
      | un passato recente (perfecto) | **futuro composto** | **Habrá perdido** el tren. | probablemente ha perdido |
      | il passato (imperfetto, indefinido) | **condizionale semplice** | **Serían** las diez cuando llegó. | probablemente eran |
      | un passato anteriore | **condizionale composto** | **Habría bebido** demasiado. | probablemente había bebido |

      Si usa molto anche in domanda, per esprimere dubbio o sorpresa: **¿Quién será** a estas horas? (chi sarà a quest'ora?). **¿Qué hora será?**

      Altri modi di esprimere probabilità: **deber de + infinito** (Debe de tener 40 años), **seguramente, probablemente, igual** (colloquiale: Igual llega tarde).
    `,
    compare: `Il futuro di probabilità esiste anche in italiano («sarà a casa», «avrà perso il treno»), ma l'italiano non usa il **condizionale** per le supposizioni sul passato: **Serían las diez** = «saranno state le dieci / erano circa le dieci».`,
    examples: [
      ["No contesta. Estará durmiendo.", "Non risponde. Starà dormendo."],
      ["Tiene mala cara. Habrá dormido poco.", "Ha una brutta cera. Avrà dormito poco."],
      ["Cuando volvimos serían las tres de la mañana.", "Quando siamo tornati saranno state le tre di notte."],
      ["¿Quién será a estas horas?", "Chi sarà a quest'ora?"],
      ["No vino a la cena; estaría cansado.", "Non è venuto a cena; sarà stato stanco."],
    ],
    exercises: [
      { p: "¿Cuántos años tiene? — No sé, ___ (tener) unos cincuenta.", a: ["tendrá"], e: "Supposizione sul presente → futuro." },
      { p: "Juan no ha llegado. ___ (perder) el autobús.", a: ["Habrá perdido"], e: "Supposizione su un passato recente → futuro composto." },
      { p: "Cuando se casaron, ___ (tener) unos veinte años.", a: ["tendrían"], e: "Supposizione sul passato → condizionale." },
      { p: "¿Qué hora ___ (ser)? (mi chiedo)", a: ["será"], e: "Domanda di dubbio: será." },
      { p: "«Probablemente è malato» →", a: ["Estará enfermo."], c: ["Estará enfermo.", "Estaría enfermo.", "Esté enfermo."], e: "Presente → futuro di probabilità.", w: { "Estaría enfermo.": "Il condizionale suppone sul passato (sarà stato malato).", "Esté enfermo.": "Il congiuntivo da solo non esprime supposizione." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "llevar + gerundio · acabar de · volver a · dejar de",
    title: "Perifrasi verbali avanzate",
    text: `
      | perifrasi | significato | esempio |
      | **llevar + gerundio** | da quanto tempo dura un'azione | **Llevo** tres años **estudiando** español. |
      | **seguir / continuar + gerundio** | continuare | **Sigue lloviendo**. |
      | **acabar de + infinito** | avere appena fatto | **Acabo de llegar**. |
      | **volver a + infinito** | rifare | **No volveré a hacerlo**. |
      | **dejar de + infinito** | smettere | **He dejado de fumar**. |
      | **ponerse a + infinito** | mettersi a, iniziare all'improvviso | **Se puso a llorar**. |
      | **estar a punto de + infinito** | stare per | **Estoy a punto de salir**. |
      | **tener + participio** | risultato accumulato | **Tengo escritas** veinte páginas. |
      | **llevar + participio** | risultato finora | **Llevo leídos** tres libros este mes. |
      | **ir + gerundio** | progressione graduale | **Voy entendiendo** mejor. |
      | **andar + gerundio** | attività ripetuta, un po' dispersiva | **Anda diciendo** que se va. |
      | **soler + infinito** | abitudine | **Suelo cenar** a las nueve. |
      | **echarse a + infinito** | scoppiare a | **Se echó a reír**. |

      Con **tener / llevar + participio** il participio **concorda** con l'oggetto: tengo escrit**as** veinte página**s**.
    `,
    compare: `**Llevar + gerundio** non esiste in italiano: «studio spagnolo da tre anni» → **Llevo tres años estudiando español**. **Volver a** sostituisce il prefisso «ri-»: rileggere = **volver a leer**. **Soler** = «di solito»: Suelo levantarme temprano.`,
    examples: [
      ["Llevamos dos horas esperando.", "Aspettiamo da due ore."],
      ["Acabo de hablar con tu madre.", "Ho appena parlato con tua madre."],
      ["Ha vuelto a llamar el técnico.", "Ha richiamato il tecnico."],
      ["Estaba a punto de dormirme cuando sonó el teléfono.", "Stavo per addormentarmi quando squillò il telefono."],
      ["Poco a poco voy acostumbrándome al horario español.", "Poco a poco mi sto abituando agli orari spagnoli."],
    ],
    exercises: [
      { p: "Vivo a Madrid da due anni: ___ dos años viviendo en Madrid.", a: ["Llevo"], e: "llevar + periodo + gerundio." },
      { p: "Ho appena finito: ___ ___ terminar.", a: ["Acabo de"], e: "acabar de + infinito." },
      { p: "Non lo rifarò: No ___ ___ hacerlo.", a: ["volveré a"], e: "volver a + infinito = di nuovo." },
      { p: "Ha smesso di piovere: Ha ___ ___ llover.", a: ["dejado de"], e: "dejar de + infinito." },
      { p: "Di solito ceno tardi: ___ cenar tarde.", a: ["Suelo"], e: "soler + infinito." },
      { p: "Stiamo per partire: Estamos ___ ___ ___ salir.", a: ["a punto de"], e: "estar a punto de." },
      { p: "Ho già scritto dieci pagine: Tengo ___ diez páginas.", a: ["escritas"], e: "Il participio concorda: escritas." },
    ],
    tags: ["verbi"],
  },
  {
    structure: "fue construido · está construido",
    title: "La passiva con ser e con estar",
    text: `
      **Passiva con ser** (azione): **ser + participio + por + agente**. Il participio concorda con il soggetto.
      - El puente **fue construido** en 1890 **por** un ingeniero francés.
      - Las cartas **fueron enviadas** ayer.

      È tipica della lingua scritta, dei giornali e della storia. Nel parlato si preferisce la **pasiva refleja** (Se construyó el puente en 1890) o la **forma attiva** (Lo construyó un ingeniero francés).

      **Passiva con estar** (risultato): **estar + participio** descrive lo **stato** risultante, senza agente:
      - La puerta **está cerrada** (è chiusa: stato).
      - La puerta **fue cerrada** a las diez (fu chiusa: azione).

      **Attenzione**: con ser passivo **non** si usa il presente per azioni puntuali nel parlato («la tienda es abierta» è sbagliato: **está abierta** / **se abre**).
    `,
    compare: `L'italiano usa «essere» per entrambe («la porta è chiusa»; «la porta fu chiusa»), e anche «venire» (la porta viene chiusa). Lo spagnolo distingue: **estar** per lo stato, **ser** per l'azione; e «venire» passivo non esiste: si usa **se** (La puerta se cierra a las diez).`,
    examples: [
      ["La Sagrada Familia fue diseñada por Gaudí.", "La Sagrada Familia fu progettata da Gaudí."],
      ["El museo está cerrado los lunes.", "Il museo è chiuso il lunedì."],
      ["Los ladrones fueron detenidos por la policía.", "I ladri furono arrestati dalla polizia."],
      ["El problema ya está resuelto.", "Il problema è già risolto."],
      ["Aquí se habla español.", "Qui si parla spagnolo."],
    ],
    exercises: [
      { p: "El Quijote ___ escrito por Cervantes.", a: ["fue"], e: "Azione storica con agente: ser (fue)." },
      { p: "El informe ya ___ terminado. (stato)", a: ["está"], e: "Risultato: estar." },
      { p: "Las ventanas ___ abiertas. (stato attuale)", a: ["están"], e: "Stato: estar + participio concordato." },
      { p: "La ley ___ aprobada ayer por el Parlamento.", a: ["fue"], e: "Azione con agente: ser." },
      { p: "«Il negozio viene aperto alle nove» nel parlato:", a: ["La tienda se abre a las nueve."], c: ["La tienda se abre a las nueve.", "La tienda viene abierta a las nueve.", "La tienda es abierta a las nueve."], e: "Nel parlato: se impersonale/passivo.", w: { "La tienda viene abierta a las nueve.": "venir non forma il passivo in spagnolo.", "La tienda es abierta a las nueve.": "Grammaticale ma innaturale nel parlato." } },
    ],
    tags: ["verbi", "ser/estar"],
  },
  {
    structure: "ojalá · como si · quizás",
    title: "Ojalá, como si e le espressioni di dubbio",
    text: `
      **Ojalá** (magari) + congiuntivo; il tempo indica quanto il desiderio è realizzabile:
      | forma | significato | esempio |
      | ojalá + presente | possibile, futuro | Ojalá **apruebe**. |
      | ojalá + perfecto | possibile, già avvenuto (non so) | Ojalá **haya aprobado**. |
      | ojalá + imperfetto | improbabile o impossibile ora | Ojalá **estuvieras** aquí. |
      | ojalá + trapassato | impossibile, passato | Ojalá **hubiera estudiado** más. |

      **Como si** (come se) vuole **solo l'imperfetto o il trapassato del congiuntivo**:
      - Habla **como si fuera** el jefe. Me miró **como si no me hubiera visto nunca**.

      **Quizás / tal vez / posiblemente / probablemente**: indicativo (più sicuro) o congiuntivo (più dubbio); **posto dopo il verbo** sempre indicativo: Vendrá, quizás.

      **A lo mejor / igual** (colloquiale): sempre **indicativo**.

      **Puede (ser) que / es posible que**: sempre congiuntivo.
    `,
    compare: `«Magari fossi qui!» → **¡Ojalá estuvieras aquí!**: stessa logica dell'italiano. «Come se» → **como si + congiuntivo imperfetto**, mai il presente: ~~como si es~~ → **como si fuera**.`,
    examples: [
      ["Ojalá nos toque la lotería.", "Magari vincessimo alla lotteria (speriamo di vincere)."],
      ["Ojalá tuviera más tiempo libre.", "Magari avessi più tempo libero."],
      ["Ojalá no hubiera dicho eso.", "Magari non avessi detto quello."],
      ["Gasta como si fuera millonario.", "Spende come se fosse milionario."],
      ["Quizás tengas razón, no lo sé.", "Forse hai ragione, non lo so."],
    ],
    exercises: [
      { p: "Ojalá ___ (hacer) buen tiempo el sábado.", a: ["haga"], e: "Desiderio possibile → congiuntivo presente." },
      { p: "Ojalá ___ (ser, yo) más alto. (impossibile)", a: ["fuera", "fuese"], e: "Desiderio irreale → imperfetto." },
      { p: "Me trata como si ___ (ser, yo) un niño.", a: ["fuera", "fuese"], e: "como si + congiuntivo imperfetto." },
      { p: "Hizo como si no me ___ (ver). (prima)", a: ["hubiera visto", "hubiese visto"], e: "Anteriorità: trapassato." },
      { p: "A lo mejor ___ (venir, ellos) más tarde.", a: ["vienen"], e: "a lo mejor + indicativo." },
      { p: "Puede que ___ (llegar, ella) tarde.", a: ["llegue"], e: "puede que + congiuntivo." },
      { p: "Ojalá ___ (venir, tú) ayer a la fiesta. (non sei venuto)", a: ["hubieras venido", "hubieses venido"], e: "Passato impossibile → trapassato." },
    ],
    tags: ["congiuntivo"],
  },
  {
    structure: "le / lo · se lo · se me olvidó",
    title: "Le e lo, e i valori di se",
    text: `
      **Leísmo**: nella norma, **lo / la** sono complemento diretto, **le** indiretto. In gran parte della Spagna però si usa **le** come diretto per una **persona maschile**: **Le** vi ayer (= lo vi). È accettato dalla RAE (leísmo de persona), ma in America si dice sempre **lo**. Non accettati: **laísmo** (~~La dije~~ → Le dije) e **loísmo**.

      **I valori di «se»**:
      | valore | esempio |
      | riflessivo | Se lava. Se ducha. |
      | reciproco | Se quieren mucho. (si vogliono bene) |
      | pronominale | Se va. Se queja. Se arrepiente. |
      | **le / les → se** davanti a lo, la | **Se lo** di (= le di eso). |
      | impersonale | Se vive bien. |
      | passivo | Se venden pisos. |
      | **involontario** (accidenti) | **Se me olvidó**. **Se le cayó** el vaso. **Se nos rompió** el coche. |
      | intensivo / aspettuale | **Se comió** toda la tarta. **Se bebió** dos litros. |

      Il **se involontario** è utilissimo: presenta l'azione come un incidente, non come colpa. Struttura: **se + pronome indiretto (a chi succede) + verbo concordato con la cosa**: Se **me** perdi**eron** las llaves.
    `,
    compare: `«Mi si è rotto il telefono» funziona in italiano esattamente come **se me rompió el móvil**. Ma lo spagnolo lo usa molto di più: «ho dimenticato» suona quasi sempre **se me olvidó**, «ho perso le chiavi» → **se me perdieron las llaves**.`,
    examples: [
      ["Se me olvidó tu cumpleaños, lo siento.", "Mi sono dimenticato del tuo compleanno, scusa."],
      ["A Pedro se le cayó el móvil al agua.", "A Pedro è caduto il cellulare in acqua."],
      ["Se nos acabó la leche.", "Ci è finito il latte."],
      ["¿Le has dado el regalo a Ana? — Sí, se lo di ayer.", "Hai dato il regalo ad Ana? — Sì, gliel'ho dato ieri."],
      ["Se comió una pizza entera él solo.", "Si è mangiato una pizza intera da solo."],
    ],
    exercises: [
      { p: "Mi sono cadute le chiavi: Se ___ cayeron las llaves.", a: ["me"], e: "se + me + verbo concordato con le chiavi." },
      { p: "Ci si è rotta la macchina: Se nos ___ el coche.", a: ["rompió"], e: "Concorda con el coche (singolare)." },
      { p: "Gliel'ho detto (a lui, la cosa): ___ lo dije.", a: ["Se"], e: "le + lo → se lo." },
      { p: "Si vogliono molto bene (reciproco): ___ quieren mucho.", a: ["Se"], e: "Valore reciproco." },
      { p: "A Lucía le si è dimenticato l'ombrello: A Lucía se ___ olvidó el paraguas.", a: ["le"], e: "Indiretto: le." },
      { p: "Quale frase è nella norma per «Ho visto Juan»?", a: ["Lo vi.", "Le vi."], c: ["Lo vi.", "Le vi.", "La vi."], e: "Lo vi (norma) e Le vi (leísmo accettato in Spagna per persona maschile).", w: { "La vi.": "La si riferisce a una donna." } },
    ],
    tags: ["pronomi"],
  },
  {
    structure: "en primer lugar · por un lado · en cambio · es decir",
    title: "I connettivi testuali",
    text: `
      Per scrivere e argomentare a livello B2:

      | funzione | connettivi |
      | ordinare | en primer lugar, en segundo lugar, por último, para empezar, para terminar |
      | aggiungere | además, asimismo, también, incluso, por otra parte, encima (colloquiale) |
      | opporre | sin embargo, no obstante, en cambio, por el contrario, mientras que |
      | contrapporre due lati | por un lado… por otro (lado)… |
      | causa | ya que, puesto que, dado que, debido a, a causa de |
      | conseguenza | por lo tanto, por eso, así que, de modo que, por consiguiente |
      | spiegare | es decir, o sea, en otras palabras |
      | esemplificare | por ejemplo, como, en concreto |
      | concludere | en conclusión, en resumen, en definitiva, al fin y al cabo |
      | opinione | en mi opinión, a mi juicio, desde mi punto de vista, (no) estoy de acuerdo con |

      **Attenzione**: **en cambio** = invece (contrasto), non «in cambio» (che si dice **a cambio**). **Encima** colloquiale = per giunta. **O sea** è molto frequente nel parlato: «cioè».
    `,
    compare: `Molti connettivi sono «falsi amici» parziali: **sin embargo** = tuttavia (non «senza embargo»); **en cambio** = invece; **pues** = allora/beh (non «poiché»); **sino** = ma (dopo una negazione: No es rojo, **sino** azul).`,
    examples: [
      ["Por un lado, el turismo trae dinero; por otro, encarece la vivienda.", "Da un lato il turismo porta soldi; dall'altro fa salire i prezzi delle case."],
      ["Yo prefiero el mar; mi pareja, en cambio, prefiere la montaña.", "Io preferisco il mare; il mio partner invece preferisce la montagna."],
      ["Llegó tarde y, encima, sin disculparse.", "È arrivato tardi e, per giunta, senza scusarsi."],
      ["No es italiano, sino argentino.", "Non è italiano, ma argentino."],
      ["En resumen, es una buena propuesta.", "In sintesi, è una buona proposta."],
    ],
    exercises: [
      { p: "Me gusta el café; mi hermano, en ___ , prefiere el té.", a: ["cambio"], e: "en cambio = invece." },
      { p: "No es blanco, ___ gris.", a: ["sino"], e: "Dopo una negazione: sino." },
      { p: "Hacía frío y, ___ , empezó a llover. (per giunta)", a: ["encima", "además"], e: "encima (colloquiale) / además." },
      { p: "Es mi primo, ___ , el hijo de mi tío. (cioè)", a: ["es decir", "o sea"], e: "Spiegare: es decir / o sea." },
      { p: "Por un lado es barato; por ___ , está lejos.", a: ["otro"], e: "por un lado… por otro." },
      { p: "«Sin embargo» significa…", a: ["tuttavia"], c: ["tuttavia", "senza dubbio", "inoltre"], e: "sin embargo = tuttavia.", w: { "senza dubbio": "Sarebbe «sin duda».", inoltre: "Sarebbe «además»." } },
    ],
    tags: ["frasi", "connettivi"],
  },
  {
    structure: "lo bueno · lo + aggettivo + que",
    title: "Lo + aggettivo: il neutro",
    text: `
      **Lo + aggettivo maschile singolare** crea un nome astratto: «la cosa…, l'aspetto…».
      - **Lo bueno** es que… (la cosa buona è che…)
      - **Lo malo** / **lo peor** / **lo mejor** / **lo importante** / **lo difícil** / **lo curioso**…
      - **Lo mío** (la mia parte, le mie cose), **lo de ayer** (la faccenda di ieri).

      **Lo + aggettivo / avverbio + que** (= quanto, enfatico): l'aggettivo **concorda** con il nome!
      - No sabes **lo cansada** que estoy. (non sai quanto sono stanca)
      - Mira **lo rápido** que corre. (guarda quanto corre veloce)
      - Me sorprendió **lo grandes** que eran las casas.

      **Lo que** = ciò che (vedi B1) e **lo de** + nome / infinito = la faccenda di: **Lo de tu hermano** me preocupa.
    `,
    compare: `L'italiano usa «il bello è che…», «il difficile è…»; lo spagnolo **lo**: **lo bueno** (mai «el bueno», che sarebbe «il buono», una persona). E «non sai quanto è bella» → **No sabes lo bonita que es**.`,
    examples: [
      ["Lo mejor del viaje fue la comida.", "La cosa migliore del viaggio è stato il cibo."],
      ["Lo difícil es empezar.", "Il difficile è cominciare."],
      ["No te imaginas lo contentos que están.", "Non immagini quanto sono contenti."],
      ["¿Te has enterado de lo de Marta?", "Hai saputo della faccenda di Marta?"],
      ["Lo malo es que no tengo coche.", "Il brutto è che non ho la macchina."],
    ],
    exercises: [
      { p: "___ importante es la salud.", a: ["Lo"], e: "Lo + aggettivo = la cosa importante." },
      { p: "No sabes lo ___ (cansado) que está Ana.", a: ["cansada"], e: "L'aggettivo concorda con Ana." },
      { p: "Mira lo ___ (alto) que son tus hijos.", a: ["altos"], e: "Concorda con hijos." },
      { p: "___ peor fue el viaje de vuelta.", a: ["Lo"], e: "Lo peor." },
      { p: "¿Sabes algo de ___ de Juan? (la faccenda)", a: ["lo"], e: "lo de + nome." },
    ],
    tags: ["frasi"],
  },
  {
    structure: "habré terminado · habría ido",
    title: "Futuro composto e condizionale composto",
    text: `
      **Futuro composto** (futuro perfecto): **habré, habrás, habrá, habremos, habréis, habrán + participio**.
      - azione futura **anteriore** a un'altra o a un momento: Para el lunes **habré terminado** el informe.
      - **probabilità** su un passato recente: **Habrá salido** (sarà uscito).

      **Condizionale composto** (condicional perfecto): **habría, habrías, habría, habríamos, habríais, habrían + participio**.
      - azione **irreale nel passato**: Yo **habría ido**, pero no me invitaron.
      - principale del periodo ipotetico irreale: Si hubiera podido, **habría venido**.
      - **probabilità** su un passato anteriore: Ya **habría salido** cuando llamaste.
      - consigli a posteriori: Yo que tú, **habría aceptado**.

      Nel parlato di molte zone il condizionale composto si sostituisce con **hubiera + participio**: Yo **hubiera ido**.
    `,
    compare: `Identici all'italiano «avrò finito», «sarei andato». Unica differenza costante: sempre **haber** (habré ido = sarò andato) e participio invariabile. Non confondere con il futuro nel passato, che vuole il condizionale **semplice** (dijo que vendría).`,
    examples: [
      ["A las nueve ya habremos cenado.", "Alle nove avremo già cenato."],
      ["Cuando llegues, ya habré salido.", "Quando arriverai, sarò già uscito."],
      ["Yo, en tu lugar, habría dicho la verdad.", "Io, al posto tuo, avrei detto la verità."],
      ["Habría venido, pero tenía fiebre.", "Sarei venuto, ma avevo la febbre."],
      ["¿Dónde habré dejado las gafas?", "Dove avrò lasciato gli occhiali?"],
    ],
    exercises: [
      { p: "Para junio ___ (terminar, yo) la carrera.", a: ["habré terminado"], e: "Futuro anteriore a un momento: futuro composto." },
      { p: "Yo en tu lugar no lo ___ (hacer).", a: ["habría hecho"], e: "Irreale passato: condizionale composto." },
      { p: "¿Dónde ___ (poner, yo) el móvil? (mi chiedo)", a: ["habré puesto"], e: "Probabilità su un passato recente." },
      { p: "Si me hubieras avisado, ___ (ir, yo).", a: ["habría ido", "hubiera ido"], e: "Periodo ipotetico irreale." },
      { p: "Cuando lleguemos, la película ya ___ (empezar).", a: ["habrá empezado"], e: "Futuro anteriore." },
    ],
    tags: ["verbi"],
  },
];
