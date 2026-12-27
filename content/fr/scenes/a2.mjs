// Situations A2.

export default [
  {
    title: "Al mercato in Provenza",
    place: "Au marché d'Aix-en-Provence",
    register: "vous, ma il tono è cordiale",
    intro: `
      È sabato mattina al mercato di Aix-en-Provence. Compri frutta, formaggio e olive, chiedi consigli e assaggi. I venditori sono chiacchieroni e a volte ti danno del tu.
      Imparerai a chiedere quantità, prezzi e consigli, ad assaggiare e a rifiutare con gentilezza. Grammatica: **partitivo e quantità**, **pronome en**, **comparativi** (plus mûr, meilleur).
    `,
    goals: [
      "Chiedere quantità e prezzi: un kilo de…, une barquette de…",
      "Farsi consigliare: Qu'est-ce que vous me conseillez ?",
      "Usare en per non ripetere: J'en prends deux",
      "Accettare o rifiutare un assaggio",
    ],
    dialogue: [
      { s: "Marchand", de: "Bonjour, monsieur ! Qu'est-ce qu'il vous faut ?", it: "Buongiorno, signore! Che cosa le serve?" },
      { s: "Tu", you: true, de: "Bonjour ! Je voudrais des pêches. Elles sont mûres ?", it: "Buongiorno! Vorrei delle pesche. Sono mature?" },
      { s: "Marchand", de: "Bien mûres, et sucrées ! Goûtez, goûtez. Vous en voulez combien ?", it: "Belle mature, e dolci! Assaggi, assaggi. Quante ne vuole?" },
      { s: "Tu", you: true, de: "Mmm, délicieuses ! J'en prends un kilo. Et une barquette de fraises aussi.", it: "Mmm, deliziose! Ne prendo un chilo. E anche una vaschetta di fragole.", note: "en sostituisce «des pêches»; la quantità (un kilo) si ripete." },
      { s: "Marchand", de: "Voilà. Ça fera six euros cinquante. Autre chose ?", it: "Ecco. Fanno sei euro e cinquanta. Altro?" },
      { s: "Tu", you: true, de: "C'est tout pour les fruits, merci.", it: "È tutto per la frutta, grazie." },
      { s: "Fromagère", de: "Bonjour ! Vous cherchez un fromage en particulier ?", it: "Buongiorno! Cerca un formaggio in particolare?" },
      { s: "Tu", you: true, de: "Je ne sais pas trop… Qu'est-ce que vous me conseillez pour un pique-nique ?", it: "Non so bene… Che cosa mi consiglia per un picnic?" },
      { s: "Fromagère", de: "Un banon, c'est le fromage de chèvre de la région. Il est plus doux que le roquefort.", it: "Un banon, è il formaggio di capra della zona. È più delicato del roquefort." },
      { s: "Tu", you: true, de: "Parfait, j'en prends un. Et vous avez des olives ?", it: "Perfetto, ne prendo uno. E avete delle olive?" },
      { s: "Fromagère", de: "Bien sûr : vertes, noires, à l'ail… Je vous en mets deux cents grammes ?", it: "Certo: verdi, nere, all'aglio… Gliene metto due etti?" },
      { s: "Tu", you: true, de: "Des noires, s'il vous plaît. Je peux payer en espèces ?", it: "Quelle nere, per favore. Posso pagare in contanti?" },
    ],
    phrases: [
      { de: "Qu'est-ce qu'il vous faut ?", it: "Che cosa le serve?" },
      { de: "Je voudrais un kilo de… / une barquette de… / deux cents grammes de…", it: "Vorrei un chilo di… / una vaschetta di… / due etti di…" },
      { de: "J'en prends deux. / Vous en voulez combien ?", it: "Ne prendo due. / Quanti ne vuole?" },
      { de: "Qu'est-ce que vous me conseillez ?", it: "Che cosa mi consiglia?" },
      { de: "Je peux goûter ?", it: "Posso assaggiare?" },
      { de: "Autre chose ? — C'est tout, merci.", it: "Altro? — È tutto, grazie." },
      { de: "Ça fera… / Ça fait…", it: "Fanno… (il prezzo)" },
    ],
    pitfalls: [
      { wrong: "Je voudrais un kilo des pêches.", right: "Je voudrais un kilo de pêches.", why: "Dopo una quantità: de, senza articolo." },
      { wrong: "Due etti di olive: deux etti d'olives.", right: "Deux cents grammes d'olives.", why: "In Francia l'etto non si usa: si parla in grammi." },
      { wrong: "Je prends un kilo. (dopo aver parlato delle pesche)", right: "J'en prends un kilo.", why: "Con le quantità en è obbligatorio." },
      { wrong: "Il est plus doux de le roquefort.", right: "Il est plus doux que le roquefort.", why: "Nel comparativo «di» = que." },
    ],
    culture: `
      I **marchés provençaux** sono un rito del fine settimana. Assaggiare (**goûter**) è normale e incoraggiato. Si porta la propria borsa (**le panier**) e spesso si paga ancora in contanti.
      Il **banon** è un formaggio di capra avvolto in foglie di castagno; la **tapenade** (crema di olive) e le **herbes de Provence** sono i souvenir classici.
    `,
    exercises: [
      { p: "Je voudrais un kilo ___ tomates.", a: ["de"], e: "Dopo una quantità: de." },
      { p: "Des pêches ? J'___ prends deux kilos.", a: ["en"], e: "en sostituisce des pêches." },
      { p: "Che cosa mi consiglia? Qu'est-ce que vous me ___ ?", a: ["conseillez"], e: "conseiller = consigliare." },
      { p: "Ce fromage est plus doux ___ l'autre.", a: ["que"], e: "Comparativo: que." },
      { p: "Il venditore dice «Goûtez !». Che cosa ti chiede?", a: ["Di assaggiare"], c: ["Di assaggiare", "Di aspettare", "Di pagare"], e: "goûter = assaggiare.", w: { "Di aspettare": "Sarebbe «Attendez».", "Di pagare": "Sarebbe «Payez»." } },
      { p: "Due etti: deux cents ___", a: ["grammes"], e: "In Francia si usano i grammi." },
    ],
    words: ["marché", "pêche", "mûr", "goûter", "barquette", "fraise", "conseiller", "chèvre", "olive", "gramme"],
  },
  {
    title: "Il treno in ritardo",
    place: "À la gare de Lyon-Part-Dieu",
    register: "vous",
    intro: `
      Devi prendere il TGV da Lione a Marsiglia, ma il tabellone segna un ritardo, poi la cancellazione. Vai allo sportello SNCF per cambiare il biglietto e chiedere un rimborso.
      Imparerai a capire gli annunci, a spiegare il problema e a chiedere alternative. Grammatica: **passé composé** (il a été annulé), **futuro semplice** (le prochain partira), **pronomi diretti**, **venir de**.
    `,
    goals: [
      "Capire gli annunci in stazione: retard, annulé, voie",
      "Spiegare il problema allo sportello",
      "Chiedere un altro treno, un cambio o un rimborso",
      "Capire le alternative proposte",
    ],
    dialogue: [
      { s: "Annonce", de: "Le TGV 6175 à destination de Marseille Saint-Charles est annoncé avec un retard d'environ quarante-cinq minutes.", it: "Il TGV 6175 per Marseille Saint-Charles è annunciato con un ritardo di circa quarantacinque minuti." },
      { s: "Annonce", de: "Nous vous informons que le TGV 6175 est supprimé. Nous vous prions de nous excuser pour la gêne occasionnée.", it: "Vi informiamo che il TGV 6175 è soppresso. Ci scusiamo per il disagio arrecato.", note: "«Supprimé» = soppresso, cancellato. Negli annunci si usa un francese molto formale." },
      { s: "Tu", you: true, de: "Bonjour, madame. Mon train vient d'être supprimé. Qu'est-ce que je peux faire ?", it: "Buongiorno, signora. Il mio treno è appena stato soppresso. Che cosa posso fare?", note: "venir de + être + participio: è appena stato soppresso." },
      { s: "Agente SNCF", de: "Je suis désolée. Vous avez votre billet ?", it: "Mi dispiace. Ha il biglietto?" },
      { s: "Tu", you: true, de: "Oui, je l'ai sur mon téléphone. Le voilà.", it: "Sì, ce l'ho sul telefono. Eccolo.", note: "le voilà = eccolo." },
      { s: "Agente SNCF", de: "Je peux vous mettre sur le prochain TGV. Il partira à quatorze heures douze, voie G.", it: "Posso metterla sul prossimo TGV. Partirà alle quattordici e dodici, binario G." },
      { s: "Tu", you: true, de: "Il est direct ? J'ai un rendez-vous important à Marseille à dix-sept heures.", it: "È diretto? Ho un appuntamento importante a Marsiglia alle diciassette." },
      { s: "Agente SNCF", de: "Oui, il est direct. Vous arriverez à seize heures cinquante.", it: "Sì, è diretto. Arriverà alle sedici e cinquanta." },
      { s: "Tu", you: true, de: "Parfait. Est-ce que je dois payer un supplément ?", it: "Perfetto. Devo pagare un supplemento?" },
      { s: "Agente SNCF", de: "Non, l'échange est gratuit. Et vous pouvez demander une compensation en ligne, avec le formulaire «G30».", it: "No, il cambio è gratuito. E può chiedere un indennizzo online, con il modulo «G30»." },
      { s: "Tu", you: true, de: "Merci beaucoup pour votre aide.", it: "Grazie mille per il suo aiuto." },
      { s: "Agente SNCF", de: "Je vous en prie. Bon voyage !", it: "Si figuri. Buon viaggio!" },
    ],
    phrases: [
      { de: "Le train est en retard / annulé / supprimé.", it: "Il treno è in ritardo / annullato / soppresso." },
      { de: "Le train part de la voie G.", it: "Il treno parte dal binario G." },
      { de: "Mon train vient d'être supprimé.", it: "Il mio treno è appena stato soppresso." },
      { de: "Qu'est-ce que je peux faire ?", it: "Che cosa posso fare?" },
      { de: "Le prochain train part à quelle heure ?", it: "A che ora parte il prossimo treno?" },
      { de: "Je dois payer un supplément ?", it: "Devo pagare un supplemento?" },
      { de: "un échange / un remboursement / une compensation", it: "un cambio / un rimborso / un indennizzo" },
      { de: "Je vous en prie.", it: "Si figuri / Prego." },
    ],
    pitfalls: [
      { wrong: "Il binario: le binaire.", right: "La voie (o le quai).", why: "Binario = voie; quai è la banchina." },
      { wrong: "Mon train est retard.", right: "Mon train est en retard / a du retard.", why: "Si dice être en retard o avoir du retard." },
      { wrong: "Je suis désolé pour le ritardo.", right: "Je suis désolé pour le retard.", why: "Ritardo = retard." },
      { wrong: "Il partirà: Il partira à quatorze et douze.", right: "Il partira à quatorze heures douze.", why: "Negli orari si dice heures, senza et." },
    ],
    culture: `
      La **SNCF** gestisce i treni francesi: il **TGV** (alta velocità, chiamato anche **inOui**), i treni regionali **TER** e il low cost **Ouigo**. Gli orari si danno sulle 24 ore.
      In caso di ritardo superiore a 30 minuti si ha diritto a un indennizzo con la **garantie G30**. Il binario viene annunciato solo 20 minuti prima della partenza.
    `,
    exercises: [
      { p: "Il treno è in ritardo: Le train est ___ retard.", a: ["en"], e: "être en retard." },
      { p: "Il binario: la ___", a: ["voie"], e: "la voie." },
      { p: "Il mio treno è appena partito: Mon train ___ de partir.", a: ["vient"], e: "venir de + infinito." },
      { p: "Le prochain TGV ___ (partir) à 14 h 12.", a: ["partira"], e: "Futuro: partira." },
      { p: "Ton billet ? — Je ___ ai sur mon téléphone.", a: ["l'"], e: "Pronome diretto: le → l'." },
      { p: "Nell'annuncio senti «supprimé». Che cosa significa?", a: ["Il treno è soppresso"], c: ["Il treno è soppresso", "Il treno è in anticipo", "Il treno è pieno"], e: "supprimé = soppresso, cancellato.", w: { "Il treno è in anticipo": "Sarebbe «en avance».", "Il treno è pieno": "Sarebbe «complet»." } },
    ],
    words: ["gare", "retard", "supprimer", "voie", "billet", "prochain", "rendez-vous", "supplément", "échange", "remboursement"],
  },
  {
    title: "Dal medico e in farmacia",
    place: "Chez le médecin généraliste et à la pharmacie",
    register: "vous",
    intro: `
      Da due giorni hai la febbre e la tosse. Prendi appuntamento su Doctolib, descrivi i sintomi al medico e poi vai in farmacia con la ricetta.
      Imparerai a descrivere sintomi e durata, a capire le domande del medico e le istruzioni. Grammatica: **avoir mal à**, **depuis**, **passé composé**, **imperativo** (prenez, buvez), **pronomi en / y**.
    `,
    goals: [
      "Descrivere i sintomi: j'ai mal à…, j'ai de la fièvre, je tousse",
      "Dire da quando: depuis deux jours",
      "Capire domande e istruzioni del medico",
      "Chiedere come prendere un farmaco",
    ],
    dialogue: [
      { s: "Médecin", de: "Bonjour, asseyez-vous. Qu'est-ce qui vous amène ?", it: "Buongiorno, si sieda. Che cosa la porta qui?", note: "«Qu'est-ce qui vous amène ?» = per quale motivo è venuto?" },
      { s: "Tu", you: true, de: "J'ai mal à la gorge et j'ai de la fièvre depuis deux jours.", it: "Ho mal di gola e la febbre da due giorni." },
      { s: "Médecin", de: "Vous avez pris votre température ?", it: "Si è misurato la febbre?" },
      { s: "Tu", you: true, de: "Oui, ce matin j'avais trente-huit cinq. Et je tousse beaucoup la nuit.", it: "Sì, stamattina avevo trentotto e mezzo. E tossisco molto di notte." },
      { s: "Médecin", de: "Vous avez d'autres symptômes ? Mal à la tête, mal au ventre ?", it: "Ha altri sintomi? Mal di testa, mal di pancia?" },
      { s: "Tu", you: true, de: "Un peu mal à la tête, mais pas au ventre.", it: "Un po' di mal di testa, ma non di pancia." },
      { s: "Médecin", de: "Ouvrez la bouche… Oui, la gorge est très rouge. Vous êtes allergique à un médicament ?", it: "Apra la bocca… Sì, la gola è molto arrossata. È allergico a qualche farmaco?" },
      { s: "Tu", you: true, de: "Non, pas que je sache.", it: "No, che io sappia no." },
      { s: "Médecin", de: "C'est une angine. Je vous prescris un antibiotique : prenez un comprimé matin et soir pendant six jours, et buvez beaucoup d'eau.", it: "È una tonsillite. Le prescrivo un antibiotico: prenda una compressa mattina e sera per sei giorni, e beva molta acqua." },
      { s: "Pharmacienne", de: "Bonjour. Vous avez une ordonnance ?", it: "Buongiorno. Ha una ricetta?" },
      { s: "Tu", you: true, de: "Oui, la voilà. Je dois le prendre avant ou après les repas ?", it: "Sì, eccola. Devo prenderlo prima o dopo i pasti?" },
      { s: "Pharmacienne", de: "Pendant le repas, c'est mieux pour l'estomac. Et si la fièvre ne baisse pas dans trois jours, retournez chez le médecin.", it: "Durante il pasto, è meglio per lo stomaco. E se la febbre non scende tra tre giorni, torni dal medico." },
    ],
    phrases: [
      { de: "J'ai mal à la tête / au ventre / à la gorge / aux dents.", it: "Ho mal di testa / di pancia / di gola / di denti." },
      { de: "J'ai de la fièvre. / Je tousse.", it: "Ho la febbre. / Tossisco." },
      { de: "depuis deux jours", it: "da due giorni" },
      { de: "Qu'est-ce qui vous amène ?", it: "Che cosa la porta qui?" },
      { de: "Je suis allergique à…", it: "Sono allergico a…" },
      { de: "une ordonnance / un comprimé / un sirop", it: "una ricetta / una compressa / uno sciroppo" },
      { de: "matin et soir, pendant six jours", it: "mattina e sera, per sei giorni" },
      { de: "avant / pendant / après les repas", it: "prima / durante / dopo i pasti" },
    ],
    pitfalls: [
      { wrong: "J'ai mal de tête.", right: "J'ai mal à la tête.", why: "Si dice avoir mal à + articolo + parte del corpo." },
      { wrong: "J'ai la fièvre depuis deux jours. (come in italiano)", right: "J'ai de la fièvre depuis deux jours.", why: "Con fièvre si usa il partitivo." },
      { wrong: "La ricetta: la recette.", right: "L'ordonnance.", why: "«La recette» è la ricetta di cucina!" },
      { wrong: "Je suis constipé = sono raffreddato.", right: "Je suis enrhumé.", why: "«Constipé» in francese significa stitico, come in italiano." },
    ],
    culture: `
      In Francia si prende appuntamento dal medico quasi sempre online, su **Doctolib**. Il **médecin traitant** è il medico di base scelto; la **carte Vitale** è la tessera sanitaria.
      In farmacia (**pharmacie**, croce verde) molti farmaci sono dietro il bancone e il farmacista dà consigli. Le **pharmacies de garde** sono aperte di notte e nei festivi.
    `,
    exercises: [
      { p: "J'ai mal ___ tête.", a: ["à la"], e: "avoir mal à + la tête." },
      { p: "J'ai mal ___ ventre.", a: ["au"], e: "à + le = au." },
      { p: "J'ai ___ fièvre.", a: ["de la"], e: "Partitivo: de la fièvre." },
      { p: "Je tousse ___ trois jours.", a: ["depuis"], e: "depuis = da." },
      { p: "La ricetta medica: l'___", a: ["ordonnance"], e: "ordonnance (la recette è di cucina)." },
      { p: "(vous, prendre) ___ un comprimé le soir.", a: ["Prenez"], e: "Imperativo di vous: prenez." },
    ],
    words: ["médecin", "mal", "gorge", "fièvre", "tousser", "symptôme", "allergique", "ordonnance", "comprimé", "repas"],
  },
  {
    title: "Organizzare il weekend per SMS",
    place: "Par SMS",
    register: "tu, francese scritto informale",
    intro: `
      Scrivi con Inès e Thomas per organizzare il sabato: gita a Annecy, pranzo, poi un concerto. Nei messaggi i francesi abbreviano molto (slt, stp, dsl, bcp).
      Imparerai a proporre, accettare, rifiutare e spostare un piano. Grammatica: **futur proche**, **imparfait di proposta** (si on allait…?), **pronomi y / en**, **ça te dit ?**
    `,
    goals: [
      "Proporre un piano: Ça te dit de… ? Si on allait… ?",
      "Accettare e rifiutare: Carrément ! / Désolé, je ne peux pas",
      "Fissare ora e luogo: On se retrouve où ? À quelle heure ?",
      "Capire le abbreviazioni: slt, stp, dsl, bcp, mdr",
    ],
    dialogue: [
      { s: "Inès", de: "Slt ! Vous faites quoi ce week-end ?", it: "Ciao! Che fate questo fine settimana?", note: "«Slt» = salut." },
      { s: "Tu", you: true, de: "Rien de spécial. Ça vous dit d'aller à Annecy samedi ?", it: "Niente di speciale. Vi va di andare ad Annecy sabato?", note: "«Ça te dit / ça vous dit de… ?» = ti va / vi va di…?" },
      { s: "Thomas", de: "Carrément ! Mais samedi matin je bosse… Si on y allait l'après-midi ?", it: "Assolutamente! Ma sabato mattina lavoro… E se ci andassimo il pomeriggio?", note: "«Bosser» = lavorare (colloquiale). «Si on y allait…» = e se ci andassimo." },
      { s: "Inès", de: "L'après-midi, il va faire trop chaud pour marcher… Et dimanche ?", it: "Il pomeriggio farà troppo caldo per camminare… E domenica?" },
      { s: "Tu", you: true, de: "Dimanche, ça me va. On se retrouve à 9 h à la gare de la Part-Dieu ?", it: "Domenica mi va bene. Ci troviamo alle 9 alla stazione Part-Dieu?" },
      { s: "Thomas", de: "9 h, c'est tôt, je sors samedi soir dsl… 10 h ?", it: "Le 9 è presto, esco sabato sera, scusate… Le 10?", note: "«Dsl» = désolé." },
      { s: "Tu", you: true, de: "OK pour 10 h. J'apporte des sandwichs pour tout le monde.", it: "Ok per le 10. Porto panini per tutti." },
      { s: "Inès", de: "Super, moi j'apporte des fruits et de l'eau. On mange au bord du lac ?", it: "Fantastico, io porto frutta e acqua. Mangiamo in riva al lago?" },
      { s: "Thomas", de: "Oui stp ! Et le soir, il y a un concert gratuit sur le port. Ça vous tente ?", it: "Sì, per favore! E la sera c'è un concerto gratuito al porto. Vi tenta?", note: "«Stp» = s'il te plaît." },
      { s: "Tu", you: true, de: "Trop bien ! Bon, on se voit dimanche. À plus !", it: "Bellissimo! Bene, ci vediamo domenica. A dopo!", note: "«À plus» (o «A+») = a dopo, ci sentiamo." },
    ],
    phrases: [
      { de: "Ça te dit de… ? / Ça vous dit ?", it: "Ti va di…? / Vi va?" },
      { de: "Si on allait… ?", it: "E se andassimo…?" },
      { de: "Carrément ! / Avec plaisir ! / Trop bien !", it: "Assolutamente! / Con piacere! / Bellissimo!" },
      { de: "Ça me va. / Ça ne m'arrange pas.", it: "Mi va bene. / Non mi va bene (come orario)." },
      { de: "On se retrouve où ? À quelle heure ?", it: "Dove ci troviamo? A che ora?" },
      { de: "Ça te tente ?", it: "Ti tenta? Ti andrebbe?" },
      { de: "slt = salut · stp = s'il te plaît · dsl = désolé · bcp = beaucoup · mdr = mort de rire · A+ = à plus", it: "abbreviazioni da messaggi" },
    ],
    pitfalls: [
      { wrong: "Ça te va d'aller au cinéma ?", right: "Ça te dit d'aller au cinéma ?", why: "Per proporre si usa «ça te dit»; «ça me va» è la risposta (mi va bene)." },
      { wrong: "Sabato sera: samedi de soir.", right: "Samedi soir.", why: "Con i giorni non serve preposizione: samedi soir, dimanche matin." },
      { wrong: "On se trouve à la gare ?", right: "On se retrouve à la gare ?", why: "Darsi appuntamento = se retrouver." },
      { wrong: "Je porte des sandwichs.", right: "J'apporte des sandwichs.", why: "Portare qualcosa con sé verso un luogo = apporter; porter = indossare o trasportare." },
    ],
    culture: `
      Il **«ça te dit ?»** è il modo più naturale per proporre qualcosa. Nei messaggi i francesi usano molte abbreviazioni e il **«mdr»** (mort de rire) equivale al nostro «ahah».
      **Annecy**, con il suo lago turchese tra le Alpi, è una gita classica da Lione (meno di due ore). D'estate molte città offrono concerti gratuiti all'aperto, soprattutto il 21 giugno per la **Fête de la musique**.
    `,
    exercises: [
      { p: "Ça te ___ d'aller au cinéma ? (ti va)", a: ["dit"], e: "Ça te dit de… ?" },
      { p: "Si on ___ (aller) à la plage ?", a: ["allait"], e: "Proposta: si + imparfait." },
      { p: "On se ___ où ? (ci troviamo)", a: ["retrouve"], e: "se retrouver = trovarsi, darsi appuntamento." },
      { p: "Annecy ? On ___ va dimanche.", a: ["y"], e: "y = ci (luogo)." },
      { p: "Nel messaggio leggi «dsl». Che cosa significa?", a: ["désolé"], c: ["désolé", "dans la salle", "dimanche"], e: "dsl = désolé (scusa).", w: { "dans la salle": "Non è un'abbreviazione comune.", dimanche: "Domenica non si abbrevia così." } },
      { p: "Porto il dolce: J'___ le dessert.", a: ["apporte"], e: "apporter = portare con sé." },
    ],
    words: ["dire", "carrément", "bosser", "retrouver", "tôt", "apporter", "lac", "concert", "gratuit", "tenter"],
  },
];
