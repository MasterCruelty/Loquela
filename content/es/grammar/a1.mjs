// Gramática A1. Ogni punto: structure, title, text, compare?, examples [[es, it]], exercises [{ p, a, c?, h?, e, w? }].
// Nel testo: righe "- " diventano elenchi, righe "| a | b |" tabelle, **grassetto**.

export default [
  {
    structure: "yo soy · tú eres · él es …",
    title: "Pronomi soggetto e il verbo ser",
    text: `
      **Ser** (essere) è irregolare come in italiano. Il pronome soggetto, come in italiano, di solito **si omette**: «soy Roberto», non «yo soy Roberto» (si usa solo per insistere o distinguere).

      | persona | ser | italiano |
      | yo | soy | io sono |
      | tú | eres | tu sei |
      | él / ella / usted | es | lui / lei / Lei è |
      | nosotros / nosotras | somos | noi siamo |
      | vosotros / vosotras | sois | voi siete |
      | ellos / ellas / ustedes | son | loro sono / Loro sono |

      - **nosotros, vosotros, ellos** hanno un femminile: nosotras, vosotras, ellas (solo donne).
      - **usted** (Lei) e **ustedes** (Loro, voi formale) vogliono il verbo alla 3ª persona.
      - In America Latina **ustedes** sostituisce sempre vosotros, anche tra amici.
    `,
    compare: `Molto simile all'italiano. Differenze: «eres» (sei) e «sois» (siete); e il femminile plurale «nosotras/vosotras», che l'italiano non ha.`,
    examples: [
      ["Soy Roberto. Soy italiano, de Milán.", "Sono Roberto. Sono italiano, di Milano."],
      ["¿Eres estudiante?", "Sei studente?"],
      ["¿Es usted la señora García?", "È Lei la signora García?"],
      ["Somos amigos desde hace años.", "Siamo amici da anni."],
      ["Ellas son de Sevilla.", "Loro (donne) sono di Siviglia."],
    ],
    exercises: [
      { p: "Nosotros ___ de Italia.", a: ["somos"], e: "nosotros somos: noi siamo." },
      { p: "¿Tú ___ médico?", a: ["eres"], h: "tu sei", e: "tú eres: attenzione, non «es»." },
      { p: "Señor López, ¿___ usted de Madrid?", a: ["es"], h: "usted → 3ª persona", e: "usted si coniuga alla 3ª singolare: usted es." },
      { p: "Vosotros ___ muy simpáticos.", a: ["sois"], e: "vosotros sois: voi siete." },
      { p: "Per dire «siamo amiche» (solo donne) si usa…", a: ["nosotras"], c: ["nosotras", "nosotros", "ellas"], e: "nosotras è il femminile di nosotros.", w: { nosotros: "nosotros si usa per un gruppo maschile o misto.", ellas: "ellas = loro (donne), non noi." } },
    ],
    tags: ["verbi", "ser"],
  },
  {
    structure: "hablo · como · vivo",
    title: "Il presente dei verbi regolari (-ar, -er, -ir)",
    text: `
      Come in italiano, i verbi si dividono in tre gruppi secondo l'infinito: **-ar** (hablar), **-er** (comer), **-ir** (vivir). Si toglie la desinenza e si aggiungono quelle del presente.

      | persona | hablar | comer | vivir |
      | yo | hablo | como | vivo |
      | tú | hablas | comes | vives |
      | él / ella / usted | habla | come | vive |
      | nosotros | hablamos | comemos | vivimos |
      | vosotros | habláis | coméis | vivís |
      | ellos / ustedes | hablan | comen | viven |

      - La 2ª plurale porta l'**accento scritto**: habláis, coméis, vivís.
      - -er e -ir sono uguali tranne nosotros e vosotros (comemos / vivimos, coméis / vivís).
      - Il presente spagnolo si usa anche per il futuro vicino: «mañana trabajo» (domani lavoro).
    `,
    compare: `Le desinenze somigliano molto all'italiano (parlo, parli, parla). Attenzione alla 2ª singolare in **-s** (hablas, comes) e alla 3ª plurale in **-n** (hablan, comen, viven).`,
    examples: [
      ["Hablo un poco de español.", "Parlo un po' di spagnolo."],
      ["¿Dónde vives?", "Dove abiti?"],
      ["Comemos a las dos.", "Pranziamo alle due."],
      ["¿Trabajáis los sábados?", "Lavorate il sabato?"],
      ["Mis padres viven en Milán.", "I miei genitori vivono a Milano."],
    ],
    exercises: [
      { p: "Yo ___ (trabajar) en una oficina.", a: ["trabajo"], e: "yo + -o: trabajo." },
      { p: "¿Tú ___ (comer) carne?", a: ["comes"], e: "-er, tú: comes." },
      { p: "Nosotros ___ (vivir) en el centro.", a: ["vivimos"], h: "-ir, nosotros", e: "-ir alla 1ª plurale: vivimos (non «vivemos»)." },
      { p: "Vosotros ___ (hablar) muy rápido.", a: ["habláis"], h: "con accento", e: "vosotros + -áis, con accento scritto: habláis." },
      { p: "Ellos ___ (leer) el periódico.", a: ["leen"], e: "-er, ellos: leen." },
    ],
    tags: ["verbi", "presente"],
  },
  {
    structure: "el / la / los / las · un / una",
    title: "Articoli, genere e plurale",
    text: `
      | | maschile | femminile |
      | determinativo singolare | el libro | la casa |
      | determinativo plurale | los libros | las casas |
      | indeterminativo singolare | un libro | una casa |
      | indeterminativo plurale | unos libros | unas casas |

      **Plurale dei nomi**:
      - dopo vocale si aggiunge **-s**: casa → casas, coche → coches.
      - dopo consonante si aggiunge **-es**: ciudad → ciudades, español → españoles.
      - -z diventa **-ces**: lápiz → lápices, vez → veces.
      - le parole in -ión perdono l'accento: canción → canciones.

      **Contrazioni**: a + el = **al** (voy al cine), de + el = **del** (la casa del profesor). Con la, los, las non c'è contrazione.

      **Unos / unas** = alcuni, qualche, circa: unos amigos (degli amici), unos diez euros (circa dieci euro).
    `,
    compare: `Non esistono lo, gli, l': «el estudiante» (lo studente), «los amigos» (gli amici), «el hombre» (l'uomo). Le preposizioni articolate sono solo due: **al** e **del** (non «alla», «nella»…).`,
    examples: [
      ["El hotel está cerca de la estación.", "L'hotel è vicino alla stazione."],
      ["Los españoles cenan tarde.", "Gli spagnoli cenano tardi."],
      ["Voy al mercado con unos amigos.", "Vado al mercato con degli amici."],
      ["Es el coche del vecino.", "È la macchina del vicino."],
      ["Tengo dos lápices y una goma.", "Ho due matite e una gomma."],
    ],
    exercises: [
      { p: "___ estudiantes (gli studenti) son de Roma.", a: ["Los"], e: "Maschile plurale: los. Non esiste «gli»." },
      { p: "Plurale di «la ciudad»: las ___", a: ["ciudades"], h: "consonante finale", e: "Dopo consonante si aggiunge -es: ciudades." },
      { p: "Plurale di «la vez»: las ___", a: ["veces"], h: "-z", e: "-z diventa -ces: veces." },
      { p: "Vamos ___ cine esta noche. (a + el)", a: ["al"], e: "a + el si contrae in al." },
      { p: "Il plurale di «la canción» è…", a: ["las canciones"], c: ["las canciones", "las canciónes", "los canciones"], e: "-ión perde l'accento al plurale: canciones.", w: { "las canciónes": "Al plurale l'accento cade già sulla penultima sillaba: non si scrive.", "los canciones": "canción è femminile: las." } },
    ],
    tags: ["articoli", "nomi"],
  },
  {
    structure: "ser · estar · hay",
    title: "Ser, estar e hay",
    text: `
      Lo spagnolo ha due verbi per «essere» e uno per «esserci».

      **Ser**: che cosa o chi è qualcosa — identità, origine, professione, carattere, materia, ora e data.
      **Estar**: dove si trova e come sta — posizione, stati momentanei, risultato di un'azione.
      **Hay**: c'è / ci sono (esistenza), invariabile, con nomi senza articolo determinativo.

      | persona | estar |
      | yo | estoy |
      | tú | estás |
      | él / ella / usted | está |
      | nosotros | estamos |
      | vosotros | estáis |
      | ellos / ustedes | están |

      - **¿Dónde está el baño?** (il bagno determinato → estar) / **¿Hay un baño por aquí?** (un bagno qualsiasi → hay).
      - Gli eventi però «sono» in un posto: **La fiesta es en mi casa** (ser).
    `,
    compare: `L'italiano usa «essere» per entrambi: «sono stanco» e «sono italiano». In spagnolo: **estoy** cansado (stato), **soy** italiano (identità). E «c'è» si traduce **hay**, mai «está».`,
    examples: [
      ["Soy de Milán, pero ahora estoy en Valencia.", "Sono di Milano, ma ora sono a Valencia."],
      ["Estamos muy cansados.", "Siamo molto stanchi."],
      ["¿Dónde está la estación?", "Dov'è la stazione?"],
      ["Hay un supermercado en la esquina.", "C'è un supermercato all'angolo."],
      ["El café está frío.", "Il caffè è freddo."],
    ],
    exercises: [
      { p: "Madrid ___ la capital de España.", a: ["es"], e: "Identità: ser." },
      { p: "Hoy ___ (yo) muy contento.", a: ["estoy"], h: "stato d'animo", e: "Stato momentaneo: estar → estoy." },
      { p: "¿Dónde ___ el museo del Prado?", a: ["está"], e: "Posizione di qualcosa di determinato: estar." },
      { p: "En mi calle ___ dos farmacias.", a: ["hay"], e: "Esistenza, senza articolo determinativo: hay (invariabile)." },
      { p: "Quale frase è corretta?", a: ["Hay un banco cerca de aquí."], c: ["Hay un banco cerca de aquí.", "Está un banco cerca de aquí.", "Es un banco cerca de aquí."], e: "Con un/una (indeterminato) si usa hay.", w: { "Está un banco cerca de aquí.": "estar si usa con cose determinate: el banco está…", "Es un banco cerca de aquí.": "ser non indica dove si trova qualcosa." } },
    ],
    tags: ["verbi", "ser", "estar"],
  },
  {
    structure: "tengo · voy · hago · quiero · puedo",
    title: "Verbi irregolari frequenti al presente",
    text: `
      Alcuni verbi molto usati sono irregolari. Due tipi da conoscere subito:

      **1. Cambio della vocale** (solo yo, tú, él, ellos: le forme «a stivale»; nosotros e vosotros restano regolari):
      | tipo | esempio |
      | e → ie | querer: quiero, quieres, quiere, queremos, queréis, quieren |
      | o → ue | poder: puedo, puedes, puede, podemos, podéis, pueden |
      | e → i (solo -ir) | pedir: pido, pides, pide, pedimos, pedís, piden |

      **2. Irregolari alla 1ª persona** (e a volte anche altrove):
      | verbo | yo | tú | él |
      | tener | tengo | tienes | tiene |
      | venir | vengo | vienes | viene |
      | hacer | hago | haces | hace |
      | poner | pongo | pones | pone |
      | salir | salgo | sales | sale |
      | saber | sé | sabes | sabe |
      | ir | voy | vas | va |

      Ir: voy, vas, va, **vamos**, vais, van.
    `,
    compare: `Lo «stivale» esiste anche in italiano (vengo, vieni, viene, veniamo, venite, vengono). In spagnolo le vocali cambiano in modo regolare: **e → ie**, **o → ue**: pienso (penso), duermo (dormo), vuelvo (torno).`,
    examples: [
      ["Tengo treinta años.", "Ho trent'anni."],
      ["¿Quieres un café?", "Vuoi un caffè?"],
      ["No puedo ir mañana.", "Non posso andare domani."],
      ["¿Qué haces el sábado?", "Cosa fai sabato?"],
      ["Vamos a la playa.", "Andiamo in spiaggia."],
    ],
    exercises: [
      { p: "Yo ___ (tener) dos hermanos.", a: ["tengo"], e: "tener → yo tengo." },
      { p: "¿Tú ___ (querer) venir?", a: ["quieres"], h: "e → ie", e: "querer cambia e → ie: quieres." },
      { p: "Nosotros no ___ (poder) salir.", a: ["podemos"], h: "nosotros è regolare", e: "nosotros e vosotros non cambiano vocale: podemos." },
      { p: "¿A qué hora ___ (salir, tú) del trabajo?", a: ["sales"], e: "Solo yo è irregolare (salgo): tú sales." },
      { p: "Ellos ___ (ir) al cine.", a: ["van"], e: "ir: voy, vas, va, vamos, vais, van." },
      { p: "Yo no ___ (saber) la respuesta.", a: ["sé"], h: "con accento", e: "saber → yo sé (con accento, diverso dal pronome se)." },
    ],
    tags: ["verbi", "presente", "irregolari"],
  },
  {
    structure: "me llamo · me levanto",
    title: "I verbi riflessivi",
    text: `
      I verbi riflessivi hanno il pronome attaccato all'infinito: **llamarse, levantarse, ducharse**. Al presente il pronome va **prima** del verbo:

      | persona | levantarse |
      | yo | me levanto |
      | tú | te levantas |
      | él / ella / usted | se levanta |
      | nosotros | nos levantamos |
      | vosotros | os levantáis |
      | ellos / ustedes | se levantan |

      - Con infinito e gerundio il pronome si attacca alla fine: **Tengo que levantarme** temprano.
      - Alcuni riflessivi spagnoli non lo sono in italiano e viceversa: **quedarse** (restare), **irse** (andarsene), **casarse** (sposarsi).
    `,
    compare: `Come in italiano (mi chiamo, ti alzi). Differenza: «vi» si dice **os** (os levantáis), e all'infinito il pronome si unisce sempre: levantarse = alzarsi.`,
    examples: [
      ["¿Cómo te llamas? — Me llamo Roberto.", "Come ti chiami? — Mi chiamo Roberto."],
      ["Me levanto a las siete.", "Mi alzo alle sette."],
      ["Los domingos nos quedamos en casa.", "La domenica restiamo a casa."],
      ["¿A qué hora os acostáis?", "A che ora andate a letto?"],
      ["Tengo que ducharme.", "Devo farmi la doccia."],
    ],
    exercises: [
      { p: "Yo ___ llamo Ana.", a: ["me"], e: "yo → me: me llamo." },
      { p: "¿Vosotros ___ acostáis tarde?", a: ["os"], e: "vosotros → os." },
      { p: "Mi hermano ___ ducha por la mañana.", a: ["se"], e: "él → se." },
      { p: "Tenemos que ___ (levantarse) temprano. (noi)", a: ["levantarnos"], h: "il pronome si attacca all'infinito", e: "Con l'infinito il pronome si unisce alla fine e concorda: levantarnos." },
    ],
    tags: ["verbi", "riflessivi"],
  },
  {
    structure: "me gusta · me gustan",
    title: "Gustar e i verbi come gustar",
    text: `
      **Gustar** funziona come «piacere» in italiano: la cosa che piace è il soggetto, la persona è il complemento.

      | a chi | pronome | verbo |
      | (a mí) | me | gusta / gustan |
      | (a ti) | te | gusta / gustan |
      | (a él / ella / usted) | le | gusta / gustan |
      | (a nosotros) | nos | gusta / gustan |
      | (a vosotros) | os | gusta / gustan |
      | (a ellos / ustedes) | les | gusta / gustan |

      - **gusta** con un nome singolare o un infinito: me gusta el café, me gusta viajar.
      - **gustan** con un nome plurale: me gustan los gatos.
      - «A mí», «a ti»… servono per insistere o per chiarire: **A mí** me gusta, ¿y **a ti**? — **A mí también / A mí tampoco**.

      Come gustar: **encantar** (piacere molto), **interesar**, **doler** (far male), **parecer**: ¿Qué te parece? (Che ne pensi?)
    `,
    compare: `Identico all'italiano «mi piace / mi piacciono». Attenzione a «le»: a lui / a lei / a Lei: **le gusta**. E «anche a me» = **a mí también**, «neanche a me» = **a mí tampoco**.`,
    examples: [
      ["Me gusta mucho la comida española.", "Mi piace molto il cibo spagnolo."],
      ["¿Te gustan las películas de Almodóvar?", "Ti piacciono i film di Almodóvar?"],
      ["A mi madre le encanta bailar.", "A mia madre piace moltissimo ballare."],
      ["Me duele la cabeza.", "Mi fa male la testa."],
      ["—No me gusta el fútbol. —A mí tampoco.", "—Non mi piace il calcio. —Neanche a me."],
    ],
    exercises: [
      { p: "Me ___ los perros.", a: ["gustan"], e: "Soggetto plurale (los perros): gustan." },
      { p: "A Pedro ___ gusta el cine.", a: ["le"], e: "A lui: le gusta." },
      { p: "¿___ gusta cocinar? (a vosotros)", a: ["Os"], e: "A voi: os gusta. Infinito → singolare." },
      { p: "—Me encanta el mar. —A mí ___ . (anche a me)", a: ["también"], e: "Accordo con una frase affermativa: también." },
      { p: "—No me gusta el ajo. —A mí ___ . (neanche a me)", a: ["tampoco"], e: "Accordo con una frase negativa: tampoco." },
      { p: "Quale frase è corretta?", a: ["Nos gusta mucho viajar."], c: ["Nos gusta mucho viajar.", "Nosotros gustamos mucho viajar.", "Nos gustan mucho viajar."], e: "La cosa che piace (viajar, infinito) è il soggetto singolare.", w: { "Nosotros gustamos mucho viajar.": "Come in italiano non si dice «noi piacciamo viaggiare».", "Nos gustan mucho viajar.": "Un infinito è singolare: gusta." } },
    ],
    tags: ["verbi", "gustar"],
  },
  {
    structure: "¿qué? · ¿cuál? · ¿dónde? · ¿cuándo? · ¿cómo?",
    title: "Le domande",
    text: `
      Le parole interrogative portano **sempre l'accento** e la domanda si apre con **¿**:

      | spagnolo | italiano |
      | ¿qué? | che cosa? che? |
      | ¿quién? / ¿quiénes? | chi? |
      | ¿cuál? / ¿cuáles? | quale? quali? |
      | ¿dónde? / ¿adónde? | dove? / verso dove? |
      | ¿de dónde? | da dove? |
      | ¿cuándo? | quando? |
      | ¿cómo? | come? |
      | ¿cuánto/a/os/as? | quanto/a/i/e? |
      | ¿por qué? | perché? |

      - **¿qué?** davanti a un nome = «che, quale»: ¿Qué libro lees?
      - **¿cuál?** davanti al verbo ser, per scegliere tra cose note: ¿Cuál es tu número? (qual è il tuo numero?)
      - **¿por qué?** (perché?, staccato e con accento) / **porque** (perché, nella risposta).
      - Le domande sì/no non cambiano l'ordine: ¿Tienes hambre? Conta l'intonazione.
    `,
    compare: `«Qual è…?» si dice **¿cuál es…?**, mai «¿qué es…?» (che significa «che cos'è?»). E «perché?» (domanda) e «perché» (risposta) in spagnolo si scrivono in modo diverso: **por qué / porque**.`,
    examples: [
      ["¿De dónde eres?", "Di dove sei?"],
      ["¿Cuál es tu dirección?", "Qual è il tuo indirizzo?"],
      ["¿Qué quieres tomar?", "Cosa vuoi prendere?"],
      ["¿Cuántos años tienes?", "Quanti anni hai?"],
      ["¿Por qué estudias español? — Porque me gusta.", "Perché studi spagnolo? — Perché mi piace."],
    ],
    exercises: [
      { p: "¿___ es tu nombre? (qual)", a: ["Cuál"], e: "Davanti a ser per chiedere un dato: ¿cuál es…?" },
      { p: "¿___ vives? (dove)", a: ["Dónde"], e: "¿Dónde? con accento." },
      { p: "¿___ hermanos tienes? (quanti)", a: ["Cuántos"], h: "concorda con hermanos", e: "Maschile plurale: cuántos." },
      { p: "¿Por qué no vienes? — ___ estoy cansado.", a: ["Porque"], e: "Nella risposta: porque, attaccato e senza accento." },
      { p: "Come chiedi «Che cos'è questo?»", a: ["¿Qué es esto?"], c: ["¿Qué es esto?", "¿Cuál es esto?", "¿Qué está esto?"], e: "Per chiedere una definizione: ¿qué es…?", w: { "¿Cuál es esto?": "cuál serve per scegliere o chiedere un dato (il nome, il numero).", "¿Qué está esto?": "Per definire si usa ser." } },
    ],
    tags: ["domande"],
  },
  {
    structure: "mi · tu · su · este · ese · aquel",
    title: "Possessivi e dimostrativi",
    text: `
      **Possessivi davanti al nome** (senza articolo!):
      | persona | singolare | plurale |
      | yo | mi casa | mis casas |
      | tú | tu casa | tus casas |
      | él / ella / usted / ellos | su casa | sus casas |
      | nosotros | nuestro piso, nuestra casa | nuestros, nuestras |
      | vosotros | vuestro piso, vuestra casa | vuestros, vuestras |

      **Possessivi dopo il nome o da soli**: mío, tuyo, suyo, nuestro, vuestro: un amigo **mío** (un mio amico), ¿Es **tuyo**? (È tuo?)

      **Dimostrativi**: tre distanze.
      | | qui (vicino a me) | lì (vicino a te) | là (lontano) |
      | maschile | este | ese | aquel |
      | femminile | esta | esa | aquella |
      | plurale | estos, estas | esos, esas | aquellos, aquellas |
      | neutro (cose non nominate) | esto | eso | aquello |
    `,
    compare: `In italiano si dice «la mia casa»; in spagnolo **mi casa**, senza articolo. «Su» è ambiguo (suo, sua, loro, Suo): il contesto chiarisce, oppure si dice «la casa de él». I dimostrativi sono tre, come nel toscano «questo, codesto, quello».`,
    examples: [
      ["Mi hermana vive en Barcelona.", "Mia sorella vive a Barcellona."],
      ["¿Es este tu coche?", "È questa la tua macchina?"],
      ["Nuestros amigos llegan mañana.", "I nostri amici arrivano domani."],
      ["¿Qué es eso?", "Che cos'è quello?"],
      ["Esa camisa es mía.", "Quella camicia è mia."],
    ],
    exercises: [
      { p: "___ padres son de Roma. (i miei)", a: ["Mis"], e: "Plurale e senza articolo: mis padres." },
      { p: "___ casa es muy bonita. (la nostra)", a: ["Nuestra"], e: "nuestra (femminile), senza articolo." },
      { p: "¿Es ___ bolso? (tuo)", a: ["tu"], h: "senza accento", e: "Possessivo: tu (senza accento). tú con accento è il pronome." },
      { p: "___ libro que tengo aquí es interesante. (questo)", a: ["Este"], e: "Vicino a chi parla, maschile: este." },
      { p: "«Questa è la mia valigia, non la tua.»: Esta es mi maleta, no la ___.", a: ["tuya"], e: "Da solo: tuyo/tuya, che concorda con maleta: la tuya." },
    ],
    tags: ["possessivi", "dimostrativi"],
  },
  {
    structure: "voy a + infinitivo · tengo que + infinitivo",
    title: "Il futuro vicino (ir a) e l'obbligo (tener que)",
    text: `
      **Ir a + infinito** esprime un'intenzione o un futuro vicino, come l'italiano «sto per / ho intenzione di»:
      - **Voy a cenar** con unos amigos. (Ceno / andrò a cena con degli amici.)
      - **¿Qué vas a hacer** este verano?

      **Tener que + infinito** = dovere (obbligo personale):
      - **Tengo que trabajar** mañana.

      **Hay que + infinito** = bisogna (obbligo generale, impersonale):
      - **Hay que reservar** mesa.

      Altre costruzioni utili: **querer + infinito** (volere), **poder + infinito** (potere), **acabar de + infinito** (avere appena fatto): Acabo de llegar.
    `,
    compare: `«Vado a mangiare» in italiano è movimento; in spagnolo «voy a comer» è soprattutto **futuro**: «Voy a comer en casa» = mangerò a casa. «Devo» si dice **tengo que** (non «debo», più formale e morale).`,
    examples: [
      ["Mañana voy a visitar el museo.", "Domani visiterò il museo."],
      ["¿Vais a venir a la fiesta?", "Venite alla festa?"],
      ["Tengo que llamar a mi madre.", "Devo chiamare mia madre."],
      ["Hay que comprar pan.", "Bisogna comprare il pane."],
      ["Acabo de llegar a Madrid.", "Sono appena arrivato a Madrid."],
    ],
    exercises: [
      { p: "Esta noche ___ a ver una película. (io)", a: ["voy"], e: "ir a + infinito: voy a ver." },
      { p: "Nosotros ___ que estudiar más.", a: ["tenemos"], e: "tener que: tenemos que." },
      { p: "Para entrar ___ que pagar. (bisogna)", a: ["hay"], e: "Obbligo impersonale: hay que." },
      { p: "¿Qué ___ a hacer el domingo? (tu)", a: ["vas"], e: "tú vas a hacer." },
      { p: "«Sono appena arrivato»: ___ de llegar.", a: ["Acabo"], e: "acabar de + infinito = aver appena fatto." },
    ],
    tags: ["verbi", "futuro", "perifrasi"],
  },
  {
    structure: "a · en · de · desde · hasta",
    title: "Preposizioni di luogo e movimento",
    text: `
      | preposizione | uso | esempio |
      | **a** | direzione (con verbi di movimento) | Voy a Madrid. Vamos al cine. |
      | **en** | stato in luogo; mezzo di trasporto | Vivo en Milán. Voy en tren. |
      | **de** | provenienza, possesso, materia | Soy de Italia. La casa de Ana. |
      | **desde … hasta** | da … a (percorso, tempo) | Desde Madrid hasta Toledo. |
      | **por** | attraverso, per | Paseo por el centro. |

      - Con le città, **a** (movimento) e **en** (stato): Voy **a** Sevilla / Estoy **en** Sevilla.
      - A piedi: **a pie** / **andando**; in macchina: **en coche**.
      - Davanti a una persona complemento oggetto si mette **a**: Veo **a** María. Conozco **a** tu hermano. (Non con le cose: Veo el mar.)
    `,
    compare: `«Sono a Madrid» → **estoy en Madrid** (en, non a!). «Vado in Spagna» → **voy a España** (a, non en!). E la «a» davanti alle persone non esiste in italiano: «vedo Maria» = **veo a María**.`,
    examples: [
      ["Este verano voy a España.", "Quest'estate vado in Spagna."],
      ["Ahora estamos en Granada.", "Adesso siamo a Granada."],
      ["Voy al trabajo en bicicleta.", "Vado al lavoro in bici."],
      ["Esta tarde veo a mis amigos.", "Questo pomeriggio vedo i miei amici."],
      ["La tienda abre de nueve a dos.", "Il negozio apre dalle nove alle due."],
    ],
    exercises: [
      { p: "Mis padres viven ___ Roma.", a: ["en"], e: "Stato in luogo: en." },
      { p: "Mañana vamos ___ Toledo.", a: ["a"], e: "Movimento verso un luogo: a." },
      { p: "Voy a la oficina ___ metro.", a: ["en"], e: "Mezzo di trasporto: en." },
      { p: "¿Conoces ___ mi hermana?", a: ["a"], h: "persona come complemento", e: "Complemento oggetto di persona: a." },
      { p: "Quale frase è corretta?", a: ["Estoy en Barcelona."], c: ["Estoy en Barcelona.", "Estoy a Barcelona.", "Soy en Barcelona."], e: "Stato in luogo con le città: en.", w: { "Estoy a Barcelona.": "Calco dell'italiano «sono a»: in spagnolo per lo stato si usa en.", "Soy en Barcelona.": "La posizione si esprime con estar." } },
    ],
    tags: ["preposizioni"],
  },
  {
    structure: "son las tres · el lunes · el 5 de mayo",
    title: "L'ora, i giorni e le date",
    text: `
      **L'ora** si dice con **ser**: es la una, son las dos, son las tres **y cuarto**, son las cuatro **menos cuarto**, son las cinco **y media**.
      - A che ora? **¿A qué hora?** — **A las ocho**.
      - Di mattina / pomeriggio / sera: **de la mañana / de la tarde / de la noche**.

      **I giorni** si scrivono minuscoli e prendono l'articolo:
      - **el lunes** (lunedì, quello prossimo), **los lunes** (il lunedì, ogni lunedì).

      **Le date**: el 5 **de** mayo **de** 2026. Il primo del mese: **el uno** (in America anche el primero) de mayo.

      | | |
      | ayer / hoy / mañana | ieri / oggi / domani |
      | por la mañana | di mattina |
      | esta tarde | oggi pomeriggio |
      | el fin de semana | il fine settimana |
    `,
    compare: `«Lunedì vado» = **el lunes voy** (con articolo). Attenzione a «mañana»: da solo significa **domani**, con l'articolo **la mañana** è la mattina: «mañana por la mañana» = domani mattina.`,
    examples: [
      ["¿Qué hora es? — Son las diez y veinte.", "Che ore sono? — Sono le dieci e venti."],
      ["El concierto empieza a las nueve de la noche.", "Il concerto comincia alle nove di sera."],
      ["Los sábados no trabajo.", "Il sabato non lavoro."],
      ["Mi cumpleaños es el 12 de marzo.", "Il mio compleanno è il 12 marzo."],
      ["Nos vemos mañana por la mañana.", "Ci vediamo domani mattina."],
    ],
    exercises: [
      { p: "___ la una y media.", a: ["Es"], h: "una è singolare", e: "Con la una: es. Con le altre ore: son." },
      { p: "Son las cinco ___ cuarto. (le cinque meno un quarto)", a: ["menos"], e: "menos cuarto = meno un quarto." },
      { p: "La reunión es ___ lunes. (lunedì)", a: ["el"], e: "I giorni vogliono l'articolo: el lunes." },
      { p: "«Domani mattina»: mañana por la ___", a: ["mañana"], e: "mañana por la mañana." },
      { p: "Il 3 aprile si dice: el 3 ___ abril.", a: ["de"], e: "Le date usano de: el 3 de abril." },
    ],
    tags: ["ora", "date"],
  },
];
