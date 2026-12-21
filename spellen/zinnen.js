/* Alle zinnen die de app uitspreekt. Voor elke sleutel staat er een mp3 in stem/<sleutel>.mp3
   (gemaakt met tools/maak-stem.sh). Ontbreekt een mp3, dan leest de iPhone-stem de tekst voor. */
const ZIN = {
  welkom: 'Hallo! Zullen we samen rekenen?',
  verder: 'Daar ben je weer! We gaan verder.',
  nogeens: 'Probeer nog eens.',
  nogeens2: 'Bijna! Probeer het nog een keertje.',
  nogeens3: 'Oei. Kijk nog eens goed, je kan het!',
  nogeens4: 'Geen probleem, probeer nog eens.',
  tewe: 'Dat is te weinig.',
  teveel: 'Dat is te veel.',
  spelklaar: 'Goed gedaan! Op naar het volgende spelletje.',
  rondeklaar: 'Hoera! De ronde is klaar!',
  dier: 'Wauw! Je hebt een nieuw kerstdier voor je verzameling!',
  tikcadeau: 'Tik op het cadeau.',
  // spelletjes
  huis: 'Splits het getal op het dak. Welk getal ontbreekt?',
  sommen: 'Reken de som uit.',
  raster: 'Zoek vakjes naast elkaar of onder elkaar die samen dit getal maken. Zo komt de foto tevoorschijn.',
  familie: 'Maak twee plussommen en twee minsommen met deze drie getallen.',
  andersom: 'Die heb je al. Probeer het eens andersom.',
  // complimentjes
  lof1: 'Goed zo!', lof2: 'Super!', lof3: 'Knap gedaan!', lof4: 'Bravo!', lof5: 'Helemaal juist!', lof6: 'Jij kan dat!',
  lof7: 'Wauw, wat knap!', lof8: 'Fantastisch!', lof9: 'Goed gerekend!', lof10: 'Jij bent een echte rekenkampioen!',
  lof11: 'Prachtig!', lof12: 'Dat is juist, goed gedaan!', lof13: 'Hoera!', lof14: 'Wat ben jij slim!',
  kort1: 'Ja!', kort2: 'Juist!', kort3: 'Mooi zo!', kort4: 'Goed!', kort5: 'Top!',
  herstel1: 'Zie je wel, je kan het!', herstel2: 'Goed doorgezet!', herstel3: 'Ja, nu heb je het!',
  reeks3: 'Drie keer juist na elkaar!', reeks5: 'Vijf keer juist op een rij! Wat ben jij goed bezig!',
  reeks8: 'Acht keer juist na elkaar. Jij bent niet te stoppen!', reeks12: 'Twaalf op een rij! Dat is een record!',
  // getallen
  ...Object.fromEntries([...Array(21)].map((_, i) => ['n' + i, String(i)]))
};
/* Verhaaltjessommen met T (tekening), B (bewerking), A (antwoord). {a} en {b} worden ingevuld volgens 'tot hoeveel'. */
/* Verhaaltjes T-B-A. {a} en {b} zijn de getallen, _ is het antwoord.
   [enkelvoud|meervoud:a] kiest het woord volgens het getal a, b of c (c = antwoord): 1 kind, 2 kinderen. */
