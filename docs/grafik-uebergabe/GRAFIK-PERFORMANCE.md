# Grafikperformance

Stand: Commit `91e678a`, Burgkarte, 1 gegen 1, Grafikstufe „Hoch“.

## 1. Was gemessen wurde und was unbekannt ist

**Wichtig:** Es wurde keine Partie gespielt. Alle Zahlen stammen aus **gestellten Standbildern** in einer Kopie des Projekts. Gezeichnet hat ein Rechner **ohne Grafikkarte**. Mengen wie Zeichenaufrufe, Dreiecke und Speicher hängen nicht von der Geschwindigkeit des Rechners ab und sind verwertbar. Bildraten und Zeiten wären es nicht und stehen deshalb nicht hier.

| Wert | Stand |
|---|---|
| Bilder pro Sekunde (FPS) | **unbekannt** |
| Zeit je Bild (Durchschnitt, Ausreißer) | **unbekannt** |
| Auslastung der Grafikkarte | **unbekannt** |
| Auslastung des Prozessors im echten Spiel | **unbekannt** |
| Höchste Zahl gleichzeitig sichtbarer Monster in einer Partie | **unbekannt** |
| Werte in 2 gegen 2 und 4 gegen 4 | **unbekannt**, bis auf das Standbild 19e |
| Grafikkarte und Prozessor des Zielrechners | **nicht dokumentiert** |
| Zeichenaufrufe, Dreiecke, Objekte, Speicher | gemessen, siehe unten |

Im Spiel lässt sich die Bildrate unter Optionen → Anzeige einblenden.

## 2. Messwerte ohne Monster

Projektordner im Zustand „nie im Editor importiert“ (siehe 4.1). Das betrifft nur den Texturspeicher, nicht Zeichenaufrufe und Dreiecke.

Werte je Bild bei 2560×1440. „Schatten“ ist der zusätzliche Durchgang, in dem dieselbe Welt für die Schattenkarten noch einmal gezeichnet wird.

| Ansicht | Zeichenaufrufe sichtbar | Zeichenaufrufe Schatten | Dreiecke sichtbar | Dreiecke Schatten |
|---|---|---|---|---|
| Burghof (04a) | 520 | 2.315 | 3,3 Mio. | 6,9 Mio. |
| Start am Tor (03a) | 373 | 2.452 | 3,0 Mio. | 5,9 Mio. |
| Stadt (03b) | 343 | 2.113 | 2,5 Mio. | 4,9 Mio. |
| Felder (03c) | 160 | 905 | 4,3 Mio. | 3,9 Mio. |
| Waldrand, Monster-Eingang (04e) | 75 | 337 | 4,3 Mio. | 9,8 Mio. |

Die Oberfläche kommt mit rund 190–200 Zeichenaufrufen dazu, bei offenem Shop sind es 742, weil jedes Symbol aus vielen Einzelflächen gezeichnet wird. Fertige Symbolbilder würden das stark senken.

**Lesart:** Schon ohne ein einziges Monster zeichnet das Spiel 7 bis 14 Millionen Dreiecke je Bild. Der **Schattendurchgang ist teurer als das sichtbare Bild**. Eine leere Karte sollte bei dieser Kameraperspektive eher bei 1 bis 2 Millionen liegen (Erfahrungswert, keine Messung).

### Speicher
| | Wert |
|---|---|
| Texturspeicher bei 2560×1440 | **1.746 MB** |
| davon Bildpuffer (Unterschied zu 640×360) | ca. 390 MB |
| Texturen allein (gemessen bei 640×360) | ca. 1.356 MB |
| Geometrie und Puffer | 77 MB |
| Grafikspeicher gesamt bei 2560×1440 | **1.835 MB** |

### Bestand in der Szene
| | Anzahl |
|---|---|
| Knoten | ca. 1.920 |
| Einzelne 3D-Objekte (`MeshInstance3D`) | 790 |
| MultiMesh-Gruppen / Instanzen | 68 / 8.031 |
| Skelette, laufende Animationen | 41 / 41 (Bewohner, Tiere, Helden; laufen auch außerhalb des Bildes) |
| Punktlichter | 29, alle ohne Schatten |
| Partikelsysteme / aktive Partikel | 20 / ca. 270 |
| Sonne | 1, vier Schattenstufen bis 90 m |

## 3. Messwerte mit vielen Monstern (gestellt)

Spielkamera, 2560×1440, Karte „Burg“, Grafikstufe „Hoch“, Monster in fester Mischung (40 % Pilzling, 20 % Borkengolem, 20 % Dornspinne, 10 % Pestratte, 10 % Sumpftroll). Bilder: `16_0_monster` bis `16_200_monster`. Es sind gezählte Mengen aus Standbildern, **keine FPS**.

