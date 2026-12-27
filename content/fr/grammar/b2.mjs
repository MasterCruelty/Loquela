// Grammaire B2.

export default [
  {
    structure: "bien qu'il ait · pour que tu sois · à moins que",
    title: "Congiuntivo passato e congiunzioni",
    text: `
      **Subjonctif passé**: congiuntivo di avoir / être + participio. Esprime un'azione **anteriore** a quella principale.
      - Je suis content que tu **sois venu**. Je regrette qu'il **ait refusé**.

      **Congiunzioni che vogliono il congiuntivo**:
      | congiunzione | significato | esempio |
      | bien que, quoique | sebbene | **Bien qu'**il **soit** tard, je travaille. |
      | pour que, afin que | affinché | Je parle fort **pour que** tu m'**entendes**. |
      | avant que (ne) | prima che | Pars **avant qu'**il (ne) **pleuve**. |
      | à moins que (ne) | a meno che | On sortira, **à moins qu'**il (ne) **fasse** froid. |
      | à condition que, pourvu que | a condizione che | Je viens **à condition que** tu **viennes** aussi. |
      | sans que | senza che | Il est parti **sans que** je le **sache**. |
      | jusqu'à ce que | finché | Attends **jusqu'à ce qu'**il **revienne**. |
      | de peur que (ne) | per paura che | Je me tais **de peur qu'**il (ne) **se fâche**. |

      Il **ne explétif** (ne senza pas) dopo avant que, à moins que, de peur que, craindre que è facoltativo e formale: non nega nulla.

      **Stesso soggetto → preposizione + infinito**: avant **de** partir, pour **comprendre**, sans **dire** un mot, à condition **de** finir.
    `,
    compare: `Molte congiunzioni coincidono con l'italiano (sebbene, affinché, prima che, a meno che + congiuntivo). La novità è il **ne explétif**: è lo stesso «non» che l'italiano mette in «a meno che non piova»: à moins qu'il ne pleuve. E **après que** vuole l'indicativo: après qu'il **est** parti.`,
    examples: [
      ["Bien qu'il ait beaucoup travaillé, il n'a pas eu de promotion.", "Sebbene abbia lavorato molto, non ha avuto una promozione."],
      ["Je te prête ma voiture à condition que tu sois prudent.", "Ti presto la macchina a condizione che tu sia prudente."],
      ["Rentrons avant qu'il ne fasse nuit.", "Rientriamo prima che faccia buio."],
      ["Il a pris la décision sans que personne le sache.", "Ha preso la decisione senza che nessuno lo sapesse."],
      ["Je suis désolé que tu aies attendu si longtemps.", "Mi dispiace che tu abbia aspettato così tanto."],
    ],
    exercises: [
      { p: "Bien qu'il ___ (être) malade, il est venu.", a: ["soit"], e: "bien que + congiuntivo." },
      { p: "Je suis content que tu ___ (réussir) ton examen. (passato)", a: ["aies réussi"], e: "Anteriorità: congiuntivo passato." },
      { p: "Parle lentement pour que je ___ (comprendre).", a: ["comprenne"], e: "pour que + congiuntivo." },
      { p: "Il est parti sans ___ (dire) au revoir. (stesso soggetto)", a: ["dire"], e: "sans + infinito." },
      { p: "On ira à la plage, à moins qu'il ne ___ (pleuvoir).", a: ["pleuve"], e: "à moins que + congiuntivo." },
      { p: "Elle regrette que vous ___ (partir) si tôt. (prima)", a: ["soyez partis", "soyez partie", "soyez parti", "soyez parties"], e: "partir con être: soyez parti(e)(s)." },
      { p: "«Prima di uscire, chiudi le finestre» →", a: ["Avant de sortir, ferme les fenêtres."], c: ["Avant de sortir, ferme les fenêtres.", "Avant que sortir, ferme les fenêtres.", "Avant que tu sortes, ferme les fenêtres."], e: "Stesso soggetto: avant de + infinito.", w: { "Avant que sortir, ferme les fenêtres.": "avant que vuole un verbo coniugato.", "Avant que tu sortes, ferme les fenêtres.": "Grammaticale ma pesante: con lo stesso soggetto si preferisce avant de." } },
    ],
    tags: ["congiuntivo", "frasi"],
  },
  {
    structure: "si j'avais su, je serais venu",
    title: "Condizionale passato e periodo ipotetico irreale",
    text: `
      **Conditionnel passé**: avoir / être al condizionale presente + participio.
      | j'aurais fait | je serais venu(e) |
      | tu aurais fait | tu serais venu(e) |
      | il / elle aurait fait | il serait venu / elle serait venue |
      | nous aurions fait | nous serions venu(e)s |
      | vous auriez fait | vous seriez venu(e)(s) |
      | ils / elles auraient fait | ils seraient venus / elles seraient venues |

      **Periodo ipotetico irreale nel passato**: **si + plus-que-parfait**, **conditionnel passé**.
      - Si j'**avais su**, je **serais venu**. (se l'avessi saputo, sarei venuto)

      **Periodo misto**: si + plus-que-parfait → condizionale presente (conseguenza nel presente):
      - Si j'**avais accepté** ce poste, je **vivrais** à Genève maintenant.

      **Altri usi del conditionnel passé**:
      - rimprovero o rimpianto: Tu **aurais dû** me le dire ! J'**aurais aimé** venir.
      - notizia non confermata nel passato: L'incendie **aurait fait** trois victimes.
    `,
    compare: `Identico all'italiano nella principale («sarei venuto»), ma dopo **si** il francese usa l'**indicativo** (plus-que-parfait), non il congiuntivo: «se l'avessi saputo» → si je l'**avais** su. «Avresti dovuto» → tu **aurais dû**.`,
    examples: [
      ["Si tu m'avais prévenu, je serais venu te chercher.", "Se mi avessi avvisato, sarei venuto a prenderti."],
      ["Si nous étions partis plus tôt, nous n'aurions pas raté le train.", "Se fossimo partiti prima, non avremmo perso il treno."],
      ["Tu aurais dû réserver plus tôt.", "Avresti dovuto prenotare prima."],
      ["J'aurais aimé être musicien.", "Mi sarebbe piaciuto essere musicista."],
      ["Si j'avais étudié le droit, je serais avocat aujourd'hui.", "Se avessi studiato legge, oggi sarei avvocato."],
    ],
    exercises: [
      { p: "Si j'___ (savoir), je ne serais pas venu.", a: ["avais su"], e: "si + plus-que-parfait." },
      { p: "Si tu étais venu, tu ___ (s'amuser).", a: ["te serais amusé", "te serais amusée"], e: "Conditionnel passé, pronominale con être." },
      { p: "Vous ___ (devoir) nous prévenir ! (avreste dovuto)", a: ["auriez dû"], e: "Rimprovero: auriez dû." },
      { p: "Si elle avait pris l'avion, elle ___ (arriver) hier.", a: ["serait arrivée"], e: "arriver con être + accordo." },
      { p: "Si j'avais accepté ce travail, je ___ (vivre) à Paris maintenant.", a: ["vivrais"], e: "Periodo misto: condizionale presente." },
      { p: "Quale frase è corretta?", a: ["Si j'avais eu le temps, je t'aurais appelé."], c: ["Si j'avais eu le temps, je t'aurais appelé.", "Si j'aurais eu le temps, je t'aurais appelé.", "Si j'aie eu le temps, je t'aurais appelé."], e: "si + plus-que-parfait.", w: { "Si j'aurais eu le temps, je t'aurais appelé.": "Mai il condizionale dopo si.", "Si j'aie eu le temps, je t'aurais appelé.": "Dopo si non si usa il congiuntivo." } },
    ],
    tags: ["verbi", "frasi"],
  },
  {
    structure: "il a dit qu'il viendrait · elle m'a demandé si j'avais fini",
    title: "Il discorso indiretto al passato",
    text: `
      Con il verbo introduttivo al **passato**, i tempi si spostano:

      | discorso diretto | indiretto (il a dit que…) |
      | presente: «Je suis malade.» | **imparfait**: il était malade |
      | passé composé: «J'ai fini.» | **plus-que-parfait**: il avait fini |
      | futuro: «Je viendrai.» | **conditionnel présent**: il viendrait |
      | futur antérieur: «J'aurai fini.» | **conditionnel passé**: il aurait fini |
      | imparfait, plus-que-parfait, conditionnel | non cambiano |
      | imperativo: «Pars !» | **de + infinito**: il m'a dit de partir |

      **Indicatori di tempo**: aujourd'hui → **ce jour-là**; hier → **la veille**; demain → **le lendemain**; la semaine prochaine → **la semaine suivante**; il y a deux jours → **deux jours plus tôt**; maintenant → **à ce moment-là**; ici → **là**.

      **Verbi introduttivi precisi**: affirmer, expliquer, annoncer, avouer, prétendre, répondre, ajouter, insister, se plaindre, promettre, conseiller de, ordonner de, supplier de.
    `,
    compare: `Come in italiano, con il futuro nel passato al **condizionale presente** (il a dit qu'il **viendrait**, non «serait venu»). E l'ordine riportato resta **de + infinito**: il m'a dit **de** partir (niente congiuntivo, a differenza dello spagnolo).`,
    examples: [
      ["Elle m'a dit qu'elle était fatiguée.", "Mi ha detto che era stanca."],
      ["Il a annoncé qu'il quitterait l'entreprise.", "Ha annunciato che avrebbe lasciato l'azienda."],
      ["Ils m'ont expliqué qu'ils avaient raté le train.", "Mi hanno spiegato che avevano perso il treno."],
      ["Le médecin m'a conseillé de me reposer.", "Il medico mi ha consigliato di riposarmi."],
      ["Il m'a demandé si je serais libre le lendemain.", "Mi ha chiesto se sarei stato libero il giorno dopo."],
    ],
    exercises: [
      { p: "«J'ai faim.» → Il a dit qu'il ___ faim.", a: ["avait"], e: "Presente → imparfait." },
      { p: "«J'ai perdu mes clés.» → Elle a dit qu'elle ___ ses clés.", a: ["avait perdu"], e: "Passé composé → plus-que-parfait." },
      { p: "«Je te rappellerai.» → Il a promis qu'il me ___ .", a: ["rappellerait"], e: "Futuro → condizionale." },
      { p: "«Viens demain !» → Il m'a dit ___ venir le lendemain.", a: ["de"], e: "Imperativo → de + infinito." },
      { p: "«demain» nel discorso indiretto al passato diventa…", a: ["le lendemain"], c: ["le lendemain", "la veille", "demain"], e: "demain → le lendemain.", w: { "la veille": "È «il giorno prima» (hier).", demain: "Nel racconto al passato non si usa." } },
      { p: "«Qu'est-ce que tu fais ?» → Elle m'a demandé ___ je faisais.", a: ["ce que"], e: "qu'est-ce que → ce que." },
    ],
    tags: ["frasi"],
  },
  {
    structure: "la loi a été votée · ça se vend bien · on m'a volé",
    title: "La forma passiva",
    text: `
      **Passivo con être**: **être** (al tempo voluto) + **participio** (concordato con il soggetto) + **par** + agente.
      - Le musée **a été construit** en 1900. La loi **sera votée par** le Parlement.
      - Con verbi di stato o sentimento l'agente è introdotto da **de**: Il est **aimé de** tous. La ville est **entourée de** montagnes.

      Il tempo è quello di **être**: est construit (presente), a été construit (passé composé), était construit, sera construit…

      **Alternative molto usate nel parlato**:
      - **on** + forma attiva: **On** m'a volé mon portefeuille (mi hanno rubato il portafoglio). **On** parle français ici.
      - **se** + verbo (passivo pronominale), per usi generali: Ce vin **se boit** frais (si beve fresco). Ça **se dit**, ça ne **se fait** pas.
      - **se faire** + infinito (azione subita): Il **s'est fait voler** son vélo. Je **me suis fait couper** les cheveux.

      **Attenzione**: i verbi con complemento indiretto (téléphoner à, répondre à) non hanno il passivo: si usa **on**: On m'a répondu.
    `,
    compare: `Il passivo con être è come in italiano, ma il francese non ha il passivo con «venire» né il «si passivante» così diffuso: «si parla francese» → **on** parle français; «è stato rubato» spesso diventa **on a volé** o **il s'est fait voler**.`,
    examples: [
      ["La tour Eiffel a été construite pour l'Exposition universelle.", "La Torre Eiffel è stata costruita per l'Esposizione universale."],
      ["Les résultats seront publiés lundi.", "I risultati saranno pubblicati lunedì."],
      ["On m'a volé mon portefeuille dans le métro.", "Mi hanno rubato il portafoglio in metro."],
      ["Ce plat se mange chaud.", "Questo piatto si mangia caldo."],
      ["Elle s'est fait opérer du genou.", "Si è fatta operare al ginocchio."],
    ],
    exercises: [
      { p: "Le pont ___ (construire) en 1890. (passé composé passivo)", a: ["a été construit"], e: "avoir été + participio." },
      { p: "Les lettres seront ___ (envoyer) demain.", a: ["envoyées"], e: "Accordo con lettres (f pl)." },
      { p: "Le directeur est respecté ___ tous ses collaborateurs.", a: ["de", "par"], e: "Con i sentimenti spesso de." },
      { p: "Mi hanno rubato la bici: ___ m'a volé mon vélo.", a: ["On"], e: "on + attivo." },
      { p: "Questo vino si beve fresco: Ce vin ___ boit frais.", a: ["se"], e: "Passivo pronominale." },
      { p: "Mi sono fatto tagliare i capelli: Je me suis fait ___ les cheveux.", a: ["couper"], e: "se faire + infinito." },
    ],
    tags: ["verbi"],
  },
  {
    structure: "c'est … qui / que · ce qui …, c'est",
    title: "La messa in rilievo",
    text: `
      Il francese parlato mette in rilievo con strutture fisse più che con l'intonazione:

      **C'est … qui / que**:
      - soggetto → **c'est … qui**: **C'est** Marie **qui** a appelé. (è stata Marie a chiamare)
      - altro elemento → **c'est … que**: **C'est** à Lyon **que** je l'ai rencontré. **C'est** demain **qu'**il arrive.
      - con un pronome si usa il tonico: **C'est moi qui** paie. (il verbo concorda: c'est nous qui **sommes**)

      **Ce qui / ce que …, c'est**:
      - **Ce qui** me plaît, **c'est** le calme. **Ce que** je veux, **c'est** dormir.
      - **Ce dont** j'ai besoin, **c'est** de vacances.

      **Dislocazione** (molto frequente nel parlato): si anticipa o si posticipa il tema e lo si riprende con un pronome:
      - **Moi, je** pense que… **Ce film, je l'**ai adoré. **Il est sympa, ton frère.**
      - **Le fromage, j'en** mange tous les jours. **À Paris, j'y** vais souvent.
    `,
    compare: `«È stato Marco a dirmelo» → **c'est Marc qui** me l'a dit (non «à me le dire»). La dislocazione esiste anche in italiano parlato («il film l'ho visto»), ma in francese è ancora più frequente: «Moi, je…» all'inizio di una frase non è enfasi eccessiva, è normale.`,
    examples: [
      ["C'est moi qui ai réservé la table.", "Sono stato io a prenotare il tavolo."],
      ["C'est en Italie qu'on mange les meilleures pâtes.", "È in Italia che si mangia la pasta migliore."],
      ["Ce qui m'énerve, c'est son retard permanent.", "Quello che mi irrita è il suo continuo ritardo."],
      ["Ce livre, je l'ai lu trois fois.", "Questo libro l'ho letto tre volte."],
      ["Elle est géniale, ta sœur !", "È fantastica, tua sorella!"],
    ],
    exercises: [
      { p: "C'est Paul ___ a cassé le vase.", a: ["qui"], e: "Soggetto: c'est … qui." },
      { p: "C'est demain ___ je pars.", a: ["que"], e: "Altro elemento: c'est … que." },
      { p: "C'est nous qui ___ (être) responsables.", a: ["sommes"], e: "Il verbo concorda con nous." },
      { p: "___ me fait peur, c'est l'avion.", a: ["Ce qui"], e: "Soggetto: ce qui." },
      { p: "Ce film, je ___ ai adoré.", a: ["l'"], e: "Ripresa pronominale." },
      { p: "«Sono stata io a chiamarti» →", a: ["C'est moi qui t'ai appelé."], c: ["C'est moi qui t'ai appelé.", "C'est moi que t'ai appelé.", "C'est je qui t'ai appelé."], e: "Soggetto: c'est moi qui + verbo alla 1ª persona.", w: { "C'est moi que t'ai appelé.": "Per il soggetto serve qui.", "C'est je qui t'ai appelé.": "Dopo c'est si usa il pronome tonico moi." } },
    ],
    tags: ["frasi", "stile"],
  },
  {
    structure: "quand j'aurai fini · dès que tu seras arrivé",
    title: "Il futuro anteriore",
    text: `
      **Futur antérieur**: avoir / être al **futuro** + participio.
      | j'aurai fini | je serai parti(e) |
      | tu auras fini | tu seras parti(e) |
      | il / elle aura fini | il sera parti / elle sera partie |
      | nous aurons fini | nous serons parti(e)s |
      | vous aurez fini | vous serez parti(e)(s) |
      | ils / elles auront fini | ils seront partis / elles seront parties |

      **Usi**:
      - azione futura **anteriore** a un'altra futura, soprattutto dopo **quand, dès que, lorsque, aussitôt que, une fois que**:
        **Quand** j'**aurai fini**, je t'appellerai. **Dès que** tu **seras arrivé**, envoie-moi un message.
      - azione compiuta **entro** un momento futuro: À dix heures, j'**aurai terminé**.
      - **supposizione** su un fatto passato: Il n'est pas là ; il **aura raté** son train (avrà perso il treno).
    `,
    compare: `Identico all'italiano («quando avrò finito ti chiamerò», «avrà perso il treno»). Il francese però è più rigoroso: dove l'italiano parlato direbbe «quando finisco ti chiamo», il francese scritto vuole il futuro anteriore.`,
    examples: [
      ["Quand tu auras lu ce livre, prête-le-moi.", "Quando avrai letto questo libro, prestamelo."],
      ["Dès que nous serons arrivés, nous vous appellerons.", "Appena saremo arrivati, vi chiameremo."],
      ["D'ici juin, j'aurai terminé ma thèse.", "Entro giugno avrò finito la mia tesi."],
      ["Elle ne répond pas ; elle aura oublié son téléphone.", "Non risponde; avrà dimenticato il telefono."],
    ],
    exercises: [
      { p: "Quand j'___ (finir) ce travail, je partirai en vacances.", a: ["aurai fini"], e: "Anteriorità nel futuro." },
      { p: "Dès qu'il ___ (arriver), nous dînerons.", a: ["sera arrivé"], e: "arriver con être." },
      { p: "À minuit, nous ___ (rentrer). (saremo rientrati)", a: ["serons rentrés", "serons rentrées"], e: "rentrer con être." },
      { p: "Il est en retard ; il ___ (manquer) son bus. (supposizione)", a: ["aura manqué"], e: "Futuro anteriore di probabilità." },
      { p: "Une fois que vous ___ (lire) le contrat, signez-le.", a: ["aurez lu"], e: "une fois que + futuro anteriore." },
    ],
    tags: ["verbi", "futuro"],
  },
  {
    structure: "il fut · ils allèrent · elle prit",
    title: "Il passé simple (riconoscerlo)",
    text: `
      Il **passé simple** è il passato della **lingua scritta**: romanzi, racconti, libri di storia, articoli. Nel parlato è sostituito dal passé composé. Basta saperlo **riconoscere**, soprattutto alla 3ª persona.

      | tipo | verbi | il / elle | ils / elles |
      | -a | tutti i verbi in -er | parl**a**, all**a** | parl**èrent**, all**èrent** |
      | -i | -ir, -re, alcuni irregolari | fin**it**, prit, fit, dit, mit, vit | fin**irent**, prirent, firent |
      | -u | molti irregolari | fut, eut, put, voulut, sut, dut, lut, connut | furent, eurent, purent |
      | -in | venir, tenir | vint, tint | vinrent, tinrent |

      Forme da riconoscere: être → **il fut**, avoir → **il eut**, faire → **il fit**, naître → **il naquit**, mourir → **il mourut**, vivre → **il vécut**, voir → **il vit** (= vide, non «vive»!).

      **Passé simple / imparfait** nel racconto scritto funzionano come passato remoto / imperfetto in italiano: Il **faisait** nuit quand il **entra** dans la maison.
    `,
    compare: `Corrisponde esattamente al **passato remoto** italiano scritto (fu, ebbe, fece, nacque). La differenza è d'uso: in italiano il passato remoto si sente ancora nel parlato del sud; in francese parlato **mai**. Non usarlo in una conversazione: suonerebbe letterario o comico.`,
    examples: [
      ["Victor Hugo naquit à Besançon en 1802.", "Victor Hugo nacque a Besançon nel 1802."],
      ["Il ouvrit la porte et sortit sans un mot.", "Aprì la porta e uscì senza una parola."],
      ["Ce fut une longue nuit.", "Fu una lunga notte."],
      ["Les soldats arrivèrent à l'aube.", "I soldati arrivarono all'alba."],
      ["Elle eut peur et partit en courant.", "Ebbe paura e se ne andò di corsa."],
    ],
    exercises: [
      { p: "«Il fut» è il passé simple di…", a: ["être"], c: ["être", "faire", "fuir"], e: "être → il fut.", w: { faire: "faire → il fit.", fuir: "fuir → il fuit (identico al presente)." } },
      { p: "«Ils allèrent» corrisponde all'italiano…", a: ["andarono"], c: ["andarono", "andavano", "sono andati"], e: "Passé simple = passato remoto.", w: { andavano: "Sarebbe l'imparfait: ils allaient.", "sono andati": "Sarebbe il passé composé: ils sont allés." } },
      { p: "Passé simple di «prendre» (il):", a: ["prit"], e: "il prit." },
      { p: "Passé simple di «avoir» (il):", a: ["eut"], e: "il eut." },
      { p: "«Il vit la mer» significa…", a: ["Vide il mare"], c: ["Vide il mare", "Vive il mare", "Visse al mare"], e: "vit = passé simple di voir.", w: { "Vive il mare": "vit è anche il presente di vivre, ma con «la mer» come oggetto il senso è vedere.", "Visse al mare": "Sarebbe «il vécut au bord de la mer»." } },
      { p: "In una conversazione al bar, per «ieri andai» dici…", a: ["Hier, je suis allé"], c: ["Hier, je suis allé", "Hier, j'allai", "Hier, j'allais"], e: "Nel parlato: passé composé.", w: { "Hier, j'allai": "Il passé simple non si usa nel parlato.", "Hier, j'allais": "È l'imparfait: andavo." } },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "les fleurs que j'ai achetées",
    title: "L'accordo del participio passato con avoir",
    text: `
      Con **avoir** il participio **non concorda con il soggetto**, ma **concorda con il complemento oggetto diretto (COD) se questo viene prima** del verbo.

      | caso | esempio |
      | COD dopo il verbo: nessun accordo | J'ai acheté **des fleurs**. |
      | COD pronome prima | Les fleurs ? Je **les** ai acheté**es**. |
      | COD relativo que | Les fleurs **que** j'ai acheté**es**. |
      | COD in una domanda con quel | **Quelles fleurs** as-tu acheté**es** ? |

      **Mai accordo**:
      - con **en**: Des fleurs ? J'**en** ai acheté.
      - con il complemento **indiretto**: Je **leur** ai parlé.
      - con i verbi impersonali: Les chaleurs qu'il a **fait**.

      **Pronominali**: concordano con il soggetto quando il pronome è COD (Elle s'est lavé**e**), **non** quando è COI o quando c'è un COD dopo: Elle s'est lavé **les mains**. Ils se sont **parlé** (parler à).

      Il francese parlato sente l'accordo solo se il participio finisce per consonante: prise, faite, écrite, mise, ouverte.
    `,
    compare: `In italiano l'accordo con il pronome è obbligatorio («le ho comprate»), mentre con «che» è facoltativo e oggi raro («le rose che ho comprato»). In francese l'accordo con **que** è **obbligatorio**: la lettre **que** j'ai écrit**e**. È uno dei punti più controllati negli esami.`,
    examples: [
      ["La voiture que j'ai achetée est rouge.", "La macchina che ho comprato è rossa."],
      ["Ces photos, je les ai prises à Rome.", "Queste foto le ho fatte a Roma."],
      ["Quelles villes avez-vous visitées ?", "Quali città avete visitato?"],
      ["Des cerises ? J'en ai mangé trop.", "Ciliegie? Ne ho mangiate troppe."],
      ["Elles se sont téléphoné hier.", "Si sono telefonate ieri."],
    ],
    exercises: [
      { p: "La porte ? Je l'ai ___ (ouvrir).", a: ["ouverte"], e: "COD la prima del verbo: ouverte." },
      { p: "Les lettres que tu as ___ (écrire).", a: ["écrites"], e: "que = les lettres (f pl)." },
      { p: "J'ai ___ (prendre) des photos.", a: ["pris"], e: "COD dopo: nessun accordo." },
      { p: "Des pommes ? J'en ai ___ (acheter) deux kilos.", a: ["acheté"], e: "Con en non si accorda." },
      { p: "Elle s'est ___ (laver) les cheveux.", a: ["lavé"], e: "COD les cheveux dopo il verbo: nessun accordo." },
      { p: "Quelles chansons as-tu ___ (choisir) ?", a: ["choisies"], e: "Domanda con quel: il COD precede." },
    ],
    tags: ["verbi"],
  },
  {
    structure: "bien que · alors que · puisque · si bien que",
    title: "I connettivi logici: concessione, causa, conseguenza",
    text: `
      | relazione | + indicativo | + congiuntivo | + nome / infinito |
      | **concessione** | même si, alors que, tandis que | bien que, quoique | malgré, en dépit de; avoir beau + inf. |
      | **opposizione** | alors que, tandis que, au lieu que | — | au lieu de + inf. |
      | **causa** | parce que, puisque, comme, étant donné que, vu que | — | à cause de (negativo), grâce à (positivo), en raison de |
      | **conseguenza** | si bien que, de sorte que, donc, c'est pourquoi, par conséquent | — | — |
      | **scopo** | — | pour que, afin que, de sorte que | pour, afin de |

      **Avoir beau** + infinito = avere un bel… / per quanto: J'**ai beau** chercher, je ne trouve pas (per quanto cerchi, non trovo).

      **Puisque** introduce una causa nota a entrambi (visto che); **comme** va sempre all'inizio della frase; **car** solo nello scritto e mai all'inizio.

      **De sorte que** + indicativo = conseguenza (cosicché); + congiuntivo = scopo (in modo che).
    `,
    compare: `**Malgré que** si sente nel parlato ma è considerato scorretto: usa **bien que**. E **grâce à** si usa solo per cause positive («grazie a»), **à cause de** per quelle negative: «a causa del traffico» → **à cause des** embouteillages.`,
    examples: [
      ["Même s'il pleut, on fera la randonnée.", "Anche se piove, faremo l'escursione."],
      ["Il travaille tard alors que ses collègues sont déjà partis.", "Lavora fino a tardi mentre i colleghi sono già andati via."],
      ["Puisque tu es là, aide-moi à porter les cartons.", "Visto che ci sei, aiutami a portare gli scatoloni."],
      ["Il a raté le train, si bien qu'il est arrivé en retard.", "Ha perso il treno, cosicché è arrivato in ritardo."],
      ["J'ai beau lui expliquer, il ne comprend pas.", "Per quanto glielo spieghi, non capisce."],
    ],
    exercises: [
      { p: "___ qu'il soit fatigué, il continue. (sebbene)", a: ["Bien"], e: "bien que + congiuntivo." },
      { p: "Même s'il ___ (faire) froid, je sortirai.", a: ["fait"], e: "même si + indicativo." },
      { p: "___ la pluie, nous sommes sortis. (nonostante)", a: ["Malgré"], e: "malgré + nome." },
      { p: "Le match a été annulé ___ la neige. (a causa di)", a: ["à cause de"], e: "Causa negativa: à cause de." },
      { p: "J'ai réussi ___ tes conseils. (grazie a)", a: ["grâce à"], e: "Causa positiva: grâce à." },
      { p: "J'ai ___ essayer, ça ne marche pas. (per quanto ci provi)", a: ["beau"], e: "avoir beau + infinito." },
      { p: "Quale frase è corretta?", a: ["Bien qu'il pleuve, on sort."], c: ["Bien qu'il pleuve, on sort.", "Malgré qu'il pleuve, on sort.", "Bien qu'il pleut, on sort."], e: "bien que + congiuntivo.", w: { "Malgré qu'il pleuve, on sort.": "malgré que è considerato scorretto.", "Bien qu'il pleut, on sort.": "Dopo bien que ci vuole il congiuntivo." } },
    ],
    tags: ["frasi", "connettivi"],
  },
  {
    structure: "Madame, Monsieur · Veuillez agréer…",
    title: "Il registro formale: la lettera e l'email",
    text: `
      **Apertura**: **Madame, Monsieur,** (destinatario sconosciuto) · **Madame la Directrice,** · **Cher Monsieur,** (se lo conosci). Dopo la formula si va a capo e si comincia con la maiuscola.

      **Introdurre l'oggetto**:
      - Je me permets de vous écrire au sujet de… / suite à notre conversation…
      - Je vous écris afin de… / Par la présente, je souhaite…

      **Chiedere con cortesia**:
      - Je vous serais reconnaissant(e) de bien vouloir + infinito (le sarei grato se volesse…)
      - Pourriez-vous… ? / Auriez-vous l'amabilité de… ?
      - Je vous prie de trouver ci-joint… (in allegato le invio…)

      **Chiusura** (la formula è lunga e fissa!):
      - Dans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.
      - Più breve e moderna (email): **Cordialement,** · **Bien cordialement,** · **Bien à vous,**

      **Stile**: frasi nominali (la réception de votre courrier), condizionale di cortesia, niente abbreviazioni, **vous** sempre.
    `,
    compare: `La chiusura francese è molto più lunga e cerimoniosa di «Distinti saluti»: «Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées» è normale in una lettera ufficiale. In un'email professionale basta **Cordialement**.`,
    examples: [
      ["Madame, Monsieur, je me permets de vous écrire au sujet de ma facture du mois de mars.", "Gentili signori, mi permetto di scrivervi in merito alla mia fattura di marzo."],
      ["Je vous serais reconnaissant de bien vouloir me rembourser la somme de cinquante euros.", "Vi sarei grato se voleste rimborsarmi la somma di cinquanta euro."],
      ["Vous trouverez ci-joint mon curriculum vitae.", "In allegato trovate il mio curriculum."],
      ["Dans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées.", "In attesa di una vostra risposta, porgo distinti saluti."],
      ["Bien cordialement, Roberto Rossi", "Cordiali saluti, Roberto Rossi"],
    ],
    exercises: [
      { p: "Apertura per un destinatario sconosciuto: Madame, ___ ,", a: ["Monsieur"], e: "Madame, Monsieur," },
      { p: "Je vous serais ___ de bien vouloir me répondre. (grato)", a: ["reconnaissant", "reconnaissante"], e: "Je vous serais reconnaissant de…" },
      { p: "In allegato: ___", a: ["ci-joint"], e: "ci-joint." },
      { p: "Chiusura breve di un'email professionale: ___ ,", a: ["Cordialement"], e: "Cordialement." },
      { p: "«Je me permets de vous écrire au sujet de…» significa…", a: ["Mi permetto di scriverle in merito a…"], c: ["Mi permetto di scriverle in merito a…", "Le permetto di scrivermi…", "Le scrivo sul soggetto…"], e: "Formula d'apertura formale.", w: { "Le permetto di scrivermi…": "Il senso è il contrario.", "Le scrivo sul soggetto…": "au sujet de = a proposito di, in merito a." } },
    ],
    tags: ["registro", "scrittura"],
  },
  {
    structure: "ne explétif · ne … guère · omission du pas",
    title: "Registri: il francese parlato e il francese scritto",
    text: `
      Il francese ha una distanza forte tra **scritto curato** e **parlato quotidiano**. Saperla riconoscere è un segno di livello B2.

      | parlato | scritto / formale |
      | **on** = noi: On y va. | **nous** allons… |
      | negazione senza ne: Je sais **pas**. C'est **pas** grave. | Je **ne** sais **pas**. |
      | domanda con intonazione: Tu viens ? | inversione: Viens-tu ? Venez-vous ? |
      | **ça**: Ça va, ça marche. | **cela** |
      | dislocazione: Moi, je trouve que… | Je trouve que… |
      | **y'a** (il y a), **chais pas** (je ne sais pas), **t'as** (tu as) | forme complete |
      | lessico familiare: bosser, boulot, bagnole, fric, mec, nana, truc | travailler, travail, voiture, argent, homme, femme, chose |

      **Strutture solo scritte o formali**:
      - **ne** da solo con pouvoir, savoir, oser, cesser: Je **ne** saurais vous dire (non saprei dirle).
      - **ne… guère** = quasi non: Il **ne** parle **guère** (parla poco).
      - **ne explétif**: avant qu'il **ne** parte, je crains qu'il **ne** soit malade.
      - inversione dopo **peut-être, aussi, sans doute** a inizio frase: **Peut-être est-il** malade.

      **Verlan** (gergo giovanile che inverte le sillabe): **meuf** (femme), **relou** (lourd = pesante), **chelou** (louche = strano), **ouf** (fou).
    `,
    compare: `Anche l'italiano ha registri, ma in francese la distanza è maggiore: un francese che scrive «on» per «nous» in una lettera formale fa un errore di registro, mentre all'orale «nous allons» suona rigido. Impara a capire il parlato, e a scrivere nel registro alto.`,
    examples: [
      ["Chais pas, y'a pas de bus ce soir ?", "Non so, non c'è l'autobus stasera? (parlato)"],
      ["Je ne sais pas s'il y a un bus ce soir.", "Non so se c'è un autobus stasera. (standard)"],
      ["Il a perdu son boulot et il a plus de fric.", "Ha perso il lavoro e non ha più soldi. (familiare)"],
      ["Je ne saurais vous dire à quelle heure il arrivera.", "Non saprei dirle a che ora arriverà. (formale)"],
      ["Peut-être a-t-il oublié notre rendez-vous.", "Forse ha dimenticato il nostro appuntamento. (scritto)"],
    ],
    exercises: [
      { p: "«C'est pas grave» in registro standard: ___ grave.", a: ["Ce n'est pas"], e: "Si aggiunge ne: ce n'est pas grave." },
      { p: "«Bosser» in registro standard:", a: ["travailler"], c: ["travailler", "boxer", "boire"], e: "bosser = travailler (familiare).", w: { boxer: "Non c'entra.", boire: "Non c'entra." } },
      { p: "«Il ne parle guère» significa…", a: ["Parla pochissimo"], c: ["Parla pochissimo", "Non parla mai di guerra", "Parla troppo"], e: "ne… guère = quasi non.", w: { "Non parla mai di guerra": "guère non ha nulla a che vedere con guerre.", "Parla troppo": "Il contrario." } },
      { p: "In una lettera formale, «on y va demain» diventa: Nous y ___ demain.", a: ["allons", "irons"], e: "Registro scritto: nous." },
      { p: "In verlan, «meuf» significa…", a: ["femme"], c: ["femme", "œuf", "fou"], e: "meuf = femme (verlan).", w: { œuf: "Non c'entra.", fou: "fou in verlan è «ouf»." } },
    ],
    tags: ["registro"],
  },
  {
    structure: "septante · s'il vous plaît (Belgique) · char (Québec)",
    title: "Varietà del francese: Belgio, Svizzera, Québec, Africa",
    text: `
      Il francese è parlato da oltre **320 milioni** di persone in cinque continenti. Lo standard è quello di Francia, ma ogni varietà ha la sua pronuncia e il suo lessico.

      **Belgio e Svizzera**
      - numeri: **septante** (70), **nonante** (90); in Svizzera anche **huitante** (80);
      - pasti: **déjeuner** (colazione), **dîner** (pranzo), **souper** (cena);
      - Belgio: **s'il vous plaît** per «ecco a lei» quando si porge qualcosa; **une fois** come riempitivo; **le GSM** (il cellulare); **savoir** per «potere» (je ne sais pas venir = non posso venire);
      - Svizzera: **le natel** (cellulare), **la panosse** (lo straccio), **ça joue** (va bene).

      **Québec**
      - **tu** molto più usato; **icitte** (ici), **pantoute** (pas du tout);
      - lessico: **char** (macchina), **blonde / chum** (fidanzata / fidanzato o amico), **magasiner** (fare shopping), **bienvenue** (prego, in risposta a merci), **déjeuner, dîner, souper** come in Belgio;
      - i quebecchesi evitano gli anglicismi più dei francesi: **courriel** (email), **fin de semaine** (week-end), **stationnement** (parking).

      **Africa francofona**: il francese è lingua ufficiale o veicolare in oltre 20 paesi; espressioni come **essencerie** (stazione di servizio, Senegal), **deuxième bureau** (amante), **ambiancer** (fare festa).
    `,
    compare: `Come per lo spagnolo, tutte le varietà sono corrette. In Francia «week-end», «email», «parking» sono normali; in Québec si preferiscono **fin de semaine**, **courriel**, **stationnement**. E attenzione ai pasti: in Belgio e in Québec «dîner» è il **pranzo**!`,
    examples: [
      ["Ça coûte septante-cinq euros.", "Costa settantacinque euro. (Belgio, Svizzera)"],
      ["On se voit pour le dîner à midi ?", "Ci vediamo per pranzo a mezzogiorno? (Belgio, Québec)"],
      ["J'ai parqué mon char dans le stationnement.", "Ho parcheggiato la macchina nel parcheggio. (Québec)"],
      ["Je vais magasiner en fin de semaine.", "Vado a fare shopping nel fine settimana. (Québec)"],
      ["—Merci ! —Bienvenue !", "—Grazie! —Prego! (Québec)"],
    ],
    exercises: [
      { p: "In Belgio, «90» si dice…", a: ["nonante"], c: ["nonante", "quatre-vingt-dix", "neuvante"], e: "nonante.", w: { "quatre-vingt-dix": "È la forma di Francia.", neuvante: "Non esiste." } },
      { p: "In Québec, «la macchina» si dice familiarmente…", a: ["le char"], c: ["le char", "la bagnole", "le natel"], e: "char (Québec).", w: { "la bagnole": "È l'argot di Francia.", "le natel": "È il cellulare in Svizzera." } },
      { p: "In Belgio, «le dîner» è…", a: ["il pranzo"], c: ["il pranzo", "la cena", "la colazione"], e: "Belgio e Québec: déjeuner (colazione), dîner (pranzo), souper (cena).", w: { "la cena": "In Francia sì, in Belgio no.", "la colazione": "Sarebbe le déjeuner." } },
      { p: "In Québec, l'email si chiama…", a: ["un courriel"], e: "courriel (courrier électronique)." },
      { p: "In Québec, a «Merci» si risponde spesso: ___ !", a: ["Bienvenue"], e: "Bienvenue = prego (calco dall'inglese «you're welcome»)." },
    ],
    tags: ["varietà", "lessico"],
  },
];
