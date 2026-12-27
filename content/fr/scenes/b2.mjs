// Situations B2.

export default [
  {
    title: "Una riunione di progetto a Ginevra",
    place: "En réunion, dans une entreprise de Genève",
    register: "vous tra colleghi più anziani, tu con il team; tono professionale",
    intro: `
      Sei a Ginevra in una riunione con il tuo team e la responsabile finanziaria: il budget di un progetto è stato superato e bisogna decidere che cosa tagliare. Devi presentare la situazione, difendere il tuo progetto e arrivare a un compromesso.
      Imparerai a prendere la parola, a contraddire con tatto e a riassumere le decisioni. Grammatica: **periodo ipotetico** (si nous réduisions…), **congiuntivo dopo bien que / à condition que**, **messa in rilievo**, **connettivi**.
    `,
    goals: [
      "Prendere e mantenere la parola: Si vous me permettez…",
      "Dissentire con tatto: Je comprends votre point de vue, mais…",
      "Proporre con condizioni: à condition que…, si nous…",
      "Riassumere e attribuire i compiti",
    ],
    dialogue: [
      { s: "Mme Favre", de: "Bon, je vous ai réunis parce que le budget du projet a été dépassé de quinze pour cent. Il faut trouver des solutions.", it: "Bene, vi ho riuniti perché il budget del progetto è stato superato del quindici per cento. Bisogna trovare delle soluzioni." },
      { s: "Tu", you: true, de: "Si vous me permettez, je voudrais d'abord expliquer d'où vient ce dépassement. Ce sont surtout les coûts des licences qui ont augmenté.", it: "Se mi permettete, vorrei prima spiegare da dove viene questo sforamento. Sono soprattutto i costi delle licenze ad essere aumentati.", note: "Messa in rilievo: ce sont… qui." },
      { s: "M. Keller", de: "Peut-être, mais nous avions prévu une marge. À mon avis, il faudrait reporter la deuxième phase.", it: "Forse, ma avevamo previsto un margine. Secondo me, bisognerebbe rimandare la seconda fase." },
      { s: "Tu", you: true, de: "Je comprends votre point de vue, mais si nous reportions la deuxième phase, nous perdrions notre principal client.", it: "Capisco il suo punto di vista, ma se rimandassimo la seconda fase, perderemmo il nostro cliente principale.", note: "Periodo ipotetico: si + imparfait, condizionale." },
      { s: "Mme Favre", de: "Alors, qu'est-ce que vous proposez concrètement ?", it: "Allora, che cosa propone concretamente?" },
      { s: "Tu", you: true, de: "Je propose de garder le calendrier, à condition que nous renégociions les licences et que nous réduisions les déplacements.", it: "Propongo di mantenere il calendario, a condizione che rinegoziamo le licenze e che riduciamo le trasferte.", note: "à condition que + congiuntivo." },
      { s: "M. Keller", de: "Bien que ce soit risqué, ça me paraît plus raisonnable que de tout arrêter.", it: "Sebbene sia rischioso, mi sembra più ragionevole che fermare tutto." },
      { s: "Mme Favre", de: "D'accord. Qui s'occupe de contacter le fournisseur ?", it: "D'accordo. Chi si occupa di contattare il fornitore?" },
      { s: "Tu", you: true, de: "Je m'en charge. Je vous tiendrai au courant d'ici vendredi.", it: "Me ne occupo io. Vi terrò aggiornati entro venerdì.", note: "se charger de = occuparsi di; en = di questo." },
      { s: "Mme Favre", de: "Parfait. Pour résumer : on maintient le calendrier, on renégocie les licences et on limite les déplacements. Je vous enverrai le compte rendu cet après-midi.", it: "Perfetto. Riassumendo: manteniamo il calendario, rinegoziamo le licenze e limitiamo le trasferte. Vi manderò il verbale oggi pomeriggio." },
    ],
    phrases: [
      { de: "Si vous me permettez…", it: "Se permettete…" },
      { de: "Je comprends votre point de vue, mais…", it: "Capisco il suo punto di vista, ma…" },
      { de: "À mon avis… / Selon moi…", it: "Secondo me…" },
      { de: "Qu'est-ce que vous proposez concrètement ?", it: "Che cosa propone concretamente?" },
      { de: "à condition que… / bien que…", it: "a condizione che… / sebbene…" },
      { de: "Je m'en charge.", it: "Me ne occupo io." },
      { de: "Je vous tiendrai au courant.", it: "Vi terrò aggiornati." },
      { de: "Pour résumer… / le compte rendu", it: "Riassumendo… / il verbale" },
    ],
    pitfalls: [
      { wrong: "Le budget a été dépassé du quinze pour cent.", right: "Le budget a été dépassé de quinze pour cent.", why: "Con le variazioni percentuali si usa de, senza articolo." },
      { wrong: "Si nous reporterions la phase…", right: "Si nous reportions la phase…", why: "Dopo si mai il condizionale: imparfait." },
      { wrong: "À condition que nous réduisons les coûts.", right: "À condition que nous réduisions les coûts.", why: "à condition que + congiuntivo." },
      { wrong: "Il verbale: le verbal.", right: "Le compte rendu (o le procès-verbal).", why: "Verbale di riunione = compte rendu." },
    ],
    culture: `
      In Svizzera romanda la cultura aziendale è consensuale e puntuale: le riunioni iniziano all'ora esatta e le decisioni si prendono cercando l'accordo di tutti. Si usa il **vous** con i superiori più a lungo che in Francia.
      Ginevra ospita la sede europea dell'ONU e molte organizzazioni internazionali: il francese convive con l'inglese in quasi tutti gli uffici.
    `,
    exercises: [
      { p: "Si nous ___ (réduire) les coûts, nous pourrions continuer.", a: ["réduisions"], e: "si + imparfait." },
      { p: "Je propose de continuer, à condition que vous ___ (être) d'accord.", a: ["soyez"], e: "à condition que + congiuntivo." },
      { p: "Ce sont les licences ___ ont coûté cher.", a: ["qui"], e: "Messa in rilievo del soggetto: qui." },
      { p: "Me ne occupo io: Je m'en ___ .", a: ["charge"], e: "se charger de → je m'en charge." },
      { p: "Il verbale: le ___ rendu", a: ["compte"], e: "le compte rendu." },
      { p: "«Je vous tiendrai au courant» significa…", a: ["Vi terrò aggiornati"], c: ["Vi terrò aggiornati", "Vi terrò in corrente", "Vi richiamerò di corsa"], e: "tenir au courant = tenere aggiornato.", w: { "Vi terrò in corrente": "Traduzione letterale sbagliata.", "Vi richiamerò di corsa": "Non c'entra la corsa." } },
    ],
    words: ["budget", "dépasser", "dépassement", "licence", "reporter", "phase", "renégocier", "déplacement", "se charger", "compte rendu"],
  },
  {
    title: "Dibattito: la settimana di quattro giorni",
    place: "Sur le plateau d'un débat télévisé",
    register: "vous, registro argomentativo",
    intro: `
      Partecipi come ospite a un dibattito televisivo sulla **settimana di quattro giorni**, con una sindacalista e un imprenditore. Devi argomentare, concedere, controbattere e concludere.
      Imparerai a strutturare un'argomentazione e a contestare con dati. Grammatica: **connettivi logici** (certes… mais, en revanche, si bien que), **congiuntivo** (il faut que, bien que), **messa in rilievo**, **concessione**.
    `,
    goals: [
      "Esporre una tesi con ordine: d'abord, ensuite, enfin",
      "Concedere e opporre: Certes…, mais… / Il est vrai que…, cependant…",
      "Interrompere con cortesia e riprendere la parola",
      "Concludere con una sintesi",
    ],
    dialogue: [
      { s: "Animatrice", de: "Ce soir, nous débattons de la semaine de quatre jours. Est-ce l'avenir du travail ou une fausse bonne idée ?", it: "Stasera discutiamo della settimana di quattro giorni. È il futuro del lavoro o una falsa buona idea?" },
      { s: "Mme Leroy (syndicaliste)", de: "Pour nous, c'est une évidence. Les salariés seraient moins fatigués et plus productifs, et on créerait des emplois.", it: "Per noi è un'evidenza. I dipendenti sarebbero meno stanchi e più produttivi, e si creerebbero posti di lavoro." },
      { s: "M. Garnier (chef d'entreprise)", de: "C'est facile à dire ! Dans une petite entreprise, si un salarié est absent un jour de plus, c'est toute l'organisation qui en souffre.", it: "È facile a dirsi! In una piccola azienda, se un dipendente è assente un giorno in più, è tutta l'organizzazione a soffrirne." },
      { s: "Animatrice", de: "Et vous, qui avez testé ce modèle dans votre entreprise, qu'en pensez-vous ?", it: "E lei, che ha sperimentato questo modello nella sua azienda, che cosa ne pensa?" },
      { s: "Tu", you: true, de: "D'abord, je voudrais préciser une chose : il ne s'agit pas de travailler moins, mais de travailler autrement. Chez nous, la productivité a augmenté de huit pour cent.", it: "Innanzitutto vorrei precisare una cosa: non si tratta di lavorare meno, ma di lavorare diversamente. Da noi la produttività è aumentata dell'otto per cento.", note: "il ne s'agit pas de… mais de… = non si tratta di… ma di…" },
      { s: "M. Garnier", de: "Excusez-moi, mais vous travaillez dans le numérique. Dans la restauration ou le commerce, c'est impossible !", it: "Mi scusi, ma lei lavora nel digitale. Nella ristorazione o nel commercio è impossibile!" },
      { s: "Tu", you: true, de: "Permettez-moi de finir. Certes, ce n'est pas adapté à tous les secteurs. En revanche, là où c'est possible, les absences ont diminué de moitié, si bien que l'organisation y a gagné.", it: "Mi permetta di finire. Certo, non è adatto a tutti i settori. Invece, dove è possibile, le assenze sono diminuite della metà, cosicché l'organizzazione ci ha guadagnato.", note: "Certes… En revanche… si bien que…: concessione, opposizione, conseguenza." },
      { s: "Mme Leroy", de: "Exactement. Et il faut que l'État accompagne les PME qui veulent essayer.", it: "Esattamente. E bisogna che lo Stato accompagni le PMI che vogliono provare." },
      { s: "Tu", you: true, de: "Bien que je sois d'accord sur le principe, je pense qu'il ne faut rien imposer. Ce qui compte, c'est que chaque entreprise trouve son propre modèle.", it: "Sebbene sia d'accordo sul principio, penso che non si debba imporre nulla. Ciò che conta è che ogni azienda trovi il proprio modello.", note: "bien que + congiuntivo; ce qui compte, c'est que + congiuntivo." },
      { s: "Animatrice", de: "Un mot de conclusion ?", it: "Una parola di conclusione?" },
      { s: "Tu", you: true, de: "En somme, la semaine de quatre jours n'est ni une utopie ni une solution miracle : c'est un outil, à utiliser avec intelligence.", it: "In sostanza, la settimana di quattro giorni non è né un'utopia né una soluzione miracolosa: è uno strumento, da usare con intelligenza." },
    ],
    phrases: [
      { de: "D'abord… Ensuite… Enfin…", it: "Innanzitutto… Poi… Infine…" },
      { de: "Il ne s'agit pas de…, mais de…", it: "Non si tratta di…, ma di…" },
      { de: "Certes…, mais… / Il est vrai que…, cependant…", it: "Certo…, ma… / È vero che…, tuttavia…" },
      { de: "En revanche…", it: "Invece…, al contrario…" },
      { de: "Permettez-moi de finir.", it: "Mi permetta di finire." },
      { de: "C'est facile à dire !", it: "È facile a dirsi!" },
      { de: "Ce qui compte, c'est que…", it: "Ciò che conta è che…" },
      { de: "En somme… / Pour conclure…", it: "In sostanza… / Per concludere…" },
    ],
    pitfalls: [
      { wrong: "Il ne se traite pas de travailler moins.", right: "Il ne s'agit pas de travailler moins.", why: "«Si tratta di» = il s'agit de (impersonale, solo con il)." },
      { wrong: "Bien que je suis d'accord…", right: "Bien que je sois d'accord…", why: "bien que + congiuntivo." },
      { wrong: "La productivité a augmenté du huit pour cent.", right: "La productivité a augmenté de huit pour cent.", why: "Variazione percentuale: de." },
      { wrong: "Au contraire, là où c'est possible… (per opporre due situazioni)", right: "En revanche, là où c'est possible…", why: "«Au contraire» contraddice; «en revanche» oppone due aspetti diversi." },
    ],
    culture: `
      In Francia la **durata legale** del lavoro è di **35 ore settimanali** dal 2000. Diverse aziende e alcune amministrazioni hanno sperimentato la **semaine de quatre jours**, spesso a orario invariato su quattro giornate più lunghe.
      I dibattiti televisivi francesi sono animati: ci si interrompe spesso, e la formula **«Permettez-moi de finir»** è indispensabile.
    `,
    exercises: [
      { p: "Il ne ___ pas de travailler moins. (si tratta)", a: ["s'agit"], e: "il s'agit de." },
      { p: "Bien qu'il ___ (avoir) raison, je ne suis pas d'accord.", a: ["ait"], e: "bien que + congiuntivo." },
      { p: "___ , c'est cher ; mais c'est efficace. (certo)", a: ["Certes"], e: "Certes… mais." },
      { p: "Ce qui compte, c'est que tout le monde ___ (pouvoir) participer.", a: ["puisse"], e: "c'est que + congiuntivo (valutazione)." },
      { p: "Les absences ont diminué, ___ que la production a augmenté. (cosicché)", a: ["si bien"], e: "si bien que = cosicché." },
      { p: "«C'est facile à dire !» significa…", a: ["È facile a dirsi!"], c: ["È facile a dirsi!", "È facile da dire a tutti", "Parla facile!"], e: "Obiezione: in pratica è più difficile.", w: { "È facile da dire a tutti": "Il senso è ironico.", "Parla facile!": "Non è un'espressione italiana." } },
    ],
    words: ["débat", "salarié", "productif", "emploi", "absent", "s'agir", "productivité", "secteur", "imposer", "certes"],
  },
  {
    title: "Una lettera al vicino e l'assemblea di condominio",
    place: "Dans un immeuble parisien",
    register: "vous, cortese ma fermo",
    intro: `
      Il vicino del piano di sopra ha iniziato dei lavori che fanno rumore anche la domenica, e c'è un'infiltrazione d'acqua nel tuo bagno. Gli parli sul pianerottolo, poi ne discuti all'assemblea di condominio con l'amministratore.
      Imparerai a esporre un problema senza aggredire, a chiedere riparazioni e a far valere i tuoi diritti. Grammatica: **discorso indiretto al passato**, **passivo**, **congiuntivo** (il faudrait que), **condizionale passato** (vous auriez dû).
    `,
    goals: [
      "Aprire una conversazione delicata con cortesia",
      "Descrivere un danno e le sue conseguenze",
      "Riferire ciò che è stato detto prima",
      "Chiedere una soluzione formale all'assemblea",
    ],
    dialogue: [
      { s: "Tu", you: true, de: "Bonjour, monsieur. Excusez-moi de vous déranger. Je suis votre voisin du dessous.", it: "Buongiorno, signore. Mi scusi se la disturbo. Sono il suo vicino del piano di sotto." },
      { s: "Voisin", de: "Ah, bonjour. C'est à propos des travaux, j'imagine ?", it: "Ah, buongiorno. È per i lavori, immagino?" },
      { s: "Tu", you: true, de: "En partie, oui. Je comprends que vous rénoviez votre salle de bains, mais dimanche matin, les perceuses ont commencé à huit heures.", it: "In parte, sì. Capisco che stia ristrutturando il bagno, ma domenica mattina i trapani sono partiti alle otto.", note: "comprendre que + congiuntivo: ritenere comprensibile." },
      { s: "Voisin", de: "Je suis désolé, je ne savais pas que c'était interdit le dimanche. L'artisan m'avait dit que ça ne posait pas de problème.", it: "Mi dispiace, non sapevo che fosse vietato la domenica. L'artigiano mi aveva detto che non c'erano problemi.", note: "Discorso indiretto al passato: ça ne posait pas." },
      { s: "Tu", you: true, de: "Il y a aussi un problème plus sérieux : depuis mardi, il y a une tache d'humidité au plafond de ma salle de bains. Je crains qu'il n'y ait une fuite.", it: "C'è anche un problema più serio: da martedì c'è una macchia d'umidità sul soffitto del mio bagno. Temo che ci sia una perdita.", note: "craindre que (ne) + congiuntivo: ne espletivo." },
      { s: "Voisin", de: "Ah bon ? Je vais demander au plombier de vérifier tout de suite. Vous auriez dû me prévenir plus tôt !", it: "Davvero? Chiedo subito all'idraulico di controllare. Avrebbe dovuto avvisarmi prima!" },
      { s: "Tu", you: true, de: "Je pensais que c'était de la condensation. Il faudrait qu'on fasse une déclaration à l'assurance.", it: "Pensavo che fosse condensa. Bisognerebbe fare una denuncia all'assicurazione.", note: "il faudrait que + congiuntivo." },
      { s: "Syndic", de: "Point suivant de l'ordre du jour : le dégât des eaux au troisième étage. Monsieur, vous avez la parole.", it: "Punto successivo all'ordine del giorno: il danno da acqua al terzo piano. Signore, ha la parola." },
      { s: "Tu", you: true, de: "Merci. Le plafond a été endommagé par une fuite venant de l'appartement du dessus. Le constat amiable a été signé, mais les réparations n'ont toujours pas été faites.", it: "Grazie. Il soffitto è stato danneggiato da una perdita proveniente dall'appartamento di sopra. La constatazione amichevole è stata firmata, ma le riparazioni non sono ancora state fatte.", note: "Passivo: a été endommagé par…, ont été faites." },
      { s: "Syndic", de: "Les canalisations sont des parties communes. La copropriété prendra en charge les travaux dès que l'expert sera passé.", it: "Le tubature sono parti comuni. Il condominio si farà carico dei lavori appena sarà passato il perito.", note: "Futur antérieur dopo dès que." },
      { s: "Tu", you: true, de: "Très bien. Je souhaiterais que cela figure dans le procès-verbal, avec un délai précis.", it: "Molto bene. Vorrei che questo risultasse nel verbale, con un termine preciso." },
    ],
    phrases: [
      { de: "Excusez-moi de vous déranger.", it: "Mi scusi se la disturbo." },
      { de: "C'est à propos de… / En partie.", it: "È a proposito di… / In parte." },
      { de: "Je crains qu'il n'y ait…", it: "Temo che ci sia…" },
      { de: "Vous auriez dû me prévenir.", it: "Avrebbe dovuto avvisarmi." },
      { de: "faire une déclaration à l'assurance / un constat amiable", it: "fare una denuncia all'assicurazione / una constatazione amichevole" },
      { de: "un dégât des eaux / une fuite / une tache d'humidité", it: "un danno da acqua / una perdita / una macchia d'umidità" },
      { de: "le syndic / la copropriété / l'ordre du jour", it: "l'amministratore / il condominio / l'ordine del giorno" },
      { de: "Je souhaiterais que cela figure dans le procès-verbal.", it: "Vorrei che risultasse nel verbale." },
    ],
    pitfalls: [
      { wrong: "Je comprends que vous rénovez…, mais…", right: "Je comprends que vous rénoviez…, mais…", why: "comprendre que nel senso di «trovare normale» vuole il congiuntivo." },
      { wrong: "Je crains qu'il y a une fuite.", right: "Je crains qu'il (n')y ait une fuite.", why: "craindre que + congiuntivo, con ne espletivo facoltativo." },
      { wrong: "Le plafond a été endommagé de une fuite.", right: "Le plafond a été endommagé par une fuite.", why: "Agente del passivo d'azione: par." },
      { wrong: "Il condominio: le condominium.", right: "La copropriété (l'immeuble).", why: "Condominio = copropriété; l'amministratore = le syndic." },
    ],
    culture: `
      A Parigi i rumori di cantiere sono regolati: in molti comuni i lavori rumorosi sono vietati la **domenica** e nei **giorni festivi**. In caso di **dégât des eaux**, vicini e proprietari compilano un **constat amiable** per le assicurazioni.
      L'**assemblée générale de copropriété** si tiene almeno una volta all'anno; le decisioni sono messe a verbale (**procès-verbal**) dal **syndic**.
    `,
    exercises: [
      { p: "Je crains qu'il n'y ___ (avoir) une fuite.", a: ["ait"], e: "craindre que + congiuntivo." },
      { p: "Il faudrait qu'on ___ (faire) une déclaration.", a: ["fasse"], e: "il faudrait que + congiuntivo." },
      { p: "Vous ___ (devoir) me prévenir ! (avrebbe dovuto)", a: ["auriez dû"], e: "Rimprovero: conditionnel passé." },
      { p: "Le plafond a été endommagé ___ une fuite.", a: ["par"], e: "Agente del passivo: par." },
      { p: "Il m'a dit qu'il ___ (ne pas savoir).", a: ["ne savait pas"], e: "Discorso indiretto: presente → imparfait." },
      { p: "L'amministratore di condominio: le ___", a: ["syndic"], e: "le syndic." },
    ],
    words: ["travaux", "déranger", "rénover", "perceuse", "fuite", "plafond", "humidité", "assurance", "syndic", "copropriété"],
  },
  {
    title: "Un weekend a Montréal",
    place: "Dans un café du Plateau-Mont-Royal, à Montréal",
    register: "tu (in Québec il tu è molto più diffuso)",
    intro: `
      Sei a Montréal e incontri Marie-Ève, un'amica quebecchese, in un caffè del Plateau. Parla con l'accento e il lessico del Québec: tu sentirai parole come **char**, **blonde**, **magasiner**, **fin de semaine**.
      Imparerai a capire il francese quebecchese di base e le differenze con la Francia. Grammatica: **varietà del francese**, **registro familiare**, **domande con -tu** (c'est-tu…?), ripasso del **futur proche** e del **passé composé**.
    `,
    goals: [
      "Capire le parole quebecchesi più frequenti",
      "Notare le differenze con il francese di Francia",
      "Fare piani per il fine settimana",
      "Rispondere con naturalezza a un «Bienvenue !»",
    ],
    dialogue: [
      { s: "Marie-Ève", de: "Allô ! Ça fait plaisir de te voir ! T'es arrivé quand ?", it: "Ciao! Che bello vederti! Quando sei arrivato?", note: "In Québec «Allô» si usa anche come saluto di persona; «t'es» = tu es (parlato)." },
      { s: "Tu", you: true, de: "Jeudi soir. Il faisait moins vingt à l'aéroport, je n'avais jamais eu aussi froid !", it: "Giovedì sera. Faceva meno venti all'aeroporto, non avevo mai avuto così freddo!" },
      { s: "Marie-Ève", de: "Bienvenue au Québec ! Ici, en février, c'est normal. T'as une bonne tuque, au moins ?", it: "Benvenuto in Québec! Qui, a febbraio, è normale. Hai almeno un bel berretto?", note: "«Tuque» = berretto di lana (Québec)." },
      { s: "Tu", you: true, de: "Je l'ai achetée hier, avec des mitaines. Qu'est-ce que tu me conseilles de faire en fin de semaine ?", it: "L'ho comprato ieri, con delle muffole. Che cosa mi consigli di fare questo fine settimana?", note: "«Fin de semaine» = week-end (Québec)." },
      { s: "Marie-Ève", de: "Samedi, on pourrait aller patiner au parc La Fontaine, pis le soir, je vais souper chez mon chum. Viens avec nous !", it: "Sabato potremmo andare a pattinare al parco La Fontaine, poi la sera vado a cena dal mio ragazzo. Vieni con noi!", note: "«Pis» = puis; «souper» = cenare; «chum» = fidanzato o amico." },
      { s: "Tu", you: true, de: "Avec plaisir ! C'est-tu loin d'ici ?", it: "Con piacere! È lontano da qui?", note: "In Québec si fa la domanda aggiungendo «-tu»: c'est-tu loin? = c'est loin?" },
      { s: "Marie-Ève", de: "Non, on peut y aller à pied. Mais dimanche, si tu veux magasiner, je peux te prêter mon char.", it: "No, ci si va a piedi. Ma domenica, se vuoi fare shopping, posso prestarti la mia macchina.", note: "«Magasiner» = fare shopping; «char» = macchina." },
      { s: "Tu", you: true, de: "C'est gentil, mais je ne conduis pas sur la neige ! Je prendrai le métro.", it: "Sei gentile, ma non guido sulla neve! Prenderò la metro." },
      { s: "Marie-Ève", de: "T'as raison, c'est plus sécuritaire. Et n'oublie pas de goûter une poutine avant de partir !", it: "Hai ragione, è più sicuro. E non dimenticare di assaggiare una poutine prima di partire!", note: "«Sécuritaire» = sicuro (Québec; in Francia «sûr»)." },
      { s: "Tu", you: true, de: "Promis ! Merci pour tous ces conseils.", it: "Promesso! Grazie per tutti questi consigli." },
      { s: "Marie-Ève", de: "Bienvenue ! On se texte samedi matin.", it: "Prego! Ci scriviamo sabato mattina.", note: "«Bienvenue» = prego (in risposta a merci); «se texter» = scriversi messaggi." },
    ],
    phrases: [
      { de: "Allô !", it: "Ciao! (anche di persona, Québec)" },
      { de: "la fin de semaine", it: "il fine settimana (Québec)" },
      { de: "souper (le soir) / dîner (à midi) / déjeuner (le matin)", it: "cenare / pranzare / fare colazione (Québec)" },
      { de: "mon chum / ma blonde", it: "il mio ragazzo / la mia ragazza (Québec)" },
      { de: "un char / magasiner", it: "una macchina / fare shopping (Québec)" },
      { de: "C'est-tu loin ?", it: "È lontano? (domanda quebecchese)" },
      { de: "Bienvenue ! (= de rien)", it: "Prego! (Québec)" },
      { de: "une tuque / des mitaines", it: "un berretto di lana / delle muffole" },
    ],
    pitfalls: [
      { wrong: "Je vais dîner à vingt heures. (in Québec)", right: "Je vais souper à vingt heures.", why: "In Québec la cena si chiama souper; dîner è il pranzo." },
      { wrong: "—Merci ! —Bienvenue ! (in Francia)", right: "—Merci ! —De rien ! / Je vous en prie !", why: "In Francia «bienvenue» si usa solo per accogliere qualcuno." },
      { wrong: "Mon char est en panne → in Francia: «mon char».", right: "Ma voiture est en panne. (Francia)", why: "In Francia «char» è il carro armato." },
      { wrong: "Le week-end → in un testo quebecchese formale.", right: "La fin de semaine.", why: "In Québec si evitano gli anglicismi più che in Francia." },
    ],
    culture: `
      Il **Québec** ha circa 8,5 milioni di abitanti e il francese è l'unica lingua ufficiale della provincia: la **loi 101** protegge il francese nei cartelli, nei negozi e nel lavoro. Montréal è una delle più grandi città francofone del mondo.
      La **poutine** (patatine, formaggio in grani e salsa gravy) è il piatto simbolo. Gli inverni sono rigidi: a febbraio -20 °C sono normali, e la città vive anche sottoterra, nella **ville souterraine**.
    `,
    exercises: [
      { p: "In Québec il fine settimana si chiama: la ___ de semaine", a: ["fin"], e: "fin de semaine." },
      { p: "In Québec «cenare» si dice…", a: ["souper"], c: ["souper", "dîner", "déjeuner"], e: "souper = cenare (Québec, Belgio, Svizzera).", w: { dîner: "In Québec è il pranzo.", déjeuner: "In Québec è la colazione." } },
      { p: "«Mon chum» significa…", a: ["il mio ragazzo / amico"], c: ["il mio ragazzo / amico", "il mio gatto", "il mio capo"], e: "chum = fidanzato o amico (Québec).", w: { "il mio gatto": "Non c'entra.", "il mio capo": "Sarebbe «mon boss / mon patron»." } },
      { p: "Fare shopping (Québec): ___", a: ["magasiner"], e: "magasiner." },
      { p: "La domanda «c'est-tu loin ?» in Francia diventa: C'est ___ ?", a: ["loin"], e: "Il -tu quebecchese non si traduce: c'est loin ?" },
      { p: "A Montréal, se dici «Merci», ti rispondono spesso…", a: ["Bienvenue !"], c: ["Bienvenue !", "Pas de quoi, mon vieux !", "Salut !"], e: "Bienvenue = prego in Québec.", w: { "Pas de quoi, mon vieux !": "Si capisce, ma non è la formula tipica.", "Salut !": "È un saluto." } },
    ],
    words: ["fin de semaine", "souper", "chum", "char", "magasiner", "tuque", "mitaine", "poutine", "patiner", "sécuritaire"],
  },
];
