# Burgwerk

Mittelalterliches Aufbauspiel fürs Handy (Browser, hochkant, Antippen). Plan: `PLAN.md`.

## Aufbau

- `index.html`, `css/spiel.css`: Seite und Aussehen
- `js/daten.js`: **alle Spielwerte** (Kosten, Bauzeiten, Produktion, Bauplätze, Auftrag)
- `js/spiel.js`: Spiellogik ohne Anzeige (läuft auch in Node)
- `js/grafik.js`: Bilderbuch-Grafik, jedes Gebäude in 5 Stufen; ändert keine Spielwerte
- `js/ui.js`: Karte (Ziehen, Zoomen mit zwei Fingern), Leisten, Menüs, Speichern

## Prüfen

- `node tools/test.js`: Selbsttest der Logik, muss „Selbsttest OK“ zeigen
- `node tools/balance.js [Minuten]`: Bot spielt Phase 1, misst die Zeit bis zum Auftrag

## Speichern

Automatisch im Handy-Browser und, auf claude.ai, im Claude-Konto. Offline läuft die Siedlung bis zu 8 Stunden weiter.

## Stand

Phase 1 „Weiler“: Rathaus, Lagerhaus, Holzhütte, Holzfäller, Steinbruch, Jägerhütte, Brunnen, je 5 Stufen; Zufriedenheit aus Fleisch und Wasser; Steuern; Arbeiter mit Pause; erster Auftrag der Krone.