| Monster auf der Lane | Zeichenaufrufe Bild | Zeichenaufrufe Schatten | Dreiecke Bild (Mio.) | Dreiecke Schatten (Mio.) | Skelette | laufende Animationen |
|---|---|---|---|---|---|---|
| 0 | 342 | 1.948 | 4,5 | 4,4 | 41 | 41 |
| 25 | 535 | 2.318 | 4,6 | 4,5 | 66 | 66 |
| 50 | 706 | 2.676 | 4,6 | 4,5 | 91 | 91 |
| 100 | 1.033 | 3.390 | 4,6 | 4,6 | 141 | 141 |
| 200 | 1.682 | 4.815 | 4,7 | 4,9 | 241 | 241 |

**Was das bedeutet**
- **Mit der Monsterzahl wachsen die Zeichenaufrufe, nicht die Dreiecke.** Von 0 auf 200 Monster steigen die Aufrufe von 2.290 auf 6.497 (fast das Dreifache), die Dreiecke nur um 7 %. Das macht die Aufrufe zum ersten Verdächtigen. Ob sie auf dem echten PC wirklich bremsen, muss eine FPS-Messung zeigen.
- **Jedes Monster kostet rund 21 Zeichenaufrufe:** knapp 7 im Bild und gut 14 für Schatten. Ursache sind 5 bis 9 Materialflächen je Modell, zwei Balkenflächen und mehrere Schattenstufen.
- **Folge für neue Monster:** Ein Modell mit doppelt so vielen Dreiecken, aber nur einem Material käme mit deutlich weniger Zeichenaufrufen aus als die heutigen. Die Regel „ein Material je Monster“ ist wichtiger als wenige Dreiecke.
- Speicher: praktisch gleich (+13 MB Puffer), da gleiche Monster ihr Modell teilen.
- Dazu kommen je Monster ein Skelett, eine laufende Animation und 11 Knoten. Was das an Rechenzeit kostet, ist **unbekannt**.
- Bei 200 Monstern liegen einige über dem oberen Bildrand. Die Werte im Bild sind daher eher etwas zu niedrig.
- Effekte, Geschosse und Schadenszahlen einer echten Schlacht sind **nicht** enthalten.

## 4. Die fünf größten Kostenstellen

### 4.1 Texturen werden mehrfach geladen
Jede `.gltf`-Datei lädt ihre eigene Kopie der gemeinsamen Texturen, **solange der Godot-Editor das Projekt nie importiert hat**. Direkt gezählt, beim Laden aller 136 Burg-Modelle genau so, wie das Spiel es tut:

| Zustand des Projektordners | Getrennte Texturen | Speicher (Bilddaten) |
|---|---|---|
| frisch, nie im Editor geöffnet (**so im Repository, so in allen Messungen hier**) | 661 | **1.113 MB** |
| einmal vom Editor importiert | 59 | **118 MB** |

Dazu kommen in beiden Fällen 32–52 MB je Heldentyp und Bewohnertyp, weil deren Texturen in der GLB stecken.

**So lässt sich der eigene Zustand prüfen:** Liegen im Ordner `godot/assets/burg/` Dateien mit der Endung `.import`? Wenn ja, gilt die untere Zeile. Im Repository sind keine enthalten, jeder neue Rechner startet also mit der oberen.

Auch nach dem Import fehlen Mipmaps und Kompression (Standardeinstellung des Imports ist „ohne Mipmaps, unkomprimiert“).

**Hebel:** gleiche Texturen im Ladecode nur einmal laden oder den Import samt Einstellungen fest ins Projekt aufnehmen. Das Aussehen bleibt gleich. Mit Kompression wären danach grob 30–50 MB möglich (Schätzung).

### 4.2 Schatten
Vier Schattenstufen zeichnen Gebäude und Pflanzen mehrfach. Pflanzen liegen als MultiMesh über die ganze Karte verteilt. Godot kann eine solche Gruppe nur ganz oder gar nicht weglassen, darum wird der gesamte Wald gezeichnet, auch wenn nur ein Baum im Bild ist.
**Hebel:** Pflanzengruppen in Abschnitte teilen, Kleinpflanzen ohne Schatten, zwei statt vier Stufen, Schattenweite anpassen.

### 4.3 Viele Materialflächen je Modell
Eine Häuserzeile hat 124 Materialflächen, ein Held 14–23, ein Monster 5–9. Jede Fläche ist ein eigener Zeichenaufruf, je Schattenstufe noch einmal.
**Hebel:** gleiche Materialien beim Blender-Export zusammenfassen, Monster auf ein Material mit Palettentextur bringen.