const TBA = [
  {op: '-', ico: '🥤', t: 'Er [staat|staan:a] {a} [drankje|drankjes:a] klaar. Krok zwaait er tegen met zijn staart en er [valt|vallen:b] {b} [glas|glazen:b] op de grond. Hoeveel glazen staan er nog recht?', ant: 'Er [staat|staan:c] nog _ [glas|glazen:c] recht.'},
  {op: '-', ico: '🍎', t: 'In de boom [hangt|hangen:a] {a} [appel|appels:a]. De wind blaast er {b} af. Hoeveel appels hangen er nog in de boom?', ant: 'Er [hangt|hangen:c] nog _ [appel|appels:c] in de boom.'},
  {op: '+', ico: '🔵', t: 'Zoem heeft {a} [knikker|knikkers:a]. Hij wint er nog {b} bij. Hoeveel knikkers heeft Zoem nu?', ant: 'Zoem heeft nu _ [knikker|knikkers:c].'},
  {op: '-', ico: '🦆', t: '[Er zwemt|Er zwemmen:a] {a} [eendje|eendjes:a] in de vijver. {b} [eendje waggelt|eendjes waggelen:b] eruit. Hoeveel eendjes zwemmen er nog in de vijver?', ant: 'Er [zwemt|zwemmen:c] nog _ [eendje|eendjes:c] in de vijver.'},
  {op: '+', ico: '🍪', t: 'Op het bord [ligt|liggen:a] {a} [koekje|koekjes:a]. Mama legt er nog {b} bij. Hoeveel koekjes liggen er nu op het bord?', ant: 'Er liggen nu _ koekjes op het bord.'},
  {op: '-', ico: '🎈', t: 'Bruine Beer heeft {a} [ballon|ballonnen:a]. Er [vliegt|vliegen:b] er {b} weg. Hoeveel ballonnen heeft Bruine Beer nog?', ant: 'Bruine Beer heeft nog _ [ballon|ballonnen:c].'},
  {op: '+', ico: '🚌', t: 'In de bus [zit|zitten:a] {a} [kind|kinderen:a]. Aan de halte [stapt|stappen:b] er nog {b} [kind|kinderen:b] in. Hoeveel kinderen zitten er nu in de bus?', ant: 'Er zitten nu _ kinderen in de bus.'},
  {op: '-', ico: '🎂', t: 'Er [brandt|branden:a] {a} [kaarsje|kaarsjes:a] op de taart. Lotte blaast er {b} uit. Hoeveel kaarsjes branden er nog?', ant: 'Er [brandt|branden:c] nog _ [kaarsje|kaarsjes:c].'},
  {op: '+', ico: '🐴', t: 'In de stal [staat|staan:a] {a} [paard|paarden:a]. De boer brengt er nog {b} [paard|paarden:b] bij. Hoeveel paarden staan er nu in de stal?', ant: 'Er staan nu _ paarden in de stal.'},
  {op: '-', ico: '✏️', t: 'In de doos [zit|zitten:a] {a} [kleurpotlood|kleurpotloden:a]. Sam neemt er {b} uit. Hoeveel potloden zitten er nog in de doos?', ant: 'Er [zit|zitten:c] nog _ [potlood|potloden:c] in de doos.'},
  {op: '+', ico: '🐦', t: 'Op de tak [zit|zitten:a] {a} [vogeltje|vogeltjes:a]. Er [komt|komen:b] er nog {b} bij. Hoeveel vogeltjes zitten er nu op de tak?', ant: 'Er zitten nu _ vogeltjes op de tak.'},
  {op: '+', ico: '⛄', t: 'Lies maakt {a} [sneeuwman|sneeuwmannen:a] in de tuin. Haar broer maakt er nog {b} bij. Hoeveel sneeuwmannen staan er nu in de tuin?', ant: 'Er staan nu _ sneeuwmannen in de tuin.'},
  {op: '+', ico: '🎄', t: 'In de kerstboom [hangt|hangen:a] {a} [kerstbal|kerstballen:a]. Papa hangt er nog {b} bij. Hoeveel kerstballen hangen er nu in de boom?', ant: 'Er hangen nu _ kerstballen in de boom.'},
  {op: '+', ico: '🐟', t: 'In het aquarium [zwemt|zwemmen:a] {a} [visje|visjes:a]. De juf zet er nog {b} [visje|visjes:b] bij. Hoeveel visjes zwemmen er nu in het aquarium?', ant: 'Er zwemmen nu _ visjes in het aquarium.'},
  {op: '-', ico: '🍬', t: 'Noor heeft {a} [snoepje|snoepjes:a]. Ze eet er {b} op. Hoeveel snoepjes heeft Noor nog?', ant: 'Noor heeft nog _ [snoepje|snoepjes:c].'},
  {op: '-', ico: '🐸', t: 'Op het blad [zit|zitten:a] {a} [kikker|kikkers:a]. {b} [kikker springt|kikkers springen:b] in het water. Hoeveel kikkers zitten er nog op het blad?', ant: 'Er [zit|zitten:c] nog _ [kikker|kikkers:c] op het blad.'},
  {op: '-', ico: '🎁', t: 'Onder de kerstboom [ligt|liggen:a] {a} [cadeautje|cadeautjes:a]. Tom maakt er {b} open. Hoeveel cadeautjes zijn er nog dicht?', ant: 'Er [is|zijn:c] nog _ [cadeautje|cadeautjes:c] dicht.'},
];
/* Vult een verhaaltje in: getallen en enkelvoud/meervoud. */
function vulTBA(t, s) { return t.replace(/\[([^|\]]*)\|([^:\]]*):([abc])\]/g, (_, een, meer, x) => s[x] === 1 ? een : meer).replace('{a}', s.a).replace('{b}', s.b); }
Object.assign(ZIN, {
  tbaT: 'Lees het verhaaltje. Tik op de juiste tekening.',
  tbaTfout: 'Kijk nog eens goed. Tel de bolletjes.',
  tbaB: 'Schrijf nu de bewerking.',
  tbaA: 'Vul het antwoord in.',
});
ZIN.huis3 = 'Splits het getal op het dak in drie stukjes. Welk getal ontbreekt?';
Object.assign(ZIN, {
  race: 'Hoeveel sommen kan jij oplossen in één minuut? Tik op start!',
  record: 'Wauw, een nieuw record!',
  raceklaar: 'De tijd is om. Goed gewerkt!',
});
/* Vaste getallen per verhaaltje (zelfde elke keer, dankzij een vaste 'seed'), zodat elk verhaal met zijn getallen
   als mp3 voorgelezen kan worden: per uitkomst/startgetal 3..10 één combinatie. Sleutel: tba_<verhaal>_<a>_<b>. */
TBA.forEach((h, i) => {
  let z = 1234 + i * 77; const r = (lo, hi) => { z = (z * 16807) % 2147483647; return lo + z % (hi - lo + 1); };
  h.sets = [];
  for (let n = 3; n <= 10; n++) { if (h.op === '+') { const a = r(1, n - 1); h.sets.push([a, n - a]); } else h.sets.push([n, r(1, n - 1)]); }
  h.sets.forEach(([a, b]) => ZIN[`tba_${i}_${a}_${b}`] = vulTBA(h.t, {a, b, c: h.op === '+' ? a + b : a - b}));
});
