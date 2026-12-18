// Burgwerk – Bedienung, Karte, Speichern. Ändert Spielwerte nur über SPIEL.*
{
const D = DATEN, S = SPIEL, Gr = GRAFIK, F = Gr.F;
const TEMPO = window.BW_TEMPO || 1;
const LS = 'burgwerk-spielstand';
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const zahl = n => Math.floor(n).toLocaleString('de-DE');
const dauer = s => { s = Math.ceil(s); if (s < 60) return s + ' s'; const m = Math.floor(s / 60); if (m < 60) return m + ' min' + (s % 60 && m < 10 ? ' ' + (s % 60) + ' s' : ''); const h = Math.floor(m / 60); return h + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : ''); };

let s;                       // Spielstand
let ui = { reiter: 'karte', platz: null, setzen: null, kat: 'alle', auswahl: null };
let geaendert = true;

// ---------- Symbole ----------
const ICO = {
  gold: '<circle cx="9" cy="9" r="7" fill="#ffcf3f" stroke="#4a3020" stroke-width="1.6"/><path d="M9 5v8" stroke="#b8862a" stroke-width="1.6"/>',
  holz: '<rect x="1.5" y="5.5" width="15" height="7" rx="3.5" fill="#b07a46" stroke="#4a3020" stroke-width="1.6"/><ellipse cx="14" cy="9" rx="2" ry="2.6" fill="#e7c38a" stroke="#4a3020" stroke-width="1"/>',
  stein: '<path d="M2 14l2-7 5-4 6 4 1 7z" fill="#c2bdb3" stroke="#4a3020" stroke-width="1.6" stroke-linejoin="round"/>',
  fleisch: '<path d="M4 11c-2-4 1-8 5-8s7 3 6 7-6 6-9 3z" fill="#d46a5a" stroke="#4a3020" stroke-width="1.6"/><path d="M5 12l-3 3" stroke="#4a3020" stroke-width="2.2" stroke-linecap="round"/><circle cx="9" cy="8" r="1.6" fill="#f6d1c4"/>',
  leute: '<circle cx="9" cy="5.5" r="3.2" fill="#f2c9a0" stroke="#4a3020" stroke-width="1.6"/><path d="M3 17c0-4.5 2.5-7 6-7s6 2.5 6 7z" fill="#5c6f8f" stroke="#4a3020" stroke-width="1.6"/>',
  froh: '<circle cx="9" cy="9" r="7" fill="#9fdc6a" stroke="#4a3020" stroke-width="1.6"/><circle cx="6.5" cy="7.5" r="1" fill="#4a3020"/><circle cx="11.5" cy="7.5" r="1" fill="#4a3020"/><path d="M5.5 10.5q3.5 3.5 7 0" fill="none" stroke="#4a3020" stroke-width="1.6"/>',
  mies: '<circle cx="9" cy="9" r="7" fill="#f0b45a" stroke="#4a3020" stroke-width="1.6"/><circle cx="6.5" cy="7.5" r="1" fill="#4a3020"/><circle cx="11.5" cy="7.5" r="1" fill="#4a3020"/><path d="M5.5 12.5q3.5 -2.5 7 0" fill="none" stroke="#4a3020" stroke-width="1.6"/>',
  uhr: '<circle cx="9" cy="9" r="7" fill="#fff" stroke="#4a3020" stroke-width="1.6"/><path d="M9 5v4l3 2" fill="none" stroke="#4a3020" stroke-width="1.6"/>'
};
const ico = k => `<svg class="ico" viewBox="0 0 18 18">${ICO[k]}</svg>`;
const NAV = [
  ['karte', 'Karte', '<path d="M2 5l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="#9ccf6a" stroke="#4a3020" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 3v14M14 5v14" stroke="#4a3020" stroke-width="1.2"/>'],
  ['bauen', 'Bauen', '<path d="M3 19l9-9" stroke="#7a5130" stroke-width="3" stroke-linecap="round"/><path d="M9 4l7-1 3 3-1 3-4-1-3 3-3-3 3-3z" fill="#8f8a80" stroke="#4a3020" stroke-width="1.6" stroke-linejoin="round"/>'],
  ['lager', 'Lager', '<rect x="3" y="8" width="16" height="11" fill="#d39a5e" stroke="#4a3020" stroke-width="1.6"/><path d="M2 9l9-6 9 6" fill="#d4553b" stroke="#4a3020" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 19v-6h6v6" fill="none" stroke="#4a3020" stroke-width="1.4"/>'],
  ['krone', 'Krone', '<path d="M3 17l-1-10 5 4 4-7 4 7 5-4-1 10z" fill="#ffcf3f" stroke="#4a3020" stroke-width="1.6" stroke-linejoin="round"/>'],
  ['reich', 'Reich', '<path d="M5 20V3" stroke="#4a3020" stroke-width="2"/><path d="M5 4h12l-3 4 3 4H5z" fill="#d4553b" stroke="#4a3020" stroke-width="1.6" stroke-linejoin="round"/>']
];

