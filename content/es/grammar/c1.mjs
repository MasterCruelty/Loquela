// Gramática C1.

export default [
  {
    structure: "el hecho de que · no es que · que yo sepa",
    title: "Congiuntivo: i casi complessi",
    text: `
      **El hecho de que / que + soggetto all'inizio**: congiuntivo anche se il fatto è vero, perché lo si **valuta**, non lo si informa.
      - **El hecho de que** no **haya** venido dice mucho de él.
      - **Que** llegues tarde no me sorprende.

      **No es que + congiuntivo… (sino que + indicativo)**: nega una spiegazione.
      - **No es que** no **quiera**, es que no puedo.

      **Verbi che cambiano significato con il modo**:
      | verbo | + indicativo | + congiuntivo |
      | decir | informare: Dice que **viene**. | ordinare: Dice que **vengas**. |
      | sentir | percepire: Siento que **tienes** razón. | dispiacersi: Siento que **estés** mal. |
      | entender / comprender | capire un fatto: Entiendo que **está** cansado. | trovare giustificato: Entiendo que **esté** cansado. |
      | suponer | supporre: Supongo que **vendrá**. | comportare: Esto supone que **trabajemos** más. |

      **Domande negative e retoriche**: ¿No crees que **es** / **sea** demasiado tarde? (indicativo = ne sono convinto; congiuntivo = ho un dubbio).

      **Formule fisse con congiuntivo**: **que yo sepa** (che io sappia), **que yo recuerde**, **o sea**, **sea quien sea**, **vengas o no vengas**, **diga lo que diga**, **así sea**.
    `,
    compare: `«Il fatto che» vuole il congiuntivo anche in italiano, ma spesso con l'indicativo nel parlato («il fatto che è venuto…»); in spagnolo la scelta sicura è il congiuntivo (l'indicativo si trova, ma solo per presentare il fatto come informazione nuova). Le coppie decir/sentir/entender sono le trappole più frequenti al C1: il modo cambia il significato, non la correttezza.`,
    examples: [
      ["El hecho de que no conteste es preocupante.", "Il fatto che non risponda è preoccupante."],
      ["No es que no me guste, es que estoy lleno.", "Non è che non mi piaccia, è che sono pieno."],
      ["Comprendo que estés enfadado, pero escúchame.", "Capisco che tu sia arrabbiato, ma ascoltami."],
      ["Que yo sepa, la reunión sigue siendo el martes.", "Che io sappia, la riunione è sempre martedì."],
      ["Le dije que se fuera, no que se enfadara.", "Gli dissi di andarsene, non di arrabbiarsi."],
    ],
    exercises: [
      { p: "El hecho de que ___ (ser) gratis no significa que sea bueno.", a: ["sea"], e: "El hecho de que + congiuntivo." },
      { p: "No es que no ___ (querer, yo), es que no tengo tiempo.", a: ["quiera"], e: "No es que + congiuntivo." },
      { p: "Mi madre dice que ___ (llevar, tú) paraguas. (ordine)", a: ["lleves"], e: "decir = ordinare → congiuntivo." },
      { p: "Mi madre dice que ___ (llover) mucho en Bilbao. (informazione)", a: ["llueve"], e: "decir = informare → indicativo." },
      { p: "Siento que no ___ (poder, vosotros) venir.", a: ["podáis"], e: "sentir = dispiacere → congiuntivo." },
      { p: "Que yo ___ (saber), no ha llamado nadie.", a: ["sepa"], e: "Formula fissa: que yo sepa." },
      { p: "«Entiendo que esté cansado» significa…", a: ["Trovo comprensibile che sia stanco"], c: ["Trovo comprensibile che sia stanco", "Mi rendo conto che è stanco", "Non capisco perché sia stanco"], e: "entender + congiuntivo = giustificare.", w: { "Mi rendo conto che è stanco": "Sarebbe con l'indicativo: entiendo que está cansado.", "Non capisco perché sia stanco": "Il contrario." } },
    ],
    tags: ["congiuntivo"],
  },
  {
    structure: "con que · siempre y cuando · a no ser que · en caso de que",
    title: "Condizionali alternative a «si»",
    text: `
      Oltre a **si**, lo spagnolo ha molte congiunzioni condizionali. Tutte vogliono il **congiuntivo**:

      | congiunzione | sfumatura | esempio |
      | **en caso de que** | nel caso in cui | **En caso de que** llueva, se suspende. |
      | **siempre que / siempre y cuando** | purché (condizione necessaria) | Te lo presto **siempre y cuando** me lo devuelvas. |
      | **con tal de que** | pur di, a patto che | Haría cualquier cosa **con tal de que** sea feliz. |
      | **a condición de que** | a condizione che (formale) | Firmaré **a condición de que** cambien el plazo. |
      | **a no ser que / a menos que / salvo que** | a meno che | Iré, **a no ser que** llueva. |
      | **con que** | basta che | **Con que** me avises, es suficiente. |
      | **como** (all'inizio) | minaccia / avvertimento | **Como** llegues tarde, me voy. |

      **Altre strutture condizionali**:
      - **de + infinito**: **De tener** dinero, viajaría.
      - **gerundio**: **Saliendo** ahora, llegamos a tiempo.
      - **participio**: **Bien mirado**, no es tan grave.
      - **por si (acaso) + indicativo**: Llévate el paraguas **por si** llueve (nel caso, per precauzione).
    `,
    compare: `**Como + congiuntivo** a inizio frase è una minaccia, non una causa: **Como no estudies, suspenderás** (se non studi, sarai bocciato). Confrontalo con **Como no estudió, suspendió** (siccome non ha studiato). E «per sicurezza» = **por si acaso**, con l'indicativo.`,
    examples: [
      ["En caso de que no pueda ir, te aviso.", "Nel caso in cui non possa venire, ti avviso."],
      ["Puedes salir, siempre y cuando vuelvas antes de las doce.", "Puoi uscire, purché torni prima di mezzanotte."],
      ["Iremos a la playa, a no ser que haga mal tiempo.", "Andremo al mare, a meno che non faccia brutto tempo."],
      ["Como vuelvas a mentirme, no te hablo más.", "Se mi menti di nuovo, non ti parlo più."],
      ["Llévate una chaqueta por si hace frío.", "Portati una giacca nel caso faccia freddo."],
    ],
    exercises: [
      { p: "Te ayudo, siempre y cuando me ___ (ayudar, tú) después.", a: ["ayudes"], e: "siempre y cuando + congiuntivo." },
      { p: "Iré a la boda, a no ser que ___ (estar, yo) enfermo.", a: ["esté"], e: "a no ser que + congiuntivo." },
      { p: "En caso de que ___ (haber) problemas, llámame.", a: ["haya"], e: "en caso de que + congiuntivo." },
      { p: "Compra pan por si ___ (venir) alguien.", a: ["viene"], e: "por si + indicativo." },
      { p: "Como no ___ (callarse, tú), me voy. (minaccia)", a: ["te calles"], e: "Como + congiuntivo = minaccia." },
      { p: "___ tener tiempo, iría contigo. (se avessi)", a: ["De"], e: "de + infinito = si." },
      { p: "«Basta che tu mi chiami» →", a: ["Con que me llames, basta."], c: ["Con que me llames, basta.", "Con que me llamas, basta.", "Con tal me llames, basta."], e: "con que + congiuntivo.", w: { "Con que me llamas, basta.": "Ci vuole il congiuntivo.", "Con tal me llames, basta.": "La forma è «con tal de que»." } },
    ],
    tags: ["congiuntivo", "frasi"],
  },
  {
    structure: "hubiera / hubiese hecho · si lo hubiese sabido",
    title: "Il trapassato del congiuntivo e la forma in -se",
    text: `
      **Pluscuamperfecto de subjuntivo**: **hubiera / hubiese + participio**.

      | persona | forma -ra | forma -se |
      | yo | hubiera hablado | hubiese hablado |
      | tú | hubieras | hubieses |
      | él / ella / usted | hubiera | hubiese |
      | nosotros | hubiéramos | hubiésemos |
      | vosotros | hubierais | hubieseis |
      | ellos / ustedes | hubieran | hubiesen |

      **Usi**: periodo ipotetico irreale (Si **hubiese sabido**…), desideri irrealizzabili (Ojalá **hubiera ido**), como si (Como si no **hubiera pasado** nada), concordanza al passato (No creía que **hubiera llegado**).

      **-ra o -se?**
      - nella maggior parte dei casi sono **intercambiabili**;
      - solo **-ra** può sostituire il condizionale: **Hubiera** preferido quedarme (= habría preferido); ~~Hubiese preferido~~ in questo senso è considerato meno corretto;
      - solo **-ra** ha usi di cortesia: **Quisiera** un café (vorrei un caffè), **Debieras** descansar.
      - la forma in **-se** è più frequente in Spagna nello scritto, e quasi assente in America.

      **Futuro de subjuntivo** (hablare, hubiere hablado): sopravvive solo in **testi giuridici** e formule fisse: «**Sea** lo que **fuere**», «Adonde **fueres**, haz lo que **vieres**» (paese che vai, usanza che trovi).
    `,
    compare: `In italiano il trapassato congiuntivo ha una sola forma («avessi saputo»); in spagnolo due, quasi sempre equivalenti. Un buon trucco: se puoi sostituire con il condizionale («avrei preferito»), usa **hubiera**, non hubiese.`,
    examples: [
      ["Si lo hubiese sabido antes, habría reservado.", "Se l'avessi saputo prima, avrei prenotato."],
      ["Hubiera preferido que me lo dijeras a la cara.", "Avrei preferito che me lo dicessi in faccia."],
      ["Quisiera hablar con la directora, por favor.", "Vorrei parlare con la direttrice, per favore."],
      ["Siguió trabajando como si no hubiese pasado nada.", "Continuò a lavorare come se non fosse successo niente."],
      ["Adonde fueres, haz lo que vieres.", "Paese che vai, usanza che trovi."],
    ],
    exercises: [
      { p: "Si ___ (estudiar, tú) más, habrías aprobado. (forma -se)", a: ["hubieses estudiado"], e: "hubiese + participio." },
      { p: "Ojalá no ___ (decir, yo) nada. (forma -ra)", a: ["hubiera dicho"], e: "Desiderio irrealizzabile nel passato." },
      { p: "___ (querer, yo) una mesa para dos. (cortesia)", a: ["Quisiera"], e: "Solo la forma -ra ha l'uso di cortesia." },
      { p: "Yo ___ (preferir) ir en tren. (= habría preferido)", a: ["hubiera preferido"], e: "Sostituisce il condizionale: solo -ra." },
      { p: "La forma -se di «hubiéramos» è…", a: ["hubiésemos"], c: ["hubiésemos", "hubiesemos", "hubiéramos"], e: "hubiésemos, con accento.", w: { hubiesemos: "Manca l'accento.", hubiéramos: "È la forma in -ra." } },
      { p: "«Sea lo que fuere» contiene un…", a: ["futuro del congiuntivo"], c: ["futuro del congiuntivo", "errore di battitura", "imperfetto indicativo"], e: "fuere è futuro de subjuntivo, oggi solo in formule e testi giuridici.", w: { "errore di battitura": "È una forma antica ma corretta.", "imperfetto indicativo": "Sarebbe «era»." } },
    ],
    tags: ["congiuntivo", "verbi"],
  },
  {
    structure: "se comió la tarta · se me murió el gato",
    title: "Il se aspettuale e il dativo etico",
    text: `
      **Se aspettuale (o intensivo)**: con alcuni verbi transitivi, il «se» sottolinea che l'azione è **completa**, totale, o fatta con coinvolgimento personale. Serve un oggetto **determinato**:
      - Comí tarta (ne ho mangiata) / **Me comí** la tarta (me la sono mangiata tutta).
      - Bebió agua / **Se bebió** dos litros de agua.
      - Leí el libro / **Me leí** el libro en una tarde (me lo sono letto tutto).
      - Sabe la lección / **Se sabe** la lección de memoria.

      **Verbi di movimento**: il «se» aggiunge l'idea di **partenza**: ir / **irse** (andare / andarsene), venir / **venirse**, salir / **salirse** (uscire da un luogo o dai limiti), caer / **caerse** (cadere accidentalmente).

      **Dativo etico (o di interesse)**: un pronome indiretto che indica chi è **coinvolto emotivamente**, senza essere grammaticalmente necessario:
      - **Se me** ha muerto el gato. (mi è morto il gatto: mi riguarda)
      - No **me** llores, por favor. (non piangere, per favore: lo dico per me)
      - **Cuídamele** bien. (trattamelo bene)
      - Mi hijo no **me** come nada. (mio figlio non mi mangia niente)
    `,
    compare: `L'italiano fa esattamente lo stesso («me la sono mangiata tutta», «mi è morto il gatto», «non mi mangia niente»): qui l'intuito italiano funziona benissimo. Attenzione solo a non usarlo con oggetti indeterminati: ~~Me comí tarta~~ suona strano; **Me comí la tarta / una tarta entera** va bene.`,
    examples: [
      ["Se bebió una botella de vino él solo.", "Si è bevuto una bottiglia di vino da solo."],
      ["Me leí la novela en un fin de semana.", "Mi sono letto il romanzo in un fine settimana."],
      ["Se me ha estropeado el portátil justo antes del examen.", "Mi si è rotto il portatile proprio prima dell'esame."],
      ["No te me pongas nervioso ahora.", "Non mi diventare nervoso adesso."],
      ["Nos vamos, que es tarde.", "Ce ne andiamo, che è tardi."],
    ],
    exercises: [
      { p: "Pablo ___ ___ toda la pizza. (si è mangiato)", a: ["se comió", "se ha comido"], e: "Se aspettuale: azione completa con oggetto determinato." },
      { p: "Ya es tarde, ___ ___ . (me ne vado)", a: ["me voy"], h: "irse", e: "irse = andarsene." },
      { p: "Mi è morto il gatto: Se ___ murió el gato.", a: ["me"], e: "Dativo di interesse: se me murió." },
      { p: "Mio figlio non mi studia niente: Mi hijo no ___ estudia nada.", a: ["me"], e: "Dativo etico." },
      { p: "Quale frase è più naturale?", a: ["Me comí la tarta entera."], c: ["Me comí la tarta entera.", "Me comí tarta.", "Comí me la tarta."], e: "Il se aspettuale vuole un oggetto determinato.", w: { "Me comí tarta.": "Con un oggetto indeterminato suona strano.", "Comí me la tarta.": "Ordine dei pronomi sbagliato." } },
    ],
    tags: ["pronomi", "verbi"],
  },
  {
    structure: "deber · deber de · haber de · tener que",
    title: "Obbligo e probabilità: deber, deber de, haber de",
    text: `
      | forma | valore | esempio |
      | **tener que + infinito** | obbligo esterno, concreto | **Tengo que** renovar el pasaporte. |
      | **deber + infinito** | obbligo morale, dovere | **Debes** respetar a los demás. |
      | **deber de + infinito** | **probabilità**, supposizione | **Debe de** tener unos 40 años. |
      | **haber de + infinito** | obbligo o futuro (formale, letterario) | **Hemos de** reconocer que nos equivocamos. |
      | **hay que + infinito** | obbligo impersonale | **Hay que** reservar con antelación. |

      **La norma** distingue: **deber** = obbligo, **deber de** = probabilità. Nell'uso reale molti parlanti usano **deber** anche per la probabilità (Debe tener 40 años), e la RAE lo accetta; il contrario (**deber de** per l'obbligo) è invece considerato un errore.

      **Al condizionale**: **Deberías** dormir más (consiglio). **Debería de** estar en casa (probabilmente è a casa).

      **Al passato**: **Debí** decírtelo (avrei dovuto: azione non fatta); **Debía de** ser muy tarde (doveva essere tardi: supposizione).
    `,
    compare: `L'italiano «dovere» copre obbligo e probabilità («deve avere 40 anni»). Lo spagnolo colto separa: **debe de tener** 40 años (probabilità) / **debe pagar** (obbligo). E «avrei dovuto dirtelo» si dice spesso **debí decírtelo** o **debería habértelo dicho**.`,
    examples: [
      ["Tienes que llevar el pasaporte para embarcar.", "Devi portare il passaporto per imbarcarti."],
      ["Debemos cuidar el planeta.", "Dobbiamo prenderci cura del pianeta."],
      ["No contesta; debe de estar en una reunión.", "Non risponde; dev'essere in riunione."],
      ["Has de saber que no estás solo.", "Devi sapere che non sei solo."],
      ["Debí escucharte.", "Avrei dovuto ascoltarti."],
    ],
    exercises: [
      { p: "Tiene canas; ___ ___ tener unos sesenta años. (probabilità, norma)", a: ["debe de"], e: "deber de = probabilità." },
      { p: "Los ciudadanos ___ pagar impuestos. (obbligo morale)", a: ["deben"], e: "deber = obbligo." },
      { p: "Para entrar ___ ___ enseñar la entrada. (obbligo impersonale)", a: ["hay que"], e: "hay que + infinito." },
      { p: "Avrei dovuto dirtelo: ___ decírtelo.", a: ["Debí", "Debería haber"], e: "Debí + infinito = obbligo non rispettato." },
      { p: "Quale frase usa deber de in modo scorretto secondo la norma?", a: ["Debes de estudiar más."], c: ["Debes de estudiar más.", "Debe de estar cansado.", "Deben de ser las diez."], e: "deber de per l'obbligo è considerato un errore.", w: { "Debe de estar cansado.": "Probabilità: corretto.", "Deben de ser las diez.": "Probabilità: corretto." } },
      { p: "___ de reconocer que tenías razón. (formale, yo)", a: ["He"], e: "haber de + infinito." },
    ],
    tags: ["verbi"],
  },
  {
    structure: "le ruego que · le agradecería que · atentamente",
    title: "Il registro formale",
    text: `
      Per email formali, lettere, reclami, richieste:

      **Apertura**: Estimado/a señor/a + cognome: (Estimada Sra. López:) — in spagnolo dopo il saluto si mettono **i due punti**, non la virgola. Più neutro: **Buenos días:** o **A quien corresponda:**.

      **Formule di richiesta** (dalla più neutra alla più formale):
      - Le escribo para + infinito / Me pongo en contacto con usted para…
      - ¿Podría…? / ¿Sería tan amable de + infinito?
      - **Le agradecería que** + congiuntivo imperfetto: Le agradecería que me **enviara** la factura.
      - **Le ruego que** + congiuntivo: Le ruego que **revise** mi solicitud.

      **Riferimenti**: En relación con… / Con respecto a… / Tal y como acordamos… / Adjunto le envío… (in allegato le invio).

      **Chiusura**: Quedo a la espera de su respuesta. / Sin otro particular, … / Un cordial saludo. / **Atentamente**, (cordiali saluti, formale).

      **Nominalizzazione**: lo stile formale preferisce i nomi ai verbi: «la **realización** del proyecto» invece di «realizar el proyecto»; «**proceder a** la firma» invece di «firmar».
    `,
    compare: `Il **usted** è il cuore del registro formale (in Spagna oggi meno frequente che in Italia il «Lei», ma obbligatorio nella scrittura ufficiale). Dopo il saluto: **i due punti** (Estimado Sr. García:) e poi a capo con maiuscola. «Distinti saluti» → **Atentamente** o **Un cordial saludo**.`,
    examples: [
      ["Estimada Sra. López: Me pongo en contacto con usted en relación con la factura n.º 245.", "Gentile signora López, la contatto in merito alla fattura n. 245."],
      ["Le agradecería que me confirmara la fecha de la reunión.", "Le sarei grato se mi confermasse la data della riunione."],
      ["Adjunto le envío el contrato firmado.", "In allegato le invio il contratto firmato."],
      ["Quedo a la espera de su respuesta.", "Resto in attesa di una sua risposta."],
      ["Sin otro particular, reciba un cordial saludo.", "Senza altro da aggiungere, cordiali saluti."],
    ],
    exercises: [
      { p: "Le ___ que me enviara el presupuesto. (le sarei grato)", a: ["agradecería"], e: "Le agradecería que + congiuntivo imperfetto." },
      { p: "Le agradecería que me ___ (llamar, usted) mañana.", a: ["llamara", "llamase"], e: "Congiuntivo imperfetto dopo il condizionale." },
      { p: "Le ruego que ___ (revisar, usted) el documento.", a: ["revise"], e: "rogar que + congiuntivo presente." },
      { p: "Dopo «Estimado Sr. Pérez» si mette…", a: ["i due punti"], c: ["i due punti", "la virgola", "il punto esclamativo"], e: "In spagnolo: Estimado Sr. Pérez:", w: { "la virgola": "È l'uso italiano e inglese.", "il punto esclamativo": "Non si usa nelle lettere formali." } },
      { p: "In allegato le invio: ___ le envío.", a: ["Adjunto"], e: "Adjunto le envío…" },
      { p: "Chiusura formale: ___ ,", a: ["Atentamente"], e: "Atentamente." },
    ],
    tags: ["registro", "scrittura"],
  },
  {
    structure: "Eso no lo sabía · Fue Ana quien… · ¡Sí que es caro!",
    title: "Enfasi e ordine delle parole",
    text: `
      **Tematizzazione con ripresa pronominale**: si porta il complemento all'inizio e lo si riprende con un pronome:
      - **Ese libro** ya **lo** he leído. **A tu hermana la** vi ayer. **Eso no lo** sabía.

      **Frasi scisse** (**ser + que / quien / donde / cuando**): mettono in rilievo un elemento.
      - **Fue Ana quien** me lo dijo. (è stata Ana a dirmelo)
      - **Es aquí donde** nos conocimos. **Fue en 2010 cuando** me mudé.
      - **Lo que** necesito **es** dormir. **Lo que más me molesta es que** no avise.

      **Enfasi con avverbi e particelle**:
      - **sí que** + verbo: ¡Esto **sí que** es vida! (questa sì che è vita)
      - **bien** + aggettivo (colloquiale = molto): Está **bien** rico.
      - **¡Qué** + aggettivo / nome!; **¡Vaya** + nome!: ¡**Vaya** día! (che giornata!)
      - **de lo más** + aggettivo: Es **de lo más** simpático.
      - **ni siquiera** (neppure), **ni** + nome: No me dijo **ni** hola.

      **Soggetto posposto**: con verbi come gustar, faltar, pasar, llegar, e per l'informazione nuova: Ha llamado **tu madre**. Llegó **el invierno**.
    `,
    compare: `Le frasi scisse funzionano come in italiano («è stata Ana a dirmelo»), ma con **quien / que** invece di «a + infinito»: **Fue Ana quien me lo dijo**. E la ripresa pronominale è **obbligatoria** quando l'oggetto diretto è anteposto: ~~Ese libro he leído~~ → **Ese libro lo he leído**.`,
    examples: [
      ["Las llaves las dejé encima de la mesa.", "Le chiavi le ho lasciate sul tavolo."],
      ["Fue en Granada donde aprendí a tocar la guitarra.", "È stato a Granada che ho imparato a suonare la chitarra."],
      ["Lo que de verdad importa es la salud.", "Ciò che conta davvero è la salute."],
      ["¡Esto sí que es un problema!", "Questo sì che è un problema!"],
      ["No me dio ni las gracias.", "Non mi ha neppure ringraziato."],
    ],
    exercises: [
      { p: "Esa película ya ___ he visto.", a: ["la"], e: "Oggetto anteposto → ripresa pronominale." },
      { p: "Fue Marta ___ organizó la fiesta.", a: ["quien", "la que"], e: "Frase scissa con persona: quien / la que." },
      { p: "Fue en Sevilla ___ nos conocimos.", a: ["donde"], e: "Frase scissa di luogo: donde." },
      { p: "___ necesito es un café. (ciò che)", a: ["Lo que"], e: "Lo que… es…" },
      { p: "¡Esto ___ que es comida de verdad! (sì che)", a: ["sí"], e: "sí que = enfasi." },
      { p: "Non mi ha neppure salutato: ___ me saludó.", a: ["Ni siquiera"], e: "ni siquiera." },
    ],
    tags: ["frasi", "stile"],
  },
  {
    structure: "pensar en · soñar con · depender de · consistir en",
    title: "Verbi con preposizione",
    text: `
      Molti verbi spagnoli reggono una preposizione diversa dall'italiano. I più insidiosi:

      | verbo | preposizione | italiano | esempio |
      | pensar | **en** | pensare **a** | Pienso **en** ti. |
      | soñar | **con** | sognare (qualcosa) | Sueño **con** ir a Japón. |
      | casarse | **con** | sposarsi **con** / sposare | Se casó **con** un chileno. |
      | enamorarse | **de** | innamorarsi **di** | Se enamoró **de** Lucía. |
      | depender | **de** | dipendere **da** | Depende **de** ti. |
      | consistir | **en** | consistere **in** | ¿En qué consiste el trabajo? |
      | tardar | **en** | metterci **a** | Tardó dos horas **en** llegar. |
      | quedar | **en** | mettersi d'accordo **per** | Quedamos **en** vernos el lunes. |
      | fijarse | **en** | fare caso **a** | Fíjate **en** los detalles. |
      | acordarse | **de** | ricordarsi **di** | ¿Te acuerdas **de** mí? |
      | olvidarse | **de** | dimenticarsi **di** | Me olvidé **de** llamarte. |
      | darse cuenta | **de** | accorgersi **di** | Me di cuenta **de** que… |
      | contar | **con** | contare **su** | Cuenta **conmigo**. |
      | confiar | **en** | fidarsi **di** | Confío **en** ti. |
      | despedirse | **de** | salutare (congedarsi da) | Me despedí **de** todos. |
      | parecerse | **a** | somigliare **a** | Te pareces **a** tu padre. |
      | oler / saber | **a** | sapere **di** (odore, gusto) | Huele **a** café. Sabe **a** limón. |
      | jugar | **a** | giocare **a** | Juego **al** tenis. |

      **Il «de que» davanti a una frase**: se il verbo regge **de**, la preposizione resta: Me alegro **de que** vengas; Estoy seguro **de que**… Toglierla è un errore (**queísmo**); aggiungerla dove non serve (~~Pienso de que~~) è il **dequeísmo**.
    `,
    compare: `«Pensare a te» → **pensar en ti** (non «a»); «fidarsi di» → **confiar en**; «sapere di limone» → **saber a limón**; «metterci due ore a» → **tardar dos horas en**. Sono gli errori di preposizione più comuni degli italiani anche a livello avanzato.`,
    examples: [
      ["No dejo de pensar en lo que me dijiste.", "Non smetto di pensare a quello che mi hai detto."],
      ["Siempre he soñado con vivir junto al mar.", "Ho sempre sognato di vivere vicino al mare."],
      ["La casa huele a pan recién hecho.", "La casa profuma di pane appena sfornato."],
      ["Puedes contar conmigo para lo que necesites.", "Puoi contare su di me per qualsiasi cosa ti serva."],
      ["Estoy seguro de que lo conseguirás.", "Sono sicuro che ce la farai."],
    ],
    exercises: [
      { p: "Pienso mucho ___ mi familia.", a: ["en"], e: "pensar en." },
      { p: "Anoche soñé ___ mi abuela.", a: ["con"], e: "soñar con." },
      { p: "Este helado sabe ___ fresa.", a: ["a"], e: "saber a (gusto)." },
      { p: "Tardamos tres horas ___ llegar.", a: ["en"], e: "tardar en." },
      { p: "¿Te acuerdas ___ aquel verano?", a: ["de"], e: "acordarse de." },
      { p: "Me alegro ___ que estés bien.", a: ["de"], e: "alegrarse de que: la preposizione resta." },
      { p: "Quale frase contiene dequeísmo?", a: ["Pienso de que tienes razón."], c: ["Pienso de que tienes razón.", "Estoy seguro de que tienes razón.", "Me di cuenta de que tenías razón."], e: "pensar non regge de: Pienso que…", w: { "Estoy seguro de que tienes razón.": "estar seguro de: corretto.", "Me di cuenta de que tenías razón.": "darse cuenta de: corretto." } },
    ],
    tags: ["preposizioni", "verbi"],
  },
  {
    structure: "estar en las nubes · tomar el pelo · no tener pelos en la lengua",
    title: "Espressioni idiomatiche",
    text: `
      Le espressioni idiomatiche sono il segno di un C1. Le più frequenti, divise per tema:

      **Carattere e comportamento**
      - **no tener pelos en la lengua**: non avere peli sulla lingua
      - **ser un cero a la izquierda**: non contare niente
      - **tener mala leche** (Spagna, colloquiale): avere un caratteraccio; **estar de mala leche**: essere di pessimo umore
      - **ser un pez gordo**: essere un pezzo grosso

      **Situazioni**
      - **estar en las nubes**: avere la testa tra le nuvole
      - **tomar el pelo** a alguien: prendere in giro
      - **meter la pata**: fare una gaffe
      - **costar un ojo de la cara**: costare un occhio della testa
      - **estar hasta las narices**: averne fin sopra i capelli
      - **ponerse las pilas**: darsi una mossa
      - **dar la lata**: dare fastidio, rompere le scatole
      - **echar una mano**: dare una mano
      - **no pegar ojo**: non chiudere occhio
      - **ser pan comido**: essere facilissimo
      - **llover a cántaros**: piovere a catinelle
      - **estar como una cabra**: essere matto
      - **irse por las ramas**: divagare
      - **hacer la vista gorda**: chiudere un occhio
      - **más vale tarde que nunca**: meglio tardi che mai

      Usale con naturalezza ma con misura: in un testo formale stonano.
    `,
    compare: `Molte coincidono con l'italiano (echar una mano, costar un ojo de la cara), altre cambiano immagine: «prendere in giro» = **tomar el pelo** (prendere il pelo), «fare una gaffe» = **meter la pata** (mettere la zampa), «è facilissimo» = **es pan comido** (è pane mangiato).`,
    examples: [
      ["Ese abogado no tiene pelos en la lengua.", "Quell'avvocato non ha peli sulla lingua."],
      ["¿Me estás tomando el pelo?", "Mi stai prendendo in giro?"],
      ["Metí la pata y le conté lo de la fiesta sorpresa.", "Ho fatto una gaffe e gli ho raccontato della festa a sorpresa."],
      ["El examen fue pan comido.", "L'esame è stato una passeggiata."],
      ["Anoche no pegué ojo por el calor.", "Stanotte non ho chiuso occhio per il caldo."],
    ],
    exercises: [
      { p: "Questo appartamento costa un occhio della testa: Este piso cuesta un ___ de la cara.", a: ["ojo"], e: "costar un ojo de la cara." },
      { p: "Mi stai prendendo in giro? ¿Me estás tomando el ___?", a: ["pelo"], e: "tomar el pelo." },
      { p: "Ho fatto una gaffe: Metí la ___ .", a: ["pata"], e: "meter la pata." },
      { p: "Piove a catinelle: Llueve a ___ .", a: ["cántaros"], e: "llover a cántaros." },
      { p: "«Ponerse las pilas» significa…", a: ["darsi una mossa"], c: ["darsi una mossa", "cambiare le batterie", "arrabbiarsi"], e: "ponerse las pilas = attivarsi, darsi da fare.", w: { "cambiare le batterie": "Senso letterale, non idiomatico.", arrabbiarsi: "Sarebbe «enfadarse» o «ponerse de mala leche»." } },
      { p: "«Estar en las nubes» →", a: ["avere la testa tra le nuvole"], c: ["avere la testa tra le nuvole", "essere felicissimo", "viaggiare in aereo"], e: "estar en las nubes = essere distratto.", w: { "essere felicissimo": "Sarebbe «estar en el séptimo cielo».", "viaggiare in aereo": "Senso letterale." } },
    ],
    tags: ["lessico", "espressioni"],
  },
  {
    structure: "vos · ustedes · ordenador / computadora · coger / tomar",
    title: "Varietà dello spagnolo: Spagna e America",
    text: `
      Lo spagnolo è parlato da circa **500 milioni** di persone in oltre 20 paesi. Le differenze sono soprattutto di **pronuncia**, **pronomi** e **lessico**; la grammatica di base è comune.

      **Pronomi**
      - **vosotros** esiste solo in Spagna; in America e alle Canarie il plurale è sempre **ustedes**.
      - **vos** (voseo) in Argentina, Uruguay, Paraguay, Centroamerica: vos **tenés**, vos **sos**, **vení**.
      - **leísmo** (le vi) è tipico del centro della Spagna; in America si dice **lo** vi.

      **Tempi verbali**
      - In gran parte dell'America (e in Galizia, Asturie, Canarie) si preferisce l'**indefinido** dove in Spagna si usa il **perfecto**: Hoy **comí** paella (America) / Hoy **he comido** paella (Spagna).

      **Pronuncia**
      - **seseo** (z e ce/ci come s) in America, Canarie e parte dell'Andalusia;
      - **aspirazione della s** finale (lo[h] amigo[h]) nei Caraibi, in Andalusia, in Argentina;
      - **yeísmo rehilado** in Argentina: yo, calle come «sho», «cashe».

      **Lessico** (Spagna / America):
      | Spagna | America |
      | ordenador | computadora |
      | móvil | celular |
      | coche | carro (Messico, Caraibi), auto (Cono Sud) |
      | coger | tomar, agarrar (coger è volgare in vari paesi) |
      | conducir | manejar |
      | zumo | jugo |
      | piso | departamento / apartamento |
      | gafas | lentes, anteojos |
      | patata | papa |
      | autobús | camión (Messico), colectivo (Argentina), guagua (Caraibi) |
      | vale | órale (Messico), dale (Argentina) |
    `,
    compare: `Come l'italiano ha varietà regionali, lo spagnolo ha varietà nazionali, tutte ugualmente corrette: non esiste uno spagnolo «migliore». Per uno studente in Europa conviene padroneggiare lo standard peninsulare e **capire** le varianti americane, che sono parlate dal 90% degli ispanofoni.`,
    examples: [
      ["¿Ustedes de dónde son?", "Voi di dove siete? (America)"],
      ["Me compré una computadora nueva.", "Mi sono comprato un computer nuovo. (America)"],
      ["Hoy fui al centro.", "Oggi sono andato in centro. (America)"],
      ["¿Manejas tú o manejo yo?", "Guidi tu o guido io? (America)"],
      ["En México se dice «órale» para animar a alguien.", "In Messico si dice «órale» per incoraggiare qualcuno."],
    ],
    exercises: [
      { p: "In Messico «guidare» si dice…", a: ["manejar"], c: ["manejar", "conducir", "guiar"], e: "manejar in America, conducir in Spagna.", w: { conducir: "È la forma della Spagna.", guiar: "Significa guidare una persona, orientare." } },
      { p: "Il plurale di tú in Colombia è…", a: ["ustedes"], c: ["ustedes", "vosotros", "vos"], e: "In America: ustedes.", w: { vosotros: "Solo in Spagna.", vos: "È singolare." } },
      { p: "«Patata» in America si dice…", a: ["papa"], e: "papa (attenzione: el papa = il papa, la papa = la patata)." },
      { p: "«Hoy comí paella» in Spagna suonerebbe come…", a: ["un uso americano o del nord-ovest"], c: ["un uso americano o del nord-ovest", "un errore grave", "un uso formale"], e: "In Spagna centrale si direbbe «Hoy he comido».", w: { "un errore grave": "Non è un errore: è una variante.", "un uso formale": "Non c'entra il registro." } },
      { p: "«Jugo de naranja» corrisponde in Spagna a…", a: ["zumo de naranja"], e: "zumo (Spagna) / jugo (America)." },
      { p: "Il seseo consiste nel pronunciare…", a: ["z e ce/ci come s"], c: ["z e ce/ci come s", "s come th", "ll come y"], e: "seseo: caza e casa suonano uguali.", w: { "s come th": "È il ceceo, più raro.", "ll come y": "È lo yeísmo." } },
    ],
    tags: ["varietà", "lessico"],
  },
];
