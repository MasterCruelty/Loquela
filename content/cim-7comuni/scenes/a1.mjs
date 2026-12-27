// Situazioni A1 — cimbro dei Sette Comuni.
// I dialoghi montano frasi del dizionario di Roana. Le battute adattate o composte a partire da quelle
// sono segnate «da verificare» nella nota.

export default [
  {
    title: "Un incontro a Roana",
    place: "Robaan, davanti all'Istituto di Cultura Cimbra",
    register: "du, tra persone che si conoscono appena",
    intro: `
      Sei a Roana (**Robaan**) per un incontro sulla lingua cimbra. Conosci Anna, che è del posto, e provi a dire le tue prime frasi.
      Imparerai a salutare, chiedere il nome e la provenienza, dire quanto sai parlare. Grammatica: **sainan**, le domande con **-to** (hòozasto, khìmmasto, khànndo).
    `,
    goals: [
      "Salutare: Guuten morgont!",
      "Chiedere e dire il nome: Bia hòozasto? — Ich hòoze…",
      "Dire che parli poco: Ich bòaz mintzikh prèchtan",
      "Salutare andando via: Bar séghansich!",
    ],
    dialogue: [
      { s: "Anna", de: "Guuten morgont! Bia stéesto?", it: "Buongiorno! Come stai?" },
      { s: "Du", you: true, de: "Bóol, vorbaisgòtt. Bia hòozasto?", it: "Bene, grazie. Come ti chiami?", note: "La risposta «bóol, vorbaisgòtt» è composta per il corso (da verificare)." },
      { s: "Anna", de: "Ich hòoze Anna. Un du?", it: "Mi chiamo Anna. E tu?" },
      { s: "Du", you: true, de: "Ich hòoze Roberto.", it: "Mi chiamo Roberto." },
      { s: "Anna", de: "Von bannont khìmmasto?", it: "Da dove vieni?", note: "von bannont = da dove; khìmmasto = vieni tu." },
      { s: "Du", you: true, de: "Ich hèrbige ka Sleege. Un du?", it: "Abito ad Asiago. E tu?" },
      { s: "Anna", de: "Ich pin von hia. Khànndo prèchtan zimbrisch?", it: "Io sono di qui. Sai parlare cimbro?", note: "Battuta adattata da «Bar sainan von hia» e «Khànndo prèchtan bèllosch?» (da verificare)." },
      { s: "Du", you: true, de: "Ich bòaz mintzikh prèchtan.", it: "So parlare poco." },
      { s: "Anna", de: "Ich och prèchte zimbrisch. Den saaztige géech inn ka Sleege.", it: "Anch'io parlo cimbro. Sabato vado ad Asiago.", note: "géech = gèa + ich: il pronome si attacca perché la frase comincia con «den saaztige»." },
      { s: "Du", you: true, de: "Bar séghansich!", it: "Arrivederci!" },
    ],
    phrases: [
      { de: "Bia hòozasto? — Ich hòoze…", it: "Come ti chiami? — Mi chiamo…" },
      { de: "Von bannont khìmmasto?", it: "Da dove vieni?" },
      { de: "Ich hèrbige ka Sleege.", it: "Abito ad Asiago." },
      { de: "Ich bòaz mintzikh prèchtan.", it: "So parlare poco." },
      { de: "Hàbatar vorstànt?", it: "Avete capito?" },
      { de: "Bar séghansich!", it: "Arrivederci!" },
    ],
    pitfalls: [
      { wrong: "Bia hòoze du?", right: "Bia hòozasto?", why: "Nelle domande «du» si attacca al verbo e diventa -to." },
      { wrong: "Den saaztige ich gèa ka Sleege.", right: "Den saaztige géech ka Sleege.", why: "Il verbo resta al secondo posto e il pronome lo segue." },
      { wrong: "Leggere «Anna ist von hia» con la v di «von» come f.", right: "La v si legge v.", why: "Nei Sette Comuni la v non è una f, a differenza del tedesco e di Luserna." },
    ],
    culture: `
      I **Siban Komaün** (Sette Comuni) sono i paesi dell'Altopiano: **Sleege** (Asiago), **Robaan** (Roana), **Rotz** (Rotzo), **Ghèl** (Gallio), **Vüüsche** (Foza), **Ghenebe** (Enego) e **Lusaan** (Lusiana). Per secoli formarono una federazione autonoma sotto Venezia.
      Il cimbro è rimasto più a lungo nel territorio di Roana, soprattutto a Mezzaselva (**Toballe**). Oggi lo custodisce l'Istituto di Cultura Cimbra di Roana, che pubblica il dizionario online.
    `,
    exercises: [
      { p: "Buongiorno! Guuten ___ !", a: ["morgont"], e: "Guuten morgont!" },
      { p: "Come stai? Bia ___ ?", a: ["stéesto"], e: "Bia stéesto?" },
      { p: "Abito ad Asiago: Ich hèrbige ___ Sleege.", a: ["ka"], e: "ka Sleege = ad Asiago." },
      { p: "So parlare poco: Ich ___ mintzikh prèchtan.", a: ["bòaz"], e: "bizzan: ich bòaz." },
      { p: "Anna dice: «Von bannont khìmmasto?» Che cosa vuole sapere?", a: ["Da dove vieni"], c: ["Da dove vieni", "Dove vai", "Quando vieni"], e: "von bannont = da dove.", w: { "Dove vai": "Sarebbe «ba» con geenan (andare).", "Quando vieni": "Quando = bénne." } },
    ],
    words: ["guuten morgont", "bia stéesto", "vorbaisgòtt", "bia hòozasto", "ich hòoze", "von bannont khìmmasto", "hèrbigan", "zimbrisch", "mintzikh", "bar séghansich"],
  },
  {
    title: "Una sera all'osteria",
    place: "In tavèrna, ad Asiago",
    register: "du, alla buona",
    intro: `
      È una sera fresca d'estate. Entri in un'osteria (**tavèrna**) di Asiago, ordini qualcosa e fai due chiacchiere con chi serve.
      Imparerai a chiedere con garbo, parlare di cibo e rispondere a un invito. Grammatica: **béllan** (bìlldo?), **khòan**, **met** + dativo.
    `,
    goals: [
      "Chiedere: Prìngmar an glas milch, bìlldo?",
      "Dire che hai o non hai fame",
      "Chiedere di che cosa è fatto un piatto",
      "Augurare buon appetito e salutare",
    ],
    dialogue: [
      { s: "Anton", de: "Guuten aabent! Bia stéesto?", it: "Buonasera! Come stai?" },
      { s: "Du", you: true, de: "Bóol, vorbaisgòtt. Haint ist khuul!", it: "Bene, grazie. Stasera è fresco!", note: "khuul = fresco. La risposta è composta (da verificare)." },
      { s: "Anton", de: "Bìlldo an glas bain?", it: "Vuoi un bicchiere di vino?", note: "Sul modello di «Bìlldo an òa…?» (vuoi un uovo?)." },
      { s: "Du", you: true, de: "Na, vorbaisgòtt. Prìngmar an glas milch, bìlldo?", it: "No, grazie. Portami un bicchiere di latte, per favore!" },
      { s: "Anton", de: "Dar kheese ist gamàcht mettar milche, un de pulta met sörchan meele.", it: "Il formaggio è fatto col latte, e la polenta con farina di granturco." },
      { s: "Du", you: true, de: "Pulta un kheese! Ja, gèrne.", it: "Polenta e formaggio! Sì, volentieri.", note: "«Ja, gèrne» è composto con parole del dizionario (da verificare)." },
      { s: "Anton", de: "Izz gèrne!", it: "Buon appetito!" },
      { s: "Du", you: true, de: "Vorbaisgòtt! Guuta nacht allen!", it: "Grazie! Buona notte a tutti!" },
    ],
    phrases: [
      { de: "Prìngmar an glas milch, bìlldo?", it: "Portami un bicchiere di latte, per favore!" },
      { de: "An glas bain.", it: "Un bicchiere di vino." },
      { de: "Ich han khòan hungar.", it: "Non ho fame." },
      { de: "Tüut asò!", it: "Basta così!" },
      { de: "Izz gèrne!", it: "Buon appetito!" },
    ],
    pitfalls: [
      { wrong: "Ich han nèt hungar.", right: "Ich han khòan hungar.", why: "Davanti a un nome «non… nessun» è khòan, come kein in tedesco." },
      { wrong: "met de milch", right: "mettar milche", why: "met vuole il dativo e si fonde con l'articolo: met + dar = mettar." },
    ],
    culture: `
      Il formaggio è l'orgoglio dell'Altopiano, e il dizionario ne conserva tutto il vocabolario: il paiolo, la cagliata, i pascoli. Secondo una sua frase, **pulten un kheese** (polenta e formaggio) sono un buon nutrimento.
      «Buon appetito» si dice in due modi: **Izz gèrne!** (mangia volentieri) e «Izz lustikh!» (mangia allegro).
    `,
    exercises: [
      { p: "Un bicchiere di vino: an ___ bain", a: ["glas"], e: "an glas bain." },
      { p: "Non ho fame: Ich han khòan ___", a: ["hungar"], e: "hungar = fame." },
      { p: "Il formaggio è fatto col latte: Dar kheese ist gamàcht ___ milche.", a: ["mettar"], e: "met + dar = mettar." },
      { p: "Buon appetito! Izz ___ !", a: ["gèrne"], e: "Izz gèrne!" },
      { p: "In «Prìngmar an glas milch, bìlldo?», la parola «bìlldo» serve a…", a: ["chiedere con gentilezza"], c: ["chiedere con gentilezza", "rifiutare", "chiedere il prezzo"], e: "Alla lettera «vuoi?»: rende gentile la richiesta.", w: { rifiutare: "Per rifiutare: na, vorbaisgòtt.", "chiedere il prezzo": "«Quanto» sarebbe bievel." } },
    ],
    words: ["guuten aabent", "tavèrna", "glas", "bain", "milch", "kheese", "pulta", "hungar", "bìlldo", "izz gèrne"],
  },
  {
    title: "La famiglia e i programmi",
    place: "A casa di Anna, a Mezzaselva",
    register: "du, tra amici",
    intro: `
      Anna ti invita a casa sua. Parlate della famiglia, del lavoro e di che cosa fare nei prossimi giorni.
      Imparerai a parlare dei tuoi, fare un programma e disdire. Grammatica: **possessivi** con l'articolo, **müzzan**, i giorni con **den**.
    `,
    goals: [
      "Parlare della famiglia: De dain faméja ist gròaz",
      "Chiedere il lavoro: Baz ist de dain èrbot?",
      "Fare un programma: Den sùntige géebar…",
      "Dire che non puoi: Morgen khìmmich nèt",
    ],
    dialogue: [
      { s: "Anna", de: "Géebar inn! Haüte màchetz khalt.", it: "Entriamo! Oggi fa freddo." },
      { s: "Du", you: true, de: "'Z ist an schöoz haus! Ìsz alt?", it: "È una bella casa! È vecchia?", note: "ìsz = ist + 'z, è (esso)? Battuta composta (da verificare)." },
      { s: "Anna", de: "'Z önjar haus ist alt. Ich lébe mettar main faméjen.", it: "La nostra casa è vecchia. Vivo con la mia famiglia." },
      { s: "Du", you: true, de: "De dain faméja ist gròaz! Bievel khindar sàinta?", it: "La tua famiglia è numerosa! Quanti bambini ci sono?" },
      { s: "Anna", de: "Drai khindar: an püuble un zbòa diernlen. Baz ist de dain èrbot?", it: "Tre bambini: un bimbo e due bimbe. Qual è il tuo mestiere?", note: "La prima frase è composta (da verificare)." },
      { s: "Du", you: true, de: "Ich pin an lirnar. Bénne khìmmasto zo vènnamich?", it: "Sono insegnante. Quando vieni a trovarmi?" },
      { s: "Anna", de: "Morgen khìmmich nèt, übarmorgen bulle. Ich müzz geenan zo misse.", it: "Domani non vengo, dopodomani sì. Devo andare a messa." },
      { s: "Du", you: true, de: "Guut! Un den vraitige géebar kan balle.", it: "Bene! E venerdì andiamo al bosco.", note: "Composta con «den vraitige», «géebar» e «kan balle» (da verificare)." },
      { s: "Anna", de: "Haint khìmmich, pàitmar!", it: "Stasera vengo, aspettami!" },
    ],
    phrases: [
      { de: "Ich lébe mettar main faméjen.", it: "Vivo con la mia famiglia." },
      { de: "Baz ist de dain èrbot?", it: "Qual è il tuo mestiere?" },
      { de: "Bénne khìmmasto zo vènnamich?", it: "Quando vieni a trovarmi?" },
      { de: "Morgen khìmmich nèt, übarmorgen bulle.", it: "Domani non vengo, dopodomani sì." },
      { de: "Grüuzmar de dain!", it: "Salutami i tuoi!" },
    ],
    pitfalls: [
      { wrong: "Main faméja ist gròaz.", right: "De main faméja ist gròaz.", why: "Il possessivo vuole l'articolo, come in italiano: la mia." },
      { wrong: "Zbeen diernlen.", right: "Zbòa diernlen.", why: "Con i neutri e i femminili «due» è zbòa; zbeen è maschile." },
    ],
    culture: `
      Nel dizionario la famiglia ha un detto tutto suo: **de faméja ist dar hèart vomme lébinge**, la famiglia è il focolare della vita. Molte delle sue frasi vengono da registrazioni di parlanti dell'Altopiano, che raccontano la vita di casa, i pascoli e la guerra.
    `,
    exercises: [
      { p: "Vivo con la mia famiglia: Ich lébe mettar main ___", a: ["faméjen"], h: "faméja", e: "Al dativo: faméjen." },
      { p: "Qual è il tuo mestiere? Baz ist de dain ___ ?", a: ["èrbot", "arbot"], e: "arbot (o èrbot) = lavoro." },
      { p: "Quando vieni a trovarmi? ___ khìmmasto zo vènnamich?", a: ["Bénne"], e: "bénne = quando." },
      { p: "Venerdì: den ___", a: ["vraitige"], e: "den vraitige." },
      { p: "Anna dice «Morgen khìmmich nèt, übarmorgen bulle». Quando viene?", a: ["Dopodomani"], c: ["Dopodomani", "Domani", "Mai"], e: "übarmorgen = dopodomani; bulle = sì.", w: { Domani: "Domani dice di no: khìmmich nèt.", Mai: "Mai = nia." } },
    ],
    words: ["faméja", "haus", "khint", "püuble", "diernle", "lirnar", "arbot", "übarmorgen", "bulle", "haint"],
  },
];