// ---------- Karte: Ansicht, Ziehen, Zoomen ----------
const svg = $('karte'), welt = $('welt');
let ansicht = { x: 80, y: 200, w: 440 };
function ansichtSetzen() {
  const r = svg.getBoundingClientRect(), h = ansicht.w * r.height / Math.max(1, r.width);
  ansicht.w = Math.max(220, Math.min(760, ansicht.w));
  ansicht.x = Math.max(-120, Math.min(720 - ansicht.w, ansicht.x));
  ansicht.y = Math.max(-60, Math.min(900 - h, ansicht.y));
  svg.setAttribute('viewBox', `${ansicht.x} ${ansicht.y} ${ansicht.w} ${h}`);
}
const zeiger = new Map(); let start = null, bewegt = false;
svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); zeiger.set(e.pointerId, { x: e.clientX, y: e.clientY }); bewegt = false; start = { ans: { ...ansicht }, p: [...zeiger.values()].map(p => ({ ...p })) }; });
svg.addEventListener('pointermove', e => {
  if (!zeiger.has(e.pointerId)) return;
  zeiger.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const r = svg.getBoundingClientRect(), k = start.ans.w / r.width, p = [...zeiger.values()];
  if (p.length === 1 && start.p.length === 1) {
    const dx = p[0].x - start.p[0].x, dy = p[0].y - start.p[0].y;
    if (Math.hypot(dx, dy) > 8) bewegt = true;
    if (bewegt) { ansicht.x = start.ans.x - dx * k; ansicht.y = start.ans.y - dy * k; ansichtSetzen(); }
  } else if (p.length >= 2 && start.p.length >= 2) {
    bewegt = true;
    const d0 = Math.hypot(start.p[0].x - start.p[1].x, start.p[0].y - start.p[1].y), d1 = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
    const m0 = { x: (start.p[0].x + start.p[1].x) / 2 - r.left, y: (start.p[0].y + start.p[1].y) / 2 - r.top };
    const m1 = { x: (p[0].x + p[1].x) / 2 - r.left, y: (p[0].y + p[1].y) / 2 - r.top };
    const wx = start.ans.x + m0.x * k, wy = start.ans.y + m0.y * k;
    ansicht.w = start.ans.w * d0 / Math.max(10, d1);
    const k2 = Math.max(220, Math.min(760, ansicht.w)) / r.width;
    ansicht.x = wx - m1.x * k2; ansicht.y = wy - m1.y * k2; ansichtSetzen();
  }
});
const loslassen = e => {
  if (!zeiger.has(e.pointerId)) return;
  zeiger.delete(e.pointerId);
  if (!bewegt && zeiger.size === 0 && e.type === 'pointerup') {
    const el = document.elementFromPoint(e.clientX, e.clientY), g = el && el.closest('[data-p]');
    tippen(g ? g.dataset.p : null);
  }
  start = { ans: { ...ansicht }, p: [...zeiger.values()].map(p => ({ ...p })) };
};
svg.addEventListener('pointerup', loslassen); svg.addEventListener('pointercancel', loslassen);
svg.addEventListener('wheel', e => { e.preventDefault(); const f = e.deltaY > 0 ? 1.1 : 0.9, r = svg.getBoundingClientRect(), k = ansicht.w / r.width; const wx = ansicht.x + (e.clientX - r.left) * k, wy = ansicht.y + (e.clientY - r.top) * k; ansicht.w *= f; const k2 = Math.max(220, Math.min(760, ansicht.w)) / r.width; ansicht.x = wx - (e.clientX - r.left) * k2; ansicht.y = wy - (e.clientY - r.top) * k2; ansichtSetzen(); }, { passive: false });
new ResizeObserver(ansichtSetzen).observe(svg);

