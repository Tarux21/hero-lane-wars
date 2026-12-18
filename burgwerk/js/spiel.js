// Burgwerk – Spiellogik ohne Anzeige. Läuft im Browser und in Node (Tests, Balance).
(function (root) {
const D = typeof module !== 'undefined' ? require('./daten.js') : root.DATEN;
const { CFG, WAREN, WUENSCHE, GEBAEUDE, PLAETZE, AUFTRAG } = D;

function neu(jetzt) {
  const s = { v: CFG.version, t: jetzt, gold: CFG.start.gold, waren: {}, plaetze: {}, zufrieden: 0.5,
    gesamt: { holz: 0, stein: 0, fleisch: 0, gold: 0 }, auftragFertig: false };
  for (const w in WAREN) s.waren[w] = CFG.start.waren[w] || 0;
  for (const id in CFG.start.gebaeude) { const [b, l] = CFG.start.gebaeude[id]; s.plaetze[id] = { b, lvl: l, bau: null, pause: false }; }
  return s;
}

// Fehlende Felder nach Updates ergänzen
function pruefen(s, jetzt) {
  const n = neu(jetzt);
  if (!s || typeof s !== 'object') return n;
  for (const k in n) if (s[k] === undefined) s[k] = n[k];
  for (const w in WAREN) if (typeof s.waren[w] !== 'number') s.waren[w] = 0;
  for (const k in n.gesamt) if (typeof s.gesamt[k] !== 'number') s.gesamt[k] = 0;
  return s;
}

const platz = id => PLAETZE.find(p => p.id === id);
const stufe = (b, arr, lvl) => (arr && lvl > 0 ? arr[Math.min(lvl, arr.length) - 1] : 0);

function lagerPlatz(s) { const l = s.plaetze.lager; return stufe('lagerhaus', GEBAEUDE.lagerhaus.platzLager, l ? l.lvl : 1); }

function einwohner(s) {
  let n = 0;
  for (const id in s.plaetze) { const p = s.plaetze[id], g = GEBAEUDE[p.b]; if (g.einwohner) n += stufe(p.b, g.einwohner, p.lvl); }
  return n;
}
function wasser(s) {
  let n = 0;
  for (const id in s.plaetze) { const p = s.plaetze[id], g = GEBAEUDE[p.b]; if (g.wasser) n += stufe(p.b, g.wasser, p.lvl); }
  return n;
}

// Arbeiter automatisch verteilen: Nahrung zuerst, dann Baustoffe. Pausierte Betriebe bekommen keine.
function verteilen(s) {
  let frei = einwohner(s);
  const betriebe = Object.keys(s.plaetze).filter(id => { const p = s.plaetze[id]; return GEBAEUDE[p.b].arbeiter && p.lvl > 0; })
    .sort((a, b) => (GEBAEUDE[s.plaetze[a].b].prio - GEBAEUDE[s.plaetze[b].b].prio) || a.localeCompare(b));
  const out = {};
  for (const id of betriebe) {
    const p = s.plaetze[id], bedarf = stufe(p.b, GEBAEUDE[p.b].arbeiter, p.lvl);
    const hat = p.pause ? 0 : Math.min(bedarf, frei);
    frei -= hat; out[id] = { hat, bedarf };
  }
  return { arbeit: out, frei };
}

// Momentane Raten pro Minute (für Anzeige und Simulation)
function raten(s) {
  const { arbeit, frei } = verteilen(s);
  const prod = {}; for (const w in WAREN) prod[w] = 0;
  const proBetrieb = {};
  for (const id in arbeit) {
    const p = s.plaetze[id], g = GEBAEUDE[p.b], a = arbeit[id];
    const r = a.bedarf ? stufe(p.b, g.prod, p.lvl) * a.hat / a.bedarf : 0;
    prod[g.ware] += r; proBetrieb[id] = r;
  }
  const ew = einwohner(s);
  const verbrauch = { fleisch: ew * CFG.fleischProEinwohner };
  return { prod, verbrauch, arbeit, frei, ew, proBetrieb };
}

function steuer(s, ew) { return ew * CFG.steuerProEinwohner * (CFG.steuerFaktor[0] + CFG.steuerFaktor[1] * s.zufrieden); }

// Erfüllung der Wünsche (0..1) für den letzten Schritt
function erfuellung(s, ew, fleischGedeckt) {
  return { fleisch: ew ? fleischGedeckt : 1, wasser: ew ? Math.min(1, wasser(s) / ew) : 1 };
}

function schritt(s, dt) {
  // Baustellen
  for (const id in s.plaetze) {
    const p = s.plaetze[id];
    if (p.bau) { p.bau.rest -= dt; if (p.bau.rest <= 0) { p.lvl = p.bau.ziel; p.bau = null; } }
  }
  const r = raten(s), cap = lagerPlatz(s), m = dt / 60;
  for (const w in r.prod) {
    const vorher = s.waren[w];
    s.waren[w] = Math.min(cap, s.waren[w] + r.prod[w] * m);
    s.gesamt[w] += Math.max(0, s.waren[w] - vorher);
  }
  const bedarf = r.verbrauch.fleisch * m, genommen = Math.min(bedarf, s.waren.fleisch);
  s.waren.fleisch -= genommen;
  const e = erfuellung(s, r.ew, bedarf > 0 ? genommen / bedarf : 1);
  s.erfuellung = e;
  let ziel = 0; for (const w of WUENSCHE) ziel += w.gewicht * e[w.id];
  const k = Math.min(1, dt / CFG.zufriedenheitTraegheit);
  s.zufrieden += (ziel - s.zufrieden) * k;
  const g = steuer(s, r.ew) * m;
  s.gold += g; s.gesamt.gold += g;
  if (!s.auftragFertig && auftrag(s).every(z => z.ok)) s.auftragFertig = true;
}

// Zeit vorspulen (auch Offline-Fortschritt), begrenzt
function vorspulen(s, sekunden, schrittweite = 5) {
  while (sekunden > 0) { const d = Math.min(schrittweite, sekunden); schritt(s, d); sekunden -= d; }
}

function kosten(b, lvl) { const g = GEBAEUDE[b]; return (g.kosten && g.kosten[lvl - 1]) || {}; }
function bauzeit(b, lvl) { const g = GEBAEUDE[b]; return (g.zeit && g.zeit[lvl - 1]) || 0; }
function bezahlbar(s, k) { for (const r in k) { const hat = r === 'gold' ? s.gold : s.waren[r]; if (hat < k[r]) return false; } return true; }
function zahlen(s, k) { for (const r in k) { if (r === 'gold') s.gold -= k[r]; else s.waren[r] -= k[r]; } }

// Prüft, ob gebaut werden darf; gibt Fehlertext oder null zurück
function kannBauen(s, platzId, b) {
  const pl = platz(platzId), g = GEBAEUDE[b];
  if (!pl || !g) return 'Unbekannt';
  if (pl.ab) return 'Ab Rang ' + pl.ab;
  if (s.plaetze[platzId]) return 'Platz ist belegt';
  if (g.platz !== pl.typ) return 'Passt nicht auf diesen Platz';
  if (!bezahlbar(s, kosten(b, 1))) return 'Zu wenig Rohstoffe';
  return null;
}
function bauen(s, platzId, b) {
  const f = kannBauen(s, platzId, b); if (f) return f;
  zahlen(s, kosten(b, 1));
  s.plaetze[platzId] = { b, lvl: 0, bau: { ziel: 1, rest: bauzeit(b, 1), gesamt: bauzeit(b, 1) }, pause: false };
  return null;
}
function kannAusbauen(s, platzId) {
  const p = s.plaetze[platzId]; if (!p) return 'Leer';
  const g = GEBAEUDE[p.b];
  if (!g.kosten) return 'Kann nicht ausgebaut werden';
  if (p.bau) return 'Wird gerade gebaut';
  if (p.lvl >= 5) return 'Höchste Stufe erreicht';
  if (!bezahlbar(s, kosten(p.b, p.lvl + 1))) return 'Zu wenig Rohstoffe';
  return null;
}
function ausbauen(s, platzId) {
  const f = kannAusbauen(s, platzId); if (f) return f;
  const p = s.plaetze[platzId], z = p.lvl + 1;
  zahlen(s, kosten(p.b, z));
  p.bau = { ziel: z, rest: bauzeit(p.b, z), gesamt: bauzeit(p.b, z) };
  return null;
}
function pause(s, platzId) { const p = s.plaetze[platzId]; if (p && GEBAEUDE[p.b].arbeiter) p.pause = !p.pause; }

function auftrag(s) {
  const wert = { einwohner: einwohner(s), zufrieden: Math.round(s.zufrieden * 100), lager: s.plaetze.lager ? s.plaetze.lager.lvl : 0, holzGesamt: Math.floor(s.gesamt.holz) };
  return AUFTRAG.ziele.map(z => ({ ...z, wert: wert[z.id], ok: wert[z.id] >= z.ziel }));
}

// Spiel auf "jetzt" bringen; gibt Offline-Zusammenfassung zurück
function aufholen(s, jetzt) {
  const weg = Math.max(0, (jetzt - s.t) / 1000), max = CFG.offlineMaxStunden * 3600;
  const zeit = Math.min(weg, max);
  const vorher = { gold: s.gold, ...s.waren };
  vorspulen(s, zeit, 10);
  s.t = jetzt;
  const plus = { gold: s.gold - vorher.gold }; for (const w in WAREN) plus[w] = s.waren[w] - vorher[w];
  return { weg, zeit, gekappt: weg > max, plus };
}

const SPIEL = { neu, pruefen, schritt, vorspulen, aufholen, raten, verteilen, einwohner, wasser, lagerPlatz, steuer,
  kosten, bauzeit, bezahlbar, kannBauen, bauen, kannAusbauen, ausbauen, pause, auftrag, platz };
if (typeof module !== 'undefined') module.exports = SPIEL; else root.SPIEL = SPIEL;
})(this);
