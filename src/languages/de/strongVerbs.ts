// Strong, mixed and irregular verbs of standard German (Duden forms).
//
// One line per verb, fields separated by "|":
//   infinitive | present du/er when the stem changes ("gibst/gibt"), else empty |
//   Präteritum (er-form) | Partizip II | auxiliary (h = haben, s = sein) |
//   Konjunktiv II proper (er-form), when in common use
//
// Prefixed verbs (ankommen, verstehen, bekommen…) are derived from their base
// at run time. A prefixed verb whose auxiliary differs from its base is listed
// on its own line (aufstehen is "sein", stehen is "haben").

const TABLE = `
backen||backte|gebacken|h
befehlen|befiehlst/befiehlt|befahl|befohlen|h
beginnen||begann|begonnen|h|begänne
beißen||biss|gebissen|h
betrügen||betrog|betrogen|h
biegen||bog|gebogen|h
bieten||bot|geboten|h
binden||band|gebunden|h
bitten||bat|gebeten|h|bäte
blasen|bläst/bläst|blies|geblasen|h
bleiben||blieb|geblieben|s|bliebe
braten|brätst/brät|briet|gebraten|h
brechen|brichst/bricht|brach|gebrochen|h
brennen||brannte|gebrannt|h
bringen||brachte|gebracht|h|brächte
denken||dachte|gedacht|h|dächte
dürfen|darfst/darf|durfte|gedurft|h|dürfte
empfehlen|empfiehlst/empfiehlt|empfahl|empfohlen|h
empfinden||empfand|empfunden|h
erschrecken|erschrickst/erschrickt|erschrak|erschrocken|s
essen|isst/isst|aß|gegessen|h|äße
fahren|fährst/fährt|fuhr|gefahren|s|führe
fallen|fällst/fällt|fiel|gefallen|s|fiele
fangen|fängst/fängt|fing|gefangen|h
finden||fand|gefunden|h|fände
fliegen||flog|geflogen|s|flöge
fliehen||floh|geflohen|s
fließen||floss|geflossen|s
fressen|frisst/frisst|fraß|gefressen|h
frieren||fror|gefroren|h
gebären||gebar|geboren|h
geben|gibst/gibt|gab|gegeben|h|gäbe
gedeihen||gedieh|gediehen|s
gehen||ging|gegangen|s|ginge
gelingen||gelang|gelungen|s|gelänge
gelten|giltst/gilt|galt|gegolten|h
genießen||genoss|genossen|h
geschehen|geschiehst/geschieht|geschah|geschehen|s
gewinnen||gewann|gewonnen|h
gießen||goss|gegossen|h
gleichen||glich|geglichen|h
gleiten||glitt|geglitten|s
graben|gräbst/gräbt|grub|gegraben|h
greifen||griff|gegriffen|h
haben|hast/hat|hatte|gehabt|h|hätte
halten|hältst/hält|hielt|gehalten|h|hielte
hängen||hing|gehangen|h
heben||hob|gehoben|h
heißen||hieß|geheißen|h
helfen|hilfst/hilft|half|geholfen|h
kennen||kannte|gekannt|h
klingen||klang|geklungen|h
kneifen||kniff|gekniffen|h
kommen||kam|gekommen|s|käme
können|kannst/kann|konnte|gekonnt|h|könnte
kriechen||kroch|gekrochen|s
laden|lädst/lädt|lud|geladen|h
lassen|lässt/lässt|ließ|gelassen|h|ließe
laufen|läufst/läuft|lief|gelaufen|s|liefe
leiden||litt|gelitten|h
leihen||lieh|geliehen|h
lesen|liest/liest|las|gelesen|h|läse
liegen||lag|gelegen|h|läge
lügen||log|gelogen|h
meiden||mied|gemieden|h
messen|misst/misst|maß|gemessen|h
misslingen||misslang|misslungen|s
mögen|magst/mag|mochte|gemocht|h|möchte
müssen|musst/muss|musste|gemusst|h|müsste
nehmen|nimmst/nimmt|nahm|genommen|h|nähme
nennen||nannte|genannt|h
pfeifen||pfiff|gepfiffen|h
preisen||pries|gepriesen|h
raten|rätst/rät|riet|geraten|h
reiben||rieb|gerieben|h
reißen||riss|gerissen|h
reiten||ritt|geritten|s
rennen||rannte|gerannt|s
riechen||roch|gerochen|h
ringen||rang|gerungen|h
rufen||rief|gerufen|h
saufen|säufst/säuft|soff|gesoffen|h
scheiden||schied|geschieden|h
scheinen||schien|geschienen|h
schieben||schob|geschoben|h
schießen||schoss|geschossen|h
schlafen|schläfst/schläft|schlief|geschlafen|h|schliefe
schlagen|schlägst/schlägt|schlug|geschlagen|h
schleichen||schlich|geschlichen|s
schließen||schloss|geschlossen|h
schmeißen||schmiss|geschmissen|h
schmelzen|schmilzt/schmilzt|schmolz|geschmolzen|s
schneiden||schnitt|geschnitten|h
schreiben||schrieb|geschrieben|h
schreien||schrie|geschrien|h
schweigen||schwieg|geschwiegen|h
schwimmen||schwamm|geschwommen|s
schwören||schwor|geschworen|h
sehen|siehst/sieht|sah|gesehen|h|sähe
sein|bist/ist|war|gewesen|s|wäre
senden||sandte|gesandt|h
singen||sang|gesungen|h
sinken||sank|gesunken|s
sitzen||saß|gesessen|h|säße
sollen|sollst/soll|sollte|gesollt|h|sollte
spinnen||spann|gesponnen|h
sprechen|sprichst/spricht|sprach|gesprochen|h
springen||sprang|gesprungen|s
stechen|stichst/sticht|stach|gestochen|h
stehen||stand|gestanden|h|stünde
stehlen|stiehlst/stiehlt|stahl|gestohlen|h
steigen||stieg|gestiegen|s
sterben|stirbst/stirbt|starb|gestorben|s
stinken||stank|gestunken|h
stoßen|stößt/stößt|stieß|gestoßen|h
streichen||strich|gestrichen|h
streiten||stritt|gestritten|h
tragen|trägst/trägt|trug|getragen|h
treffen|triffst/trifft|traf|getroffen|h
treiben||trieb|getrieben|h
treten|trittst/tritt|trat|getreten|h
trinken||trank|getrunken|h
tun|tust/tut|tat|getan|h|täte
verderben|verdirbst/verdirbt|verdarb|verdorben|h
vergessen|vergisst/vergisst|vergaß|vergessen|h|vergäße
verlieren||verlor|verloren|h
verschwinden||verschwand|verschwunden|s
verzeihen||verzieh|verziehen|h
missverstehen||missverstand|missverstanden|h
wachsen|wächst/wächst|wuchs|gewachsen|s
waschen|wäschst/wäscht|wusch|gewaschen|h
weichen||wich|gewichen|s
weisen||wies|gewiesen|h
wenden||wandte|gewandt|h
werben|wirbst/wirbt|warb|geworben|h
werden|wirst/wird|wurde|geworden|s|würde
werfen|wirfst/wirft|warf|geworfen|h
wiegen||wog|gewogen|h
wissen|weißt/weiß|wusste|gewusst|h|wüsste
wollen|willst/will|wollte|gewollt|h|wollte
ziehen||zog|gezogen|h
zwingen||zwang|gezwungen|h
`;

