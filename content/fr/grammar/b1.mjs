// Grammaire B1.

export default [
  {
    structure: "je voudrais · tu devrais · ce serait",
    title: "Il condizionale presente",
    text: `
      Si forma come il futuro (stessa radice, anche irregolare) con le desinenze dell'imparfait: **-ais, -ais, -ait, -ions, -iez, -aient**.

      | | parler | être | pouvoir |
      | je | parlerais | serais | pourrais |
      | tu | parlerais | serais | pourrais |
      | il / elle / on | parlerait | serait | pourrait |
      | nous | parlerions | serions | pourrions |
      | vous | parleriez | seriez | pourriez |
      | ils / elles | parleraient | seraient | pourraient |

      Radici irregolari: aur-, ser-, ir-, fer-, viendr-, verr-, pourr-, voudr-, devr-, saur-, faudr-, enverr-.

      **Usi**:
      - **cortesia**: Je **voudrais** un renseignement. **Pourriez**-vous m'aider ? Ça vous **dérangerait** de… ?
      - **consiglio**: Tu **devrais** te reposer. À ta place, je **partirais**.
      - **desiderio**: J'**aimerais** vivre à Montréal.
      - **notizia non confermata** (giornali): Le président **serait** malade (sarebbe malato, secondo voci).
      - **futuro nel passato**: Il a dit qu'il **viendrait** (che sarebbe venuto).
    `,
    compare: `Il futuro nel passato francese, come lo spagnolo, usa il **condizionale presente**: «ha detto che sarebbe venuto» → il a dit qu'il **viendrait**. Attenzione alla pronuncia: je parlerai (futuro, «é» chiusa) e je parlerais (condizionale, «è» aperta) sono quasi identiche: il contesto decide.`,
    examples: [
      ["Pourriez-vous parler plus lentement ?", "Potrebbe parlare più lentamente?"],
      ["Tu devrais appeler ta mère.", "Dovresti chiamare tua madre."],
      ["J'aimerais bien visiter le Québec.", "Mi piacerebbe proprio visitare il Québec."],
      ["Elle a promis qu'elle nous écrirait.", "Ha promesso che ci avrebbe scritto."],
      ["Selon la presse, le ministre démissionnerait.", "Secondo la stampa, il ministro si dimetterebbe."],
    ],
    exercises: [
      { p: "Je ___ (vouloir) une chambre double.", a: ["voudrais"], e: "vouloir → voudr- + ais." },
      { p: "___ -vous fermer la fenêtre ? (potere, cortese)", a: ["Pourriez"], e: "pouvoir → pourr- + iez." },
      { p: "Tu ___ (devoir) dormir plus.", a: ["devrais"], e: "Consiglio: devrais." },
      { p: "Nous ___ (aimer) partir en Bretagne.", a: ["aimerions"], e: "aimer → aimerions." },
      { p: "Il a dit qu'il ___ (venir) demain.", a: ["viendrait"], e: "Futuro nel passato: condizionale." },
      { p: "À ta place, je ___ (faire) attention.", a: ["ferais"], e: "faire → fer- + ais." },
      { p: "«Ha detto che avrebbe pagato lui» →", a: ["Il a dit qu'il paierait."], c: ["Il a dit qu'il paierait.", "Il a dit qu'il aurait payé.", "Il a dit qu'il paiera."], e: "Futuro nel passato: condizionale presente.", w: { "Il a dit qu'il aurait payé.": "Calco del condizionale composto italiano.", "Il a dit qu'il paiera.": "Possibile solo se il pagamento è ancora futuro per chi parla." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "si j'avais… je ferais · si tu viens…",
    title: "Il periodo ipotetico (con si)",
    text: `
      | tipo | si + … | principale | esempio |
      | reale | **presente** | presente / futuro / imperativo | Si tu **viens**, on **ira** au cinéma. |
      | possibile, immaginario | **imparfait** | **condizionale presente** | Si j'**avais** le temps, je **voyagerais**. |
      | irreale nel passato | **plus-que-parfait** | **condizionale passato** | Si j'**avais su**, je **serais venu**. (B2) |

      **Regola d'oro: dopo «si» mai il futuro né il condizionale**: ~~Si j'aurais~~ → Si j'**avais**.

      **si + il / ils → s'il, s'ils** (ma si elle, si on).

      Altri usi di si + imparfait:
      - **proposta**: **Si on allait** au restaurant ? (e se andassimo…?)
      - **rimpianto o desiderio**: **Si seulement** j'avais plus de temps ! (se solo…)
    `,
    compare: `Qui il francese è **diverso dall'italiano**: «se avessi tempo» → si j'**avais** le temps (imparfait **indicativo**, non congiuntivo!). Non esiste «si j'aie»: dopo si il congiuntivo non si usa mai.`,
    examples: [
      ["S'il fait beau demain, on fera un pique-nique.", "Se domani fa bel tempo, faremo un picnic."],
      ["Si j'étais riche, j'achèterais une maison en Bretagne.", "Se fossi ricco, comprerei una casa in Bretagna."],
      ["Si tu avais besoin d'aide, tu pourrais m'appeler.", "Se avessi bisogno di aiuto, potresti chiamarmi."],
      ["Qu'est-ce que tu ferais si tu gagnais au loto ?", "Che cosa faresti se vincessi alla lotteria?"],
      ["Si seulement il pouvait comprendre !", "Se solo potesse capire!"],
    ],
    exercises: [
      { p: "Si j'___ (avoir) une voiture, je partirais en week-end.", a: ["avais"], e: "Possibile: si + imparfait." },
      { p: "Si j'avais une voiture, je ___ (partir) en week-end.", a: ["partirais"], e: "Principale: condizionale." },
      { p: "Si tu ___ (venir) ce soir, on mangera ensemble.", a: ["viens"], e: "Reale: si + presente." },
      { p: "___ il pleut, on reste à la maison.", a: ["S'"], e: "si + il → s'il." },
      { p: "Si nous ___ (être) en vacances, nous serions à la plage.", a: ["étions"], e: "être → étions." },
      { p: "Quale frase è corretta?", a: ["Si j'étais toi, j'accepterais."], c: ["Si j'étais toi, j'accepterais.", "Si je serais toi, j'accepterais.", "Si je sois toi, j'accepterais."], e: "si + imparfait, principale al condizionale.", w: { "Si je serais toi, j'accepterais.": "Mai il condizionale dopo si.", "Si je sois toi, j'accepterais.": "Dopo si non si usa il congiuntivo." } },
    ],
    tags: ["frasi", "verbi"],
  },
  {
    structure: "que je parle · que je fasse · que je sois",
    title: "Il congiuntivo presente: le forme",
    text: `
      Si forma dalla 3ª persona plurale del presente (**ils**): si toglie **-ent** e si aggiunge **-e, -es, -e, -ions, -iez, -ent**. Si cita sempre con **que**.

      | | parler (ils parlent) | finir (ils finissent) | prendre (ils prennent) |
      | que je | parle | finisse | prenne |
      | que tu | parles | finisses | prennes |
      | qu'il / elle / on | parle | finisse | prenne |
      | que nous | parlions | finissions | **prenions** |
      | que vous | parliez | finissiez | **preniez** |
      | qu'ils / elles | parlent | finissent | prennent |

      **nous e vous** prendono la radice di nous del presente: venir → que je **vienne**, que nous **venions**; boire → que je **boive**, que nous **buvions**.

      **Irregolari**:
      | être | avoir | aller | faire | pouvoir | savoir | vouloir |
      | que je **sois** | que j'**aie** | que j'**aille** | que je **fasse** | que je **puisse** | que je **sache** | que je **veuille** |
      | que nous **soyons** | que nous **ayons** | que nous **allions** | que nous **fassions** | que nous **puissions** | que nous **sachions** | que nous **voulions** |

      Per i verbi in -er, le forme di je, tu, il, ils sono **identiche al presente**: si sente la differenza solo con gli irregolari e con nous / vous.
    `,
    compare: `Il congiuntivo francese ha meno tempi dell'italiano: nella lingua di tutti i giorni si usano solo il **presente** e il **passato** (que j'aie fait). Dove l'italiano usa il congiuntivo imperfetto («volevo che tu venissi»), il francese usa il **presente**: je voulais que tu **viennes**.`,
    examples: [
      ["Il faut que je parte tout de suite.", "Devo partire subito."],
      ["Je veux que tu sois heureux.", "Voglio che tu sia felice."],
      ["Il est important que vous fassiez attention.", "È importante che facciate attenzione."],
      ["Je voulais que tu viennes.", "Volevo che tu venissi."],
      ["Pourvu qu'il fasse beau !", "Speriamo che faccia bel tempo!"],
    ],
    exercises: [
      { p: "que je ___ (parler)", a: ["parle"], e: "Come il presente per je." },
      { p: "que nous ___ (finir)", a: ["finissions"], e: "finissions." },
      { p: "que tu ___ (être)", a: ["sois"], e: "être → sois." },
      { p: "qu'il ___ (avoir)", a: ["ait"], e: "avoir → ait." },
      { p: "que je ___ (aller)", a: ["aille"], e: "aller → aille." },
      { p: "que vous ___ (faire)", a: ["fassiez"], e: "faire → fassiez." },
      { p: "que je ___ (venir)", a: ["vienne"], e: "ils viennent → vienne." },
      { p: "«Volevo che tu venissi» →", a: ["Je voulais que tu viennes."], c: ["Je voulais que tu viennes.", "Je voulais que tu venais.", "Je voulais que tu vinsses."], e: "Nella lingua corrente: congiuntivo presente.", w: { "Je voulais que tu venais.": "Dopo vouloir que ci vuole il congiuntivo.", "Je voulais que tu vinsses.": "Congiuntivo imperfetto: esiste solo nella letteratura antica." } },
    ],
    tags: ["verbi", "congiuntivo"],
  },
  {
    structure: "il faut que · je veux que · je suis content que",
    title: "Quando si usa il congiuntivo",
    text: `
      Il congiuntivo segue un **que** dopo espressioni di:

      | categoria | espressioni | esempio |
      | **obbligo, necessità** | il faut que, il est nécessaire que | Il faut que tu **partes**. |
      | **volontà, desiderio** | vouloir que, aimer que, préférer que, souhaiter que, exiger que | Je veux que tu **viennes**. |
      | **emozione** | être content / triste / surpris que, avoir peur que, regretter que | Je suis content que tu **sois** là. |
      | **giudizio** | il est important / normal / dommage que, c'est bien que | C'est dommage qu'il **pleuve**. |
      | **possibilità, dubbio** | il est possible que, il se peut que, douter que | Il est possible qu'il **soit** malade. |
      | **congiunzioni** | pour que, avant que, bien que, à condition que, sans que, jusqu'à ce que | Je t'explique pour que tu **comprennes**. |

      **Regola dei due soggetti**: con lo stesso soggetto si usa l'**infinito**: Je veux **partir** / Je veux que **tu** partes. Je suis content **de** te voir / Je suis content que **tu** sois là.

      **Speranza e probabilità → indicativo**: espérer que, il est probable que, être sûr que: J'espère que tu **viendras**.
    `,
    compare: `Una differenza importante: **espérer que** vuole l'**indicativo** (spesso il futuro): «spero che tu venga» → j'espère que tu **viendras**. E **après que** vuole l'indicativo nella norma (anche se molti francesi usano il congiuntivo).`,
    examples: [
      ["Il faut que nous parlions de ce problème.", "Dobbiamo parlare di questo problema."],
      ["Ma mère préfère que je rentre avant minuit.", "Mia madre preferisce che io rientri prima di mezzanotte."],
      ["C'est dommage que tu ne puisses pas venir.", "È un peccato che tu non possa venire."],
      ["Je t'appelle avant que tu partes.", "Ti chiamo prima che tu parta."],
      ["J'espère que tout ira bien.", "Spero che vada tutto bene."],
    ],
    exercises: [
      { p: "Il faut que tu ___ (faire) tes devoirs.", a: ["fasses"], e: "il faut que + congiuntivo." },
      { p: "Je suis content que vous ___ (être) là.", a: ["soyez"], e: "Emozione → congiuntivo." },
      { p: "J'espère qu'il ___ (venir) demain.", a: ["viendra", "vient"], e: "espérer que + indicativo." },
      { p: "Je veux ___ (partir) tôt. (io stesso)", a: ["partir"], e: "Stesso soggetto: infinito." },
      { p: "Parle fort pour que tout le monde t'___ (entendre).", a: ["entende"], e: "pour que + congiuntivo." },
      { p: "Il est possible qu'il ___ (avoir) raison.", a: ["ait"], e: "Possibilità → congiuntivo." },
      { p: "«Spero che tu stia bene» →", a: ["J'espère que tu vas bien."], c: ["J'espère que tu vas bien.", "J'espère que tu ailles bien.", "J'espère que tu sois bien."], e: "espérer + indicativo.", w: { "J'espère que tu ailles bien.": "espérer non regge il congiuntivo.", "J'espère que tu sois bien.": "Ci vuole l'indicativo e il verbo aller." } },
    ],
    tags: ["congiuntivo"],
  },
  {
    structure: "je pense que c'est · je ne pense pas que ce soit",
    title: "Opinione e dubbio: indicativo o congiuntivo?",
    text: `
      **Affermativo** (opinione, certezza) → **indicativo**:
      - je pense que, je crois que, je trouve que, il me semble que, je suis sûr que, il est évident que, il est vrai que
      - Je pense que c'**est** une bonne idée.

      **Negativo o domanda con inversione** → **congiuntivo**:
      - je ne pense pas que, je ne crois pas que, je ne suis pas sûr que
      - Je ne pense pas que ce **soit** une bonne idée. **Penses-tu** qu'il **vienne** ?

      **Dubbio e possibilità** → sempre congiuntivo: douter que, il est possible que, il se peut que, il semble que.
      - Je doute qu'il **ait** raison. **Il semble** qu'il **soit** parti.

      **Attenzione**: **il me semble que** (mi sembra) → indicativo; **il semble que** (sembra, si direbbe) → congiuntivo.

      **Peut-être** (forse) è un avverbio: vuole l'indicativo. Peut-être qu'il **viendra**.
    `,
    compare: `Come nello spagnolo, ma **opposto all'italiano**: «penso che **sia** vero» → je pense que c'**est** vrai (indicativo!). Il congiuntivo arriva solo con la negazione: je ne pense pas que ce **soit** vrai.`,
    examples: [
      ["Je crois que le magasin ferme à dix-neuf heures.", "Credo che il negozio chiuda alle diciannove."],
      ["Je ne crois pas que le magasin soit ouvert le dimanche.", "Non credo che il negozio sia aperto la domenica."],
      ["Je trouve que tu as changé.", "Trovo che tu sia cambiato."],
      ["Je doute qu'on puisse finir aujourd'hui.", "Dubito che si possa finire oggi."],
      ["Il me semble que tu as raison.", "Mi sembra che tu abbia ragione."],
    ],
    exercises: [
      { p: "Je pense qu'il ___ (être) chez lui.", a: ["est"], e: "Affermativo → indicativo." },
      { p: "Je ne pense pas qu'il ___ (être) chez lui.", a: ["soit"], e: "Negativo → congiuntivo." },
      { p: "Je suis sûr que tu ___ (pouvoir) le faire.", a: ["peux"], e: "Certezza → indicativo." },
      { p: "Je doute qu'elle ___ (savoir) la vérité.", a: ["sache"], e: "Dubbio → congiuntivo." },
      { p: "Il semble qu'il ___ (faire) froid dehors.", a: ["fasse"], e: "il semble que → congiuntivo." },
      { p: "«Penso che abbia ragione» →", a: ["Je pense qu'il a raison."], c: ["Je pense qu'il a raison.", "Je pense qu'il ait raison.", "Je pense d'avoir raison."], e: "Affermativo → indicativo.", w: { "Je pense qu'il ait raison.": "Calco del congiuntivo italiano.", "Je pense d'avoir raison.": "Non si usa de + infinito; e il soggetto è diverso." } },
    ],
    tags: ["congiuntivo"],
  },
  {
    structure: "j'avais fini · il était parti",
    title: "Il plus-que-parfait",
    text: `
      Corrisponde al **trapassato prossimo**: ausiliare (avoir o être) all'**imparfait** + participio.

      | avec avoir | avec être |
      | j'avais mangé | j'étais parti(e) |
      | tu avais mangé | tu étais parti(e) |
      | il / elle avait mangé | il était parti / elle était partie |
      | nous avions mangé | nous étions parti(e)s |
      | vous aviez mangé | vous étiez parti(e)(s) |
      | ils / elles avaient mangé | ils étaient partis / elles étaient parties |

      Stesse regole del passé composé per ausiliare e accordo.

      **Usi**:
      - azione **anteriore** a un'altra passata: Quand je suis arrivé, le film **avait** déjà **commencé**.
      - **spiegazione** di un fatto passato: Il était fatigué : il **avait** mal **dormi**.
      - **discorso indiretto**: Il m'a dit qu'il **avait perdu** ses clés.
      - **rimpianto**, con si: **Si seulement** j'**avais su** ! (se solo l'avessi saputo!)
    `,
    compare: `Identico all'italiano («avevo mangiato», «era partito»), con le differenze di ausiliare già viste per il passé composé: «ero stato» → j'**avais** été.`,
    examples: [
      ["Quand nous sommes arrivés, le train était déjà parti.", "Quando siamo arrivati, il treno era già partito."],
      ["Je n'avais jamais vu la mer avant.", "Non avevo mai visto il mare prima."],
      ["Elle m'a dit qu'elle avait trouvé un nouveau travail.", "Mi ha detto che aveva trovato un nuovo lavoro."],
      ["Il avait trop mangé, alors il a mal dormi.", "Aveva mangiato troppo, così ha dormito male."],
    ],
    exercises: [
      { p: "Quand je suis arrivé, ils ___ (dîner) déjà.", a: ["avaient déjà dîné", "avaient dîné"], e: "avoir all'imparfait + participio." },
      { p: "Elle ___ (partir) avant moi.", a: ["était partie"], e: "partir con être; accordo." },
      { p: "Je n'___ jamais ___ (voir) Paris.", a: ["avais vu"], e: "Negazione intorno all'ausiliare." },
      { p: "Il m'a dit qu'il ___ (oublier) son portable.", a: ["avait oublié"], e: "Discorso indiretto: plus-que-parfait." },
      { p: "Nous ___ (se lever) très tôt.", a: ["nous étions levés", "nous étions levées"], e: "Pronominale: être + accordo." },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "il dit que… · il me demande si…",
    title: "Il discorso indiretto (presente)",
    text: `
      Con il verbo introduttivo al **presente**, i tempi non cambiano; cambiano persone, pronomi e possessivi.

      | discorso diretto | discorso indiretto |
      | affermazione: «Je suis fatigué.» | Il dit **qu'**il est fatigué. |
      | domanda sì/no: «Tu viens ?» | Il demande **si** je viens. |
      | domanda con est-ce que: «Est-ce que tu as faim ?» | Il demande **si** j'ai faim. |
      | qu'est-ce que…: «Qu'est-ce que tu fais ?» | Il demande **ce que** je fais. |
      | qu'est-ce qui…: «Qu'est-ce qui se passe ?» | Il demande **ce qui** se passe. |
      | altre parole: «Où tu vas ?» | Il demande **où** je vais. |
      | imperativo: «Viens !» | Il me dit **de** venir. |

      **Attenzione**:
      - «qu'est-ce que» diventa **ce que**; «qu'est-ce qui» diventa **ce qui**.
      - nel discorso indiretto **niente inversione** e niente est-ce que: Il demande où **je vais** (non «où vais-je»).
      - l'ordine si riporta con **de + infinito**: Elle me dit **de** me dépêcher.
    `,
    compare: `Qui il francese è vicino all'italiano: «mi dice di venire» → il me dit **de** venir (a differenza dello spagnolo, niente congiuntivo). La trappola è «che cosa» indiretto: «mi chiede che cosa faccio» → il me demande **ce que** je fais.`,
    examples: [
      ["Paul dit qu'il arrivera en retard.", "Paul dice che arriverà in ritardo."],
      ["Elle me demande si j'ai bien dormi.", "Mi chiede se ho dormito bene."],
      ["Je ne sais pas ce qu'il veut.", "Non so che cosa vuole."],
      ["Le médecin me dit de rester au lit.", "Il medico mi dice di restare a letto."],
      ["Tu sais ce qui s'est passé ?", "Sai che cosa è successo?"],
    ],
    exercises: [
      { p: "«Tu as faim ?» → Il me demande ___ j'ai faim.", a: ["si"], e: "Domanda sì/no → si." },
      { p: "«Qu'est-ce que tu veux ?» → Il me demande ___ je veux.", a: ["ce que"], e: "qu'est-ce que → ce que." },
      { p: "«Qu'est-ce qui ne va pas ?» → Il demande ___ ne va pas.", a: ["ce qui"], e: "qu'est-ce qui → ce qui." },
      { p: "«Ferme la porte !» → Il me dit ___ fermer la porte.", a: ["de"], e: "Imperativo → de + infinito." },
      { p: "«Où habitez-vous ?» → Elle me demande où ___ .", a: ["j'habite"], e: "Niente inversione nell'indiretto." },
      { p: "«Mi chiede che cosa penso» →", a: ["Il me demande ce que je pense."], c: ["Il me demande ce que je pense.", "Il me demande qu'est-ce que je pense.", "Il me demande que je pense."], e: "Indiretto: ce que.", w: { "Il me demande qu'est-ce que je pense.": "qu'est-ce que si usa solo nella domanda diretta.", "Il me demande que je pense.": "Manca ce: ce que." } },
    ],
    tags: ["frasi"],
  },
  {
    structure: "dont · lequel · ce qui · ce que",
    title: "I pronomi relativi: dont, lequel, ce qui, ce que",
    text: `
      **dont** sostituisce un complemento introdotto da **de**:
      - parler **de** → Le film **dont** je te parle (di cui ti parlo).
      - avoir besoin **de** → C'est l'outil **dont** j'ai besoin.
      - possesso: L'ami **dont** le frère est médecin (il cui fratello).

      **lequel / laquelle / lesquels / lesquelles** dopo una **preposizione** (con, per, su, senza…), per le cose:
      - La raison **pour laquelle** je suis venu. Le stylo **avec lequel** j'écris.
      - con à e de si contraggono: **auquel**, **auxquels**, **duquel** (ma per «di cui» si preferisce dont).
      - Per le persone dopo preposizione si usa **qui**: La personne **avec qui** je travaille.

      **ce qui / ce que / ce dont** = ciò che:
      - **Ce qui** m'intéresse, c'est l'histoire. (soggetto)
      - **Ce que** je préfère, c'est le fromage. (oggetto)
      - **Ce dont** j'ai besoin, c'est de repos. (con de)
      - Tout **ce que** tu veux (tutto quello che vuoi).
    `,
    compare: `«Di cui» → **dont**; «per cui / per il quale» → **pour lequel**; «ciò che» → **ce qui** (soggetto) o **ce que** (oggetto). La distinzione qui/que vale anche qui: «ciò che succede» → ce **qui** se passe; «ciò che dici» → ce **que** tu dis.`,
    examples: [
      ["Voilà le livre dont tout le monde parle.", "Ecco il libro di cui parlano tutti."],
      ["C'est la raison pour laquelle je t'appelle.", "È il motivo per cui ti chiamo."],
      ["Le collègue avec qui je partage le bureau est belge.", "Il collega con cui divido l'ufficio è belga."],
      ["Ce qui me plaît ici, c'est le calme.", "Ciò che mi piace qui è la tranquillità."],
      ["Dis-moi ce que tu penses vraiment.", "Dimmi che cosa pensi davvero."],
    ],
    exercises: [
      { p: "C'est le film ___ je t'ai parlé.", a: ["dont"], e: "parler de → dont." },
      { p: "Voici l'ordinateur ___ j'ai besoin.", a: ["dont"], e: "avoir besoin de → dont." },
      { p: "La table sur ___ j'ai posé les clés.", a: ["laquelle"], e: "Dopo preposizione, cosa femminile: laquelle." },
      { p: "___ m'inquiète, c'est le prix.", a: ["Ce qui"], e: "Soggetto: ce qui." },
      { p: "Fais ___ tu veux.", a: ["ce que"], e: "Oggetto: ce que." },
      { p: "La personne avec ___ je travaille est sympa.", a: ["qui"], e: "Persona dopo preposizione: qui." },
      { p: "«L'amica il cui padre è francese» →", a: ["L'amie dont le père est français"], c: ["L'amie dont le père est français", "L'amie que le père est français", "L'amie de qui père est français"], e: "Possesso: dont.", w: { "L'amie que le père est français": "que non esprime il possesso.", "L'amie de qui père est français": "Costruzione sbagliata: dont le père." } },
    ],
    tags: ["frasi"],
  },
  {
    structure: "en marchant · en arrivant",
    title: "Il gerundio e il participio presente",
    text: `
      **Participio presente**: radice di **nous** al presente + **-ant**: parlons → **parlant**, finissons → **finissant**, faisons → **faisant**. Irregolari: être → **étant**, avoir → **ayant**, savoir → **sachant**.

      **Gérondif** = **en** + participio presente. È invariabile e ha lo stesso soggetto del verbo principale. Esprime:
      | valore | esempio | italiano |
      | simultaneità | Je chante **en cuisinant**. | Canto cucinando / mentre cucino. |
      | modo | Il a appris le français **en regardant** des films. | …guardando film. |
      | condizione | **En partant** maintenant, tu arriveras à l'heure. | Partendo adesso… |
      | causa | Il est tombé **en courant**. | È caduto correndo. |

      **Tout en** + gerundio sottolinea la contemporaneità o il contrasto: **Tout en** étant riche, il vit simplement (pur essendo ricco).

      Il **participio presente** senza en si usa nello scritto, al posto di una relativa o di una causale: Les personnes **ayant** un billet peuvent entrer. **Étant** malade, il n'est pas venu.
    `,
    compare: `Il gérondif corrisponde al gerundio italiano («cucinando»), ma vuole sempre **en** davanti. Attenzione: il soggetto deve essere lo stesso. «Ho visto Marco uscendo dal cinema» è ambiguo in italiano; in francese **en sortant** si riferisce per forza a chi parla.`,
    examples: [
      ["Je travaille en écoutant de la musique.", "Lavoro ascoltando musica."],
      ["En arrivant à Paris, j'ai appelé ma mère.", "Arrivato a Parigi, ho chiamato mia madre."],
      ["C'est en forgeant qu'on devient forgeron.", "Sbagliando s'impara (lett. forgiando si diventa fabbri)."],
      ["En prenant le métro, tu gagnes du temps.", "Prendendo la metro guadagni tempo."],
      ["Tout en étant fatigué, il a continué à travailler.", "Pur essendo stanco, ha continuato a lavorare."],
    ],
    exercises: [
      { p: "Participio presente di «finir»:", a: ["finissant"], e: "finissons → finissant." },
      { p: "Participio presente di «être»:", a: ["étant"], e: "Irregolare: étant." },
      { p: "Il lit ___ mangeant. (mangiando)", a: ["en"], e: "en + participio presente." },
      { p: "Je me suis coupé en ___ (faire) la cuisine.", a: ["faisant"], e: "faisons → faisant." },
      { p: "___ étant malade, il est venu. (pur essendo)", a: ["Tout en"], e: "tout en = pur." },
      { p: "On apprend en ___ (pratiquer).", a: ["pratiquant"], e: "pratiquons → pratiquant." },
    ],
    tags: ["verbi"],
  },
  {
    structure: "je le lui donne · donne-le-moi · il y en a",
    title: "I doppi pronomi",
    text: `
      Quando ci sono due pronomi prima del verbo, l'ordine è fisso:

      | 1 | 2 | 3 | 4 | 5 |
      | me, te, se, nous, vous | le, la, les | lui, leur | y | en |

      - Il **me le** donne. Je **te les** prête. Elle **nous l'**a dit.
      - Je **le lui** donne. Tu **la leur** envoies.
      - Il **y en** a. Je **lui en** ai parlé. Je **t'en** donne deux.

      **All'imperativo affermativo** l'ordine cambia: verbo + **diretto** + **indiretto**, con trattini; me / te → **moi / toi** (ma m' / t' davanti a en):
      - Donne-**le-moi** ! Envoie-**la-leur** ! Donne-**m'en** ! Va-**t'en** !

      **Negazione**: ne va prima di tutti i pronomi: Je **ne le lui** ai **pas** dit.
    `,
    compare: `L'italiano attacca i due pronomi in una parola («glielo», «me ne») e mette l'indiretto prima; il francese li separa e cambia ordine: «glielo do» → je **le lui** donne (prima il diretto, poi lui). Con me / te invece l'ordine è uguale all'italiano: «me lo dà» → il **me le** donne.`,
    examples: [
      ["Tu as donné le cadeau à Marie ? — Oui, je le lui ai donné hier.", "Hai dato il regalo a Marie? — Sì, gliel'ho dato ieri."],
      ["Ces photos, je te les envoie ce soir.", "Queste foto te le mando stasera."],
      ["Il y a encore du café ? — Oui, il y en a.", "C'è ancora caffè? — Sì, ce n'è."],
      ["Ton livre ? Prête-le-moi, s'il te plaît.", "Il tuo libro? Prestamelo, per favore."],
      ["Je ne le leur ai pas encore dit.", "Non gliel'ho ancora detto."],
    ],
    exercises: [
      { p: "Il me donne le livre → Il ___ ___ donne.", a: ["me le"], e: "me prima di le." },
      { p: "Je donne la clé à Paul → Je ___ ___ donne.", a: ["la lui"], e: "Diretto prima di lui." },
      { p: "J'envoie les photos à mes parents → Je ___ ___ envoie.", a: ["les leur"], e: "les leur." },
      { p: "Il parle de son voyage à Marie → Il ___ ___ parle.", a: ["lui en"], e: "lui prima di en." },
      { p: "Donne le sel à moi → Donne-___ !", a: ["le-moi"], e: "Imperativo: verbo-le-moi." },
      { p: "«Gliel'ho detto» (a lei, la cosa) →", a: ["Je le lui ai dit."], c: ["Je le lui ai dit.", "Je lui le ai dit.", "Je la lui ai dit."], e: "Ordine: le lui.", w: { "Je lui le ai dit.": "Il diretto viene prima di lui.", "Je la lui ai dit.": "«Lo» riferito a una cosa detta è le." } },
    ],
    tags: ["pronomi"],
  },
  {
    structure: "ne … jamais · rien · personne · plus · que · aucun",
    title: "Le negazioni complesse",
    text: `
      | negazione | significato | esempio |
      | ne… **jamais** | mai | Je **ne** bois **jamais** de café. |
      | ne… **plus** | non più | Il **n'**habite **plus** ici. |
      | ne… **rien** | niente | Je **ne** vois **rien**. |
      | ne… **personne** | nessuno | Je **ne** connais **personne**. |
      | ne… **aucun(e)** | nessun(a) | Je **n'**ai **aucune** idée. |
      | ne… **pas encore** | non ancora | Il **n'**est **pas encore** arrivé. |
      | ne… **nulle part** | da nessuna parte | Je **ne** le trouve **nulle part**. |
      | ne… **ni**… **ni** | né… né | Je **n'**aime **ni** le thé **ni** le café. |
      | ne… **que** | solo (restrizione) | Je **n'**ai **que** dix euros. |

      **Posizione nei tempi composti**: jamais, plus, rien, pas encore vanno **tra ausiliare e participio** (Je n'ai **rien** vu); personne, aucun, nulle part, que vanno **dopo** il participio (Je n'ai vu **personne**).

      **Come soggetto**: **Personne** n'est venu. **Rien** ne marche. **Aucun** train ne part.

      **ne… que** non è una negazione: «je n'ai que dix euros» = ho solo dieci euro.
    `,
    compare: `In italiano «non ho visto nessuno» ha la stessa struttura; in francese attenzione alla posizione nei tempi composti: je n'ai **rien** vu / je n'ai vu **personne**. E **ne… que** = solo: «non ho che dieci euro» → je n'ai que dix euros.`,
    examples: [
      ["Je n'ai jamais été au Canada.", "Non sono mai stato in Canada."],
      ["Il n'y a plus de lait.", "Non c'è più latte."],
      ["Personne ne m'a appelé.", "Nessuno mi ha chiamato."],
      ["Je n'ai rien compris.", "Non ho capito niente."],
      ["On n'a que deux jours à Paris.", "Abbiamo solo due giorni a Parigi."],
    ],
    exercises: [
      { p: "Non vado mai al cinema: Je ne vais ___ au cinéma.", a: ["jamais"], e: "ne… jamais." },
      { p: "Non fumo più: Je ne fume ___ .", a: ["plus"], e: "ne… plus." },
      { p: "Non ho visto nessuno: Je n'ai vu ___ .", a: ["personne"], e: "personne dopo il participio." },
      { p: "Non ho mangiato niente: Je n'ai ___ mangé.", a: ["rien"], e: "rien tra ausiliare e participio." },
      { p: "Ho solo cinque minuti: Je n'ai ___ cinq minutes.", a: ["que"], e: "ne… que = solo." },
      { p: "Non ho nessun problema: Je n'ai ___ problème.", a: ["aucun"], e: "ne… aucun (maschile)." },
      { p: "«Nessuno è venuto» →", a: ["Personne n'est venu."], c: ["Personne n'est venu.", "Personne est venu.", "Personne n'est pas venu."], e: "personne soggetto + ne, senza pas.", w: { "Personne est venu.": "Manca ne (ammesso solo nel parlato).", "Personne n'est pas venu.": "Con personne non si usa pas." } },
    ],
    tags: ["frasi"],
  },
  {
    structure: "aller chercher · avoir besoin de · se rendre compte",
    title: "Verbi ed espressioni frequenti con preposizione",
    text: `
      Molti verbi reggono una preposizione diversa dall'italiano:

      | verbo | + | esempio | italiano |
      | penser **à** | cosa / persona | Je pense **à** toi. | penso a te |
      | penser **de** | opinione | Qu'est-ce que tu penses **de** ce film ? | che ne pensi di |
      | avoir besoin **de** | | J'ai besoin **d'**aide. | ho bisogno di |
      | avoir envie **de** | | J'ai envie **de** dormir. | ho voglia di |
      | s'occuper **de** | | Je m'occupe **des** enfants. | mi occupo dei |
      | se souvenir **de** | | Tu te souviens **de** moi ? | ti ricordi di |
      | se rendre compte **de** | | Je me suis rendu compte **de** mon erreur. | mi sono reso conto di |
      | commencer **à** / finir **de** | | Il commence **à** pleuvoir. J'ai fini **de** manger. | comincia a / ho finito di |
      | essayer **de** / réussir **à** | | J'essaie **de** comprendre. J'ai réussi **à** dormir. | provo a / sono riuscito a |
      | demander **à** quelqu'un **de** | | Je demande **à** Paul **de** venir. | chiedo a Paul di |
      | jouer **à** / jouer **de** | sport / strumento | Je joue **au** tennis. Je joue **du** piano. | gioco a / suono il |
      | téléphoner **à** | | Je téléphone **à** ma mère. | telefono a |

      **Verbi senza preposizione** in francese: **regarder** (guardare), **écouter** (ascoltare), **attendre** (aspettare), **chercher** (cercare), **payer** (pagare qualcosa): J'attends le bus. Je cherche mes clés.
    `,
    compare: `«Provare a» → essayer **de**; «suonare il pianoforte» → jouer **du** piano; «pensare a» → penser **à** ma «che ne pensi?» → qu'est-ce que tu en penses? (penser **de**). Sono gli errori di preposizione più frequenti degli italiani.`,
    examples: [
      ["Qu'est-ce que tu penses de mon idée ?", "Che cosa ne pensi della mia idea?"],
      ["J'ai envie d'aller à la mer.", "Ho voglia di andare al mare."],
      ["Elle s'occupe de la communication.", "Si occupa della comunicazione."],
      ["J'ai essayé de t'appeler trois fois.", "Ho provato a chiamarti tre volte."],
      ["Mon fils joue de la guitare et au foot.", "Mio figlio suona la chitarra e gioca a calcio."],
    ],
    exercises: [
      { p: "Je pense ___ mes vacances.", a: ["à"], e: "penser à." },
      { p: "J'ai besoin ___ repos.", a: ["de"], e: "avoir besoin de." },
      { p: "Il joue ___ violon.", a: ["du"], e: "Strumento: jouer de (de + le = du)." },
      { p: "Il joue ___ tennis.", a: ["au"], e: "Sport: jouer à (à + le = au)." },
      { p: "J'essaie ___ comprendre.", a: ["de"], e: "essayer de." },
      { p: "J'ai réussi ___ trouver un appartement.", a: ["à"], e: "réussir à." },
      { p: "«Aspetto il treno» →", a: ["J'attends le train."], c: ["J'attends le train.", "J'attends pour le train.", "J'attends au train."], e: "attendre senza preposizione.", w: { "J'attends pour le train.": "Calco dell'inglese «wait for».", "J'attends au train.": "attendre è transitivo." } },
    ],
    tags: ["verbi", "preposizioni"],
  },
];
