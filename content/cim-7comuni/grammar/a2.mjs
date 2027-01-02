// Grammatik A2 — cimbro dei Sette Comuni.
// Forme ed esempi: dizionario dell'Istituto di Cultura Cimbra di Roana (L. Panieri); condizionale, congiuntivo
// e discorso indiretto: L. Panieri, «Studi Germanici» 27 (2025); forme storiche: il catechismo del 1842 e la
// grammatica di J. A. Schmeller (1855). Le frasi composte e le forme dedotte sono segnate «da verificare».

export default [
  {
    structure: "gib + mar = gìmmar · hòrradich · dorbékhen · rüufame",
    title: "I pronomi oggetto attaccati al verbo",
    text: `
      Nell'A1 hai visto il soggetto attaccato al verbo (khìmmich). Anche **mi, ti, lo, gli** si attaccano, in forma breve:

      | | forma breve | esempio |
      | mi, a me | **-mich**, **-mar** | làzz**mich** steenan (lasciami stare), tràg**mar** (portami) |
      | ti, a te | **-dich**, **-dar** | hòrra**dich** (ti sento), gìba**dar** (ti do) |
      | lo (maschile) | **-en** | dorbékh**en** nèt (non lo svegliare) |
      | gli, a lui | **-me** | hölf**me** abe (aiutalo a scendere) |
      | le, a lei | **-ara, -ar** | khüt**zara** (glielo dice, a lei) |
      | la, li, le | **-se** | prìng**se** hia (portala qui) |
      | esso, ciò | **-z** | tüu**z** (fallo) |
      | vi, a voi, a Lei | **-ach** | gavàllat**ach** (vi piace) |

      Se ci sono due pronomi, quello del soggetto viene per primo: **hèmmest zéel-igh-ach** = ora **io vi** racconterò.
      Nota la **ch** di ich che diventa **gh** tra due vocali: gìlt**igh**ach (vi pagherò).
    `,
    compare: `Con l'imperativo funziona come in **italiano**: portami, aiutalo, fallo. Ma in cimbro il pronome segue il verbo anche nelle frasi normali: «ti sento» è «sento-ti», **ich hòrradich**.`,
    examples: [
      ["Ich hòrradich badar klóobadar nèt.", "Ti sento ma non ti credo."],
      ["Limm baz ich gìbadar!", "Prendi quello che ti do!"],
      ["Prècht laise, dorbékhen nèt!", "Parla piano, non lo svegliare!"],
      ["Höp au daü sbèere un prìngse hia!", "Solleva quella pesante e portala qui!"],
      ["Dénne gìltighach.", "Poi vi pagherò."],
      ["Tràgmar an schüzzla bazzar!", "Portami una ciotola d'acqua!"],
    ],
    exercises: [
      { p: "Lasciami stare! ___ steenan!", a: ["Làzzmich"], h: "lazzan", e: "lazz + mich = làzzmich." },
      { p: "Ti sento: Ich ___", a: ["hòrradich"], h: "hòrran", e: "hòrr + a + dich = hòrradich." },
      { p: "Poi vi pagherò: Dénne ___", a: ["gìltighach"], e: "gilte + ich + ach: la ch diventa gh." },
      { p: "Portami una ciotola d'acqua! ___ an schüzzla bazzar!", a: ["Tràgmar"], h: "tragan", e: "trakh + mar = tràgmar: davanti al pronome torna la g." },
      { p: "«Aiutalo a scendere!» →", a: ["Hölfme abe!"], c: ["Hölfme abe!", "Hölfmar abe!", "Hölfse abe!"], e: "-me = gli, a lui: hölfan vuole il dativo.", w: { "Hölfmar abe!": "-mar vuol dire «a me».", "Hölfse abe!": "-se vale per lei o per loro." } },
    ],
    tags: ["pronomi"],
  },
  {
    structure: "spèrr! · limm! · lèmmet! · stèa nèt…! · géebar!",
    title: "Dare ordini, consigli e inviti",
    text: `
      | | tu | voi, Lei |
      | chiudere | **spèrr!** | **spèrret!** |
      | prendere | **limm!** | **lèmmet!** |
      | dimenticare | **vorgìzz!** | **vorgèzzet!** |
      | tornare | **khèar!** | |
      | sedersi | **sitz!** | **sitzet!** |
      | salire | **staikh!** | **staiget!** |
      | tenere | | **haltet!** |
      | stare, fare | **stèa! tüa!** | **steet! tüut!** |

      Con **du** si usa la radice sola. I verbi in cui la è diventa **i** la cambiano anche qui: lèmman → l**i**mm, vorgèzzan → vorg**ì**zz.

      **Per vietare** basta **nèt** dopo il verbo: **Stèa nèt** untar in régen! (Non stare sotto la pioggia!)
      **Per invitare** si usa il verbo con -bar: **Géebar** auz! (Usciamo!)
      «Va', vattene» è **gassìn!**
    `,
    compare: `In italiano «non» vuole l'infinito con il tu: non stare. In **cimbro** e in tedesco resta l'imperativo: **stèa nèt**, steh nicht.`,
    examples: [
      ["Spèrr de tüar!", "Chiudi la porta!"],
      ["Stèa nèt untar in régen!", "Non stare sotto la pioggia!"],
      ["Trakh nèt énge schuughe!", "Non portare scarpe strette!"],
      ["Sitzet an minsche un rédabar mittanàndar!", "Sedete un po' e parliamo insieme!"],
      ["Géebar auz, hia ìz zovìl barm.", "Usciamo, qui fa troppo caldo."],
      ["Haltet au déz ross!", "Fermate quel cavallo!"],
    ],
    exercises: [
      { p: "Chiudi la porta! ___ de tüar!", a: ["Spèrr", "Spèrr au"], h: "spèrran", e: "Con du: la radice, spèrr." },
      { p: "Prendi! ___ !", a: ["Limm"], h: "lèmman", e: "La è diventa i: limm." },
      { p: "Non stare sotto la pioggia! Stèa ___ untar in régen!", a: ["nèt"], e: "Divieto: verbo + nèt." },
      { p: "Salite la scala! ___ de prukka!", a: ["Staiget"], h: "staigan", e: "Con voi: -et." },
      { p: "«Andiamo insieme!» →", a: ["Géebar mittanàndar!"], c: ["Géebar mittanàndar!", "Geet mittanàndar!", "Gassìn mittanàndar!"], e: "L'invito si fa con -bar (noi).", w: { "Geet mittanàndar!": "È un ordine a voi: andate insieme.", "Gassìn mittanàndar!": "gassìn = vattene." } },
    ],
    tags: ["verbi", "imperativo"],
  },
  {
    structure: "ich hòrrmich bóol · bar séghansich · màchatzich · khóofatzich",
    title: "I riflessivi e il «si» generico",
    text: `
      I verbi riflessivi prendono **-mich** (mi) e **-dich** (ti), e **-sich** per le altre persone:
      - Ich **hòrrmich** nèt bóol. (Non mi sento bene.)
      - **Légdich** inz pétte! (Mettiti a letto!)
      - Dar puube **ìssich** gasòtzet. (Il ragazzo si è seduto.)
      - Bar **séghansich**! (Ci vediamo!)

      Attenzione: anche «ci» può essere **sich**, come in bar séghansich.

      Il **si generico** («si fa, si beve») si forma attaccando **-sich** al verbo alla terza persona. La t finale e la s si fondono in **tz**:

      | verbo | con -sich | |
      | machet | **màchatzich** | si fa |
      | khóofet | **khóofatzich** | si compra |
      | khochet | **khòchatzich** | si cuoce |
      | trinkhet | **trìnkhatzich** | si beve |
      | hat | **hàtzich** | si ha, si deve (con zo) |
    `,
    compare: `«Ci vediamo» con **sich** ricorda il veneto «se vedemo», dove «se» vale anche per noi. Il tedesco direbbe invece «wir sehen uns». E il si generico, in tedesco «man», qui si fa come in **italiano**: al mercato si compra.`,
    examples: [
      ["Ich hòrrmich nèt bóol.", "Non mi sento bene."],
      ["Mettar milche màchatzich smaltz un kheese.", "Con il latte si fanno burro e formaggio."],
      ["Fan markhot khóofatzich bölvalor.", "Al mercato si compra al miglior prezzo."],
      ["'Z pròat khòchatzich inn in óven.", "Il pane si cuoce nel forno."],
      ["Dar puube ìssich gasòtzet.", "Il ragazzo si sedette."],
      ["De stèarn séghatzich pa dar nacht.", "Le stelle si vedono di notte."],
    ],
    exercises: [
      { p: "Non mi sento bene: Ich ___ nèt bóol.", a: ["hòrrmich"], h: "hòrran", e: "hòrr + mich." },
      { p: "Con il latte si fa il formaggio: Mettar milche ___ kheese.", a: ["màchatzich"], h: "machan", e: "machet + sich = màchatzich." },
      { p: "Al mercato si compra: Fan markhot ___", a: ["khóofatzich"], h: "khóofan", e: "khóofet + sich = khóofatzich." },
      { p: "Mettiti a letto! ___ inz pétte!", a: ["Légdich"], h: "légan", e: "lékh + dich = légdich." },
      { p: "«Ci vediamo!» →", a: ["Bar séghansich!"], c: ["Bar séghansich!", "Bar séghanmich!", "Bar séghandich!"], e: "Con «noi» il riflessivo è sich.", w: { "Bar séghanmich!": "-mich vuol dire «me».", "Bar séghandich!": "-dich vuol dire «te»." } },
    ],
    tags: ["verbi", "pronomi"],
  },
  {
    structure: "geenan auz · spèrran au · khèmman hèar",
    title: "I verbi con la particella",
    text: `
      Molti verbi cambiano significato con una parolina che li segue:

      | particella | senso | esempi |
      | **au** | su; fino in fondo | steenan au (alzarsi), züntan au (accendere) |
      | **abe** | giù; via | springan abe (saltare giù) |
      | **inn** | dentro | geenan inn (entrare) |
      | **auz** | fuori; del tutto | geenan auz (uscire; spegnersi) |
      | **àn** | avvio | machan àn 'z vöar (accendere il fuoco) |
      | **offen, zua** | aprire, chiudere | tüunan offen, geenan zua |
      | **èrsinkh** | indietro | khèeran èrsinkh (tornare indietro) |

      La particella sta **dopo il verbo**, anche all'infinito: **zo steenan au** (di alzarsi).
      Nei participi può anche stare davanti: **gaspèrret auz** o **auzgaspèrret** (chiuso fuori).

      **Per chi sale e per chi scende** cambia la parola secondo dove sta chi parla: **au** (su, lontano da me), **aufar** (su, verso di me), **abe** (giù, lontano) e **abar** (giù, verso di me): dar snèa khimmet **abar**.
    `,
    compare: `Il tedesco mette la particella davanti all'infinito (aufstehen). Il cimbro la mette **dopo**, come l'italiano e il veneto: andar fuori, «nar su», **geenan auz**.`,
    examples: [
      ["'Z ist zait zo steenan au.", "È tempo di alzarsi."],
      ["Tüumar offen de tüar, ich pin gaspèrret auz.", "Aprimi la porta, sono chiuso fuori."],
      ["De tüar geet zua un offen.", "La porta si chiude e si apre."],
      ["Ich han angazüntet 'z liecht.", "Ho acceso la luce."],
      ["Ar ist gant vüar an paar trite, dénne ìsar gakhèart èrsinkh.", "È andato avanti due passi e poi è tornato indietro."],
      ["Mach àn 'z vöar!", "Accendi il fuoco!"],
    ],
    exercises: [
      { p: "È tempo di alzarsi: 'Z ist zait zo steenan ___", a: ["au"], e: "steenan au = alzarsi." },
      { p: "Accendi il fuoco! Mach ___ 'z vöar!", a: ["àn"], e: "machan àn = accendere." },
      { p: "Sono chiuso fuori: Ich pin gaspèrret ___", a: ["auz"], e: "auz = fuori." },
      { p: "Aprimi la porta! Tüumar ___ de tüar!", a: ["offen"], e: "tüunan offen = aprire." },
      { p: "La neve scende verso di te. Si dice: dar snèa khimmet…", a: ["abar"], c: ["abar", "abe", "aufar"], e: "abar = giù, verso chi parla.", w: { abe: "abe = giù, allontanandosi da chi parla.", aufar: "aufar = su, verso chi parla." } },
    ],
    tags: ["verbi", "particelle"],
  },
  {
    structure: "gröozor odar… · pézzor bédar… · mèeront bèart",
    title: "Confrontare: più grande, migliore",
    text: `
      Il comparativo si fa con **-or**. Spesso cambia anche la vocale:

      | aggettivo | comparativo | |
      | gròaz | **gröozor** | più grande |
      | khlòan | **khlöndor** | più piccolo |
      | lankh | **léngor** | più lungo |
      | alt | **éltor** | più vecchio |
      | arm | **érmor** | più povero |
      | starch | **stérchor** | più forte |
      | hòach | **höoghor** | più alto |
      | guut, bóol | **pézzor** | migliore, meglio |
      | vil | **mèeront, mèeror** | più |
      | mintzikh | **mindor** | meno |

      **Di** e **che** si dicono **odar** oppure **bédar**: 'Z ross ist stérchor **odar** dar mann.
      «Lo stesso» è **de sèlbe**, e l'uguaglianza si fa con **sobìa**: geel **sobìa** 'z smaltz (giallo come il burro).

      Il superlativo finisce in **-orste**: de **néghanorsten** (i più vicini), de **mèerorsten** (la maggior parte).
    `,
    compare: `Gröozor e éltor ricordano il tedesco größer e älter. Ma per dire «di» il cimbro usa **odar**, che alla lettera vuol dire «o»: più forte *o* l'uomo.`,
    examples: [
      ["'Z ross ist stérchor odar dar mann.", "Il cavallo è più forte dell'uomo."],
      ["An khlòona stat ist gröozor odar an gròozez lant.", "Una piccola città è più grande di un grosso villaggio."],
      ["De sunna laüchtet mèeront bédar dar maano.", "Il sole illumina più della luna."],
      ["Haüte stéech pézzor odar géstan.", "Oggi sto meglio di ieri."],
      ["Béelz jaar de laüte saint gabeest érmor odar haüte pa tage.", "Un tempo la gente era più povera di oggigiorno."],
      ["De tiròolar saint de néghanorsten taützen von hia.", "I tirolesi sono i tedeschi più vicini a qui."],
    ],
    exercises: [
      { p: "Il cavallo è più forte dell'uomo: 'Z ross ist ___ odar dar mann.", a: ["stérchor"], h: "starch", e: "starch → stérchor." },
      { p: "Oggi sto meglio di ieri: Haüte stéech ___ odar géstan.", a: ["pézzor"], e: "bóol → pézzor." },
      { p: "Più grande: ___", a: ["gröozor", "grözzor"], h: "gròaz", e: "gròaz → gröozor." },
      { p: "Le orecchie degli asini sono più lunghe delle nostre: D'òarn von éseln saint léngor ___ d'önjarn.", a: ["odar", "bédar"], e: "«Di» nei confronti = odar o bédar." },
      { p: "«Giallo come il burro» →", a: ["Geel sobìa 'z smaltz"], c: ["Geel sobìa 'z smaltz", "Geel odar 'z smaltz", "Geel bédar 'z smaltz"], e: "Uguaglianza: sobìa (o abìa).", w: { "Geel odar 'z smaltz": "odar serve con il comparativo, o per dire «oppure».", "Geel bédar 'z smaltz": "bédar serve con il comparativo." } },
    ],
    tags: ["aggettivi", "confronti"],
  },
  {
    structure: "nàghane dar prukken · vran dar khérchen · au fan tach · abe inz taal",
    title: "Dire dove: sopra, sotto, vicino",
    text: `
      | cimbro | italiano | esempio |
      | **nàghane** | vicino a | nàghane **dar** prukken (vicino al ponte) |
      | **vran** | davanti a | vran **dar** khérchen (davanti alla chiesa) |
      | **hinten, hénten** | dietro | hénten **me** khopfe (dietro la testa) |
      | **untar** | sotto | untar **in** zénnen (sotto i denti) |
      | **obar** | sopra | obar **in** stèarn (sopra le stelle) |
      | **schüschen** | tra | schüschen **zbeen** vöarn (tra due fuochi) |

      Dopo **nàghane, vran** e **hénten** l'articolo è al dativo (me, dar, in).

      **Af** (su) si fonde con l'articolo: **fan** (af + in), **atte** (af + de).
      Au **fan** tisch (sul tavolo), **atte** khnien (sulle ginocchia), **atte** rèchte saita (a destra).
      **In** + 'z dà **inz**: abe **inz** taal (giù nella valle).

      **Destra e sinistra**: atte **rèchte** (a destra), de **schénkhe** saita (il lato sinistro).
      **Lontano**: **bait** o **vèrre**. **Dappertutto**: **vorambràll**.
    `,
    compare: `Come in tedesco, il caso cambia con la preposizione. Il cimbro però ama aggiungere una parola di direzione: non solo «nella valle», ma **abe** inz taal, «giù nella valle», come fa il veneto con «zo in val».`,
    examples: [
      ["'Z sain haus ist nàghane me mètzkar.", "La sua casa è vicino al macellaio."],
      ["Èar ist gant au fan tach.", "Lui è salito sul tetto."],
      ["Nàghane dar prukken von Robaan.", "Vicino al ponte di Roana."],
      ["Bar sainan garìvet züntarst me taale.", "Siamo arrivati in fondo alla valle."],
      ["Ich gèa mintzikh vèrre.", "Vado un po' lontano."],
    ],
    exercises: [
      { p: "Vicino al ponte: ___ dar prukken", a: ["nàghane"], e: "nàghane + dativo." },
      { p: "Davanti alla chiesa: vran ___ khérchen", a: ["dar"], e: "khércha è femminile; al dativo: dar khérchen." },
      { p: "Giù nella valle: abe ___ taal", a: ["inz"], e: "in + 'z = inz." },
      { p: "Sul tetto: au ___ tach", a: ["fan"], e: "af + in = fan." },
      { p: "«Atte rèchte saita» vuol dire…", a: ["a destra"], c: ["a destra", "a sinistra", "in fondo"], e: "rècht = destro.", w: { "a sinistra": "Sinistro = schénkh.", "in fondo": "In fondo = züntarst." } },
    ],
    tags: ["preposizioni", "luoghi"],
  },
  {
    structure: "dar hunt ba de slaafet · die ba saint… · baz",
    title: "Le frasi con «che»: ba",
    text: `
      Il nostro **che** relativo (l'uomo che parla) è **ba**, uguale per maschile, femminile, neutro e plurale:
      - an mann **ba** nèt allòan… (un uomo che non solo…)
      - **die ba** saint gabürtet vóar (quelli che sono nati prima)

      Quando «che» è il **soggetto**, al singolare si aggiunge spesso **de**: dar bolf **ba de** slaafet (il lupo che dorme).

      **Ba** vuol dire anche **dove**: **ba** ìsta róoch, ìsta vöar (dove c'è fumo, c'è fuoco).

      | italiano | cimbro |
      | colui che, chi | **dèar ba** · **bèar** |
      | quelli che | **die ba** |
      | a tutti coloro che | **allen dén ba** |
      | ciò che, quello che | **baz** |

      Con **baz** e **bèar** non serve altro: izz **baz** du hast (mangia quel che hai).
    `,
    compare: `È più semplice del tedesco, che cambia forma (der, die, das, dem…): **ba** non cambia mai, come il nostro «che». Anche in molti dialetti tedeschi del sud si usa «wo» (dove) per «che».`,
    examples: [
      ["Dorbékh nèt in bolf ba de slaafet!", "Non svegliare il lupo che dorme!"],
      ["Dar faff ba de prìdiget.", "Il sacerdote che predica."],
      ["Dèar ba git bohénne, git zbòa vérte.", "Chi presto dà, dà due volte."],
      ["Izz baz du hast, khüt nèt baz du bòast.", "Mangia quel che hai, non dir quel che sai."],
      ["Ba ìsta róoch, ìsta vöar.", "Dove c'è fumo, c'è fuoco."],
      ["De stuba, ba ist khènt gabèrmet memme holtze.", "La stanza, che era riscaldata con la legna."],
    ],
    exercises: [
      { p: "Il lupo che dorme: dar bolf ___ de slaafet", a: ["ba"], e: "«Che» relativo = ba." },
      { p: "Mangia quel che hai: Izz ___ du hast.", a: ["baz"], e: "Ciò che = baz." },
      { p: "Quelli che sono nati prima: die ___ saint gabürtet vóar", a: ["ba"], e: "die ba = quelli che." },
      { p: "Dove c'è fumo c'è fuoco: ___ ìsta róoch, ìsta vöar.", a: ["Ba"], e: "ba = anche «dove»." },
      { p: "«Il sacerdote che predica» →", a: ["Dar faff ba de prìdiget"], c: ["Dar faff ba de prìdiget", "Dar faff dar prìdiget", "Dar faff az prìdiget"], e: "Soggetto singolare: ba de.", w: { "Dar faff dar prìdiget": "Così farebbe il tedesco (der predigt).", "Dar faff az prìdiget": "az lega una frase intera («credo che…»), non un nome." } },
    ],
    tags: ["frasi", "relative"],
  },
  {
    structure: "de dierna khüt, dar hunt ist siech · ich klóobe az…",
    title: "Riferire e pensare: «dice che», «credo che»",
    text: `
      **Riferire una cosa come vera.** Dopo «dire» si può lasciare fuori «che» e usare il presente normale:
      De dierna **khüt**, dar hunt **ist** siech. (La ragazza dice che il cane è malato.)

      Se «dire» è al passato, in cimbro il secondo verbo **non cambia**:
      De dierna **hat khöt**, dar hunt **ist** siech. (La ragazza disse che il cane **era** malato.)

      **Opinioni, desideri, scopi.** Qui si usa **az** e il verbo va al **congiuntivo**, come in italiano:

      | | indicativo | congiuntivo |
      | avere | hat | **habe** |
      | essere | ist | **sai** |
      | mangiare | izzet | **èzze** |
      | venire | khimmet | **khèmme** |
      | sapere | bòaz | **bìzze** |
      | essere (loro) | saint | **sain** |

      - Ar **mòant**, az se **habe** gasècht an bolf. (Ritiene che lei **abbia** visto un lupo.)
      - Ich günnamar, az ar **èzze** dise sbémme. (Mi auguro che **mangi** questi funghi.)
      - Ar khützara, **zòa az** se **bìzzez** si och. (Glielo dice **affinché** lo **sappia** anche lei.)
    `,
    compare: `Il congiuntivo va quasi come in **italiano**: ritengo che abbia, spero che mangi. È il tedesco di oggi ad averlo quasi perso in queste frasi. Attenzione solo al passato: dove noi diciamo «disse che **era**», il cimbro dice «disse: **è**».`,
    examples: [
      ["De dierna khüt, dar hunt ist siech.", "La ragazza dice che il cane è malato."],
      ["De dierna hat khöt, dar hunt ist siech.", "La ragazza disse che il cane era malato."],
      ["Ar mòant, az se habe gasècht an bolf.", "Ritiene che lei abbia visto un lupo."],
      ["Ich klóobe az de dinkh sain asò un asò.", "Credo che le cose siano così e così."],
      ["Ich günnamar, az ar èzze dise sbémme.", "Mi auguro che lui mangi questi funghi."],
      ["Lékh auz dise gabèntar zòa az se dèrran!", "Stendi questi vestiti affinché si asciughino!"],
    ],
    exercises: [
      { p: "La ragazza disse che il cane era malato: De dierna hat khöt, dar hunt ___ siech.", a: ["ist"], e: "Il secondo verbo resta al presente." },
      { p: "Ritiene che lei abbia visto un lupo: Ar mòant, az se ___ gasècht an bolf.", a: ["habe"], h: "haban", e: "Opinione: congiuntivo, habe." },
      { p: "Credo che le cose siano così: Ich klóobe ___ de dinkh sain asò.", a: ["az"], e: "«Che» dopo credere = az." },
      { p: "Affinché tutti vedano: ___ az alle séghan", a: ["zòa"], e: "zòa az = affinché." },
      { p: "«Mi auguro che mangi» →", a: ["Ich günnamar, az ar èzze"], c: ["Ich günnamar, az ar èzze", "Ich günnamar, az ar izzet", "Ich günnamar, ba ar èzze"], e: "Desiderio: az + congiuntivo.", w: { "Ich günnamar, az ar izzet": "izzet è indicativo: serve il congiuntivo.", "Ich günnamar, ba ar èzze": "ba si lega a un nome; qui ci vuole az." } },
    ],
    tags: ["frasi", "congiuntivo"],
  },
  {
    structure: "an de bill… · az bar… · bénne · bail · vóar · ambrùmme",
    title: "Se, quando, mentre, perché",
    text: `
      **Se** ha tre forme, secondo la parola che segue:

      | forma | davanti a | esempio |
      | **an** | de (tu) | **an de** dorsiechest (se ti ammali) |
      | **and** | ar (lui, voi) | **and ar** béllt (se volete) |
      | **az** | le altre | **az bar** làzzanz hia (se lo lasciamo qui) |

      Si trova anche **asto** (az + du): **asto** hölfasmar nèt (se non mi aiuti).

      Altre parole che legano le frasi:

      | **bénne** | quando | Bénne de pist müude, rast! |
      | **bail** | mentre | ich pin gant hòam, **bail** 'z hat garègent |
      | **vóar** | prima che, prima di | **vóar** stérban (prima di morire) |
      | **aftar az** | dopo che | |
      | **fomài** | finché | |
      | **ambrùmme** | perché | vale per la domanda e per la risposta |
      | **badar, bédar** | ma | |

      **L'ordine**: se la frase con «se» viene prima, il verbo principale segue subito e si prende il pronome: An de paitest an baille **khìmmich** met diar.
    `,
    compare: `In queste frasi il tedesco manda il verbo in fondo (wenn du müde *bist*). Il cimbro no: bénne de **pist** müude, come «quando **sei** stanco».`,
    examples: [
      ["Bénne de pist müude, rast!", "Quando sei stanco, riposa!"],
      ["An de hast 'z viebar péttich!", "Se hai la febbre mettiti a letto!"],
      ["An de paitest an baille khìmmich met diar.", "Se aspetti un momento verrò con te."],
      ["Ich pin gant hòam, bail 'z hat garègent.", "Andai a casa mentre pioveva."],
      ["Bail de khatza napfet de maüse spiilnt.", "Mentre la gatta sonnecchia i topi giocano."],
      ["Hölfamart, ambrùmme ich valle!", "Aiutatemi, perché cado!"],
    ],
    exercises: [
      { p: "Se ti ammali, mettiti a letto! ___ de dorsiechest, légdich inz pétte!", a: ["An"], e: "Davanti a de (tu): an." },
      { p: "Quando sei stanco, riposa! ___ de pist müude, rast!", a: ["Bénne"], e: "bénne = quando." },
      { p: "Andai a casa mentre pioveva: Ich pin gant hòam, ___ 'z hat garègent.", a: ["bail"], e: "bail = mentre." },
      { p: "Prima di morire: ___ stérban", a: ["vóar"], e: "vóar + infinito." },
      { p: "Scegli l'ordine giusto: «Se aspetti un momento verrò con te».", a: ["An de paitest an baille khìmmich met diar."], c: ["An de paitest an baille khìmmich met diar.", "An de an baille paitest ich khimme met diar.", "An de paitest an baille ich khimme met diar."], e: "Dopo la frase con «se», il verbo viene subito e il pronome si attacca.", w: { "An de an baille paitest ich khimme met diar.": "Il verbo non va in fondo come in tedesco.", "An de paitest an baille ich khimme met diar.": "Il verbo principale deve venire prima del pronome." } },
    ],
    tags: ["frasi", "congiunzioni"],
  },
  {
    structure: "hötte · bör · bölte · möchte · schölte · tönge",
    title: "Il condizionale: vorrei, sarei, avrei",
    text: `
      Il condizionale si fa con **una parola sola**. I verbi più usati hanno quasi sempre una **ö**:

      | infinito | condizionale (io, lui) | |
      | sainan | **bör** (o börte) | sarei, sarebbe |
      | haban | **hötte** | avrei, avrebbe |
      | béllan | **bölte** | vorrei, vorrebbe |
      | mögan | **möchte** | potrei, potrebbe |
      | (dovere) | **schölte** | dovrei, dovrebbe |
      | tüunan | **tönge** | farei, farebbe |
      | geenan | **gönge** | andrei, andrebbe |
      | khödan | **khötte** | direi, direbbe |
      | bizzan | **böste** | saprei, saprebbe |

      Gli altri aggiungono **-at-**: machan → **màchate**, léban → **lébate**, légan → **légate**.
      Molti verbi hanno più forme, tutte in uso: per machan si trovano màchate, möoche e möchate.

      **Il periodo ipotetico** ha il condizionale in **tutte e due** le parti:
      Se **màchate** hósen, az se **hötte** an strén bollen. (Farebbe la calza, se **avesse** una matassa di lana.)
    `,
    compare: `Dove l'italiano distingue «farebbe» e «se avesse», il cimbro usa la stessa forma due volte, come il tedesco (würde, hätte) e come tanti dialetti veneti. Le forme ricordano möchte, hätte, sollte.`,
    examples: [
      ["Se màchate hósen, az se hötte an strén bollen.", "Farebbe la calza, se avesse una matassa di lana."],
      ["Bèar böste allez, bör an gròozar hèere.", "Chi sapesse tutto sarebbe un gran signore."],
      ["Ich bölte invòrmazan.", "Vorrei fare colazione."],
      ["Az bar möchtan springan bia de vlöoghe!", "Se potessimo saltare come le pulci!"],
      ["And ar tönge saldo asò!", "Se facesse sempre così!"],
      ["Bèar tüut baz ar nèt schölte, snappet ofte baz ar nèt bölte.", "Chi fa ciò che non dovrebbe, piglia spesso ciò che non vorrebbe."],
    ],
    exercises: [
      { p: "Vorrei fare colazione: Ich ___ invòrmazan.", a: ["bölte"], h: "béllan", e: "béllan → bölte." },
      { p: "Farebbe la calza se avesse la lana: Se màchate hósen, az se ___ bolla.", a: ["hötte"], h: "haban", e: "Anche dopo «se»: condizionale, hötte." },
      { p: "Chi sapesse tutto sarebbe un gran signore: Bèar böste allez, ___ an gròozar hèere.", a: ["bör", "börte"], h: "sainan", e: "sainan → bör." },
      { p: "Il condizionale di léban (vivere), «vivrei»: ich ___", a: ["lébate"], e: "Radice + -at- + e." },
      { p: "«Se facesse sempre così!» →", a: ["And ar tönge saldo asò!"], c: ["And ar tönge saldo asò!", "And ar tüut saldo asò!", "And ar hat gatànt saldo asò!"], e: "Ipotesi: condizionale, tönge.", w: { "And ar tüut saldo asò!": "È il presente: se fa sempre così.", "And ar hat gatànt saldo asò!": "È il passato: se ha fatto sempre così." } },
    ],
    tags: ["verbi", "condizionale"],
  },
  {
    structure: "bill + infinito · darnaach + infinito · hövan àn",
    title: "Futuro, «sto per», «sto facendo»",
    text: `
      **Il futuro** ha due forme:
      - il **presente**, se il tempo è chiaro: **Palle** géech hòam. (Tra poco vado a casa.)
      - **béllan** + infinito: 'Z **bill règanan**. (Pioverà.) Resta uguale anche nel passato: se habent khöt, 'z **bill règanan** = hanno detto che **sarebbe piovuto**.

      **Sto facendo, sto per fare**: **sainan darnaach** + infinito. Il contesto dice quale dei due.
      - Ich pin **darnaach geenan** zo misse. (Sto andando a messa.)
      - Ich pin **gabeest darnaach schraiban**. (Stavo scrivendo.)

      **Cominciare** è **hövan àn**: ('z) hövet àn aaparan (comincia a sciogliersi la neve).
      **Rifare, fare ancora** è **khèeran zo** + infinito, oppure **ambìdar**.
      **È ora di…** è **'z ist zait zo** + infinito.
    `,
    compare: `«Sainan darnaach» è il nostro dialettale «**essere dietro a** fare», in veneto «so drio scrivare». Il tedesco non ha niente di simile. Anche darnaach vuol dire «dietro, dopo».`,
    examples: [
      ["Ich pin darnaach geenan hòam.", "Sto per andare a casa."],
      ["Ich pin gabeest darnaach schraiban.", "Stavo scrivendo."],
      ["Ar ist saldo darnaach schraiban éppazen.", "Sta sempre scrivendo qualcosa."],
      ["Se habent khöt, 'z bill règanan.", "Hanno detto che sarebbe piovuto."],
      ["Palle géech hòam inschainan.", "Tra poco vado a casa a cenare."],
      ["'Z ist schiar zait zo imbaizan.", "È quasi ora di pranzare."],
    ],
    exercises: [
      { p: "Sto andando a messa: Ich pin ___ geenan zo misse.", a: ["darnaach"], e: "sainan darnaach + infinito." },
      { p: "Hanno detto che sarebbe piovuto: Se habent khöt, 'z ___ règanan.", a: ["bill"], e: "Il futuro non cambia dopo un passato." },
      { p: "Stavo scrivendo: Ich pin ___ darnaach schraiban.", a: ["gabeest"], h: "sainan", e: "Al passato: pin gabeest." },
      { p: "È quasi ora di pranzare: 'Z ist schiar zait ___ imbaizan.", a: ["zo"], e: "zait zo + infinito." },
      { p: "«Ar ist saldo darnaach schraiban» vuol dire…", a: ["Sta sempre scrivendo"], c: ["Sta sempre scrivendo", "Ha scritto dopo", "Scriverà domani"], e: "sainan darnaach = stare facendo.", w: { "Ha scritto dopo": "darnaach da solo è «dopo», ma qui è con sainan e un infinito.", "Scriverà domani": "Il futuro si fa con bill o con il presente." } },
    ],
    tags: ["verbi", "futuro"],
  },
  {
    structure: "khimmet gamàcht · ist khènt garüufet · ist gamàcht met",
    title: "Il passivo: «viene fatto»",
    text: `
      Il passivo si fa con **khèmman** (venire) + participio, proprio come in italiano:

      | | cimbro | italiano |
      | presente | **khimmet gamàcht** | viene fatto |
      | passato | **ist khènt gamàcht** | è stato fatto, veniva fatto |
      | infinito | **khèmman gamàcht** | essere fatto |

      Per uno **stato**, il risultato, si usa **sainan**: dar kheese **ist gamàcht** mettar milche.
      **Da chi** è fatto si dice con **von** + dativo: **vomme** pachar (dal fornaio).

      Sono frasi comuni nei racconti del passato: Bar sainan **khènt garüufet** «profughi».
    `,
    compare: `Il tedesco usa «werden» (wird gemacht). Il cimbro usa **venire**, come l'**italiano**: viene fatto → khimmet gamàcht.`,
    examples: [
      ["'Z pròat ist gapàchet vomme pachar.", "Il pane è cotto dal fornaio."],
      ["Bar sainan khènt garüufet «profughi», bittan órndar namo!", "Ci chiamavano «profughi», che brutto nome!"],
      ["De milch ba hia khimmet gamàcht dar kheese.", "Il latte con cui qui viene fatto il formaggio."],
      ["De bolla ist khènt gabèschet an paar vérte.", "La lana veniva lavata un paio di volte."],
      ["De krégen saint ganützet inz vöarhaus.", "Le sedie si usano in cucina."],
    ],
    exercises: [
      { p: "Viene fatto il formaggio: ___ gamàcht dar kheese", a: ["khimmet"], h: "khèmman", e: "Passivo: khèmman + participio." },
      { p: "La lana veniva lavata: De bolla ist ___ gabèschet.", a: ["khènt"], h: "khèmman", e: "Al passato: ist khènt + participio." },
      { p: "Il pane è cotto dal fornaio: 'Z pròat ist gapàchet ___ pachar.", a: ["vomme"], e: "von + me = vomme." },
      { p: "«Ci chiamavano profughi» →", a: ["Bar sainan khènt garüufet profughi"], c: ["Bar sainan khènt garüufet profughi", "Bar haban garüufet profughi", "Bar khèmman rüufan profughi"], e: "Alla lettera: siamo venuti chiamati.", w: { "Bar haban garüufet profughi": "Vuol dire «abbiamo chiamato».", "Bar khèmman rüufan profughi": "Serve il participio: garüufet." } },
    ],
    tags: ["verbi", "passivo"],
  },
  {
    structure: "zo èzzan · zo steenan au · lóofanten · trìnkhanten",
    title: "Infinito con «zo» e gerundio in -anten",
    text: `
      **Zo + infinito** copre i nostri «da», «di», «a», «per»:
      - guut **zo èzzan** (buono **da** mangiare)
      - zait **zo steenan** au (tempo **di** alzarsi)
      - haban **zo khödan** (avere **da** dire, dover dire)
      - dar vaartakh ist gamàcht **zo rastan** (è fatto **per** riposare)

      Dopo i **modali** e dopo **lazzan**, **séghan** e **hòrran** niente zo: làzzmich **dénkhan**, ich man **khèmman**.
      Con **ane** (senza) può mancare: ane **haltan** au (senza fermarsi).

      **Il gerundio** finisce in **-anten** (o -enten) e traduce il nostro «-ando, -endo»:

      | infinito | gerundio | |
      | lóofan | **lóofanten** | correndo |
      | trinkhan | **trìnkhanten** | bevendo |
      | mòonan | **mòonanten** | credendo |
      | sainan | **sainten** | essendo |
      | haban | **hàbanten** | avendo |
    `,
    compare: `Il gerundio è un tratto speciale del cimbro: il tedesco non ha una forma così usata. Già Schmeller, nell'Ottocento, notava che i cimbri l'avevano modellata sul gerundio **italiano** («facendo», «venendo»).`,
    examples: [
      ["Nèt alle de sbémme saint guut zo èzzan.", "Non tutti i funghi sono buoni da mangiare."],
      ["Dar vaartakh ist gamàcht zo rastan.", "Il giorno festivo è fatto per riposare."],
      ["Ar khimmet lóofanten.", "Viene correndo."],
      ["Lìmmdar in duarst trìnkhanten vrischez bazzar!", "Togliti la sete bevendo acqua fresca!"],
      ["'Z haus, sainten alt, ist gavàllet in haufen.", "La casa, essendo vecchia, crollò."],
    ],
    exercises: [
      { p: "Buono da mangiare: guut ___ èzzan", a: ["zo"], e: "«Da» + infinito = zo." },
      { p: "Viene correndo: Ar khimmet ___", a: ["lóofanten"], h: "lóofan", e: "Gerundio: -anten." },
      { p: "Essendo vecchia: ___ alt", a: ["sainten"], h: "sainan", e: "Gerundio di sainan: sainten." },
      { p: "«Lasciami riflettere!» →", a: ["Làzzmich dénkhan drau!"], c: ["Làzzmich dénkhan drau!", "Làzzmich zo dénkhan drau!", "Làzzmich dénkhanten drau!"], e: "Dopo lazzan l'infinito è senza zo.", w: { "Làzzmich zo dénkhan drau!": "Con lazzan lo zo non si mette.", "Làzzmich dénkhanten drau!": "Il gerundio vorrebbe dire «riflettendo»." } },
    ],
    tags: ["verbi", "infinito"],
  },
  {
    structure: "éppazen · éppadòaz · vil · mintzikh · zovìl · antìa an bòtta",
    title: "Qualcuno, qualcosa, molto, poco, volte",
    text: `
      | cosa o persona | | quantità | |
      | **éppazen, éppaz** | qualcosa | **vil** | molto, molti |
      | **éppadòaz** | qualcuno | **mintzikh** | poco, pochi |
      | **éppadan** | qualche (persona, luogo) | **zovìl** | troppo |
      | **an ilchar, ilcharz** | ciascuno | **an minsche** | un po' |
      | **allez** / **alle** | tutto / tutti | **mèeront** | di più |
      | **nicht** / **khòaz** | niente / nessuno | **-sen** | ne |

      **Ne** si dice **-sen**: ich màn**sen** nemmèar (non **ne** posso più).

      **Quante volte?** Il nome è **vart**, plurale **vérte**, oppure **bòtta**:
      - **antìa an bòtta** (qualche volta), **mèeront vérte** (più volte)
      - **zbòa vérte** (due volte), **zèghan vérte** (dieci volte)
      - **ofte** (spesso), **hörtan** e **saldo** (sempre), **nia** (mai)

      **Primo e ultimo**: dar **èerste**, dar **léste**. Poi **dritte** (terzo), **viarte** (quarto), **sìbante** (settimo).
    `,
    compare: `**Mintzikh** non cambia mai: mintzikh baibar (poche donne), an mintzikh saltz (un po' di sale). **Vil** si riconosce dal tedesco viel, **nicht** invece inganna: vuol dire «niente».`,
    examples: [
      ["Hàsto nèt vorgèzzet éppazen?", "Non hai dimenticato qualcosa?"],
      ["Liarn, an de bill sainan éppadòaz!", "Impara, se vuoi essere qualcuno!"],
      ["Zovìl saltz schopaart allez.", "Troppo sale guasta tutto."],
      ["Mintzikh haüsar.", "Poche case."],
      ["Tausinkh saint zèghan vérte hundart.", "Mille è dieci volte cento."],
      ["Ich mànsen nemmèar.", "Non ne posso più."],
    ],
    exercises: [
      { p: "Non hai dimenticato qualcosa? Hàsto nèt vorgèzzet ___ ?", a: ["éppazen", "éppaz"], e: "éppazen = qualcosa." },
      { p: "Troppo sale guasta tutto: ___ saltz schopaart allez.", a: ["Zovìl"], e: "zovìl = troppo." },
      { p: "Chi presto dà, dà due volte: Dèar ba git bohénne, git zbòa ___", a: ["vérte"], h: "vart", e: "Il plurale di vart è vérte." },
      { p: "Qualche volta: antìa an ___", a: ["bòtta"], e: "antìa an bòtta = qualche volta." },
      { p: "«Impara, se vuoi essere qualcuno» →", a: ["Liarn, an de bill sainan éppadòaz!"], c: ["Liarn, an de bill sainan éppadòaz!", "Liarn, an de bill sainan éppazen!", "Liarn, an de bill sainan khòaz!"], e: "Qualcuno = éppadòaz.", w: { "Liarn, an de bill sainan éppazen!": "éppazen è una cosa: qualcosa.", "Liarn, an de bill sainan khòaz!": "khòaz = nessuno." } },
    ],
    tags: ["pronomi", "quantità"],
  },
  {
    structure: "1842 → oggi: taghe → tage · kemmet → khimmet · z' → 'z",
    title: "Leggere il cimbro antico: il catechismo del 1842",
    text: `
      Nel 1842 il seminario di Padova ristampò un piccolo catechismo in cimbro, **Dar kloane catechismo**, per i paesi dell'Altopiano dove la lingua era ancora viva. È uno dei testi più belli per allenarsi: con quello che sai lo puoi già capire.

      La lingua è quasi la stessa, **la grafia no**:

      | 1842 | grafia di oggi | |
      | **k** (kemmet, Kint) | **kh** | khimmet, khint |
      | **gh** (taghe) | **g** o gh | tage |
      | **z'** baip | **'z** baip | la donna |
      | af disa **belt** | af disa **bèlt** | su questo mondo |
      | **köden** | **khödan** | dire |
      | **da, ba** | **ba** | che |
      | **niet** | **nijet** | no |

      **Ecco i comandamenti**, alla settima lezione (De síbene schule):
      - «**Earn vater un muter.**» (Onorare padre e madre.)
      - «**Töten net koaz.**» (Non uccidere nessuno.)
      - «**Stooln net.**» (Non rubare.)

      E l'inizio del **Padre nostro**:
      «**Ünzar Vater von me Hümmele, sai gaéart eür halgar namo.**» (Padre nostro del cielo, sia onorato il vostro santo nome.) E più avanti: «**ghetüz heüte ünzar proat von altághe**» (dateci oggi il nostro pane di ogni giorno).

      Riconosci **sai**, il congiuntivo di sainan, e **-üz** (a noi), attaccato al verbo.
    `,
    compare: `A Dio si dà del **voi**: eür namo, ghet. È la stessa cortesia che hai visto con Iart. Oggi, nella grafia del dizionario, «il nostro pane» sarebbe 'z ünjar pròat.`,
    examples: [
      ["Earn vater un muter.", "Onorare padre e madre. (1842)"],
      ["Stooln net.", "Non rubare. (1842)"],
      ["Baz ist z'gapèt?", "Che cos'è la preghiera? (1842)"],
      ["Gabüart in bintar-zait.", "Nato nella stagione d'inverno. (canto di Natale, 1842)"],
    ],
    exercises: [
      { p: "Nel 1842 si scriveva «taghe». Oggi, nella grafia di Roana: ___", a: ["tage"], e: "gh → g: tage (giorni)." },
      { p: "«Kint» (1842) oggi si scrive…", a: ["khint"], e: "k → kh: khint." },
      { p: "In «ghetüz heüte ünzar proat», -üz vuol dire…", a: ["a noi"], c: ["a noi", "a voi", "a loro"], e: "ghet + üz = dateci.", w: { "a voi": "A voi sarebbe -ach.", "a loro": "A loro sarebbe -in." } },
      { p: "«Töten net koaz» vuol dire…", a: ["Non uccidere nessuno"], c: ["Non uccidere nessuno", "Non dire niente", "Non rubare"], e: "koaz = oggi khòaz, nessuno.", w: { "Non dire niente": "Dire = köden.", "Non rubare": "È «Stooln net»." } },
    ],
    tags: ["lettura", "storia"],
  },
];
