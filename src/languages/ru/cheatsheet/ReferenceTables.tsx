import { RefTable, T } from "@/components/lang/RefTable";

/** The six cases: questions, uses, prepositions. */
export function CasesPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="I sei casi"
        head={["caso", "domanda", "uso principale", "esempio"]}
        rows={[
          ["имени́тельный (nominativo)", <T>кто? что?</T>, "soggetto", <T>Ма́ма до́ма.</T>],
          ["роди́тельный (genitivo)", <T>кого́? чего́?</T>, "possesso, «di», assenza (нет), quantità, dopo 5+", <T>Нет вре́мени. Маши́на бра́та.</T>],
          ["да́тельный (dativo)", <T>кому́? чему́?</T>, "a chi; età e sensazioni (мне хо́лодно)", <T>Я звоню́ ма́ме. Мне два́дцать лет.</T>],
          ["вини́тельный (accusativo)", <T>кого́? что?</T>, "oggetto diretto; moto a luogo (в, на)", <T>Я чита́ю кни́гу. Я иду́ в шко́лу.</T>],
          ["твори́тельный (strumentale)", <T>кем? чем?</T>, "strumento, compagnia (с), professione (рабо́тать кем)", <T>Я пишу́ ру́чкой. Чай с лимо́ном.</T>],
          ["предло́жный (prepositivo)", <T>о ком? о чём? где?</T>, "luogo (в, на) e argomento (о)", <T>Я живу́ в Москве́. Мы говори́м о фи́льме.</T>],
        ]}
      />
      <RefTable
        title="Desinenze dei nomi al singolare"
        head={["caso", "m (стол)", "m (музе́й)", "n (окно́)", "f (ма́ма)", "f (неде́ля)", "f (пло́щадь)"]}
        rows={[
          ["Nom.", <T>стол</T>, <T>музе́й</T>, <T>окно́</T>, <T>ма́ма</T>, <T>неде́ля</T>, <T>пло́щадь</T>],
          ["Gen.", <T>стола́</T>, <T>музе́я</T>, <T>окна́</T>, <T>ма́мы</T>, <T>неде́ли</T>, <T>пло́щади</T>],
          ["Dat.", <T>столу́</T>, <T>музе́ю</T>, <T>окну́</T>, <T>ма́ме</T>, <T>неде́ле</T>, <T>пло́щади</T>],
          ["Acc.", <T>стол / бра́та</T>, <T>музе́й</T>, <T>окно́</T>, <T>ма́му</T>, <T>неде́лю</T>, <T>пло́щадь</T>],
          ["Str.", <T>столо́м</T>, <T>музе́ем</T>, <T>окно́м</T>, <T>ма́мой</T>, <T>неде́лей</T>, <T>пло́щадью</T>],
          ["Prep.", <T>о столе́</T>, <T>о музе́е</T>, <T>об окне́</T>, <T>о ма́ме</T>, <T>о неде́ле</T>, <T>о пло́щади</T>],
        ]}
        note="All'accusativo i maschili animati (persone, animali) prendono la forma del genitivo: я ви́жу бра́та. I nomi in -ия e -ие hanno -ии al dativo e al prepositivo: в ста́нции, в зда́нии."
      />
      <RefTable
        title="Desinenze al plurale"
        head={["caso", "duro", "molle", "esempi"]}
        rows={[
          ["Nom.", <T>-ы / -а</T>, <T>-и / -я</T>, <T>столы́, ма́мы, о́кна, неде́ли</T>],
          ["Gen.", <T>-ов, —</T>, <T>-ей, -ь</T>, <T>столо́в, мам, о́кон, неде́ль, площаде́й</T>],
          ["Dat.", <T>-ам</T>, <T>-ям</T>, <T>стола́м, ма́мам, неде́лям</T>],
          ["Acc.", "= Nom. / Gen. (animati)", "", <T>столы́, ма́м</T>],
          ["Str.", <T>-ами</T>, <T>-ями</T>, <T>стола́ми, неде́лями</T>],
          ["Prep.", <T>-ах</T>, <T>-ях</T>, <T>о стола́х, о неде́лях</T>],
        ]}
      />
    </div>
  );
}

