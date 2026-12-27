// Gramática A2.

export default [
  {
    structure: "he comido · has visto · ha hecho",
    title: "Il pretérito perfecto (he hablado)",
    text: `
      Si forma come il passato prossimo italiano: **haber** al presente + **participio**. L'ausiliare è **sempre haber**, anche dove l'italiano usa «essere».

      | persona | haber | + participio |
      | yo | he | hablado |
      | tú | has | comido |
      | él / ella / usted | ha | vivido |
      | nosotros | hemos | ido |
      | vosotros | habéis | estado |
      | ellos / ustedes | han | salido |

      **Participio**: -ar → **-ado** (hablado), -er/-ir → **-ido** (comido, vivido). Irregolari frequenti: hecho (hacer), dicho (decir), visto (ver), escrito (escribir), puesto (poner), vuelto (volver), abierto (abrir), roto (romper), muerto (morir).

      **Quando si usa (in Spagna)**: per azioni passate in un periodo **non ancora concluso** o senza data, con hoy, esta mañana, esta semana, este año, ya, todavía no, nunca, alguna vez.
    `,
    compare: `Due differenze dall'italiano: 1) sempre **haber**: «he ido» = sono andato, «me he levantado» = mi sono alzato; 2) il participio **non concorda** mai: «María ha llegado» (Maria è arrivata).`,
    examples: [
      ["Hoy he trabajado mucho.", "Oggi ho lavorato molto."],
      ["¿Has estado alguna vez en Sevilla?", "Sei mai stato a Siviglia?"],
      ["Esta mañana me he levantado tarde.", "Stamattina mi sono alzato tardi."],
      ["Todavía no hemos visto la Alhambra.", "Non abbiamo ancora visto l'Alhambra."],
      ["Ana ha vuelto de vacaciones.", "Ana è tornata dalle vacanze."],
    ],
    exercises: [
      { p: "Esta semana ___ (yo, trabajar) mucho.", a: ["he trabajado"], e: "haber (he) + participio in -ado." },
      { p: "¿___ (tú, ir) alguna vez a México?", a: ["Has ido"], h: "ausiliare sempre haber", e: "In spagnolo: has ido (non «eres ido»)." },
      { p: "Mis amigos ___ (llegar) esta mañana.", a: ["han llegado"], e: "han llegado: il participio non concorda." },
      { p: "¿Qué ___ (vosotros, hacer) hoy?", a: ["habéis hecho"], h: "hacer è irregolare", e: "Participio di hacer: hecho." },
      { p: "Todavía no ___ (yo, escribir) el correo.", a: ["he escrito"], e: "Participio di escribir: escrito." },
      { p: "Quale frase è corretta?", a: ["Marta ha salido."], c: ["Marta ha salido.", "Marta es salida.", "Marta ha salida."], e: "Ausiliare haber e participio invariabile.", w: { "Marta es salida.": "Calco dell'italiano «è uscita»: in spagnolo l'ausiliare è sempre haber.", "Marta ha salida.": "Il participio con haber non concorda mai: salido." } },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "hablé · comí · viví",
    title: "Il pretérito indefinido regolare",
    text: `
      L'**indefinido** racconta azioni concluse in un tempo concluso: ayer, anoche, el año pasado, en 2019, hace dos días. Corrisponde al passato remoto italiano, ma in spagnolo è **di uso quotidiano**.

      | persona | hablar | comer / vivir |
      | yo | hablé | comí / viví |
      | tú | hablaste | comiste / viviste |
      | él / ella / usted | habló | comió / vivió |
      | nosotros | hablamos | comimos / vivimos |
      | vosotros | hablasteis | comisteis / vivisteis |
      | ellos / ustedes | hablaron | comieron / vivieron |

      - L'accento su **é / ó** è fondamentale: hablo (parlo) / habló (parlò).
      - nosotros di -ar e -ir è uguale al presente (hablamos, vivimos): decide il contesto.
      - Ortografia alla 1ª persona: busqué (buscar), llegué (llegar), empecé (empezar).
    `,
    compare: `In Spagna «ieri ho mangiato paella» si dice con l'indefinido: **ayer comí paella**, non «he comido». L'italiano parlato del nord userebbe il passato prossimo: attenzione a non tradurre automaticamente.`,
    examples: [
      ["Ayer cené con unos amigos.", "Ieri ho cenato con degli amici."],
      ["El año pasado viajamos a Perú.", "L'anno scorso siamo andati in Perù."],
      ["¿A qué hora llegaste anoche?", "A che ora sei arrivato ieri sera?"],
      ["Mis padres se casaron en 1985.", "I miei genitori si sono sposati nel 1985."],
      ["Busqué las llaves por todas partes.", "Ho cercato le chiavi dappertutto."],
    ],
    exercises: [
      { p: "Ayer ___ (yo, comprar) un libro.", a: ["compré"], e: "-ar, yo: compré, con accento." },
      { p: "¿___ (tú, ver) el partido anoche?", a: ["Viste"], h: "ver: vi, viste, vio…", e: "ver all'indefinido: viste, regolare come comiste. Le forme di una sillaba (vi, vio) non hanno accento." },
      { p: "Él ___ (escribir) una carta.", a: ["escribió"], e: "-ir, él: escribió." },
      { p: "Ellos ___ (vivir) en Lima diez años.", a: ["vivieron"], e: "-ir, ellos: vivieron." },
      { p: "Ayer ___ (yo, llegar) tarde.", a: ["llegué"], h: "attenzione alla g", e: "Per mantenere il suono duro: llegué." },
      { p: "«Hablo» o «habló»? «Lui parlò con il direttore»: Él ___ con el director.", a: ["habló"], e: "habló (3ª persona, passato) ≠ hablo (io parlo)." },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "fui · tuve · hice · dije",
    title: "L'indefinido irregolare",
    text: `
      I verbi più usati sono irregolari all'indefinido. Molti hanno una **radice nuova** e desinenze **senza accento**: -e, -iste, -o, -imos, -isteis, -ieron.

      | infinito | radice | yo / él |
      | tener | tuv- | tuve / tuvo |
      | estar | estuv- | estuve / estuvo |
      | poder | pud- | pude / pudo |
      | poner | pus- | puse / puso |
      | saber | sup- | supe / supo |
      | querer | quis- | quise / quiso |
      | venir | vin- | vine / vino |
      | hacer | hic- | hice / **hizo** |
      | decir | dij- | dije / dijo (ellos **dijeron**) |
      | traer | traj- | traje / trajo (ellos trajeron) |

      **Ser e ir** hanno le stesse forme: fui, fuiste, fue, fuimos, fuisteis, fueron.
      **Dar**: di, diste, dio, dimos, disteis, dieron. **Ver**: vi, viste, vio…
      **-ir con cambio vocalico** cambiano alla 3ª persona: pedir → pidió, pidieron; dormir → durmió, durmieron.
    `,
    compare: `Molte radici ricordano il passato remoto italiano: tuve ~ tenni, hice ~ feci, dije ~ dissi, vine ~ venni, puse ~ posi, quise ~ volli. «Fui» vale sia «fui» (essere) sia «andai».`,
    examples: [
      ["El sábado fuimos a la playa.", "Sabato siamo andati in spiaggia."],
      ["No pude ir a la reunión.", "Non sono potuto andare alla riunione."],
      ["¿Qué hiciste el fin de semana?", "Cosa hai fatto nel fine settimana?"],
      ["Me dijo que estaba cansado.", "Mi ha detto che era stanco."],
      ["Ayer estuve en casa todo el día.", "Ieri sono stato a casa tutto il giorno."],
    ],
    exercises: [
      { p: "Ayer ___ (yo, tener) mucho trabajo.", a: ["tuve"], e: "tener → tuv- → tuve." },
      { p: "¿Qué ___ (tú, hacer) anoche?", a: ["hiciste"], e: "hacer → hic- → hiciste." },
      { p: "Él ___ (hacer) la cena.", a: ["hizo"], h: "c → z", e: "3ª persona: hizo (con z)." },
      { p: "Ellos me ___ (decir) la verdad.", a: ["dijeron"], h: "radice in j", e: "Dopo j la desinenza è -eron: dijeron." },
      { p: "El verano pasado ___ (nosotros, ir) a Cuba.", a: ["fuimos"], e: "ir: fui, fuiste, fue, fuimos…" },
      { p: "La niña ___ (dormir) diez horas.", a: ["durmió"], e: "-ir con o→ue: alla 3ª persona o→u: durmió." },
    ],
    tags: ["verbi", "passato", "irregolari"],
  },
  {
    structure: "hablaba · comía · era · iba",
    title: "Il pretérito imperfecto",
    text: `
      L'**imperfecto** descrive il passato: abitudini, situazioni, sfondo di un racconto, età, ora, tempo atmosferico. È il nostro imperfetto, e si usa nello stesso modo.

      | persona | hablar | comer / vivir |
      | yo | hablaba | comía |
      | tú | hablabas | comías |
      | él / ella / usted | hablaba | comía |
      | nosotros | hablábamos | comíamos |
      | vosotros | hablabais | comíais |
      | ellos / ustedes | hablaban | comían |

      Solo **tre irregolari**:
      | ser | ir | ver |
      | era | iba | veía |
      | eras | ibas | veías |
      | era | iba | veía |
      | éramos | íbamos | veíamos |
      | erais | ibais | veíais |
      | eran | iban | veían |

      Parole tipiche: antes, de niño, cuando era pequeño, siempre, todos los días, a menudo, mientras.
    `,
    compare: `Funziona come l'imperfetto italiano: «da bambino giocavo» = **de niño jugaba**. Attenzione alle desinenze -aba (con b) per -ar e -ía (con accento) per -er/-ir.`,
    examples: [
      ["De niño vivía en un pueblo.", "Da bambino vivevo in un paesino."],
      ["Todos los veranos íbamos a la playa.", "Ogni estate andavamo al mare."],
      ["Mi abuela era muy alta.", "Mia nonna era molto alta."],
      ["Hacía mucho calor y no había nadie en la calle.", "Faceva molto caldo e non c'era nessuno per strada."],
      ["Antes trabajaba en un banco.", "Prima lavoravo in una banca."],
    ],
    exercises: [
      { p: "Cuando era pequeño, ___ (jugar) en la calle.", a: ["jugaba"], e: "-ar: jugaba." },
      { p: "Antes nosotros ___ (vivir) en Turín.", a: ["vivíamos"], e: "-ir, nosotros: vivíamos." },
      { p: "Mi abuelo ___ (ser) pescador.", a: ["era"], e: "ser all'imperfecto: era." },
      { p: "Los domingos ___ (ir, ellos) a misa.", a: ["iban"], e: "ir: iba, ibas, iba, íbamos, ibais, iban." },
      { p: "¿Qué ___ (tú, hacer) cuando te llamé?", a: ["hacías"], e: "Azione in corso nel passato: imperfecto hacías." },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "estaba en casa cuando sonó el teléfono",
    title: "Indefinido o imperfecto?",
    text: `
      Nella narrazione si combinano proprio come passato remoto/prossimo e imperfetto in italiano:

      | indefinido (fatti) | imperfecto (sfondo) |
      | azione conclusa, puntuale | situazione, descrizione |
      | Llegué a las ocho. | Eran las ocho. |
      | Ayer llovió todo el día. (periodo chiuso) | Llovía y hacía frío. (descrizione) |
      | sequenza di fatti: se levantó, se duchó y salió | azione in corso interrotta: dormía cuando… |

      **Test pratico**: se in italiano useresti l'imperfetto, in spagnolo usa l'imperfecto; se useresti passato prossimo/remoto per un fatto concluso nel passato (ieri, l'anno scorso), usa l'indefinido.

      Alcuni verbi cambiano sfumatura: **conocí** (ho conosciuto, incontrato per la prima volta) / **conocía** (conoscevo); **supe** (ho saputo, venuto a sapere) / **sabía** (sapevo); **quise** (ho cercato di) / **quería** (volevo).
    `,
    compare: `La logica è identica all'italiano. L'unica differenza è che in Spagna per fatti di un tempo concluso l'italiano usa spesso il passato prossimo («ieri sono andato») mentre lo spagnolo usa l'indefinido («ayer fui»).`,
    examples: [
      ["Estaba en la ducha cuando sonó el teléfono.", "Ero sotto la doccia quando è squillato il telefono."],
      ["Cuando llegamos, todos dormían.", "Quando siamo arrivati, dormivano tutti."],
      ["Conocí a mi mujer en Granada. Ella estudiaba allí.", "Ho conosciuto mia moglie a Granada. Lei studiava lì."],
      ["Hacía sol, así que fuimos a la playa.", "C'era il sole, così siamo andati al mare."],
      ["Ayer no fui a clase porque estaba enfermo.", "Ieri non sono andato a lezione perché ero malato."],
    ],
    exercises: [
      { p: "Mientras yo ___ (cocinar), llegó Pedro.", a: ["cocinaba"], e: "Azione in corso interrotta: imperfecto." },
      { p: "Ayer ___ (yo, levantarse) a las siete, me duché y salí.", a: ["me levanté"], e: "Sequenza di fatti conclusi: indefinido." },
      { p: "De niña, María ___ (tener) un perro.", a: ["tenía"], e: "Situazione nel passato: imperfecto." },
      { p: "El año pasado ___ (nosotros, estar) en Argentina.", a: ["estuvimos"], e: "Periodo concluso (el año pasado): indefinido." },
      { p: "«Ho conosciuto Juan a una festa»: ___ a Juan en una fiesta.", a: ["Conocí"], c: ["Conocí", "Conocía", "He conocido"], e: "Primo incontro, fatto puntuale: conocí.", w: { Conocía: "conocía = conoscevo (lo conoscevo già).", "He conocido": "Possibile solo se la festa è di oggi o di questa settimana." } },
    ],
    tags: ["verbi", "passato"],
  },
  {
    structure: "lo · la · le · se lo",
    title: "I pronomi complemento",
    text: `
      | persona | diretto (lo vedo) | indiretto (gli/le parlo) |
      | yo | me | me |
      | tú | te | te |
      | él / ella / usted | **lo / la** | **le** |
      | nosotros | nos | nos |
      | vosotros | os | os |
      | ellos / ustedes | **los / las** | **les** |

      **Posizione**: prima del verbo coniugato (**lo** veo), attaccati a infinito, gerundio e imperativo affermativo (quiero ver**lo**, estoy mirándo**lo**, ¡míra**lo**!).

      **Due pronomi insieme**: prima l'indiretto, poi il diretto: **me lo** das, **te la** compro. Se il primo è le o les, diventa **se**: ¿El libro? **Se lo** doy (a él / a ella / a ustedes).

      In spagnolo il complemento indiretto spesso si **raddoppia**: **Le** di el libro **a Ana**. **Les** escribo **a mis padres**.
    `,
    compare: `Come «glielo» in italiano, ma spezzato: «glielo do» = **se lo doy**. E il raddoppio («le di a Ana») è normale in spagnolo, mentre in italiano «le ho dato ad Ana» è scorretto.`,
    examples: [
      ["¿Has visto a Pedro? — Sí, lo he visto esta mañana.", "Hai visto Pedro? — Sì, l'ho visto stamattina."],
      ["Le escribo un correo a la directora.", "Scrivo un'e-mail alla direttrice."],
      ["¿Me prestas tu bici? — Sí, te la presto.", "Mi presti la bici? — Sì, te la presto."],
      ["¿Le has dado las llaves a Ana? — Sí, se las he dado.", "Hai dato le chiavi ad Ana? — Sì, gliele ho date."],
      ["Voy a llamarlos mañana.", "Li chiamo domani."],
    ],
    exercises: [
      { p: "¿Conoces a Lucía? — Sí, ___ conozco.", a: ["la"], e: "Diretto femminile: la." },
      { p: "___ he dicho la verdad a mis padres.", a: ["Les"], e: "Indiretto plurale (a mis padres): les." },
      { p: "¿El regalo? Mañana ___ lo doy a Juan.", a: ["se"], h: "le + lo", e: "le davanti a lo diventa se: se lo doy." },
      { p: "¿Las fotos? Te ___ mando esta noche.", a: ["las"], e: "Diretto femminile plurale: las." },
      { p: "Quiero ___ ahora. (vederlo: ver + lo)", a: ["verlo"], e: "Con l'infinito il pronome si attacca: verlo." },
      { p: "Quale frase è corretta?", a: ["Se lo explico a mi hermano."], c: ["Se lo explico a mi hermano.", "Le lo explico a mi hermano.", "Lo le explico a mi hermano."], e: "le + lo → se lo; prima l'indiretto.", w: { "Le lo explico a mi hermano.": "le davanti a lo/la/los/las diventa sempre se.", "Lo le explico a mi hermano.": "L'ordine è indiretto + diretto, e le diventa se." } },
    ],
    tags: ["pronomi"],
  },
  {
    structure: "estoy comiendo · sigo trabajando · llevo dos años",
    title: "Estar + gerundio e altre perifrasi",
    text: `
      **Estar + gerundio** = azione in corso (sto facendo):
      - **Estoy trabajando**. ¿Qué **estás haciendo**?

      **Gerundio**: -ar → **-ando** (hablando), -er/-ir → **-iendo** (comiendo, viviendo). Irregolari: leyendo, oyendo, yendo (ir), durmiendo, pidiendo, diciendo, viniendo, pudiendo.

      Altre perifrasi utilissime:
      | perifrasi | significato | esempio |
      | seguir + gerundio | continuare a | Sigo viviendo en Madrid. |
      | llevar + tempo + gerundio | fare qualcosa da | Llevo dos años estudiando español. |
      | volver a + infinito | fare di nuovo | He vuelto a ver la película. |
      | acabar de + infinito | aver appena fatto | Acabo de comer. |
      | dejar de + infinito | smettere di | He dejado de fumar. |
      | empezar a + infinito | cominciare a | Empieza a llover. |
    `,
    compare: `«Sto mangiando» = **estoy comiendo**, come in italiano. Molto utile «llevar + tempo»: «studio spagnolo da due anni» = **llevo dos años estudiando español**. E «ri-» (rivedere, rifare) si dice spesso con **volver a**.`,
    examples: [
      ["¿Qué estás haciendo? — Estoy leyendo.", "Cosa stai facendo? — Sto leggendo."],
      ["Sigo trabajando en la misma empresa.", "Lavoro ancora nella stessa azienda."],
      ["Llevo tres meses viviendo aquí.", "Vivo qui da tre mesi."],
      ["Ha vuelto a llover.", "Ha ripreso a piovere."],
      ["Acabo de llegar al hotel.", "Sono appena arrivato in albergo."],
    ],
    exercises: [
      { p: "Ahora estoy ___ (comer).", a: ["comiendo"], e: "-er → -iendo." },
      { p: "Los niños están ___ (dormir).", a: ["durmiendo"], h: "o → u", e: "dormir → durmiendo." },
      { p: "___ dos años estudiando español. (llevo/llevas)", a: ["Llevo"], e: "llevar + tempo + gerundio: llevo dos años…" },
      { p: "He dejado ___ fumar.", a: ["de"], e: "dejar de + infinito = smettere di." },
      { p: "¿Sigues ___ (vivir) en Milán?", a: ["viviendo"], e: "seguir + gerundio = continuare a." },
      { p: "«Ho riletto il libro»: He vuelto ___ leer el libro.", a: ["a"], e: "volver a + infinito = fare di nuovo." },
    ],
    tags: ["verbi", "perifrasi"],
  },
  {
    structure: "más … que · tan … como · el más …",
    title: "Comparativi e superlativi",
    text: `
      | | struttura | esempio |
      | maggioranza | más + agg. + **que** | Madrid es más grande que Sevilla. |
      | minoranza | menos + agg. + **que** | El tren es menos caro que el avión. |
      | uguaglianza | **tan** + agg. + **como** | Es tan alto como su padre. |
      | uguaglianza con nomi | **tanto/a/os/as** + nome + **como** | Tengo tantos libros como tú. |
      | superlativo relativo | el/la/los/las + más + agg. (+ de) | Es la ciudad más bonita de España. |
      | superlativo assoluto | -ísimo | Es carísimo. Está buenísimo. |

      Irregolari: **mejor** (migliore, meglio), **peor**, **mayor** (più vecchio, maggiore), **menor** (più giovane, minore).
      Con i numeri: **más de** diez personas.
    `,
    compare: `«Più … di» = **más … que** (non «de»): «Ana è più alta di Luca» = Ana es más alta **que** Luca. Ma con i numeri si usa de: más **de** cien euros. «Tanto quanto» = **tan … como**.`,
    examples: [
      ["El AVE es más rápido que el autobús.", "L'AVE è più veloce dell'autobus."],
      ["Mi hermana es mayor que yo.", "Mia sorella è più grande di me."],
      ["Barcelona no es tan cara como Londres.", "Barcellona non è cara quanto Londra."],
      ["Es el mejor restaurante del barrio.", "È il miglior ristorante del quartiere."],
      ["La paella está buenísima.", "La paella è buonissima."],
    ],
    exercises: [
      { p: "Mi casa es más pequeña ___ la tuya.", a: ["que"], e: "Comparativo: más … que." },
      { p: "Juan es ___ simpático como su hermano.", a: ["tan"], e: "Uguaglianza: tan … como." },
      { p: "Este vino es ___ que el otro. (migliore)", a: ["mejor"], e: "Irregolare: mejor." },
      { p: "Había más ___ cien personas.", a: ["de"], e: "Con i numeri: más de." },
      { p: "La comida está ___ (buenísimo/a). (buonissima)", a: ["buenísima"], e: "Superlativo assoluto, femminile: buenísima." },
    ],
    tags: ["aggettivi", "comparativi"],
  },
  {
    structure: "¡habla! · ¡come! · ¡pase!",
    title: "L'imperativo affermativo",
    text: `
      | persona | hablar | comer | escribir |
      | tú | habla | come | escribe |
      | usted | hable | coma | escriba |
      | vosotros | hablad | comed | escribid |
      | ustedes | hablen | coman | escriban |

      - **tú** = 3ª persona del presente (habla, come). Irregolari: **di** (decir), **haz** (hacer), **ve** (ir), **pon** (poner), **sal** (salir), **sé** (ser), **ten** (tener), **ven** (venir).
      - **usted / ustedes** prendono la vocale «opposta»: -ar → -e (hable), -er/-ir → -a (coma). È il congiuntivo presente.
      - I pronomi si **attaccano** in fondo e spesso serve l'accento: **¡Dímelo!**, **¡Siéntate!**, **¡Ayúdeme!**
      - **vosotros** riflessivo perde la d: sentad + os → **sentaos**.
    `,
    compare: `Come in italiano i pronomi si uniscono all'imperativo («dimmelo» = **dímelo**). La forma di cortesia «parli, venga» corrisponde a **hable, venga**: anche in italiano è un congiuntivo.`,
    examples: [
      ["Pasa, pasa, estás en tu casa.", "Entra, entra, fa' come se fossi a casa tua."],
      ["Perdone, ¿me ayuda? — Sí, dígame.", "Mi scusi, mi aiuta? — Sì, mi dica."],
      ["Ven aquí y siéntate.", "Vieni qui e siediti."],
      ["Abran el libro en la página diez.", "Aprite (Loro) il libro a pagina dieci."],
      ["¡Hazlo ya!", "Fallo subito!"],
    ],
    exercises: [
      { p: "Tú: ___ (escuchar) bien.", a: ["escucha"], e: "tú = 3ª persona presente: escucha." },
      { p: "Usted: ___ (pasar), por favor.", a: ["pase"], e: "usted, -ar → -e: pase." },
      { p: "Tú: ___ (venir) mañana.", a: ["ven"], e: "venir → ven." },
      { p: "Tú: ___ (decir) la verdad.", a: ["di"], e: "decir → di." },
      { p: "Tú: ¡___ (sentarse)!", a: ["siéntate"], h: "pronome attaccato e accento", e: "sienta + te → siéntate (l'accento resta su sien)." },
      { p: "Ustedes: ___ (escribir) su nombre.", a: ["escriban"], e: "ustedes, -ir → -an: escriban." },
    ],
    tags: ["verbi", "imperativo"],
  },
  {
    structure: "hablaré · tendré · haré",
    title: "Il futuro semplice",
    text: `
      Si forma aggiungendo all'**infinito intero** le desinenze: **-é, -ás, -á, -emos, -éis, -án** (uguali per -ar, -er, -ir).

      | persona | hablar | ser |
      | yo | hablaré | seré |
      | tú | hablarás | serás |
      | él | hablará | será |
      | nosotros | hablaremos | seremos |
      | vosotros | hablaréis | seréis |
      | ellos | hablarán | serán |

      **Radici irregolari** (le stesse del condizionale): tendr- (tener), pondr- (poner), saldr- (salir), vendr- (venir), podr- (poder), sabr- (saber), habr- (haber), querr- (querer), har- (hacer), dir- (decir).

      Nel parlato per i piani si preferisce **ir a + infinito**; il futuro si usa per previsioni, promesse e per fare ipotesi sul presente: **Serán las diez** (saranno le dieci).
    `,
    compare: `Funziona come il futuro italiano, anche per le ipotesi («sarà a casa» = **estará en casa**). Le radici irregolari somigliano: avrò → tendré, farò → haré, dirò → diré, potrò → podré.`,
    examples: [
      ["Mañana lloverá en el norte.", "Domani pioverà al nord."],
      ["Te llamaré cuando llegue.", "Ti chiamerò quando arrivo."],
      ["El año que viene tendré más tiempo.", "L'anno prossimo avrò più tempo."],
      ["¿Dónde está Ana? — Estará en el trabajo.", "Dov'è Ana? — Sarà al lavoro."],
      ["No sé si podré ir.", "Non so se potrò andare."],
    ],
    exercises: [
      { p: "Mañana ___ (yo, ir) al médico.", a: ["iré"], e: "Infinito + é: iré." },
      { p: "¿___ (tú, venir) a la fiesta?", a: ["Vendrás"], h: "radice vendr-", e: "venir → vendr- + ás: vendrás." },
      { p: "Nosotros lo ___ (hacer) mañana.", a: ["haremos"], e: "hacer → har-: haremos." },
      { p: "¿Qué hora es? — No sé, ___ (ser) las tres.", a: ["serán"], h: "ipotesi sul presente", e: "Futuro di probabilità: serán las tres." },
      { p: "Ellos no ___ (poder) venir.", a: ["podrán"], e: "poder → podr-: podrán." },
    ],
    tags: ["verbi", "futuro"],
  },
  {
    structure: "por · para",
    title: "Por e para",
    text: `
      In italiano entrambe si traducono spesso «per». Il criterio:
      - **para** guarda **avanti**: scopo, destinazione, destinatario, scadenza, opinione.
      - **por** guarda **indietro o attraverso**: causa, mezzo, percorso, scambio, tempo approssimativo, agente del passivo.

      | para | por |
      | Estudio **para** aprender. (scopo) | Lo hago **por** ti. (a causa tua) |
      | Es **para** ti. (destinatario) | Gracias **por** el regalo. (causa) |
      | Salgo **para** Roma. (destinazione) | Paseo **por** Roma. (attraverso) |
      | **Para** el lunes. (scadenza) | **Por** la mañana. (parte del giorno) |
      | **Para** mí, es caro. (opinione) | Lo compré **por** diez euros. (scambio) |
      | | Te llamo **por** teléfono. (mezzo) |
    `,
    compare: `Trucchetto: se in italiano puoi dire «per (+ fine)», «verso», «entro» → **para**; se puoi dire «a causa di», «attraverso», «in cambio di», «tramite» → **por**. «Grazie per» è sempre **gracias por**.`,
    examples: [
      ["Este regalo es para tu madre.", "Questo regalo è per tua madre."],
      ["Gracias por tu ayuda.", "Grazie per il tuo aiuto."],
      ["Necesito el informe para el viernes.", "Mi serve la relazione per venerdì."],
      ["Caminamos por el centro.", "Camminiamo per il centro."],
      ["Estudio español para trabajar en Madrid.", "Studio spagnolo per lavorare a Madrid."],
    ],
    exercises: [
      { p: "Gracias ___ todo.", a: ["por"], e: "Causa: gracias por." },
      { p: "El tren ___ Valencia sale a las tres.", a: ["para"], e: "Destinazione: para." },
      { p: "Te llamo ___ teléfono.", a: ["por"], e: "Mezzo: por teléfono." },
      { p: "Tengo que terminar el trabajo ___ mañana.", a: ["para"], e: "Scadenza: para." },
      { p: "Compré la bici ___ cien euros.", a: ["por"], e: "Scambio, prezzo: por." },
      { p: "Ahorro dinero ___ viajar.", a: ["para"], e: "Scopo + infinito: para." },
    ],
    tags: ["preposizioni"],
  },
  {
    structure: "algo · nada · alguien · nadie · algún · ningún",
    title: "Indefiniti e doppia negazione",
    text: `
      | positivo | negativo |
      | algo (qualcosa) | nada (niente) |
      | alguien (qualcuno) | nadie (nessuno) |
      | algún/alguna/os/as (qualche, alcuno) | ningún/ninguna (nessun) |
      | siempre (sempre) | nunca, jamás (mai) |
      | también (anche) | tampoco (neanche) |

      **Doppia negazione** come in italiano: se la parola negativa viene **dopo** il verbo, serve **no** prima: **No** veo **nada**. Se viene **prima**, niente no: **Nadie** viene.

      **Alguno / ninguno** perdono la -o davanti a nome maschile: **algún** día, **ningún** problema.

      **Muy** (molto) davanti ad aggettivi e avverbi: muy bueno. **Mucho** con verbi e nomi: trabajo mucho, mucha gente.
    `,
    compare: `Uguale all'italiano: «non vedo niente» = no veo nada; «nessuno viene» = nadie viene. Attenzione a «molto»: **muy** + aggettivo (muy caro), **mucho** + nome o dopo un verbo (mucho dinero, me gusta mucho). Mai «mucho caro».`,
    examples: [
      ["¿Hay alguien en casa? — No, no hay nadie.", "C'è qualcuno in casa? — No, non c'è nessuno."],
      ["No tengo ningún problema.", "Non ho nessun problema."],
      ["¿Quieres algo de beber? — No, nada, gracias.", "Vuoi qualcosa da bere? — No, niente, grazie."],
      ["Nunca he estado en Cuba.", "Non sono mai stato a Cuba."],
      ["Es muy caro y no me gusta mucho.", "È molto caro e non mi piace molto."],
    ],
    exercises: [
      { p: "No conozco a ___ aquí. (nessuno)", a: ["nadie"], e: "nadie = nessuno (persone)." },
      { p: "¿Tienes ___ pregunta? (qualche)", a: ["alguna"], e: "Femminile: alguna pregunta." },
      { p: "No hay ___ problema. (nessun)", a: ["ningún"], h: "maschile singolare", e: "ninguno → ningún davanti a nome maschile." },
      { p: "El hotel es ___ bonito. (molto)", a: ["muy"], e: "Davanti ad aggettivo: muy." },
      { p: "Me gusta ___ esta ciudad. (molto)", a: ["mucho"], e: "Dopo un verbo: mucho." },
      { p: "Quale frase è corretta?", a: ["Nunca como carne."], c: ["Nunca como carne.", "No nunca como carne.", "Como carne nunca no."], e: "Se la parola negativa è prima del verbo, non serve no.", w: { "No nunca como carne.": "No + nunca prima del verbo è doppio: basta nunca.", "Como carne nunca no.": "Ordine sbagliato: no como carne nunca, oppure nunca como carne." } },
    ],
    tags: ["indefiniti", "negazione"],
  },
];