function karteZeichnen() {
  const teile = Gr.deko();
  const strich = `stroke="${F.st}" stroke-width="1.6" stroke-linejoin="round"`;
  for (const pl of D.PLAETZE) {
    const p = s.plaetze[pl.id];
    let inner = '';
    const gewaehlt = ui.auswahl === pl.id;
    if (gewaehlt) inner += `<ellipse cx="0" cy="2" rx="32" ry="14" fill="#ffcf3f88" stroke="#b8432c" stroke-width="2"/>`;
    if (p) {
      const lvl = p.bau ? (p.lvl || 0) : p.lvl;
      inner += `<g transform="scale(1.7)">` + (lvl > 0 ? Gr.G[p.b](lvl) : '') + (p.bau ? Gr.geruest(1 - p.bau.rest / Math.max(1, p.bau.gesamt)) : '') + `</g>`;
      if (p.pause) inner += `<g transform="translate(22,-58)"><circle r="10" fill="#fff" stroke="${F.st}" stroke-width="2"/><path d="M-3,-5V5M3,-5V5" stroke="${F.st}" stroke-width="2.6"/></g>`;
    } else if (pl.ab) {
      inner += `<g opacity=".6"><ellipse rx="20" ry="10" fill="#ffffff44" stroke="${F.st}" stroke-dasharray="3 3"/><path d="M-4,-2v-3a4,4 0 0 1 8,0v3M-6,-2h12v8h-12z" fill="#fff" stroke="${F.st}" stroke-width="1.4"/></g>`;
    } else {
      const passt = ui.setzen ? D.GEBAEUDE[ui.setzen].platz === pl.typ : false;
      inner += `<g class="${passt ? 'puls' : ''}" opacity="${ui.setzen && !passt ? .35 : 1}">${Gr.platzMarke(pl.typ, passt)}</g>`;
    }
    inner += `<circle r="30" cy="-12" fill="transparent" stroke="none"/>`;
    teile.push([pl.y, `<g class="platz" data-p="${pl.id}" transform="translate(${pl.x},${pl.y})" ${strich}>${inner}</g>`]);
  }
  teile.sort((a, b) => a[0] - b[0]);
  welt.innerHTML = Gr.landschaft() + `<g ${strich}>` + teile.map(t => t[1]).join('') + '</g>';
}

// ---------- Tippen auf die Karte ----------
function tippen(id) {
  if (!id) { if (ui.setzen) return; if (ui.reiter === 'info') schliessen(); return; }
  const pl = S.platz(id), p = s.plaetze[id];
  if (ui.setzen) {
    if (p || D.GEBAEUDE[ui.setzen].platz !== pl.typ) return toast('Dieses Gebäude passt hier nicht');
    const f = S.bauen(s, id, ui.setzen);
    if (f) return toast(f);
    toast(D.GEBAEUDE[ui.setzen].name + ' wird gebaut'); ui.setzen = null; hinweis(); allesNeu(); return;
  }
  if (p) { ui.auswahl = id; oeffnen('info'); return; }
  if (pl.ab) return toast(D.PLATZNAME[pl.typ] + ': ab Rang ' + pl.ab);
  ui.platz = id; oeffnen('bauen');
}