/**
 * Prefixed verbs whose auxiliary differs from their base verb. Their forms are
 * still derived from the base: only the auxiliary is overridden here.
 */
export const AUX_OVERRIDES: Record<string, "haben" | "sein"> = {
  aufstehen: "sein",
  entstehen: "sein",
  einschlafen: "sein",
  erscheinen: "sein",
  auftreten: "sein",
  eintreten: "sein",
  austreten: "sein",
  zurücktreten: "sein",
  umziehen: "sein",
  einziehen: "sein",
  ausziehen: "sein",
  bekommen: "haben",
  gefallen: "haben",
  verbringen: "haben",
  verlassen: "haben",
  unterhalten: "haben",
  zunehmen: "haben",
  abnehmen: "haben",
  ertrinken: "sein",
  verfallen: "sein",
  zerfallen: "sein",
  entgehen: "sein",
  begehen: "haben",
  vergehen: "sein",
  verfahren: "haben",
  erfahren: "haben",
  überfahren: "haben",
  befahren: "haben",
  verlaufen: "haben",
  unterlaufen: "sein",
  abbiegen: "sein",
  einbiegen: "sein",
};

/**
 * Weak verbs conjugated with "sein": verbs of motion or change of state.
 * Strong verbs carry their auxiliary in the table above.
 */
export const WEAK_SEIN_VERBS = new Set([
  "reisen",
  "spazieren",
  "wandern",
  "folgen",
  "begegnen",
  "landen",
  "passieren",
  "joggen",
  "klettern",
  "segeln",
  "rudern",
  "aufwachen",
  "erwachen",
  "stolpern",
  "zurückkehren",
  "rasen",
  "eilen",
  "starten",
  "verreisen",
  "umkippen",
  "abstürzen",
  "stürzen",
  "explodieren",
  "spazieren",
  "bummeln",
  "flüchten",
  "verhungern",
  "verdursten",
  "aussterben",
  "platzen",
  "auftauchen",
  "einwandern",
  "auswandern",
  "zuwandern",
  "zusteigen",
]);

/** Forms of one strong, mixed or irregular verb. */
export interface StrongVerb {
  infinitive: string;
  /** du-form and er-form of the present when the stem changes. */
  presentDu?: string;
  presentEr?: string;
  praeteritum: string;
  partizip: string;
  aux: "haben" | "sein";
  /** Konjunktiv II proper, er-form. */
  konjunktiv2?: string;
}

/** Strong and irregular verbs by infinitive. */
export const STRONG_VERBS: ReadonlyMap<string, StrongVerb> = new Map(
  TABLE.trim()
    .split("\n")
    .map((line) => {
      const [infinitive, present, praeteritum, partizip, aux, konjunktiv2] = line.split("|");
      const [presentDu, presentEr] = present ? present.split("/") : [undefined, undefined];
      const verb: StrongVerb = {
        infinitive,
        presentDu,
        presentEr,
        praeteritum,
        partizip,
        aux: aux === "s" ? "sein" : "haben",
        konjunktiv2: konjunktiv2 || undefined,
      };
      return [infinitive, verb] as const;
    }),
);
