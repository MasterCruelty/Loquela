// Grammaire A2.

export default [
  {
    structure: "j'ai mangé · j'ai fini · j'ai pris",
    title: "Il passé composé con avoir",
    text: `
      Il **passé composé** è il passato del parlato: corrisponde al passato prossimo **e** al passato remoto italiani. Si forma con **avoir** (o être) al presente + **participio passato**.

      | persona | avoir | + participio |
      | j' | ai | parlé |
      | tu | as | fini |
      | il / elle / on | a | vendu |
      | nous | avons | pris |
      | vous | avez | fait |
      | ils / elles | ont | vu |

      **Participio passato**:
      - -er → **-é**: parler → parlé, manger → mangé
      - -ir (2° gruppo) → **-i**: finir → fini, choisir → choisi
      - -re → **-u**: vendre → vendu, attendre → attendu
      - irregolari frequenti: avoir → **eu**, être → **été**, faire → **fait**, dire → **dit**, prendre → **pris**, mettre → **mis**, voir → **vu**, boire → **bu**, lire → **lu**, pouvoir → **pu**, vouloir → **voulu**, devoir → **dû**, savoir → **su**, écrire → **écrit**, ouvrir → **ouvert**, recevoir → **reçu**, connaître → **connu**, vivre → **vécu**.

      **Negazione**: intorno ad avoir → Je **n'**ai **pas** compris.
      **Avverbi brevi** tra avoir e participio: J'ai **bien** dormi. Tu as **déjà** mangé ?
    `,
    compare: `«Sono stato» → **j'ai été** (avoir!): être forma il passé composé con avoir. In generale avoir è più frequente che in italiano: «è piaciuto» → ça **a** plu, «sono corso» → j'**ai** couru. E il passé composé copre anche il nostro passato remoto parlato del sud: «ieri andai» → hier je **suis allé**.`,
    examples: [
      ["Hier, j'ai visité le musée Rodin.", "Ieri ho visitato il museo Rodin."],
      ["Tu as fini ton travail ?", "Hai finito il tuo lavoro?"],
      ["Nous avons pris le train de huit heures.", "Abbiamo preso il treno delle otto."],
      ["J'ai été malade la semaine dernière.", "Sono stato malato la settimana scorsa."],
      ["Je n'ai pas bien dormi.", "Non ho dormito bene."],
    ],
    exercises: [
      { p: "J'___ (manger) une crêpe.", a: ["ai mangé"], e: "avoir + participio in -é." },
      { p: "Nous ___ (finir) à six heures.", a: ["avons fini"], e: "finir → fini." },
      { p: "Ils ___ (prendre) un taxi.", a: ["ont pris"], e: "prendre → pris." },
      { p: "Tu ___ (faire) les courses ?", a: ["as fait"], e: "faire → fait." },
      { p: "Sono stato a Parigi: J'___ à Paris.", a: ["ai été"], h: "être con avoir", e: "être → j'ai été." },
      { p: "Je n'___ pas ___ (comprendre).", a: ["ai compris"], e: "Negazione intorno ad avoir: je n'ai pas compris." },
      { p: "Participio di «voir»:", a: ["vu"], c: ["vu", "voi", "vis"], e: "voir → vu.", w: { voi: "Non esiste.", vis: "È il passé simple (je vis) o il presente di vivre." } },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "je suis allé(e) · elle est partie · ils se sont levés",
    title: "Il passé composé con être e l'accordo",
    text: `
      Usano **être** come ausiliare:
      1. **circa 15 verbi di movimento e cambiamento** (e i loro composti): aller, venir (devenir, revenir), arriver, partir, entrer (rentrer), sortir, monter, descendre, naître, mourir, rester, tomber, retourner, passer.
      2. **tutti i verbi pronominali**: se lever, s'appeler, se promener.

      **Con être il participio concorda con il soggetto** (come in italiano):
      | je suis allé(e) | nous sommes allé(e)s |
      | tu es allé(e) | vous êtes allé(e)(s) |
      | il est allé / elle est allée | ils sont allés / elles sont allées |

      **Trucco per ricordarli**: immagina una casa: si **arriva**, si **entra**, si **monta** le scale, si **resta**, si **scende**, si **esce**, si **parte**, si **cade**… e la vita: si **nasce**, si **muore**.

      **Attenzione**: monter, descendre, sortir, passer, rentrer con un **oggetto diretto** usano avoir: J'**ai** monté les valises. Elle **a** sorti le chien.
    `,
    compare: `La lista dei verbi con essere è **molto più corta** che in italiano: «sono stato» → j'**ai** été, «è piaciuto» → ça **a** plu, «sono vissuto» → j'**ai** vécu, «è costato» → ça **a** coûté. Ma l'accordo con être funziona come in italiano: elle est partie = è partita.`,
    examples: [
      ["Elle est partie en vacances.", "È partita in vacanza."],
      ["Nous sommes arrivés en retard.", "Siamo arrivati in ritardo."],
      ["Je suis né à Milan en 1985.", "Sono nato a Milano nel 1985."],
      ["Ils se sont rencontrés à Paris.", "Si sono conosciuti a Parigi."],
      ["J'ai monté les valises au troisième étage.", "Ho portato su le valigie al terzo piano."],
    ],
    exercises: [
      { p: "Elle ___ (aller) au cinéma.", a: ["est allée"], e: "aller + être; accordo al femminile." },
      { p: "Nous ___ (rester) à la maison.", a: ["sommes restés", "sommes restées"], e: "rester + être, plurale." },
      { p: "Marie ___ (se lever) tôt.", a: ["s'est levée"], e: "Pronominale: être + accordo." },
      { p: "Ils ___ (naître) en Italie.", a: ["sont nés"], e: "naître → né, con être." },
      { p: "J'___ (monter) les valises.", a: ["ai monté"], e: "Con oggetto diretto: avoir." },
      { p: "Le film ___ (commencer) à vingt heures.", a: ["a commencé"], e: "commencer non è un verbo con être." },
      { p: "«È piaciuto a tutti» →", a: ["Ça a plu à tout le monde."], c: ["Ça a plu à tout le monde.", "Ça est plu à tout le monde.", "Ça est plaisu à tout le monde."], e: "plaire usa avoir; participio plu.", w: { "Ça est plu à tout le monde.": "plaire forma il passé composé con avoir.", "Ça est plaisu à tout le monde.": "Il participio di plaire è plu." } },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "je parlais · il faisait beau",
    title: "L'imparfait",
    text: `
      Si forma dalla persona **nous** del presente: si toglie **-ons** e si aggiunge **-ais, -ais, -ait, -ions, -iez, -aient**.

      | | parler (nous parlons) | finir (nous finissons) | faire (nous faisons) |
      | je | parlais | finissais | faisais |
      | tu | parlais | finissais | faisais |
      | il / elle / on | parlait | finissait | faisait |
      | nous | parlions | finissions | faisions |
      | vous | parliez | finissiez | faisiez |
      | ils / elles | parlaient | finissaient | faisaient |

      Unica eccezione: **être** → **ét-**: j'étais, tu étais, il était…
      Ortografia: je commen**ç**ais, je mang**e**ais (ma nous commencions, nous mangions).

      **Usi** (come l'imperfetto italiano):
      - descrizioni nel passato: Il **faisait** beau, la maison **était** grande;
      - abitudini: Quand j'**étais** petit, je **jouais** au foot;
      - azione in corso interrotta: Je **dormais** quand tu as appelé;
      - proposte: **Si on allait** au cinéma ? (e se andassimo…?)
    `,
    compare: `Uso quasi identico all'italiano. La pronuncia aiuta: je parlais, tu parlais, il parlait, ils parlaient suonano tutti «parlè». Attento a nous **parlions** / vous **parliez** (con la i), da non confondere con il presente parlons / parlez.`,
    examples: [
      ["Quand j'étais enfant, j'habitais à la campagne.", "Quando ero bambino, abitavo in campagna."],
      ["Il faisait froid et il pleuvait.", "Faceva freddo e pioveva."],
      ["Avant, on mangeait toujours ensemble.", "Prima mangiavamo sempre insieme."],
      ["Je lisais quand le téléphone a sonné.", "Leggevo quando ha suonato il telefono."],
      ["Si on allait au restaurant ce soir ?", "E se andassimo al ristorante stasera?"],
    ],
    exercises: [
      { p: "Je ___ (habiter) à Rome.", a: ["habitais"], e: "nous habitons → habit- + ais." },
      { p: "Nous ___ (être) contents.", a: ["étions"], e: "être → ét-: nous étions." },
      { p: "Ils ___ (finir) tard.", a: ["finissaient"], e: "nous finissons → finiss- + aient." },
      { p: "Il ___ (faire) beau.", a: ["faisait"], e: "nous faisons → fais- + ait." },
      { p: "Tu ___ (manger) beaucoup de bonbons.", a: ["mangeais"], e: "mange- davanti ad a: mangeais." },
      { p: "Vous ___ (avoir) un chien ?", a: ["aviez"], e: "nous avons → av- + iez." },
      { p: "«E se andassimo al mare?» →", a: ["Si on allait à la mer ?"], c: ["Si on allait à la mer ?", "Si on va à la mer ?", "Si on irait à la mer ?"], e: "Proposta: si + imparfait.", w: { "Si on va à la mer ?": "Si capisce, ma la proposta tipica usa l'imparfait.", "Si on irait à la mer ?": "Dopo si non si usa mai il condizionale." } },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "il pleuvait quand je suis sorti",
    title: "Passé composé o imparfait?",
    text: `
      La scelta funziona come in italiano tra passato prossimo e imperfetto:

      | passé composé | imparfait |
      | azione **conclusa**, puntuale | **sfondo**, descrizione, stato |
      | serie di azioni (prima… poi…) | azione **abituale** |
      | azione che **interrompe** | azione **in corso** interrotta |
      | durata precisa: pendant deux heures | durata indefinita |

      Racconto tipico: **Il était** huit heures, **il pleuvait**. Je **suis sorti**, j'**ai pris** le bus et je **suis arrivé** au bureau.

      **Indicatori**:
      - passé composé: hier, ce matin, soudain, tout à coup, un jour, deux fois, pendant + durata;
      - imparfait: d'habitude, souvent, tous les jours, avant, autrefois, quand j'étais petit.

      **Être e avoir all'imparfait** quando descrivono: J'**avais** faim, j'**étais** fatigué. Al passé composé quando c'è un cambiamento: J'**ai eu** peur (mi sono spaventato).
    `,
    compare: `Le regole sono le stesse dell'italiano: se esiti, chiediti come diresti in italiano «faceva» o «ha fatto». L'unica differenza: dove al sud Italia si userebbe il passato remoto, in francese parlato si usa sempre il passé composé.`,
    examples: [
      ["Je regardais la télé quand Paul est arrivé.", "Guardavo la tv quando è arrivato Paul."],
      ["D'habitude, je prenais le métro, mais hier j'ai pris le vélo.", "Di solito prendevo la metro, ma ieri ho preso la bici."],
      ["Il était tard et la rue était vide.", "Era tardi e la strada era vuota."],
      ["Nous avons attendu pendant deux heures.", "Abbiamo aspettato per due ore."],
      ["Tout à coup, j'ai eu peur.", "All'improvviso mi sono spaventato."],
    ],
    exercises: [
      { p: "Quand j'___ (être) petit, j'allais souvent à la plage.", a: ["étais"], e: "Descrizione nel passato: imparfait." },
      { p: "Hier, je ___ (rencontrer) Sophie.", a: ["ai rencontré"], e: "Azione puntuale: passé composé." },
      { p: "Il ___ (pleuvoir) quand nous sommes sortis.", a: ["pleuvait"], e: "Sfondo: imparfait." },
      { p: "Je dormais quand le téléphone ___ (sonner).", a: ["a sonné"], e: "Azione che interrompe: passé composé." },
      { p: "Nous ___ (vivre) à Lyon pendant cinq ans.", a: ["avons vécu"], e: "Durata precisa e conclusa: passé composé." },
      { p: "Quale frase è corretta?", a: ["Il faisait beau, alors on est allés à la plage."], c: ["Il faisait beau, alors on est allés à la plage.", "Il a fait beau, alors on allait à la plage.", "Il faisait beau, alors on allait à la plage hier."], e: "Sfondo all'imparfait, azione al passé composé.", w: { "Il a fait beau, alors on allait à la plage.": "I tempi sono invertiti.", "Il faisait beau, alors on allait à la plage hier.": "Con hier e un'azione puntuale serve il passé composé." } },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "je le vois · je la connais · je les invite",
    title: "I pronomi complemento diretto",
    text: `
      | | pronome | esempio |
      | mi | me (m') | Il **m'**appelle. |
      | ti | te (t') | Je **te** vois. |
      | lo | le (l') | Le livre ? Je **le** prends. |
      | la | la (l') | La voiture ? Je **la** vends. |
      | ci | nous | Il **nous** invite. |
      | vi | vous | Je **vous** attends. |
      | li / le | les | Les clés ? Je **les** cherche. |

      **Posizione**: prima del verbo coniugato (come in italiano), anche nella negazione: Je **ne le** vois **pas**.
      - Con un infinito: prima dell'infinito: Je vais **le** faire. Je veux **la** voir.
      - Nel passé composé: prima dell'ausiliare: Je **l'**ai vu.
      - All'imperativo affermativo: dopo, con trattino: Prends-**le** ! Ma: Ne **le** prends pas.

      **Accordo**: con avoir, il participio concorda con il pronome diretto che lo precede: La lettre ? Je **l'**ai écrit**e**. Les photos ? Je **les** ai pris**es**.
    `,
    compare: `Uguale all'italiano, comprese l'elisione (je l'ai vu = l'ho visto) e l'accordo (je les ai prises = le ho prese). Differenza con l'infinito: in francese il pronome va **prima**: «voglio vederla» → je veux **la** voir (non «voir-la»).`,
    examples: [
      ["Tu connais Marc ? — Oui, je le connais bien.", "Conosci Marc? — Sì, lo conosco bene."],
      ["Où sont mes lunettes ? Je ne les trouve pas.", "Dove sono i miei occhiali? Non li trovo."],
      ["Cette robe, je vais l'acheter.", "Questo vestito lo compro."],
      ["Je t'attends devant le cinéma.", "Ti aspetto davanti al cinema."],
      ["Les photos ? Je les ai mises sur l'ordinateur.", "Le foto? Le ho messe sul computer."],
    ],
    exercises: [
      { p: "Le pain ? Je ___ achète.", a: ["l'"], e: "le → l' davanti a vocale." },
      { p: "Ta sœur ? Je ___ vois demain.", a: ["la"], e: "Femminile: la." },
      { p: "Les clés ? Je ne ___ trouve pas.", a: ["les"], e: "Plurale: les." },
      { p: "Ce film, je veux ___ voir.", a: ["le"], e: "Prima dell'infinito." },
      { p: "Prends-___ ! (il libro)", a: ["le"], e: "Imperativo affermativo: dopo il verbo." },
      { p: "La lettre ? Je l'ai ___ (écrire).", a: ["écrite"], e: "Accordo con il pronome femminile che precede." },
      { p: "«Non lo so» (lo = ciò) →", a: ["Je ne le sais pas."], c: ["Je ne le sais pas.", "Je ne sais le pas.", "Je le ne sais pas."], e: "ne + pronome + verbo + pas.", w: { "Je ne sais le pas.": "Il pronome va prima del verbo.", "Je le ne sais pas.": "ne va prima del pronome." } },
    ],
    tags: ["pronomi"],
  },
  {
    structure: "je lui parle · je leur écris",
    title: "I pronomi complemento indiretto",
    text: `
      Sostituiscono **à + persona**:

      | | pronome | esempio |
      | a me | me (m') | Il **me** téléphone. |
      | a te | te (t') | Je **te** donne mon numéro. |
      | a lui / a lei | **lui** | Je **lui** parle. |
      | a noi | nous | Elle **nous** écrit. |
      | a voi | vous | Je **vous** explique. |
      | a loro | **leur** | Je **leur** réponds. |

      **lui** vale per maschile e femminile: Je parle à Marc / à Marie → Je **lui** parle.
      **leur** (pronome) non prende mai la -s: Je **leur** donne… (diverso dal possessivo leurs).

      **Verbi con complemento indiretto** (à + persona): parler à, téléphoner à, écrire à, répondre à, donner à, dire à, demander à, offrir à, plaire à, sourire à, ressembler à.

      **Attenzione**: alcuni verbi sono diretti in francese ma indiretti in italiano, o viceversa: **aider** quelqu'un (aiutare qualcuno: diretto) → je **l'**aide; **téléphoner à** quelqu'un → je **lui** téléphone.
    `,
    compare: `«Gli parlo» e «le parlo» → entrambi **je lui parle**: non si distingue il genere. E «a loro» → **leur** (mai «leurs»). Il resto è come in italiano: «le ho scritto» → je **lui** ai écrit (senza accordo, perché è indiretto).`,
    examples: [
      ["Tu as appelé ta mère ? — Oui, je lui ai téléphoné hier.", "Hai chiamato tua madre? — Sì, le ho telefonato ieri."],
      ["Je leur ai envoyé un message.", "Ho mandato loro un messaggio."],
      ["Qu'est-ce que tu lui offres pour son anniversaire ?", "Che cosa gli regali per il compleanno?"],
      ["Ce restaurant me plaît beaucoup.", "Questo ristorante mi piace molto."],
      ["Réponds-lui vite !", "Rispondigli subito!"],
    ],
    exercises: [
      { p: "Je parle à Marie → Je ___ parle.", a: ["lui"], e: "à + persona (singolare) → lui." },
      { p: "J'écris à mes parents → Je ___ écris.", a: ["leur"], e: "Plurale: leur, senza s." },
      { p: "Il ___ téléphone tous les jours. (a me)", a: ["me"], e: "a me → me." },
      { p: "J'aide Paul → Je ___ aide.", a: ["l'"], h: "aider è diretto", e: "aider quelqu'un: pronome diretto." },
      { p: "Réponds-___ ! (a lui)", a: ["lui"], e: "Imperativo affermativo: dopo il verbo." },
      { p: "«Le ho detto la verità» →", a: ["Je lui ai dit la vérité."], c: ["Je lui ai dit la vérité.", "Je la ai dit la vérité.", "Je l'ai dite la vérité."], e: "dire à quelqu'un: indiretto, lui.", w: { "Je la ai dit la vérité.": "Il pronome indiretto è lui.", "Je l'ai dite la vérité.": "Qui «le» è complemento indiretto: lui." } },
    ],
    tags: ["pronomi"],
  },
  {
    structure: "j'y vais · j'en veux",
    title: "Y ed en",
    text: `
      **Y** sostituisce:
      - un **luogo** (à, en, dans, chez…): Tu vas à Lyon ? — Oui, j'**y** vais. (ci vado)
      - **à + cosa**: Tu penses à ton travail ? — Oui, j'**y** pense.
      - espressioni fisse: **on y va** (andiamo), **il y a**, **ça y est** (ecco fatto).

      **En** sostituisce:
      - **de + cosa / luogo**: Tu viens de la gare ? — Oui, j'**en** viens. Tu parles de ton voyage ? — Oui, j'**en** parle.
      - un **partitivo**: Tu veux du café ? — Oui, j'**en** veux.
      - una **quantità**, che si ripete alla fine: Tu as des enfants ? — Oui, j'**en** ai **deux**. Il **en** a **beaucoup**.
      - espressioni fisse: **je m'en vais** (me ne vado), **j'en ai marre** (ne ho abbastanza), **ne t'en fais pas** (non preoccuparti).

      **Posizione**: come gli altri pronomi, prima del verbo; dopo gli altri pronomi: Il **y en** a. Je **lui en** parle.
      All'imperativo: Vas-**y** ! Prends-**en** ! (con s davanti a y / en: va → vas-y).
    `,
    compare: `**y** = «ci», **en** = «ne»: funzionano quasi come in italiano. Differenza: in francese non si possono omettere: «Vai a Lione? Sì, vado» → Oui, j'**y** vais (non «oui, je vais»). Con le persone, invece di en / y si usa il pronome tonico: Je pense **à lui**.`,
    examples: [
      ["Tu vas au marché ? — Oui, j'y vais tous les samedis.", "Vai al mercato? — Sì, ci vado tutti i sabati."],
      ["Il reste du pain ? — Oui, il en reste un peu.", "C'è ancora del pane? — Sì, ne è rimasto un po'."],
      ["Combien de frères as-tu ? — J'en ai trois.", "Quanti fratelli hai? — Ne ho tre."],
      ["On y va ? Il est tard.", "Andiamo? È tardi."],
      ["Ne t'en fais pas, tout va bien.", "Non preoccuparti, va tutto bene."],
    ],
    exercises: [
      { p: "Tu vas à Paris ? — Oui, j'___ vais.", a: ["y"], e: "Luogo: y." },
      { p: "Tu veux de l'eau ? — Oui, j'___ veux.", a: ["en"], e: "Partitivo: en." },
      { p: "Tu as des enfants ? — Oui, j'en ai ___ . (due)", a: ["deux"], e: "La quantità si ripete." },
      { p: "Tu penses à tes vacances ? — Oui, j'___ pense.", a: ["y"], e: "à + cosa: y." },
      { p: "Vas-___ ! (vai, ci)", a: ["y"], e: "Imperativo: vas-y." },
      { p: "Il ___ ___ a beaucoup. (ce ne sono molti)", a: ["y en"], e: "Ordine: y prima di en." },
      { p: "«Me ne vado» →", a: ["Je m'en vais."], c: ["Je m'en vais.", "Je vais en.", "Je me vais."], e: "s'en aller = andarsene.", w: { "Je vais en.": "Il pronome va prima del verbo.", "Je me vais.": "Manca en: s'en aller." } },
    ],
    tags: ["pronomi"],
  },
  {
    structure: "je parlerai · j'irai · je ferai",
    title: "Il futuro semplice",
    text: `
      Si forma con l'**infinito** + le desinenze **-ai, -as, -a, -ons, -ez, -ont** (sono le forme di avoir!). Per i verbi in -re si toglie la -e: prendre → prendr-.

      | | parler | finir | prendre |
      | je | parlerai | finirai | prendrai |
      | tu | parleras | finiras | prendras |
      | il / elle / on | parlera | finira | prendra |
      | nous | parlerons | finirons | prendrons |
      | vous | parlerez | finirez | prendrez |
      | ils / elles | parleront | finiront | prendront |

      **Radici irregolari** (le stesse del condizionale): être → **ser-**, avoir → **aur-**, aller → **ir-**, faire → **fer-**, venir → **viendr-**, voir → **verr-**, pouvoir → **pourr-**, vouloir → **voudr-**, devoir → **devr-**, savoir → **saur-**, falloir → il **faudra**, envoyer → **enverr-**.

      **Usi**: previsioni e progetti più lontani o formali (Demain, il **pleuvra**), promesse (Je t'**appellerai**), e **dopo quand** se l'azione è futura: **Quand** tu **arriveras**, appelle-moi.

      **Futur proche o futur simple?** Il futur proche (je vais partir) è più frequente nel parlato e per il futuro vicino o certo; il futur simple per il futuro più lontano, i programmi ufficiali e le promesse.
    `,
    compare: `Come in italiano, **dopo quand** si usa il futuro: «quando arriverai» → quand tu **arriveras** (qui il francese è uguale all'italiano, a differenza dello spagnolo!). Attento alla e muta: je parl**e**rai si pronuncia «parlré», con la é chiusa.`,
    examples: [
      ["L'année prochaine, j'irai au Canada.", "L'anno prossimo andrò in Canada."],
      ["Demain, il fera beau dans le sud.", "Domani farà bel tempo al sud."],
      ["Je t'appellerai quand j'arriverai.", "Ti chiamerò quando arriverò."],
      ["Nous serons là à huit heures.", "Saremo lì alle otto."],
      ["Tu verras, ce sera génial !", "Vedrai, sarà fantastico!"],
    ],
    exercises: [
      { p: "Je ___ (parler) avec lui demain.", a: ["parlerai"], e: "Infinito + ai." },
      { p: "Nous ___ (être) en retard.", a: ["serons"], e: "être → ser-." },
      { p: "Ils ___ (aller) en Espagne.", a: ["iront"], e: "aller → ir-." },
      { p: "Tu ___ (faire) attention.", a: ["feras"], e: "faire → fer-." },
      { p: "Vous ___ (prendre) le train.", a: ["prendrez"], e: "-re: si toglie la e: prendr-." },
      { p: "Quand tu ___ (venir) à Milan, je te montrerai la ville.", a: ["viendras"], e: "Dopo quand, futuro; venir → viendr-." },
      { p: "Il ___ (falloir) partir tôt.", a: ["faudra"], e: "falloir → il faudra." },
    ],
    tags: ["verbi", "futuro"],
  },
  {
    structure: "plus … que · le plus … · meilleur · mieux",
    title: "Comparativi e superlativi",
    text: `
      **Comparativo**:
      | | aggettivo / avverbio | nome | verbo |
      | più | **plus** grand **que** | **plus de** temps **que** | il travaille **plus que** moi |
      | meno | **moins** cher **que** | **moins d'**argent **que** | **moins que** |
      | uguale | **aussi** rapide **que** | **autant de** livres **que** | **autant que** |

      **Superlativo**: **le / la / les plus** (o moins) + aggettivo: C'est **la plus** belle ville. C'est l'hôtel **le plus** cher **de** Paris (di = **de**).

      **Irregolari**:
      | | comparativo | superlativo |
      | bon (aggettivo) | **meilleur** | le meilleur |
      | bien (avverbio) | **mieux** | le mieux |
      | mauvais | plus mauvais / **pire** | le pire |

      Ce pain est **meilleur** (aggettivo: com'è). Elle chante **mieux** que moi (avverbio: come canta).
    `,
    compare: `«Meilleur» e «mieux» corrispondono entrambi a «migliore / meglio»: meilleur con i nomi (un meilleur prix), mieux con i verbi (je vais mieux). «Di» nel confronto → **que** (plus grand **que** toi), mai «de»; nel superlativo «il più bello **della** città» → le plus beau **de** la ville.`,
    examples: [
      ["Lyon est plus petite que Paris.", "Lione è più piccola di Parigi."],
      ["Le train est aussi rapide que l'avion.", "Il treno è veloce quanto l'aereo."],
      ["C'est le meilleur restaurant du quartier.", "È il miglior ristorante del quartiere."],
      ["Je vais mieux aujourd'hui.", "Oggi sto meglio."],
      ["J'ai moins de temps que l'année dernière.", "Ho meno tempo dell'anno scorso."],
    ],
    exercises: [
      { p: "Paris est ___ grande que Lyon. (più)", a: ["plus"], e: "plus + aggettivo + que." },
      { p: "Ce vin est ___ que l'autre. (migliore)", a: ["meilleur"], e: "bon → meilleur." },
      { p: "Tu parles français ___ que moi. (meglio)", a: ["mieux"], e: "bien → mieux (avverbio)." },
      { p: "C'est la ville la plus belle ___ monde.", a: ["du"], e: "Superlativo + de (de + le = du)." },
      { p: "J'ai ___ de travail que toi. (tanto quanto)", a: ["autant"], e: "Con i nomi: autant de." },
      { p: "Quale frase è corretta?", a: ["Je me sens mieux."], c: ["Je me sens mieux.", "Je me sens meilleur.", "Je me sens plus bien."], e: "Con un verbo: mieux.", w: { "Je me sens meilleur.": "meilleur è un aggettivo.", "Je me sens plus bien.": "Il comparativo di bien è mieux." } },
    ],
    tags: ["aggettivi"],
  },
  {
    structure: "parle ! · parlons ! · donne-le-moi !",
    title: "L'imperativo",
    text: `
      Tre persone, **senza pronome soggetto**: tu, nous, vous. Le forme sono quelle del presente:
      | | parler | finir | prendre |
      | tu | **parle** | finis | prends |
      | nous | parlons | finissons | prenons |
      | vous | parlez | finissez | prenez |

      I verbi in **-er** (e aller, ouvrir, offrir) perdono la **-s** al tu: tu parles → **parle** ! tu vas → **va** ! (ma **vas-y** davanti a y / en).

      **Irregolari**: être → **sois, soyons, soyez**; avoir → **aie, ayons, ayez**; savoir → **sache, sachons, sachez**; vouloir → **veuillez** (+ infinito: formula di cortesia scritta).

      **Pronomi**:
      - affermativo: **dopo**, con trattino; me / te → **moi / toi**: Donne-**moi** ! Lève-**toi** ! Donne-**le-moi** !
      - negativo: **prima**, come al presente: **Ne me** donne **pas** ça. **Ne te** lève **pas**.
    `,
    compare: `Il tu negativo in italiano usa l'infinito («non parlare»); in francese **no**: ne parle pas ! E i pronomi si attaccano con il trattino: «dammelo» → **donne-le-moi** (ordine: prima il diretto, poi moi).`,
    examples: [
      ["Écoute-moi bien !", "Ascoltami bene!"],
      ["Allons au cinéma ce soir !", "Andiamo al cinema stasera!"],
      ["Ne t'inquiète pas, ce n'est rien.", "Non preoccuparti, non è niente."],
      ["Soyez prudents sur la route.", "Siate prudenti sulla strada."],
      ["Veuillez patienter, s'il vous plaît.", "Attenda, per favore."],
    ],
    exercises: [
      { p: "(tu, écouter) ___ !", a: ["Écoute"], e: "-er: senza s al tu." },
      { p: "(vous, être) ___ patients !", a: ["Soyez"], e: "être → soyez." },
      { p: "(tu, se lever) ___ !", a: ["Lève-toi"], e: "Pronome dopo: lève-toi." },
      { p: "(tu, se lever, negativo) ___ !", a: ["Ne te lève pas"], e: "Negativo: ne te lève pas." },
      { p: "(tu, aller + y) ___ !", a: ["Vas-y"], e: "Davanti a y torna la s: vas-y." },
      { p: "(tu, donner + le + moi) ___ !", a: ["Donne-le-moi"], e: "Prima il diretto, poi moi." },
      { p: "«Non parlare!» →", a: ["Ne parle pas !"], c: ["Ne parle pas !", "Ne parler pas !", "Pas parler !"], e: "Negativo: ne + imperativo + pas.", w: { "Ne parler pas !": "Calco dell'infinito italiano.", "Pas parler !": "Manca ne e il verbo va coniugato." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "je viens de manger · je suis en train de manger",
    title: "Passato recente e presente progressivo",
    text: `
      Tre perifrasi per collocare un'azione nel tempo:

      | perifrasi | significato | esempio |
      | **venir de** + infinito | avere appena fatto | Je **viens de** rentrer. |
      | **être en train de** + infinito | stare facendo | Je **suis en train de** cuisiner. |
      | **aller** + infinito | stare per, futuro vicino | Je **vais** sortir. |
      | **être sur le point de** + infinito | stare proprio per | Le train **est sur le point de** partir. |

      Al passato si usano all'imparfait: Je **venais de** sortir quand il a appelé. J'**étais en train de** dormir.

      **Il y a, depuis, pendant, dans**:
      | parola | significato | esempio |
      | il y a + durata | fa | Je suis arrivé **il y a** deux jours. |
      | depuis + durata | da (ancora in corso) | J'habite ici **depuis** deux ans. |
      | pendant + durata | per (conclusa) | J'ai habité à Rome **pendant** deux ans. |
      | dans + durata | tra (futuro) | Je pars **dans** deux jours. |
    `,
    compare: `**Venir de** non ha equivalente: «ho appena mangiato» → je **viens de** manger. **Être en train de** corrisponde a «stare + gerundio» (sto cucinando), ma si usa meno: spesso basta il presente (je cuisine). E «due giorni fa» → **il y a** deux jours.`,
    examples: [
      ["Je viens de recevoir ton message.", "Ho appena ricevuto il tuo messaggio."],
      ["Ne fais pas de bruit, le bébé est en train de dormir.", "Non fare rumore, il bambino sta dormendo."],
      ["Ils se sont mariés il y a dix ans.", "Si sono sposati dieci anni fa."],
      ["J'apprends le français depuis six mois.", "Studio francese da sei mesi."],
      ["Le film commence dans cinq minutes.", "Il film comincia tra cinque minuti."],
    ],
    exercises: [
      { p: "Ho appena finito: Je ___ de finir.", a: ["viens"], e: "venir de + infinito." },
      { p: "Sto lavorando: Je suis ___ train de travailler.", a: ["en"], e: "être en train de." },
      { p: "Sono arrivato tre giorni fa: Je suis arrivé ___ trois jours.", a: ["il y a"], e: "il y a = fa." },
      { p: "Abito qui da un anno: J'habite ici ___ un an.", a: ["depuis"], e: "Azione ancora in corso: depuis." },
      { p: "Ho vissuto a Londra per due anni: J'ai vécu à Londres ___ deux ans.", a: ["pendant"], e: "Azione conclusa: pendant." },
      { p: "Parto tra un'ora: Je pars ___ une heure.", a: ["dans"], e: "Futuro: dans." },
      { p: "«Erano appena usciti» →", a: ["Ils venaient de sortir."], c: ["Ils venaient de sortir.", "Ils sont venus de sortir.", "Ils viennent de sortir."], e: "Al passato: imparfait di venir de.", w: { "Ils sont venus de sortir.": "La perifrasi si usa all'imparfait nel passato.", "Ils viennent de sortir.": "È il presente: sono appena usciti." } },
    ],
    tags: ["verbi", "tempo"],
  },
  {
    structure: "qui · que · où",
    title: "I pronomi relativi qui, que, où",
    text: `
      | relativo | funzione | esempio |
      | **qui** | soggetto (seguito dal verbo) | La femme **qui** parle est ma prof. |
      | **que / qu'** | oggetto diretto (seguito da un soggetto) | Le livre **que** je lis est génial. |
      | **où** | luogo **e tempo** | La ville **où** je suis né. Le jour **où** je t'ai vu. |

      **Trucco**: se dopo il relativo c'è un verbo → **qui**; se c'è un soggetto (je, tu, Marie…) → **que**.
      - L'homme **qui** habite ici. (qui + verbo)
      - L'homme **que** je connais. (que + soggetto)

      **qui** non si elide mai: l'ami **qui** arrive. **que** sì: le film **qu'**on a vu.

      **Accordo**: con que e il passé composé, il participio concorda con l'oggetto: Les photos **que** j'ai pris**es**.

      **Où** anche per il tempo: «il giorno in cui» → le jour **où** (non «quand»).
    `,
    compare: `L'italiano usa «che» sia per il soggetto sia per l'oggetto; il francese distingue **qui** (soggetto) e **que** (oggetto). E «il giorno in cui» → le jour **où**, «l'anno in cui» → l'année **où**.`,
    examples: [
      ["C'est le restaurant qui est près de chez moi.", "È il ristorante che è vicino a casa mia."],
      ["C'est le restaurant que je préfère.", "È il ristorante che preferisco."],
      ["Le quartier où j'habite est calme.", "Il quartiere dove abito è tranquillo."],
      ["Je me souviens du jour où on s'est rencontrés.", "Mi ricordo del giorno in cui ci siamo conosciuti."],
      ["La robe que tu as achetée est très belle.", "Il vestito che hai comprato è molto bello."],
    ],
    exercises: [
      { p: "Le garçon ___ joue au foot est mon fils.", a: ["qui"], e: "Seguito da un verbo: qui." },
      { p: "Le film ___ j'ai vu était nul.", a: ["que"], e: "Seguito da un soggetto: que." },
      { p: "La ville ___ j'habite est petite.", a: ["où"], e: "Luogo: où." },
      { p: "Le jour ___ il est parti, il pleuvait.", a: ["où"], e: "Tempo: où." },
      { p: "Le livre ___ il m'a prêté est passionnant.", a: ["qu'"], e: "que → qu' davanti a vocale." },
      { p: "Les lettres que j'ai ___ (écrire).", a: ["écrites"], e: "Accordo con l'oggetto che precede." },
      { p: "Quale frase è corretta?", a: ["C'est l'ami qui arrive demain."], c: ["C'est l'ami qui arrive demain.", "C'est l'ami qu'arrive demain.", "C'est l'ami que arrive demain."], e: "Soggetto: qui (mai elisione).", w: { "C'est l'ami qu'arrive demain.": "qui non si elide e qui serve il soggetto.", "C'est l'ami que arrive demain.": "Prima di un verbo: qui." } },
    ],
    tags: ["frasi"],
  },
];
