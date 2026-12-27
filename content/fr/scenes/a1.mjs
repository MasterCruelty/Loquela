// Situations A1.

export default [
  {
    title: "In boulangerie a Parigi",
    place: "Dans une boulangerie, à Paris",
    register: "vous (sempre con i negozianti)",
    intro: `
      È mattina e entri in una boulangerie del Marais per comprare il pane e qualcosa per la colazione. In Francia si saluta sempre entrando: «Bonjour, madame / monsieur».
      Imparerai a salutare, ordinare, chiedere il prezzo e pagare. Grammatica: **je voudrais**, **articoli e partitivo**, **numeri**, **c'est combien ?**
    `,
    goals: [
      "Salutare entrando e uscendo da un negozio",
      "Ordinare con cortesia: Je voudrais…, Je vais prendre…",
      "Chiedere e capire un prezzo",
      "Pagare: en espèces, par carte",
    ],
    dialogue: [
      { s: "Boulangère", de: "Bonjour, monsieur !", it: "Buongiorno, signore!" },
      { s: "Tu", you: true, de: "Bonjour, madame. Je voudrais une baguette, s'il vous plaît.", it: "Buongiorno, signora. Vorrei una baguette, per favore.", note: "In Francia non si entra mai in un negozio senza dire «Bonjour»: è considerato maleducato." },
      { s: "Boulangère", de: "Une tradition ou une baguette classique ?", it: "Una tradition o una baguette classica?", note: "La «baguette tradition» è fatta con farina senza additivi: più croccante e un po' più cara." },
      { s: "Tu", you: true, de: "Une tradition, bien cuite. Et deux croissants.", it: "Una tradition, ben cotta. E due cornetti." },
      { s: "Boulangère", de: "Avec ceci ?", it: "Altro?", note: "«Avec ceci ?» o «Et avec ça ?» = altro?" },
      { s: "Tu", you: true, de: "Un pain au chocolat aussi. C'est combien ?", it: "Anche un pain au chocolat. Quant'è?" },
      { s: "Boulangère", de: "Alors, ça fait cinq euros vingt.", it: "Allora, sono cinque euro e venti." },
      { s: "Tu", you: true, de: "Je peux payer par carte ?", it: "Posso pagare con la carta?" },
      { s: "Boulangère", de: "Bien sûr. Vous pouvez approcher la carte… Voilà, c'est bon. Merci !", it: "Certo. Può avvicinare la carta… Ecco, a posto. Grazie!" },
      { s: "Tu", you: true, de: "Merci, bonne journée !", it: "Grazie, buona giornata!" },
      { s: "Boulangère", de: "Merci, vous aussi. Au revoir !", it: "Grazie, anche a lei. Arrivederci!" },
    ],
    phrases: [
      { de: "Bonjour, madame / monsieur.", it: "Buongiorno, signora / signore." },
      { de: "Je voudrais…, s'il vous plaît.", it: "Vorrei…, per favore." },
      { de: "Avec ceci ? / Et avec ça ?", it: "Altro?" },
      { de: "C'est tout, merci.", it: "È tutto, grazie." },
      { de: "C'est combien ? / Ça fait combien ?", it: "Quant'è?" },
      { de: "Je peux payer par carte / en espèces ?", it: "Posso pagare con la carta / in contanti?" },
      { de: "Bonne journée ! / Bonne soirée !", it: "Buona giornata! / Buona serata!" },
    ],
    pitfalls: [
      { wrong: "Je veux une baguette.", right: "Je voudrais une baguette.", why: "«Je veux» suona come un ordine: in negozio si usa il condizionale." },
      { wrong: "Entrare senza salutare.", right: "Bonjour, madame !", why: "In Francia il saluto entrando è obbligatorio per cortesia." },
      { wrong: "Un cornetto: un cornet.", right: "Un croissant.", why: "«Cornet» è il cono (gelato o di carta)." },
      { wrong: "Cinq euros et vingt.", right: "Cinq euros vingt.", why: "Nei prezzi non si usa «et» tra euro e centesimi." },
    ],
    culture: `
      La **boulangerie** è un'istituzione: i francesi comprano il pane fresco ogni giorno, spesso due volte. Ogni anno a Parigi si elegge la **meilleure baguette** e il vincitore fornisce il pane all'Eliseo.
      Il **pain au chocolat** nel sud-ovest si chiama **chocolatine**: una delle discussioni più amate dai francesi.
    `,
    exercises: [
      { p: "___ une baguette, s'il vous plaît. (vorrei)", a: ["Je voudrais"], e: "Je voudrais = vorrei." },
      { p: "La commessa dice «Avec ceci ?». Che cosa chiede?", a: ["Se vuoi altro"], c: ["Se vuoi altro", "Se paghi con la carta", "Se vuoi un sacchetto"], e: "Avec ceci ? = altro?", w: { "Se paghi con la carta": "Sarebbe «Par carte ?».", "Se vuoi un sacchetto": "Sarebbe «Vous voulez un sac ?»." } },
      { p: "Quant'è? C'est ___ ?", a: ["combien"], e: "combien = quanto." },
      { p: "Posso pagare in contanti? Je peux payer ___ espèces ?", a: ["en"], e: "en espèces; par carte." },
      { p: "Uscendo dici: Bonne ___ !", a: ["journée"], e: "Bonne journée = buona giornata." },
      { p: "Cinque euro e venti →", a: ["cinq euros vingt"], c: ["cinq euros vingt", "cinq euros et vingt", "cinq et vingt euros"], e: "Senza et.", w: { "cinq euros et vingt": "Nei prezzi non si usa et.", "cinq et vingt euros": "Ordine sbagliato." } },
    ],
    words: ["boulangerie", "baguette", "croissant", "pain au chocolat", "vouloir", "combien", "payer", "carte", "journée", "merci"],
  },
  {
    title: "Presentarsi in un coworking a Lione",
    place: "Dans un espace de coworking, à Lyon",
    register: "tu (tra giovani professionisti si passa subito al tu)",
    intro: `
      Il tuo primo giorno in un coworking di Lione. Alla macchinetta del caffè conosci Léa, una grafica, e Karim, uno sviluppatore. Vi presentate e parlate di lavoro e di città.
      Imparerai a presentarti, a dire da dove vieni e che lavoro fai, a fare domande semplici. Grammatica: **être, avoir, s'appeler**, **pronomi soggetto**, **domande con est-ce que**, **c'est / il est**.
    `,
    goals: [
      "Presentarti: nome, provenienza, lavoro",
      "Fare domande agli altri",
      "Usare il tu e capire quando passare dal vous al tu",
      "Proporre un caffè o un pranzo",
    ],
    dialogue: [
      { s: "Léa", de: "Salut ! Tu es nouveau ? Je ne t'ai jamais vu ici.", it: "Ciao! Sei nuovo? Non ti ho mai visto qui." },
      { s: "Tu", you: true, de: "Oui, c'est mon premier jour. Je m'appelle Roberto.", it: "Sì, è il mio primo giorno. Mi chiamo Roberto." },
      { s: "Léa", de: "Enchantée ! Moi, c'est Léa. Et lui, c'est Karim.", it: "Piacere! Io sono Léa. E lui è Karim.", note: "«Moi, c'est…» è il modo più naturale per presentarsi nel parlato." },
      { s: "Karim", de: "Salut, Roberto. Tu es d'où ?", it: "Ciao, Roberto. Di dove sei?" },
      { s: "Tu", you: true, de: "Je suis italien, de Milan. J'habite à Lyon depuis deux semaines.", it: "Sono italiano, di Milano. Abito a Lione da due settimane." },
      { s: "Karim", de: "Et qu'est-ce que tu fais dans la vie ?", it: "E che lavoro fai?", note: "«Qu'est-ce que tu fais dans la vie ?» = che lavoro fai?" },
      { s: "Tu", you: true, de: "Je suis ingénieur. Je travaille pour une entreprise italienne, mais à distance. Et vous ?", it: "Sono ingegnere. Lavoro per un'azienda italiana, ma da remoto. E voi?" },
      { s: "Léa", de: "Moi, je suis graphiste et Karim est développeur. Tu parles très bien français !", it: "Io sono grafica e Karim è sviluppatore. Parli molto bene francese!" },
      { s: "Tu", you: true, de: "Merci, c'est gentil. J'apprends depuis six mois. Est-ce que vous parlez italien ?", it: "Grazie, sei gentile. Studio da sei mesi. Voi parlate italiano?" },
      { s: "Karim", de: "Un petit peu : «ciao», «pizza», «grazie» !", it: "Un pochino: «ciao», «pizza», «grazie»!" },
      { s: "Léa", de: "On va déjeuner ensemble à midi ? Il y a un bouchon très sympa à côté.", it: "Andiamo a pranzo insieme a mezzogiorno? C'è un bouchon molto carino qui accanto.", note: "Il «bouchon» è il ristorante tipico lionese." },
      { s: "Tu", you: true, de: "Avec plaisir !", it: "Con piacere!" },
    ],
    phrases: [
      { de: "Je m'appelle… / Moi, c'est…", it: "Mi chiamo… / Io sono…" },
      { de: "Enchanté(e) !", it: "Piacere!" },
      { de: "Tu es d'où ? / Vous êtes d'où ?", it: "Di dove sei? / Di dov'è?" },
      { de: "Je suis italien(ne), de Milan.", it: "Sono italiano/a, di Milano." },
      { de: "Qu'est-ce que tu fais dans la vie ?", it: "Che lavoro fai?" },
      { de: "J'habite à Lyon depuis deux semaines.", it: "Abito a Lione da due settimane." },
      { de: "Avec plaisir !", it: "Con piacere!" },
    ],
    pitfalls: [
      { wrong: "Je suis Roberto, sono ingegnere: Je suis un ingénieur.", right: "Je suis ingénieur.", why: "Con le professioni dopo être non si mette l'articolo." },
      { wrong: "Abito a Lione da due settimane: J'habite à Lyon da deux semaines.", right: "J'habite à Lyon depuis deux semaines.", why: "«Da» + periodo = depuis." },
      { wrong: "Tu es de où ?", right: "Tu es d'où ?", why: "de → d' davanti a vocale." },
      { wrong: "Je travaille in remoto: Je travaille en remote.", right: "Je travaille à distance / en télétravail.", why: "Da remoto = à distance o en télétravail." },
    ],
    culture: `
      Tra giovani e in ambienti informali (coworking, start-up, associazioni) si passa subito al **tu**. Con persone più anziane, negozianti, uffici e colleghi senior si usa il **vous** finché non è l'altro a proporre: «On peut se tutoyer ?».
      **Lione** è la capitale gastronomica francese: i **bouchons** servono piatti tradizionali come la quenelle e il saucisson brioché.
    `,
    exercises: [
      { p: "Je ___ Roberto. (mi chiamo)", a: ["m'appelle"], e: "s'appeler: je m'appelle." },
      { p: "Je suis ___ . (ingegnere)", a: ["ingénieur"], e: "Senza articolo dopo être." },
      { p: "Tu es ___ ? (di dove)", a: ["d'où"], e: "d'où = di dove." },
      { p: "J'habite ici ___ un an.", a: ["depuis"], e: "depuis = da (periodo)." },
      { p: "Qu'est-ce que tu fais dans la ___ ?", a: ["vie"], e: "dans la vie = di lavoro." },
      { p: "Léa dice «Moi, c'est Léa». Che cosa fa?", a: ["Si presenta"], c: ["Si presenta", "Ti chiede il nome", "Presenta Karim"], e: "Moi, c'est… = Io sono…", w: { "Ti chiede il nome": "Sarebbe «Tu t'appelles comment ?».", "Presenta Karim": "Lo fa dopo: «Et lui, c'est Karim»." } },
    ],
    words: ["s'appeler", "enchanté", "habiter", "depuis", "ingénieur", "travailler", "entreprise", "graphiste", "déjeuner", "plaisir"],
  },
  {
    title: "Chiedere la strada e prendere il métro",
    place: "Dans la rue et dans le métro, à Paris",
    register: "vous",
    intro: `
      Devi andare al museo d'Orsay ma sei a Montmartre. Chiedi la strada a un passante, poi compri un biglietto e prendi il métro con un cambio.
      Imparerai a chiedere informazioni, capire indicazioni e muoverti con i mezzi. Grammatica: **imperativo di cortesia** (prenez, tournez), **preposizioni di luogo**, **aller à / au / à la**, **il faut**.
    `,
    goals: [
      "Fermare qualcuno con cortesia: Excusez-moi…",
      "Chiedere dov'è un luogo e come arrivarci",
      "Capire le indicazioni: tout droit, à droite, à gauche",
      "Comprare un biglietto e capire i cambi del métro",
    ],
    dialogue: [
      { s: "Tu", you: true, de: "Excusez-moi, madame. Pour aller au musée d'Orsay, s'il vous plaît ?", it: "Mi scusi, signora. Per andare al museo d'Orsay, per favore?" },
      { s: "Passante", de: "Oh, c'est loin d'ici ! Il faut prendre le métro.", it: "Oh, è lontano da qui! Bisogna prendere la metro." },
      { s: "Tu", you: true, de: "Où est la station la plus proche ?", it: "Dov'è la stazione più vicina?" },
      { s: "Passante", de: "Allez tout droit, puis tournez à gauche au feu. La station Abbesses est sur la place.", it: "Vada sempre dritto, poi giri a sinistra al semaforo. La stazione Abbesses è sulla piazza." },
      { s: "Tu", you: true, de: "Merci beaucoup ! C'est quelle ligne ?", it: "Grazie mille! Che linea è?" },
      { s: "Passante", de: "La ligne 12, direction Mairie d'Issy. Vous descendez à Solférino.", it: "La linea 12, direzione Mairie d'Issy. Scende a Solférino." },
      { s: "Tu", you: true, de: "Bonjour, je voudrais un ticket, s'il vous plaît.", it: "Buongiorno, vorrei un biglietto, per favore." },
      { s: "Agent RATP", de: "Pour Paris, c'est un ticket Métro-Train-RER. Vous pouvez aussi acheter une carte Navigo Easy et la recharger.", it: "Per Parigi è un biglietto Metro-Treno-RER. Può anche comprare una tessera Navigo Easy e ricaricarla." },
      { s: "Tu", you: true, de: "Un ticket simple, ça suffit. Il faut changer ?", it: "Un biglietto singolo basta. Bisogna cambiare?" },
      { s: "Agent RATP", de: "Non, c'est direct. Solférino, c'est à neuf stations. Bonne visite !", it: "No, è diretto. Solférino è a nove fermate. Buona visita!" },
    ],
    phrases: [
      { de: "Excusez-moi, pour aller à…, s'il vous plaît ?", it: "Mi scusi, per andare a…, per favore?" },
      { de: "Où est… ? / C'est loin ? / C'est près d'ici ?", it: "Dov'è…? / È lontano? / È qui vicino?" },
      { de: "Allez tout droit. / Tournez à droite / à gauche.", it: "Vada dritto. / Giri a destra / a sinistra." },
      { de: "au feu / au carrefour / au coin de la rue", it: "al semaforo / all'incrocio / all'angolo" },
      { de: "Prenez la ligne 12, direction…", it: "Prenda la linea 12, direzione…" },
      { de: "Il faut changer à…", it: "Bisogna cambiare a…" },
      { de: "Descendez à…", it: "Scenda a…" },
    ],
    pitfalls: [
      { wrong: "Pour aller à le musée.", right: "Pour aller au musée.", why: "à + le = au." },
      { wrong: "Giri a destra: Tournez à droit.", right: "Tournez à droite.", why: "À droite = a destra; tout droit = dritto. Sono parole diverse!" },
      { wrong: "Il biglietto: le billet du métro.", right: "Le ticket de métro.", why: "Per metro e bus si dice ticket; billet per treno, aereo, spettacolo." },
      { wrong: "Scendere dalla metro: sortir du métro → descender.", right: "Descendre à Solférino.", why: "Scendere = descendre." },
    ],
    culture: `
      A Parigi il métro ha 16 linee identificate da numero e colore, e la **direzione** si indica con il capolinea. Il **RER** collega il centro con la periferia e gli aeroporti.
      Dal 2025 i vecchi biglietti di carta sono stati sostituiti dalla tessera ricaricabile **Navigo Easy** e dal pagamento con lo smartphone.
    `,
    exercises: [
      { p: "Pour aller ___ musée d'Orsay ?", a: ["au"], e: "à + le = au." },
      { p: "Giri a sinistra: Tournez à ___ .", a: ["gauche"], e: "à gauche." },
      { p: "Vada dritto: Allez tout ___ .", a: ["droit"], e: "tout droit." },
      { p: "Bisogna cambiare? ___ faut changer ?", a: ["Il"], e: "Il faut = bisogna." },
      { p: "«Descendez à Solférino» significa…", a: ["Scenda a Solférino"], c: ["Scenda a Solférino", "Prenda la scala a Solférino", "Cambi a Solférino"], e: "descendre = scendere.", w: { "Prenda la scala a Solférino": "Non si parla di scale.", "Cambi a Solférino": "Sarebbe «changez à»." } },
      { p: "Al semaforo: au ___", a: ["feu"], e: "le feu (rouge) = semaforo." },
    ],
    words: ["excuser", "musée", "loin", "métro", "station", "tout droit", "gauche", "droite", "ligne", "descendre"],
  },
];
