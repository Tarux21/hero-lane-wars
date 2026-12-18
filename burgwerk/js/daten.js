// Burgwerk – alle Spielwerte an einer Stelle.
// Zeiten in Sekunden, Produktion und Verbrauch pro Minute.
(function (root) {
const CFG = {
  version: 1,
  offlineMaxStunden: 8,
  steuerProEinwohner: 0.6,          // Gold pro Minute bei 100 % Faktor
  steuerFaktor: [0.3, 0.9],         // Faktor = a + b * Zufriedenheit
  fleischProEinwohner: 0.25,        // pro Minute
  zufriedenheitTraegheit: 60,       // Sekunden, bis sich die Zufriedenheit angleicht
  start: {
    gold: 60, waren: { holz: 30, stein: 0, fleisch: 10 },
    gebaeude: { rathaus: ['rathaus', 1], lager: ['lagerhaus', 1], f2: ['huette', 1] }
  }
};

const WAREN = {
  holz:    { name: 'Holz' },
  stein:   { name: 'Stein' },
  fleisch: { name: 'Fleisch' }
};

// Bedürfnisse im Rang Weiler (Gewicht zusammen = 1)
const WUENSCHE = [
  { id: 'fleisch', name: 'Fleisch', gewicht: 0.5 },
  { id: 'wasser',  name: 'Brunnen', gewicht: 0.5 }
];

// platz: auf welchem Bauplatz-Typ das Gebäude stehen darf
// arbeiter, prod (pro Minute), einwohner, wasser (versorgte Einwohner), platzLager: je Stufe 1–5
const GEBAEUDE = {
  rathaus: { name: 'Rathaus', kat: 'fest', platz: 'rathaus', fest: true,
    text: 'Hier regierst du als Bürgermeister.' },
  lagerhaus: { name: 'Lagerhaus', kat: 'fest', platz: 'lager', fest: true,
    text: 'Mehr Platz für jede Ware.',
    platzLager: [100, 250, 600, 1500, 4000],
    kosten: [{}, { gold: 80, holz: 60 }, { gold: 250, holz: 150, stein: 60 }, { gold: 700, holz: 400, stein: 200 }, { gold: 2000, holz: 1000, stein: 600 }],
    zeit: [0, 180, 900, 3600, 10800] },
  huette: { name: 'Holzhütte', kat: 'wohnen', platz: 'frei',
    text: 'Zuhause für deine Siedler. Bewohner zahlen Steuern und arbeiten in den Betrieben.',
    einwohner: [4, 6, 8, 11, 14],
    kosten: [{ holz: 10 }, { holz: 25, gold: 20 }, { holz: 50, stein: 15, gold: 60 }, { holz: 100, stein: 40, gold: 150 }, { holz: 200, stein: 90, gold: 350 }],
    zeit: [15, 60, 240, 900, 2700] },
  holzfaeller: { name: 'Holzfäller', kat: 'rohstoffe', platz: 'wald', ware: 'holz', prio: 2,
    text: 'Fällt Bäume und liefert Holz.',
    arbeiter: [2, 3, 4, 5, 6], prod: [4, 7, 11, 16, 22],
    kosten: [{ gold: 20 }, { gold: 50, holz: 20 }, { gold: 120, holz: 50, stein: 20 }, { gold: 300, holz: 120, stein: 60 }, { gold: 700, holz: 250, stein: 150 }],
    zeit: [30, 120, 480, 1800, 5400] },
  steinbruch: { name: 'Steinbruch', kat: 'rohstoffe', platz: 'hang', ware: 'stein', prio: 3,
    text: 'Bricht Stein aus dem Hang.',
    arbeiter: [2, 3, 4, 5, 6], prod: [2, 4, 6, 9, 13],
    kosten: [{ gold: 30, holz: 20 }, { gold: 70, holz: 40 }, { gold: 160, holz: 80, stein: 20 }, { gold: 380, holz: 180, stein: 60 }, { gold: 850, holz: 380, stein: 150 }],
    zeit: [40, 150, 600, 2100, 6000] },
  jaeger: { name: 'Jägerhütte', kat: 'nahrung', platz: 'wald', ware: 'fleisch', prio: 1,
    text: 'Jagt im Wald und liefert Fleisch.',
    arbeiter: [1, 2, 3, 4, 5], prod: [3, 5, 8, 12, 17],
    kosten: [{ gold: 25, holz: 10 }, { gold: 60, holz: 30 }, { gold: 140, holz: 70, stein: 20 }, { gold: 320, holz: 150, stein: 60 }, { gold: 750, holz: 320, stein: 140 }],
    zeit: [30, 120, 480, 1800, 5400] },
  brunnen: { name: 'Brunnen', kat: 'dienste', platz: 'frei',
    text: 'Versorgt Einwohner mit frischem Wasser.',
    wasser: [12, 25, 45, 70, 100],
    kosten: [{ gold: 20, stein: 15 }, { gold: 50, stein: 35 }, { gold: 120, stein: 80 }, { gold: 280, stein: 170 }, { gold: 600, stein: 350 }],
    zeit: [20, 90, 360, 1200, 3600] }
};

// Vorschau auf spätere Phasen (im Baumenü gesperrt)
const GESPERRT = [
  { name: 'Bauernhof', kat: 'nahrung', ab: 'Dorf' },
  { name: 'Mühle', kat: 'nahrung', ab: 'Dorf' },
  { name: 'Sägewerk', kat: 'rohstoffe', ab: 'Dorf' },
  { name: 'Kapelle', kat: 'dienste', ab: 'Dorf' }
];

// Bauplätze auf der Startkarte (Welt 600 × 800)
const PLAETZE = [
  { id: 'rathaus', x: 300, y: 430, typ: 'rathaus' },
  { id: 'lager',   x: 405, y: 505, typ: 'lager' },
  { id: 'w1', x: 150, y: 330, typ: 'wald' },
  { id: 'w2', x: 125, y: 470, typ: 'wald' },
  { id: 'w3', x: 215, y: 250, typ: 'wald' },
  { id: 'h1', x: 425, y: 260, typ: 'hang' },
  { id: 'h2', x: 495, y: 345, typ: 'hang' },
  { id: 'fl', x: 470, y: 640, typ: 'fluss', ab: 'Dorf' },
  { id: 'f1', x: 250, y: 360, typ: 'frei' },
  { id: 'f2', x: 360, y: 345, typ: 'frei' },
  { id: 'f3', x: 215, y: 530, typ: 'frei' },
  { id: 'f4', x: 310, y: 585, typ: 'frei' },
  { id: 'f5', x: 205, y: 640, typ: 'frei' },
  { id: 'f6', x: 375, y: 660, typ: 'frei' }
];
const PLATZNAME = { wald: 'Bauplatz am Wald', hang: 'Bauplatz am Hang', frei: 'Freier Bauplatz', fluss: 'Bauplatz am Fluss' };

const RANG = { name: 'Weiler', titel: 'Bürgermeister' };

// Erster Auftrag der Krone (Ziel von Phase 1)
const AUFTRAG = {
  name: 'Vom Weiler zum Dorf',
  ziele: [
    { id: 'einwohner', text: 'Einwohner', ziel: 30 },
    { id: 'zufrieden', text: 'Zufriedenheit in %', ziel: 70 },
    { id: 'lager', text: 'Lagerhaus auf Stufe', ziel: 2 },
    { id: 'holzGesamt', text: 'Holz geschlagen (gesamt)', ziel: 500 }
  ]
};

const DATEN = { CFG, WAREN, WUENSCHE, GEBAEUDE, GESPERRT, PLAETZE, PLATZNAME, RANG, AUFTRAG };
if (typeof module !== 'undefined') module.exports = DATEN; else root.DATEN = DATEN;
})(this);
