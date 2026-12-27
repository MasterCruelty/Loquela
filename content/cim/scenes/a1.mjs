// Situazioni A1 — cimbro di Luserna.
// I dialoghi riusano le frasi delle fonti (dizionario della scuola di Folgaria-Lavarone-Luserna,
// notiziario del Comune, Istituto Cimbro). Le battute composte a partire da quelle sono segnate.

export default [
  {
    title: "Primo incontro a Luserna",
    place: "In Lusérn, in piazza",
    register: "du, tra giovani",
    intro: `
      Sei a Luserna (**Lusérn**) per un corso estivo. In piazza conosci Anna, una ragazza del paese, e vi presentate.
      Imparerai a salutare, chiedere il nome, la provenienza e l'età. Grammatica: **soin** e **håm**, domande con **-o** (hasto, steasto, khisto).
      Il cimbro non ha una voce sintetica: leggi ad alta voce seguendo la guida alla pronuncia, e ascolta le registrazioni dei corsi del Kulturinstitut Lusérn.
    `,
    goals: [
      "Salutare: I grüazte! Guatn tage!",
      "Chiedere e dire il nome: Bia hoazto? — I hoaz…",
      "Dire da dove vieni: I pin belesch",
      "Chiedere e dire l'età: Biavl djar hasto?",
    ],
    dialogue: [
      { s: "Anna", de: "I grüazte!", it: "Ciao!" },
      { s: "Du", you: true, de: "I grüazte! Bia hoazto?", it: "Ciao! Come ti chiami?" },
      { s: "Anna", de: "I hoaz Anna. Un du?", it: "Mi chiamo Anna. E tu?" },
      { s: "Du", you: true, de: "I hoaz Roberto. Bia steasto?", it: "Mi chiamo Roberto. Come stai?" },
      { s: "Anna", de: "I stea gerècht, vorgèllz gott. Un du, vo bo khisto?", it: "Sto bene, grazie. E tu, da dove vieni?", note: "vo bo = da dove; khisto = vieni tu (da khemmen)." },
      { s: "Du", you: true, de: "I pin belesch.", it: "Sono italiano." },
      { s: "Anna", de: "Biavl djar hasto?", it: "Quanti anni hai?" },
      { s: "Du", you: true, de: "I hån zbuantzkh djar.", it: "Ho vent'anni.", note: "Battuta composta dalle fonti: la grafia di «venti» è da verificare." },
      { s: "Anna", de: "Bar sengaz!", it: "Arrivederci!" },
    ],
    phrases: [
      { de: "I grüazte!", it: "Ciao!" },
      { de: "Bia hoazto? — I hoaz…", it: "Come ti chiami? — Mi chiamo…" },
      { de: "Bia steasto? — I stea gerècht, vorgèllz gott.", it: "Come stai? — Sto bene, grazie." },
      { de: "Vo bo khisto? — I pin belesch.", it: "Da dove vieni? — Sono italiano." },
      { de: "Biavl djar hasto? — I hån … djar.", it: "Quanti anni hai? — Ho … anni." },
      { de: "Bar sengaz!", it: "Arrivederci!" },
    ],
    pitfalls: [
      { wrong: "Pin belesch.", right: "I pin belesch.", why: "In cimbro il pronome soggetto si esprime sempre." },
      { wrong: "Leggere la v di «vorgèllz» come v italiana.", right: "«forgèllz»: v = f.", why: "Come in tedesco, la v cimbra si legge f." },
      { wrong: "Bia hoazt du?", right: "Bia hoazto?", why: "Nelle domande «du» si attacca al verbo: -o." },
    ],
    culture: `
      Luserna (Lusérn, 1.333 m) è l'ultimo paese dove il cimbro si parla ogni giorno e si impara da bambini: al censimento del 2011 lo ha dichiarato come lingua l'84% degli abitanti. Il **Kulturinstitut Lusérn** (Istituto Cimbro) cura la lingua, il dizionario Zimbarbort e corsi online gratuiti dall'A1 al B1.
      Il nome della lingua in cimbro è **zimbrisch** o **di zimbarzung**; l'italiano si dice **belesch**.
    `,
    exercises: [
      { p: "Ciao! I ___ !", a: ["grüazte", "gruazte"], e: "I grüazte!" },
      { p: "Come stai? Bia ___ ?", a: ["steasto"], e: "Bia steasto?" },
      { p: "Sono italiano: I ___ belesch.", a: ["pin"], e: "i pin = io sono." },
      { p: "Quanti anni hai? Biavl djar ___ ?", a: ["hasto"], e: "hasto = hai tu." },
      { p: "Anna dice «Bar sengaz!». Che cosa significa?", a: ["Arrivederci!"], c: ["Arrivederci!", "Buonasera!", "Grazie!"], e: "Bar sengaz = arrivederci.", w: { "Buonasera!": "Sarebbe «Guatn abas!».", "Grazie!": "Sarebbe «Vorgèllz gott!»." } },
    ],
    words: ["i grüazte", "bia hoazto", "i hoaz", "bia steasto", "i stea gerècht", "vorgèllz gott", "vo bo khisto", "belesch", "biavl djar hasto", "bar sengaz"],
  },
  {
    title: "Un invito per la sera",
    place: "In birthaus, a Luserna",
    register: "du, tra amici",
    intro: `
      Al ristorante del paese (**birthaus**) parli con Anna di colori preferiti e la inviti a uscire la sera.
      Imparerai a invitare, accettare e parlare di ciò che ti piace. Grammatica: **modali** (bildo…?), **soin** (iz), **possessivi** (moi, doi), **pitt miar**.
    `,
    goals: [
      "Chiedere e dire il colore preferito",
      "Invitare: Bildo auzkhemmen pitt miar hoint?",
      "Accettare: Ja, gearn!",
      "Ringraziare e salutare la sera",
    ],
    dialogue: [
      { s: "Du", you: true, de: "Guatn abas, Anna!", it: "Buonasera, Anna!" },
      { s: "Anna", de: "Guatn abas! Bia steasto?", it: "Buonasera! Come stai?" },
      { s: "Du", you: true, de: "I stea gerècht. Bela iz doi liabarste varbe?", it: "Sto bene. Qual è il tuo colore preferito?" },
      { s: "Anna", de: "Moi liabarste varbe iz plabe. Un doi?", it: "Il mio colore preferito è il blu. E il tuo?", note: "«Un doi?» = e il tuo? Battuta composta dalle fonti (da verificare)." },
      { s: "Du", you: true, de: "Moi liabarste varbe iz roat.", it: "Il mio colore preferito è il rosso." },
      { s: "Du", you: true, de: "Bildo auzkhemmen pitt miar hoint?", it: "Vuoi uscire con me stasera?", note: "bildo = vuoi tu (bölln); auzkhemmen = uscire; pitt miar = con me; hoint = stasera." },
      { s: "Anna", de: "Ja, gearn!", it: "Sì, volentieri!" },
      { s: "Du", you: true, de: "Vorgèllz gott! Guata nacht!", it: "Grazie! Buonanotte!" },
    ],
    phrases: [
      { de: "Bela iz doi liabarste varbe?", it: "Qual è il tuo colore preferito?" },
      { de: "Moi liabarste varbe iz…", it: "Il mio colore preferito è…" },
      { de: "Bildo auzkhemmen pitt miar hoint?", it: "Vuoi uscire con me stasera?" },
      { de: "Ja, gearn!", it: "Sì, volentieri!" },
      { de: "Guatn abas! / Guata nacht!", it: "Buonasera! / Buonanotte!" },
    ],
    pitfalls: [
      { wrong: "Bildo pitt miar auzkhemmen?", right: "Bildo auzkhemmen pitt miar?", why: "Le fonti mettono l'infinito subito dopo il modale, come in italiano." },
      { wrong: "Pitt mi / pitt miar sono la stessa cosa?", right: "Entrambe compaiono nelle fonti («pitt mi», «pitt miar»).", why: "La differenza tra le due forme è da verificare sulla grammatica di Panieri." },
    ],
    culture: `
      La vita di Luserna ruota intorno a pochi luoghi: la piazza, il **birthaus**, il Centro documentazione e il Kulturinstitut. Nel notiziario del Comune si legge «Lusérn khint a bèrkhstatt boda loavan idee» (Luserna diventa un laboratorio dove corrono le idee).
      Gli auguri di fine anno: **Guate Boinichtn un a guatz naügez djar!**
    `,
    exercises: [
      { p: "Buonasera! Guatn ___ !", a: ["abas"], e: "Guatn abas!" },
      { p: "Il mio colore preferito è il rosso: Moi liabarste varbe iz ___", a: ["roat"], e: "roat = rosso." },
      { p: "Vuoi uscire? ___ auzkhemmen?", a: ["Bildo"], e: "bildo = vuoi tu." },
      { p: "Con me: pitt ___", a: ["miar"], e: "pitt miar." },
      { p: "Sì, volentieri! Ja, ___ !", a: ["gearn"], e: "gearn = volentieri." },
    ],
    words: ["guatn abas", "bela", "liabarste", "varbe", "plabe", "roat", "auzkhemmen", "pitt", "hoint", "gearn"],
  },
];
