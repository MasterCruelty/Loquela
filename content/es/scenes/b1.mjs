// Situaciones B1.

export default [
  {
    title: "Affittare un appartamento",
    place: "Visitando un piso en Madrid",
    register: "usted con il proprietario, poi tú",
    intro: `
      Ti trasferisci a Madrid per sei mesi e visiti un appartamento in affitto nel quartiere di Lavapiés. Il proprietario ti mostra la casa e parlate di prezzo, spese, deposito e contratto.
      Imparerai il lessico dell'affitto (fianza, gastos, contrato, amueblado) e a fare domande precise. Grammatica: **congiuntivo nelle relative** (busco un piso que tenga…), **condizionale di cortesia**, **para que**.
    `,
    goals: [
      "Descrivere che casa cerchi: Busco un piso que tenga…",
      "Chiedere di spese, deposito e durata del contratto",
      "Negoziare con cortesia: ¿Sería posible…?",
      "Capire le condizioni prima di firmare",
    ],
    dialogue: [
      { s: "Propietario", de: "Buenas tardes. Pase, pase. Este es el piso.", it: "Buonasera. Entri, entri. Questo è l'appartamento." },
      { s: "Tú", you: true, de: "Gracias. Es muy luminoso. ¿Cuántos metros tiene?", it: "Grazie. È molto luminoso. Quanti metri quadrati ha?" },
      { s: "Propietario", de: "Sesenta metros: salón, cocina, dos dormitorios y un baño. Está amueblado.", it: "Sessanta metri: soggiorno, cucina, due camere e un bagno. È arredato." },
      { s: "Tú", you: true, de: "Busco un piso que esté cerca del metro y que tenga calefacción. ¿Este la tiene?", it: "Cerco un appartamento che sia vicino alla metro e che abbia il riscaldamento. Questo ce l'ha?", note: "Relativa con antecedente non conosciuto → congiuntivo: que esté, que tenga." },
      { s: "Propietario", de: "Sí, calefacción individual de gas. Y el metro está a cinco minutos andando.", it: "Sì, riscaldamento autonomo a gas. E la metro è a cinque minuti a piedi." },
      { s: "Tú", you: true, de: "¿Cuánto es el alquiler? ¿Los gastos están incluidos?", it: "Quanto è l'affitto? Le spese sono incluse?" },
      { s: "Propietario", de: "Son novecientos euros al mes. La comunidad está incluida, pero la luz, el agua y el gas los paga el inquilino.", it: "Sono novecento euro al mese. Le spese condominiali sono incluse, ma luce, acqua e gas li paga l'inquilino.", note: "«La comunidad» = spese condominiali (comunidad de vecinos)." },
      { s: "Tú", you: true, de: "¿Y cuánto hay que dejar de fianza?", it: "E quanto bisogna lasciare di deposito?" },
      { s: "Propietario", de: "Una mensualidad de fianza y otra por adelantado. El contrato es de un año como mínimo.", it: "Una mensilità di deposito e un'altra anticipata. Il contratto è di un anno come minimo." },
      { s: "Tú", you: true, de: "El problema es que solo necesito el piso seis meses. ¿Sería posible hacer un contrato de temporada?", it: "Il problema è che mi serve l'appartamento solo sei mesi. Sarebbe possibile fare un contratto transitorio?" },
      { s: "Propietario", de: "Mmm… Podría ser, pero entonces el precio sube a mil euros.", it: "Mmm… Potrebbe essere, ma allora il prezzo sale a mille euro." },
      { s: "Tú", you: true, de: "Entiendo. ¿Me podría mandar el contrato por correo para que lo lea con calma?", it: "Capisco. Potrebbe mandarmi il contratto per email così lo leggo con calma?", note: "para que + congiuntivo: soggetto diverso (lei manda, io leggo)." },
      { s: "Propietario", de: "Claro. Le doy hasta el viernes para que me conteste; hay más gente interesada.", it: "Certo. Le do tempo fino a venerdì per rispondermi; ci sono altre persone interessate." },
    ],
    phrases: [
      { de: "Busco un piso que tenga… / que esté…", it: "Cerco un appartamento che abbia… / che sia…" },
      { de: "¿Los gastos están incluidos?", it: "Le spese sono incluse?" },
      { de: "la fianza / la mensualidad / por adelantado", it: "il deposito cauzionale / la mensilità / in anticipo" },
      { de: "el inquilino / el propietario / el casero", it: "l'inquilino / il proprietario / il padrone di casa (colloquiale)" },
      { de: "amueblado / sin amueblar / exterior / interior", it: "arredato / non arredato / che dà sulla strada / che dà sul cortile" },
      { de: "¿Sería posible…?", it: "Sarebbe possibile…?" },
      { de: "un contrato de temporada", it: "un contratto transitorio (di breve durata)" },
      { de: "para que lo lea con calma", it: "così lo leggo con calma" },
    ],
    pitfalls: [
      { wrong: "Busco un piso que tiene terraza.", right: "Busco un piso que tenga terraza.", why: "Se l'appartamento è ipotetico (non sai se esiste), la relativa vuole il congiuntivo." },
      { wrong: "¿Cuánto es el affitto?", right: "¿Cuánto es el alquiler?", why: "Affitto = alquiler; affittare = alquilar." },
      { wrong: "El appartamento es arredado.", right: "El piso está amueblado.", why: "arredato = amueblado; e lo stato si esprime con estar." },
      { wrong: "Una camera da letto: una cámara.", right: "Un dormitorio / una habitación.", why: "«Cámara» è la macchina fotografica (o una camera parlamentare)." },
    ],
    culture: `
      In Spagna l'affitto si regola con la **Ley de Arrendamientos Urbanos**: la **fianza** legale è di una mensilità per le case vuote (due per quelle di temporada) e va depositata presso un ente regionale. I contratti abituali durano fino a 5 anni a scelta dell'inquilino.
      Su **Idealista** e **Fotocasa** si trova quasi tutto. **Exterior** (che dà sulla strada) è un plus molto apprezzato; i piani bassi «interiores» sono più bui.
    `,
    exercises: [
      { p: "Busco un piso que ___ (tener) dos dormitorios.", a: ["tenga"], e: "Antecedente ipotetico → congiuntivo." },
      { p: "Il deposito cauzionale: la ___", a: ["fianza"], e: "fianza." },
      { p: "¿Los gastos ___ incluidos?", a: ["están"], e: "Stato: estar incluido." },
      { p: "Il proprietario dice «la comunidad está incluida». Che cosa è incluso?", a: ["Le spese condominiali"], c: ["Le spese condominiali", "Luce e gas", "Il wifi"], e: "comunidad (de vecinos) = condominio.", w: { "Luce e gas": "Li paga l'inquilino, lo ha appena detto.", "Il wifi": "Non ne parla." } },
      { p: "¿Me lo podría mandar para que lo ___ (leer, yo)?", a: ["lea"], e: "para que + congiuntivo." },
      { p: "L'inquilino: el ___", a: ["inquilino"], e: "inquilino." },
    ],
    words: ["alquiler", "piso", "fianza", "gasto", "inquilino", "propietario", "amueblado", "contrato", "calefacción", "luminoso"],
  },
  {
    title: "Il colloquio di lavoro",
    place: "En una entrevista de trabajo",
    register: "usted all'inizio, poi tú se te lo propongono",
    intro: `
      Fai un colloquio per un posto di **responsabile di progetto** in un'azienda tecnologica di Barcellona. La responsabile delle risorse umane ti fa domande sulla tua esperienza, i tuoi punti di forza e le tue aspettative.
      Imparerai a presentare la tua carriera e a rispondere alle domande classiche. Grammatica: **indefinido e perfecto** per raccontare l'esperienza, **condizionale** per le ipotesi, **creo que + indicativo**.
    `,
    goals: [
      "Raccontare il tuo percorso: Estudié… Trabajé… He llevado…",
      "Parlare di punti di forza e debolezze",
      "Esprimere motivazione: Me gustaría… Creo que podría aportar…",
      "Fare domande sulle condizioni",
    ],
    dialogue: [
      { s: "Entrevistadora", de: "Buenos días. Siéntese, por favor. Si le parece bien, podemos tutearnos.", it: "Buongiorno. Si sieda, per favore. Se le va bene, possiamo darci del tu.", note: "«Tutear» = dare del tu. In Spagna nei colloqui informali capita spesso." },
      { s: "Tú", you: true, de: "Perfecto, gracias.", it: "Perfetto, grazie." },
      { s: "Entrevistadora", de: "Cuéntame un poco tu trayectoria profesional.", it: "Raccontami un po' il tuo percorso professionale." },
      { s: "Tú", you: true, de: "Estudié Ingeniería en Milán y empecé a trabajar en una consultora. Desde hace cinco años soy jefe de proyecto en una empresa de software.", it: "Ho studiato ingegneria a Milano e ho cominciato a lavorare in una società di consulenza. Da cinque anni sono project manager in un'azienda di software." },
      { s: "Entrevistadora", de: "¿Y cuál ha sido tu mayor logro?", it: "E qual è stato il tuo risultato più importante?" },
      { s: "Tú", you: true, de: "El año pasado coordiné un equipo de doce personas y lanzamos una aplicación que ahora usan más de cien mil clientes.", it: "L'anno scorso ho coordinato una squadra di dodici persone e abbiamo lanciato un'applicazione che ora usano più di centomila clienti." },
      { s: "Entrevistadora", de: "Impresionante. ¿Y cuál dirías que es tu principal defecto?", it: "Notevole. E quale diresti che è il tuo difetto principale?" },
      { s: "Tú", you: true, de: "A veces soy demasiado perfeccionista, pero he aprendido a delegar y a confiar en el equipo.", it: "A volte sono troppo perfezionista, ma ho imparato a delegare e a fidarmi della squadra." },
      { s: "Entrevistadora", de: "¿Por qué te interesa este puesto?", it: "Perché ti interessa questo posto?" },
      { s: "Tú", you: true, de: "Me gustaría trabajar en un entorno internacional y creo que podría aportar mi experiencia en gestión de equipos.", it: "Mi piacerebbe lavorare in un ambiente internazionale e credo di poter portare la mia esperienza nella gestione di squadre.", note: "creo que + indicativo (podría)." },
      { s: "Entrevistadora", de: "¿Tienes alguna pregunta para nosotros?", it: "Hai qualche domanda per noi?" },
      { s: "Tú", you: true, de: "Sí: ¿la empresa ofrece teletrabajo? ¿Y cuál sería la banda salarial?", it: "Sì: l'azienda offre lo smart working? E quale sarebbe la fascia retributiva?" },
      { s: "Entrevistadora", de: "Tenemos dos días de teletrabajo a la semana. Del sueldo hablaremos en la segunda entrevista. Te llamaremos la semana que viene.", it: "Abbiamo due giorni di smart working a settimana. Dello stipendio parleremo nel secondo colloquio. Ti chiameremo la settimana prossima." },
    ],
    phrases: [
      { de: "Cuéntame tu trayectoria.", it: "Raccontami il tuo percorso." },
      { de: "Tengo experiencia en… / He trabajado como…", it: "Ho esperienza in… / Ho lavorato come…" },
      { de: "Mi punto fuerte es… / Mi punto débil es…", it: "Il mio punto di forza è… / Il mio punto debole è…" },
      { de: "Creo que podría aportar…", it: "Credo di poter portare…" },
      { de: "el puesto / el sueldo / la banda salarial", it: "il posto / lo stipendio / la fascia retributiva" },
      { de: "el teletrabajo / la jornada completa / media jornada", it: "lo smart working / il tempo pieno / il part-time" },
      { de: "Te llamaremos.", it: "Ti chiameremo." },
    ],
    pitfalls: [
      { wrong: "Soy laureado en Ingeniería.", right: "Soy licenciado / graduado en Ingeniería. / Estudié Ingeniería.", why: "«Laurea» = licenciatura o grado; «laureato» = licenciado o graduado." },
      { wrong: "Tengo cinco años de experiencia en una azienda.", right: "…en una empresa.", why: "Azienda = empresa (o compañía)." },
      { wrong: "Creo que pueda aportar mucho.", right: "Creo que puedo / podría aportar mucho.", why: "creo que + indicativo." },
      { wrong: "Desde cinco años trabajo aquí.", right: "Desde hace cinco años trabajo aquí. / Llevo cinco años trabajando aquí.", why: "Con un periodo: desde hace; oppure llevar + gerundio." },
    ],
    culture: `
      Il **currículum** spagnolo è simile all'europeo; la foto è ormai facoltativa. Nei colloqui è normale passare al **tú** se te lo propongono.
      Lo stipendio si indica spesso **bruto anual** (lordo annuo) e in **14 pagas** (con due mensilità extra a luglio e dicembre). La **jornada intensiva** d'estate (fino alle 15) è ancora diffusa.
    `,
    exercises: [
      { p: "___ (estudiar, yo) Economía en Bolonia. (racconto concluso)", a: ["Estudié"], e: "Indefinido: fatto concluso." },
      { p: "Creo que ___ (poder) aportar mucho al equipo.", a: ["puedo", "podría"], e: "creo que + indicativo." },
      { p: "Da tre anni lavoro qui: ___ tres años trabajo aquí.", a: ["Desde hace"], e: "desde hace + periodo." },
      { p: "Lo stipendio: el ___", a: ["sueldo", "salario"], e: "sueldo / salario." },
      { p: "La selezionatrice dice «podemos tutearnos». Che cosa propone?", a: ["Di darsi del tu"], c: ["Di darsi del tu", "Di fare una pausa", "Di parlare in inglese"], e: "tutear = dare del tu.", w: { "Di fare una pausa": "Sarebbe «hacer una pausa».", "Di parlare in inglese": "Non c'entra." } },
      { p: "Il mio punto debole: mi punto ___", a: ["débil"], e: "punto débil." },
    ],
    words: ["entrevista", "trayectoria", "puesto", "sueldo", "equipo", "experiencia", "teletrabajo", "logro", "defecto", "aportar"],
  },
  {
    title: "Cena a casa di amici",
    place: "En casa de unos amigos en Sevilla",
    register: "tú",
    intro: `
      Sei invitato a cena a casa di Pablo e Carmen a Siviglia. Porti qualcosa, fai complimenti al cibo, parli di progetti e alla fine ringrazi e saluti.
      Imparerai le formule della cortesia a tavola e a esprimere emozioni e giudizi. Grammatica: **congiuntivo con emozioni e giudizi** (me alegra que…, es una pena que…), **imperativo negativo** (no te molestes).
    `,
    goals: [
      "Arrivare e offrire ciò che porti",
      "Fare complimenti e chiedere la ricetta",
      "Esprimere gioia e dispiacere: Me alegra que… / Qué pena que…",
      "Congedarsi e ringraziare",
    ],
    dialogue: [
      { s: "Carmen", de: "¡Hola! ¡Qué bien que hayas venido! Pasa, pasa.", it: "Ciao! Che bello che tu sia venuto! Entra, entra." },
      { s: "Tú", you: true, de: "Gracias por invitarme. Os he traído una botella de vino y unos dulces.", it: "Grazie per avermi invitato. Vi ho portato una bottiglia di vino e dei dolci." },
      { s: "Pablo", de: "¡No hacía falta, hombre! Muchas gracias. Siéntate donde quieras.", it: "Non c'era bisogno! Grazie mille. Siediti dove vuoi.", note: "«Donde quieras»: congiuntivo, il posto non è definito." },
      { s: "Tú", you: true, de: "¿Os ayudo con algo?", it: "Vi aiuto con qualcosa?" },
      { s: "Carmen", de: "No, no te molestes, ya está todo listo. Hoy hay salmorejo y pescado al horno.", it: "No, non disturbarti, è già tutto pronto. Oggi c'è salmorejo e pesce al forno." },
      { s: "Tú", you: true, de: "Mmm, el salmorejo está buenísimo. ¿Me pasas la receta?", it: "Mmm, il salmorejo è buonissimo. Mi passi la ricetta?" },
      { s: "Carmen", de: "¡Claro! Es muy fácil: tomate, pan, aceite, ajo y sal. El secreto es que el tomate esté bien maduro.", it: "Certo! È facilissimo: pomodoro, pane, olio, aglio e sale. Il segreto è che il pomodoro sia ben maturo." },
      { s: "Pablo", de: "¿Y qué tal el trabajo? Carmen me ha dicho que te vas a Madrid.", it: "E come va il lavoro? Carmen mi ha detto che ti trasferisci a Madrid." },
      { s: "Tú", you: true, de: "Sí, me han ofrecido un puesto allí. Me alegra mucho, pero es una pena que no podamos vernos tanto.", it: "Sì, mi hanno offerto un posto lì. Sono molto contento, ma è un peccato che non possiamo vederci così spesso.", note: "es una pena que + congiuntivo (podamos)." },
      { s: "Carmen", de: "¡Enhorabuena! Madrid está a dos horas y media en AVE. Iremos a verte.", it: "Congratulazioni! Madrid è a due ore e mezza col treno veloce. Verremo a trovarti." },
      { s: "Tú", you: true, de: "Bueno, se está haciendo tarde. Muchas gracias por todo, la cena estaba riquísima.", it: "Bene, si sta facendo tardi. Grazie mille di tutto, la cena era squisita." },
      { s: "Pablo", de: "Gracias a ti por venir. ¡Avísanos cuando llegues a casa!", it: "Grazie a te per essere venuto. Avvisaci quando arrivi a casa!", note: "cuando + congiuntivo (azione futura)." },
    ],
    phrases: [
      { de: "Gracias por invitarme.", it: "Grazie per avermi invitato." },
      { de: "¡No hacía falta!", it: "Non c'era bisogno!" },
      { de: "No te molestes.", it: "Non disturbarti." },
      { de: "Está buenísimo / riquísimo.", it: "È buonissimo / squisito." },
      { de: "¿Me pasas la receta?", it: "Mi passi la ricetta?" },
      { de: "¡Qué bien que hayas venido!", it: "Che bello che tu sia venuto!" },
      { de: "Es una pena que…", it: "È un peccato che…" },
      { de: "¡Enhorabuena!", it: "Congratulazioni!" },
      { de: "Se está haciendo tarde.", it: "Si sta facendo tardi." },
    ],
    pitfalls: [
      { wrong: "¡Felicidades por el trabajo!", right: "¡Enhorabuena por el trabajo!", why: "Felicidades si usa per compleanni e feste; per un successo si dice enhorabuena." },
      { wrong: "No te moleste.", right: "No te molestes.", why: "Imperativo negativo di tú: congiuntivo (molestes)." },
      { wrong: "Me alegra que has venido.", right: "Me alegra que hayas venido.", why: "Emozione → congiuntivo (perfecto de subjuntivo: hayas venido)." },
      { wrong: "Per dire «saporita»: La comida estaba muy salada.", right: "La comida estaba muy rica / sabrosa.", why: "«Salado» significa salato: attenzione a non fare un complimento negativo." },
    ],
    culture: `
      Quando si è invitati a casa si porta **vino, dolci o fiori**. È normale offrire aiuto, e ricevere un «no te molestes».
      Il **salmorejo** è la crema fredda cordobese di pomodoro e pane, più densa del gazpacho, servita con uovo sodo e prosciutto. Le cene in Andalusia iniziano spesso dopo le 21:30 e la **sobremesa** (la chiacchierata a tavola dopo cena) può durare ore.
    `,
    exercises: [
      { p: "¡Qué bien que ___ (venir, tú)!", a: ["vengas", "hayas venido"], e: "Emozione → congiuntivo." },
      { p: "No te ___ (molestar), ya está todo listo.", a: ["molestes"], e: "Imperativo negativo di tú." },
      { p: "Es una pena que no ___ (poder, nosotros) vernos.", a: ["podamos"], e: "Giudizio → congiuntivo." },
      { p: "Un amico ha trovato lavoro. Gli dici…", a: ["¡Enhorabuena!"], c: ["¡Enhorabuena!", "¡Felicidades!", "¡Que aproveche!"], e: "Per un successo: enhorabuena.", w: { "¡Felicidades!": "Si usa per compleanni e feste.", "¡Que aproveche!": "Si dice a chi sta mangiando." } },
      { p: "Avísame cuando ___ (llegar, tú) a casa.", a: ["llegues"], e: "cuando + futuro → congiuntivo." },
      { p: "La chiacchierata a tavola dopo pranzo: la ___", a: ["sobremesa"], e: "sobremesa." },
    ],
    words: ["invitar", "hacer falta", "molestarse", "receta", "enhorabuena", "salmorejo", "horno", "secreto", "alegrarse", "pena"],
  },
  {
    title: "Il bagaglio perso: fare un reclamo",
    place: "En el mostrador de equipajes del aeropuerto",
    register: "usted",
    intro: `
      Atterri a Bilbao, ma la tua valigia non arriva. Vai allo sportello dei bagagli smarriti per fare la denuncia, descrivere la valigia e capire che cosa succede adesso.
      Imparerai a descrivere oggetti, a raccontare cosa è successo e a pretendere con cortesia. Grammatica: **pluscuamperfecto**, **discorso indiretto**, **se impersonale**, **cuando + congiuntivo**.
    `,
    goals: [
      "Spiegare il problema e raccontare cosa è successo",
      "Descrivere un oggetto: color, tamaño, material, marca",
      "Capire la procedura e chiedere tempi e rimborsi",
      "Insistere con cortesia",
    ],
    dialogue: [
      { s: "Tú", you: true, de: "Buenas tardes. Vengo del vuelo de Milán y mi maleta no ha salido.", it: "Buonasera. Arrivo dal volo da Milano e la mia valigia non è uscita." },
      { s: "Empleado", de: "Lo siento. ¿Me deja la tarjeta de embarque y la etiqueta del equipaje?", it: "Mi dispiace. Mi dà la carta d'imbarco e l'etichetta del bagaglio?" },
      { s: "Tú", you: true, de: "Aquí tiene. En Milán me dijeron que la maleta llegaría directamente a Bilbao, pero tenía una escala en Madrid.", it: "Ecco qui. A Milano mi hanno detto che la valigia sarebbe arrivata direttamente a Bilbao, ma avevo uno scalo a Madrid.", note: "Discorso indiretto al passato: llegará → llegaría." },
      { s: "Empleado", de: "Según el sistema, la maleta se quedó en Madrid. Seguramente llegará en el próximo vuelo. ¿Cómo es?", it: "Secondo il sistema, la valigia è rimasta a Madrid. Probabilmente arriverà con il prossimo volo. Com'è?" },
      { s: "Tú", you: true, de: "Es una maleta mediana, de color azul oscuro, rígida, con ruedas y un lazo rojo en el asa.", it: "È una valigia media, blu scuro, rigida, con le ruote e un nastro rosso sulla maniglia." },
      { s: "Empleado", de: "¿Qué llevaba dentro? ¿Algo de valor?", it: "Cosa conteneva? Qualcosa di valore?" },
      { s: "Tú", you: true, de: "Ropa, un ordenador portátil viejo y los medicamentos que había comprado para el viaje.", it: "Vestiti, un vecchio portatile e le medicine che avevo comprato per il viaggio." },
      { s: "Empleado", de: "Rellene este formulario, por favor. Cuando la maleta aparezca, se la llevaremos al hotel.", it: "Compili questo modulo, per favore. Quando la valigia comparirà, gliela porteremo in albergo.", note: "cuando + congiuntivo: aparezca." },
      { s: "Tú", you: true, de: "¿Y si no aparece en dos días? Necesito los medicamentos.", it: "E se non compare entro due giorni? Ho bisogno delle medicine." },
      { s: "Empleado", de: "Puede comprar lo imprescindible y guardar los tiques. La compañía le reembolsará los gastos.", it: "Può comprare lo stretto necessario e conservare gli scontrini. La compagnia le rimborserà le spese." },
      { s: "Tú", you: true, de: "De acuerdo. ¿Me da un número de referencia para que pueda consultar el estado de la reclamación?", it: "D'accordo. Mi dà un numero di riferimento così posso controllare lo stato del reclamo?" },
      { s: "Empleado", de: "Sí, aquí lo tiene. Se puede consultar todo en la página web con este código.", it: "Sì, eccolo. Si può controllare tutto sul sito con questo codice." },
    ],
    phrases: [
      { de: "Mi maleta no ha salido / se ha perdido.", it: "La mia valigia non è uscita / si è persa." },
      { de: "la tarjeta de embarque / la etiqueta / la escala", it: "la carta d'imbarco / l'etichetta / lo scalo" },
      { de: "Es mediana, de color azul, rígida, con ruedas.", it: "È media, blu, rigida, con le ruote." },
      { de: "Rellene este formulario.", it: "Compili questo modulo." },
      { de: "Cuando aparezca, se la llevaremos.", it: "Quando comparirà, gliela porteremo." },
      { de: "Guarde los tiques. Le reembolsaremos los gastos.", it: "Conservi gli scontrini. Le rimborseremo le spese." },
      { de: "un número de referencia", it: "un numero di pratica" },
    ],
    pitfalls: [
      { wrong: "La mia valigia è persa: Mi maleta es perdida.", right: "Mi maleta se ha perdido. / Han perdido mi maleta.", why: "Si usa la forma pronominale perderse o la 3ª plurale impersonale." },
      { wrong: "Riempia il modulo: Llene el módulo.", right: "Rellene el formulario.", why: "Modulo = formulario; compilare = rellenar." },
      { wrong: "Cuando aparecerá, la llevaremos.", right: "Cuando aparezca, se la llevaremos.", why: "Dopo cuando il futuro diventa congiuntivo." },
      { wrong: "Gli scontrini: los escontrinos.", right: "Los tiques / los recibos.", why: "Scontrino = tique (o ticket) o recibo." },
    ],
    culture: `
      Per legge (Convenzione di Montreal e Regolamento UE 261) puoi chiedere il **rimborso delle spese di prima necessità** se il bagaglio è in ritardo. Il documento chiave è il **PIR** (Property Irregularity Report), che si compila allo sportello prima di uscire.
      Se il bagaglio è **danneggiato** il reclamo va presentato entro 7 giorni; se è **in ritardo**, entro 21 giorni dalla consegna.
    `,
    exercises: [
      { p: "Me dijeron que la maleta ___ (llegar) directamente. (sarebbe arrivata)", a: ["llegaría"], e: "Futuro nel passato: condizionale." },
      { p: "Los medicamentos que ___ (comprar, yo) antes del viaje.", a: ["había comprado"], e: "Anteriorità: pluscuamperfecto." },
      { p: "Cuando la maleta ___ (aparecer), se la llevaremos.", a: ["aparezca"], e: "cuando + congiuntivo; c → zc." },
      { p: "Compilare un modulo: ___ un formulario.", a: ["rellenar"], e: "rellenar." },
      { p: "L'impiegato dice «guarde los tiques». Cosa devi fare?", a: ["Conservare gli scontrini"], c: ["Conservare gli scontrini", "Guardare i biglietti", "Buttare le ricevute"], e: "guardar = conservare; tique = scontrino.", w: { "Guardare i biglietti": "guardar è un falso amico: significa conservare, custodire.", "Buttare le ricevute": "Il contrario." } },
      { p: "Lo scalo: la ___", a: ["escala"], e: "escala." },
    ],
    words: ["maleta", "escala", "etiqueta", "rellenar", "formulario", "aparecer", "reembolsar", "tique", "rueda", "reclamación"],
  },
  {
    title: "Aprire un conto in banca",
    place: "En una sucursal bancaria",
    register: "usted",
    intro: `
      Per il nuovo lavoro a Madrid ti serve un conto corrente spagnolo. In filiale l'impiegata ti spiega i documenti necessari, le commissioni e la carta.
      Imparerai il lessico della banca (cuenta, comisión, transferencia, nómina) e a capire condizioni e obblighi. Grammatica: **es necesario que + congiuntivo**, **se impersonale**, **discorso indiretto con ordini**.
    `,
    goals: [
      "Dire che cosa ti serve: Quería abrir una cuenta",
      "Capire quali documenti servono",
      "Chiedere di commissioni, carte e bonifici",
      "Capire istruzioni: Es necesario que…",
    ],
    dialogue: [
      { s: "Empleada", de: "Buenos días, ¿en qué puedo ayudarle?", it: "Buongiorno, come posso aiutarla?" },
      { s: "Tú", you: true, de: "Buenos días. Quería abrir una cuenta corriente. Acabo de empezar a trabajar aquí.", it: "Buongiorno. Vorrei aprire un conto corrente. Ho appena cominciato a lavorare qui.", note: "«Quería» (imperfetto) è una formula di cortesia: vorrei." },
      { s: "Empleada", de: "Muy bien. ¿Tiene el NIE?", it: "Molto bene. Ha il NIE?" },
      { s: "Tú", you: true, de: "Sí, aquí tiene el NIE y el pasaporte. También traigo el contrato de trabajo.", it: "Sì, ecco il NIE e il passaporto. Porto anche il contratto di lavoro." },
      { s: "Empleada", de: "Perfecto. Si domicilia la nómina, la cuenta no tiene comisiones de mantenimiento.", it: "Perfetto. Se accredita lo stipendio, il conto non ha spese di gestione.", note: "«Domiciliar la nómina» = far accreditare lo stipendio sul conto." },
      { s: "Tú", you: true, de: "¿Y si no la domicilio?", it: "E se non lo accredito?" },
      { s: "Empleada", de: "Entonces se cobran diez euros al mes. Con la cuenta le damos una tarjeta de débito gratuita.", it: "Allora si pagano dieci euro al mese. Con il conto le diamo una carta di debito gratuita." },
      { s: "Tú", you: true, de: "¿Las transferencias a Italia tienen algún coste?", it: "I bonifici verso l'Italia hanno qualche costo?" },
      { s: "Empleada", de: "No, las transferencias en euros dentro de la Unión Europea son gratuitas. Es necesario que firme aquí y aquí.", it: "No, i bonifici in euro all'interno dell'Unione Europea sono gratuiti. È necessario che firmi qui e qui." },
      { s: "Tú", you: true, de: "¿Cuándo recibiré la tarjeta?", it: "Quando riceverò la carta?" },
      { s: "Empleada", de: "En unos diez días le llegará por correo. Cuando la reciba, tiene que activarla en la aplicación. El PIN se lo mandamos por SMS.", it: "Tra una decina di giorni le arriverà per posta. Quando la riceverà, deve attivarla nell'app. Il PIN glielo mandiamo per SMS." },
      { s: "Tú", you: true, de: "Muy bien. Muchas gracias por la información.", it: "Molto bene. Grazie mille per le informazioni." },
    ],
    phrases: [
      { de: "Quería abrir una cuenta (corriente).", it: "Vorrei aprire un conto (corrente)." },
      { de: "el NIE (número de identidad de extranjero)", it: "il codice fiscale per gli stranieri" },
      { de: "domiciliar la nómina / un recibo", it: "accreditare lo stipendio / domiciliare una bolletta" },
      { de: "las comisiones / sin comisiones", it: "le commissioni / senza commissioni" },
      { de: "hacer una transferencia", it: "fare un bonifico" },
      { de: "la tarjeta de débito / de crédito", it: "la carta di debito / di credito" },
      { de: "sacar dinero del cajero", it: "prelevare al bancomat" },
      { de: "Es necesario que firme aquí.", it: "È necessario che firmi qui." },
    ],
    pitfalls: [
      { wrong: "Quiero hacer un bonifico.", right: "Quiero hacer una transferencia.", why: "Bonifico = transferencia." },
      { wrong: "Prelevare: prelevar dinero.", right: "Sacar dinero.", why: "Al bancomat (cajero) si dice sacar dinero." },
      { wrong: "Es necesario que firma aquí.", right: "Es necesario que firme aquí.", why: "Es necesario que + congiuntivo." },
      { wrong: "Lo stipendio: la nómina = il nome?", right: "La nómina = la busta paga, lo stipendio.", why: "Nómina non ha a che vedere con «nome»: è la busta paga." },
    ],
    culture: `
      Per aprire un conto da residente serve il **NIE**, che si chiede in commissariato o in consolato. Molte banche spagnole offrono conti **sin comisiones** solo se si domicilia la nómina.
      Il pagamento con **Bizum** (trasferimento istantaneo con il numero di telefono) è diffusissimo tra privati: si usa anche per dividere il conto al ristorante.
    `,
    exercises: [
      { p: "___ abrir una cuenta. (vorrei, cortese)", a: ["Quería"], e: "Imperfetto di cortesia: quería." },
      { p: "Es necesario que ___ (traer, usted) el pasaporte.", a: ["traiga"], e: "Es necesario que + congiuntivo; traigo → traiga." },
      { p: "Fare un bonifico: hacer una ___", a: ["transferencia"], e: "transferencia." },
      { p: "Prelevare al bancomat: ___ dinero del cajero.", a: ["sacar"], e: "sacar dinero." },
      { p: "Cuando ___ (recibir, usted) la tarjeta, actívela.", a: ["reciba"], e: "cuando + congiuntivo." },
      { p: "«Domiciliar la nómina» significa…", a: ["Farsi accreditare lo stipendio sul conto"], c: ["Farsi accreditare lo stipendio sul conto", "Dichiarare la residenza", "Firmare il contratto"], e: "nómina = stipendio; domiciliar = addebitare o accreditare su un conto.", w: { "Dichiarare la residenza": "Sarebbe «empadronarse».", "Firmare il contratto": "Sarebbe «firmar el contrato»." } },
    ],
    words: ["cuenta", "comisión", "nómina", "domiciliar", "transferencia", "tarjeta", "cajero", "firmar", "sucursal", "NIE"],
  },
];
