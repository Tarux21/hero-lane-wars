// Balance-Test: Ein Bot spielt Phase 1 und misst die Zeit bis zum Auftrag "Vom Weiler zum Dorf".
// node tools/balance.js [Minuten zwischen Besuchen]
const S = require('../js/spiel.js'), D = require('../js/daten.js');
const takt = +(process.argv[2] || 30) * 60;
const s = S.neu(0);
let t = 0, log = [];
const frei = typ => D.PLAETZE.filter(p => p.typ === typ && !s.plaetze[p.id] && !p.ab).map(p => p.id);
const von = b => Object.keys(s.plaetze).filter(id => s.plaetze[id].b === b);
function versuch(b) {
  if (b === 'huette' && !von('brunnen').length && frei('frei').length <= 1 && !von('huette').some(id => s.plaetze[id].lvl < 5)) return 0; // bauen oder kleinste Stufe ausbauen
  const ids = von(b).filter(id => !s.plaetze[id].bau && s.plaetze[id].lvl < 5).sort((a, c) => s.plaetze[a].lvl - s.plaetze[c].lvl);
  const p = (b === 'huette' && !von('brunnen').length && frei('frei').length <= 1) ? null : frei(D.GEBAEUDE[b].platz)[0];
  if (p && (!ids.length || s.plaetze[ids[0]].lvl >= 2) && !S.bauen(s, p, b)) return log.push([t, 'baut ' + b]);
  if (ids.length && !S.ausbauen(s, ids[0])) return log.push([t, b + ' -> ' + s.plaetze[ids[0]].bau.ziel]);
  return 0;
}
function besuch() {
  for (let n = 0; n < 20; n++) {
    const r = S.raten(s), wunsch = [];
    if (r.prod.fleisch < r.verbrauch.fleisch * 1.15) wunsch.push('jaeger');
    if (S.wasser(s) < r.ew) wunsch.push('brunnen');
    const unter = Object.values(r.arbeit).some(a => a.hat < a.bedarf);
    if (unter || r.frei < 2) wunsch.push('huette');
    if (Object.values(s.waren).some(v => v > S.lagerPlatz(s) * .9)) wunsch.push('lagerhaus');
    wunsch.push('holzfaeller', 'steinbruch', 'huette', 'lagerhaus');
    let ok = false;
    for (const b of wunsch) { if (b === 'lagerhaus' ? !S.ausbauen(s, 'lager') && log.push([t, 'Lager -> ' + s.plaetze.lager.bau.ziel]) : versuch(b)) { ok = true; break; } }
    if (!ok) break;
  }
}
const tag = 24 * 3600;
while (!s.auftragFertig && t < 30 * tag) {
  const stunde = (t % tag) / 3600;
  if (stunde < 16) { besuch(); S.vorspulen(s, takt, 10); t += takt; }
  else { S.vorspulen(s, 8 * 3600, 10); t += 8 * 3600; }
}
const fmt = x => (x / 3600).toFixed(1) + ' h';
for (const [z, a] of log.slice(0, 12)) console.log(fmt(z).padStart(7), a);
console.log('…', log.length, 'Aktionen');
console.log('Auftrag erfüllt nach', fmt(t), '(' + (t / tag).toFixed(1) + ' Tage), Einwohner', S.einwohner(s), 'Zufriedenheit', Math.round(s.zufrieden * 100) + ' %', 'Gold', Math.round(s.gold));
console.log('Stufen:', Object.entries(s.plaetze).map(([id, p]) => p.b + p.lvl).join(' '));
