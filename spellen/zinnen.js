/* Alle zinnen die de app uitspreekt. Voor elke sleutel staat er een mp3 in stem/<sleutel>.mp3
   (gemaakt met tools/maak-stem.sh). Ontbreekt een mp3, dan leest de iPhone-stem de tekst voor. */
const ZIN = {
  welkom: 'Hallo! Zullen we samen rekenen?',
  verder: 'Daar ben je weer! We gaan verder.',
  nogeens: 'Probeer nog eens.',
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
  kikker: 'Waar komt de kikker terecht?',
  kikkerplus: 'De kikker springt vooruit.',
  kikkermin: 'De kikker springt terug.',
  weeg: 'Hoeveel blokjes moet je erbij leggen, zodat het even zwaar is?',
  kiek1: 'Kijk goed. Tel de sneeuwballen.',
  kiek2: 'De kerstman zet zijn muts erover. Hoeveel sneeuwballen zitten er onder de muts?',
  winkel: 'Betaal met de muntjes. Tik daarna op betalen.',
  ballon: 'Knal twee ballonnen die samen dit getal maken.',
  rekschuif: 'Schuif de juiste hoeveelheid kralen naar links.',
  rektel: 'Hoeveel kralen zijn er naar links geschoven?',
  kroko: 'De krokodil eet altijd het grootste. Tik erop. Zijn ze evenveel? Tik dan op is gelijk aan.',
  buurna: 'Welk getal komt net na dit getal?',
  buurvoor: 'Welk getal komt net voor dit getal?',
  buurrij: 'Welk getal ontbreekt in het rijtje?',
  memory: 'Zoek de kaartjes die bij elkaar horen.',
  bord: 'Gooi de dobbelsteen!',
  bordvraag: 'Los de som op, dan mag je vooruit.',
  bordwin: 'Jij bent eerst aan de finish. Gewonnen!',
  bordverlies: 'Oei, de vos was net iets sneller. Volgende keer win jij!',
  verhaal: 'Luister goed naar het verhaaltje.',
  // complimentjes
  lof1: 'Goed zo!', lof2: 'Super!', lof3: 'Knap gedaan!', lof4: 'Bravo!', lof5: 'Helemaal juist!', lof6: 'Jij kan dat!',
  // getallen
  ...Object.fromEntries([...Array(21)].map((_, i) => ['n' + i, String(i)]))
};
/* Verhaaltjessommen: elk verhaal is een vaste zin met vaste getallen, zodat er één mp3 per verhaal is. */
const VERHALEN = [
  {t: 'Lies hangt kerstballen in de boom. Eerst hangt ze 3 witte ballen in de boom, en dan nog eens 4 zilveren ballen. Hoeveel kerstballen hangen er in de boom?', a: 3, b: 4, op: '+', ico: '🎄'},
  {t: 'Er staan 6 sneeuwmannen in de tuin. De zon schijnt en 2 sneeuwmannen smelten. Hoeveel sneeuwmannen staan er nog?', a: 6, b: 2, op: '-', ico: '⛄'},
  {t: 'Onder de kerstboom liggen 5 cadeautjes. Oma brengt er nog 3 bij. Hoeveel cadeautjes liggen er nu?', a: 5, b: 3, op: '+', ico: '🎁'},
  {t: 'Op de vensterbank liggen 7 koekjes voor de kerstman. Het rendier eet er 3 op. Hoeveel koekjes liggen er nog?', a: 7, b: 3, op: '-', ico: '🍪'},
  {t: 'Tom heeft 2 wanten aan. In de kast liggen nog 6 wanten. Hoeveel wanten zijn er samen?', a: 2, b: 6, op: '+', ico: '🧤'},
  {t: 'Er zitten 9 vogeltjes op een tak. 4 vogeltjes vliegen weg. Hoeveel vogeltjes zitten er nog op de tak?', a: 9, b: 4, op: '-', ico: '🐦'},
  {t: 'Papa bakt 4 pannenkoeken. Mama bakt er nog 4. Hoeveel pannenkoeken zijn er samen?', a: 4, b: 4, op: '+', ico: '🥞'},
  {t: 'Er branden 8 kaarsjes op tafel. De wind blaast er 5 uit. Hoeveel kaarsjes branden er nog?', a: 8, b: 5, op: '-', ico: '🕯️'},
  {t: 'Op de slee zitten 3 pinguïns. Er springen nog 2 pinguïns bij. Hoeveel pinguïns zitten er op de slee?', a: 3, b: 2, op: '+', ico: '🐧'},
  {t: 'De elf heeft 10 snoepjes. Hij geeft er 6 aan zijn vriendjes. Hoeveel snoepjes heeft hij nog?', a: 10, b: 6, op: '-', ico: '🍬'},
  {t: 'In de stal staan 1 ezel en 4 schapen. Hoeveel dieren staan er in de stal?', a: 1, b: 4, op: '+', ico: '🐑'},
  {t: 'Er hangen 5 sokken aan de schouw. Er valt er 1 af. Hoeveel sokken hangen er nog?', a: 5, b: 1, op: '-', ico: '🧦'},
  {t: 'Sara maakt 6 sneeuwballen. Haar broer maakt er 3. Hoeveel sneeuwballen zijn er samen?', a: 6, b: 3, op: '+', ico: '❄️'},
  {t: 'Er staan 4 rendieren voor de slee. Er komen er nog 4 bij. Hoeveel rendieren trekken de slee?', a: 4, b: 4, op: '+', ico: '🦌'},
  {t: 'In de doos zitten 7 kerstballen. Er vallen er 7 op de grond. Hoeveel kerstballen zitten er nog in de doos?', a: 7, b: 7, op: '-', ico: '📦'},
  {t: 'Er schaatsen 2 kinderen op het ijs. Er komen er nog 5 bij. Hoeveel kinderen schaatsen er nu?', a: 2, b: 5, op: '+', ico: '⛸️'},
];
VERHALEN.forEach((v, i) => ZIN['verhaal' + i] = v.t);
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