// ---------- Leisten ----------
function hudZeichnen() {
  const r = S.raten(s), cap = S.lagerPlatz(s);
  const w = k => `<span class="chip${s.waren[k] >= cap ? ' voll' : ''}">${ico(k)}${zahl(s.waren[k])}</span>`;
  $('hud').innerHTML = `<span class="chip">${ico('gold')}${zahl(s.gold)}</span>${w('holz')}${w('stein')}${w('fleisch')}<span class="chip">${ico('leute')}${r.ew}</span><span class="chip">${ico(s.zufrieden >= .6 ? 'froh' : 'mies')}${Math.round(s.zufrieden * 100)} %</span>`;
}
function leisteZeichnen() {
  const an = ui.reiter === 'info' ? 'karte' : ui.reiter;
  $('leiste').innerHTML = NAV.map(([id, n, i]) => `<button data-r="${id}" class="${an === id ? 'an' : ''}" aria-label="${n}"><i><svg viewBox="0 0 22 22">${i}</svg></i>${n}</button>`).join('');
  document.documentElement.style.setProperty('--leiste', $('leiste').offsetHeight + 'px');
}
$('leiste').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; const r = b.dataset.r; if (r === 'karte' || r === ui.reiter) schliessen(); else { ui.platz = null; oeffnen(r); } });

// ---------- Blatt (Bauen, Krone, Reich) und geteiltes Feld (Lager, Info) ----------
function zentrieren(x, y) { const r = svg.getBoundingClientRect(), h = ansicht.w * r.height / Math.max(1, r.width); ansicht.x = x - ansicht.w / 2; ansicht.y = y - h / 2; ansichtSetzen(); }
function oeffnen(r) { ui.reiter = r; ui.setzen = null; if (r !== 'info') ui.auswahl = null; hinweis(); allesNeu(); if (r === 'info') { const pl = S.platz(ui.auswahl); zentrieren(pl.x, pl.y - 25); } }
function schliessen() { ui.reiter = 'karte'; ui.platz = null; ui.auswahl = null; allesNeu(); }
$('blattZu').onclick = schliessen; $('teilZu').onclick = schliessen;

function kostenHtml(k) {
  const teile = Object.entries(k).filter(([, v]) => v > 0);
  if (!teile.length) return '<span>kostenlos</span>';
  return teile.map(([r, v]) => { const hat = r === 'gold' ? s.gold : s.waren[r]; return `<span class="${hat < v ? 'fehlt' : ''}">${ico(r)}${zahl(v)}</span>`; }).join('');
}
function bild(b, lvl = 1) { return `<svg viewBox="-34 -46 68 56"><g stroke="${F.st}" stroke-width="1.6" stroke-linejoin="round">${Gr.G[b](lvl)}</g></svg>`; }

