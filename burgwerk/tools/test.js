// Selbsttest der Spiellogik: node tools/test.js
const S = require('../js/spiel.js');
let fehler = 0;
const ok = (b, t) => { if (!b) { fehler++; console.log('FEHLER:', t); } };

let s = S.neu(0);
ok(S.einwohner(s) === 4, 'Start mit 4 Einwohnern');
ok(S.bauen(s, 'w1', 'steinbruch') === 'Passt nicht auf diesen Platz', 'Steinbruch nicht am Wald');
ok(S.bauen(s, 'fl', 'huette') === 'Ab Rang Dorf', 'Flussplatz gesperrt');
ok(S.bauen(s, 'w1', 'holzfaeller') === null, 'Holzfäller bauen');
ok(s.gold === 40, 'Kosten abgezogen');
ok(S.bauen(s, 'w1', 'jaeger') === 'Platz ist belegt', 'Platz belegt');
S.vorspulen(s, 29); ok(s.plaetze.w1.lvl === 0, 'noch im Bau');
S.vorspulen(s, 2); ok(s.plaetze.w1.lvl === 1, 'nach 30 s fertig');
const h0 = s.waren.holz; S.vorspulen(s, 60); ok(Math.abs(s.waren.holz - h0 - 4) < 0.01, 'Holz +4/min bei voller Besetzung');
S.pause(s, 'w1'); const h1 = s.waren.holz; S.vorspulen(s, 60); ok(s.waren.holz === h1, 'Pause stoppt Produktion');
S.pause(s, 'w1');
// Arbeiter-Priorität: Jäger vor Holzfäller
s.waren.holz = 100; s.gold = 500; S.bauen(s, 'w2', 'jaeger'); S.vorspulen(s, 31);
let v = S.verteilen(s); ok(v.arbeit.w2.hat === 1 && v.arbeit.w1.hat === 2 && v.frei === 1, 'Verteilung Jäger 1, Holz 2, frei 1');
S.bauen(s, 'h1', 'steinbruch'); S.vorspulen(s, 41); v = S.verteilen(s);
ok(v.arbeit.h1.hat === 1 && v.arbeit.h1.bedarf === 2, 'Steinbruch nur halb besetzt');
// Lagergrenze
s.waren.holz = 99; S.vorspulen(s, 600); ok(s.waren.holz === 100, 'Lager begrenzt auf 100');
// Ausbau
s.gold = 1000; ok(S.ausbauen(s, 'lager') === null, 'Lager ausbauen'); S.vorspulen(s, 181); ok(S.lagerPlatz(s) === 250, 'Lager Stufe 2 = 250');
ok(S.ausbauen(s, 'rathaus') === 'Kann nicht ausgebaut werden', 'Rathaus fest');
// Brunnen und Zufriedenheit
s.waren.stein = 50; S.bauen(s, 'f1', 'brunnen'); s.waren.fleisch = 200; S.vorspulen(s, 600);
ok(s.zufrieden > 0.95, 'Zufriedenheit fast 100 % mit Fleisch und Brunnen: ' + s.zufrieden.toFixed(2));
s.waren.fleisch = 0; S.pause(s, 'w2'); S.vorspulen(s, 600);
ok(s.zufrieden < 0.55, 'ohne Fleisch sinkt Zufriedenheit: ' + s.zufrieden.toFixed(2));
// Offline begrenzt auf 8 h
const t = S.neu(0); const r = S.aufholen(t, 24 * 3600 * 1000);
ok(r.gekappt && Math.abs(r.zeit - 8 * 3600) < 1, 'Offline auf 8 h begrenzt');
// Alte/leere Spielstände
ok(S.pruefen(null, 5).gold === 60, 'leerer Spielstand -> neu');
const alt = { gold: 5, waren: { holz: 1 }, plaetze: {}, gesamt: {} }; S.pruefen(alt, 0);
ok(alt.waren.fleisch === 0 && alt.gesamt.holz === 0 && alt.zufrieden === 0.5, 'fehlende Felder ergänzt');
console.log(fehler ? fehler + ' Fehler' : 'Selbsttest OK');
process.exit(fehler ? 1 : 0);
