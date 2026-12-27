// Situaciones C1.

export default [
  {
    title: "Una presentazione formale",
    place: "En un congreso profesional en Valencia",
    register: "usted / ustedes, registro formale",
    intro: `
      Presenti i risultati di un progetto davanti a un pubblico di professionisti a un congresso di Valencia. Devi aprire, strutturare la presentazione, gestire le domande difficili e chiudere.
      Imparerai il lessico della presentazione e del registro formale. Grammatica: **connettivi formali**, **nominalizzazione**, **frasi scisse** per l'enfasi, **condizionali alternative** (siempre y cuando, en caso de que).
    `,
    goals: [
      "Aprire e annunciare la struttura: En primer lugar… A continuación…",
      "Mettere in rilievo i dati chiave: Lo que conviene destacar es…",
      "Rispondere a una domanda critica senza perdere la calma",
      "Concludere e ringraziare",
    ],
    dialogue: [
      { s: "Moderador", de: "A continuación, tiene la palabra el ingeniero Rossi, que nos presentará los resultados del proyecto Agua Limpia.", it: "Ora ha la parola l'ingegner Rossi, che ci presenterà i risultati del progetto Agua Limpia." },
      { s: "Tú", you: true, de: "Muchas gracias. Buenos días a todos. Antes de nada, quisiera agradecer a la organización la oportunidad de estar hoy aquí.", it: "Grazie mille. Buongiorno a tutti. Prima di tutto, vorrei ringraziare l'organizzazione per l'opportunità di essere qui oggi.", note: "Quisiera: congiuntivo imperfetto di cortesia." },
      { s: "Tú", you: true, de: "La presentación se divide en tres partes. En primer lugar, expondré el contexto; a continuación, los resultados; y, por último, las conclusiones y los próximos pasos.", it: "La presentazione si divide in tre parti. In primo luogo esporrò il contesto; poi i risultati; e infine le conclusioni e i prossimi passi." },
      { s: "Tú", you: true, de: "Lo que conviene destacar es que el consumo de agua se ha reducido un treinta por ciento en dieciocho meses.", it: "Ciò che conviene sottolineare è che il consumo d'acqua si è ridotto del trenta per cento in diciotto mesi.", note: "Frase scissa: Lo que… es que…" },
      { s: "Tú", you: true, de: "Cabe señalar, no obstante, que estos datos corresponden a la fase piloto y habrá que confirmarlos a mayor escala.", it: "Va segnalato, tuttavia, che questi dati si riferiscono alla fase pilota e bisognerà confermarli su scala più ampia." },
      { s: "Asistente", de: "Una pregunta: ¿no cree que el coste de la implantación hace inviable el proyecto para municipios pequeños?", it: "Una domanda: non crede che il costo dell'implementazione renda il progetto insostenibile per i comuni piccoli?" },
      { s: "Tú", you: true, de: "Es una pregunta muy pertinente. No es que el coste no sea relevante, sino que se amortiza en menos de cuatro años, siempre y cuando se cuente con financiación europea.", it: "È una domanda molto pertinente. Non è che il costo non sia rilevante, ma si ammortizza in meno di quattro anni, purché si disponga di finanziamenti europei.", note: "No es que + congiuntivo, sino que + indicativo; siempre y cuando + congiuntivo." },
      { s: "Asistente", de: "¿Y en caso de que esa financiación no llegue?", it: "E nel caso in cui quei finanziamenti non arrivino?" },
      { s: "Tú", you: true, de: "En ese supuesto, proponemos un modelo de implantación por fases que permite repartir la inversión. Lo detallamos en el informe que les facilitaremos al final.", it: "In quell'ipotesi, proponiamo un modello di implementazione a fasi che permette di distribuire l'investimento. Lo spieghiamo nel dettaglio nella relazione che vi forniremo alla fine." },
      { s: "Tú", you: true, de: "Para concluir, me gustaría subrayar que fue la colaboración con los ayuntamientos lo que hizo posible el éxito del proyecto. Quedo a su disposición para cualquier consulta. Muchas gracias por su atención.", it: "Per concludere, vorrei sottolineare che è stata la collaborazione con i comuni a rendere possibile il successo del progetto. Resto a disposizione per qualsiasi domanda. Grazie mille per l'attenzione." },
    ],
    phrases: [
      { de: "Antes de nada, quisiera agradecer…", it: "Prima di tutto, vorrei ringraziare…" },
      { de: "En primer lugar… A continuación… Por último…", it: "In primo luogo… Poi… Infine…" },
      { de: "Lo que conviene destacar es que…", it: "Ciò che conviene sottolineare è che…" },
      { de: "Cabe señalar que…", it: "Va segnalato che…" },
      { de: "Es una pregunta muy pertinente.", it: "È una domanda molto pertinente." },
      { de: "En ese supuesto…", it: "In quell'ipotesi…" },
      { de: "Para concluir… / Quedo a su disposición.", it: "Per concludere… / Resto a disposizione." },
      { de: "Muchas gracias por su atención.", it: "Grazie per l'attenzione." },
    ],
    pitfalls: [
      { wrong: "Quiero ringraziare a la organización.", right: "Quisiera agradecer a la organización…", why: "Ringraziare = agradecer; e quisiera è più cortese." },
      { wrong: "Il consumo si è ridotto del 30%: …se ha reducido del treinta por ciento.", right: "…se ha reducido un treinta por ciento / en un treinta por ciento.", why: "Con le variazioni percentuali si usa un / en, non «del»." },
      { wrong: "No es que el coste no es relevante.", right: "No es que el coste no sea relevante.", why: "No es que + congiuntivo." },
      { wrong: "Fue la colaboración que hizo posible…", right: "Fue la colaboración lo que hizo posible…", why: "Frase scissa con un nome astratto: lo que (o la que)." },
    ],
    culture: `
      Nelle presentazioni in Spagna si apprezzano chiarezza e un tocco personale; l'umorismo misurato è benvenuto. Il turno di domande si chiama **turno de preguntas** o **coloquio**.
      Valencia ospita la **Ciudad de las Artes y las Ciencias** di Calatrava, sede frequente di congressi. Nell'ambito tecnico l'acqua è un tema caldo: la Spagna è tra i paesi europei più esposti alla siccità.
    `,
    exercises: [
      { p: "___ agradecer a todos su presencia. (vorrei, cortese)", a: ["Quisiera"], e: "Quisiera: forma -ra di cortesia." },
      { p: "Lo que conviene ___ es el ahorro de agua. (sottolineare)", a: ["destacar", "subrayar"], e: "destacar / subrayar." },
      { p: "No es que ___ (ser) caro, sino que no es rentable.", a: ["sea"], e: "No es que + congiuntivo." },
      { p: "Es viable, siempre y cuando se ___ (contar) con ayudas.", a: ["cuente"], e: "siempre y cuando + congiuntivo; contar → cuente." },
      { p: "Va segnalato che…: ___ señalar que…", a: ["Cabe"], e: "Cabe + infinito (formale)." },
      { p: "«Quedo a su disposición» significa…", a: ["Resto a disposizione"], c: ["Resto a disposizione", "Resto qui seduto", "Lascio a voi la decisione"], e: "Formula di chiusura formale.", w: { "Resto qui seduto": "Senso letterale.", "Lascio a voi la decisione": "Sarebbe «lo dejo a su criterio»." } },
    ],
    words: ["congreso", "exponer", "destacar", "caber", "fase", "pertinente", "amortizar", "financiación", "supuesto", "subrayar"],
  },
  {
    title: "La negoziazione di un contratto",
    place: "En una sala de reuniones en Bilbao",
    register: "usted, registro formale e diplomatico",
    intro: `
      Rappresenti un'azienda italiana che vuole un contratto di fornitura con un'impresa basca. Il prezzo, i tempi di consegna e le penali sono ancora da definire: devi negoziare senza rompere la relazione.
      Imparerai il linguaggio della trattativa: proporre, concedere, porre condizioni, rifiutare con diplomazia. Grammatica: **condizionale di cortesia**, **le agradecería que + congiuntivo imperfetto**, **condizionali alternative** (a cambio de que, a no ser que), **concessive**.
    `,
    goals: [
      "Esporre la tua posizione con fermezza e cortesia",
      "Porre condizioni: Estaríamos dispuestos a… siempre que…",
      "Rifiutare senza chiudere: Lamentablemente no podemos…, pero…",
      "Riassumere l'accordo raggiunto",
    ],
    dialogue: [
      { s: "Sra. Echeverría", de: "Hemos estudiado su propuesta con detenimiento. Sin embargo, el precio nos parece algo elevado.", it: "Abbiamo studiato la sua proposta con attenzione. Tuttavia, il prezzo ci sembra un po' alto." },
      { s: "Tú", you: true, de: "Entiendo su postura. Tenga en cuenta, no obstante, que nuestro precio incluye la instalación y dos años de mantenimiento.", it: "Capisco la sua posizione. Tenga conto, tuttavia, che il nostro prezzo include l'installazione e due anni di manutenzione." },
      { s: "Sra. Echeverría", de: "Aun así, la competencia nos ofrece condiciones similares por un ocho por ciento menos.", it: "Ciononostante, la concorrenza ci offre condizioni simili per un otto per cento in meno." },
      { s: "Tú", you: true, de: "Estaríamos dispuestos a revisar el precio, siempre que el contrato tuviera una duración mínima de tres años.", it: "Saremmo disposti a rivedere il prezzo, purché il contratto avesse una durata minima di tre anni.", note: "Concordanza: condizionale nella principale → congiuntivo imperfetto (tuviera)." },
      { s: "Sra. Echeverría", de: "Tres años es mucho compromiso. ¿De qué descuento estaríamos hablando?", it: "Tre anni sono un impegno grande. Di che sconto staremmo parlando?" },
      { s: "Tú", you: true, de: "Podríamos llegar a un cinco por ciento. A cambio, le agradecería que nos garantizaran un volumen mínimo de pedidos.", it: "Potremmo arrivare a un cinque per cento. In cambio, le sarei grato se ci garantiste un volume minimo di ordini.", note: "Le agradecería que + congiuntivo imperfetto." },
      { s: "Sra. Echeverría", de: "Eso es razonable. Pero hay otro punto: necesitaríamos los plazos de entrega reducidos a cuatro semanas.", it: "È ragionevole. Ma c'è un altro punto: avremmo bisogno dei tempi di consegna ridotti a quattro settimane." },
      { s: "Tú", you: true, de: "Lamentablemente, cuatro semanas no es viable con la producción actual. Lo que sí podemos ofrecerle son seis semanas con penalización en caso de retraso.", it: "Purtroppo, quattro settimane non è fattibile con la produzione attuale. Ciò che possiamo offrirle sono sei settimane con penale in caso di ritardo.", note: "Rifiuto + alternativa: Lo que sí podemos…" },
      { s: "Sra. Echeverría", de: "Bien. Si incluyen esa cláusula de penalización, podríamos aceptar las seis semanas.", it: "Bene. Se includete quella clausola di penale, potremmo accettare le sei settimane." },
      { s: "Tú", you: true, de: "Perfecto. Entonces, si le parece, recapitulo: contrato de tres años, descuento del cinco por ciento, volumen mínimo garantizado y entrega en seis semanas con penalización.", it: "Perfetto. Allora, se le va bene, ricapitolo: contratto di tre anni, sconto del cinque per cento, volume minimo garantito e consegna in sei settimane con penale." },
      { s: "Sra. Echeverría", de: "Correcto. Pásenos el borrador y lo revisará nuestro departamento jurídico.", it: "Corretto. Ci passi la bozza e la rivedrà il nostro ufficio legale." },
      { s: "Tú", you: true, de: "Se lo enviaremos antes del viernes. Ha sido un placer negociar con ustedes.", it: "Ve la invieremo entro venerdì. È stato un piacere negoziare con voi." },
    ],
    phrases: [
      { de: "Hemos estudiado su propuesta con detenimiento.", it: "Abbiamo studiato la sua proposta con attenzione." },
      { de: "Entiendo su postura, no obstante…", it: "Capisco la sua posizione, tuttavia…" },
      { de: "Estaríamos dispuestos a…, siempre que…", it: "Saremmo disposti a…, purché…" },
      { de: "A cambio, le agradecería que…", it: "In cambio, le sarei grato se…" },
      { de: "Lamentablemente, no es viable…", it: "Purtroppo non è fattibile…" },
      { de: "Lo que sí podemos ofrecerle es…", it: "Ciò che possiamo offrirle è…" },
      { de: "Si le parece, recapitulo.", it: "Se le va bene, ricapitolo." },
      { de: "el borrador / la cláusula / la penalización / el plazo de entrega", it: "la bozza / la clausola / la penale / il termine di consegna" },
    ],
    pitfalls: [
      { wrong: "Siempre que el contrato tiene tres años.", right: "Siempre que el contrato tenga / tuviera tres años.", why: "siempre que (purché) + congiuntivo; dopo un condizionale, imperfetto." },
      { wrong: "Lo sconto: el escuento.", right: "El descuento.", why: "Sconto = descuento." },
      { wrong: "La bozza: la bozza.", right: "El borrador.", why: "Bozza = borrador." },
      { wrong: "Le agradecería que nos garantizan…", right: "Le agradecería que nos garantizaran…", why: "Dopo il condizionale: congiuntivo imperfetto." },
    ],
    culture: `
      Nei Paesi Baschi la cultura d'impresa è nota per la serietà e per le **cooperative** (il gruppo Mondragón è il più grande del mondo). Le trattative sono dirette ma molto attente alla parola data.
      Molti cognomi baschi (Echeverría, Etxeberria, Goikoetxea) hanno grafie in spagnolo e in **euskera**; la lingua basca, non indoeuropea, è co-ufficiale nella comunità autonoma.
    `,
    exercises: [
      { p: "Estaríamos dispuestos, siempre que el contrato ___ (durar) tres años.", a: ["durara", "durase"], e: "Dopo il condizionale → congiuntivo imperfetto." },
      { p: "Le agradecería que nos ___ (enviar, ustedes) el borrador.", a: ["enviaran", "enviasen"], e: "Le agradecería que + congiuntivo imperfetto." },
      { p: "Lo sconto: el ___", a: ["descuento"], e: "descuento." },
      { p: "Purtroppo: ___", a: ["Lamentablemente", "Desafortunadamente", "Por desgracia"], e: "lamentablemente / por desgracia." },
      { p: "Lo que ___ podemos ofrecer es un descuento. (enfasi: sì che)", a: ["sí"], e: "Lo que sí podemos… = enfasi sull'alternativa." },
      { p: "«Con detenimiento» significa…", a: ["con attenzione, a fondo"], c: ["con attenzione, a fondo", "con ritardo", "con detenzione"], e: "detenimiento = cura, attenzione.", w: { "con ritardo": "Sarebbe «con retraso».", "con detenzione": "Falso amico." } },
    ],
    words: ["negociar", "postura", "dispuesto", "descuento", "pedido", "plazo", "penalización", "cláusula", "borrador", "recapitular"],
  },
  {
    title: "Un'intervista alla radio",
    place: "En un programa de Radio Nacional",
    register: "usted, registro colto ma parlato",
    intro: `
      Sei ospite di un programma radiofonico culturale per parlare della tua esperienza di italiano che vive in Spagna e delle somiglianze tra le due culture. La giornalista fa domande personali e anche un po' provocatorie.
      Imparerai a raccontare, a sfumare le opinioni e a reagire con ironia. Grammatica: **congiuntivo nei casi complessi** (el hecho de que, no es que), **periodo ipotetico misto**, **enfasi e ordine delle parole**, **verbi con preposizione**.
    `,
    goals: [
      "Raccontare il tuo percorso con naturalezza",
      "Sfumare un'opinione: Hasta cierto punto… / Depende de…",
      "Gestire una domanda provocatoria con eleganza",
      "Usare espressioni idiomatiche al momento giusto",
    ],
    dialogue: [
      { s: "Periodista", de: "Hoy nos acompaña un italiano que lleva tres años viviendo en Madrid. Bienvenido al programa.", it: "Oggi è con noi un italiano che vive a Madrid da tre anni. Benvenuto nel programma." },
      { s: "Tú", you: true, de: "Muchas gracias por invitarme. Es un placer.", it: "Grazie mille per l'invito. È un piacere." },
      { s: "Periodista", de: "Dicen que italianos y españoles nos parecemos mucho. ¿Está de acuerdo?", it: "Dicono che italiani e spagnoli si somiglino molto. È d'accordo?" },
      { s: "Tú", you: true, de: "Hasta cierto punto. Nos parecemos en la manera de vivir en la calle y de disfrutar de la comida, pero no es que seamos iguales: acostumbrarme a los horarios, por ejemplo, me costó muchísimo.", it: "Fino a un certo punto. Ci somigliamo nel modo di vivere per strada e di godersi il cibo, ma non è che siamo uguali: abituarmi agli orari, per esempio, mi è costato moltissimo.", note: "parecerse en; no es que + congiuntivo; costar + infinito = fare fatica a." },
      { s: "Periodista", de: "¿Cenar a las diez de la noche?", it: "Cenare alle dieci di sera?" },
      { s: "Tú", you: true, de: "Exacto. Los primeros meses me moría de hambre a las ocho. Ahora, en cambio, si me invitan a cenar a las ocho, me parece que es la hora de la merienda.", it: "Esatto. I primi mesi morivo di fame alle otto. Adesso invece, se mi invitano a cena alle otto, mi sembra l'ora della merenda." },
      { s: "Periodista", de: "Una pregunta un poco provocadora: ¿qué es lo que menos le gusta de España?", it: "Una domanda un po' provocatoria: qual è la cosa che le piace di meno della Spagna?" },
      { s: "Tú", you: true, de: "Me pone en un compromiso… El hecho de que todo el mundo hable a la vez en las reuniones al principio me desconcertaba. Aunque, si lo pienso bien, en Italia pasa lo mismo.", it: "Mi mette in difficoltà… Il fatto che tutti parlino contemporaneamente nelle riunioni all'inizio mi disorientava. Anche se, a pensarci bene, in Italia succede lo stesso.", note: "El hecho de que + congiuntivo." },
      { s: "Periodista", de: "Y si no hubiera venido a España, ¿dónde estaría ahora?", it: "E se non fosse venuto in Spagna, dove sarebbe adesso?" },
      { s: "Tú", you: true, de: "Si no hubiera aceptado aquel trabajo, seguramente seguiría en Milán, quejándome de la niebla. Fue el sol de Madrid lo que me convenció, para qué negarlo.", it: "Se non avessi accettato quel lavoro, probabilmente sarei ancora a Milano, a lamentarmi della nebbia. È stato il sole di Madrid a convincermi, inutile negarlo.", note: "Periodo misto: si + trapassato congiuntivo, condizionale semplice. Frase scissa: Fue… lo que…" },
      { s: "Periodista", de: "Para terminar: ¿una palabra española que no tenga traducción al italiano?", it: "Per finire: una parola spagnola che non abbia traduzione in italiano?" },
      { s: "Tú", you: true, de: "«Sobremesa». En Italia también nos quedamos charlando después de comer, pero no tenemos una palabra para ello. Y eso que lo practicamos muchísimo.", it: "«Sobremesa». Anche in Italia restiamo a chiacchierare dopo pranzo, ma non abbiamo una parola per questo. E pensare che lo pratichiamo moltissimo." },
    ],
    phrases: [
      { de: "Hasta cierto punto.", it: "Fino a un certo punto." },
      { de: "No es que…, sino que…", it: "Non è che…, ma…" },
      { de: "Me pone en un compromiso.", it: "Mi mette in difficoltà." },
      { de: "Si lo pienso bien…", it: "A pensarci bene…" },
      { de: "para qué negarlo", it: "inutile negarlo" },
      { de: "Y eso que…", it: "E pensare che…" },
      { de: "morirse de hambre / de risa / de ganas", it: "morire di fame / dal ridere / dalla voglia" },
      { de: "la merienda", it: "la merenda" },
    ],
    pitfalls: [
      { wrong: "Nos parecemos a la manera de vivir.", right: "Nos parecemos en la manera de vivir.", why: "parecerse a alguien (a qualcuno), parecerse en algo (in qualcosa)." },
      { wrong: "El hecho de que todos hablan…", right: "El hecho de que todos hablen…", why: "El hecho de que + congiuntivo." },
      { wrong: "Fue el sol que me convenció.", right: "Fue el sol lo que me convenció.", why: "Frase scissa: lo que / el que." },
      { wrong: "Me compromete (= mi mette in imbarazzo).", right: "Me pone en un compromiso.", why: "«Comprometer» significa impegnare o compromettere; per una domanda imbarazzante: poner en un compromiso." },
    ],
    culture: `
      **Radio Nacional de España** (RNE) e la **Cadena SER** sono le radio più ascoltate; i programmi culturali e di attualità hanno ancora molto seguito, soprattutto di notte e nel fine settimana.
      La **merienda** (merenda del pomeriggio, verso le 18) esiste anche per gli adulti e colma il lungo intervallo tra il pranzo delle 14–15 e la cena delle 21–22.
    `,
    exercises: [
      { p: "No es que no me ___ (gustar), es que no tengo tiempo.", a: ["guste"], e: "No es que + congiuntivo." },
      { p: "Si no hubiera venido, ahora ___ (vivir, yo) en Milán.", a: ["viviría"], e: "Periodo misto: conseguenza presente → condizionale semplice." },
      { p: "Te pareces mucho ___ tu madre.", a: ["a"], e: "parecerse a alguien." },
      { p: "Fue la comida ___ ___ me convenció.", a: ["lo que", "la que"], e: "Frase scissa." },
      { p: "El hecho de que ___ (llegar, él) tarde no es grave.", a: ["llegue", "haya llegado"], e: "El hecho de que + congiuntivo." },
      { p: "«Me muero de risa» significa…", a: ["Muoio dal ridere"], c: ["Muoio dal ridere", "Ho paura di morire", "Rido della morte"], e: "morirse de risa = morire dal ridere.", w: { "Ho paura di morire": "Senso letterale sbagliato.", "Rido della morte": "Non è questo il senso." } },
    ],
    words: ["periodista", "parecerse", "hasta cierto punto", "costar", "merienda", "provocador", "compromiso", "desconcertar", "niebla", "charlar"],
  },
  {
    title: "Umorismo e ironia in Messico",
    place: "En una cantina de Ciudad de México",
    register: "tú, registro colloquiale messicano",
    intro: `
      Sei a Città del Messico con Diego e Fernanda, due colleghi messicani, in una **cantina** dopo il lavoro. La conversazione è piena di ironia, doppi sensi gentili e messicanismi.
      Imparerai a cogliere l'ironia, a rispondere con umorismo e a capire il lessico messicano più comune. Grammatica: **diminutivi affettivi** (ahorita, cafecito), **lessico di varietà** (¿mande?, órale, padre, chamba), **ironia con il condizionale e il futuro**.
    `,
    goals: [
      "Riconoscere l'ironia e rispondere a tono",
      "Capire i messicanismi più comuni",
      "Usare i diminutivi con valore affettivo",
      "Sapere quando una parola cambia significato tra Spagna e Messico",
    ],
    dialogue: [
      { s: "Diego", de: "¿Qué onda? ¿Cómo te trató la chamba hoy?", it: "Come va? Come ti ha trattato il lavoro oggi?", note: "«¿Qué onda?» = come va? «Chamba» = lavoro (Messico)." },
      { s: "Tú", you: true, de: "Uf, fatal. Tuve tres juntas seguidas. Si llego a saber que aquí hay tantas reuniones, me quedo en Milán.", it: "Uff, malissimo. Ho avuto tre riunioni di fila. Se avessi saputo che qui ci sono così tante riunioni, restavo a Milano.", note: "«Junta» = riunione (Messico). «Si llego a saber…» = se l'avessi saputo (colloquiale)." },
      { s: "Fernanda", de: "¡Ay, pobrecito! Tres juntas… Seguro que en la tercera hasta te dormiste.", it: "Oh, poverino! Tre riunioni… Scommetto che nella terza ti sei pure addormentato.", note: "Ironia affettuosa con il diminutivo: pobrecito." },
      { s: "Tú", you: true, de: "Dormirme, no… Digamos que estuve meditando con los ojos cerrados.", it: "Addormentarmi no… Diciamo che stavo meditando con gli occhi chiusi." },
      { s: "Diego", de: "¡Qué padre! Eso se llama talento. ¿Les pido unas cervezas y unas botanas?", it: "Che forte! Questo si chiama talento. Vi ordino delle birre e degli stuzzichini?", note: "«¡Qué padre!» = che bello, fantastico. «Botanas» = stuzzichini (Messico)." },
      { s: "Tú", you: true, de: "Órale. Pero ahorita nada más una, que mañana madrugo.", it: "Va bene. Ma adesso solo una, che domani mi alzo presto.", note: "«Órale» = d'accordo, dai. «Ahorita» = adesso (ma in Messico può voler dire tra un po' o mai!)." },
      { s: "Fernanda", de: "«Ahorita» y «nada más una»… Ya aprendiste a hablar como mexicano. Eso en México significa que nos vamos a las dos de la mañana.", it: "«Ahorita» e «solo una»… Hai già imparato a parlare da messicano. Questo in Messico significa che ce ne andiamo alle due di notte." },
      { s: "Tú", you: true, de: "¿Mande? No entendí. Será que todavía no domino el español de aquí.", it: "Come? Non ho capito. Sarà che non domino ancora lo spagnolo di qui.", note: "«¿Mande?» = come? scusi? (Messico, cortese). Será que: futuro di probabilità, ironico." },
      { s: "Diego", de: "Ajá, claro. Muy convenientemente no entiendes cuando te toca pagar.", it: "Sì, certo. Molto comodamente non capisci quando tocca a te pagare." },
      { s: "Tú", you: true, de: "Hoy invito yo, para que no digan que los italianos somos codos.", it: "Oggi offro io, così non dite che gli italiani sono tirchi.", note: "«Codo» = tirchio (Messico): letteralmente gomito." },
      { s: "Fernanda", de: "¡Así me gusta! Ya eres un chilango honorario.", it: "Così mi piace! Ormai sei un abitante onorario di Città del Messico.", note: "«Chilango» = abitante di Città del Messico." },
    ],
    phrases: [
      { de: "¿Qué onda?", it: "Come va? (Messico)" },
      { de: "la chamba / la junta", it: "il lavoro / la riunione (Messico)" },
      { de: "¡Qué padre!", it: "Che bello! Fantastico! (Messico)" },
      { de: "Órale.", it: "D'accordo / Dai! / Wow! (Messico)" },
      { de: "ahorita", it: "adesso, tra poco (con ironia: chissà quando)" },
      { de: "¿Mande?", it: "Come? Scusi? (Messico, cortese)" },
      { de: "las botanas", it: "gli stuzzichini (Messico)" },
      { de: "ser codo", it: "essere tirchio (Messico)" },
      { de: "Si llego a saber…, me quedo…", it: "Se l'avessi saputo, sarei rimasto… (colloquiale)" },
    ],
    pitfalls: [
      { wrong: "¿Qué? (per chiedere di ripetere, in Messico)", right: "¿Mande? / ¿Perdón? / ¿Cómo?", why: "In Messico «¿Qué?» suona brusco; «¿Mande?» è la forma cortese." },
      { wrong: "Voy a coger un taxi. (in Messico)", right: "Voy a tomar un taxi.", why: "In Messico «coger» è volgare." },
      { wrong: "¡Qué padre! = Che padre!", right: "¡Qué padre! = Che bello!", why: "In Messico padre come aggettivo significa fantastico." },
      { wrong: "Ahorita = subito, senza dubbio.", right: "Ahorita = tra poco (o forse mai).", why: "Il diminutivo ammorbidisce: in Messico ahorita è un tempo elastico." },
    ],
    culture: `
      L'**umorismo messicano** usa molto l'ironia affettuosa, il **doble sentido** (doppio senso) e il gioco di parole detto **albur**. I **diminutivi** sono ovunque e servono ad ammorbidire: ahorita, cafecito, tantito (un pochino).
      Le **cantinas** sono bar tradizionali dove spesso le **botanas** si servono gratis con le bevande. **Chilango** indica chi è di Città del Messico; i messicani di altre regioni lo usano a volte con una punta d'ironia.
    `,
    exercises: [
      { p: "In Messico «il lavoro» (colloquiale) si dice…", a: ["chamba"], c: ["chamba", "laburo", "curro"], e: "chamba (Messico), laburo (Argentina), curro (Spagna).", w: { laburo: "È argentino.", curro: "È spagnolo." } },
      { p: "Per chiedere cortesemente di ripetere, in Messico si dice: ¿___?", a: ["Mande"], e: "¿Mande?" },
      { p: "«¡Qué padre!» significa…", a: ["Che bello!"], c: ["Che bello!", "Che padre!", "Che paura!"], e: "padre (Messico) = fantastico.", w: { "Che padre!": "Senso letterale, non idiomatico.", "Che paura!": "Sarebbe «¡Qué miedo!»." } },
      { p: "Se l'avessi saputo, restavo a casa (colloquiale): Si ___ a saber, me quedo en casa.", a: ["llego"], e: "Si llego a saber… = si lo hubiera sabido." },
      { p: "«Ser codo» in Messico vuol dire…", a: ["essere tirchio"], c: ["essere tirchio", "essere testardo", "essere goffo"], e: "codo = tirchio.", w: { "essere testardo": "Sarebbe «ser terco».", "essere goffo": "Sarebbe «ser torpe»." } },
      { p: "Il diminutivo di «café» con valore affettivo: un ___", a: ["cafecito"], e: "cafecito." },
    ],
    words: ["chamba", "junta", "padre", "órale", "ahorita", "mande", "botana", "codo", "chilango", "onda"],
  },
];