function bauenHtml() {
  const pl = ui.platz ? S.platz(ui.platz) : null;
  const kats = [['alle', 'Alle'], ['rohstoffe', 'Rohstoffe'], ['nahrung', 'Nahrung'], ['wohnen', 'Wohnen'], ['dienste', 'Dienste']];
  let h = pl ? `<p class="text">${esc(D.PLATZNAME[pl.typ])}: Diese Gebäude passen hierher.</p>` : `<div class="kats">${kats.map(([k, n]) => `<button data-k="${k}" class="${ui.kat === k ? 'an' : ''}">${n}</button>`).join('')}</div>`;
  const liste = Object.entries(D.GEBAEUDE).filter(([, g]) => !g.fest && (pl ? g.platz === pl.typ : ui.kat === 'alle' || g.kat === ui.kat));
  h += '<div class="karten">';
  for (const [b, g] of liste) {
    const k = S.kosten(b, 1), ok = S.bezahlbar(s, k);
    h += `<button class="karte${ok ? '' : ' zu-teuer'}" data-b="${b}">${bild(b)}${esc(g.name)}<small class="kosten" style="justify-content:center">${kostenHtml(k)}</small><small>${ico('uhr')} ${dauer(S.bauzeit(b, 1))}</small></button>`;
  }
  if (!pl) for (const g of D.GESPERRT.filter(g => ui.kat === 'alle' || g.kat === ui.kat)) h += `<div class="karte gesperrt"><svg viewBox="-34 -46 68 56"><path d="M-8,-14v-6a8,8 0 0 1 16,0v6M-12,-14h24v18h-24z" fill="#fff" stroke="${F.st}" stroke-width="2"/></svg>${esc(g.name)}<small>ab ${esc(g.ab)}</small></div>`;
  h += '</div>';
  if (!liste.length) h += '<p class="leer">Hier passt im Moment nichts.</p>';
  return h;
}
$('blattInhalt').addEventListener('click', e => {
  const k = e.target.closest('[data-k]'); if (k) { ui.kat = k.dataset.k; blattZeichnen(); return; }
  const c = e.target.closest('[data-b]'); if (!c) return;
  const b = c.dataset.b;
  if (!S.bezahlbar(s, S.kosten(b, 1))) return toast('Zu wenig Rohstoffe');
  if (ui.platz) { const f = S.bauen(s, ui.platz, b); if (f) return toast(f); toast(D.GEBAEUDE[b].name + ' wird gebaut'); schliessen(); return; }
  const freie = D.PLAETZE.filter(p => p.typ === D.GEBAEUDE[b].platz && !p.ab && !s.plaetze[p.id]);
  if (!freie.length) return toast('Kein ' + D.PLATZNAME[D.GEBAEUDE[b].platz] + ' frei');
  ui.reiter = 'karte'; ui.setzen = b; hinweis(); allesNeu();
});
function hinweis() {
  const el = $('hinweis');
  if (!ui.setzen) { el.hidden = true; return; }
  el.hidden = false; el.innerHTML = `<span>Wähle einen Platz für: ${esc(D.GEBAEUDE[ui.setzen].name)}</span><button id="abbruch">Abbrechen</button>`;
  $('abbruch').onclick = () => { ui.setzen = null; hinweis(); allesNeu(); };
}

function kroneHtml() {
  const z = S.auftrag(s);
  let h = `<div class="werte"><div class="wert"><span>Rang</span><b>${esc(D.RANG.name)}</b></div><div class="wert"><span>Dein Titel</span><b>${esc(D.RANG.titel)}</b></div></div>`;
  h += `<h3>Auftrag der Krone: ${esc(D.AUFTRAG.name)}</h3>`;
  for (const x of z) h += `<div class="ziel"><span>${esc(x.text)}</span><span class="${x.ok ? 'ok' : ''}">${zahl(Math.min(x.wert, x.ziel))} / ${x.ziel}${x.ok ? ' ✓' : ''}</span><div class="balken"><i style="width:${Math.min(100, x.wert / x.ziel * 100)}%"></i></div></div>`;
  h += s.auftragFertig ? `<p class="text ok">Auftrag erfüllt! Der Aufstieg zum Dorf mit neuen Gebäuden kommt in Phase 2.</p>` : `<p class="text">Erfülle alle Ziele, dann steigt dein Weiler zum Dorf auf.</p>`;
  h += `<h3>Wünsche deiner Siedler</h3>`;
  const e = s.erfuellung || { fleisch: 1, wasser: 1 };
  for (const w of D.WUENSCHE) { const v = e[w.id]; h += `<div class="zeile"><span>${esc(w.name)}</span><div class="balken"><i class="${v < .6 ? 'rot' : ''}" style="width:${v * 100}%"></i></div><span>${Math.round(v * 100)} %</span></div>`; }
  return h;
}
function reichHtml() { return `<p class="text">Ab dem Rang <b>Stadt</b> gründest du hier Tochterstädte wie ein Fischerdorf oder eine Bergstadt und legst Handelsrouten an.</p><p class="text">Dein Weiler hat noch einen weiten Weg vor sich.</p>`; }

