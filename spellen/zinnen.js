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
const TBA = [
  {op: '-', ico: '🥤', t: 'Er staan {a} drankjes klaar. Krok zwaait er tegen met zijn staart en er vallen {b} glazen op de grond. Hoeveel glazen staan er nog recht?', ant: 'Er staan nog _ glazen recht.'},
  {op: '-', ico: '🍎', t: 'In de boom hangen {a} appels. De wind blaast er {b} af. Hoeveel appels hangen er nog in de boom?', ant: 'Er hangen nog _ appels in de boom.'},
  {op: '+', ico: '🔵', t: 'Zoem heeft {a} knikkers. Hij wint er nog {b} bij. Hoeveel knikkers heeft Zoem nu?', ant: 'Zoem heeft nu _ knikkers.'},
  {op: '-', ico: '🦆', t: 'Er zwemmen {a} eendjes in de vijver. {b} eendjes waggelen eruit. Hoeveel eendjes zwemmen er nog in de vijver?', ant: 'Er zwemmen nog _ eendjes in de vijver.'},
  {op: '+', ico: '🍪', t: 'Op het bord liggen {a} koekjes. Mama legt er nog {b} bij. Hoeveel koekjes liggen er nu op het bord?', ant: 'Er liggen nu _ koekjes op het bord.'},
  {op: '-', ico: '🎈', t: 'Bruine Beer heeft {a} ballonnen. Er vliegen er {b} weg. Hoeveel ballonnen heeft Bruine Beer nog?', ant: 'Bruine Beer heeft nog _ ballonnen.'},
  {op: '+', ico: '🚌', t: 'In de bus zitten {a} kinderen. Aan de halte stappen er nog {b} kinderen in. Hoeveel kinderen zitten er nu in de bus?', ant: 'Er zitten nu _ kinderen in de bus.'},
  {op: '-', ico: '🎂', t: 'Er branden {a} kaarsjes op de taart. Lotte blaast er {b} uit. Hoeveel kaarsjes branden er nog?', ant: 'Er branden nog _ kaarsjes.'},
  {op: '+', ico: '🐴', t: 'In de stal staan {a} paarden. De boer brengt er nog {b} paarden bij. Hoeveel paarden staan er nu in de stal?', ant: 'Er staan nu _ paarden in de stal.'},
  {op: '-', ico: '✏️', t: 'In de doos zitten {a} kleurpotloden. Sam neemt er {b} uit. Hoeveel potloden zitten er nog in de doos?', ant: 'Er zitten nog _ potloden in de doos.'},
  {op: '+', ico: '🐦', t: 'Op de tak zitten {a} vogeltjes. Er komen er nog {b} bij. Hoeveel vogeltjes zitten er nu op de tak?', ant: 'Er zitten nu _ vogeltjes op de tak.'},
];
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
  h.sets.forEach(([a, b]) => ZIN[`tba_${i}_${a}_${b}`] = h.t.replace('{a}', a).replace('{b}', b));
});