### 4.4 Keine Detailstufen
Ohne LOD hat jedes Modell in jeder Entfernung volle Details. Turm 82.664 und Häuserzeile 86.467 Dreiecke, obwohl man fast nur die Dächer sieht.
**Hebel:** LOD beim Laden erzeugen (`ImporterMesh.generate_lods()`) oder echter Godot-Import, dazu leichtere Gebäude.

### 4.5 Jedes Monster ist ein Einzelstück
Eigenes Skelett, eigene Animation, zwei Balkenflächen mit je eigenem Material. Es gibt keine gemeinsame Zeichnung gleicher Monster und keine Wiederverwendung besiegter Monster.

## 5. Verfügbare Techniken

| Technik | Heute | Sinnvoll? | Bemerkung |
|---|---|---|---|
| GPU-Instancing (MultiMesh) | ja, Pflanzen und Steine | ✅ auch für Lebensbalken | Balken als eine gemeinsame Gruppe: 2 Zeichenaufrufe je Monster weniger |
| Instancing für animierte Monster | nein | ✅ bei über 100 Monstern | Animation müsste in eine Textur gebacken werden. Größerer Umbau, zuerst messen |
| Object Pooling (Wiederverwenden) | nein, weder Monster noch Effekte | ✅ | glättet Ruckler, wenn viele Monster auf einmal erscheinen oder sterben |
| LOD | nein | ✅ hoch | siehe 4.4 |
| Frustum Culling | ja, automatisch | ✅ | bei Pflanzen kaum wirksam, siehe 4.2 |
| Occlusion Culling | nein | ⚠️ gering | Kamera schaut von oben, wenig wird verdeckt |
| Texturatlas | teilweise (Trim-Texturen) | ✅ für Monster und Symbole | |
| Texturkompression | nein | ✅ hoch | spart grob drei Viertel des Texturspeichers |
| Mipmaps | nein | ✅ hoch | weniger Flimmern **und** schneller |
| Mesh-Zusammenfassung (Batching) | nein | ✅ für Gebäude | |
| Optimierte Animationen | nein | ✅ | Bewohner außerhalb des Bildes anhalten, ferne Monster seltener aktualisieren |
| Dynamische Effektqualität | teilweise | ✅ | heute nur feste Stufe (Partikel 35 / 65 / 100 %). Fehlt: automatisch weniger Effekte bei vielen Monstern |
| Auflösungsskalierung (FSR) | nein | ✅ | in Godot eingebaut, wäre eine einfache Option |
| Rückseiten weglassen | nein, alles beidseitig | ✅ | Einstellung beim Blender-Export |
| GPU-Partikel | nein | ⚠️ | erst bei sehr vielen Partikeln ein Vorteil |

## 6. Empfohlene Reihenfolge (alles rein technisch, Aussehen fast unverändert)

1. **Messen** auf dem echten PC: FPS und Zeit je Bild an festen Stellen, mit 0, 50, 100, 200 Monstern. Erst danach umbauen.
2. Texturen nur einmal laden, Mipmaps und Kompression (größter Gewinn bei kleinstem Eingriff).
3. Pflanzen in Abschnitte teilen, Schatten sparsamer einstellen.
4. LOD und zusammengefasste Materialien bei Gebäuden.
5. Monster auf ein Material, gemeinsame Lebensbalken, Wiederverwendung.
6. Erst danach Animationen in Texturen backen, falls noch nötig.

**Schutz der Tests:** Nichts davon darf Monsterzahl, Positionen, Radius oder Zeitablauf der Regeln ändern. Die automatischen Tests laufen ohne Grafik und dürfen von diesen Punkten nichts bemerken.

## 7. Vorgeschlagenes Zielbudget (zur Diskussion)

Ziel: 60 Bilder pro Sekunde bei 1920×1080 mit 100 sichtbaren Monstern auf einem Mittelklasse-PC. Auf welchem Rechner das gelten soll, muss der Projektinhaber noch festlegen.

| | Heute (leere Karte) | Heute (mit 100 Monstern, `16_100_monster`) | Ziel (mit 100 Monstern) |
|---|---|---|---|
| Zeichenaufrufe gesamt, mit Schatten | ca. 1.100–2.850 | 4.423 | unter 1.500 |
| Dreiecke gesamt, mit Schatten | 7–14 Mio. | 9,2 Mio. | unter 3 Mio. |
| Texturen im Grafikspeicher | ca. 1.360 MB (nach Editor-Import grob 1.000 MB weniger) | gleich | unter 400 MB |
| Aktive Partikel | ca. 270 | gleich, ohne Kampfeffekte | unter 2.000 |
| Lichter mit Schatten | 1 | 1 | 1 |
