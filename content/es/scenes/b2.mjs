// Situaciones B2.

export default [
  {
    title: "Una riunione di lavoro",
    place: "En una reunión de equipo, en Madrid",
    register: "tú tra colleghi, tono professionale",
    intro: `
      Sei in una riunione con il tuo team: il lancio di un prodotto è in ritardo e bisogna decidere se rimandarlo. Devi presentare la situazione, proporre soluzioni, rispondere alle obiezioni e arrivare a un accordo.
      Imparerai a prendere la parola, a dissentire con tatto e a riassumere decisioni. Grammatica: **periodo ipotetico**, **congiuntivo imperfetto** (propuse que…), **connettivi testuali**, **futuro composto**.
    `,
    goals: [
      "Prendere e cedere la parola: Si me permitís… / Te dejo terminar",
      "Dissentire con tatto: Entiendo tu punto, pero…",
      "Proporre con ipotesi: Si retrasáramos el lanzamiento…",
      "Riassumere accordi e compiti",
    ],
    dialogue: [
      { s: "Lucía (directora)", de: "Bueno, empezamos. El objetivo de hoy es decidir si mantenemos la fecha de lanzamiento. ¿Cómo vamos?", it: "Bene, cominciamo. L'obiettivo di oggi è decidere se manteniamo la data di lancio. A che punto siamo?" },
      { s: "Tú", you: true, de: "Si me permitís, os resumo la situación. Llevamos dos semanas de retraso por los problemas con el proveedor.", it: "Se permettete, vi riassumo la situazione. Abbiamo due settimane di ritardo per i problemi con il fornitore.", note: "llevar + periodo + de retraso." },
      { s: "Jorge", de: "Pues yo creo que tenemos que lanzar igualmente. Los clientes lo están esperando.", it: "Beh, io credo che dobbiamo lanciare comunque. I clienti lo stanno aspettando." },
      { s: "Tú", you: true, de: "Entiendo tu punto de vista, Jorge, pero si lanzáramos ahora, saldría con errores. Y eso nos costaría más caro.", it: "Capisco il tuo punto di vista, Jorge, ma se lanciassimo adesso, uscirebbe con degli errori. E questo ci costerebbe di più.", note: "Periodo ipotetico possibile: si + imperfetto congiuntivo, condizionale." },
      { s: "Jorge", de: "Ya, pero si retrasamos, la competencia se nos adelantará.", it: "Sì, ma se rimandiamo, la concorrenza ci batterà sul tempo." },
      { s: "Tú", you: true, de: "Por eso propongo una solución intermedia: lanzar una versión reducida en la fecha prevista y el resto un mes después.", it: "Per questo propongo una soluzione intermedia: lanciare una versione ridotta alla data prevista e il resto un mese dopo." },
      { s: "Lucía", de: "Me parece razonable. ¿Sería posible tener la versión reducida lista para el día quince?", it: "Mi sembra ragionevole. Sarebbe possibile avere la versione ridotta pronta per il quindici?" },
      { s: "Tú", you: true, de: "Sí, siempre que el equipo de pruebas nos dé prioridad. Para el día diez habremos terminado las funciones básicas.", it: "Sì, purché il team di test ci dia priorità. Per il dieci avremo finito le funzioni di base.", note: "siempre que = purché, + congiuntivo." },
      { s: "Jorge", de: "Vale, si es así, estoy de acuerdo. Hablaré yo con el equipo de pruebas.", it: "Va bene, se è così, sono d'accordo. Parlerò io con il team di test." },
      { s: "Lucía", de: "Perfecto. Entonces, en resumen: versión reducida el día quince, versión completa a mediados del mes que viene. ¿Alguien quiere añadir algo?", it: "Perfetto. Allora, riassumendo: versione ridotta il quindici, versione completa a metà del mese prossimo. Qualcuno vuole aggiungere qualcosa?" },
      { s: "Tú", you: true, de: "Solo una cosa: os mando el acta de la reunión esta tarde para que todos tengamos claras las tareas.", it: "Solo una cosa: vi mando il verbale della riunione oggi pomeriggio così tutti abbiamo chiari i compiti." },
    ],
    phrases: [
      { de: "Si me permitís / Si me permite…", it: "Se permettete / Se permette…" },
      { de: "Entiendo tu punto de vista, pero…", it: "Capisco il tuo punto di vista, ma…" },
      { de: "No estoy del todo de acuerdo.", it: "Non sono del tutto d'accordo." },
      { de: "Propongo que… / ¿Y si…?", it: "Propongo che… / E se…?" },
      { de: "siempre que + congiuntivo", it: "purché…" },
      { de: "En resumen… / Entonces, quedamos en que…", it: "Riassumendo… / Allora, siamo d'accordo che…" },
      { de: "el acta de la reunión / las tareas / el plazo", it: "il verbale della riunione / i compiti / la scadenza" },
      { de: "¿Alguien quiere añadir algo?", it: "Qualcuno vuole aggiungere qualcosa?" },
    ],
    pitfalls: [
      { wrong: "Si lanzaríamos ahora…", right: "Si lanzáramos ahora…", why: "Dopo si mai il condizionale: imperfetto del congiuntivo." },
      { wrong: "Siempre que el equipo nos da prioridad. (= purché)", right: "Siempre que el equipo nos dé prioridad.", why: "siempre que con valore di condizione (purché) vuole il congiuntivo; con l'indicativo significa «ogni volta che»." },
      { wrong: "Tenemos dos semanas de ritardo.", right: "Llevamos dos semanas de retraso.", why: "Ritardo = retraso; e si usa llevar." },
      { wrong: "El verbale: el verbal.", right: "El acta (femminile: el acta, las actas).", why: "Verbale di riunione = acta." },
    ],
    culture: `
      Nelle riunioni spagnole ci si interrompe più che in quelle nordeuropee: non è maleducazione, ma conviene saper **riprendere la parola** («Déjame terminar, por favor»).
      Il **tú** tra colleghi è la norma anche con i capi in molte aziende, soprattutto nel settore tecnologico. L'**acta** è il verbale con decisioni e responsabili.
    `,
    exercises: [
      { p: "Si ___ (lanzar, nosotros) ahora, tendríamos problemas.", a: ["lanzáramos", "lanzásemos"], e: "si + congiuntivo imperfetto." },
      { p: "Para el viernes ___ (terminar, nosotros) las pruebas.", a: ["habremos terminado"], e: "Futuro anteriore: futuro composto." },
      { p: "Lo haremos siempre que nos ___ (dar, ellos) más tiempo.", a: ["den"], e: "siempre que (purché) + congiuntivo." },
      { p: "Il verbale della riunione: el ___ de la reunión.", a: ["acta"], e: "el acta (femminile)." },
      { p: "Jorge dice «la competencia se nos adelantará». Che cosa teme?", a: ["Che la concorrenza arrivi prima"], c: ["Che la concorrenza arrivi prima", "Che la concorrenza copi il prodotto", "Che i clienti si arrabbino"], e: "adelantarse = anticipare, arrivare prima.", w: { "Che la concorrenza copi il prodotto": "Sarebbe «copiar».", "Che i clienti si arrabbino": "Lo ha detto prima, ma non con questa frase." } },
      { p: "Riassumendo: en ___", a: ["resumen"], e: "en resumen." },
    ],
    words: ["reunión", "objetivo", "lanzamiento", "retraso", "proveedor", "competencia", "razonable", "prioridad", "acta", "tarea"],
  },
  {
    title: "Dibattito: il turismo di massa a Barcellona",
    place: "En un debate radiofónico",
    register: "usted e tú misti, registro argomentativo",
    intro: `
      Partecipi come ospite a un dibattito radiofonico sul **turismo di massa** a Barcellona, con una residente del quartiere Gòtic e un imprenditore del settore alberghiero. Devi argomentare, controbattere e concludere.
      Imparerai a strutturare un'argomentazione e a contestare con dati. Grammatica: **connettivi testuali**, **concessive** (aunque, a pesar de que), **lo + aggettivo**, **es + aggettivo + que + congiuntivo**.
    `,
    goals: [
      "Esporre un'opinione con struttura: Por un lado… por otro…",
      "Concedere e contrastare: Aunque es cierto que…, no se puede negar que…",
      "Chiedere dati e precisioni",
      "Concludere: En definitiva…",
    ],
    dialogue: [
      { s: "Moderadora", de: "Buenas tardes. Hoy debatimos sobre el turismo masivo en Barcelona. ¿Es un problema o una oportunidad?", it: "Buon pomeriggio. Oggi discutiamo del turismo di massa a Barcellona. È un problema o un'opportunità?" },
      { s: "Montse (vecina)", de: "Para los vecinos del centro es un problema serio. Los alquileres se han disparado y muchos hemos tenido que irnos del barrio.", it: "Per i residenti del centro è un problema serio. Gli affitti sono schizzati alle stelle e molti di noi hanno dovuto andarsene dal quartiere." },
      { s: "Albert (hotelero)", de: "Entiendo la preocupación, pero no podemos olvidar que el turismo da trabajo a cientos de miles de personas.", it: "Capisco la preoccupazione, ma non possiamo dimenticare che il turismo dà lavoro a centinaia di migliaia di persone." },
      { s: "Moderadora", de: "¿Y usted qué opina?", it: "E lei che ne pensa?" },
      { s: "Tú", you: true, de: "Por un lado, es evidente que el turismo es fundamental para la economía. Por otro, lo preocupante es que el centro se está convirtiendo en un parque temático.", it: "Da un lato è evidente che il turismo è fondamentale per l'economia. Dall'altro, la cosa preoccupante è che il centro si sta trasformando in un parco a tema.", note: "lo + aggettivo: lo preocupante = la cosa preoccupante." },
      { s: "Albert", de: "Bueno, eso es una exageración. Los turistas también llenan los museos y los restaurantes de la ciudad.", it: "Beh, questa è un'esagerazione. I turisti riempiono anche i musei e i ristoranti della città." },
      { s: "Tú", you: true, de: "Aunque es cierto que generan ingresos, no se puede negar que gran parte de ese dinero no se queda en el barrio. ¿Tiene datos sobre eso?", it: "Anche se è vero che generano entrate, non si può negare che gran parte di quel denaro non resta nel quartiere. Ha dei dati su questo?", note: "aunque + indicativo: il fatto è accettato come vero." },
      { s: "Montse", de: "Exacto. Donde antes había una panadería, ahora hay una tienda de recuerdos o un piso turístico.", it: "Esatto. Dove prima c'era una panetteria, adesso c'è un negozio di souvenir o un appartamento turistico." },
      { s: "Albert", de: "Es necesario que se regule, de acuerdo, pero sin prohibir. Si limitáramos demasiado, perderíamos competitividad.", it: "È necessario che venga regolamentato, d'accordo, ma senza proibire. Se limitassimo troppo, perderemmo competitività." },
      { s: "Tú", you: true, de: "En definitiva, no se trata de estar a favor o en contra del turismo, sino de buscar un modelo sostenible que tenga en cuenta a quienes viven aquí.", it: "In definitiva, non si tratta di essere a favore o contro il turismo, ma di cercare un modello sostenibile che tenga conto di chi vive qui.", note: "no… sino; relativa con congiuntivo: un modelo que tenga." },
      { s: "Moderadora", de: "Muchas gracias a los tres. Seguiremos debatiendo después de la publicidad.", it: "Grazie mille a tutti e tre. Continueremo a discutere dopo la pubblicità." },
    ],
    phrases: [
      { de: "Por un lado… por otro (lado)…", it: "Da un lato… dall'altro…" },
      { de: "Es evidente que… / No se puede negar que…", it: "È evidente che… / Non si può negare che…" },
      { de: "Aunque es cierto que…, …", it: "Anche se è vero che…, …" },
      { de: "Eso es una exageración.", it: "Questa è un'esagerazione." },
      { de: "¿Tiene datos sobre eso?", it: "Ha dei dati su questo?" },
      { de: "No se trata de…, sino de…", it: "Non si tratta di…, ma di…" },
      { de: "estar a favor / en contra de", it: "essere a favore / contro" },
      { de: "En definitiva…", it: "In definitiva…" },
    ],
    pitfalls: [
      { wrong: "No se trata de prohibir, pero de regular.", right: "No se trata de prohibir, sino de regular.", why: "Dopo una negazione, «ma» correttivo = sino." },
      { wrong: "Es necesario que se regula.", right: "Es necesario que se regule.", why: "Es necesario que + congiuntivo." },
      { wrong: "Lo turismo es importante.", right: "El turismo es importante.", why: "«Lo» non è articolo per i nomi: si usa solo con aggettivi (lo importante)." },
      { wrong: "Gli affitti sono saliti alle stelle: Los alquileres han subido a las estrellas.", right: "Los alquileres se han disparado.", why: "Espressione idiomatica: dispararse." },
    ],
    culture: `
      Barcellona riceve oltre 15 milioni di visitatori all'anno su 1,6 milioni di abitanti. Il comune ha limitato i **pisos turísticos** e ha annunciato di non rinnovare le licenze entro il 2028.
      Negli ultimi anni ci sono state manifestazioni di residenti con lo slogan «**Barcelona no está en venta**». Lo stesso dibattito tocca Málaga, Palma, le Canarie e San Sebastián.
    `,
    exercises: [
      { p: "Por un lado es útil; por ___ , es caro.", a: ["otro"], e: "Por un lado… por otro." },
      { p: "Aunque ___ (ser) cierto, no estoy de acuerdo. (lo ammetto)", a: ["es"], e: "Fatto accettato → indicativo." },
      { p: "No es un problema, ___ una oportunidad.", a: ["sino"], e: "Dopo negazione: sino." },
      { p: "___ preocupante es la falta de vivienda.", a: ["Lo"], e: "lo + aggettivo." },
      { p: "Buscamos un modelo que ___ (respetar) a los vecinos.", a: ["respete"], e: "Relativa ipotetica → congiuntivo." },
      { p: "«Los alquileres se han disparado» significa che gli affitti…", a: ["sono aumentati moltissimo"], c: ["sono aumentati moltissimo", "sono crollati", "sono stati bloccati"], e: "dispararse = schizzare in alto.", w: { "sono crollati": "Il contrario: hundirse, caer.", "sono stati bloccati": "Sarebbe «congelar»." } },
    ],
    words: ["turismo", "masivo", "vecino", "alquiler", "exageración", "ingreso", "negar", "sostenible", "regular", "debate"],
  },
  {
    title: "Un conflitto con il vicino",
    place: "En el rellano de un edificio",
    register: "usted, poi tú; cortese ma fermo",
    intro: `
      Da settimane il vicino del piano di sopra fa rumore fino a tardi: musica, mobili spostati, ospiti. Gli parli sul pianerottolo per risolvere senza arrivare all'amministratore.
      Imparerai a esporre un problema senza aggredire, a reagire alle scuse e a ottenere un impegno. Grammatica: **me molesta que + congiuntivo**, **se involontario**, **le / lo**, **discorso indiretto al passato**.
    `,
    goals: [
      "Aprire una conversazione delicata con cortesia",
      "Descrivere il problema con fatti, non accuse",
      "Reagire alle scuse e alle giustificazioni",
      "Arrivare a un accordo concreto",
    ],
    dialogue: [
      { s: "Tú", you: true, de: "Hola, buenas tardes. Perdona que te moleste. Soy el vecino del tercero B.", it: "Ciao, buonasera. Scusa il disturbo. Sono il vicino del terzo B.", note: "Perdona que te moleste: congiuntivo dopo un'espressione di scusa." },
      { s: "Vecino", de: "Ah, hola. ¿Pasa algo?", it: "Ah, ciao. Succede qualcosa?" },
      { s: "Tú", you: true, de: "Verás, quería comentarte una cosa. Desde hace unas semanas se oye mucho ruido por la noche, sobre todo después de las doce.", it: "Vedi, volevo dirti una cosa. Da qualche settimana si sente molto rumore di notte, soprattutto dopo mezzanotte.", note: "«Verás…» introduce con tatto un argomento delicato." },
      { s: "Vecino", de: "¿En serio? No me había dado cuenta. Será la música… Es que estoy preparando un concierto.", it: "Davvero? Non me n'ero accorto. Sarà la musica… Il fatto è che sto preparando un concerto.", note: "Será: futuro di probabilità." },
      { s: "Tú", you: true, de: "Lo entiendo, y no quiero que pienses que me molesta que toques. Lo que pasa es que me levanto a las seis y no consigo dormir.", it: "Lo capisco, e non voglio che pensi che mi dia fastidio che suoni. Il punto è che mi alzo alle sei e non riesco a dormire." },
      { s: "Vecino", de: "Vaya, lo siento de verdad. Y el sábado se me fue un poco de las manos con la fiesta…", it: "Accidenti, mi dispiace davvero. E sabato mi è sfuggita un po' di mano con la festa…", note: "se involontario: se me fue de las manos." },
      { s: "Tú", you: true, de: "No pasa nada, una fiesta la tiene cualquiera. ¿Podrías intentar no tocar a partir de las once entre semana?", it: "Non fa niente, una festa capita a tutti. Potresti provare a non suonare dopo le undici durante la settimana?" },
      { s: "Vecino", de: "Claro, sin problema. Y si alguna vez hay ruido, avísame directamente, ¿vale?", it: "Certo, nessun problema. E se qualche volta c'è rumore, avvisami direttamente, va bene?" },
      { s: "Tú", you: true, de: "Genial, te lo agradezco mucho. Prefería hablarlo contigo antes que acudir al administrador.", it: "Fantastico, te ne sono molto grato. Preferivo parlarne con te prima di rivolgermi all'amministratore." },
      { s: "Vecino", de: "Has hecho bien. Por cierto, si te apetece, estás invitado al concierto.", it: "Hai fatto bene. A proposito, se ti va, sei invitato al concerto." },
    ],
    phrases: [
      { de: "Perdona que te moleste.", it: "Scusa il disturbo." },
      { de: "Verás… / Quería comentarte una cosa.", it: "Vedi… / Volevo dirti una cosa." },
      { de: "Lo que pasa es que…", it: "Il punto è che…" },
      { de: "No me había dado cuenta.", it: "Non me n'ero accorto." },
      { de: "Se me fue de las manos.", it: "Mi è sfuggita di mano." },
      { de: "No pasa nada.", it: "Non fa niente." },
      { de: "¿Podrías intentar…?", it: "Potresti provare a…?" },
      { de: "acudir al administrador / a la comunidad", it: "rivolgersi all'amministratore / al condominio" },
    ],
    pitfalls: [
      { wrong: "Scusa se ti disturbo: Perdona si te molesto.", right: "Perdona que te moleste.", why: "Con perdonar / disculpar si usa que + congiuntivo." },
      { wrong: "Me molesta que tocas.", right: "Me molesta que toques.", why: "Sentimento → congiuntivo." },
      { wrong: "Il pianerottolo: el pianerottolo.", right: "El rellano.", why: "Pianerottolo = rellano (o descansillo)." },
      { wrong: "No me he dado cuenta. (riferito a prima di oggi)", right: "No me había dado cuenta.", why: "Anteriorità rispetto al momento in cui lo hai scoperto: pluscuamperfecto." },
    ],
    culture: `
      Nei condomini spagnoli la **comunidad de vecinos** ha uno statuto e un presidente eletto a rotazione tra i proprietari; l'**administrador de fincas** è il professionista che gestisce il palazzo.
      Molti comuni fissano il **descanso nocturno** dalle 23 alle 7 (in alcune città dalle 22). In caso di rumori ripetuti si può chiamare la **Policía Municipal**, ma il primo passo consigliato resta il dialogo.
    `,
    exercises: [
      { p: "Perdona que te ___ (molestar).", a: ["moleste"], e: "perdonar que + congiuntivo." },
      { p: "Me molesta que ___ (poner, él) la música tan alta.", a: ["ponga"], e: "Sentimento → congiuntivo." },
      { p: "Mi è sfuggita di mano: Se me ___ de las manos.", a: ["fue"], e: "irse de las manos, se involontario." },
      { p: "No me ___ (dar) cuenta. (non me n'ero accorto)", a: ["había dado"], e: "Pluscuamperfecto." },
      { p: "Il pianerottolo: el ___", a: ["rellano"], e: "rellano." },
      { p: "Il vicino dice «Será la música». Che cosa intende?", a: ["Probabilmente è la musica"], c: ["Probabilmente è la musica", "Sarà musica in futuro", "Metterà la musica"], e: "Futuro di probabilità.", w: { "Sarà musica in futuro": "Non parla del futuro: è una supposizione.", "Metterà la musica": "Sarebbe «pondrá música»." } },
    ],
    words: ["vecino", "ruido", "molestar", "rellano", "darse cuenta", "concierto", "acudir", "administrador", "agradecer", "comunidad"],
  },
  {
    title: "A Buenos Aires: il voseo",
    place: "En un café de Palermo, Buenos Aires",
    register: "vos (Argentina)",
    intro: `
      Sei a Buenos Aires e incontri Martina, un'amica argentina, in un caffè di Palermo. Parla con il **voseo**: usa **vos** al posto di tú, con forme verbali diverse (vos sos, vos tenés, vení).
      Imparerai a capire e usare il voseo rioplatense e alcune parole locali. Grammatica: **voseo** al presente e all'imperativo, **vocabolario rioplatense** (che, re-, laburo, colectivo), ripasso del **congiuntivo**.
    `,
    goals: [
      "Riconoscere le forme del voseo: vos sos, tenés, querés, podés",
      "Usare l'imperativo con vos: vení, mirá, decime",
      "Capire il lessico rioplatense di base",
      "Notare le differenze con la Spagna (ustedes, colectivo, pileta)",
    ],
    dialogue: [
      { s: "Martina", de: "¡Che, qué bueno verte! ¿Cómo andás?", it: "Ehi, che bello vederti! Come stai?", note: "«Che» = ehi, amico (tipico argentino). «Andás» = voseo di andar." },
      { s: "Tú", you: true, de: "¡Muy bien! Encantado de estar por fin en Buenos Aires. ¿Y vos?", it: "Benissimo! Felice di essere finalmente a Buenos Aires. E tu?" },
      { s: "Martina", de: "Re bien, aunque con mucho laburo. ¿Qué querés tomar? Acá el cortado es buenísimo.", it: "Benissimo, anche se con tanto lavoro. Cosa vuoi prendere? Qui il macchiato è buonissimo.", note: "«Re» = molto; «laburo» = lavoro (dall'italiano); «acá» = qui." },
      { s: "Tú", you: true, de: "Un cortado y una medialuna, entonces. ¿Vos sos de acá, de Palermo?", it: "Un macchiato e un cornetto, allora. Tu sei di qui, di Palermo?" },
      { s: "Martina", de: "No, soy de Rosario, pero vivo acá desde hace diez años. Mis abuelos eran italianos, como la mitad de los porteños.", it: "No, sono di Rosario, ma vivo qui da dieci anni. I miei nonni erano italiani, come metà dei bonaerensi.", note: "«Porteño» = abitante di Buenos Aires." },
      { s: "Tú", you: true, de: "¡Se nota! Hablás con una melodía muy italiana.", it: "Si sente! Parli con una cadenza molto italiana." },
      { s: "Martina", de: "Todos nos dicen lo mismo. Decime, ¿qué tenés pensado hacer estos días?", it: "Ce lo dicono tutti. Dimmi, cosa hai in mente di fare in questi giorni?" },
      { s: "Tú", you: true, de: "Quiero ir a San Telmo y a La Boca. ¿Cómo voy? ¿En subte?", it: "Voglio andare a San Telmo e alla Boca. Come ci vado? In metro?" },
      { s: "Martina", de: "A San Telmo podés ir en subte, pero a La Boca te conviene tomar un colectivo. Mirá, bajate la aplicación del transporte y sacate la tarjeta SUBE.", it: "A San Telmo puoi andare in metro, ma alla Boca ti conviene prendere un autobus. Guarda, scaricati l'app dei trasporti e fatti la tessera SUBE.", note: "Imperativi del voseo: mirá, bajate, sacate. «Colectivo» = autobus; in Argentina non si usa «coger»." },
      { s: "Tú", you: true, de: "Perfecto. ¿Y el domingo hacés algo?", it: "Perfetto. E domenica fai qualcosa?" },
      { s: "Martina", de: "Hacemos un asado en casa de mi viejo. ¡Vení! Así conocés a toda la familia.", it: "Facciamo una grigliata a casa di mio padre. Vieni! Così conosci tutta la famiglia.", note: "«Mi viejo» = mio padre (affettuoso)." },
      { s: "Tú", you: true, de: "¡Me encantaría! ¿Llevo algo?", it: "Mi piacerebbe moltissimo! Porto qualcosa?" },
      { s: "Martina", de: "Si querés, traé un vino. Pero no te hagas problema, que sobra de todo.", it: "Se vuoi, porta un vino. Ma non preoccuparti, che c'è di tutto in abbondanza." },
    ],
    phrases: [
      { de: "vos sos / vos tenés / vos querés / vos podés", it: "tu sei / tu hai / tu vuoi / tu puoi (voseo)" },
      { de: "vení, mirá, decime, traé", it: "vieni, guarda, dimmi, porta (imperativo con vos)" },
      { de: "¿Cómo andás? / ¿Todo bien?", it: "Come stai? / Tutto bene?" },
      { de: "che / re / laburo / acá", it: "ehi / molto / lavoro / qui" },
      { de: "el colectivo / el subte / la medialuna", it: "l'autobus / la metro / il cornetto" },
      { de: "mi viejo, mi vieja", it: "mio padre, mia madre (affettuoso)" },
      { de: "No te hagas problema.", it: "Non preoccuparti." },
    ],
    pitfalls: [
      { wrong: "Vos eres de Rosario.", right: "Vos sos de Rosario.", why: "Il presente di ser con vos è sos." },
      { wrong: "Vos tienes razón.", right: "Vos tenés razón.", why: "Voseo: accento sull'ultima sillaba, senza dittongo (tenés, querés, podés)." },
      { wrong: "Vosotros sois muy amables. (in Argentina)", right: "Ustedes son muy amables.", why: "In America non si usa vosotros: il plurale è sempre ustedes." },
      { wrong: "Voy a coger el autobús. (in Argentina)", right: "Voy a tomar el colectivo.", why: "In gran parte dell'America «coger» è volgare: si dice tomar." },
    ],
    culture: `
      Il **voseo** è la norma in Argentina, Uruguay, Paraguay e in buona parte del Centroamerica; si usa anche nello scritto, nella pubblicità e nei media. Il congiuntivo di solito resta quello di tú (que tengas), anche se nel parlato si sente «que tengás».
      L'italiano ha lasciato molte tracce nello spagnolo **rioplatense**: laburo, birra, fiaca (pigrizia), chau (ciao), e una melodia molto simile a quella del sud Italia. Il **mate** si condivide passando la stessa bombilla: rifiutarlo senza motivo è poco cortese.
    `,
    exercises: [
      { p: "Vos ___ (ser) muy simpático.", a: ["sos"], e: "ser con vos: sos." },
      { p: "¿Vos ___ (querer) un café?", a: ["querés"], e: "Voseo: querés." },
      { p: "¡___ (venir, vos) a la fiesta!", a: ["Vení"], e: "Imperativo con vos: infinito senza -r, accentato: vení." },
      { p: "In Argentina l'autobus si chiama…", a: ["colectivo"], c: ["colectivo", "guagua", "camión"], e: "colectivo (o bondi, colloquiale).", w: { guagua: "Si usa alle Canarie e nei Caraibi.", camión: "In Messico è l'autobus; altrove è il camion." } },
      { p: "Il plurale di vos in Argentina è…", a: ["ustedes"], c: ["ustedes", "vosotros", "voses"], e: "In America il plurale è sempre ustedes.", w: { vosotros: "Si usa solo in Spagna.", voses: "Non esiste." } },
      { p: "«Laburo» significa…", a: ["lavoro"], c: ["lavoro", "labbro", "laboratorio"], e: "Dall'italiano «lavoro».", w: { labbro: "Sarebbe «labio».", laboratorio: "Sarebbe «laboratorio» o «labo»." } },
    ],
    words: ["vos", "laburo", "acá", "colectivo", "subte", "medialuna", "porteño", "asado", "che", "viejo"],
  },
];
