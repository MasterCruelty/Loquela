import type { CheatsheetTab } from "@/languages/types";
import { RefTable, T } from "@/components/lang/RefTable";

const SOURCE = "Forme dal dizionario dell'Istituto di Cultura Cimbra di Roana (L. Panieri).";

/** sainan, haban, the present tense and participles. */
function VerbsPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Essere, avere, fare"
        head={["pronome", "essere", "avere", "fare"]}
        rows={[
          [<T>ich</T>, <T>pin</T>, <T>han</T>, <T>tüa</T>],
          [<T>du</T>, <T>pist</T>, <T>hast</T>, <T>tüust</T>],
          [<T>èar / si / 'z</T>, <T>ist</T>, <T>hat</T>, <T>tüut</T>],
          [<T>bar</T>, <T>sainan</T>, <T>haban</T>, <T>tüunan</T>],
          [<T>iart</T>, <T>sait</T>, <T>habet</T>, <T>tüut</T>],
          [<T>se</T>, <T>saint</T>, <T>habent</T>, <T>tüunt</T>],
        ]}
        note={SOURCE}
      />
      <RefTable
        title="Presente"
        head={["pronome", "parlare", "venire", "stare", "dare"]}
        rows={[
          [<T>ich</T>, <T>prèchte</T>, <T>khimme</T>, <T>stèa</T>, <T>gibe</T>],
          [<T>du</T>, <T>prèchtest</T>, <T>khimmest</T>, <T>steest</T>, <T>gist</T>],
          [<T>èar / si / 'z</T>, <T>prèchtet</T>, <T>khimmet</T>, <T>steet</T>, <T>git</T>],
          [<T>bar</T>, <T>prèchtan</T>, <T>khèmman</T>, <T>steenan</T>, <T>gèban</T>],
          [<T>iart</T>, <T>prèchtet</T>, <T>khèmmet</T>, <T>steet</T>, <T>gèbet</T>],
          [<T>se</T>, <T>prèchtent</T>, "da verificare", <T>steent</T>, <T>gèbent</T>],
        ]}
        note="Desinenze: -e, -est, -et, -an, -et, -ent. La forma con «du» del verbo parlare è costruita sul modello degli altri verbi."
      />
      <RefTable
        title="Participi"
        head={["infinito", "participio", "ausiliare"]}
        rows={[
          [<T>sainan</T>, <T>gabeest</T>, <T>sainan</T>],
          [<T>geenan</T>, <T>gant, ganget</T>, <T>sainan</T>],
          [<T>khèmman</T>, <T>khènt, khèmmet</T>, <T>sainan</T>],
          [<T>haban</T>, <T>gahàt</T>, <T>haban</T>],
          [<T>machan</T>, <T>gamàcht</T>, <T>haban</T>],
          [<T>tüunan</T>, <T>gatànt</T>, <T>haban</T>],
          [<T>èzzan</T>, <T>gèzzt</T>, <T>haban</T>],
          [<T>trinkhan</T>, <T>gatrùnkhet</T>, <T>haban</T>],
          [<T>séghan</T>, <T>gasècht</T>, <T>haban</T>],
          [<T>khödan</T>, <T>khöt</T>, <T>haban</T>],
          [<T>lirnan</T>, <T>galìrnet</T>, <T>haban</T>],
          [<T>vorsteenan</T>, <T>vorstànt</T>, <T>haban</T>],
        ]}
      />
      <RefTable
        title="Verbi modali"
        head={["pronome", "volere", "potere", "dovere"]}
        rows={[
          [<T>ich</T>, <T>bill</T>, <T>man</T>, <T>müzz</T>],
          [<T>du</T>, <T>bill</T>, <T>man</T>, <T>müzz</T>],
          [<T>èar / si / 'z</T>, <T>bill</T>, <T>man</T>, <T>müzz</T>],
          [<T>bar</T>, <T>béllan</T>, <T>mögan</T>, <T>müzzan</T>],
          [<T>iart</T>, <T>béllt</T>, <T>möget</T>, "da verificare"],
          [<T>se</T>, <T>béllnt</T>, <T>mögent</T>, <T>müzzent</T>],
        ]}
        note="Con l'infinito, il verbo volere forma anche il futuro."
      />
    </div>
  );
}

/** Articles, adjectives and possessives. */
function ArticlesPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Articolo determinativo"
        head={["caso", "maschile", "femminile", "neutro", "plurale"]}
        rows={[
          ["soggetto", <T>dar mann</T>, <T>de dierna</T>, <T>'z khint</T>, <T>de khindar</T>],
          ["oggetto", <T>in bèkh</T>, <T>de dierna</T>, <T>'z khint</T>, <T>de khindar</T>],
          ["a, di (dativo)", <T>me manne</T>, <T>dar khérchen</T>, <T>me khinne</T>, <T>in khindarn</T>],
          ["con", <T>memme hunte</T>, <T>mettar milche</T>, <T>memme khinne</T>, <T>metten khindarn</T>],
          ["di, da", <T>vomme hunte</T>, <T>von dar khérchen</T>, <T>vomme jaare</T>, <T>von khindarn</T>],
        ]}
        note="Davanti a vocale «de» diventa d': d'öoba (la pecora), d'èrda (la terra)."
      />
      <RefTable
        title="Articolo indeterminativo e aggettivo"
        head={["genere", "un, una + aggettivo", "senza nome, dopo il verbo essere"]}
        rows={[
          ["maschile", <T>an guutar mann</T>, <T>dar mann ist guut</T>],
          ["femminile", <T>an guuta dierna</T>, <T>de dierna ist guut</T>],
          ["neutro", <T>an guutez ross</T>, <T>'z ross ist guut</T>],
          ["plurale", <T>guute ksélle</T>, <T>de ksélle saint guut</T>],
        ]}
        note={SOURCE}
      />
      <RefTable
        title="Possessivi (con l'articolo, come in italiano)"
        head={["", "maschile", "femminile", "neutro", "plurale"]}
        rows={[
          ["mio", <T>dar main sun</T>, <T>de main faméja</T>, <T>'z main haus</T>, <T>de main khindar</T>],
          ["tuo", <T>dar dain sun</T>, <T>de dain faméja</T>, <T>'z dain haus</T>, <T>de dain khindar</T>],
          ["suo, loro", <T>dar sain sun</T>, <T>de sain faméja</T>, <T>'z sain haus</T>, <T>de sain khindar</T>],
          ["nostro", <T>dar önjar sun</T>, <T>d'önjar faméja</T>, <T>'z önjar haus</T>, <T>d'önjarn khindar</T>],
          ["vostro", <T>dar öar sun</T>, <T>d'öar faméja</T>, <T>'z öar haus</T>, <T>d'öarn khindar</T>],
        ]}
      />
    </div>
  );
}

/** Pronouns, free and attached to the verb, and question words. */
function PronounsPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Pronomi"
        head={["persona", "soggetto", "attaccato al verbo", "oggetto", "a me, con me…"]}
        rows={[
          ["io", <T>ich</T>, <T>khìmmich</T>, <T>mich</T>, <T>miar</T>],
          ["tu", <T>du</T>, <T>hàsto</T>, <T>dich</T>, <T>diar</T>],
          ["lui", <T>èar, ar</T>, <T>ìsar</T>, "", <T>ime</T>],
          ["lei", <T>si, se</T>, <T>ìsse</T>, "", ""],
          ["noi", <T>bar</T>, <T>géebar</T>, "", ""],
          ["voi, Lei", <T>iart, ar</T>, <T>stéetar</T>, <T>aüch</T>, <T>aüch</T>],
          ["loro", <T>se</T>, <T>hàbantza</T>, "", ""],
        ]}
        note="Il pronome si attacca nelle domande e quando la frase comincia con un'altra parola: Haint khìmmich (stasera vengo)."
      />
      <RefTable
        title="Parole per domandare"
        head={["cimbro", "italiano", "esempio"]}
        rows={[
          [<T>bèar</T>, "chi", <T>Bèar pìsto?</T>],
          [<T>baz</T>, "che cosa", <T>Baz tüusto?</T>],
          [<T>bia</T>, "come", <T>Bia stéesto?</T>],
          [<T>ba</T>, "dove", <T>Ba pìsto gabeest?</T>],
          [<T>von bannont</T>, "da dove", <T>Von bannont khìmmasto?</T>],
          [<T>bénne</T>, "quando", <T>Bénne khìmmasto zo vènnamich?</T>],
          [<T>ambrùmme</T>, "perché", <T>Ambrùmme tüusto asò?</T>],
          [<T>bievel</T>, "quanto, quanti", <T>Bievel khindar sàinta?</T>],
          [<T>béeldar</T>, "quale", <T>Béeldar ist dar öar namo?</T>],
        ]}
      />
    </div>
  );
}

/** Numbers, days, months and seasons. */
function NumbersPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Numeri"
        head={["", "", "", ""]}
        rows={[
          ["1", <T>òan, òona, òaz</T>, "11", <T>ölf</T>],
          ["2", <T>zbeen, zbòa</T>, "12", <T>zbölf</T>],
          ["3", <T>drai</T>, "13", <T>draitzan</T>],
          ["4", <T>viar</T>, "14", <T>viartzan</T>],
          ["5", <T>vüf</T>, "15", <T>vüuzan</T>],
          ["6", <T>sèks</T>, "16", <T>sèchzan</T>],
          ["7", <T>siban</T>, "18", <T>achtzan</T>],
          ["8", <T>acht</T>, "19", <T>naüntzan</T>],
          ["9", <T>naün</T>, "20", <T>zbòanzkh</T>],
          ["10", <T>zèghan</T>, "30", <T>draizkh</T>],
          ["100", <T>hundart</T>, "1000", <T>tausinkh</T>],
        ]}
        note="Da soli, senza un nome dopo, quasi tutti prendono una -e: vünve, sèkse, zèghane. Il 17 manca perché il dizionario non lo riporta."
      />
      <RefTable
        title="Giorni"
        head={["giorno", "cimbro", "quando?"]}
        rows={[
          ["lunedì", <T>meentakh</T>, <T>den meentige</T>],
          ["martedì", <T>èrtakh</T>, "da verificare"],
          ["mercoledì", <T>mittoch</T>, <T>den mìttighe</T>],
          ["giovedì", <T>fiistakh</T>, "da verificare"],
          ["venerdì", <T>vraitakh</T>, <T>den vraitige</T>],
          ["sabato", <T>saaztakh</T>, <T>den saaztige</T>],
          ["domenica", <T>suntakh</T>, <T>den sùntige</T>],
        ]}
      />
      <RefTable
        title="Stagioni"
        head={["stagione", "cimbro", "quando?"]}
        rows={[
          ["primavera", <T>langez</T>, <T>amme làngaze</T>],
          ["estate", <T>sumar</T>, <T>amme sùmare</T>],
          ["autunno", <T>hèrbest</T>, <T>amme hèrbaste</T>],
          ["inverno", <T>bintar</T>, <T>amme bìntare</T>],
        ]}
      />
    </div>
  );
}

/** Comparatives, the conditional, attached object pronouns and linking words (A2). */
function SentencesPanel() {
  return (
    <div className="space-y-6">
      <RefTable
        title="Comparativi"
        head={["base", "comparativo", "italiano"]}
        rows={[
          [<T>guut, bóol</T>, <T>pézzor</T>, "migliore, meglio"],
          [<T>gròaz</T>, <T>gröozor</T>, "più grande"],
          [<T>khlòan</T>, <T>khlöndor</T>, "più piccolo"],
          [<T>starch</T>, <T>stérchor</T>, "più forte"],
          [<T>alt</T>, <T>éltor</T>, "più vecchio"],
          [<T>vil</T>, <T>mèeront</T>, "più"],
        ]}
        note="«Di» e «che» si dicono odar oppure bédar: stérchor odar dar mann (più forte dell'uomo)."
      />
      <RefTable
        title="Condizionale"
        head={["infinito", "io, lui", "italiano"]}
        rows={[
          [<T>sainan</T>, <T>bör, börte</T>, "sarei, sarebbe"],
          [<T>haban</T>, <T>hötte</T>, "avrei, avrebbe"],
          [<T>béllan</T>, <T>bölte</T>, "vorrei, vorrebbe"],
          [<T>mögan</T>, <T>möchte</T>, "potrei, potrebbe"],
          [<T>tüunan</T>, <T>tönge</T>, "farei, farebbe"],
          [<T>geenan</T>, <T>gönge</T>, "andrei, andrebbe"],
          [<T>machan</T>, <T>màchate</T>, "farei, farebbe"],
        ]}
        note="Nelle ipotesi si usa in tutte e due le parti. Forme da L. Panieri, Studi Germanici 27 (2025)."
      />
      <RefTable
        title="Pronomi oggetto attaccati al verbo"
        head={["italiano", "forma", "esempio"]}
        rows={[
          ["mi", "-mich, -mar", <T>làzzmich, tràgmar</T>],
          ["ti", "-dich, -dar", <T>hòrradich, klóobadar</T>],
          ["lo; gli", "-en; -me", <T>dorbékhen, hölfme</T>],
          ["la, li; ciò", "-se; -z", <T>prìngse, tüuz</T>],
          ["vi, a Lei", "-ach", <T>gìltighach</T>],
          ["si", "-sich", <T>màchatzich, khóofatzich</T>],
        ]}
      />
      <RefTable
        title="Parole che legano le frasi"
        head={["cimbro", "italiano", "esempio"]}
        rows={[
          [<T>az</T>, "che, se", <T>Ich klóobe az de dinkh sain asò.</T>],
          [<T>an de</T>, "se tu", <T>An de paitest an baille khìmmich met diar.</T>],
          [<T>bénne</T>, "quando", <T>Bénne de pist müude, rast!</T>],
          [<T>bail</T>, "mentre", <T>Ich pin gant hòam, bail 'z hat garègent.</T>],
          [<T>ambrùmme</T>, "perché", <T>Hölfamart, ambrùmme ich valle!</T>],
          [<T>zòa az</T>, "affinché", <T>zòa az alle séghan</T>],
          [<T>ba</T>, "che, dove", <T>dar faff ba de prìdiget</T>],
          [<T>badar</T>, "ma", <T>badar klóobadar nèt</T>],
        ]}
      />
    </div>
  );
}

/** Tabs of the reference sheet. */
export const SETTE_COMUNI_CHEATSHEET: CheatsheetTab[] = [
  { id: "verbi", label: "Verbi", component: VerbsPanel },
  { id: "articoli", label: "Articoli e aggettivi", component: ArticlesPanel },
  { id: "pronomi", label: "Pronomi e domande", component: PronounsPanel },
  { id: "frasi", label: "Confronti e frasi", component: SentencesPanel },
  { id: "numeri", label: "Numeri e calendario", component: NumbersPanel },
];
