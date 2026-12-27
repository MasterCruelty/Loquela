// Situaciones A2.

export default [
  {
    title: "Al mercato: frutta, pesce e quantità",
    place: "En el mercado",
    register: "usted o tú (al mercato si passa facilmente al tu)",
    intro: `
      Sei al Mercado Central di Valencia per comprare frutta e pesce. Al banco del pesce c'è il numero da prendere e il commesso chiede «¿Quién es el último?».
      Imparerai a chiedere il turno, a dire quantità e pesi, a chiedere consigli e a pagare. Grammatica: pronomi complemento (**lo, la, los, las**), numeri, quantità (medio kilo, un cuarto, una docena).
    `,
    goals: [
      "Chiedere il turno: ¿Quién es el último?",
      "Ordinare con pesi e quantità",
      "Chiedere se qualcosa è fresco o maturo e farsi consigliare",
      "Usare i pronomi per non ripetere: Me lo llevo",
    ],
    dialogue: [
      { s: "Tú", you: true, de: "Buenos días. ¿Quién es el último?", it: "Buongiorno. Chi è l'ultimo?", note: "Nei mercati e nei negozi spagnoli, entrando si chiede «¿Quién es el último?» per sapere dopo chi tocca a te." },
      { s: "Señor", de: "Soy yo. Usted va detrás de mí.", it: "Sono io. Lei è dopo di me." },
      { s: "Frutero", de: "¿Qué le pongo?", it: "Cosa le do?" },
      { s: "Tú", you: true, de: "Póngame un kilo de naranjas y medio kilo de fresas.", it: "Mi dia un chilo di arance e mezzo chilo di fragole." },
      { s: "Frutero", de: "¿Las naranjas son para zumo o para comer?", it: "Le arance sono da spremuta o da mangiare?" },
      { s: "Tú", you: true, de: "Para zumo. ¿Y estos melocotones están maduros?", it: "Da spremuta. E queste pesche sono mature?" },
      { s: "Frutero", de: "Están buenísimos, pruébelos. Hoy están de oferta: dos euros el kilo.", it: "Sono buonissime, le assaggi. Oggi sono in offerta: due euro al chilo." },
      { s: "Tú", you: true, de: "Mmm, sí, están muy dulces. Me llevo un kilo.", it: "Mmm, sì, sono molto dolci. Ne prendo un chilo.", note: "«Me llevo…» (mi porto via) è il modo naturale per dire che compri qualcosa." },
      { s: "Frutero", de: "¿Algo más?", it: "Altro?" },
      { s: "Tú", you: true, de: "No, eso es todo. ¿Cuánto es?", it: "No, è tutto. Quant'è?" },
      { s: "Frutero", de: "Son siete euros con veinte. ¿Quiere bolsa?", it: "Sono sette euro e venti. Vuole un sacchetto?" },
      { s: "Tú", you: true, de: "No, gracias, traigo la mía.", it: "No, grazie, ho la mia." },
    ],
    phrases: [
      { de: "¿Quién es el último? / ¿Quién da la vez?", it: "Chi è l'ultimo? / A chi tocca?" },
      { de: "¿Qué le pongo? / ¿Qué le doy?", it: "Cosa le do?" },
      { de: "Póngame… / Deme…", it: "Mi dia…", note: "Imperativo di cortesia con il pronome attaccato." },
      { de: "un kilo / medio kilo / un cuarto (de kilo) / cien gramos", it: "un chilo / mezzo chilo / due etti e mezzo / un etto" },
      { de: "una docena de huevos / un trozo de queso", it: "una dozzina di uova / un pezzo di formaggio" },
      { de: "¿Están maduros? / ¿Es fresco?", it: "Sono maturi? / È fresco?" },
      { de: "Me lo llevo. / Me los llevo.", it: "Lo prendo. / Li prendo." },
      { de: "Eso es todo. ¿Cuánto es?", it: "È tutto. Quant'è?" },
    ],
    pitfalls: [
      { wrong: "Un etto di prosciutto: Un etto de jamón.", right: "Cien gramos de jamón.", why: "In Spagna non si usa l'etto: si dice in grammi (cien gramos) o in frazioni di chilo (un cuarto)." },
      { wrong: "Prendo questo: Prendo esto.", right: "Me llevo esto.", why: "«Prender» in spagnolo significa accendere o attecchire. Per comprare: llevarse o quedarse con." },
      { wrong: "Las fresas son en oferta.", right: "Las fresas están de oferta.", why: "Si dice «estar de oferta»." },
      { wrong: "Le pesche: los pescados.", right: "Los melocotones.", why: "La pesca (frutto) è «melocotón»; «pescado» è il pesce da mangiare." },
    ],
    culture: `
      I **mercati coperti** (mercados de abastos) sono ancora il cuore della spesa in molte città: Valencia, Barcellona (la Boquería), Madrid (San Miguel, oggi più turistico).
      Il rito del **«¿Quién es el último?»** vale anche in panetteria e in farmacia senza numerino. I commessi danno spesso del tu e chiamano «cariño» o «guapo»: è affettuosità, non confidenza.
    `,
    exercises: [
      { p: "Entri in un negozio senza numerino. Che cosa chiedi?", a: ["¿Quién es el último?"], c: ["¿Quién es el último?", "¿Quién es el primero?", "¿Dónde está la cola?"], e: "Si chiede chi è l'ultimo, per sapere dopo chi tocca.", w: { "¿Quién es el primero?": "Il primo lo vedi già: ti serve sapere chi è l'ultimo arrivato.", "¿Dónde está la cola?": "Si capisce, ma la formula fissa è «¿Quién es el último?»." } },
      { p: "Mezzo chilo: ___ kilo.", a: ["medio"], e: "medio kilo (senza «un»)." },
      { p: "Queste fragole? ___ llevo. (le prendo)", a: ["Me las"], h: "las fresas", e: "Femminile plurale: me las llevo." },
      { p: "Las naranjas están ___ oferta.", a: ["de"], e: "estar de oferta." },
      { p: "___ un kilo de tomates, por favor. (mi dia, poner)", a: ["Póngame"], e: "Imperativo di usted + me: póngame." },
      { p: "Come si dice «pesca» (il frutto)?", a: ["melocotón"], c: ["melocotón", "pesca", "pescado"], e: "La pesca in Spagna è «melocotón» (in America «durazno»).", w: { pesca: "«Pesca» in spagnolo è l'attività del pescare.", pescado: "«Pescado» è il pesce da mangiare." } },
    ],
    words: ["mercado", "último", "kilo", "medio", "oferta", "llevar", "maduro", "melocotón", "bolsa", "docena"],
  },
  {
    title: "Un problema in albergo",
    place: "En la recepción del hotel",
    register: "usted",
    intro: `
      Sei in un hotel a Granada: l'aria condizionata della camera non funziona e il wifi è lentissimo. Vai alla reception per lamentarti con cortesia e ottenere una soluzione.
      Imparerai a descrivere un problema, a chiedere di cambiare camera e a rispondere alle proposte. Grammatica: **pretérito perfecto** (he intentado, no ha venido), **estar** + aggettivo, condizionale di cortesia **¿Podría…?**.
    `,
    goals: [
      "Spiegare un guasto: no funciona, está roto, hace ruido",
      "Dire che cosa hai già fatto: He llamado dos veces",
      "Chiedere con cortesia: ¿Podría cambiarme de habitación?",
      "Accettare o rifiutare una soluzione",
    ],
    dialogue: [
      { s: "Recepcionista", de: "Buenas tardes, ¿en qué puedo ayudarle?", it: "Buonasera, come posso aiutarla?" },
      { s: "Tú", you: true, de: "Buenas tardes. Estoy en la habitación 214 y el aire acondicionado no funciona.", it: "Buonasera. Sono nella camera 214 e l'aria condizionata non funziona." },
      { s: "Recepcionista", de: "Vaya, lo siento mucho. ¿Ha probado con el mando?", it: "Accidenti, mi dispiace molto. Ha provato con il telecomando?" },
      { s: "Tú", you: true, de: "Sí, lo he probado varias veces y también he llamado a recepción esta mañana, pero no ha venido nadie.", it: "Sì, ho provato più volte e ho anche chiamato la reception stamattina, ma non è venuto nessuno." },
      { s: "Recepcionista", de: "Le pido disculpas. Ahora mismo aviso al técnico.", it: "Le chiedo scusa. Avviso subito il tecnico." },
      { s: "Tú", you: true, de: "Es que hace mucho calor y no puedo dormir. ¿Podría cambiarme de habitación?", it: "Il fatto è che fa molto caldo e non riesco a dormire. Potrebbe cambiarmi camera?" , note: "«Es que…» introduce una spiegazione o una scusa: «il fatto è che…»." },
      { s: "Recepcionista", de: "Déjeme ver… Sí, tengo una habitación libre en el tercer piso, con vistas a la Alhambra.", it: "Mi lasci vedere… Sì, ho una camera libera al terzo piano, con vista sull'Alhambra." },
      { s: "Tú", you: true, de: "¡Perfecto! Ah, y otra cosa: el wifi va muy lento.", it: "Perfetto! Ah, e un'altra cosa: il wifi va lentissimo." },
      { s: "Recepcionista", de: "En el tercer piso la señal es mejor. Si tiene problemas, use esta contraseña.", it: "Al terzo piano il segnale è migliore. Se ha problemi, usi questa password." },
      { s: "Tú", you: true, de: "Muchas gracias por su ayuda.", it: "Grazie mille per il suo aiuto." },
      { s: "Recepcionista", de: "A usted. Y disculpe las molestias: el desayuno de mañana corre de nuestra cuenta.", it: "Grazie a Lei. E ci scusi per il disagio: la colazione di domani è offerta da noi.", note: "«Correr de nuestra cuenta» = essere a nostro carico, offerto da noi." },
    ],
    phrases: [
      { de: "… no funciona. / … está roto.", it: "… non funziona. / … è rotto." },
      { de: "Hace mucho ruido. / Hace mucho calor.", it: "C'è molto rumore. / Fa molto caldo." },
      { de: "He llamado dos veces, pero no ha venido nadie.", it: "Ho chiamato due volte, ma non è venuto nessuno." },
      { de: "Es que…", it: "Il fatto è che…" },
      { de: "¿Podría cambiarme de habitación?", it: "Potrebbe cambiarmi camera?" },
      { de: "Le pido disculpas. / Disculpe las molestias.", it: "Le chiedo scusa. / Ci scusi per il disagio." },
      { de: "Ahora mismo.", it: "Subito, immediatamente." },
      { de: "corre de nuestra cuenta", it: "è offerto da noi" },
    ],
    pitfalls: [
      { wrong: "El aire acondicionado no va bene.", right: "El aire acondicionado no funciona / no va bien.", why: "«Bene» è italiano: bien." },
      { wrong: "Ho chiamato ma nessuno è venuto: He llamado pero nadie es venido.", right: "He llamado, pero no ha venido nadie.", why: "L'ausiliare è sempre haber; e nadie dopo il verbo vuole il no." },
      { wrong: "¿Puede cambiarme la habitación?", right: "¿Podría cambiarme de habitación?", why: "«Cambiar de habitación» = cambiare camera; il condizionale «podría» è più cortese." },
      { wrong: "Estoy molesto per i disagi: Las molestias son molestas.", right: "Disculpe las molestias.", why: "«Molestia» = disturbo, disagio: formula fissa per scusarsi." },
    ],
    culture: `
      In Spagna lamentarsi con calma e cortesia funziona: la formula **«Es que…»** ammorbidisce la richiesta. Gli alberghi offrono spesso un piccolo rimborso o la colazione come scusa.
      Il **libro de reclamaciones** (o hojas de reclamación) è obbligatorio per legge in negozi, ristoranti e hotel: chiederlo è il passo formale se il problema non si risolve.
    `,
    exercises: [
      { p: "La ducha no ___ . (funziona)", a: ["funciona"], e: "funcionar: no funciona." },
      { p: "He llamado tres veces, pero no ha venido ___ .", a: ["nadie"], e: "no … nadie = nessuno." },
      { p: "¿___ cambiarme de habitación? (potrebbe, cortese)", a: ["Podría"], e: "Condizionale di cortesia: podría." },
      { p: "Il receptionist dice «Disculpe las molestias». Significa…", a: ["Ci scusi per il disagio."], c: ["Ci scusi per il disagio.", "Non ci disturbi.", "Le sue molestie sono scusate."], e: "Formula fissa di scuse.", w: { "Non ci disturbi.": "Sarebbe «No nos moleste».", "Le sue molestie sono scusate.": "«Molestia» è il disagio, non una molestia." } },
      { p: "___ que hace mucho calor. (il fatto è che)", a: ["Es"], e: "«Es que…» introduce la spiegazione." },
      { p: "Hai provato con il telecomando? ¿Ha ___ con el mando?", a: ["probado"], e: "probar → participio probado." },
    ],
    words: ["aire acondicionado", "funcionar", "romper", "ruido", "técnico", "cambiar", "disculpa", "molestia", "contraseña", "vista"],
  },
  {
    title: "In farmacia e dal medico",
    place: "En la farmacia y en el centro de salud",
    register: "usted",
    intro: `
      Da tre giorni hai mal di gola e un po' di febbre. Prima vai in farmacia, poi il farmacista ti consiglia il medico; al centro di salute descrivi i sintomi.
      Imparerai a descrivere sintomi e durata, a capire le domande del medico e le istruzioni. Grammatica: **doler** (come gustar), **desde hace**, imperativo di cortesia (tome, beba, descanse).
    `,
    goals: [
      "Descrivere i sintomi: me duele…, tengo fiebre, toso",
      "Dire da quando: desde hace tres días",
      "Capire domande e istruzioni del medico",
      "Chiedere come prendere un farmaco",
    ],
    dialogue: [
      { s: "Farmacéutica", de: "Buenos días, ¿qué necesita?", it: "Buongiorno, di cosa ha bisogno?" },
      { s: "Tú", you: true, de: "Me duele mucho la garganta y creo que tengo fiebre.", it: "Mi fa molto male la gola e credo di avere la febbre." },
      { s: "Farmacéutica", de: "¿Desde cuándo?", it: "Da quando?" },
      { s: "Tú", you: true, de: "Desde hace tres días. Y también toso mucho por la noche.", it: "Da tre giorni. E tossisco anche molto di notte." },
      { s: "Farmacéutica", de: "Para la garganta le doy estas pastillas, pero con fiebre de tres días es mejor ir al médico.", it: "Per la gola le do queste pastiglie, ma con la febbre da tre giorni è meglio andare dal medico." },
      { s: "Médico", de: "Siéntese, por favor. Cuénteme, ¿qué le pasa?", it: "Si sieda, per favore. Mi racconti, cosa le succede?" },
      { s: "Tú", you: true, de: "Tengo dolor de garganta, tos y unas décimas de fiebre.", it: "Ho mal di gola, tosse e qualche linea di febbre.", note: "«Unas décimas» = qualche decimo, qualche linea di febbre." },
      { s: "Médico", de: "Abra la boca y diga «a»… Sí, tiene la garganta muy roja. ¿Es alérgico a algún medicamento?", it: "Apra la bocca e dica «a»… Sì, ha la gola molto arrossata. È allergico a qualche farmaco?" },
      { s: "Tú", you: true, de: "No, que yo sepa no.", it: "No, che io sappia no." },
      { s: "Médico", de: "Es una faringitis. Tome este antibiótico cada ocho horas durante siete días y beba mucha agua.", it: "È una faringite. Prenda questo antibiotico ogni otto ore per sette giorni e beva molta acqua." },
      { s: "Tú", you: true, de: "¿Lo tomo antes o después de comer?", it: "Lo prendo prima o dopo mangiato?" },
      { s: "Médico", de: "Después de las comidas. Y descanse un par de días. Si no mejora, vuelva el lunes.", it: "Dopo i pasti. E si riposi un paio di giorni. Se non migliora, torni lunedì." },
    ],
    phrases: [
      { de: "Me duele la cabeza / Me duelen los oídos.", it: "Mi fa male la testa / Mi fanno male le orecchie.", note: "doler funziona come gustar: duele / duelen." },
      { de: "Tengo fiebre / tos / dolor de garganta.", it: "Ho la febbre / la tosse / mal di gola." },
      { de: "desde hace tres días", it: "da tre giorni" },
      { de: "¿Qué le pasa?", it: "Cosa le succede? Che cos'ha?" },
      { de: "Soy alérgico a…", it: "Sono allergico a…" },
      { de: "Tome una pastilla cada ocho horas.", it: "Prenda una compressa ogni otto ore." },
      { de: "antes / después de las comidas", it: "prima / dopo i pasti" },
      { de: "Si no mejora, vuelva.", it: "Se non migliora, torni." },
    ],
    pitfalls: [
      { wrong: "Tengo mal de cabeza.", right: "Me duele la cabeza. / Tengo dolor de cabeza.", why: "«Mal» non si usa così: si dice doler o tener dolor de." },
      { wrong: "Estoy constipado (= ho problemi intestinali).", right: "Estoy estreñido.", why: "«Constipado» in spagnolo significa raffreddato! Stitico è «estreñido»." },
      { wrong: "Me duelo la garganta.", right: "Me duele la garganta.", why: "Come gustar: il soggetto è la parte del corpo." },
      { wrong: "Tome una pastilla ogni otto ore: …cada otto horas.", right: "…cada ocho horas.", why: "Otto = ocho." },
    ],
    culture: `
      In Spagna per molti farmaci serve la **receta**; la sanità pubblica si basa sui **centros de salud** (ambulatori di quartiere) dove si chiede **cita previa**. Con la **tessera sanitaria europea** (TEAM) un turista italiano ha accesso alle cure pubbliche.
      Le **farmacie di turno** (farmacias de guardia) sono indicate da una croce verde e da un cartello con l'elenco.
    `,
    exercises: [
      { p: "Me ___ los pies. (mi fanno male)", a: ["duelen"], e: "Soggetto plurale: me duelen." },
      { p: "Tengo fiebre ___ hace dos días.", a: ["desde"], e: "desde hace + periodo." },
      { p: "Il medico chiede «¿Qué le pasa?». Che cosa vuole sapere?", a: ["Che cos'ha, quali sintomi"], c: ["Che cos'ha, quali sintomi", "Che cosa le è successo per strada", "Dove abita"], e: "«¿Qué le pasa?» = che cos'ha, che problema ha.", w: { "Che cosa le è successo per strada": "Non chiede di un incidente in particolare, ma del suo stato.", "Dove abita": "Sarebbe «¿Dónde vive?»." } },
      { p: "___ una pastilla cada ocho horas. (prenda, tomar)", a: ["Tome"], e: "Imperativo di usted: tome." },
      { p: "«Sono raffreddato» si dice…", a: ["Estoy resfriado."], c: ["Estoy resfriado.", "Soy resfriado.", "Estoy estreñido."], e: "resfriado = raffreddato, con estar. In Spagna si dice anche «estoy constipado», che vuol dire la stessa cosa: non «stitico».", w: { "Soy resfriado.": "Il raffreddore è uno stato: estar, non ser.", "Estoy estreñido.": "estreñido = stitico." } },
    ],
    words: ["doler", "garganta", "fiebre", "tos", "desde", "pastilla", "receta", "alérgico", "descansar", "mejorar"],
  },
  {
    title: "Organizzare il fine settimana su WhatsApp",
    place: "Por WhatsApp",
    register: "tú, lingua scritta informale",
    intro: `
      Scrivi in un gruppo WhatsApp con due amici spagnoli, Nuria e Dani, per organizzare il sabato: escursione, pranzo, cinema. Nei messaggi gli spagnoli abbreviano molto.
      Imparerai a proporre, accettare, rifiutare e spostare un piano. Grammatica: **ir a + infinito**, **quedar**, presente con valore di futuro, e qualche abbreviazione da chat.
    `,
    goals: [
      "Proporre un piano: ¿Os apetece…? ¿Y si vamos…?",
      "Accettare e rifiutare con naturalezza",
      "Fissare ora e luogo: ¿Quedamos a las…? ¿Dónde quedamos?",
      "Capire le abbreviazioni: q, xq, tb, finde, porfa",
    ],
    dialogue: [
      { s: "Nuria", de: "¡Hola! ¿Qué hacéis este finde?", it: "Ciao! Cosa fate questo fine settimana?", note: "«Finde» = fin de semana." },
      { s: "Tú", you: true, de: "Nada especial. ¿Os apetece ir a la sierra el sábado?", it: "Niente di speciale. Vi va di andare in montagna sabato?", note: "«¿Os apetece…?» = vi va di…? Molto usato in Spagna." },
      { s: "Dani", de: "¡Me apunto! Pero el sábado por la mañana tengo que trabajar. ¿Y si vamos por la tarde?", it: "Ci sto! Ma sabato mattina devo lavorare. E se andassimo il pomeriggio?" },
      { s: "Nuria", de: "Por la tarde hace mucho calor… ¿Y el domingo?", it: "Il pomeriggio fa molto caldo… E domenica?" },
      { s: "Tú", you: true, de: "Vale, el domingo me viene bien. ¿Quedamos a las nueve en la estación de Chamartín?", it: "Va bene, domenica mi va bene. Ci vediamo alle nove alla stazione di Chamartín?" },
      { s: "Dani", de: "Uf, a las nueve es muy temprano xq el sábado salgo. ¿A las diez?", it: "Uff, alle nove è prestissimo perché sabato esco. Alle dieci?", note: "«xq» = porque (perché)." },
      { s: "Tú", you: true, de: "Perfecto, a las diez. Yo llevo bocadillos para todos.", it: "Perfetto, alle dieci. Io porto i panini per tutti." },
      { s: "Nuria", de: "Genial, yo llevo fruta y agua. ¿Comemos en el pueblo después?", it: "Fantastico, io porto frutta e acqua. Mangiamo in paese dopo?" },
      { s: "Dani", de: "Sí, porfa, conozco un restaurante buenísimo con cochinillo.", it: "Sì, per favore, conosco un ristorante buonissimo con il maialino arrosto.", note: "«Porfa» = por favor." },
      { s: "Tú", you: true, de: "¡Hecho! Pues nos vemos el domingo a las diez. ¡Hasta el domingo!", it: "Fatto! Allora ci vediamo domenica alle dieci. A domenica!" },
    ],
    phrases: [
      { de: "¿Os apetece…? / ¿Te apetece…?", it: "Vi va di…? / Ti va di…?" },
      { de: "¿Y si vamos…?", it: "E se andassimo…?" },
      { de: "¡Me apunto!", it: "Ci sto! Vengo anch'io!" },
      { de: "Me viene bien / No me viene bien.", it: "Mi va bene / Non mi va bene (come orario)." },
      { de: "¿Quedamos a las…? ¿Dónde quedamos?", it: "Ci vediamo alle…? Dove ci vediamo?" },
      { de: "¡Hecho! / ¡Genial!", it: "Fatto! / Fantastico!" },
      { de: "q = que · xq = porque · tb = también · finde = fin de semana · porfa = por favor", it: "abbreviazioni da chat" },
    ],
    pitfalls: [
      { wrong: "¿Os va de ir a la sierra?", right: "¿Os apetece ir a la sierra?", why: "«Andare di» non esiste: si dice apetecer (come gustar)." },
      { wrong: "Ci vediamo alle 10: Nos vemos a las 10 horas.", right: "Nos vemos a las diez. / Quedamos a las diez.", why: "Non serve «horas»." },
      { wrong: "Sabato mattina: sábado mañana.", right: "El sábado por la mañana.", why: "Con le parti del giorno: por la mañana / por la tarde / por la noche." },
      { wrong: "¡Mi apunto!", right: "¡Me apunto!", why: "Il pronome spagnolo è me." },
    ],
    culture: `
      Il verbo **quedar** è il re dei piani tra amici: «¿Quedamos?» (ci vediamo?), «He quedado con Ana» (ho appuntamento con Ana).
      Intorno a Madrid la **sierra de Guadarrama** è la meta classica per le escursioni della domenica, raggiungibile in treno da Chamartín. Il **cochinillo** (maialino da latte arrosto) è il piatto tipico di Segovia.
    `,
    exercises: [
      { p: "¿Te ___ ir al cine? (ti va)", a: ["apetece"], e: "apetecer funziona come gustar: te apetece." },
      { p: "—¿Vienes? —¡Me ___ ! (ci sto)", a: ["apunto"], e: "¡Me apunto! = ci sto." },
      { p: "¿___ a las ocho en la plaza? (ci vediamo)", a: ["Quedamos"], e: "quedar = darsi appuntamento." },
      { p: "El lunes no me ___ bien. (non mi va bene)", a: ["viene"], e: "venir bien = andare bene (orario)." },
      { p: "Nel messaggio leggi «xq». Che cosa significa?", a: ["porque"], c: ["porque", "por qué no", "equis"], e: "xq = porque (perché).", w: { "por qué no": "Sarebbe «xq no».", equis: "x si legge equis, ma xq abbrevia porque (x = por)." } },
      { p: "Sabato pomeriggio: el sábado ___ la tarde.", a: ["por"], e: "por la tarde." },
    ],
    words: ["apetecer", "apuntarse", "quedar", "finde", "sierra", "temprano", "llevar", "bocadillo", "genial", "hecho"],
  },
];