function lagerHtml() {
  const r = S.raten(s), cap = S.lagerPlatz(s);
  let h = '';
  for (const w in D.WAREN) {
    const netto = r.prod[w] - (r.verbrauch[w] || 0);
    h += `<div class="zeile"><span style="display:flex;gap:4px;align-items:center">${ico(w)}${esc(D.WAREN[w].name)}</span><div class="balken"><i class="${netto < 0 ? 'rot' : ''}" style="width:${s.waren[w] / cap * 100}%"></i></div><span>${zahl(s.waren[w])} · ${netto >= 0 ? '+' : '−'}${Math.abs(netto).toFixed(1).replace('.', ',')}/min</span></div>`;
  }
  h += `<p class="text">Platz pro Ware: ${zahl(cap)}. Mehr Platz gibt es durch Ausbau des Lagerhauses.</p>`;
  const arbeitend = Object.values(r.arbeit).reduce((a, x) => a + x.hat, 0);
  h += `<div class="werte"><div class="wert"><span>Einwohner</span><b>${r.ew}</b></div><div class="wert"><span>Arbeiten</span><b>${arbeitend}</b></div><div class="wert"><span>Ohne Arbeit</span><b>${r.frei}</b></div><div class="wert"><span>Steuern</span><b>+${S.steuer(s, r.ew).toFixed(1).replace('.', ',')}</b><span>Gold pro Minute</span></div></div>`;
  const fehlt = Object.values(r.arbeit).reduce((a, x) => a + x.bedarf - x.hat, 0);
  if (fehlt > 0) h += `<p class="text" style="color:#b8432c">Es fehlen ${fehlt} Arbeiter. Baue oder vergrößere Hütten, oder pausiere einen Betrieb.</p>`;
  if (r.prod.fleisch < r.verbrauch.fleisch) h += `<p class="text" style="color:#b8432c">Es wird mehr Fleisch gegessen als gejagt.</p>`;
  return h;
}
function infoHtml() {
  const id = ui.auswahl, p = s.plaetze[id]; if (!p) return '';
  const g = D.GEBAEUDE[p.b], r = S.raten(s);
  let h = `<div style="display:flex;gap:10px;align-items:center"><div style="width:84px;flex:none">${bild(p.b, Math.max(1, p.lvl))}</div><p class="text">${esc(g.text || '')}</p></div><div class="werte">`;
  if (p.lvl > 0) h += `<div class="wert"><span>Stufe</span><b>${p.lvl} / ${g.fest && !g.kosten ? 1 : 5}</b></div>`;
  if (g.arbeiter && p.lvl > 0) { const a = r.arbeit[id] || { hat: 0, bedarf: 0 }; h += `<div class="wert"><span>Arbeiter</span><b>${a.hat} / ${a.bedarf}</b></div><div class="wert"><span>${esc(D.WAREN[g.ware].name)}</span><b>+${(r.proBetrieb[id] || 0).toFixed(1).replace('.', ',')}</b><span>pro Minute</span></div>`; }
  if (g.einwohner && p.lvl > 0) h += `<div class="wert"><span>Bewohner</span><b>${g.einwohner[p.lvl - 1]}</b></div>`;
  if (g.wasser && p.lvl > 0) h += `<div class="wert"><span>Versorgt</span><b>${g.wasser[p.lvl - 1]}</b><span>Einwohner</span></div>`;
  if (g.platzLager) h += `<div class="wert"><span>Platz pro Ware</span><b>${zahl(g.platzLager[p.lvl - 1])}</b></div>`;
  h += '</div>';
  if (p.bau) {
    h += `<h3>${p.lvl ? 'Ausbau auf Stufe ' + p.bau.ziel : 'Wird gebaut'}</h3><div class="zeile" style="grid-template-columns:1fr auto"><div class="balken"><i style="width:${(1 - p.bau.rest / Math.max(1, p.bau.gesamt)) * 100}%"></i></div><span>noch ${dauer(p.bau.rest)}</span></div>`;
  } else if (g.kosten && p.lvl < 5) {
    const k = S.kosten(p.b, p.lvl + 1), f = S.kannAusbauen(s, id);
    h += `<h3>Ausbau auf Stufe ${p.lvl + 1}</h3><div class="kosten">${kostenHtml(k)}<span>${ico('uhr')}${dauer(S.bauzeit(p.b, p.lvl + 1))}</span></div>`;
    h += `<button class="knopf" data-a="ausbau" ${f ? 'disabled' : ''}>${f ? esc(f) : 'Ausbauen'}</button>`;
  } else if (g.kosten) h += `<p class="text ok">Höchste Stufe erreicht.</p>`;
  if (g.arbeiter && p.lvl > 0) h += `<button class="knopf zweit" data-a="pause">${p.pause ? 'Weiterarbeiten lassen' : 'Pausieren (Arbeiter gehen woanders hin)'}</button>`;
  return h;
}
$('teilInhalt').addEventListener('click', e => {
  const a = e.target.closest('[data-a]'); if (!a) return;
  if (a.dataset.a === 'ausbau') { const f = S.ausbauen(s, ui.auswahl); toast(f || 'Ausbau gestartet'); }
  if (a.dataset.a === 'pause') { S.pause(s, ui.auswahl); toast(s.plaetze[ui.auswahl].pause ? 'Betrieb pausiert' : 'Betrieb arbeitet wieder'); }
  allesNeu();
});

