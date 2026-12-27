// Grammaire A1.

export default [
  {
    structure: "je suis · j'ai · c'est",
    title: "Pronomi soggetto, être e avoir",
    text: `
      In francese il **pronome soggetto è obbligatorio**: il verbo da solo non basta, perché molte forme si pronunciano allo stesso modo (je parle, tu parles, il parle suonano uguali).

      | pronome | être (essere) | avoir (avere) |
      | je / j' | suis | ai → **j'ai** |
      | tu | es | as |
      | il / elle / on | est | a |
      | nous | sommes | avons |
      | vous | êtes | avez |
      | ils / elles | sont | ont |

      - **je** diventa **j'** davanti a vocale o h muta: j'ai, j'habite.
      - **on** = «si» o, nel parlato, «noi»: On y va ? (Andiamo?). Il verbo è alla 3ª singolare.
      - **vous** è il plurale di tu **e** la forma di cortesia (il nostro «Lei»).

      **C'est / il est**: per presentare qualcosa o qualcuno si usa **c'est** (+ articolo, nome proprio): C'est mon frère. C'est Marie. Con una professione o un aggettivo da solo: **il est** médecin, **elle est** italienne.

      **Avoir** si usa per l'età e per molte sensazioni dove l'italiano usa avere: j'ai trente ans, j'ai faim, j'ai froid.
    `,
    compare: `Due differenze subito: il soggetto non si omette mai («sono italiano» → **je suis italien**), e la cortesia si fa con **vous** (2ª plurale), non con «Lei»: «Lei è francese?» → **Vous êtes français ?**`,
    examples: [
      ["Je suis italien, je suis de Milan.", "Sono italiano, sono di Milano."],
      ["J'ai trente-huit ans.", "Ho trentotto anni."],
      ["Vous êtes français ?", "Lei è francese?"],
      ["C'est mon collègue, il est ingénieur.", "È il mio collega, è ingegnere."],
      ["On a faim !", "Abbiamo fame!"],
    ],
    exercises: [
      { p: "Je ___ italien. (être)", a: ["suis"], e: "être, je: suis." },
      { p: "Nous ___ deux enfants. (avoir)", a: ["avons"], e: "avoir, nous: avons." },
      { p: "Ho fame: ___ faim.", a: ["J'ai"], h: "je + ai", e: "Davanti a vocale je diventa j': j'ai." },
      { p: "Lei è di Parigi? (cortesia): ___ êtes de Paris ?", a: ["Vous"], e: "La forma di cortesia è vous." },
      { p: "Ils ___ au bureau. (être)", a: ["sont"], e: "être, ils: sont." },
      { p: "Elle ___ vingt ans. (avoir)", a: ["a"], e: "L'età si dice con avoir." },
      { p: "Quale frase è corretta?", a: ["C'est mon frère."], c: ["C'est mon frère.", "Il est mon frère.", "Est mon frère."], e: "Con un determinante (mon, un, le) si usa c'est.", w: { "Il est mon frère.": "Con mon + nome si usa c'est.", "Est mon frère.": "Il soggetto non si può omettere." } },
    ],
    tags: ["verbi", "pronomi"],
  },
  {
    structure: "le · la · l' · les · un · une · des",
    title: "Articoli, genere e plurale",
    text: `
      | | maschile | femminile | davanti a vocale / h muta | plurale |
      | determinativo | le livre | la table | l'ami, l'école | les livres |
      | indeterminativo | un livre | une table | un ami / une amie | **des** livres |

      - **l'** sostituisce le e la davanti a vocale o h muta: l'hôtel, l'eau.
      - **les** e **des** valgono per maschile e femminile.
      - **des** è il plurale di un/une: in italiano spesso non si traduce («ho amici» → j'ai **des** amis).

      **Plurale**: si aggiunge **-s** (che non si pronuncia!): le livre → les livres. Casi particolari: -eau, -eu → **-x** (les gâteaux, les jeux); -al → **-aux** (le journal → les journaux); i nomi in -s, -x, -z non cambiano (le bus → les bus).

      **Femminile delle persone**: di solito **+e** (un ami → une amie, un étudiant → une étudiante). Con -en → -enne (italien → italienne), -er → -ère (boulanger → boulangère), -eur → -euse (vendeur → vendeuse).
    `,
    compare: `Il genere coincide spesso con l'italiano, ma non sempre: **la mer** (il mare), **la fleur** (il fiore), **le choix** (la scelta). E poiché il plurale si sente solo nell'articolo (livre e livres suonano uguali; cambiano solo le, con la e quasi muta, e les, che suona «lé»), l'articolo è indispensabile.`,
    examples: [
      ["J'ai un frère et une sœur.", "Ho un fratello e una sorella."],
      ["L'hôtel est près de la gare.", "L'albergo è vicino alla stazione."],
      ["Il y a des enfants dans le parc.", "Ci sono dei bambini nel parco."],
      ["Les journaux sont sur la table.", "I giornali sono sul tavolo."],
      ["Ma sœur est étudiante.", "Mia sorella è studentessa."],
    ],
    exercises: [
      { p: "___ école (determinativo)", a: ["l'"], e: "Davanti a vocale: l'école." },
      { p: "___ amis (indeterminativo plurale)", a: ["des"], e: "un / une → des al plurale." },
      { p: "un gâteau → deux ___", a: ["gâteaux"], e: "-eau → -eaux." },
      { p: "un journal → des ___", a: ["journaux"], e: "-al → -aux." },
      { p: "un Italien → une ___", a: ["Italienne"], e: "-en → -enne." },
      { p: "Il mare in francese è…", a: ["la mer"], c: ["la mer", "le mer", "le mare"], e: "Mer è femminile.", w: { "le mer": "In francese mer è femminile.", "le mare": "Mare è italiano; in francese «la mare» è lo stagno." } },
    ],
    tags: ["nomi", "articoli"],
  },
  {
    structure: "je parle · nous parlons",
    title: "Il presente dei verbi in -er",
    text: `
      I verbi in **-er** sono il 90% dei verbi francesi e sono quasi tutti regolari. Si toglie -er e si aggiunge:

      | persona | parler | aimer |
      | je / j' | parle | **j'**aime |
      | tu | parles | aimes |
      | il / elle / on | parle | aime |
      | nous | parlons | aimons |
      | vous | parlez | aimez |
      | ils / elles | parl**ent** | aiment |

      **Pronuncia**: je parle, tu parles, il parle, ils parlent **suonano uguali** («parl»): la -s e la -ent sono mute. Si sentono solo nous (-ons) e vous (-ez, come «é»).

      **Ortografia**:
      - -cer / -ger: nous commen**ç**ons, nous mang**e**ons (per mantenere il suono dolce);
      - acheter, lever: j'ach**è**te, je l**è**ve (ma nous achetons);
      - appeler: j'appe**ll**e (ma nous appelons);
      - préférer: je préf**è**re.

      **Aller** è in -er ma è irregolare (je vais) e si vede a parte.
    `,
    compare: `La differenza principale è la pronuncia: in italiano ogni persona si sente diversa, in francese quattro forme su sei si pronunciano uguali. Per questo il pronome è obbligatorio. Attenzione a non pronunciare la **-ent** di ils parlent!`,
    examples: [
      ["Je travaille dans une banque.", "Lavoro in una banca."],
      ["Tu habites à Paris ?", "Abiti a Parigi?"],
      ["Nous mangeons à huit heures.", "Mangiamo alle otto."],
      ["Ils aiment le cinéma.", "Amano il cinema."],
      ["Je m'appelle Roberto et j'achète du pain.", "Mi chiamo Roberto e compro del pane."],
    ],
    exercises: [
      { p: "Je ___ (parler) français.", a: ["parle"], e: "-er, je: -e." },
      { p: "Vous ___ (habiter) où ?", a: ["habitez"], e: "-er, vous: -ez." },
      { p: "Nous ___ (manger) au restaurant.", a: ["mangeons"], h: "-ger", e: "nous mangeons: la e conserva il suono dolce." },
      { p: "Ils ___ (regarder) la télé.", a: ["regardent"], e: "-er, ils: -ent (muta)." },
      { p: "J'___ (acheter) une baguette.", a: ["achète"], e: "acheter: e → è davanti a desinenza muta." },
      { p: "Nous ___ (commencer) à neuf heures.", a: ["commençons"], e: "-cer: nous commençons." },
      { p: "Quali forme si pronunciano uguali?", a: ["je parle, tu parles, ils parlent"], c: ["je parle, tu parles, ils parlent", "nous parlons, vous parlez", "tutte e sei"], e: "-e, -es, -ent sono mute.", w: { "nous parlons, vous parlez": "Queste sono le due forme che si distinguono.", "tutte e sei": "nous e vous si sentono diverse." } },
    ],
    tags: ["verbi", "presente"],
  },
  {
    structure: "ne … pas",
    title: "La negazione",
    text: `
      La negazione ha **due parti** che circondano il verbo: **ne** + verbo + **pas**.
      - Je **ne** parle **pas** allemand.
      - **ne** diventa **n'** davanti a vocale: Je **n'**aime **pas** le café.

      Nei tempi composti circonda l'**ausiliare**: Je **n'**ai **pas** compris.
      Con i pronomi, ne va prima dei pronomi: Je **ne** le connais **pas**.
      Con l'infinito, ne pas stanno insieme davanti: **Ne pas** fumer.

      **Dopo la negazione, un / une / des / du / de la → de (d')**:
      - J'ai un chat → Je n'ai **pas de** chat.
      - Je bois du café → Je ne bois **pas de** café.
      - Eccezione con être: Ce n'est pas **un** problème.

      Altre negazioni: ne… **jamais** (mai), ne… **plus** (più), ne… **rien** (niente), ne… **personne** (nessuno).

      **Nel parlato** il «ne» spesso sparisce: «Je sais pas», «C'est pas grave». Scrivendo, va sempre messo.
    `,
    compare: `L'italiano ha una sola parola («non»), il francese due. E l'articolo cambia: «non ho una macchina» → je n'ai **pas de** voiture (non «pas une»). Nel parlato informale sentirai spesso solo «pas»: capiscilo, ma tu scrivi sempre ne… pas.`,
    examples: [
      ["Je ne comprends pas.", "Non capisco."],
      ["Elle n'habite pas ici.", "Non abita qui."],
      ["Nous n'avons pas de voiture.", "Non abbiamo la macchina."],
      ["Il ne mange jamais de viande.", "Non mangia mai carne."],
      ["C'est pas grave !", "Non è grave! (parlato)"],
    ],
    exercises: [
      { p: "Je ___ parle pas russe.", a: ["ne"], e: "ne + verbo + pas." },
      { p: "Il ___ aime pas le fromage.", a: ["n'"], e: "ne → n' davanti a vocale." },
      { p: "J'ai un vélo → Je n'ai pas ___ vélo.", a: ["de"], e: "Dopo la negazione: de." },
      { p: "Je bois de l'eau → Je ne bois pas ___ eau.", a: ["d'"], e: "de → d' davanti a vocale." },
      { p: "Non vado mai al cinema: Je ne vais ___ au cinéma.", a: ["jamais"], e: "ne… jamais = non… mai." },
      { p: "Quale frase è corretta?", a: ["Je n'ai pas de frères."], c: ["Je n'ai pas de frères.", "Je n'ai pas des frères.", "Je ne ai pas de frères."], e: "pas de + nome; n' davanti a vocale.", w: { "Je n'ai pas des frères.": "Dopo la negazione des diventa de.", "Je ne ai pas de frères.": "ne davanti a vocale diventa n'." } },
    ],
    tags: ["frasi"],
  },
  {
    structure: "est-ce que · où · quand · pourquoi",
    title: "Le domande",
    text: `
      Tre modi di fare una domanda sì/no, dal più informale al più formale:

      | modo | esempio | registro |
      | intonazione | Tu viens ? | parlato |
      | **est-ce que** + frase | **Est-ce que** tu viens ? | neutro, sempre corretto |
      | inversione verbo-soggetto | **Viens-tu** ? | formale, scritto |

      Nell'inversione con il e elle, se il verbo finisce per vocale si inserisce **-t-**: Parle-**t**-il français ? A-**t**-elle un chat ?

      **Parole interrogative**:
      | parola | significato | esempio |
      | qui | chi | Qui est-ce ? |
      | que / qu'est-ce que | che cosa | Qu'est-ce que tu fais ? |
      | quoi | cosa (parlato, in fondo) | Tu fais quoi ? |
      | où | dove | Où habites-tu ? |
      | quand | quando | Quand est-ce qu'il arrive ? |
      | comment | come | Comment tu t'appelles ? |
      | pourquoi | perché | Pourquoi tu ris ? — **Parce que**… |
      | combien | quanto | C'est combien ? |
      | quel / quelle | quale | Quelle heure est-il ? |
    `,
    compare: `«Est-ce que» non ha equivalente: è una formula che trasforma qualunque frase in domanda, senza cambiare l'ordine delle parole. Attento a **pourquoi** (perché? domanda) e **parce que** (perché, risposta), e a **où** (dove, con accento) e **ou** (o, oppure).`,
    examples: [
      ["Est-ce que vous parlez anglais ?", "Parla inglese?"],
      ["Qu'est-ce que tu fais ce soir ?", "Che cosa fai stasera?"],
      ["Où est la gare, s'il vous plaît ?", "Dov'è la stazione, per favore?"],
      ["Comment allez-vous ?", "Come sta?"],
      ["Pourquoi tu apprends le français ? — Parce que j'aime Paris.", "Perché impari il francese? — Perché amo Parigi."],
    ],
    exercises: [
      { p: "___ tu aimes le jazz ? (forma neutra)", a: ["Est-ce que"], e: "Est-ce que + frase." },
      { p: "___ habitez-vous ? — À Lyon.", a: ["Où"], e: "Dove = où (con accento)." },
      { p: "___ tu fais ? (che cosa)", a: ["Qu'est-ce que"], e: "Che cosa = qu'est-ce que." },
      { p: "Parle-___-il italien ?", a: ["t"], e: "Tra due vocali si inserisce -t-." },
      { p: "___ coûte ce livre ?", a: ["Combien"], e: "Quanto = combien." },
      { p: "___ heure est-il ?", a: ["Quelle"], h: "heure è femminile", e: "quel concorda: quelle heure." },
      { p: "«Perché sono stanco» (risposta):", a: ["Parce que je suis fatigué."], c: ["Parce que je suis fatigué.", "Pourquoi je suis fatigué.", "Par ce que je suis fatigué."], e: "Risposta: parce que.", w: { "Pourquoi je suis fatigué.": "pourquoi si usa per la domanda.", "Par ce que je suis fatigué.": "Si scrive unito: parce que." } },
    ],
    tags: ["frasi", "domande"],
  },
  {
    structure: "petit · petite · une maison blanche",
    title: "Gli aggettivi: accordo e posizione",
    text: `
      L'aggettivo concorda con il nome: **+e** al femminile, **+s** al plurale.
      | | maschile | femminile |
      | singolare | petit | petit**e** |
      | plurale | petit**s** | petit**es** |

      **Pronuncia**: al femminile spesso si sente la consonante finale: peti**t** (muta) → peti**te** («petit»), gran**d** → gran**de**.

      **Femminili particolari**: -eux → -euse (heureux → heureuse), -if → -ive (sportif → sportive), -er → -ère (cher → chère), -en / -on → -enne / -onne (italien → italienne, bon → bonne), blanc → blanche, long → longue. Gli aggettivi in -e non cambiano (jeune, rouge).

      **Posizione**: di solito **dopo** il nome (une voiture rouge, un film intéressant). Alcuni aggettivi brevi e frequenti vanno **prima** (BAGS: Beauté, Âge, Grandeur/bontà, Sens): **beau, joli, jeune, vieux, nouveau, grand, petit, gros, bon, mauvais**: une **petite** maison, un **bon** restaurant.

      **beau, nouveau, vieux** davanti a vocale: un **bel** homme, un **nouvel** ami, un **vieil** hôtel.
    `,
    compare: `Come in italiano l'aggettivo concorda, ma l'accordo spesso **non si sente**: joli / jolie / jolis suonano uguali. La posizione è simile («una bella casa», «un film interessante»); la lista BAGS ti dice quali vanno prima.`,
    examples: [
      ["C'est une petite ville très jolie.", "È una cittadina molto carina."],
      ["Mon amie est italienne.", "La mia amica è italiana."],
      ["J'ai acheté une voiture blanche.", "Ho comprato una macchina bianca."],
      ["C'est un vieil ami.", "È un vecchio amico."],
      ["Les enfants sont heureux.", "I bambini sono felici."],
    ],
    exercises: [
      { p: "une robe ___ (vert)", a: ["verte"], e: "Femminile: +e." },
      { p: "une femme ___ (heureux)", a: ["heureuse"], e: "-eux → -euse." },
      { p: "une ___ idée (bon)", a: ["bonne"], e: "bon → bonne, e va prima del nome." },
      { p: "un ___ appartement (nouveau)", a: ["nouvel"], e: "nouveau → nouvel davanti a vocale." },
      { p: "des chaussures ___ (blanc)", a: ["blanches"], e: "blanc → blanche → blanches." },
      { p: "Quale ordine è corretto?", a: ["un film intéressant"], c: ["un film intéressant", "un intéressant film", "un film intéressante"], e: "Gli aggettivi lunghi vanno dopo; film è maschile.", w: { "un intéressant film": "Solo gli aggettivi BAGS vanno prima.", "un film intéressante": "Film è maschile: intéressant." } },
    ],
    tags: ["aggettivi"],
  },
  {
    structure: "je vais · je fais · je viens · je vais partir",
    title: "Aller, faire, venir e il futuro vicino",
    text: `
      Quattro verbi irregolari frequentissimi:

      | persona | aller | faire | venir | prendre |
      | je | vais | fais | viens | prends |
      | tu | vas | fais | viens | prends |
      | il / elle / on | va | fait | vient | prend |
      | nous | allons | faisons | venons | prenons |
      | vous | allez | **faites** | venez | prenez |
      | ils / elles | vont | font | viennent | prennent |

      **Futur proche**: **aller + infinito** = sto per, ho intenzione di. È il modo più comune di parlare del futuro nel parlato:
      - Je **vais partir** demain. Il **va pleuvoir**.

      **Usi idiomatici**:
      - aller: Comment **ça va** ? Ça **va** bien.
      - faire: **faire** les courses (fare la spesa), il **fait** beau / froid (il tempo), faire du sport.
      - venir: Je **viens de** Milan (vengo da); je **viens de** manger = ho appena mangiato (vedi A2).
      - prendre: prendre le métro, prendre un café.
    `,
    compare: `«Faire» copre molti usi di «fare»: il fait chaud (fa caldo), faire du ski (sciare). Il futur proche è più frequente del futuro semplice nel parlato: «domani parto» → **demain, je vais partir** (o je pars).`,
    examples: [
      ["Je vais au travail en métro.", "Vado al lavoro in metro."],
      ["Qu'est-ce que vous faites ce week-end ?", "Che cosa fate questo fine settimana?"],
      ["Nous venons d'Italie.", "Veniamo dall'Italia."],
      ["Il fait froid aujourd'hui.", "Oggi fa freddo."],
      ["Ce soir, on va regarder un film.", "Stasera guardiamo un film."],
    ],
    exercises: [
      { p: "Nous ___ (aller) au cinéma.", a: ["allons"], e: "aller, nous: allons." },
      { p: "Vous ___ (faire) quoi ?", a: ["faites"], e: "faire, vous: faites (irregolare)." },
      { p: "Ils ___ (venir) de Rome.", a: ["viennent"], e: "venir, ils: viennent." },
      { p: "Je ___ (prendre) le bus.", a: ["prends"], e: "prendre, je: prends." },
      { p: "Domani visito il Louvre: Demain, je ___ visiter le Louvre.", a: ["vais"], e: "Futur proche: aller + infinito." },
      { p: "Fa bel tempo: Il ___ beau.", a: ["fait"], e: "Il tempo: il fait." },
      { p: "Ils ___ (aller) à la plage.", a: ["vont"], e: "aller, ils: vont." },
    ],
    tags: ["verbi"],
  },
  {
    structure: "mon · ma · mes · ce · cette · ces",
    title: "Possessivi e dimostrativi",
    text: `
      **Possessivi**: concordano con la **cosa posseduta**, non con il possessore, e **non vogliono l'articolo**.

      | | maschile | femminile | plurale |
      | io | mon | ma | mes |
      | tu | ton | ta | tes |
      | lui / lei | son | sa | ses |
      | noi | notre | notre | nos |
      | voi | votre | votre | vos |
      | loro | leur | leur | leurs |

      - Davanti a vocale il femminile prende **mon, ton, son**: **mon** amie, **son** école.
      - **son / sa** = suo **o** di lei: sa voiture = la sua macchina (di lui o di lei); decide la cosa posseduta.

      **Dimostrativi** (questo, quello):
      | maschile | maschile davanti a vocale | femminile | plurale |
      | **ce** livre | **cet** homme | **cette** ville | **ces** gens |

      Per distinguere vicino e lontano: ce livre-**ci** / ce livre-**là**. Nel parlato «là» si usa per tutto.
    `,
    compare: `Niente articolo: «la mia macchina» → **ma** voiture (non «la ma»). E son / sa non dicono il sesso del possessore: «la sua casa (di Marco)» e «la sua casa (di Anna)» sono entrambe **sa maison**.`,
    examples: [
      ["Mon frère habite à Lyon.", "Mio fratello abita a Lione."],
      ["C'est mon amie Claire.", "È la mia amica Claire."],
      ["Ils ont vendu leur maison.", "Hanno venduto la loro casa."],
      ["Cet hôtel est très cher.", "Questo albergo è molto caro."],
      ["Tu aimes cette chanson ?", "Ti piace questa canzone?"],
    ],
    exercises: [
      { p: "___ mère (mia)", a: ["ma"], e: "Femminile: ma." },
      { p: "___ amie (mia)", a: ["mon"], e: "Davanti a vocale: mon amie." },
      { p: "___ parents (nostri)", a: ["nos"], e: "Plurale: nos." },
      { p: "Il libro di Marco: ___ livre.", a: ["son"], e: "livre è maschile: son." },
      { p: "___ homme (questo)", a: ["cet"], e: "Maschile davanti a vocale: cet." },
      { p: "___ ville (questa)", a: ["cette"], e: "Femminile: cette." },
      { p: "«La loro figlia» →", a: ["leur fille"], c: ["leur fille", "la leur fille", "leurs fille"], e: "Senza articolo; un solo oggetto: leur.", w: { "la leur fille": "Il possessivo non vuole l'articolo.", "leurs fille": "leurs è per più cose possedute." } },
    ],
    tags: ["determinanti"],
  },
  {
    structure: "à Paris · au cinéma · en France · il y a",
    title: "Preposizioni di luogo, articoli contratti e il y a",
    text: `
      **à e de con l'articolo**:
      | | + le | + la | + l' | + les |
      | à | **au** | à la | à l' | **aux** |
      | de | **du** | de la | de l' | **des** |

      Je vais **au** cinéma, **à la** banque, **à l'**hôpital. Je viens **du** bureau.

      **Città e paesi**:
      - città: **à** Paris, **à** Milan;
      - paesi femminili (quasi tutti quelli in -e): **en** France, **en** Italie, **en** Espagne;
      - paesi maschili: **au** Japon, **au** Canada, **au** Portugal;
      - paesi plurali: **aux** États-Unis.

      **Altre preposizioni di luogo**: dans (dentro), sur (sopra), sous (sotto), devant (davanti), derrière (dietro), à côté de (accanto a), près de (vicino a), loin de (lontano da), entre (tra), en face de (di fronte a), **chez** (a casa di, da): chez moi, chez le médecin.

      **Il y a** = c'è, ci sono (invariabile): **Il y a** une pharmacie ici ? **Il y a** trois chambres.
    `,
    compare: `«In Francia» → **en** France, «in Giappone» → **au** Japon: la preposizione dipende dal genere del paese. «Dal medico» → **chez** le médecin. E «c'è / ci sono» è sempre **il y a**, singolare o plurale.`,
    examples: [
      ["Je vais au marché le samedi.", "Vado al mercato il sabato."],
      ["Elle habite en Belgique, à Bruxelles.", "Abita in Belgio, a Bruxelles."],
      ["Le chat est sous la table.", "Il gatto è sotto il tavolo."],
      ["Ce soir, on dîne chez Paul.", "Stasera ceniamo da Paul."],
      ["Il y a un café en face de la gare.", "C'è un caffè di fronte alla stazione."],
    ],
    exercises: [
      { p: "Je vais ___ cinéma.", a: ["au"], e: "à + le = au." },
      { p: "Elle travaille ___ États-Unis.", a: ["aux"], e: "à + les = aux." },
      { p: "Il habite ___ Italie.", a: ["en"], e: "Paese femminile: en." },
      { p: "Nous allons ___ Japon.", a: ["au"], e: "Paese maschile: au." },
      { p: "Je viens ___ bureau. (dall'ufficio)", a: ["du"], e: "de + le = du." },
      { p: "Vado dal dentista: Je vais ___ le dentiste.", a: ["chez"], e: "Da una persona: chez." },
      { p: "«Ci sono due bagni» →", a: ["Il y a deux salles de bains."], c: ["Il y a deux salles de bains.", "Ils y ont deux salles de bains.", "Il y sont deux salles de bains."], e: "il y a è invariabile.", w: { "Ils y ont deux salles de bains.": "il y a non si coniuga al plurale.", "Il y sont deux salles de bains.": "Il verbo è avoir: il y a." } },
    ],
    tags: ["preposizioni"],
  },
  {
    structure: "je finis · je vends · je peux · je veux · je dois",
    title: "Verbi in -ir e -re, pouvoir, vouloir, devoir",
    text: `
      **2° gruppo (-ir con -iss-)**: finir, choisir, réussir, grandir, réfléchir…
      | je finis | tu finis | il finit | nous fin**iss**ons | vous fin**iss**ez | ils fin**iss**ent |

      **Verbi in -re regolari**: vendre, attendre, répondre, entendre, perdre…
      | je vends | tu vends | il vend | nous vendons | vous vendez | ils vendent |

      **Modali** (+ infinito):
      | persona | pouvoir (potere) | vouloir (volere) | devoir (dovere) |
      | je | peux | veux | dois |
      | tu | peux | veux | dois |
      | il / elle / on | peut | veut | doit |
      | nous | pouvons | voulons | devons |
      | vous | pouvez | voulez | devez |
      | ils / elles | peuvent | veulent | doivent |

      - Per chiedere con cortesia: **Je voudrais** un café (vorrei). **Pouvez-vous** répéter ?
      - Altri verbi in -ir **non** sono del 2° gruppo: partir, sortir, dormir (je pars, nous partons) e ouvrir (j'ouvre, come un verbo in -er).
    `,
    compare: `«Vorrei» → **je voudrais**, la formula di cortesia per eccellenza. E «aspettare» è attendre, senza preposizione: j'attends le bus.`,
    examples: [
      ["Je finis le travail à six heures.", "Finisco il lavoro alle sei."],
      ["Nous attendons le bus.", "Aspettiamo l'autobus."],
      ["Tu peux m'aider ?", "Puoi aiutarmi?"],
      ["Je voudrais un croissant, s'il vous plaît.", "Vorrei un cornetto, per favore."],
      ["Vous devez prendre le train de huit heures.", "Dovete prendere il treno delle otto."],
    ],
    exercises: [
      { p: "Nous ___ (finir) à cinq heures.", a: ["finissons"], e: "2° gruppo: finissons." },
      { p: "Ils ___ (choisir) un restaurant.", a: ["choisissent"], e: "choisissent." },
      { p: "J'___ (attendre) mon ami.", a: ["attends"], e: "-re: j'attends." },
      { p: "Tu ___ (pouvoir) venir ?", a: ["peux"], e: "pouvoir, tu: peux." },
      { p: "Ils ___ (vouloir) partir.", a: ["veulent"], e: "vouloir, ils: veulent." },
      { p: "Nous ___ (devoir) travailler.", a: ["devons"], e: "devoir, nous: devons." },
      { p: "Per ordinare con cortesia al bar dici…", a: ["Je voudrais un café."], c: ["Je voudrais un café.", "Je veux un café.", "Je vouloir un café."], e: "Il condizionale je voudrais è la forma cortese.", w: { "Je veux un café.": "Si capisce, ma suona brusco.", "Je vouloir un café.": "Il verbo va coniugato." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "du pain · de la viande · beaucoup de",
    title: "Il partitivo e le quantità",
    text: `
      Il **partitivo** indica una quantità non precisata di qualcosa che non si conta («del», «un po' di»). In francese è **obbligatorio**:

      | | partitivo | esempio |
      | maschile | **du** | du pain, du fromage |
      | femminile | **de la** | de la viande, de la confiture |
      | davanti a vocale | **de l'** | de l'eau, de l'huile |
      | plurale | **des** | des pâtes, des légumes |

      - Je mange **du** pain. Tu veux **de l'**eau ?
      - Con i verbi di gusto si usa l'articolo determinativo: J'aime **le** fromage (in generale) / Je mange **du** fromage (un po').

      **Quantità** → **de / d'** senza articolo:
      - beaucoup **de**, un peu **de**, trop **de**, assez **de**, combien **de**;
      - un kilo **de** tomates, une bouteille **d'**eau, un paquet **de** café, un morceau **de** fromage.

      **Negazione** → **de**: Je ne mange pas **de** viande.
    `,
    compare: `In italiano si può dire «mangio pane» o «compro frutta»; in francese l'articolo non si omette mai: **je mange du pain**, **j'achète des fruits**. Ma dopo una quantità niente articolo: «un chilo di mele» → un kilo **de** pommes (non «des pommes»).`,
    examples: [
      ["Le matin, je bois du café avec du lait.", "La mattina bevo caffè con latte."],
      ["Il faut acheter de la farine et des œufs.", "Bisogna comprare farina e uova."],
      ["Je voudrais un kilo de pommes.", "Vorrei un chilo di mele."],
      ["Il y a beaucoup de monde.", "C'è molta gente."],
      ["Je ne bois pas d'alcool.", "Non bevo alcol."],
    ],
    exercises: [
      { p: "Je mange ___ pain.", a: ["du"], e: "pain è maschile: du." },
      { p: "Tu veux ___ eau ?", a: ["de l'"], e: "Davanti a vocale: de l'." },
      { p: "Elle achète ___ viande.", a: ["de la"], e: "viande è femminile: de la." },
      { p: "un litre ___ lait", a: ["de"], e: "Dopo una quantità: de." },
      { p: "Il a beaucoup ___ amis.", a: ["d'"], e: "beaucoup de → d' davanti a vocale." },
      { p: "J'aime ___ chocolat. (in generale)", a: ["le"], e: "Con aimer: articolo determinativo." },
      { p: "«Non compro zucchero» →", a: ["Je n'achète pas de sucre."], c: ["Je n'achète pas de sucre.", "Je n'achète pas du sucre.", "Je n'achète pas sucre."], e: "Negazione → de.", w: { "Je n'achète pas du sucre.": "Dopo pas il partitivo diventa de.", "Je n'achète pas sucre.": "Ci vuole de." } },
    ],
    tags: ["articoli", "quantità"],
  },
  {
    structure: "je me lève · tu te lèves",
    title: "I verbi pronominali e la giornata",
    text: `
      I verbi **pronominali** hanno un pronome riflessivo che cambia con la persona:

      | persona | se lever (alzarsi) | s'appeler (chiamarsi) |
      | je | **me** lève | **m'**appelle |
      | tu | **te** lèves | **t'**appelles |
      | il / elle / on | **se** lève | **s'**appelle |
      | nous | **nous** levons | **nous** appelons |
      | vous | **vous** levez | **vous** appelez |
      | ils / elles | **se** lèvent | **s'**appellent |

      - me, te, se diventano **m', t', s'** davanti a vocale.
      - Negazione: Je **ne me** lève **pas** tôt.
      - Futur proche: Je **vais me** coucher (il pronome segue la persona).

      **Verbi della routine**: se réveiller (svegliarsi), se lever, se laver, se doucher, s'habiller (vestirsi), se préparer, se dépêcher (sbrigarsi), se reposer, se coucher (andare a letto), s'endormir (addormentarsi).

      **Le ore**: Il est sept heures. À sept heures **et demie**. À huit heures **et quart**. À neuf heures **moins le quart**.
    `,
    compare: `Come in italiano («mi alzo»), ma il pronome si elide davanti a vocale (je m'habille) e alcuni verbi sono pronominali solo in una delle due lingue: **se dépêcher** = sbrigarsi; **se promener** = passeggiare; «riposare» = **se reposer**.`,
    examples: [
      ["Je me lève à sept heures.", "Mi alzo alle sette."],
      ["Comment tu t'appelles ?", "Come ti chiami?"],
      ["Les enfants se couchent à neuf heures.", "I bambini vanno a letto alle nove."],
      ["On se dépêche, le train part !", "Sbrighiamoci, il treno parte!"],
      ["Le dimanche, je ne me rase pas.", "La domenica non mi faccio la barba."],
    ],
    exercises: [
      { p: "Je ___ réveille à six heures.", a: ["me"], e: "je → me." },
      { p: "Tu ___ habilles ?", a: ["t'"], e: "te → t' davanti a vocale." },
      { p: "Nous ___ promenons au parc.", a: ["nous"], e: "nous → nous." },
      { p: "Ils ___ couchent tard.", a: ["se"], e: "ils → se." },
      { p: "Non mi alzo: Je ___ ___ lève pas.", a: ["ne me"], e: "ne + pronome + verbo + pas." },
      { p: "Le otto e mezza: huit heures et ___", a: ["demie"], e: "et demie." },
      { p: "«Mi chiamo Roberto» →", a: ["Je m'appelle Roberto."], c: ["Je m'appelle Roberto.", "Je me appelle Roberto.", "Mi appelle Roberto."], e: "me → m' davanti a vocale; il soggetto je è obbligatorio.", w: { "Je me appelle Roberto.": "Davanti a vocale me si elide: m'.", "Mi appelle Roberto.": "Manca il soggetto e mi è italiano." } },
    ],
    tags: ["verbi", "pronomi"],
  },
];
