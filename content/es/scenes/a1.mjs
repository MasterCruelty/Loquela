// Situaciones A1: dialoghi di vita reale. Formato come content/de/scenes.

export default [
  {
    title: "In un bar di tapas a Madrid",
    place: "En el bar",
    register: "tú (al bar si dà del tu al cameriere, specie tra giovani; usted con persone anziane)",
    intro: `
      Sei a Madrid con un'amica, in un bar di tapas del centro. In Spagna al bar si ordina **al banco** (la barra) o al tavolo, si chiede la cuenta alla fine e la mancia è facoltativa.
      Imparerai a ordinare bevande e tapas, a chiedere che cosa c'è e a pagare. Grammatica in gioco: **querer, tener, poner** al presente, gli articoli e i numeri.
    `,
    goals: [
      "Ordinare da bere e da mangiare: ¿Me pones…? / Para mí…",
      "Chiedere che cosa c'è e quanto costa",
      "Chiedere il conto e pagare",
      "Capire le domande del cameriere: ¿Qué os pongo? ¿Algo más?",
    ],
    dialogue: [
      { s: "Camarero", de: "¡Buenas! ¿Qué os pongo?", it: "Salve! Cosa vi porto?", note: "«Poner» (mettere) al bar significa servire: ¿qué os pongo? = che cosa vi servo?" },
      { s: "Tú", you: true, de: "Hola. Para mí, una caña, por favor.", it: "Ciao. Per me una birra piccola, per favore." },
      { s: "Lucía", de: "Y para mí, un vino tinto.", it: "E per me un vino rosso." },
      { s: "Camarero", de: "Muy bien. ¿Queréis algo de comer?", it: "Benissimo. Volete qualcosa da mangiare?" },
      { s: "Tú", you: true, de: "Sí. ¿Qué tapas tenéis?", it: "Sì. Che tapas avete?" },
      { s: "Camarero", de: "Hay tortilla, croquetas de jamón, patatas bravas y calamares.", it: "C'è frittata di patate, crocchette al prosciutto, patate bravas e calamari." },
      { s: "Tú", you: true, de: "Pues una ración de croquetas y unas bravas, por favor.", it: "Allora una porzione di crocchette e delle patate bravas, per favore." },
      { s: "Camarero", de: "¡Marchando! ¿Algo más?", it: "Arrivano subito! Altro?" , note: "«¡Marchando!» è l'esclamazione tipica del cameriere spagnolo: arriva subito." },
      { s: "Tú", you: true, de: "No, de momento nada más, gracias.", it: "No, per ora nient'altro, grazie." },
      { s: "Tú", you: true, de: "Perdona, ¿nos cobras, por favor?", it: "Scusa, ci fai il conto, per favore?", note: "«¿Nos cobras?» (ci fai pagare?) è il modo più naturale per chiedere il conto al bar. Anche: «La cuenta, por favor»." },
      { s: "Camarero", de: "Claro. Son dieciséis euros con cincuenta.", it: "Certo. Sono sedici euro e cinquanta." },
      { s: "Tú", you: true, de: "Aquí tienes. Quédate con el cambio.", it: "Ecco qua. Tieni il resto." },
    ],
    phrases: [
      { de: "¿Me pones un café?", it: "Mi fai un caffè?", note: "Il modo più comune in Spagna. In America Latina: ¿Me da…? / ¿Me trae…?" },
      { de: "Para mí, …", it: "Per me, …" },
      { de: "¿Qué tenéis? / ¿Qué tapas hay?", it: "Cosa avete? / Che tapas ci sono?" },
      { de: "una caña / un tercio / una copa de vino", it: "una birra piccola alla spina / una birra in bottiglia da 33 cl / un bicchiere di vino" },
      { de: "una ración / media ración", it: "una porzione / mezza porzione (da condividere)" },
      { de: "¿Algo más? — Nada más, gracias.", it: "Altro? — Nient'altro, grazie." },
      { de: "¿Nos cobras? / La cuenta, por favor.", it: "Ci fai il conto? / Il conto, per favore." },
      { de: "Quédate con el cambio.", it: "Tieni il resto." },
    ],
    pitfalls: [
      { wrong: "Un vino rojo, por favor.", right: "Un vino tinto, por favor.", why: "Il vino rosso in spagnolo è «vino tinto». «Rojo» si usa per i colori, non per il vino." },
      { wrong: "Un caffè latte.", right: "Un café con leche.", why: "Il caffellatte è «café con leche»; un «cortado» è un caffè macchiato." },
      { wrong: "¿Puedo avere la cuenta?", right: "¿Me cobras? / La cuenta, por favor.", why: "«Avere» non esiste: si dice «tener», ma per chiedere il conto si usano formule fisse." },
      { wrong: "Quiero un bocadillo. (con tono secco)", right: "¿Me pones un bocadillo, por favor?", why: "«Quiero» non è scortese in Spagna, ma la domanda con «¿Me pones…?» suona più naturale e cordiale." },
    ],
    culture: `
      In Spagna le **tapas** sono piccole porzioni da condividere; a Granada, León o Jaén spesso arrivano **gratis** con ogni bevanda. Le **raciones** sono porzioni più grandi.
      Si cena tardi, tra le **21 e le 23**, e si «va de tapas» passando da un bar all'altro. Al banco si paga spesso alla fine, tutti insieme: dividere il conto alla romana si dice **pagar a escote**.
    `,
    exercises: [
      { p: "Il cameriere chiede «¿Qué os pongo?». Che cosa significa?", a: ["Cosa vi porto?"], c: ["Cosa vi porto?", "Dove vi metto?", "Quanto pagate?"], e: "«Poner» al bar = servire.", w: { "Dove vi metto?": "Letteralmente «poner» è mettere, ma al bar significa servire da bere o da mangiare.", "Quanto pagate?": "Per il conto si usa cobrar: ¿Os cobro?" } },
      { p: "¿Me ___ una caña, por favor? (poner, tu)", a: ["pones"], e: "poner, tú: pones." },
      { p: "Per me un vino rosso: Para mí, un vino ___.", a: ["tinto"], e: "Il vino rosso è «vino tinto»." },
      { p: "—¿Algo más? —No, nada ___, gracias.", a: ["más"], h: "con accento", e: "«Nada más» = nient'altro; más (più) porta l'accento." },
      { p: "Come chiedi il conto al bar in modo naturale?", a: ["¿Nos cobras, por favor?"], c: ["¿Nos cobras, por favor?", "¿Cuánto es la tapa?", "¿Me pones la cuenta?"], e: "«¿Nos cobras?» (ci fai pagare?) è la formula tipica.", w: { "¿Cuánto es la tapa?": "Chiede il prezzo di una tapa, non il conto.", "¿Me pones la cuenta?": "Si capisce, ma non si dice così: «poner» si usa per cibo e bevande." } },
      { p: "Tieni il resto: Quédate ___ el cambio.", a: ["con"], e: "Quedarse con algo = tenere qualcosa." },
    ],
    words: ["caña", "vino", "tapa", "ración", "cuenta", "cobrar", "poner", "cambio", "croqueta", "camarero"],
  },
  {
    title: "Conoscersi a uno scambio linguistico",
    place: "En un intercambio",
    register: "tú",
    intro: `
      Sei a un **intercambio** di lingue in un bar di Barcellona: spagnoli che vogliono parlare italiano e stranieri che vogliono parlare spagnolo. Ti presenti a Javier.
      Imparerai a presentarti, a chiedere e dire nome, provenienza, lavoro e motivo dello studio. Grammatica: **ser, llamarse, tener, vivir**, le domande.
    `,
    goals: [
      "Presentarsi: nome, provenienza, città, lavoro",
      "Fare domande personali semplici (¿De dónde eres? ¿A qué te dedicas?)",
      "Dire perché studi spagnolo e da quanto tempo",
      "Chiudere la conversazione e scambiarsi il contatto",
    ],
    dialogue: [
      { s: "Javier", de: "¡Hola! Soy Javier. ¿Cómo te llamas?", it: "Ciao! Sono Javier. Come ti chiami?" },
      { s: "Tú", you: true, de: "Hola, Javier. Me llamo Roberto. Encantado.", it: "Ciao Javier. Mi chiamo Roberto. Piacere." },
      { s: "Javier", de: "Igualmente. ¿De dónde eres?", it: "Piacere mio. Di dove sei?" },
      { s: "Tú", you: true, de: "Soy italiano, de Milán. ¿Y tú? ¿Eres de aquí?", it: "Sono italiano, di Milano. E tu? Sei di qui?" },
      { s: "Javier", de: "No, soy de Zaragoza, pero vivo en Barcelona desde hace cinco años.", it: "No, sono di Saragozza, ma vivo a Barcellona da cinque anni." },
      { s: "Javier", de: "¿Y a qué te dedicas?", it: "E di cosa ti occupi?", note: "«¿A qué te dedicas?» è il modo più naturale di chiedere il lavoro. Anche: «¿En qué trabajas?»" },
      { s: "Tú", you: true, de: "Soy ingeniero. Trabajo en una empresa de energía.", it: "Sono ingegnere. Lavoro in un'azienda energetica." },
      { s: "Javier", de: "¡Qué interesante! ¿Y por qué estudias español?", it: "Che interessante! E perché studi spagnolo?" },
      { s: "Tú", you: true, de: "Porque me encanta viajar y tengo amigos en Valencia.", it: "Perché mi piace molto viaggiare e ho amici a Valencia." },
      { s: "Javier", de: "Pues hablas muy bien. Yo estudio italiano, pero es difícil.", it: "Beh, parli molto bene. Io studio italiano, ma è difficile." },
      { s: "Tú", you: true, de: "¡Qué va! Para un español es muy fácil. ¿Me das tu número y practicamos juntos?", it: "Ma va'! Per uno spagnolo è facilissimo. Mi dai il tuo numero e facciamo pratica insieme?", note: "«¡Qué va!» = ma figurati, macché: si usa per negare con simpatia." },
      { s: "Javier", de: "¡Claro! Es el seis, uno, dos…", it: "Certo! È il sei, uno, due…" },
    ],
    phrases: [
      { de: "¿Cómo te llamas? — Me llamo…", it: "Come ti chiami? — Mi chiamo…" },
      { de: "Encantado / Encantada. — Igualmente.", it: "Piacere. — Piacere mio.", note: "Si accorda con chi parla: un uomo dice encantado, una donna encantada." },
      { de: "¿De dónde eres? — Soy de…", it: "Di dove sei? — Sono di…" },
      { de: "Vivo en … desde hace … años.", it: "Vivo a … da … anni.", note: "«desde hace» + periodo = da (quanto tempo)." },
      { de: "¿A qué te dedicas? / ¿En qué trabajas?", it: "Di cosa ti occupi? / Che lavoro fai?" },
      { de: "Soy ingeniero. / Trabajo en…", it: "Sono ingegnere. / Lavoro in…", note: "Davanti alla professione niente articolo: soy ingeniero (non «un ingeniero»)." },
      { de: "¿Me das tu número?", it: "Mi dai il tuo numero?" },
      { de: "¡Qué va!", it: "Ma figurati! Macché!" },
    ],
    pitfalls: [
      { wrong: "Soy un ingeniero.", right: "Soy ingeniero.", why: "Con ser + professione non si usa l'articolo (come in italiano «sono ingegnere»)." },
      { wrong: "Vivo en Barcelona da cinco años.", right: "Vivo en Barcelona desde hace cinco años.", why: "«Da (tempo)» si dice desde hace + periodo; «da» non esiste in spagnolo." },
      { wrong: "Estoy italiano.", right: "Soy italiano.", why: "La nazionalità è identità: ser." },
      { wrong: "Tengo 30 anni.", right: "Tengo 30 años.", why: "Attenzione: «años» con la ñ; «anos» senza tilde significa tutt'altro." },
    ],
    culture: `
      Gli **intercambios** sono molto diffusi nelle città spagnole: si trovano in bar, associazioni e app. Ci si dà subito del **tú**, anche tra sconosciuti di età diverse.
      Quando ci si presenta tra amici ci si saluta con **due baci** (dos besos), prima sulla guancia destra; tra uomini di solito una stretta di mano.
    `,
    exercises: [
      { p: "—Encantado. —___ . (piacere mio)", a: ["Igualmente"], e: "La risposta tipica a «encantado» è «igualmente»." },
      { p: "¿A qué te ___ ? (di cosa ti occupi)", a: ["dedicas"], e: "dedicarse: ¿a qué te dedicas?" },
      { p: "Soy ___ Milán.", a: ["de"], e: "Provenienza: ser de." },
      { p: "Vivo en Madrid desde ___ dos años.", a: ["hace"], e: "desde hace + periodo." },
      { p: "Quale frase è corretta?", a: ["Soy profesora de idiomas."], c: ["Soy profesora de idiomas.", "Soy una profesora de idiomas.", "Estoy profesora de idiomas."], e: "ser + professione, senza articolo.", w: { "Soy una profesora de idiomas.": "L'articolo si usa solo se c'è un aggettivo: soy una profesora muy buena.", "Estoy profesora de idiomas.": "La professione si dice con ser." } },
      { p: "Una donna risponde a «Mucho gusto». Che cosa dice?", a: ["Encantada"], c: ["Encantada", "Encantado", "Encantados"], e: "L'aggettivo concorda con chi parla.", w: { Encantado: "È la forma per un uomo.", Encantados: "È plurale: lo direbbero due persone insieme." } },
    ],
    words: ["llamarse", "encantado", "igualmente", "dedicarse", "ingeniero", "empresa", "desde", "hace", "número", "practicar"],
  },
  {
    title: "Chiedere la strada e prendere la metro",
    place: "En la calle y en el metro",
    register: "usted (con uno sconosciuto più anziano), tú (con i giovani)",
    intro: `
      Sei alla Puerta del Sol e vuoi andare al Museo del Prado e poi prendere la metro per l'Estadio Bernabéu. Chiedi informazioni a una signora e poi compri il biglietto.
      Imparerai a chiedere dove si trova qualcosa, a capire le indicazioni e a comprare un biglietto. Grammatica: **estar** e **hay**, imperativo di cortesia (siga, gire, coja) come formula, preposizioni di luogo.
    `,
    goals: [
      "Chiedere dove si trova un luogo con cortesia",
      "Capire le indicazioni: todo recto, a la derecha, la segunda calle…",
      "Chiedere quale linea prendere e dove cambiare",
      "Comprare un biglietto o una tessera",
    ],
    dialogue: [
      { s: "Tú", you: true, de: "Perdone, señora, ¿sabe dónde está el Museo del Prado?", it: "Mi scusi, signora, sa dov'è il Museo del Prado?", note: "Con uno sconosciuto più anziano: perdone (usted). Con un giovane: perdona." },
      { s: "Señora", de: "Sí, claro. Está cerca, a unos quince minutos andando.", it: "Sì, certo. È vicino, a circa quindici minuti a piedi." },
      { s: "Señora", de: "Siga todo recto por la calle de Alcalá y luego gire a la derecha en el Paseo del Prado.", it: "Vada sempre dritto per via Alcalá e poi giri a destra nel Paseo del Prado." },
      { s: "Tú", you: true, de: "¿Todo recto y luego a la derecha?", it: "Sempre dritto e poi a destra?" },
      { s: "Señora", de: "Eso es. El museo está a la izquierda, al lado del Jardín Botánico.", it: "Esatto. Il museo è a sinistra, accanto all'Orto botanico." },
      { s: "Tú", you: true, de: "Muchas gracias. Y después quiero ir al estadio del Real Madrid. ¿Hay metro por aquí?", it: "Grazie mille. E dopo voglio andare allo stadio del Real Madrid. C'è la metro qui vicino?" },
      { s: "Señora", de: "Sí, la estación de Banco de España está cerca del museo. Coja la línea dos y cambie a la diez en Plaza de España.", it: "Sì, la stazione Banco de España è vicino al museo. Prenda la linea due e cambi con la dieci a Plaza de España.", note: "In Spagna «coger» significa prendere (un mezzo). In gran parte dell'America Latina è una parola volgare: lì si dice «tomar»." },
      { s: "Tú", you: true, de: "Perfecto. Muchísimas gracias, es usted muy amable.", it: "Perfetto. Grazie mille, Lei è molto gentile." },
      { s: "Señora", de: "De nada, joven. ¡Que disfrute de Madrid!", it: "Prego, giovanotto. Si goda Madrid!" },
      { s: "Tú", you: true, de: "Hola, ¿cuánto cuesta un billete sencillo?", it: "Buongiorno, quanto costa un biglietto singolo?" },
      { s: "Empleado", de: "Un euro y medio. Pero con la tarjeta de diez viajes sale más barato.", it: "Un euro e mezzo. Ma con il carnet da dieci viaggi viene meno caro." },
      { s: "Tú", you: true, de: "Entonces una tarjeta de diez viajes, por favor.", it: "Allora un carnet da dieci viaggi, per favore." },
    ],
    phrases: [
      { de: "Perdone / Perdona, ¿dónde está…?", it: "Mi scusi / Scusa, dov'è…?" },
      { de: "¿Hay un/una … por aquí?", it: "C'è un/una … qui vicino?" },
      { de: "Siga todo recto.", it: "Vada sempre dritto." },
      { de: "Gire a la derecha / a la izquierda.", it: "Giri a destra / a sinistra." },
      { de: "la primera / segunda calle", it: "la prima / seconda strada" },
      { de: "Está a diez minutos andando.", it: "È a dieci minuti a piedi." },
      { de: "Coja la línea dos y cambie en…", it: "Prenda la linea due e cambi a…" },
      { de: "un billete sencillo / de ida y vuelta", it: "un biglietto singolo / di andata e ritorno" },
    ],
    pitfalls: [
      { wrong: "¿Dónde es el museo?", right: "¿Dónde está el museo?", why: "La posizione di un luogo si chiede con estar." },
      { wrong: "¿Está un metro por aquí?", right: "¿Hay metro por aquí?", why: "Per chiedere se esiste qualcosa (indeterminato) si usa hay." },
      { wrong: "Vado a piedi: Voy a piedes.", right: "Voy a pie / Voy andando.", why: "«A piedi» = a pie (singolare) o andando." },
      { wrong: "Giri alla destra: Gire a la derecha de la calle.", right: "Gire a la derecha (en la calle…).", why: "Si dice semplicemente «a la derecha», «a la izquierda»." },
    ],
    culture: `
      La metro di Madrid è ampia e economica; a Madrid e Barcellona i biglietti si caricano su una **tessera ricaricabile** (tarjeta). La **Puerta del Sol** è il «chilometro zero» delle strade spagnole.
      Gli spagnoli danno indicazioni volentieri e spesso con gesti; quando parli con persone anziane usa **usted**: è segno di rispetto, non di distanza.
    `,
    exercises: [
      { p: "Perdone, ¿dónde ___ la estación?", a: ["está"], e: "Posizione: estar." },
      { p: "¿___ una farmacia por aquí?", a: ["Hay"], e: "Esistenza di qualcosa di indeterminato: hay." },
      { p: "Siga todo ___ . (dritto)", a: ["recto"], e: "todo recto = sempre dritto." },
      { p: "Gire a la ___ . (a sinistra)", a: ["izquierda"], e: "a la izquierda = a sinistra." },
      { p: "Vai al museo a piedi. Come lo dici?", a: ["Voy andando."], c: ["Voy andando.", "Voy a piedi.", "Voy en pie."], e: "A piedi: andando o a pie.", w: { "Voy a piedi.": "«Piedi» è italiano: in spagnolo pie, e si dice a pie (singolare).", "Voy en pie.": "«En pie» significa «in piedi», non «a piedi»." } },
      { p: "In Messico, per dire «prendere l'autobus» si usa…", a: ["tomar"], c: ["tomar", "coger", "llevar"], e: "In gran parte dell'America Latina «coger» è volgare: si dice tomar.", w: { coger: "In Spagna è normalissimo, ma in Messico e Argentina ha un senso volgare.", llevar: "llevar = portare, non prendere un mezzo." } },
    ],
    words: ["perdonar", "estación", "línea", "todo recto", "a la derecha", "a la izquierda", "enfrente", "billete", "coger", "andar"],
  },
];
