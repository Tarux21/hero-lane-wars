// Burgwerk – Bilderbuch-Grafik als SVG. Reine Anzeige, ändert keine Spielwerte.
// Jedes Gebäude wird um (0,0) = Mitte am Boden gezeichnet und auf der Karte verschoben/skaliert.
(function (root) {
const F = {
  gras: '#9ccf6a', gras2: '#8bc45b', gras3: '#b5dc84', wasser: '#5fb3e6', wasser2: '#8ccdf0', st: '#5a3b22',
  holz: '#b07a46', holzS: '#8d5e33', holzH: '#d39a5e', stroh: '#e7c15a', strohS: '#c89d3a', creme: '#f6e7c8', cremeS: '#d9c39b',
  balken: '#6b4426', rot: '#d4553b', rotS: '#a83e2b', stein: '#c2bdb3', steinS: '#8f8a80', steinH: '#dedad2', schiefer: '#5c6f8f', schieferS: '#46566f',
  blatt: '#4e9a3a', blatt2: '#6fbf4a', blatt3: '#3c7f2c', stamm: '#7a5130', weg: '#e2cf9c', fenster: '#ffe9a8', gruen: '#5f9e3a', gruenS: '#4a7f2c', fahne: '#d4553b'
};
const pt = a => a.map(p => p.map(n => +n.toFixed(1)).join(',')).join(' ');

// Haus-Körper mit Giebel nach vorn, schräg von oben
function haus(x, y, w, h, d, wand, seite, dach, dachS, r) {
  const dx = d * .7, dy = d * .45, L = x - w / 2, R = x + w / 2, t = y - h;
  return `<polygon points="${pt([[R, y], [R + dx, y - dy], [R + dx, t - dy], [R, t]])}" fill="${seite}"/>` +
    `<polygon points="${pt([[x, t - r], [R + 2, t + 1], [R + 2 + dx, t + 1 - dy], [x + dx, t - r - dy]])}" fill="${dach}"/>` +
    `<polygon points="${pt([[L, y], [R, y], [R, t], [x, t - r], [L, t]])}" fill="${wand}"/>` +
    `<polyline points="${pt([[L - 2, t + 1], [x, t - r], [R + 2, t + 1]])}" fill="none" stroke="${dachS}" stroke-width="3.5" stroke-linecap="round"/>`;
}
const tuer = (x, y, w = 6, h = 9, rund) => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" ${rund ? `rx="${w / 2}"` : ''} fill="${F.balken}"/>`;
const fenster = (x, y, s = 4) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" fill="${F.fenster}"/>`;
const schatten = (w) => `<ellipse cx="${w * .15}" cy="1" rx="${w * .75}" ry="${w * .22}" fill="#00000022" stroke="none"/>`;
function stamm(x, y, l = 14) { return `<rect x="${x - l / 2}" y="${y - 6}" width="${l}" height="6" rx="3" fill="${F.holz}"/><ellipse cx="${x + l / 2}" cy="${y - 3}" rx="2.2" ry="3" fill="${F.holzH}"/>`; }
function stapel(x, y, n) { let s = ''; const rows = [[0, 0], [7, 0], [14, 0], [3.5, -5], [10.5, -5], [7, -10]]; for (let i = 0; i < n && i < 6; i++) s += stamm(x + rows[i][0], y + rows[i][1], 12); return s; }
function kiste(x, y, s = 8) { return `<rect x="${x - s / 2}" y="${y - s}" width="${s}" height="${s}" fill="${F.holzH}"/><path d="M${x - s / 2},${y - s}L${x + s / 2},${y}M${x + s / 2},${y - s}L${x - s / 2},${y}" stroke-width="1"/>`; }
function fass(x, y) { return `<rect x="${x - 4}" y="${y - 10}" width="8" height="10" rx="3" fill="${F.holz}"/><path d="M${x - 4},${y - 7}H${x + 4}M${x - 4},${y - 3}H${x + 4}" stroke-width="1"/>`; }
function fels(x, y, s = 1) { return `<path d="M${x - 9 * s},${y}L${x - 6 * s},${y - 9 * s}L${x + 2 * s},${y - 12 * s}L${x + 9 * s},${y - 5 * s}L${x + 10 * s},${y}Z" fill="${F.stein}"/><path d="M${x - 3 * s},${y - 9 * s}L${x + 2 * s},${y - 6 * s}" stroke-width="1"/>`; }
function zaun(x1, y1, x2, y2, n) { let s = `<path d="M${x1},${y1 - 4}L${x2},${y2 - 4}" stroke-width="1.4"/>`; for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; s += `<path d="M${x},${y}V${y - 7}" stroke-width="1.6"/>`; } return s; }
function rauch(x, y) { return `<g stroke="none" fill="#ffffffaa" class="rauch"><circle cx="${x}" cy="${y}" r="3"/><circle cx="${x + 3}" cy="${y - 6}" r="4"/><circle cx="${x + 1}" cy="${y - 13}" r="5"/></g>`; }
function fahne(x, y, h = 16) { return `<path d="M${x},${y}V${y - h}" stroke-width="1.5"/><path d="M${x},${y - h}L${x + 11},${y - h + 4}L${x},${y - h + 8}Z" fill="${F.fahne}"/>`; }
function baum(x, y, k = 1, f) { return `<rect x="${x - 2 * k}" y="${y - 10 * k}" width="${4 * k}" height="${10 * k}" fill="${F.stamm}"/><circle cx="${x}" cy="${y - 17 * k}" r="${9 * k}" fill="${f || F.blatt}"/><circle cx="${x - 3 * k}" cy="${y - 20 * k}" r="${5 * k}" fill="${F.blatt2}"/>`; }
function tanne(x, y, k = 1) { return `<rect x="${x - 1.5 * k}" y="${y - 6 * k}" width="${3 * k}" height="${6 * k}" fill="${F.stamm}"/><path d="M${x},${y - 30 * k}L${x + 10 * k},${y - 6 * k}L${x - 10 * k},${y - 6 * k}Z" fill="${F.blatt3}"/>`; }

// ---------- Gebäude, je Stufe 1–5 ----------
const G = {
  rathaus() {
    return schatten(30) + haus(0, 0, 34, 26, 22, F.creme, F.cremeS, F.rot, F.rotS, 17) +
      `<path d="M-17,-13H17M-17,-26L-8,-13M17,-26L8,-13" stroke="${F.balken}" stroke-width="1.6"/>` + tuer(0, 0, 8, 12, true) +
      fenster(-10, -19) + fenster(10, -19) + `<rect x="12" y="-58" width="7" height="12" fill="${F.steinS}"/>` + fahne(0, -43, 18) +
      `<rect x="-24" y="-1" width="48" height="3" fill="${F.steinH}" stroke-width="1"/>`;
  },
  huette(l) {
    const w = [20, 24, 24, 26, 28][l - 1], h = [12, 14, 14, 15, 24][l - 1];
    let s = schatten(w);
    if (l >= 4) s += zaun(-26, 10, -6, 14, 4) + `<ellipse cx="-17" cy="6" rx="8" ry="3.5" fill="${F.gruen}" stroke-width="1"/>`;
    if (l >= 3) s += haus(w / 2 + 6, -2, 12, 9, 10, F.holz, F.holzS, F.stroh, F.strohS, 6);
    s += haus(0, 0, w, h, 14 + l, F.holz, F.holzS, F.stroh, F.strohS, 10 + l);
    s += tuer(-w / 4 + 2, 0);
    if (l >= 2) s += fenster(w / 4, -h / 2 - 1) + stapel(-w / 2 - 15, 12, l >= 3 ? 3 : 2);
    if (l >= 5) s += fenster(-w / 4 + 2, -h + 5) + fenster(w / 4, -h + 5) + `<rect x="3" y="${-h - 22}" width="5" height="12" fill="${F.steinS}"/>` + rauch(6, -h - 26);
    return s;
  },
  holzfaeller(l) {
    let s = schatten(26);
    if (l >= 5) s += haus(26, -6, 20, 12, 14, F.holz, F.holzS, F.holzS, F.balken, 8);
    s += haus(0, 0, 22, 13, 15, F.holz, F.holzS, F.holzS, F.balken, 9) + tuer(-3, 0) + fenster(6, -8);
    s += stapel(14, 12, [2, 3, 4, 5, 6][l - 1]);
    s += `<rect x="-24" y="4" width="8" height="5" fill="${F.holzH}"/><path d="M-20,4L-16,-6" stroke-width="1.6"/><path d="M-18,-7L-13,-5L-15,-2Z" fill="${F.steinS}" stroke-width="1"/>`;
    if (l >= 3) s += `<path d="M-30,14L-26,6M-22,14L-26,6M-34,9H-18" stroke-width="1.6"/>` + stamm(-26, 8, 16);
    if (l >= 4) s += `<g transform="translate(36,20)"><rect x="-10" y="-8" width="20" height="7" fill="${F.holz}"/><circle cx="-6" cy="0" r="3.5" fill="${F.balken}"/><circle cx="6" cy="0" r="3.5" fill="${F.balken}"/>${stamm(0, -8, 16)}</g>`;
    return s;
  },
  steinbruch(l) {
    let s = `<path d="M-30,2L-24,-22L-6,-34L14,-30L30,-14L32,2Z" fill="${F.steinS}"/><path d="M-20,-4L-14,-20L2,-26L18,-18L22,-2Z" fill="${F.stein}"/><path d="M-8,-18L6,-12M4,-22L12,-14" stroke-width="1.2"/>`;
    s += fels(26, 12, .7) + fels(-24, 12, .6);
    if (l >= 2) s += `<rect x="-6" y="0" width="12" height="9" fill="${F.steinH}"/><rect x="6" y="3" width="10" height="7" fill="${F.steinH}"/>`;
    if (l >= 3) s += `<path d="M-30,10V-34L-12,-30" stroke-width="2.2" fill="none"/><path d="M-14,-30V-14" stroke-width="1"/><rect x="-17" y="-14" width="6" height="5" fill="${F.stein}"/>`;
    if (l >= 4) s += `<g transform="translate(38,18)"><rect x="-10" y="-8" width="20" height="7" fill="${F.holz}"/><circle cx="-6" cy="0" r="3.5" fill="${F.balken}"/><circle cx="6" cy="0" r="3.5" fill="${F.balken}"/><rect x="-6" y="-13" width="7" height="5" fill="${F.steinH}"/><rect x="1" y="-12" width="6" height="4" fill="${F.steinH}"/></g>`;
    if (l >= 5) s += haus(-44, 14, 18, 11, 12, F.holz, F.holzS, F.holzS, F.balken, 8) + tuer(-46, 14);
    return s;
  },
  jaeger(l) {
    let s = schatten(24);
    if (l >= 4) s += `<g transform="translate(-28,6)"><path d="M-6,0V-34M6,0V-34M-6,-10L6,-22M6,-10L-6,-22" stroke-width="1.6"/><rect x="-9" y="-40" width="18" height="7" fill="${F.holz}"/><path d="M-10,-40L0,-48L10,-40Z" fill="${F.gruen}"/></g>`;
    const w = l >= 5 ? 28 : 20;
    s += haus(0, 0, w, l >= 5 ? 16 : 12, 14, F.holz, F.holzS, F.gruen, F.gruenS, 10) + tuer(0, 0);
    s += `<path d="M-5,${l >= 5 ? -20 : -16}l-3,-5m3,5l3,-5m-3,5l0,-6M5,${l >= 5 ? -20 : -16}" stroke-width="1.3" fill="none"/>`;
    if (l >= 2) s += `<g transform="translate(22,10)"><path d="M-8,0V-14M8,0V-14M-9,-14H9" stroke-width="1.6"/><rect x="-6" y="-13" width="5" height="8" fill="#c9a27a" stroke-width="1"/><rect x="1" y="-13" width="5" height="9" fill="#a87d55" stroke-width="1"/></g>`;
    if (l >= 3) s += `<g transform="translate(-14,16)"><rect x="-7" y="-7" width="14" height="7" fill="${F.holz}"/><path d="M-8,-7L0,-12L8,-7Z" fill="${F.holzS}"/><circle cx="0" cy="-3" r="2" fill="${F.balken}"/></g>`;
    return s;
  },
  brunnen(l) {
    const r = [9, 10, 11, 13, 15][l - 1];
    let s = schatten(r * 1.3);
    if (l >= 4) s += `<ellipse cx="0" cy="2" rx="${r + 8}" ry="${(r + 8) * .45}" fill="${F.steinH}"/>`;
    s += `<rect x="${-r}" y="-10" width="${2 * r}" height="10" fill="${F.stein}"/><ellipse cx="0" cy="0" rx="${r}" ry="${r * .4}" fill="${F.stein}"/><ellipse cx="0" cy="-10" rx="${r}" ry="${r * .4}" fill="${F.wasser}"/>`;
    s += `<path d="M${-r + 3},-6H${r - 3}" stroke-width="1"/>`;
    if (l >= 2) s += `<path d="M${-r + 1},-10V-30M${r - 1},-10V-30" stroke-width="2"/><path d="M${-r - 4},-28L0,-38L${r + 4},-28Z" fill="${l >= 3 ? F.rot : F.stroh}"/>`;
    if (l >= 3) s += `<path d="M${-r + 1},-24H${r - 1}" stroke-width="1.6"/><path d="M0,-24V-15" stroke-width="1"/><rect x="-3" y="-16" width="6" height="5" fill="${F.holz}" stroke-width="1"/><rect x="${r + 2}" y="-4" width="14" height="6" fill="${F.holz}"/><rect x="${r + 3}" y="-4" width="12" height="2" fill="${F.wasser}" stroke="none"/>`;
    if (l >= 5) s += fahne(0, -38, 14) + `<path d="M${-r - 6},4q4,-4 8,0M${r - 2},6q4,-4 8,0" stroke="${F.blatt}" stroke-width="2"/>`;
    return s;
  },
  lagerhaus(l) {
    let s = schatten(30);
    const stein = l >= 4;
    if (l >= 3) s += haus(-24, -6, 22, 14, 14, stein ? F.stein : F.holz, stein ? F.steinS : F.holzS, F.rot, F.rotS, 9);
    s += haus(0, 0, l >= 2 ? 30 : 24, l >= 4 ? 20 : 15, 18, stein ? F.stein : F.holz, stein ? F.steinS : F.holzS, l >= 4 ? F.schiefer : F.rot, l >= 4 ? F.schieferS : F.rotS, 12);
    s += `<rect x="-7" y="-12" width="14" height="12" fill="${F.balken}"/><path d="M-7,-12L7,0M7,-12L-7,0" stroke="${F.holzH}" stroke-width="1.2"/>`;
    s += kiste(20, 10) + kiste(28, 12, 7);
    if (l >= 2) s += fass(-18, 12) + fass(-9, 14);
    if (l >= 3) s += kiste(24, 3, 7);
    if (l >= 5) s += `<path d="M30,10V-44L48,-44" stroke-width="2.4" fill="none"/><path d="M30,-30L44,-44" stroke-width="1.4"/><path d="M46,-44V-26" stroke-width="1"/>${kiste(46, -20, 6)}` + fahne(0, -32, 14);
    return s;
  }
};

// Gerüst über einer Baustelle mit Fortschritt
function geruest(f) {
  return `<g stroke="${F.balken}" stroke-width="2" fill="none" opacity=".95"><path d="M-20,2V-34M20,2V-34M-2,2V-40M-22,-12H22M-22,-26H22M-20,2L-2,-26M20,2L-2,-26"/></g>` +
    `<rect x="-20" y="-50" width="40" height="6" rx="3" fill="#00000055" stroke="none"/><rect x="-20" y="-50" width="${40 * Math.max(0, Math.min(1, f))}" height="6" rx="3" fill="#ffcf3f" stroke="none"/>`;
}

function platzMarke(typ, hell) {
  const f = hell ? '#ffcf3f99' : '#ffffff66', r = hell ? '#b8432c' : F.st;
  return `<ellipse cx="0" cy="0" rx="20" ry="10" fill="${f}" stroke="${r}" stroke-dasharray="4 3" stroke-width="1.8"/><path d="M-5,0H5M0,-5V5" stroke="${r}" stroke-width="2"/>`;
}

// ---------- Landschaft ----------
function landschaft() {
  let s = `<rect x="-400" y="-400" width="1400" height="1600" fill="${F.gras2}"/>`;
  s += `<ellipse cx="300" cy="460" rx="270" ry="300" fill="${F.gras}"/><ellipse cx="290" cy="470" rx="170" ry="190" fill="${F.gras3}" opacity=".45"/>`;
  // Hang oben rechts
  s += `<path d="M360,120C420,90 520,110 600,180L640,420C590,400 540,380 470,390C430,330 400,260 360,120Z" fill="#b9b08f"/><path d="M380,150C430,130 500,150 560,200L590,360C550,350 510,345 475,350C450,290 420,230 380,150Z" fill="#cdc4a3"/>`;
  // Fluss
  s += `<path d="M640,-60C560,120 620,260 560,420S600,640 520,800L560,1000" fill="none" stroke="${F.wasser}" stroke-width="46"/><path d="M640,-60C560,120 620,260 560,420S600,640 520,800L560,1000" fill="none" stroke="${F.wasser2}" stroke-width="10" opacity=".5"/>`;
  // Wege
  s += `<path d="M300,440C330,500 360,520 405,510M300,440C260,500 230,560 210,640M300,440C320,520 320,560 310,590M300,440C280,390 260,370 250,360M300,440C320,400 340,370 360,350M300,440C250,450 200,460 150,470M-40,900C80,760 200,700 300,640" fill="none" stroke="${F.weg}" stroke-width="10" stroke-linecap="round"/>`;
  return s;
}
// Wald und Deko, nach Höhe sortiert zum Mischen mit Gebäuden
function deko() {
  const d = [];
  const tannen = [[40, 160], [80, 120], [130, 90], [190, 80], [250, 70], [300, 90], [60, 230], [100, 200], [30, 300], [70, 380], [40, 450], [60, 540], [20, 620], [80, 700], [130, 760], [190, 180], [150, 180], [240, 160], [30, 760], [340, 70]];
  tannen.forEach(([x, y], i) => d.push([y, tanne(x, y, 1.1 + (i % 3) * .15)]));
  [[110, 280], [175, 410], [80, 600], [260, 720], [420, 760], [350, 760], [470, 450], [540, 520], [255, 180]].forEach(([x, y], i) => d.push([y, baum(x, y, 1 + (i % 2) * .2)]));
  [[455, 200], [535, 260], [390, 180], [560, 330]].forEach(([x, y]) => d.push([y, fels(x, y, 1.2)]));
  return d;
}

const GRAFIK = { F, G, geruest, platzMarke, landschaft, deko, haus, baum };
root.GRAFIK = GRAFIK;
})(this);
