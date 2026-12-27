// Situations B1.

export default [
  {
    title: "Visitare un appartamento a Lione",
    place: "Visite d'un appartement à la Croix-Rousse, Lyon",
    register: "vous con l'agente immobiliare",
    intro: `
      Cerchi un appartamento in affitto a Lione per un anno. Visiti un bilocale alla Croix-Rousse con un'agente immobiliare: parlate di affitto, spese, deposito, documenti e del famoso **dossier**.
      Imparerai il lessico dell'affitto (loyer, charges, caution, bail, garant) e a fare domande precise. Grammatica: **condizionale di cortesia**, **congiuntivo dopo il faut que**, **pronomi relativi** (dont, où).
    `,
    goals: [
      "Fare domande su affitto e spese",
      "Capire quali documenti servono per il dossier",
      "Negoziare con cortesia: Serait-il possible de… ?",
      "Esprimere interesse e chiedere i tempi",
    ],
    dialogue: [
      { s: "Agente", de: "Bonjour ! Voici l'appartement. C'est un deux-pièces de quarante-cinq mètres carrés, au quatrième étage sans ascenseur.", it: "Buongiorno! Ecco l'appartamento. È un bilocale di quarantacinque metri quadrati, al quarto piano senza ascensore.", note: "«Deux-pièces» = bilocale: in Francia si contano le stanze escluse cucina e bagno." },
      { s: "Tu", you: true, de: "Il est très lumineux. Le loyer est de combien ?", it: "È molto luminoso. Quant'è l'affitto?" },
      { s: "Agente", de: "Huit cent cinquante euros par mois, plus soixante euros de charges.", it: "Ottocentocinquanta euro al mese, più sessanta euro di spese." },
      { s: "Tu", you: true, de: "Qu'est-ce qui est compris dans les charges ?", it: "Che cosa è compreso nelle spese?" },
      { s: "Agente", de: "L'eau froide et l'entretien des parties communes. L'électricité et le chauffage sont à votre charge.", it: "L'acqua fredda e la manutenzione delle parti comuni. Elettricità e riscaldamento sono a suo carico." },
      { s: "Tu", you: true, de: "D'accord. Et le dépôt de garantie ?", it: "D'accordo. E il deposito cauzionale?" },
      { s: "Agente", de: "Un mois de loyer hors charges. Il faut aussi que vous constituiez un dossier : pièce d'identité, trois dernières fiches de paie, contrat de travail et un garant.", it: "Un mese d'affitto senza spese. Bisogna anche che prepari un dossier: documento d'identità, ultime tre buste paga, contratto di lavoro e un garante.", note: "il faut que + congiuntivo: constituiez." },
      { s: "Tu", you: true, de: "Le problème, c'est que je viens d'arriver en France et que je n'ai pas de garant ici. Serait-il possible d'utiliser la garantie Visale ?", it: "Il problema è che sono appena arrivato in Francia e non ho un garante qui. Sarebbe possibile usare la garanzia Visale?", note: "Visale è una garanzia gratuita dello Stato per chi non ha un garante." },
      { s: "Agente", de: "Oui, le propriétaire l'accepte. C'est d'ailleurs ce dont beaucoup de jeunes ont besoin.", it: "Sì, il proprietario la accetta. È proprio ciò di cui hanno bisogno molti giovani.", note: "ce dont = ciò di cui (avoir besoin de)." },
      { s: "Tu", you: true, de: "Parfait. Le quartier est calme le soir ?", it: "Perfetto. Il quartiere è tranquillo la sera?" },
      { s: "Agente", de: "Assez, oui. Il y a un marché sur le boulevard où vous trouverez tout ce qu'il vous faut.", it: "Abbastanza, sì. C'è un mercato sul viale dove troverà tutto ciò che le serve." },
      { s: "Tu", you: true, de: "Il me plaît beaucoup. Je vous envoie mon dossier ce soir. Quand est-ce que je pourrais avoir une réponse ?", it: "Mi piace molto. Le mando il mio dossier stasera. Quando potrei avere una risposta?" },
      { s: "Agente", de: "D'ici la fin de la semaine. Il y a beaucoup de demandes, alors ne tardez pas !", it: "Entro la fine della settimana. Ci sono molte richieste, quindi non tardi!" },
    ],
    phrases: [
      { de: "un studio / un deux-pièces / un trois-pièces", it: "un monolocale / un bilocale / un trilocale" },
      { de: "Le loyer est de combien ? / charges comprises", it: "Quant'è l'affitto? / spese comprese" },
      { de: "le dépôt de garantie (la caution)", it: "il deposito cauzionale" },
      { de: "le bail / le propriétaire / le locataire", it: "il contratto d'affitto / il proprietario / l'inquilino" },
      { de: "constituer un dossier / un garant / les fiches de paie", it: "preparare un dossier / un garante / le buste paga" },
      { de: "Serait-il possible de… ?", it: "Sarebbe possibile…?" },
      { de: "C'est à votre charge.", it: "È a suo carico." },
      { de: "D'ici la fin de la semaine.", it: "Entro la fine della settimana." },
    ],
    pitfalls: [
      { wrong: "La location est de 850 euros.", right: "Le loyer est de 850 euros.", why: "Il canone si chiama loyer; location è l'azione di affittare (o il noleggio)." },
      { wrong: "Il faut que vous constituez un dossier.", right: "Il faut que vous constituiez un dossier.", why: "il faut que + congiuntivo." },
      { wrong: "Un bilocale: un deux-chambres.", right: "Un deux-pièces.", why: "Si contano le «pièces» (stanze abitabili)." },
      { wrong: "C'est ce que beaucoup de jeunes ont besoin.", right: "C'est ce dont beaucoup de jeunes ont besoin.", why: "avoir besoin de → ce dont." },
    ],
    culture: `
      Trovare casa nelle grandi città francesi è difficile: i proprietari chiedono un **dossier** completo e spesso un reddito pari a **tre volte l'affitto**. Chi non ha un garante può usare **Visale**, una garanzia gratuita.
      L'**état des lieux** (verbale dello stato dell'appartamento) si fa all'ingresso e all'uscita: conviene fotografare tutto. La **Croix-Rousse** è l'antico quartiere dei tessitori di seta di Lione.
    `,
    exercises: [
      { p: "Le ___ est de 900 euros par mois. (affitto)", a: ["loyer"], e: "loyer = canone d'affitto." },
      { p: "Il faut que vous ___ (envoyer) votre dossier.", a: ["envoyiez"], e: "il faut que + congiuntivo: envoyiez." },
      { p: "___ -il possible de visiter samedi ? (sarebbe)", a: ["Serait"], e: "Condizionale di cortesia." },
      { p: "C'est ce ___ j'ai besoin.", a: ["dont"], e: "avoir besoin de → ce dont." },
      { p: "Un bilocale: un ___", a: ["deux-pièces"], e: "deux-pièces." },
      { p: "L'agente dice «c'est à votre charge». Che cosa significa?", a: ["Lo paga l'inquilino"], c: ["Lo paga l'inquilino", "È incluso", "È gratuito"], e: "à votre charge = a suo carico.", w: { "È incluso": "Sarebbe «c'est compris».", "È gratuito": "Sarebbe «c'est gratuit»." } },
    ],
    words: ["loyer", "charges", "dépôt de garantie", "dossier", "garant", "fiche de paie", "bail", "locataire", "pièce", "lumineux"],
  },
  {
    title: "Colloquio di lavoro a Bruxelles",
    place: "Dans les bureaux d'une ONG, à Bruxelles",
    register: "vous, registro professionale",
    intro: `
      Fai un colloquio per un posto di **coordinatore di progetto** in una ONG europea a Bruxelles. La responsabile delle risorse umane ti fa domande sul percorso, le competenze e la motivazione.
      Imparerai a raccontare la tua esperienza e a rispondere alle domande classiche di un colloquio. Grammatica: **passé composé e imparfait**, **condizionale** (je pourrais, j'aimerais), **gerundio**, **pronomi relativi**.
    `,
    goals: [
      "Raccontare il percorso professionale",
      "Parlare di punti di forza e debolezze",
      "Spiegare la motivazione: Ce qui m'attire, c'est…",
      "Fare domande su condizioni e prossime tappe",
    ],
    dialogue: [
      { s: "Recruteuse", de: "Bonjour, merci d'être venu. Pouvez-vous vous présenter en quelques mots ?", it: "Buongiorno, grazie di essere venuto. Può presentarsi in poche parole?" },
      { s: "Tu", you: true, de: "Bien sûr. J'ai fait des études d'ingénieur à Milan, puis j'ai travaillé six ans dans une entreprise de logiciels, où je dirigeais une équipe de huit personnes.", it: "Certo. Ho studiato ingegneria a Milano, poi ho lavorato sei anni in un'azienda di software, dove dirigevo una squadra di otto persone.", note: "Passé composé per le tappe, imparfait per la situazione durevole (je dirigeais)." },
      { s: "Recruteuse", de: "Et qu'est-ce qui vous attire dans notre organisation ?", it: "E che cosa la attira della nostra organizzazione?" },
      { s: "Tu", you: true, de: "Ce qui m'attire, c'est votre travail sur l'accès à l'eau. J'aimerais mettre mes compétences techniques au service d'un projet qui a du sens.", it: "Ciò che mi attira è il vostro lavoro sull'accesso all'acqua. Mi piacerebbe mettere le mie competenze tecniche al servizio di un progetto che abbia senso.", note: "Ce qui m'attire, c'est… = frase scissa per mettere in rilievo." },
      { s: "Recruteuse", de: "Quelle est votre plus grande qualité ?", it: "Qual è la sua qualità più grande?" },
      { s: "Tu", you: true, de: "Je dirais l'organisation. En coordonnant plusieurs équipes, j'ai appris à gérer les priorités et à respecter les délais.", it: "Direi l'organizzazione. Coordinando più squadre, ho imparato a gestire le priorità e a rispettare le scadenze.", note: "Gérondif: en coordonnant = coordinando." },
      { s: "Recruteuse", de: "Et votre principal défaut ?", it: "E il suo difetto principale?" },
      { s: "Tu", you: true, de: "J'ai parfois du mal à déléguer, mais j'y travaille : je fais davantage confiance à mon équipe.", it: "A volte faccio fatica a delegare, ma ci sto lavorando: mi fido di più della mia squadra.", note: "avoir du mal à = fare fatica a; y = a questo." },
      { s: "Recruteuse", de: "Le poste demande de voyager souvent en Afrique de l'Ouest. Est-ce que cela vous pose un problème ?", it: "Il posto richiede di viaggiare spesso in Africa occidentale. Questo è un problema per lei?" },
      { s: "Tu", you: true, de: "Pas du tout, au contraire. J'ai d'ailleurs déjà travaillé au Sénégal pendant trois mois.", it: "Per niente, al contrario. Ho già lavorato in Senegal per tre mesi, tra l'altro." },
      { s: "Recruteuse", de: "Très bien. Avez-vous des questions ?", it: "Molto bene. Ha domande?" },
      { s: "Tu", you: true, de: "Oui : quelles seraient les prochaines étapes du recrutement ?", it: "Sì: quali sarebbero le prossime tappe della selezione?" },
      { s: "Recruteuse", de: "Nous vous recontacterons d'ici dix jours pour un second entretien avec la directrice.", it: "La ricontatteremo entro dieci giorni per un secondo colloquio con la direttrice." },
    ],
    phrases: [
      { de: "Pouvez-vous vous présenter ?", it: "Può presentarsi?" },
      { de: "J'ai fait des études de… / J'ai travaillé comme…", it: "Ho studiato… / Ho lavorato come…" },
      { de: "Ce qui m'attire, c'est…", it: "Ciò che mi attira è…" },
      { de: "mes compétences / mes points forts / mes points faibles", it: "le mie competenze / i miei punti di forza / i miei punti deboli" },
      { de: "J'ai du mal à…", it: "Faccio fatica a…" },
      { de: "un poste / un entretien / un recrutement", it: "un posto / un colloquio / una selezione" },
      { de: "Quelles seraient les prochaines étapes ?", it: "Quali sarebbero le prossime tappe?" },
    ],
    pitfalls: [
      { wrong: "J'ai fait un colloque d'embauche.", right: "J'ai passé un entretien d'embauche.", why: "Colloquio di lavoro = entretien (d'embauche); colloque è un convegno." },
      { wrong: "J'ai été laureato: Je suis lauréat en ingénierie.", right: "Je suis diplômé en ingénierie / J'ai un diplôme d'ingénieur.", why: "«Lauréat» è il vincitore di un premio." },
      { wrong: "Je dirigeai une équipe.", right: "Je dirigeais une équipe.", why: "Nel parlato si usa l'imparfait (situazione durevole), non il passé simple." },
      { wrong: "Ce que m'attire, c'est…", right: "Ce qui m'attire, c'est…", why: "Soggetto del verbo attirer: ce qui." },
    ],
    culture: `
      A **Bruxelles** si parlano francese e neerlandese, e l'inglese è onnipresente nelle istituzioni europee e nelle ONG. In Belgio si dice **septante** (70) e **nonante** (90) e si mangia il **déjeuner** al mattino, il **dîner** a mezzogiorno e il **souper** la sera.
      Il **CV** francese è breve (una pagina) e la **lettre de motivation** è ancora richiesta quasi ovunque.
    `,
    exercises: [
      { p: "J'___ (travailler) six ans dans une banque. (tappa conclusa)", a: ["ai travaillé"], e: "Passé composé." },
      { p: "À cette époque, je ___ (diriger) une petite équipe.", a: ["dirigeais"], e: "Imparfait: situazione durevole." },
      { p: "___ m'intéresse, c'est le contact humain.", a: ["Ce qui"], e: "Soggetto: ce qui." },
      { p: "J'ai appris l'anglais en ___ (voyager).", a: ["voyageant"], e: "Gérondif: en voyageant." },
      { p: "Colloquio di lavoro: un ___ d'embauche", a: ["entretien"], e: "entretien." },
      { p: "«J'ai du mal à déléguer» significa…", a: ["Faccio fatica a delegare"], c: ["Faccio fatica a delegare", "Delego male", "Mi fa male delegare"], e: "avoir du mal à = fare fatica a.", w: { "Delego male": "Il senso è la difficoltà, non la qualità.", "Mi fa male delegare": "Traduzione letterale sbagliata." } },
    ],
    words: ["entretien", "poste", "attirer", "compétence", "qualité", "défaut", "délai", "déléguer", "recrutement", "étape"],
  },
  {
    title: "Apéro e cena da amici",
    place: "Chez des amis, à Nantes",
    register: "tu",
    intro: `
      Sei invitato a cena da Camille e Julien a Nantes. Si comincia con l'**apéro**, poi la cena, e si parla di lavoro, vacanze e progetti.
      Imparerai le formule della cortesia a tavola e a esprimere gioia, dispiacere e opinioni. Grammatica: **congiuntivo dopo le emozioni**, **je pense que / je ne pense pas que**, **imperativo con pronomi** (sers-toi).
    `,
    goals: [
      "Arrivare, offrire ciò che porti e fare complimenti",
      "Servirsi e rifiutare con gentilezza",
      "Esprimere gioia e dispiacere: Je suis ravi que… / C'est dommage que…",
      "Dare un'opinione e congedarsi",
    ],
    dialogue: [
      { s: "Camille", de: "Entre, entre ! Je suis ravie que tu aies pu venir !", it: "Entra, entra! Sono felicissima che tu sia potuto venire!", note: "être ravi que + congiuntivo passato: aies pu." },
      { s: "Tu", you: true, de: "Merci de m'avoir invité. Je vous ai apporté une bouteille de vin italien et des fleurs.", it: "Grazie per avermi invitato. Vi ho portato una bottiglia di vino italiano e dei fiori." },
      { s: "Julien", de: "Il ne fallait pas ! Installe-toi. On commence par l'apéro : tu veux un kir ou une bière ?", it: "Non dovevi! Accomodati. Cominciamo con l'aperitivo: vuoi un kir o una birra?", note: "«Il ne fallait pas» = non dovevi (formula di ringraziamento)." },
      { s: "Tu", you: true, de: "Un kir, volontiers. Mmm, ces petits toasts sont délicieux. C'est fait maison ?", it: "Un kir, volentieri. Mmm, questi crostini sono deliziosi. Sono fatti in casa?" },
      { s: "Camille", de: "Oui, c'est une rillette de sardines. Sers-toi, il y en a plein !", it: "Sì, è una crema di sardine. Serviti, ce n'è tantissima!" },
      { s: "Julien", de: "Alors, ton nouveau boulot à Nantes, ça se passe bien ?", it: "Allora, il tuo nuovo lavoro a Nantes, come va?" },
      { s: "Tu", you: true, de: "Très bien, l'équipe est super. Par contre, je trouve que la ville est un peu chère.", it: "Molto bene, la squadra è fantastica. Però trovo che la città sia un po' cara.", note: "je trouve que + indicativo (est)." },
      { s: "Camille", de: "Je ne pense pas que ce soit plus cher qu'à Milan, quand même !", it: "Non penso che sia più caro che a Milano, comunque!", note: "je ne pense pas que + congiuntivo (soit)." },
      { s: "Tu", you: true, de: "Tu as raison, c'est différent. Bon, vous ne partez pas en vacances cet été ?", it: "Hai ragione, è diverso. Allora, non andate in vacanza quest'estate?" },
      { s: "Julien", de: "Si, on va en Bretagne. C'est dommage que tu ne puisses pas venir avec nous.", it: "Sì, andiamo in Bretagna. È un peccato che tu non possa venire con noi.", note: "«Si» = sì in risposta a una domanda negativa." },
      { s: "Camille", de: "Encore un peu de tarte ?", it: "Ancora un po' di torta?" },
      { s: "Tu", you: true, de: "Non merci, sans façon, j'ai trop mangé ! Tout était délicieux.", it: "No grazie, davvero, ho mangiato troppo! Era tutto delizioso.", note: "«Sans façon» = no grazie, davvero (rifiuto gentile)." },
      { s: "Camille", de: "Ça nous a fait très plaisir. Rentre bien et envoie-nous un message quand tu seras arrivé !", it: "Ci ha fatto molto piacere. Torna bene e mandaci un messaggio quando sarai arrivato!" },
    ],
    phrases: [
      { de: "Merci de m'avoir invité.", it: "Grazie per avermi invitato." },
      { de: "Il ne fallait pas !", it: "Non dovevi!" },
      { de: "Installe-toi. / Sers-toi.", it: "Accomodati. / Serviti." },
      { de: "C'est fait maison ?", it: "È fatto in casa?" },
      { de: "Je suis ravi(e) que… / C'est dommage que…", it: "Sono felicissimo che… / È un peccato che…" },
      { de: "Non merci, sans façon.", it: "No grazie, davvero." },
      { de: "Ça nous a fait très plaisir.", it: "Ci ha fatto molto piacere." },
      { de: "Rentre bien !", it: "Torna bene a casa!" },
    ],
    pitfalls: [
      { wrong: "Je suis ravi que tu as pu venir.", right: "Je suis ravi que tu aies pu venir.", why: "Emozione → congiuntivo (passato: aies pu)." },
      { wrong: "Je pense que ce soit cher.", right: "Je pense que c'est cher.", why: "je pense que + indicativo." },
      { wrong: "—Vous ne partez pas ? —Oui, on part.", right: "—Vous ne partez pas ? —Si, on part.", why: "Per contraddire una domanda negativa si risponde si." },
      { wrong: "L'aperitivo: l'apéritif → l'apérò.", right: "L'apéro (o l'apéritif).", why: "Si scrive apéro, con l'accento sulla e." },
    ],
    culture: `
      L'**apéro** è sacro: snack, un bicchiere e chiacchiere, spesso prima della cena (che inizia verso le 20–20:30). Il **kir** (vino bianco e crème de cassis) è l'aperitivo classico.
      Si porta **vino, fiori o dolci**, ma non si porta mai il vino «per la cena»: chi ospita ha già scelto. **Nantes**, alla foce della Loira, è famosa per le sue giraffe meccaniche e per i biscotti **LU**.
    `,
    exercises: [
      { p: "Je suis contente que tu ___ (être) là.", a: ["sois"], e: "Emozione → congiuntivo." },
      { p: "C'est dommage qu'il ___ (pleuvoir).", a: ["pleuve"], e: "Giudizio → congiuntivo." },
      { p: "Je trouve que ce restaurant ___ (être) trop cher.", a: ["est"], e: "je trouve que + indicativo." },
      { p: "(tu, se servir) ___ !", a: ["Sers-toi"], e: "Imperativo con pronome: sers-toi." },
      { p: "—Tu n'as pas faim ? —___ , j'ai très faim !", a: ["Si"], e: "Risposta affermativa a domanda negativa: si." },
      { p: "L'amico dice «Il ne fallait pas !» quando gli dai il regalo. Che cosa intende?", a: ["Non dovevi!"], c: ["Non dovevi!", "Non serve!", "Non lo voglio!"], e: "Formula di ringraziamento.", w: { "Non serve!": "Il senso è ringraziare, non rifiutare.", "Non lo voglio!": "Il contrario." } },
    ],
    words: ["apéro", "ravi", "installer", "servir", "fait maison", "boulot", "dommage", "vacances", "sans façon", "plaisir"],
  },
  {
    title: "Un reclamo al servizio clienti",
    place: "Au téléphone avec le service client",
    register: "vous",
    intro: `
      Hai ordinato un divano online tre settimane fa, ma non è mai arrivato e il tracciamento non si aggiorna. Chiami il servizio clienti, spieghi il problema e chiedi un rimborso o una nuova data di consegna.
      Imparerai a gestire una telefonata con un servizio clienti: farti identificare, raccontare, insistere con cortesia, ottenere un impegno. Grammatica: **plus-que-parfait**, **discorso indiretto**, **condizionale**, **negazioni complesse**.
    `,
    goals: [
      "Superare il menu vocale e farti identificare",
      "Raccontare il problema in ordine cronologico",
      "Riferire quello che ti hanno detto prima",
      "Chiedere una soluzione e una conferma scritta",
    ],
    dialogue: [
      { s: "Message", de: "Bienvenue chez MaisonDéco. Pour un suivi de commande, tapez 1. Pour toute autre demande, tapez 2.", it: "Benvenuto da MaisonDéco. Per lo stato di un ordine, digiti 1. Per ogni altra richiesta, digiti 2." },
      { s: "Conseiller", de: "Service client, Kevin à votre écoute. Je peux avoir votre numéro de commande ?", it: "Servizio clienti, sono Kevin, mi dica. Posso avere il suo numero d'ordine?" },
      { s: "Tu", you: true, de: "Oui, c'est le 4-5-8-2-1-9. J'ai commandé un canapé il y a trois semaines et je ne l'ai toujours pas reçu.", it: "Sì, è il 458219. Ho ordinato un divano tre settimane fa e non l'ho ancora ricevuto." },
      { s: "Conseiller", de: "Je regarde… En effet, la livraison était prévue le 12. Vous avez été prévenu d'un retard ?", it: "Controllo… In effetti, la consegna era prevista per il 12. È stato avvisato di un ritardo?" },
      { s: "Tu", you: true, de: "Non, personne ne m'a prévenu. J'avais même pris un jour de congé pour attendre le livreur, mais il n'est jamais venu.", it: "No, nessuno mi ha avvisato. Avevo persino preso un giorno di ferie per aspettare il corriere, ma non è mai venuto.", note: "Plus-que-parfait per un'azione anteriore: j'avais pris." },
      { s: "Conseiller", de: "Je suis vraiment désolé. Je vois que le colis est bloqué dans notre entrepôt.", it: "Mi dispiace davvero. Vedo che il pacco è bloccato nel nostro magazzino." },
      { s: "Tu", you: true, de: "La semaine dernière, une de vos collègues m'a dit que le problème serait réglé en quarante-huit heures. Ce n'est pas sérieux.", it: "La settimana scorsa una sua collega mi ha detto che il problema sarebbe stato risolto in quarantotto ore. Non è serio.", note: "Discorso indiretto al passato: serait réglé." },
      { s: "Conseiller", de: "Je comprends votre mécontentement. Je peux vous proposer une livraison prioritaire jeudi, ou bien un remboursement intégral.", it: "Capisco il suo malcontento. Posso proporle una consegna prioritaria giovedì, oppure un rimborso integrale." },
      { s: "Tu", you: true, de: "Je préférerais la livraison jeudi, mais je voudrais aussi un geste commercial pour le dérangement.", it: "Preferirei la consegna giovedì, ma vorrei anche un gesto commerciale per il disturbo." },
      { s: "Conseiller", de: "C'est tout à fait possible : je vous offre les frais de livraison et un bon d'achat de trente euros.", it: "È assolutamente possibile: le offro le spese di spedizione e un buono d'acquisto di trenta euro." },
      { s: "Tu", you: true, de: "Merci. Pourriez-vous me le confirmer par écrit, s'il vous plaît ?", it: "Grazie. Potrebbe confermarmelo per iscritto, per favore?" },
      { s: "Conseiller", de: "Bien sûr, vous allez recevoir un e-mail de confirmation dans quelques minutes. Je vous souhaite une bonne journée.", it: "Certo, riceverà un'email di conferma tra pochi minuti. Le auguro una buona giornata." },
    ],
    phrases: [
      { de: "Pour…, tapez 1.", it: "Per…, digiti 1." },
      { de: "…, à votre écoute.", it: "…, mi dica (in ascolto)." },
      { de: "mon numéro de commande / le suivi de commande", it: "il mio numero d'ordine / lo stato dell'ordine" },
      { de: "Je ne l'ai toujours pas reçu.", it: "Non l'ho ancora ricevuto." },
      { de: "On m'avait dit que…", it: "Mi avevano detto che…" },
      { de: "Ce n'est pas sérieux.", it: "Non è serio." },
      { de: "un remboursement intégral / un geste commercial / un bon d'achat", it: "un rimborso integrale / un gesto commerciale / un buono d'acquisto" },
      { de: "Pourriez-vous me le confirmer par écrit ?", it: "Potrebbe confermarmelo per iscritto?" },
    ],
    pitfalls: [
      { wrong: "Je ne l'ai pas encore reçu. (dopo tre settimane, con irritazione)", right: "Je ne l'ai toujours pas reçu.", why: "«Toujours pas» sottolinea che è ancora così, nonostante l'attesa: più forte di «pas encore»." },
      { wrong: "Il pacco: le pacque.", right: "Le colis.", why: "Pacco postale = colis (paquet è un pacchetto)." },
      { wrong: "Elle m'a dit que le problème sera réglé.", right: "Elle m'a dit que le problème serait réglé.", why: "Discorso indiretto al passato: futuro → condizionale." },
      { wrong: "Les spese di spedizione: les dépenses de livraison.", right: "Les frais de livraison.", why: "Spese (costi di un servizio) = frais." },
    ],
    culture: `
      In Francia gli acquisti online godono di un **diritto di recesso** di 14 giorni. Se il venditore non consegna entro la data prevista, si può chiedere per lettera (o email) di consegnare entro un termine, poi annullare e ottenere il **rimborso integrale**.
      In caso di controversia con un'azienda c'è il **médiateur de la consommation**, gratuito. E ricorda: al telefono il tono cortese ma fermo funziona meglio della rabbia.
    `,
    exercises: [
      { p: "Je ne l'ai ___ pas reçu. (ancora, con irritazione)", a: ["toujours"], e: "toujours pas = ancora non." },
      { p: "Ce jour-là, j'___ (prendre) un congé.", a: ["avais pris"], e: "Anteriorità: plus-que-parfait." },
      { p: "Elle m'a dit que le colis ___ (arriver) lundi.", a: ["arriverait"], e: "Futuro nel passato: condizionale." },
      { p: "Personne ne m'___ (prévenir).", a: ["a prévenu"], e: "personne ne + passé composé." },
      { p: "Il pacco: le ___", a: ["colis"], e: "colis." },
      { p: "Le spese di spedizione: les ___ de livraison", a: ["frais"], e: "frais." },
    ],
    words: ["commande", "livraison", "livreur", "colis", "prévenir", "régler", "remboursement", "frais", "confirmer", "réclamation"],
  },
];