function blattZeichnen() {
  const r = ui.reiter, blatt = ['bauen', 'krone', 'reich'].includes(r), teil = ['lager', 'info'].includes(r);
  $('blatt').hidden = !blatt; $('teil').hidden = !teil;
  document.body.classList.toggle('geteilt', teil);
  if (blatt) {
    $('blattTitel').textContent = r === 'bauen' ? 'Bauen' : r === 'krone' ? 'Krone' : 'Reich';
    $('blattInhalt').innerHTML = r === 'bauen' ? bauenHtml() : r === 'krone' ? kroneHtml() : reichHtml();
  }
  if (teil) {
    const p = s.plaetze[ui.auswahl];
    $('teilTitel').textContent = r === 'lager' ? 'Lager' : D.GEBAEUDE[p.b].name;
    const scroll = $('teilInhalt').scrollTop;
    $('teilInhalt').innerHTML = r === 'lager' ? lagerHtml() : infoHtml();
    $('teilInhalt').scrollTop = scroll;
  }
}
function allesNeu() { geaendert = true; hudZeichnen(); leisteZeichnen(); blattZeichnen(); karteZeichnen(); ansichtSetzen(); }

// ---------- Meldungen ----------
let toastZeit;
function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('zeigen'); clearTimeout(toastZeit); toastZeit = setTimeout(() => el.classList.remove('zeigen'), 2200); }
function dialog(titel, html) { $('dlgTitel').textContent = titel; $('dlgText').innerHTML = html; $('dialog').hidden = false; }
$('dlgOk').onclick = () => { $('dialog').hidden = true; };
function willkommen(z) {
  if (z.zeit < 60) return;
  const plus = Object.entries(z.plus).filter(([, v]) => Math.abs(v) >= 1).map(([k, v]) => `<span>${ico(k)}${v > 0 ? '+' : '−'}${zahl(Math.abs(v))}</span>`).join('');
  dialog('Willkommen zurück!', `<p>Du warst ${dauer(z.weg)} weg.${z.gekappt ? ` Deine Siedlung hat davon ${D.CFG.offlineMaxStunden} Stunden weitergearbeitet.` : ''}</p><div class="kosten">${plus || 'Nichts Neues.'}</div>`);
}