/** Prepositions with their cases. */
export function PrepositionsPanel() {
  return (
    <RefTable
      title="Preposizioni e casi"
      head={["preposizione", "caso", "significato", "esempio"]}
      rows={[
        ["в / на", "prepositivo", "in, a (stato in luogo)", <T>в Москве́, на рабо́те</T>],
        ["в / на", "accusativo", "in, a (moto a luogo)", <T>в Москву́, на рабо́ту</T>],
        ["о (об)", "prepositivo", "di, su (argomento)", <T>о любви́, об э́том</T>],
        ["у", "genitivo", "presso, da; у меня́ есть = ho", <T>у врача́, у меня́ есть кот</T>],
        ["из / с", "genitivo", "da (provenienza)", <T>из Ита́лии, с рабо́ты</T>],
        ["от", "genitivo", "da (una persona)", <T>письмо́ от ма́мы</T>],
        ["без", "genitivo", "senza", <T>ко́фе без са́хара</T>],
        ["для", "genitivo", "per (destinatario)", <T>пода́рок для тебя́</T>],
        ["к", "dativo", "verso, da (una persona)", <T>к врачу́, к ма́ме</T>],
        ["по", "dativo", "per, lungo, via", <T>по у́лице, по телефо́ну</T>],
        ["с", "strumentale", "con", <T>с дру́гом, чай с молоко́м</T>],
        ["за / пе́ред / над / под / ме́жду", "strumentale", "dietro / davanti / sopra / sotto / tra", <T>за до́мом, пе́ред шко́лой</T>],
      ]}
      note="«В» o «на»? на si usa con superfici e luoghi aperti (на у́лице, на пло́щади), eventi (на конце́рте) e alcune parole fisse (на рабо́те, на по́чте, на вокза́ле); в con spazi chiusi e città (в до́ме, в Москве́)."
    />
  );
}

/** Personal pronouns in every case. */
export function PronounsPanel() {
  return (
    <RefTable
      title="Pronomi personali"
      head={["Nom.", "Gen. / Acc.", "Dat.", "Str.", "Prep."]}
      rows={[
        ["я", <T>меня́</T>, <T>мне</T>, <T>мной</T>, <T>обо мне</T>],
        ["ты", <T>тебя́</T>, <T>тебе́</T>, <T>тобо́й</T>, <T>о тебе́</T>],
        ["он / оно́", <T>его́</T>, <T>ему́</T>, <T>им</T>, <T>о нём</T>],
        ["она́", <T>её</T>, <T>ей</T>, <T>ей</T>, <T>о ней</T>],
        ["мы", <T>нас</T>, <T>нам</T>, <T>на́ми</T>, <T>о нас</T>],
        ["вы", <T>вас</T>, <T>вам</T>, <T>ва́ми</T>, <T>о вас</T>],
        ["они́", <T>их</T>, <T>им</T>, <T>и́ми</T>, <T>о них</T>],
      ]}
      note="Dopo una preposizione, его́, ему́, им, её, ей, их prendono una н: у него́, к ней, с ни́ми. Вы con la maiuscola è la forma di cortesia (Lei)."
    />
  );
}

/** Aspect pairs. */
export function AspectPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Imperfettivo e perfettivo"
        head={["aspetto", "guarda…", "esempio", "italiano"]}
        rows={[
          ["imperfettivo", "il processo, l'abitudine, la ripetizione", <T>Я чита́л кни́гу весь ве́чер.</T>, "Ho letto (stavo leggendo) il libro tutta la sera."],
          ["perfettivo", "il risultato, un'azione unica e conclusa", <T>Я прочита́л кни́гу.</T>, "Ho letto (finito) il libro."],
          ["imperfettivo", "futuro come processo (бу́ду + inf.)", <T>За́втра я бу́ду рабо́тать.</T>, "Domani lavorerò."],
          ["perfettivo", "futuro come risultato (forma «presente»)", <T>За́втра я напишу́ письмо́.</T>, "Domani scriverò (finirò) la lettera."],
        ]}
      />
      <RefTable
        title="Coppie frequenti"
        head={["imperfettivo", "perfettivo", "italiano"]}
        rows={[
          ["де́лать", <T>сде́лать</T>, "fare"],
          ["писа́ть", <T>написа́ть</T>, "scrivere"],
          ["чита́ть", <T>прочита́ть</T>, "leggere"],
          ["смотре́ть", <T>посмотре́ть</T>, "guardare"],
          ["звони́ть", <T>позвони́ть</T>, "telefonare"],
          ["покупа́ть", <T>купи́ть</T>, "comprare"],
          ["говори́ть", <T>сказа́ть</T>, "dire"],
          ["брать", <T>взять</T>, "prendere"],
          ["дава́ть", <T>дать</T>, "dare"],
          ["начина́ть", <T>нача́ть</T>, "cominciare"],
          ["понима́ть", <T>поня́ть</T>, "capire"],
          ["открыва́ть", <T>откры́ть</T>, "aprire"],
          ["встава́ть", <T>встать</T>, "alzarsi"],
          ["учи́ть", <T>вы́учить</T>, "imparare, studiare"],
        ]}
      />
    </div>
  );
}

