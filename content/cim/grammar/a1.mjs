// Grammatik A1 — cimbro di Luserna, «primi passi».
// Ogni forma viene da una fonte pubblica (vedi Crediti). Dove le fonti non bastano, il testo lo dice
// con «da verificare»: il riferimento resta la grammatica di Panieri e i corsi del Kulturinstitut Lusérn.

export default [
  {
    structure: "å · ò · è · kh · sch · z · v · tsch · dj",
    title: "Leggere il cimbro di Luserna",
    text: `
      Il cimbro di Luserna (**zimbrisch**) è una parlata tedesca antica, vissuta per secoli accanto all'italiano. La grafia ufficiale è quella del Kulturinstitut Lusérn: si legge quasi come si scrive.

      | lettere | come si legge | esempi |
      | **å** | o aperta, leggermente nasale (da un'antica a davanti a nasale) | lånt (paese), nåm (nome), månn (uomo) |
      | **ò, è** | o ed e aperte; l'accento si scrive solo quando serve | nèt (non), vakåntza |
      | **ö, ü** | come in tedesco o in lombardo | höarn (sentire), vünve (cinque) |
      | **oi, ou** | dittonghi con la prima vocale aperta | boi (vino), moi (mio) |
      | **kh** | k aspirata (kh-) | khinn (bambino), khatz (gatto) |
      | **sch** | sibilante sorda, più debole del «sc» italiano | schual (scuola), schraim (scrivere) |
      | **s** | sonora tra vocali e a inizio parola; sorda nei prestiti italiani | |
      | **z** | affricata «zz» a inizio parola, altrimenti sibilante | zboa (due), zene (dieci) |
      | **v** | si legge **f**, come in tedesco (da verificare con l'audio KIL) | vünve (cinque), vuks (volpe) |
      | **tsch, dj** | c e g dolci italiane | tschell (amico), djar (anno), famildja |

      Nell'ordine alfabetico å, ö, ü valgono come a, o, u.
    `,
    compare: `Molte parole si riconoscono pensando al **tedesco** (haus = Haus, khinn = Kind, månn = Mann, bazzar = Wasser) e molte altre all'**italiano** (vakåntza, famildja, febràro). Attenzione a **v = f**: vünve si legge «fünve», come il tedesco fünf.`,
    examples: [
      ["Z' haus.", "La casa."],
      ["Dar månn.", "L'uomo."],
      ["Z' khinn.", "Il bambino."],
      ["Di schual.", "La scuola."],
      ["Vünve.", "Cinque."],
    ],
    exercises: [
      { p: "Come si legge la v di «vünve»?", a: ["f"], c: ["f", "v", "b"], e: "Come in tedesco, v = f.", w: { v: "La v cimbra non è la v italiana.", b: "La b si scrive b (bazzar)." } },
      { p: "«kh» in «khinn» è…", a: ["una k aspirata"], c: ["una k aspirata", "una h", "una c dolce"], e: "kh = k aspirata.", w: { "una h": "La k si sente.", "una c dolce": "La c dolce si scrive tsch." } },
      { p: "La parola «tschell» (amico) comincia con il suono…", a: ["c dolce"], c: ["c dolce", "s", "z"], e: "tsch = c dolce italiana.", w: { s: "Si scrive tsch, non s.", z: "z è un'affricata come in «zio»." } },
      { p: "La å di «lånt» è…", a: ["una o aperta un po' nasale"], c: ["una o aperta un po' nasale", "una a lunga", "una u"], e: "å viene da un'antica a davanti a nasale.", w: { "una a lunga": "Si scrive a ma si pronuncia o aperta.", "una u": "No: è una o aperta." } },
    ],
    tags: ["pronuncia"],
  },
  {
    structure: "i grüazte · bia hoazto? · i hoaz… · vo bo khisto?",
    title: "Salutare e presentarsi",
    text: `
      | situazione | cimbro | italiano |
      | saluto informale | **I grüazte!** | Ciao! |
      | di giorno | **Guatn tage!** | Buongiorno! |
      | di mattina | **Guatn mòrgas!** | Buongiorno! |
      | di sera | **Guatn abas!** | Buonasera! |
      | di notte | **Guata nacht!** | Buonanotte! |
      | congedo | **Bar sengaz!** | Arrivederci! |
      | ringraziare | **Vorgèllz gott!** | Grazie! |

      **Presentarsi**:
      - **Bia hoazto?** — **I hoaz** Roberto. (Come ti chiami? — Mi chiamo Roberto.)
      - **Bia steasto?** — **I stea gerècht**, vorgèllz gott. (Come stai? — Sto bene, grazie.)
      - **Un du, vo bo khisto?** (E tu, da dove vieni?) — **I pin belesch.** (Sono italiano.)
      - **Biavl djar hasto?** — **I hån** … **djar**. (Quanti anni hai? — Ho … anni.)

      Le fonti scrivono «grazie» in due modi: **vorgèllz gott** (notiziario del Comune) e «vorgell'z gott» (dizionario della scuola). Il saluto del mattino compare come «guatn mòrgas» e «guatn mòrgan»: da verificare.
    `,
    compare: `Come in tedesco «Grüß Gott» e «Vergelt's Gott»: **i grüazte** (ti saluto) e **vorgèllz gott** («che Dio te ne renda merito»). E come nel tedesco parlato, il «tu» si attacca al verbo: **hasto** = hast du (hai tu), **steasto** = stai tu.`,
    examples: [
      ["I grüazte! Bia hoazto?", "Ciao! Come ti chiami?"],
      ["I hoaz Roberto. Un du, vo bo khisto?", "Mi chiamo Roberto. E tu, da dove vieni?"],
      ["Bia steasto? — I stea gerècht, vorgèllz gott.", "Come stai? — Sto bene, grazie."],
      ["Biavl djar hasto?", "Quanti anni hai?"],
      ["Guate Boinichtn un a guatz naügez djar!", "Buon Natale e buon anno!"],
    ],
    exercises: [
      { p: "Grazie! ___ gott!", a: ["Vorgèllz", "Vorgellz", "Vorgell'z"], e: "Vorgèllz gott = grazie." },
      { p: "Come ti chiami? Bia ___ ?", a: ["hoazto"], e: "Bia hoazto?" },
      { p: "Mi chiamo Anna: I ___ Anna.", a: ["hoaz"], e: "I hoaz = mi chiamo." },
      { p: "Sto bene: I stea ___", a: ["gerècht", "gerecht"], e: "I stea gerècht." },
      { p: "Arrivederci! Bar ___ !", a: ["sengaz"], e: "Bar sengaz!" },
      { p: "«Vo bo khisto?» significa…", a: ["Da dove vieni?"], c: ["Da dove vieni?", "Dove vai?", "Come stai?"], e: "vo = da, bo = dove, khisto = vieni tu.", w: { "Dove vai?": "khisto viene da khemmen (venire).", "Come stai?": "Sarebbe «Bia steasto?»." } },
    ],
    tags: ["frasi"],
  },
  {
    structure: "i pin · du pist · er iz · biar soin · iar sait · se soin",
    title: "I pronomi soggetto e il verbo «soin» (essere)",
    text: `
      | persona | pronome | soin (essere) |
      | io | **i** | **pin** |
      | tu | **du** | **pist** |
      | lui / lei / esso | **er / si / iz** | **iz** |
      | noi | **biar** | **soin** |
      | voi | **iar** | **sait** |
      | loro | **se** | **soin** |

      - **I pin** belesch. (Sono italiano.)
      - **'Z iz** nacht. (È notte.) — **'z** è la forma breve di **iz** (esso).
      - Dise kürs **soin** khent augilekk vo Kulturinstitut Lusérn. (Questi corsi sono stati ideati dal Kulturinstitut Lusérn.)

      Il **soggetto si esprime sempre**, come in tedesco: «sono italiano» → **i** pin belesch.
      Nel parlato i pronomi hanno anche **forme brevi attaccate al verbo** (enclitiche): **-ar** (lui), **-se** (lei), **-bar** (noi). Es.: Benn **izz=ar** gerift? (Quando è arrivato?). Le vedremo man mano.
    `,
    compare: `Le forme sono quelle del tedesco con la **p** al posto della b: «ich bin, du bist» → **i pin, du pist**. «Noi siamo» è **biar soin** (tedesco wir sind, bavarese mir san).`,
    examples: [
      ["I pin belesch.", "Sono italiano."],
      ["'Z iz nacht.", "È notte."],
      ["Dar snea iz dar rast vodar natùr.", "La neve è il riposo della natura."],
      ["Di laüt soin in lånt.", "La gente è in paese. (da verificare)"],
    ],
    exercises: [
      { p: "Io sono: i ___", a: ["pin"], e: "i pin." },
      { p: "Tu sei: du ___", a: ["pist"], e: "du pist." },
      { p: "È notte: 'Z ___ nacht.", a: ["iz"], e: "iz = è." },
      { p: "Voi siete: iar ___", a: ["sait"], e: "iar sait." },
      { p: "Noi siamo: biar ___", a: ["soin"], e: "biar soin (uguale a «loro sono»)." },
      { p: "Noi: ___", a: ["biar"], e: "biar = noi (tedesco wir)." },
      { p: "«Sono italiano» →", a: ["I pin belesch."], c: ["I pin belesch.", "Pin belesch.", "I iz belesch."], e: "Il soggetto si esprime, e con «i» il verbo è pin.", w: { "Pin belesch.": "In cimbro il pronome soggetto non si omette.", "I iz belesch.": "iz è la 3ª persona." } },
    ],
    tags: ["verbi", "pronomi"],
  },
  {
    structure: "i hån · du hast · er hatt · biar håm · iar hatt · se håm",
    title: "Il verbo «håm» (avere) e l'età",
    text: `
      | persona | håm (avere) |
      | i | **hån** |
      | du | **hast** |
      | er / si / iz | **hatt** |
      | biar | **håm** |
      | iar | **hatt** |
      | se | **håm** |

      Il participio è **gehatt** (avuto).
      **L'età** si dice con håm, come in italiano: **Biavl djar hasto?** — **I hån** zbuantzkh **djar**. (Quanti anni hai? — Ho vent'anni.)
      Con håm si forma anche il passato della maggior parte dei verbi: Dar pua **hatt** gesek in has. (Il ragazzo ha visto la lepre.)
    `,
    compare: `Come il tedesco «ich habe, du hast, er hat», ma per l'età il cimbro fa come l'italiano: «ho vent'anni» (**i hån … djar**), non «sono vent'anni» come in tedesco (ich bin zwanzig).`,
    examples: [
      ["Biavl djar hasto?", "Quanti anni hai?"],
      ["Dar pua hatt gesek in has.", "Il ragazzo ha visto la lepre."],
      ["Aniaglaz khinn hatt rècht zo leba åna pensìarn.", "Ogni bambino ha diritto a vivere senza pensieri."],
    ],
    exercises: [
      { p: "Io ho: i ___", a: ["hån", "han"], e: "i hån." },
      { p: "Tu hai: du ___", a: ["hast"], e: "du hast." },
      { p: "Lui ha: er ___", a: ["hatt"], e: "er hatt." },
      { p: "Noi abbiamo: biar ___", a: ["håm", "ham"], e: "biar håm." },
      { p: "Quanti anni hai? Biavl djar ___ ?", a: ["hasto"], e: "hasto = hast + du." },
      { p: "Participio di håm: ___", a: ["gehatt"], e: "gehatt = avuto." },
    ],
    tags: ["verbi"],
  },
  {
    structure: "dar månn · di diarn · z' khinn · di khindar",
    title: "Gli articoli e il genere",
    text: `
      Il cimbro ha **tre generi**, come il tedesco. L'articolo determinativo:

      | | maschile | femminile | neutro | plurale |
      | soggetto | **dar** månn | **di** diarn | **z'** khinn | **di** khindar |
      | oggetto e complemento di termine | **in** månn | **di** diarn / **dar** diarn (a lei) | **z'** khinn / **in** khinn (a lui) | **di** / **in** (dativo) |

      - **Dar** pua hatt gesek **in** vuks. (Il ragazzo ha visto la volpe.) — maschile: dar soggetto, in oggetto.
      - Dar pua hatt gètt in libar **dar muatar**. (… ha dato il libro alla madre) — femminile al dativo: **dar**.
      - L'articolo neutro si scrive **z'** o **'z**: z' khinn, 'z vich.
      - Anche i **nomi propri** prendono l'articolo: **dar** Mario, **di** Maria.

      **Indeterminativo**: **a** (a guatz naügez djar), **an** davanti a un aggettivo all'accusativo (an roatn auto); per il maschile accusativo le fonti mostrano anche **in** (Er hatt gesek **in** has = ha visto una lepre). Il paradigma completo è da verificare sulla grammatica di Panieri.
    `,
    compare: `Il genere segue quasi sempre il **tedesco**, non l'italiano: **z' haus** (das Haus), **di khatz** (die Katze), **dar snea** (der Schnee). Il «di» femminile e plurale assomiglia al tedesco die. Come nei dialetti tedeschi, **dar** serve anche per il femminile al dativo.`,
    examples: [
      ["Dar månn, di diarn, z' khinn.", "L'uomo, la donna, il bambino."],
      ["Di månnen, di khindar.", "Gli uomini, i bambini."],
      ["Dar pua hatt gesek in vuks in balt.", "Il ragazzo ha visto la volpe nel bosco."],
      ["Dar pua hatt gètt in libar dar muatar.", "Il ragazzo ha dato il libro alla madre."],
    ],
    exercises: [
      { p: "___ månn (l'uomo)", a: ["dar"], e: "Maschile: dar." },
      { p: "___ khinn (il bambino)", a: ["z'", "'z", "z"], e: "Neutro: z'." },
      { p: "___ schual (la scuola)", a: ["di"], e: "Femminile: di." },
      { p: "Plurale: ___ khindar", a: ["di"], e: "Plurale: di per tutti i generi." },
      { p: "Il ragazzo ha visto la volpe: Dar pua hatt gesek ___ vuks.", a: ["in"], e: "Maschile oggetto: in." },
      { p: "Il plurale di «månn» è…", a: ["månnen"], c: ["månnen", "månner", "månni"], e: "di månnen.", w: { "månner": "Il tedesco direbbe Männer, il cimbro di Luserna månnen.", "månni": "Plurale all'italiana: no." } },
    ],
    tags: ["articoli", "genere"],
  },
  {
    structure: "-an · -en · -n · bas machsto?",
    title: "Il presente dei verbi regolari",
    text: `
      All'infinito i verbi finiscono in **-an**, **-en** o **-n**. Il presente:

      | | machan (fare) | vången (prendere) | spiln (giocare) |
      | i | mach | vång | spil |
      | du | mach**st** | vång**st** | spil**st** |
      | er / si / iz | mach**t** | vång**t** | spil**t** |
      | biar | mach**an** | vång**an** | spil**en** |
      | iar | mach**t** | vång**t** | spil**t** |
      | se | mach**an** | vång**an** | spil**en** |

      Come in tedesco: **-st** per du, **-t** per lui e per voi; noi e loro hanno la stessa forma dell'infinito.
      Le fonti danno per la 3ª persona anche forme in **-et** (dar Mario **arbatet** nèt haüt; moi tschell **gloabet**…) e per la 1ª in **-e** (i **gloabe**): le varianti sono da verificare.

      **Domande con «du»**: il pronome si attacca al verbo come **-o**: has**to**? (hai?), steas**to**? (stai?), bil**do**? (vuoi?), khis**to**? (vieni?).
    `,
    compare: `Le desinenze sono quelle del tedesco (ich mache, du machst, er macht). Come in tedesco (wir machen, sie machen), «noi» e «loro» coincidono: biar machan, se machan.`,
    examples: [
      ["Dar Mario arbatet nèt haüt.", "Mario oggi non lavora."],
      ["Moi tschell gloabet ke dar mage vinzarn.", "Il mio amico crede che lui possa vincere."],
      ["I hoff.", "Spero."],
      ["I boaz.", "Lo so."],
    ],
    exercises: [
      { p: "Tu fai: du ___", a: ["machst"], e: "-st." },
      { p: "Lui gioca: er ___", a: ["spilt"], e: "-t." },
      { p: "Noi facciamo: biar ___", a: ["machan"], e: "Come l'infinito." },
      { p: "Voi prendete: iar ___", a: ["vångt", "vangt"], e: "iar: -t." },
      { p: "Hai…? ___ ?", a: ["Hasto"], e: "hast + du → hasto." },
      { p: "«Steasto» vuol dire…", a: ["stai (tu)"], c: ["stai (tu)", "sto (io)", "sta (lui)"], e: "-o = du attaccato al verbo.", w: { "sto (io)": "Sarebbe «i stea».", "sta (lui)": "La desinenza -o indica «tu»." } },
    ],
    tags: ["verbi"],
  },
  {
    structure: "bölln · mang · muchan · schölln · tarfan · khånen + infinito",
    title: "I verbi modali",
    text: `
      I modali reggono un **infinito**, come in italiano e in tedesco.

      | | bölln (volere) | mang (potere) | muchan (dovere) | schölln (dovere) | tarfan (aver bisogno) | khånen (saper fare) |
      | i | bil | mage | moch | schöll | tarf | khån |
      | du | billst | magst | mochst | schöllst | tarfst | khånst |
      | er / si / iz | bill | mage | mocht | schöllt | tarft | khånt |
      | biar | bölln | mang | mochan | schölln | tarfan | khånen |
      | iar | böllt | mak | mocht | schöllt | tarft | khånt |
      | se | bölln | mang | mochan | schölln | tarfan | khånen |

      - **Bildo** auzkhemmen pitt miar hoint? (Vuoi uscire con me stasera?) — bil(l)st + du → **bildo**.
      - Moi tschell gloabet ke dar **mage vinzarn**. (… che lui possa vincere.)
      - Aniaglaz khinn **tarft soin** geschützt. (Ogni bambino deve essere protetto.)

      Tabella da Wikipedia («Lingua cimbra», sezione su Luserna); alcune celle (mage/magst, mak) sono da verificare.
    `,
    compare: `I modali sono quelli del tedesco con altre forme: **bölln** ≈ wollen, **mang** ≈ mögen/können, **muchan** ≈ müssen, **schölln** ≈ sollen, **tarfan** ≈ dürfen/brauchen. Come in italiano, l'infinito segue subito il modale: **bildo auzkhemmen?** (vuoi uscire?), non in fondo come in tedesco.`,
    examples: [
      ["Bildo auzkhemmen pitt miar hoint? — Ja, gearn.", "Vuoi uscire con me stasera? — Sì, volentieri."],
      ["Moi tschell gloabet ke dar mage vinzarn.", "Il mio amico crede che lui possa vincere."],
      ["Aniaglaz khinn tarft soin geschützt.", "Ogni bambino deve essere protetto."],
    ],
    exercises: [
      { p: "Io voglio: i ___", a: ["bil"], e: "bölln: i bil." },
      { p: "Vuoi uscire? ___ auzkhemmen?", a: ["Bildo"], e: "bildo = willst du." },
      { p: "Lui può: er ___", a: ["mage"], e: "mang: er mage." },
      { p: "Noi dobbiamo: biar ___", a: ["mochan"], e: "muchan: biar mochan." },
      { p: "Io so (fare): i ___", a: ["khån", "khan"], e: "khånen: i khån." },
      { p: "Dove va l'infinito? «Vuoi uscire con me?» →", a: ["Bildo auzkhemmen pitt miar?"], c: ["Bildo auzkhemmen pitt miar?", "Bildo pitt miar auzkhemmen?"], e: "Le fonti mostrano l'infinito subito dopo il modale, come in italiano.", w: { "Bildo pitt miar auzkhemmen?": "È l'ordine tedesco; le fonti di Luserna mostrano l'altro." } },
    ],
    tags: ["verbi", "modali"],
  },
  {
    structure: "verbo al 2º posto · nèt dopo il verbo · pronome attaccato",
    title: "Ordine delle parole e negazione",
    text: `
      Nella frase principale il **verbo coniugato sta al secondo posto** (come in tedesco):
      - **Dar pua hatt** gesek in has. (Il ragazzo ha visto la lepre.)
      - **Gestarn hatt=ar** gesek in has. (Ieri lui ha visto la lepre.) — se il soggetto è un pronome, si attacca dopo il verbo.
      - Ma con un soggetto nome resta prima del verbo: **Gestarn dar pua hatt** gesek in has.

      **Negazione**: **nèt** va **dopo il verbo coniugato** (o dopo l'ausiliare):
      - Dar Mario arbatet **nèt** haüt. (Mario oggi non lavora.)
      - Dar pua hatt **nèt** gesek in vuks. (Il ragazzo non ha visto la volpe.)

      L'**oggetto segue il participio**, come in italiano: hatt gesek **in has** (ha visto la lepre) — non in fondo prima del verbo come in tedesco («hat den Hasen gesehen»).
      Nella subordinata con **azz** il verbo va in fondo e nèt lo precede: I hoff, azzta dar Mario **nèt arbate** haüt. Con **ke**, **umbròmm**, **benn** si usa l'ordine della principale.
    `,
    compare: `Il cimbro sta **a metà strada**: verbo al secondo posto come in tedesco, ma oggetto dopo il participio come in italiano (**hatt gesek in has** = ha visto la lepre). La negazione nèt (tedesco nicht) segue il verbo.`,
    examples: [
      ["Dar pua hatt nèt gesek in vuks.", "Il ragazzo non ha visto la volpe."],
      ["Gestarn hatt=ar gesek in has.", "Ieri lui ha visto la lepre."],
      ["Dar Mario arbatet nèt haüt.", "Mario oggi non lavora."],
      ["I boaz, ke dar Mario arbatet nèt haüt.", "So che Mario oggi non lavora."],
      ["Benn izz=ar gerift?", "Quando è arrivato?"],
    ],
    exercises: [
      { p: "Mario oggi non lavora: Dar Mario arbatet ___ haüt.", a: ["nèt", "net"], e: "nèt dopo il verbo." },
      { p: "Il ragazzo non ha visto la volpe: Dar pua hatt ___ gesek in vuks.", a: ["nèt", "net"], e: "nèt dopo l'ausiliare." },
      { p: "Quale frase è corretta?", a: ["Dar pua hatt gesek in has."], c: ["Dar pua hatt gesek in has.", "Dar pua hatt in has gesek.", "Hatt dar pua gesek in has."], e: "Verbo al 2º posto, oggetto dopo il participio.", w: { "Dar pua hatt in has gesek.": "È l'ordine tedesco, non quello di Luserna.", "Hatt dar pua gesek in has.": "Il verbo all'inizio fa una domanda." } },
      { p: "«Gestarn hatt=ar gesek in has»: chi ha visto la lepre?", a: ["lui"], c: ["lui", "io", "loro"], e: "=ar = lui, attaccato al verbo.", w: { io: "Io sarebbe i.", loro: "Loro sarebbe se." } },
    ],
    tags: ["frasi"],
  },
  {
    structure: "håm / soin + ge-…-t",
    title: "Il passato",
    text: `
      Il cimbro di Luserna ha **un solo tempo passato**, costruito come il passato prossimo italiano: **håm** o **soin** al presente + **participio**.

      | infinito | participio | ausiliare | esempio |
      | håm (avere) | **gehatt** | håm | |
      | arbatn (lavorare) | **gearbatet** | håm | |
      | lem (vivere) | **gelebet** | håm | |
      | reda (parlare) | **geredet** | håm | Du **hast geredet** pitt mi. |
      | gem (dare) | **gètt** | håm | Dar pua **hatt gètt** in libar dar muatar. |
      | sega (vedere) | **gesek** | håm | Dar pua **hatt gesek** in has. |
      | machan (fare) | **gemacht** | håm | |
      | gian (andare) | **gånt** | soin | Dar pua **iz gånt** ka Trient. |
      | khemmen (venire) | **khent** | soin | Haüt **ist-ta khent** dar nono. |

      Il participio regolare si forma con **ge-** + tema + **-t / -et**. Molti verbi frequenti sono irregolari (gånt, khent, gètt) e vanno imparati.
      **Soin** si usa con i verbi di movimento (iz gånt, iz khent, izz=ar gerift = è arrivato); **håm** con gli altri verbi degli esempi. Le regole complete sono da verificare sulla grammatica di Panieri.
    `,
    compare: `Come nel tedesco del sud e nell'italiano del nord, il **passato remoto non esiste**: «andò, venne» si dicono «è andato, è venuto» (**iz gånt**, **iz khent**). La scelta tra håm e soin è quasi la stessa dell'italiano: «è andato» = **iz gånt**.`,
    examples: [
      ["Du hast geredet pitt mi.", "Hai parlato con me."],
      ["Dar pua iz gånt ka Trient.", "Il ragazzo è andato a Trento."],
      ["Haüt ist-ta khent dar nono.", "Oggi è arrivato il nonno."],
      ["Moi pruadar iz gånt in vakåntza.", "Mio fratello è andato in vacanza."],
    ],
    exercises: [
      { p: "È andato: iz ___", a: ["gånt", "gant"], e: "gian → gånt." },
      { p: "È venuto: iz ___", a: ["khent"], e: "khemmen → khent." },
      { p: "Ha visto: hatt ___", a: ["gesek"], e: "Participio di «vedere»: gesek." },
      { p: "Hai parlato con me: Du hast ___ pitt mi.", a: ["geredet"], e: "ge- + red + -et." },
      { p: "Ausiliare di «gian» (andare):", a: ["soin"], c: ["soin", "håm"], e: "Movimento: soin (iz gånt).", w: { "håm": "Come in italiano: «è andato», non «ha andato»." } },
      { p: "Participio di arbatn (lavorare): ___", a: ["gearbatet"], e: "ge- + arbat + -et." },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "ummaz · zboa · drai · roat · baiz · sbartz",
    title: "Numeri, colori, mesi e stagioni",
    text: `
      | 0–10 | | 11–20 | |
      | 0 zèro | 6 sèkse | 11 uleve | 16 sèchtzane |
      | 1 ummaz | 7 sìbane | 12 zbölve | 17 sintzane |
      | 2 zboa | 8 achte | 13 draitzane | 18 achtzane |
      | 3 drai | 9 noüne | 14 viartzane | 19 noüntzane |
      | 4 viare | 10 zene | 15 vüchtzane | 20 zbuantzkh (da verificare) |
      | 5 vünve | | | |

      Davanti a un nome alcuni numeri hanno una **forma breve** (attributiva): **acht** (otto), **achtza** (diciotto).

      **Colori**: roat (rosso), baiz (bianco), sbartz (nero), plabe (blu), liachte plabe (azzurro), grümma (verde), gel (giallo), aråntschat (arancione), viòlat (viola), ròsat (rosa).
      **Bela iz doi liabarste varbe?** — **Moi liabarste varbe iz** roat. (Qual è il tuo colore preferito? — Il mio colore preferito è il rosso.)

      **Stagioni**: bintar (inverno), långez (primavera), summar (estate), herbest (autunno).
      **Mesi**: djènnar, febràro, martzo, abrél, madjo, sunjo, ludjo, agósto, setembre, otóbre, novembre, ditzémbre. Accanto ai prestiti italiani sopravvivono nomi antichi: ostermånat (aprile), herbestmånat (settembre), bimmat (ottobre), bintmånat (novembre), kristmånat (dicembre).
    `,
    compare: `I numeri sono tedeschi con la v = f (vünve = fünf, viare = vier) e la z = zw (zboa ≈ zwei, zbölve = zwölf). I mesi invece sono quasi tutti presi dall'italiano: djènnar, madjo, agósto.`,
    examples: [
      ["Bela iz doi liabarste varbe?", "Qual è il tuo colore preferito?"],
      ["Moi liabarste varbe iz roat.", "Il mio colore preferito è il rosso."],
      ["Ummaz, zboa, drai, viare, vünve.", "Uno, due, tre, quattro, cinque."],
    ],
    exercises: [
      { p: "3: ___", a: ["drai"], e: "drai." },
      { p: "5: ___", a: ["vünve", "vunve"], e: "vünve (v = f)." },
      { p: "10: ___", a: ["zene"], e: "zene." },
      { p: "12: ___", a: ["zbölve", "zbolve"], e: "zbölve (tedesco zwölf)." },
      { p: "Rosso: ___", a: ["roat"], e: "roat." },
      { p: "Il mio colore preferito: moi liabarste ___", a: ["varbe"], e: "varbe = colore." },
      { p: "«bintar» è…", a: ["l'inverno"], c: ["l'inverno", "il vento", "l'estate"], e: "bintar = inverno (tedesco Winter).", w: { "il vento": "Il vento è bint.", "l'estate": "L'estate è summar." } },
    ],
    tags: ["numeri"],
  },
];