// ---------- Speichern: Handy-Browser sofort, Claude-Konto wenn verfügbar ----------
function lokalLaden() { try { return JSON.parse(localStorage.getItem(LS)); } catch (e) { return null; } }
function lokalSpeichern() { try { s.gespeichert = Date.now(); localStorage.setItem(LS, JSON.stringify(s)); } catch (e) { } }
let konto = null, kontoBereit = false, kontoZuletzt = 0;
async function kontoVerbinden() {
  try {
    const db = await window.claude?.use?.('db'), user = await window.claude?.use?.('user');
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const doc = db.doc('data/users/' + id + '/spielstand');
    const snap = await doc.get();
    konto = doc;
    if (snap.exists) {
      const d = snap.data(), daten = d && d.stand ? JSON.parse(d.stand) : null;
      if (daten && (daten.gespeichert || 0) > (s.gespeichert || 0) + 1000) {
        s = S.pruefen(daten, Date.now()); const z = S.aufholen(s, Date.now()); willkommen(z); allesNeu();
      }
      kontoBereit = true;
    } else if (!(snap.metadata && snap.metadata.fromCache)) kontoBereit = true;
  } catch (e) { }
}
async function kontoSpeichern() {
  if (!konto || !kontoBereit) return;
  try { lokalSpeichern(); await konto.set({ stand: JSON.stringify(s), gespeichert: s.gespeichert }); kontoZuletzt = Date.now(); } catch (e) { }
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { lokalSpeichern(); kontoSpeichern(); } else { const z = S.aufholen(s, Date.now()); willkommen(z); allesNeu(); } });

// ---------- Hauptschleife ----------
let letzte = Date.now(), takt = 0;
function schleife() {
  const jetzt = Date.now(), dt = Math.min(5, (jetzt - letzte) / 1000) * TEMPO;
  letzte = jetzt;
  const vorher = JSON.stringify(Object.values(s.plaetze).map(p => [p.lvl, !!p.bau]));
  S.vorspulen(s, dt, 5); s.t = jetzt;
  const nachher = JSON.stringify(Object.values(s.plaetze).map(p => [p.lvl, !!p.bau]));
  if (vorher !== nachher) { allesNeu(); if (ui.reiter === 'info') blattZeichnen(); }
  takt++;
  if (takt % 2 === 0) hudZeichnen();
  if (takt % 4 === 0) { if (Object.values(s.plaetze).some(p => p.bau)) karteZeichnen(); if (ui.reiter !== 'karte' && ui.reiter !== 'bauen') blattZeichnen(); if (ui.reiter === 'bauen') blattZeichnen(); }
  if (takt % 40 === 0) lokalSpeichern();
  if (takt % 120 === 0) kontoSpeichern();
}

function starten(hot) {
  s = S.pruefen(hot && hot.s ? hot.s : lokalLaden(), Date.now());
  const z = S.aufholen(s, Date.now());
  allesNeu(); zentrieren(300, 470);
  if (!hot || !hot.s) willkommen(z);
  if (!lokalLaden()) dialog('Willkommen in Burgwerk!', '<p>Du bist Bürgermeister einer frisch gegründeten Siedlung. Tippe auf einen freien Bauplatz <b>(+)</b> und baue zuerst einen <b>Holzfäller</b> am Wald.</p><p>Später versorgst du deine Siedler mit Fleisch und Wasser, damit sie zufrieden sind und Steuern zahlen.</p>');
  lokalSpeichern();
  setInterval(schleife, 250);
  kontoVerbinden();
  window.claude?.hot?.snapshot?.(() => ({ s }));
}
window.BW = { get s() { return s; }, ui, allesNeu, tippen };
window.claude?.hot?.ready ? window.claude.hot.ready(starten) : starten(window.claude?.hot?.data ?? null);
}