/** Verbs of motion. */
export function MotionPanel() {
  return (
    <RefTable
      title="Verbi di moto"
      head={["", "una direzione, ora", "andata e ritorno, abitudine", "italiano"]}
      rows={[
        ["a piedi", <T>идти́ (иду́, идёшь)</T>, <T>ходи́ть (хожу́, хо́дишь)</T>, "andare a piedi"],
        ["con un mezzo", <T>е́хать (е́ду, е́дешь)</T>, <T>е́здить (е́зжу, е́здишь)</T>, "andare con un mezzo"],
        ["in volo", <T>лете́ть (лечу́, лети́шь)</T>, <T>лета́ть (лета́ю)</T>, "volare"],
        ["portare a piedi", <T>нести́ (несу́, несёшь)</T>, <T>носи́ть (ношу́, но́сишь)</T>, "portare"],
        ["portare con un mezzo", <T>везти́ (везу́, везёшь)</T>, <T>вози́ть (вожу́, во́зишь)</T>, "trasportare"],
      ]}
      note="Я иду́ в магази́н = sto andando al negozio (ora). Я хожу́ в спортза́л = vado in palestra (abitualmente). Con i prefissi i verbi diventano perfettivi: пойти́ (avviarsi), прийти́ (arrivare), уйти́ (andarsene), вы́йти (uscire)."
    />
  );
}

/** Numbers and agreement. */
export function NumbersPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Numeri"
        head={["numero", "russo"]}
        rows={[
          ["1–5", <T>оди́н, два, три, четы́ре, пять</T>],
          ["6–10", <T>шесть, семь, во́семь, де́вять, де́сять</T>],
          ["11–15", <T>оди́ннадцать, двена́дцать, трина́дцать, четы́рнадцать, пятна́дцать</T>],
          ["20–50", <T>два́дцать, три́дцать, со́рок, пятьдеся́т</T>],
          ["60–90", <T>шестьдеся́т, се́мьдесят, во́семьдесят, девяно́сто</T>],
          ["100, 1000", <T>сто, ты́сяча</T>],
        ]}
      />
      <RefTable
        title="Numero + nome"
        head={["dopo", "caso", "esempio"]}
        rows={[
          ["1 (21, 31…)", "nominativo singolare", <T>оди́н год, два́дцать оди́н рубль</T>],
          ["2, 3, 4", "genitivo singolare", <T>два го́да, три рубля́, четы́ре кни́ги</T>],
          ["5–20, 25–30…", "genitivo plurale", <T>пять лет, де́сять рубле́й, сто книг</T>],
        ]}
        note="L'età si dice al dativo: мне два́дцать пять лет (ho venticinque anni). Год ha il genitivo plurale лет."
      />
    </div>
  );
}

/** Adjective endings. */
export function AdjectivesPanel() {
  return (
    <RefTable
      title="Aggettivi (но́вый)"
      head={["caso", "maschile", "neutro", "femminile", "plurale"]}
      rows={[
        ["Nom.", <T>но́вый</T>, <T>но́вое</T>, <T>но́вая</T>, <T>но́вые</T>],
        ["Gen.", <T>но́вого</T>, <T>но́вого</T>, <T>но́вой</T>, <T>но́вых</T>],
        ["Dat.", <T>но́вому</T>, <T>но́вому</T>, <T>но́вой</T>, <T>но́вым</T>],
        ["Acc.", <T>но́вый / но́вого</T>, <T>но́вое</T>, <T>но́вую</T>, <T>но́вые / но́вых</T>],
        ["Str.", <T>но́вым</T>, <T>но́вым</T>, <T>но́вой</T>, <T>но́выми</T>],
        ["Prep.", <T>о но́вом</T>, <T>о но́вом</T>, <T>о но́вой</T>, <T>о но́вых</T>],
      ]}
      note="Dopo г, к, х, ж, ш, ч, щ si scrive и invece di ы (ру́сский, хоро́шие); gli aggettivi molli in -ний hanno я, е, ю (си́ний, си́няя, си́нее). Nella desinenza -ого la г si legge «v»."
    />
  );
}
