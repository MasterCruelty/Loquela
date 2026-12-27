// Grammatik A1 — cimbro dei Sette Comuni, «primi passi».
// Forme ed esempi vengono dal dizionario dell'Istituto di Cultura Cimbra di Roana (L. Panieri), nella sua
// grafia normalizzata. Le frasi composte per il corso e le forme dedotte sono segnate «da verificare».

export default [
  {
    structure: "aa · ie · aü · ch · kh · z · v · accento",
    title: "Leggere il cimbro dei Sette Comuni",
    text: `
      Il cimbro dei Sette Comuni (**zimbrisch**) si è parlato per secoli sull'Altopiano di Asiago. Oggi quasi nessuno lo usa più ogni giorno, ma restano libri, registrazioni e un dizionario online. Qui usiamo la grafia di quel dizionario, curato da Luca Panieri.

      | lettere | come si legge | esempi |
      | **aa, uu, üu…** | vocale lunga | jaar (anno), guut (buono), khüu (mucche) |
      | **ie** | i lunga | siech (malato), dierna (ragazza) |
      | **ö, ü** | come in tedesco o in lombardo | schöon (bello), vüf (cinque) |
      | **aü** | «òi» | haüte (oggi), naüje (nuovo) |
      | **ch** | suono raschiato, come in «Bach» | ich (io), machan (fare) |
      | **kh** | k + ch | khint (bambino), khalt (freddo) |
      | **z** | «zz» di «zio» a inizio parola, altrimenti s sorda | zunga (lingua); bazzar (acqua) |
      | **tz** | «zz» di «pazzo» | saltz (sale) |
      | **v** | v italiana | vatar (padre), visch (pesce) |

      **L'accento** cade di regola sulla prima sillaba. Si scrive quando cade altrove (**gamàcht**, fatto) e sul verbo a cui si attacca un pronome (**khìmmich**, vengo).
    `,
    compare: `Molte parole si riconoscono dal **tedesco**: haus = Haus, khint = Kind, bazzar = Wasser, naüje = neu. Ma attenzione: qui la **v** si legge v, non f.`,
    examples: [
      ["'Z haus.", "La casa."],
      ["Dar mann.", "L'uomo."],
      ["Ba khalt!", "Che freddo!"],
      ["De laüte von Sleege.", "La gente di Asiago."],
      ["Vüf khindar.", "Cinque bambini."],
    ],
    exercises: [
      { p: "Come si legge la v di «vatar» (padre)?", a: ["v"], c: ["v", "f", "b"], e: "Nei Sette Comuni la v è una v.", w: { f: "È la lettura tedesca (Vater).", b: "Il suono b si scrive b: bazzar." } },
      { p: "La parola «haüte» (oggi) si legge circa…", a: ["hòite"], c: ["hòite", "ha-ü-te", "hàute"], e: "aü = «òi», come il tedesco heute.", w: { "ha-ü-te": "aü è un solo dittongo.", "hàute": "La ü cambia il suono: non è au." } },
      { p: "La z di «bazzar» (acqua) si legge…", a: ["s sorda"], c: ["s sorda", "come in «zio»", "come in «zero»"], e: "In mezzo alla parola la z è una s sorda.", w: { "come in «zio»": "Solo a inizio parola (zunga) o quando si scrive tz.", "come in «zero»": "Questo suono sonoro non c'entra." } },
      { p: "In «siech» (malato) si sente…", a: ["una i lunga"], c: ["una i lunga", "i + e separate", "una e lunga"], e: "ie = i lunga.", w: { "i + e separate": "La e serve solo ad allungare la i.", "una e lunga": "La e lunga si scrive ee." } },
    ],
    tags: ["pronuncia"],
  },
  {
    structure: "bia stéesto? · bia hòozasto? · ich hòoze… · von bannont khìmmasto?",
    title: "Salutare e presentarsi",
    text: `
      | situazione | cimbro | italiano |
      | di mattina | **Guuten morgont!** | Buongiorno! |
      | di sera | **Guuten aabent!** | Buonasera! |
      | di notte | **Guuta nacht!** | Buonanotte! |
      | congedo | **Bar séghansich!** | Arrivederci! |
      | addio | **Haltabóol!** · **Lébet bóol!** | Addio! |
      | ringraziare | **Vorbaisgòtt!** | Grazie! |

      **Presentarsi**:
      - **Bia hòozasto?** — **Ich hòoze** Anton. (Come ti chiami? — Mi chiamo Anton.)
      - **Bia stéesto?** (Come stai?) — **Bia stéetar?** (Come state? / Come sta?)
      - **Von bannont khìmmasto?** (Da dove vieni?) — **Bar sainan von hia.** (Siamo di qui.)

      Per dare del Lei si usa il **voi**, come un tempo in italiano: **Stéetar Iart bóol?** (Sta bene Lei?)
      «Per favore» si dice spesso con una domanda, **bìlldo?** (vuoi?): Prìngmar an glas milch, **bìlldo?**
    `,
    compare: `**Vorbaisgòtt** contiene la parola **gott** (Dio), come il tedesco meridionale «Vergelt's Gott». **Bar séghansich** è, alla lettera, «ci vediamo».`,
    examples: [
      ["Bia hòozasto?", "Come ti chiami?"],
      ["Ich hòoze Anton un du Hannes.", "Io mi chiamo Anton e tu Hannes."],
      ["Stéetar Iart bóol?", "Sta bene Lei?"],
      ["Prìngmar an glas milch, bìlldo?", "Portami un bicchiere di latte, per favore!"],
      ["Béeldar ist dar öar namo?", "Qual è il vostro nome?"],
    ],
    exercises: [
      { p: "Grazie! → ___", a: ["Vorbaisgòtt!", "Vorbaisgòtt"], e: "Vorbaisgòtt = grazie." },
      { p: "Come ti chiami? Bia ___ ?", a: ["hòozasto"], e: "Bia hòozasto?" },
      { p: "Mi chiamo Anna: Ich ___ Anna.", a: ["hòoze"], e: "ich hòoze = mi chiamo." },
      { p: "Arrivederci! Bar ___ !", a: ["séghansich"], e: "Bar séghansich = ci vediamo." },
      { p: "Incontri una persona anziana che non conosci. Come le chiedi come sta?", a: ["Bia stéetar?"], c: ["Bia stéetar?", "Bia stéesto?", "Bia hòozasto?"], e: "Per la cortesia si usa il voi: stéetar.", w: { "Bia stéesto?": "È la forma con il tu.", "Bia hòozasto?": "Chiede il nome, e dà del tu." } },
    ],
    tags: ["frasi"],
  },
  {
    structure: "ich pin · du pist · ar ist · bar sainan · iart sait · se saint",
    title: "I pronomi e il verbo «sainan» (essere)",
    text: `
      | persona | pronome | sainan (essere) |
      | io | **ich** | **pin** |
      | tu | **du** | **pist** |
      | lui / lei / esso | **èar, ar / si, se / 'z** | **ist** |
      | noi | **bar** | **sainan** |
      | voi, Lei | **iart, ar** | **sait** (anche **saint**) |
      | loro | **se** | **saint** |

      Lui e lei hanno una **forma piena** per dare risalto (**èar**, **si**) e una **breve** per tutti i giorni (**ar**, **se**).
      Il soggetto si esprime: **bar** sainan bèllasche = siamo italiani.

      «C'è» e «ci sono» si fanno con **-ta** (là) attaccato al verbo: **ìsta** (c'è), **sàinta** (ci sono).
    `,
    compare: `Come in tedesco, con la **p** al posto della b: ich bin, du bist → **ich pin, du pist**. «Noi siamo» è **bar sainan**, «loro sono» **se saint**.`,
    examples: [
      ["Bar sainan bèllasche.", "Siamo italiani."],
      ["Si ist junkh.", "Lei è giovane."],
      ["Se saint da.", "Sono lì."],
      ["Bievel khindar sàinta?", "Quanti bambini ci sono?"],
      ["Ich pin von hia.", "Io sono di qui. (da verificare)"],
    ],
    exercises: [
      { p: "Io sono: ich ___", a: ["pin"], e: "ich pin." },
      { p: "Lei è giovane: Si ___ junkh.", a: ["ist"], e: "ist = è." },
      { p: "Siamo italiani: Bar ___ bèllasche.", a: ["sainan"], e: "bar sainan = noi siamo." },
      { p: "Sono lì (loro): Se ___ da.", a: ["saint"], e: "se saint = loro sono." },
      { p: "«Quanti bambini ci sono?» → Bievel khindar ___ ?", a: ["sàinta"], c: ["sàinta", "ìsta", "sainan"], e: "saint + ta = sàinta, ci sono.", w: { "ìsta": "È il singolare: c'è.", sainan: "È la forma di «noi»." } },
      { p: "Quale forma dà risalto a «lui»?", a: ["èar"], c: ["èar", "ar", "se"], e: "èar è la forma piena, ar quella breve.", w: { ar: "È la forma breve, senza risalto.", se: "Vuol dire lei o loro." } },
    ],
    tags: ["verbi", "pronomi"],
  },
  {
    structure: "ich han · du hast · ar hat · bar haban · iart habet · se habent",
    title: "Il verbo «haban» (avere) e l'età",
    text: `
      | persona | haban (avere) |
      | ich | **han** |
      | du | **hast** |
      | ar / se / 'z | **hat** |
      | bar | **haban** |
      | iart | **habet** |
      | se | **habent** |

      Il participio è **gahàt** (avuto).
      **L'età** si dice con haban, come in italiano: Ich **han** draizkh **jaar**. (Ho trent'anni.)
      Anche la fame «si ha»: Ich **han** khòan **hungar**. (Non ho fame.)
    `,
    compare: `Le forme assomigliano al tedesco (ich habe, du hast, er hat), ma per l'età si fa come in **italiano**: «ho trent'anni», non «sono trent'anni».`,
    examples: [
      ["Ich han draizkh jaar.", "Ho trent'anni."],
      ["Se hat an gròozez hèrtze.", "Lei ha un cuore grande."],
      ["Se habent gahàt drai khüu.", "Avevano tre vacche."],
      ["Du hast zbòa diarn.", "Tu hai due ragazze."],
    ],
    exercises: [
      { p: "Ho trent'anni: Ich ___ draizkh jaar.", a: ["han"], e: "ich han." },
      { p: "Tu hai: du ___", a: ["hast"], e: "du hast." },
      { p: "Loro hanno: se ___", a: ["habent"], e: "se habent." },
      { p: "Voi avete: iart ___", a: ["habet"], e: "iart habet." },
      { p: "«Ho vent'anni» →", a: ["Ich han zbòanzkh jaar."], c: ["Ich han zbòanzkh jaar.", "Ich pin zbòanzkh jaar.", "Ich hat zbòanzkh jaar."], e: "L'età si dice con haban, come in italiano.", w: { "Ich pin zbòanzkh jaar.": "Con il verbo essere fa il tedesco, non il cimbro.", "Ich hat zbòanzkh jaar.": "hat è la forma di lui e lei." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "dar mann · de dierna · 'z khint · an guutar / guuta / guutez",
    title: "Tre generi: articoli e aggettivi",
    text: `
      I nomi sono **maschili**, **femminili** o **neutri**. L'articolo cambia:

      | | maschile | femminile | neutro | plurale |
      | il, la… | **dar** mann | **de** dierna | **'z** khint | **de** khindar |
      | un, una | **an** mann | **an** dierna | **an** khint | |

      Davanti a vocale **de** diventa **d'**: d'öoba (la pecora).

      Con **an** l'aggettivo mostra il genere:
      - maschile **-ar**: an guut**ar** mann (un buon uomo)
      - femminile **-a**: an guut**a** nacht (una buona notte)
      - neutro **-ez**: an guut**ez** ross (un buon cavallo)

      Dopo il verbo essere l'aggettivo **non cambia**: de khércha ist **hòach** (la chiesa è alta).
      Alcuni aggettivi si accorciano quando la parola si allunga: gròaz → an gr**òo**zez hèrtze.
    `,
    compare: `È lo schema del **tedesco** (ein guter Mann, eine gute Nacht, ein gutes Pferd), ma con un solo articolo **an** per i tre generi. Il genere può non coincidere con l'italiano: **'z baip** (la donna) è neutro.`,
    examples: [
      ["An guutar mann.", "Un buon uomo."],
      ["Daü ist an schöona dierna.", "Quella è una bella ragazza."],
      ["An naüjez haus.", "Una casa nuova."],
      ["De khércha ist hòach.", "La chiesa è alta."],
      ["An altez baip.", "Una donna vecchia."],
    ],
    exercises: [
      { p: "L'uomo: ___ mann", a: ["dar"], e: "mann è maschile: dar." },
      { p: "Il bambino: ___ khint", a: ["'z", "z", "z'"], e: "khint è neutro: 'z." },
      { p: "La ragazza: ___ dierna", a: ["de"], e: "dierna è femminile: de." },
      { p: "Un uomo vecchio: an ___ mann", a: ["altar"], h: "alt", e: "Maschile: -ar." },
      { p: "Una bella ragazza: an ___ dierna", a: ["schöona"], h: "schöon", e: "Femminile: -a." },
      { p: "«La chiesa è alta» →", a: ["De khércha ist hòach."], c: ["De khércha ist hòach.", "De khércha ist hòogha.", "Dar khércha ist hòach."], e: "Dopo ist l'aggettivo resta uguale.", w: { "De khércha ist hòogha.": "La desinenza si usa davanti al nome, non dopo ist.", "Dar khércha ist hòach.": "khércha è femminile: de." } },
    ],
    tags: ["nomi", "aggettivi"],
  },
  {
    structure: "haus → haüsar · khint → khindar · bocha → bochen · haüsle",
    title: "Plurali e diminutivi",
    text: `
      Il plurale si impara con il nome. I tipi più comuni:

      | tipo | singolare → plurale |
      | **-ar**, spesso con la vocale che cambia | haus → h**aü**s**ar**, khint → khind**ar**, baip → baib**ar**, lant → l**è**nt**ar** |
      | **-e** | hunt → hunt**e**, takh → tag**e**, bèkh → bég**e** |
      | **-en** (nomi in -a, -e) | bocha → boch**en**, puube → puub**en** |
      | solo la vocale | khua → kh**üu** |

      Nota i suoni finali: **baip** ma bai**b**ar, **khint** ma khin**d**ar, **takh** ma ta**g**e. In fondo alla parola b, d, g si induriscono.

      Il **diminutivo** è in **-le** ed è sempre neutro, con plurale in **-len**: haus → **'z haüsle** (la casetta), vógel → **vögalle**, dierna → **diernle**, plurale **diernlen**.
    `,
    compare: `Come in **tedesco** (Haus → Häuser, Kind → Kinder). Il diminutivo ricorda lo svevo e il bavarese «-le, -erl», e nell'uso il nostro «-etto, -ino».`,
    examples: [
      ["Maine khindar!", "Bambini miei!"],
      ["Naün tage.", "Nove giorni."],
      ["An bocha hat siban tage.", "Una settimana ha sette giorni."],
      ["An püuble on an diernle.", "Un bimbo e una bimba."],
      ["De vögallen singent.", "Gli uccellini cantano."],
    ],
    exercises: [
      { p: "Il bambino, i bambini: 'z khint, de ___", a: ["khindar"], e: "khint → khindar: la t torna d." },
      { p: "La casa, le case: 'z haus, de ___", a: ["haüsar"], e: "haus → haüsar, con aü." },
      { p: "Una settimana, due settimane: an bocha, zbòa ___", a: ["bochen"], e: "I nomi in -a fanno -en." },
      { p: "Un giorno, sette giorni: an takh, siban ___", a: ["tage"], e: "takh → tage." },
      { p: "Il plurale di «diernle» (bimba) è…", a: ["diernlen"], c: ["diernlen", "diernlar", "diarn"], e: "I diminutivi in -le fanno -len.", w: { diernlar: "-ar non si usa con i diminutivi.", diarn: "È il plurale di dierna (ragazza)." } },
    ],
    tags: ["nomi"],
  },
  {
    structure: "-e · -est · -et · -an · -et · -ent",
    title: "Il presente",
    text: `
      Al presente si aggiunge una desinenza alla radice. Esempio: **prèchtan** (parlare).

      | persona | prèchtan | khèmman (venire) |
      | ich | prècht**e** | khimm**e** |
      | du | prècht**est** | khimm**est** |
      | ar / se / 'z | prècht**et** | khimm**et** |
      | bar | prècht**an** | khèmm**an** |
      | iart | prècht**et** | khèmm**et** |
      | se | prècht**ent** | |

      La forma «du prèchtest» è costruita sul modello di khimmest e séghest (da verificare).

      In alcuni verbi la **è diventa i** al singolare: khèmman → ich kh**i**mme, èzzan (mangiare) → ar **i**zzet, gèban (dare) → ich g**i**be, ar g**i**t.

      I verbi brevi:

      | persona | tüunan (fare) | steenan (stare) | geenan (andare) |
      | ich | **tüa** | **stèa** | **gèa** |
      | du | **tüust** | **steest** | geest (da verificare) |
      | ar / se / 'z | **tüut** | **steet** | **geet** |
      | bar | **tüunan** | **steenan** | **geenan** |
      | se | **tüunt** | **steent** | **geent** |

      Il presente vale spesso anche per il **futuro**: Ich khimme morgen = verrò domani.
    `,
    compare: `Il cambio è → i è lo stesso del **tedesco** (geben → er gibt, essen → er isst). A differenza del tedesco, «noi» e «loro» sono diversi: bar prèchtan, se prècht**ent**.`,
    examples: [
      ["Ich lébe mettar main faméjen.", "Vivo con la mia famiglia."],
      ["Ich och prèchte zimbrisch.", "Anch'io parlo cimbro."],
      ["Du steest, ich gèa.", "Tu rimani, io vado."],
      ["Ich khimme morgen.", "Verrò domani."],
      ["De zìmbrischen laüte prèchtent zimbro.", "I cimbri parlano il cimbro."],
    ],
    exercises: [
      { p: "Io parlo cimbro: Ich ___ zimbrisch.", a: ["prèchte"], h: "prèchtan", e: "ich: -e." },
      { p: "Verrò domani: Ich ___ morgen.", a: ["khimme"], h: "khèmman", e: "La è diventa i: khimme." },
      { p: "Loro parlano: se ___", a: ["prèchtent"], h: "prèchtan", e: "se: -ent." },
      { p: "Tu rimani, io vado: Du steest, ich ___", a: ["gèa"], h: "geenan", e: "ich gèa." },
      { p: "Abitiamo in una casa vecchia: Bar ___ in an altz haus.", a: ["hèrbigan"], h: "hèrbigan", e: "bar: -an, uguale all'infinito." },
      { p: "«Lui dà» è…", a: ["ar git"], c: ["ar git", "ar gèbet", "ar gibe"], e: "gèban: ich gibe, du gist, ar git.", w: { "ar gèbet": "gèbet è la forma di «voi».", "ar gibe": "gibe è la forma di «io»." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "hàsto? · stéetar? · khìmmich · géebar · hàbantza",
    title: "Domande e pronomi attaccati al verbo",
    text: `
      Nelle domande il pronome va **dopo** il verbo e **si attacca**. Il verbo prende l'accento scritto:

      | persona | attaccato | esempio |
      | ich | **-ich** | hàn**ich**, khìmm**ich** |
      | du | **-to** (-do dopo l e n) | hàs**to**, khìmmas**to**, bìll**do** |
      | ar (lui) | **-ar** | ìs**ar**, hàtt**ar** |
      | se (lei) | **-se, -ze** | ìs**se**, hàt**ze** |
      | 'z | **-z** | màchet**z** |
      | bar | **-bar** | gée**bar**, sài**bar** |
      | ar (voi) | **-ar** | stéet**ar**, hàbat**ar** |
      | se (loro) | **-za** | hàbant**za**, sàint**za** |

      Succede anche nelle frasi normali, quando **un'altra parola sta al primo posto**:
      - **Haint** khìmmich. (Stasera vengo.)
      - **Hèmmest** géebar hòam. (Ora andiamo a casa.)

      **Parole per domandare**: **bèar** (chi), **baz** (che cosa), **bia** (come), **ba** (dove), **von bannont** (da dove), **bénne** (quando), **ambrùmme** (perché), **bievel** (quanto), **béeldar** (quale).
    `,
    compare: `Il verbo resta al **secondo posto**, come in tedesco (heute Abend komme ich). Nel parlato tedesco e bavarese succede qualcosa di simile: «hast du» → «haste». Molte domande ricordano anche il veneto, che dice «gheto?» (hai tu?).`,
    examples: [
      ["Bèar pìsto?", "Chi sei?"],
      ["Baz tüusto?", "Che cosa fai?"],
      ["Ba géebar haint?", "Dove andiamo stasera?"],
      ["Bénne khìmmasto zo vènnamich?", "Quando vieni a trovarmi?"],
      ["Haint khìmmich, pàitmar!", "Stasera vengo, aspettami!"],
      ["Ambrùmme tüusto asò? Ambrùmme 'z gavàllamar.", "Perché fai così? Perché mi piace."],
    ],
    exercises: [
      { p: "Chi sei? Bèar ___ ?", a: ["pìsto"], e: "pist + to = pìsto." },
      { p: "Che cosa fai? ___ tüusto?", a: ["Baz"], e: "baz = che cosa." },
      { p: "Stasera vengo: Haint ___", a: ["khìmmich"], e: "Con haint al primo posto, il pronome si attacca: khimme + ich." },
      { p: "Ora andiamo a casa: Hèmmest ___ hòam.", a: ["géebar"], e: "geen + bar = géebar." },
      { p: "Hai? ___", a: ["hàsto", "hàsto?"], e: "hast + to = hàsto." },
      { p: "«Ba géebar haint?» significa…", a: ["Dove andiamo stasera?"], c: ["Dove andiamo stasera?", "Quando andiamo a casa?", "Chi viene stasera?"], e: "ba = dove, géebar = andiamo, haint = stasera.", w: { "Quando andiamo a casa?": "Quando = bénne; a casa = hòam.", "Chi viene stasera?": "Chi = bèar; viene = khimmet." } },
    ],
    tags: ["domande", "pronomi"],
  },
  {
    structure: "nèt · nia · khòan · khòaz · nicht",
    title: "Dire di no e ordinare le parole",
    text: `
      **Non** è **nèt** e va **dopo** il verbo: Ich man **nèt** geenan. (Non posso andare.)

      | cimbro | italiano | esempio |
      | **nèt** | non | Morgen khìmmich **nèt**. |
      | **nia** | mai | Hèmmest odar **nia**. |
      | **khòan** + nome | nessuno, niente | Ich han **khòan** hungar. |
      | **khòaz** | nessuno | Ich khénne **khòome**. (oggetto) |
      | **nicht** | niente | Khöt **nicht** khòome! |

      Khòan si comporta come un aggettivo: khòon**dar** bint (niente vento), èrbot ìsta gabeest khòon**a** (lavoro non ce n'era).

      Per rispondere: **ja** e, con più forza, **bulle** (sì, certo); **na** e **nijet** (no).

      **L'ordine delle parole** è vicino all'italiano: infinito e participio stanno subito dopo il verbo, non in fondo come in tedesco.
      Se habent **gahàt** drai khüu. (Avevano tre vacche.)
    `,
    compare: `Il tedesco direbbe «sie haben drei Kühe gehabt», con il participio alla fine. Il cimbro mette le parole come l'**italiano**: hanno · avuto · tre vacche. Attenzione a **nicht**: in cimbro vuol dire «niente», non «non».`,
    examples: [
      ["Ich man nèt geenan.", "Non posso andare."],
      ["Ich khénne khòome.", "Non conosco nessuno."],
      ["Khöt nicht khòome!", "Non dire niente a nessuno!"],
      ["Na, met diar khìmmich nèt.", "No, con te non vengo."],
      ["Morgen khìmmich nèt, übarmorgen bulle.", "Domani non vengo, dopodomani sì."],
    ],
    exercises: [
      { p: "Non posso andare: Ich man ___ geenan.", a: ["nèt"], e: "nèt dopo il verbo." },
      { p: "Non ho fame: Ich han ___ hungar.", a: ["khòan"], e: "Davanti a un nome: khòan." },
      { p: "Adesso o mai: Hèmmest odar ___", a: ["nia"], e: "nia = mai." },
      { p: "In cimbro «nicht» vuol dire…", a: ["niente"], c: ["niente", "non", "mai"], e: "nicht = niente; «non» è nèt.", w: { non: "Così in tedesco; in cimbro «non» è nèt.", mai: "Mai = nia." } },
      { p: "«Avevano tre vacche» →", a: ["Se habent gahàt drai khüu."], c: ["Se habent gahàt drai khüu.", "Se habent drai khüu gahàt.", "Se drai khüu habent gahàt."], e: "Il participio segue subito l'ausiliare.", w: { "Se habent drai khüu gahàt.": "È l'ordine del tedesco.", "Se drai khüu habent gahàt.": "Il verbo sta al secondo posto." } },
    ],
    tags: ["negazione", "ordine"],
  },
  {
    structure: "bill · man · müzz · khann + infinito",
    title: "Volere, potere, dovere, sapere",
    text: `
      | persona | béllan (volere) | mögan (potere) | müzzan (dovere) |
      | ich | **bill** | **man** | **müzz** |
      | du | **bill** | **man** | **müzz** (anche **müst**) |
      | ar / se / 'z | **bill** | **man** | **müzz** |
      | bar | **béllan** | **mögan** | **müzzan** |
      | iart | **béllt** | **möget** | |
      | se | **béllnt** | **mögent** | **müzzent** |

      Le tre persone del singolare sono uguali. Accanto a man si trova **makh**.
      L'infinito segue subito, senza zo: Ich **müzz geenan** zo misse. (Devo andare a messa.)

      **Béllan** forma anche il **futuro**: 'Z **bill règanan** = pioverà. **Béllan bóol** vuol dire voler bene: Si bill bóol allen.

      **Sapere** sono due verbi:
      - **bizzan**, sapere una cosa: ich **bòaz**
      - **khunnan**, saper fare: ich **khann**, domanda **khànndo?**
      Khànndo prèchtan bèllosch? (Sai parlare italiano?)
    `,
    compare: `Si riconoscono wollen (ich will), mögen, müssen, können. Ma **man** qui è «posso», non il pronome tedesco «man» né «uomo», che è **mann**.`,
    examples: [
      ["Du man khèmman.", "Puoi venire."],
      ["Ich müzz geenan zo misse.", "Devo andare a messa."],
      ["Bìlldo an òa haüte odar an hénna morgen?", "Vuoi un uovo oggi o una gallina domani?"],
      ["Khànndo prèchtan bèllosch?", "Sai parlare l'italiano?"],
      ["Ich bòaz mintzikh prèchtan.", "So parlare poco."],
      ["Höar bìllich schraiban éppazen.", "Quest'anno scriverò qualcosa."],
    ],
    exercises: [
      { p: "Puoi venire: Du ___ khèmman.", a: ["man", "makh"], e: "mögan: du man." },
      { p: "Devo andare a messa: Ich ___ geenan zo misse.", a: ["müzz"], e: "müzzan: ich müzz." },
      { p: "Loro vogliono: se ___", a: ["béllnt"], e: "se béllnt." },
      { p: "Pioverà: 'Z ___ règanan.", a: ["bill"], e: "béllan + infinito = futuro." },
      { p: "Sai parlare cimbro? ___ prèchtan zimbrisch?", a: ["Khànndo"], c: ["Khànndo", "Hàsto", "Bìlldo"], e: "Saper fare = khunnan: khann + du = khànndo.", w: { "Hàsto": "Vuol dire «hai?».", "Bìlldo": "Vuol dire «vuoi?»." } },
    ],
    tags: ["verbi", "modali"],
  },
  {
    structure: "me manne · metten khindarn · dar main sun · von Sleege",
    title: "Preposizioni, dativo e possessivi",
    text: `
      Dopo **met** (con), **von** (di, da), **zo** (a) si usa il **dativo**. L'articolo cambia e si fonde con la preposizione, come «con il» → «col»:

      | | maschile e neutro | femminile | plurale |
      | a, di | **me** (-e) | **dar** | **in** (-n) |
      | met | **memme** hunte | **mettar** milche | **metten** khindarn |
      | von | **vomme** jaare | **von dar** khérchen | **von** libarn |

      Il nome prende spesso una **-e** (haus → in haus**e**) o una **-en** al femminile (faméja → mettar faméj**en**).
      Il **me** da solo vale «al» e «del»: Git in libarn **me** schuular! (Dai il libro allo scolaro!)

      **I luoghi**: **ka** Sleege (ad Asiago), **von** Robaan (di Roana), **kan** miar (da me), **zo** hause (verso casa).

      **I possessivi** vogliono l'articolo, come in italiano, e davanti al nome main, dain e sain non cambiano:
      **dar main** sun, **de main** faméja, **'z main** haus, **de main** khindar.
      Önjar (nostro) e öar (vostro) al plurale prendono -n: d'öar**n** khindar.
    `,
    compare: `«Mio figlio» in tedesco è «mein Sohn», senza articolo. Il cimbro fa come l'italiano e il veneto: **il mio** → dar main. **Sain** vale per «suo» (di lui e di lei) e per «loro».`,
    examples: [
      ["Ich lébe mettar main faméjen.", "Vivo con la mia famiglia."],
      ["Ich pin gant metten khindarn.", "Sono andato coi bambini."],
      ["De dain faméja ist gròaz.", "La tua famiglia è numerosa."],
      ["'Z öar haus ist alt.", "La vostra casa è vecchia. (da verificare)"],
      ["Den saaztige géech inn ka Sleege.", "Sabato vado ad Asiago."],
    ],
    exercises: [
      { p: "La mia casa: 'z ___ haus", a: ["main"], e: "'z main haus." },
      { p: "Mio figlio: ___ main sun", a: ["dar"], e: "Con l'articolo, come «il mio»." },
      { p: "Coi bambini: ___ khindarn", a: ["metten"], e: "met + in = metten, al plurale." },
      { p: "Ad Asiago: ___ Sleege", a: ["ka"], e: "ka = a, verso un luogo." },
      { p: "In casa: in ___", a: ["hause"], h: "haus", e: "Dativo in -e: in hause." },
      { p: "«La tua famiglia» →", a: ["de dain faméja"], c: ["de dain faméja", "dain faméja", "dar dain faméja"], e: "Articolo + dain; faméja è femminile.", w: { "dain faméja": "Manca l'articolo.", "dar dain faméja": "dar è maschile." } },
    ],
    tags: ["preposizioni", "casi", "possessivi"],
  },
  {
    structure: "ich han + ga-…-et · ich pin gant",
    title: "Il passato prossimo",
    text: `
      Si forma con **haban** o **sainan** + participio. Il participio ha **ga-** davanti e di solito **-et** o **-t** in fondo:
      spiilan → **gaspiilt**, slaafan → **gaslaafet**, prèchtan → **gaprèchtet**.

      | infinito | participio | |
      | machan | **gamàcht** | fatto |
      | tüunan | **gatànt** | fatto |
      | èzzan | **gèzzt** | mangiato |
      | trinkhan | **gatrùnkhet** | bevuto |
      | séghan | **gasècht** | visto |
      | khödan | **khöt** | detto |
      | lirnan | **galìrnet** | imparato |
      | vorsteenan | **vorstànt** | capito |

      Con **sainan** vanno i verbi di movimento e di stato, come in italiano:
      geenan → **gant** (o ganget), khèmman → **khènt** (o khèmmet), sainan → **gabeest** (stato).

      Il ga- manca in khöt, khènt e nei verbi che cominciano con vor-: vorstànt.

      Questo tempo copre anche il nostro imperfetto: Se **habent gahàt** drai khüu = avevano tre vacche.
    `,
    compare: `**Ga-** corrisponde al tedesco **ge-** (gemacht, geschlafen). La scelta tra haban e sainan è quasi sempre quella dell'italiano: ho mangiato, sono andato.`,
    examples: [
      ["Ar hat gatànt bóol.", "Ha fatto bene."],
      ["Bèar ist khèmmet haüte?", "Chi è venuto oggi?"],
      ["Ba pìsto gabeest?", "Dove sei stato?"],
      ["Hàbatar vorstànt?", "Avete capito?"],
      ["Bar haban gaspiilt.", "Abbiamo giocato."],
      ["De manne saint ganget.", "Gli uomini sono partiti."],
    ],
    exercises: [
      { p: "Abbiamo giocato: Bar haban ___", a: ["gaspiilt"], h: "spiilan", e: "ga- + spiil + t." },
      { p: "Ho detto: Ich han ___", a: ["khöt"], h: "khödan", e: "Senza ga-: khöt." },
      { p: "Sono andato coi bambini: Ich ___ gant metten khindarn.", a: ["pin"], e: "Con i verbi di movimento: sainan." },
      { p: "Dove sei stato? Ba pìsto ___ ?", a: ["gabeest", "gabést"], h: "sainan", e: "gabeest = stato." },
      { p: "Avete capito? ___ vorstànt?", a: ["Hàbatar"], e: "habet + ar = hàbatar." },
      { p: "«Ha fatto bene» →", a: ["Ar hat gatànt bóol."], c: ["Ar hat gatànt bóol.", "Ar ist gatànt bóol.", "Ar hat bóol tüunan."], e: "tüunan → gatànt, con haban.", w: { "Ar ist gatànt bóol.": "«Fare» vuole haban, come in italiano.", "Ar hat bóol tüunan.": "Serve il participio, non l'infinito." } },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "òan, zbeen, drai… · umme vüf óarn · den vraitige · amme sùmare",
    title: "Numeri, ore, giorni e stagioni",
    text: `
      | 1–10 | 11–20 | |
      | **òan, òona, òaz** · **zbeen, zbòa** · **drai** · **viar** · **vüf** | **ölf** · **zbölf** · **draitzan** · **viartzan** · **vüuzan** | |
      | **sèks** · **siban** · **acht** · **naün** · **zèghan** | **sèchzan** · **achtzan** · **naüntzan** · **zbòanzkh** | |

      Poi **draizkh** (30), **viarzkh** (40), **hundart** (100), **tausinkh** (1000). Il 17 non è riportato dal dizionario consultato.
      - **Uno e due** cambiano con il genere: **zbeen** è maschile (zbeen vischar), **zbòa** femminile e neutro (zbòa óarn).
      - **Da soli**, senza nome, i numeri prendono spesso **-e**: vünve, sèkse, zèghane.
      - Le unità vengono **prima** delle decine: **zbeenondraizkh** (32), «due e trenta».

      **Le ore**: **umme** vüf **óarn** (alle cinque), an zbòa óarn (alle due).
      **I giorni**: **den** + nome in -ige: **den vraitige** (venerdì), **den sùntige** (domenica).
      **Le stagioni**: **amme** + dativo: **amme sùmare** (d'estate), **amme bìntare** (d'inverno).

      **Il tempo che fa**: Haüte màchetz **barm** (oggi fa caldo), màchetz **khalt** (fa freddo), da **règentz** (piove).
    `,
    compare: `Le decine rovesciate sono quelle del **tedesco** (zweiunddreißig). Alcuni giorni hanno nomi bavaresi: **èrtakh** (martedì) e **fiistakh** (giovedì) non assomigliano a Dienstag e Donnerstag. E «fa caldo» si dice con «fare», come in **italiano**.`,
    examples: [
      ["Umme vüf óarn rüufmar!", "Alle cinque chiamami!"],
      ["Den sùntige géebar zo misse.", "Domenica andremo a messa."],
      ["Haüte màchetz barm.", "Oggi fa caldo."],
      ["Amme bìntare màchetz khalt.", "D'inverno fa freddo."],
      ["'Z jaar duraart zbölf mànade.", "L'anno dura dodici mesi."],
      ["Zbeen vischar.", "Due pesci."],
    ],
    exercises: [
      { p: "Cinque bambini: ___ khindar", a: ["vüf"], e: "Davanti al nome: vüf." },
      { p: "Venti giorni: ___ tage", a: ["zbòanzkh"], e: "zbòanzkh = venti." },
      { p: "Oggi fa caldo: Haüte ___ barm.", a: ["màchetz"], e: "machet + 'z = màchetz." },
      { p: "Ci vedremo venerdì: Den ___ séghabarsich.", a: ["vraitige"], h: "vraitakh", e: "den vraitige = venerdì." },
      { p: "D'estate: amme ___", a: ["sùmare"], h: "sumar", e: "amme sùmare." },
      { p: "«Alle due» si dice…", a: ["an zbòa óarn"], c: ["an zbòa óarn", "an zbeen óarn", "den zbòa óarn"], e: "óar è femminile: zbòa.", w: { "an zbeen óarn": "zbeen è la forma maschile.", "den zbòa óarn": "den si usa con i giorni." } },
    ],
    tags: ["numeri", "tempo"],
  },
  {
    structure: "Sette Comuni ↔ Luserna",
    title: "Due varianti a confronto",
    text: `
      Il cimbro dei Sette Comuni e quello di Luserna hanno la stessa origine, ma si sono allontanati. Se segui tutti e due i corsi, ecco le differenze più visibili:

      | | Sette Comuni | Luserna |
      | io sono, noi siamo | **ich pin, bar sainan** | i pin, biar soin |
      | io ho, noi abbiamo | **ich han, bar haban** | i hån, biar håm |
      | fatto | **ga**màcht | **ge**macht |
      | la, i | **de** | **di** |
      | mio | **main** | moi |
      | non | **nèt** | nèt |
      | con | **met** | pitt |
      | anno | **jaar** | djar |
      | nuovo | **naüje** | naüge |
      | due, dieci | **zbeen / zbòa, zèghan** | zboa, zene |
      | grazie | **vorbaisgòtt** | vorgèllz gott |
      | la lettera v | v | f |

      In generale i Sette Comuni conservano forme **più antiche e più lunghe**: ga-, le vocali lunghe, le desinenze in -an e -ent.
    `,
    compare: `Le due parlate non si mescolano: ognuna ha la sua grafia e il suo istituto, a **Roana** e a **Luserna**. Per questo in Loquela sono due corsi separati, ognuno con i suoi progressi.`,
    examples: [
      ["Bar sainan von hia.", "Siamo di qui. (Sette Comuni)"],
      ["Ich han draizkh jaar.", "Ho trent'anni. (Sette Comuni)"],
      ["Met miar.", "Con me. (Sette Comuni)"],
    ],
    exercises: [
      { p: "Quale frase è dei Sette Comuni?", a: ["Bar sainan bèllasche."], c: ["Bar sainan bèllasche.", "Biar soin belesch."], e: "bar sainan è dei Sette Comuni.", w: { "Biar soin belesch.": "biar soin è la forma di Luserna." } },
      { p: "Il prefisso del participio nei Sette Comuni è…", a: ["ga-"], c: ["ga-", "ge-"], e: "gamàcht, gatànt, gahàt.", w: { "ge-": "Così a Luserna (gemacht) e in tedesco." } },
      { p: "«Con me» nei Sette Comuni: ___ miar", a: ["met", "Met"], e: "met; a Luserna pitt." },
      { p: "«Grazie» nei Sette Comuni: ___", a: ["vorbaisgòtt", "Vorbaisgòtt!"], e: "vorbaisgòtt; a Luserna vorgèllz gott." },
    ],
    tags: ["varianti"],
  },
];
