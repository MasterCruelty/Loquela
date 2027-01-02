// Situazioni A2 — cimbro dei Sette Comuni.
// Le battute usano frasi del dizionario di Roana o adattamenti minimi; quelle composte sono segnate «da verificare».
// La leggenda segue B. Frescura, «Fra i Cimbri dei Sette Comuni vicentini» (1898).

export default [
  {
    title: "Non mi sento bene",
    place: "A casa di un amico, a Roana",
    register: "du con l'amico, Iart con il dottore",
    intro: `
      Sei ospite sull'Altopiano e ti svegli con la febbre. Hannes se ne accorge, poi passa il dottore.
      Imparerai a dire che cosa hai, a capire un consiglio e a ringraziare. Grammatica: **riflessivi** (ich hòrrmich), **imperativo**, **an de** + consiglio.
    `,
    goals: [
      "Dire come stai: Ich hòrrmich nèt bóol",
      "Dire dove ti fa male: Bèa me pauche",
      "Capire un consiglio: An de hast 'z viebar péttich!",
      "Ringraziare il dottore: Vorbaisgòtt",
    ],
    dialogue: [
      { s: "Hannes", de: "De préersmar mòal, baz hàsto?", it: "Mi sembri abbattuto, che hai?" },
      { s: "Du", you: true, de: "Ich hòrrmich nèt bóol. Ich han bèa me pauche.", it: "Non mi sento bene. Ho mal di pancia.", note: "La seconda frase è composta sul modello di «Snappan bèa me pauche» (da verificare)." },
      { s: "Hannes", de: "An de hast 'z viebar péttich!", it: "Se hai la febbre mettiti a letto!" },
      { s: "Du", you: true, de: "Haüte stéech pézzor odar géstan, badar ich pin noch müude.", it: "Oggi sto meglio di ieri, ma sono ancora stanco.", note: "La seconda parte è composta (da verificare)." },
      { s: "Hannes", de: "Bénne de pist müude, rast! Dar dotóar khimmet.", it: "Quando sei stanco, riposa! Viene il dottore.", note: "«Dar dotóar khimmet» è composto (da verificare)." },
      { s: "Dar dotóar", de: "Guuten takh! Bia stéetar?", it: "Buongiorno! Come sta?" },
      { s: "Du", you: true, de: "Guuten takh, dotóar! Ich hòrrmich barm.", it: "Buongiorno, dottore! Sento caldo." },
      { s: "Dar dotóar", de: "Rastet, un trinkhet vrischez bazzar!", it: "Si riposi, e beva acqua fresca!", note: "Composta con imperativi e parole del dizionario (da verificare)." },
      { s: "Du", you: true, de: "Vorbaisgòtt, dotóar!", it: "Grazie, dottore!" },
    ],
    phrases: [
      { de: "Ich hòrrmich nèt bóol.", it: "Non mi sento bene." },
      { de: "Haüte stéech pézzor odar géstan.", it: "Oggi sto meglio di ieri." },
      { de: "An de hast 'z viebar péttich!", it: "Se hai la febbre mettiti a letto!" },
      { de: "De huusta limmet in slaaf.", it: "La tosse toglie il sonno." },
      { de: "Èrbate pa tage, rast pa dar nacht!", it: "Lavora di giorno, riposa di notte!" },
    ],
    pitfalls: [
      { wrong: "Ich hòrr nèt bóol.", right: "Ich hòrrmich nèt bóol.", why: "«Sentirsi» è riflessivo come in italiano: serve -mich. Senza, vuol dire «non sento bene» con le orecchie." },
      { wrong: "Az de hast 'z viebar…", right: "An de hast 'z viebar…", why: "Davanti a de (tu) il «se» diventa an." },
    ],
    culture: `
      Il dizionario conserva un consiglio ironico sulle medicine: **Medisìn: an de man tüunan une tüuz!** (se puoi farne a meno, fallo!). E un proverbio amaro: il dottore guarisce prima i sani che i malati.
    `,
    exercises: [
      { p: "Non mi sento bene: Ich ___ nèt bóol.", a: ["hòrrmich"], e: "hòrran + mich." },
      { p: "Se hai la febbre, mettiti a letto! ___ de hast 'z viebar péttich!", a: ["An"], e: "«Se» davanti a de = an." },
      { p: "Oggi sto meglio di ieri: Haüte stéech pézzor ___ géstan.", a: ["odar", "bédar"], e: "«Di» = odar." },
      { p: "Quando sei stanco, riposa! Bénne de pist müude, ___ !", a: ["rast"], h: "rastan", e: "Imperativo con du: rast." },
      { p: "Il dottore ti chiede «Bia stéetar?». Che cosa vuole sapere?", a: ["Come stai"], c: ["Come stai", "Dove abiti", "Quanti anni hai"], e: "È la forma di cortesia di «Bia stéesto?».", w: { "Dove abiti": "«Dove» = ba.", "Quanti anni hai": "«Quanto» = bievel." } },
    ],
    words: ["beetakh", "viebar", "pauch", "dotóar", "medisìn", "hòrran", "rastan", "dorsiechan", "gasùnt", "pézzor"],
  },
  {
    title: "Al mercato di Asiago",
    place: "In piazza ad Asiago (Sleege)",
    register: "Iart con chi vende",
    intro: `
      È giorno di mercato. Cerchi un vestito e un pezzo di formaggio, ma i prezzi sono alti.
      Imparerai a chiedere, a dire che costa troppo e a pagare. Grammatica: **si** generico, **pronomi attaccati** e **comparativi**.
    `,
    goals: [
      "Dire che costa troppo: Ar ist zovìl hòach",
      "Confrontare: Diz ist pézzor bédar déz",
      "Chiedere un po' di qualcosa: An mintzikh kheese",
      "Promettere di pagare: Dénne gìltighach",
    ],
    dialogue: [
      { s: "Anna", de: "Géebar kan markhot! Fan markhot khóofatzich bölvalor.", it: "Andiamo al mercato! Al mercato si compra al miglior prezzo.", note: "«Géebar kan markhot» è composto come «géebar kan balle» (da verificare)." },
      { s: "Du", you: true, de: "Guut! Ich bölte an naüjez gabànt.", it: "Bene! Vorrei un vestito nuovo.", note: "Composta con «ich bölte» e «an naüjez gabànt» (da verificare)." },
      { s: "Dar mann", de: "Guuten takh! Diz ist pézzor bédar déz.", it: "Buongiorno! Questo è meglio di quello." },
      { s: "Du", you: true, de: "Bievel khostet 'z gabànt?", it: "Quanto costa il vestito?", note: "Composta con «bievel» e «khostet» (da verificare)." },
      { s: "Dar mann", de: "Hundart bètze.", it: "Cento soldi.", note: "Composta (da verificare)." },
      { s: "Du", you: true, de: "Ich man nèt gèltan dén prètzen, ar ist zovìl hòach.", it: "Non posso pagare quel prezzo, è troppo alto." },
      { s: "Anna", de: "Vorkhóof bolvel un de baibar khóofent nèt!", it: "Vendi a buon mercato e le donne non comprano!" },
      { s: "Dar mann", de: "Dénne an mintzikh kheese?", it: "Allora un po' di formaggio?", note: "«An mintzikh kheese» è nel dizionario; la domanda è composta (da verificare)." },
      { s: "Du", you: true, de: "Ja, gèrne! Dénne gìltighach.", it: "Sì, volentieri! Poi La pago.", note: "-ach vale per voi e per Lei." },
    ],
    phrases: [
      { de: "Ich man nèt gèltan dén prètzen, ar ist zovìl hòach.", it: "Non posso pagare quel prezzo, è troppo alto." },
      { de: "Fan markhot khóofatzich bölvalor.", it: "Al mercato si compra al miglior prezzo." },
      { de: "Diz ist pézzor bédar déz.", it: "Questo è meglio di quello." },
      { de: "An mintzikh kheese.", it: "Un po' di formaggio." },
      { de: "Dénne gìltighach.", it: "Poi vi pagherò." },
    ],
    pitfalls: [
      { wrong: "Dar prètzo ist vil hòach (troppo).", right: "Dar prètzo ist zovìl hòach.", why: "vil = molto; zovìl = troppo." },
      { wrong: "Ich khóofe (io vendo)", right: "Ich vorkhóofe", why: "khóofan = comprare; vorkhóofan = vendere. Il prefisso vor- rovescia il senso." },
    ],
    culture: `
      La battuta di Anna è un vecchio detto ironico riportato dal dizionario: chi vende a poco non convince. Asiago in cimbro si chiama **Sleege**, e il mercato **markhot** (al plurale mèrkhate).
    `,
    exercises: [
      { p: "Al mercato si compra: Fan markhot ___", a: ["khóofatzich"], h: "khóofan", e: "khóofet + sich." },
      { p: "Il prezzo è troppo alto: Dar prètzo ist ___ hòach.", a: ["zovìl"], e: "zovìl = troppo." },
      { p: "Questo è meglio di quello: Diz ist pézzor ___ déz.", a: ["bédar", "odar"], e: "«Di» nei confronti." },
      { p: "Un po' di formaggio: an ___ kheese", a: ["mintzikh"], e: "an mintzikh = un po' di." },
      { p: "Chi vende dice «Ich vorkhóofe». Che cosa fa?", a: ["Vende"], c: ["Vende", "Compra", "Paga"], e: "vorkhóofan = vendere.", w: { Compra: "Comprare = khóofan.", Paga: "Pagare = gèltan." } },
    ],
    words: ["markhot", "prètzo", "khostan", "gèltan", "vorkhóofan", "bolvel", "gabànt", "gèlt", "mintzikh", "bölvalor"],
  },
  {
    title: "In malga, prima del temporale",
    place: "Su un pascolo sopra Roana, d'estate",
    register: "du, tra amici",
    intro: `
      Cammini con Anton verso la casera. Il cielo si scurisce: meglio sbrigarsi.
      Imparerai a parlare del tempo, a dire dove sono le cose e a dare indicazioni. Grammatica: **passivo** con khèmman, **verbi con particella**, preposizioni di luogo.
    `,
    goals: [
      "Parlare del tempo: Darnaach me glitze khimmet dar tóndar",
      "Dire da dove viene una cosa: De milch khimmet vomme höobe",
      "Chiedere aiuto: Hölfamart!",
      "Invitare a entrare: Géebar inn!",
    ],
    dialogue: [
      { s: "Du", you: true, de: "Baz tüut dar khüujar?", it: "Che cosa fa il vaccaro?", note: "Composta con parole del dizionario (da verificare)." },
      { s: "Anton", de: "Dar khüujar hat gamòlchet de khüu. Hia khimmet gamàcht dar kheese.", it: "Il vaccaro ha munto le mucche. Qui viene fatto il formaggio." },
      { s: "Du", you: true, de: "Schöon! 'Z gras me kampìgol ist pézzor odar déz me balle.", it: "Bello! L'erba della radura è migliore di quella del bosco." },
      { s: "Anton", de: "Ja! De milch khimmet vomme höobe.", it: "Sì! Il latte viene dal fieno." },
      { s: "Du", you: true, de: "Luukh, an glitz!", it: "Guarda, un lampo!", note: "Composta con parole del dizionario (da verificare)." },
      { s: "Anton", de: "Darnaach me glitze khimmet dar tóndar. 'Z órran bèttar ist naaghont!", it: "Dopo il lampo viene il tuono. La tempesta è vicina!" },
      { s: "Du", you: true, de: "An bèttar machet saldo davòrte!", it: "Un temporale fa sempre paura!" },
      { s: "Anton", de: "Stèa nèt untar in régen! Géebar inn in de khèsara!", it: "Non stare sotto la pioggia! Entriamo nella casera!", note: "La seconda frase è composta con «géebar inn» (da verificare)." },
      { s: "Du", you: true, de: "Ich han nazze vüuze, badar ich pin konténte!", it: "Ho i piedi bagnati, ma sono contento!", note: "La seconda parte è composta (da verificare)." },
    ],
    phrases: [
      { de: "Darnaach me glitze khimmet dar tóndar.", it: "Dopo il lampo viene il tuono." },
      { de: "'Z órran bèttar ist naaghont.", it: "La tempesta è vicina." },
      { de: "Stèa nèt untar in régen!", it: "Non stare sotto la pioggia!" },
      { de: "Khnotten vorambràll!", it: "Sassi ovunque!" },
      { de: "Alle de póome machent schatom.", it: "Tutti gli alberi fanno ombra." },
    ],
    pitfalls: [
      { wrong: "De bèttar", right: "'Z bèttar", why: "bèttar è neutro: 'z bèttar. Non confonderlo con il tempo in generale: qui è il maltempo." },
      { wrong: "Ich stèa untar de régen.", right: "Ich stèa untar in régen.", why: "régo è maschile: con untar l'articolo è in, régen." },
    ],
    culture: `
      L'alpeggio era il cuore dell'estate: le mucche salivano alle malghe, e il vaccaro, **dar khüujar**, mungeva e custodiva la mandria. Il dizionario conserva una frase sulla casera costruita con i tronchi: **gamàcht au metten höltzarn**.
    `,
    exercises: [
      { p: "Il vaccaro ha munto le mucche: Dar khüujar hat ___ de khüu.", a: ["gamòlchet"], h: "mèlchan", e: "Participio di mèlchan: gamòlchet." },
      { p: "Dopo il lampo viene il tuono: Darnaach me glitze ___ dar tóndar.", a: ["khimmet"], h: "khèmman", e: "Il verbo sta al secondo posto." },
      { p: "Qui viene fatto il formaggio: Hia ___ gamàcht dar kheese.", a: ["khimmet"], e: "Passivo: khèmman + participio." },
      { p: "Entriamo! Géebar ___ !", a: ["inn"], e: "geenan inn = entrare." },
      { p: "Anton dice «'Z órran bèttar ist naaghont». Che cosa succede?", a: ["La tempesta è vicina"], c: ["La tempesta è vicina", "Il sole è caldo", "Le mucche sono lontane"], e: "bèttar = maltempo; naaghont = vicino.", w: { "Il sole è caldo": "Il sole = de sunna.", "Le mucche sono lontane": "Le mucche = de khüu; lontano = bait." } },
    ],
    words: ["khèsara", "khüujar", "mèlchan", "höobe", "bèttar", "glitz", "tóndar", "khnotto", "schatom", "nazz"],
  },
  {
    title: "La leggenda delle donnette beate",
    place: "Davanti a una grotta in Val d'Assa",
    register: "du, tra amici",
    intro: `
      Camminando in Val d'Assa, Anton indica una grotta: secondo la leggenda ci abitavano le **seeligen baiblen**, le «donnette beate». Ne scrisse anche lo studioso Bernardino Frescura, nel 1898.
      Imparerai a raccontare una storia. Grammatica: **relative con ba**, **passato**, **futuro**.
    `,
    goals: [
      "Cominciare un racconto: Hèmmest zéelighach au an störjale",
      "Chiedere di raccontare: Zéelmar au!",
      "Collegare i fatti: dénne, bail, darnaach",
      "Dire che non ci credi: Ich klóobadar nèt",
    ],
    dialogue: [
      { s: "Anton", de: "Hèmmest zéelighach au an störjale.", it: "Ora vi racconterò una storiella." },
      { s: "Du", you: true, de: "Ja, zéelmar au!", it: "Sì, raccontami!", note: "Composta con l'imperativo zéel (da verificare)." },
      { s: "Anton", de: "Béelz jaar saint gabeest da de seeligen baiblen. Von disen baiblen sàinta de stòrjen.", it: "Un tempo c'erano le donnette beate. Su queste donnette ci sono le storie.", note: "La prima frase è composta (da verificare)." },
      { s: "Du", you: true, de: "Bèar saint de seeligen baiblen?", it: "Chi sono le donnette beate?", note: "Composta con parole del dizionario (da verificare)." },
      { s: "Anton", de: "Òona hat gèt an strén amme armen baible.", it: "Una diede una matassa a una povera donnetta.", note: "Composta sulla leggenda raccontata nel dizionario (da verificare)." },
      { s: "Anton", de: "'S èrme baible hat galùmmet in strén un ist khènt hòam allez konténte.", it: "La povera donnetta prese la matassa e arrivò a casa tutta contenta." },
      { s: "Du", you: true, de: "Un dénne?", it: "E poi?" },
      { s: "Anton", de: "Dar strén hat khòan énte!", it: "La matassa non ha fine!", note: "Composta (da verificare): nella leggenda le matasse da svolgere sono grandissime." },
      { s: "Du", you: true, de: "Ich hòrradich, badar klóobadar nèt!", it: "Ti sento, ma non ti credo!" },
    ],
    phrases: [
      { de: "Hèmmest zéelighach au an störjale.", it: "Ora vi racconterò una storiella." },
      { de: "Von disen baiblen sàinta de stòrjen.", it: "Su queste donnette ci sono le storie." },
      { de: "Ich hòrradich badar klóobadar nèt.", it: "Ti sento ma non ti credo." },
      { de: "Éngale un taüvale mögantzich nèt séghan.", it: "Angeli e diavoli non si possono vedere." },
      { de: "Khömmar, sait, bia ist gaschècht!", it: "Dimmi, dunque, come è successo!" },
    ],
    pitfalls: [
      { wrong: "Un dénne se ist khènt hòam.", right: "Dénne ìsse khènt hòam.", why: "Dopo dénne il verbo viene subito e il pronome si attacca." },
      { wrong: "Ich klóobe dich nèt.", right: "Ich klóobadar nèt.", why: "klóoban vuole il dativo, come «credere a»: -dar, non -dich." },
    ],
    culture: `
      Frescura raccolse la leggenda alla fine dell'Ottocento: le **Seileghen Baiblen** sono vestite di bianco, cuociono il pane e fanno il bucato vicino alle sorgenti, e aiutano chi è gentile. In cambio, a volte, chiedono di dipanare grandi matasse di filo **senza mai lamentarsi**.
      Una grotta a cupola in Val d'Assa porta ancora il loro nome: **Kèrchle von Seileghen Baiblen**, «la chiesetta delle donnette beate». Vicino c'è il **Tanzerloch**, dove secondo la leggenda danzavano. Nei boschi abitava invece l'uomo selvatico, **dar bille mann**.
    `,
    exercises: [
      { p: "Ora vi racconterò una storiella: Hèmmest ___ au an störjale.", a: ["zéelighach"], h: "zéelan", e: "zéel + ich + ach = zéelighach." },
      { p: "Su queste donnette ci sono le storie: Von disen baiblen ___ de stòrjen.", a: ["sàinta"], e: "sàinta = ci sono." },
      { p: "Ti sento ma non ti credo: Ich hòrradich badar ___ nèt.", a: ["klóobadar"], h: "klóoban", e: "klóoban + dar (a te)." },
      { p: "Arrivò a casa tutta contenta: ist khènt hòam allez ___", a: ["konténte"], e: "konténte = contento, contenta." },
      { p: "Perché la matassa è una prova?", a: ["Perché non bisogna lamentarsi"], c: ["Perché non bisogna lamentarsi", "Perché il filo è d'oro", "Perché bisogna ballare"], e: "Le donnette chiedono di svolgere grandi matasse senza mai lamentarsi.", w: { "Perché il filo è d'oro": "Nella leggenda è un filo comune, ma lunghissimo.", "Perché bisogna ballare": "A ballare, nella leggenda, erano le donnette." } },
    ],
    words: ["baible", "stòrja", "zéelan", "klóoban", "dénne", "konténte", "éngel", "taüvel", "orko", "hòolikh"],
  },
];
