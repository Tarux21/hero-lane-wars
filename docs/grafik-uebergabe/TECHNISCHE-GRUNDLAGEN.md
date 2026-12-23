# Technische Grundlagen und Grafikarchitektur

Stand: Commit `91e678a` (Hauptzweig, 21.10.2026). Zeilennummern beziehen sich auf diesen Stand.

## 1. Zwei Versionen des Spiels

| | Browser-Prototyp | 3D-Version (Hauptprojekt) |
|---|---|---|
| Datei/Ordner | `index.html` (eine Datei) | `godot/` |
| Technik | JavaScript, HTML5 Canvas 2D (1000×420) | Godot 4.7, GDScript |
| Grafik | Kreise, Rechtecke und Text | 3D-Modelle, Licht, Schatten, Shader, Partikel |
| Aufgabe | **Referenz für Regeln und Zahlen** | **das eigentliche Spiel, einzige Zielplattform für Grafik** |

Alles Folgende meint die 3D-Version. Der Prototyp braucht keine neue Grafik.

## 2. Technische Eckdaten

| Punkt | Ist-Zustand |
|---|---|
| Engine | Godot 4.7 (beim Projektinhaber: 4.7.2-stable, Windows 64 Bit) |
| Sprachen | GDScript, Godot-Shadersprache (GLSL-ähnlich), Python für Blender-Skripte |
| Fremde Frameworks/Plugins | keine |
| Rendering-Verfahren | **Forward+** (Standard, nicht ausdrücklich eingestellt), Vulkan |
| Zielplattform | Windows-PC mit Maus und Tastatur. Es gibt **keine Export-Einstellung** (`export_presets.cfg` fehlt), gestartet wird über die Godot-Datei und `.bat`-Skripte |
| Dimension | echtes 3D, schräg von oben betrachtet (Stil Warcraft 3 / MOBA), Oberfläche in 2D |
| Fenster | Standard 1280×720, Fenster / randloses Vollbild / exklusives Vollbild (F11) |
| Kantenglättung | MSAA 4× und FXAA, anisotrope Filterung 16× |
| Entwicklungswerkzeuge | Blender 4.2 (ohne Fenster, per Python-Skript), PowerShell/Batch, automatische Vergleichstests |

### Maßstab
- 1 Regel-Einheit = 0,05 m (`game.gd:7`, Konstante `S`). Eine Lane ist 3000 Einheiten = 150 m lang und ca. 11 m breit.
- Blickrichtung der Lane: von der eigenen Basis (nahe z = 0) nach −Z. Quer zur Lane liegt die X-Achse. Oben ist +Y.
- Helden 2,9–3,0 m hoch, normale Monster 1,0–1,8 m, Elite 2,2 m, Boss 3,6 m.

### Kamera
- Neigung 58°, Öffnungswinkel 45°, Abstand 28 m (Mausrad 14–50 m), Sichtweite 500 m (`game.gd:27`, `:28`).
- Folgt dem Helden weich. Verschieben mit Pfeiltasten, wahlweise Bildschirmrand, oder Klick auf die Minimap. Leertaste springt zum Helden zurück.
- **Nicht drehbar.** Figuren sieht man fast nur von schräg oben: Kopf, Schultern, Waffe und Umhang zählen, Gesicht und Beine kaum.
- Bei Standardabstand ist ein Held bei 1280×720 rund 60 Pixel hoch, ein Pilzling rund 25 Pixel.

### Auflösung und Skalierung
- Die 3D-Ansicht nutzt immer die volle Fensterauflösung.
- **Die Oberfläche wächst nicht mit der Auflösung.** `apply_settings()` (`game.gd:2426`) setzt die Basisgröße immer auf die Fenstergröße. Ein Knopf, der bei 720p gut lesbar ist, hat bei 4K dieselbe Pixelzahl, ist also auf dem Bildschirm nur ein Drittel so groß. Ausgleichen lässt sich das nur über „Klein / Normal / Groß“ (0,85 / 1,0 / 1,2).

## 3. Grafikfunktionen: genutzt und ungenutzt

| Funktion von Godot 4.7 | Genutzt? | Bemerkung |
|---|---|---|
| PBR-Materialien (Farbe, Normal, Rauheit, Metall) | teilweise | Helden, Bewohner, Burg-Bauteile. Monster haben nur Farbflächen |
| Sonnenlicht mit Schatten | ja | 1 Sonne, 4 Schattenstufen, bis 90 m |
| Punktlichter | ja | ca. 29 Umgebungslichter plus Effektlichter, alle ohne Schatten |
| SSAO (weiche Kontaktschatten) | ja | nur Burgkarte |
| Glow/Bloom | ja | schwach (Burg), stark (Nachtwald) |
| Filmisches Tonemapping | ja | keine Farbkorrektur (LUT), keine Belichtungsanpassung |
| Himmel / Umgebungsspiegelung | **nein** | nur einfarbiger Hintergrund. Metall hat nichts zu spiegeln und wirkt stumpf |
| Globale Beleuchtung (SDFGI, VoxelGI, Lightmaps) | nein | |
| Nebel / volumetrischer Nebel | nein (Burg) | Nachtwald nutzt einfachen Tiefennebel |
| Reflection Probes, SSR | nein | |
| Decals | nein | Boden-Übergänge und Effektflächen sind einzelne Flächen knapp über dem Boden |
| MultiMesh (Instancing) | ja | nur für Pflanzen, Steine, Weizen |
| GPU-Partikel | nein | alle Partikel laufen als `CPUParticles3D` |
| LOD (vereinfachte Modelle in der Ferne) | **nein** | geht durch die Lademethode verloren, siehe unten |
| Occlusion Culling | nein | |
| Texturkompression, Mipmaps | **nein** | geht durch die Lademethode verloren, siehe unten |
| Skelett-Animation mit Mischung | ja | `AnimationTree` trennt Ober- und Unterkörper beim Helden |
| Editor-Szenen (`.tscn`) | kaum | eine Szene mit einem Knoten, alles andere baut der Code auf |
| UI-Themes, eigene Schrift | nein | Stile werden im Code gesetzt, Godot-Standardschrift |

## 4. Wie die Grafik entsteht

### 4.1 Laden von Modellen (wichtigste Besonderheit)
Das Spiel nutzt **nicht** den normalen Godot-Import. Alle Modelle werden beim Start direkt aus der Datei gelesen:

```gdscript
# game.gd:2006, _make_figure(path, height)
var st := GLTFState.new()
var doc := GLTFDocument.new()
if doc.append_from_file(path, st) == OK:
    root = doc.generate_scene(st)
```

Vorteil: Ein neues `.glb` in den Ordner legen genügt, der Editor muss nicht laufen.

Nachteile (gemessen in einer Kopie des Projekts mit Godot 4.7.2):

- **Keine Mipmaps:** Alle Texturen haben nur die volle Größe. Entfernte Flächen flimmern.
- **Keine Grafikkarten-Kompression:** Eine 1024er-Textur belegt 3–4 MB statt ca. 0,7–1,3 MB.
- **Keine LOD-Stufen:** Ein Haus mit 86.000 Dreiecken hat auch am Horizont 86.000 Dreiecke.
- **Texturen werden mehrfach geladen:** Jede `.gltf`-Datei lädt ihre eigene Kopie der gemeinsamen Texturen, wenn der Editor das Projekt nie importiert hat. Gemessen: 661 statt 59 Texturen, 1.113 statt 118 MB. Details in `GRAFIK-PERFORMANCE.md`, 4.1.
- **Export ungeklärt:** In einem fertig exportierten Spiel liegen Rohdateien normalerweise nicht im Paket. Das Laden müsste vor der ersten Export-Version geprüft und angepasst werden. Nicht getestet.

### 4.2 Helden
- `HERO_MODEL` (`game.gd:1992`): je Klasse Datei, Angriffs-, Lauf-, Ruheanimation, Höhe in Metern, Laufgeschwindigkeit der Animation.
- `_make_figure()` skaliert jedes Modell auf seine Sollhöhe. Die Originalgröße der Datei ist also unkritisch, die Proportionen zählen.
- `_upper_tree()` (`game.gd:1728`) mischt Laufen (Beine) und Angreifen (Oberkörper) über Knochennamen im UE-Schema (`spine_01`, `upperarm_l` …). **Neue Helden müssen dasselbe Skelett haben.**
- `torso_twist.gd` dreht den Oberkörper zum Ziel.
- Ausrüstung aus dem Shop ist am Modell **nicht** sichtbar.

### 4.3 Monster
- `UNIT_MODEL` (`game.gd`, direkt nach `HERO_MODEL`), `_spawn_unit()` (`game.gd:2049`). Höhe = Kollisionsradius × 0,14 m. **Der Radius ist ein Spielwert**: Ein größeres Aussehen darf nicht über den Radius erreicht werden.
- Jedes Monster ist eine vollständige Kopie mit eigenem Skelett und eigener Animation.
- Genutzt werden nur `Idle`, `Walk`, `Attack`. Beim Tod schrumpfen kleine Monster zu Sporen, Elite und Boss kippen um (`_tick_corpses()`, `game.gd:2193`), beides per Code.
- Fehlt eine Datei, erscheint eine farbige Kugel als Ersatz, das Spiel läuft weiter.

### 4.4 Gebäude und Umgebung
- Drei Karten: **Burg** (Standard, `map_burg.gd`), Nachtwald (`map_nachtwald.gd`), alte Klötzchenkarte. Umschaltbar nur über Startparameter.
- `_parts()` (`map_burg.gd:49`) lädt ein Modell einmal, `_put_parts()` stellt einzelne Gebäude auf, `_nat_scatter()` verteilt Pflanzen als MultiMesh.
- Die „Statue“ der Regeln ist auf der Burgkarte das Burgtor, mit vier Schadensstufen je nach Team-Leben (`set_statue_stage()`).
- Die Gegnerseite liegt hinter einer halbdurchsichtigen Nebelwand (`_build_fog()`, `game.gd:790`).

### 4.5 Boden
Keine Bodentexturen. Wiese, Pflaster, Feldweg und Fluss werden im Shader berechnet (`shaders/burg_ground`, `burg_lane`, `burg_river`). Bodentexturen von außen brauchen daher eine kleine Shader-Erweiterung.

### 4.6 Pflanzen
Sechs Shader in `shaders/natur/` (Wind, Farbverlauf unten/oben, Laub-Durchlicht). `_natur_mesh()` (`map_burg.gd:99`) ersetzt die Originalmaterialien **nach Materialnamen** (`Grass…`, `Bark…`, `Leaves…`, `Flowers`). Neue Pflanzen müssen diese Namen tragen.

### 4.7 Effekte
- Alles in `fx.gd` (2094 Zeilen). Keine einzige Effektdatei: Leuchtscheibe, Ring, Rune, Strahl und Flamme werden beim Start als Bilder berechnet (`_radial()`, `_make_rune()`, `_make_flame()`).
- Bausteine: `_ps()` Partikel, `_glow_sprite()`, `_ring_wave()`, `_ribbon()`, `_light()`. Jeder Effekt erzeugt seine Knoten neu und löscht sie danach.

### 4.8 Oberfläche
- Komplett im Code gebaut: `hud_stein.gd` (Leiste unten, Pausenmenü), `shop_stein.gd`, `main_menu.gd`, `options_panel.gd`. Rahmen sind einfarbige `StyleBoxFlat`.
- Je Klasse eine Farbpalette (`PALETTES`, `hud_stein.gd:12`): Tank blaugrau, Damage schwarz-rot, Caster violett.
- Symbole für 44 Items, 12 Fähigkeiten und 3 Klassen werden mit Linien und Flächen gezeichnet (`item_icon.gd`, `skill_icon.gd`).
- Lebensbalken über Figuren sind je zwei 3D-Rechtecke (`_make_bar()`, `game.gd:810`), Zahlen sind `Label3D`.
- Minimap: `_draw_minimap()` (`game.gd:1325`), gezeichnete Rechtecke und Punkte.

### 4.9 Kollision
Es gibt keine Physik-Körper. Treffer, Abstände und Klicks rechnen nur mit Radius und Entfernung aus den Spielregeln. **Modelle brauchen keine Kollisionsformen, und ein neues Modell kann die Trefferfläche nicht verändern.** Unsichtbare Anpassungen, damit Monster nicht ineinander stehen (`_separate_units()`), sind reine Anzeige.

## 5. Was fest im Code steht und was aus Dateien kommt

| Aus Dateien | Im Code erzeugt |
|---|---|
| Helden, Bewohner, Monster (`.glb`) | alle Effekte und Partikel samt Texturen |
| Gebäude, Requisiten, Pflanzen (`.gltf` + `.bin` + `.png`) | alle Symbole (Items, Fähigkeiten, Klassen) |
| 12 Shader (`.gdshader`) | Boden- und Flussmuster (Shader) |
| 17 Klänge (`.wav`) | weitere Klänge, gesamte Oberfläche, Lebensbalken, Minimap |

## 6. Einschränkungen der heutigen Architektur

1. **Rohes Laden zur Laufzeit** verhindert Mipmaps, Kompression und LOD (4.1).
2. **`game.gd` enthält fast alles** (4381 Zeilen: Regeln, Welt, Figuren, Anzeige, Tests). Grafik und Spiellogik sind nicht sauber getrennt. Das erhöht das Risiko, bei Grafikarbeiten versehentlich Regeln zu berühren.
3. **Klassen sind an mehreren Stellen einzeln eingetragen** (Modell, Palette, Fähigkeitssymbole, Menüliste, Rollentext, Shop-Empfehlung). Eine neue Klasse verlangt Änderungen in mindestens fünf Dateien.
4. **Ein Modell je Monstertyp**, keine Varianten, nur ein Elite- und ein Bossmodell.
5. **Kein Ein-/Ausblenden von Details nach Leistung**: Die Qualitätsstufe ändert nur Schatten, Kantenglättung, Partikelmenge und Effektlichter.

## 7. Schutz der Balance-Tests

- Die Tests laufen ohne Fenster und erzeugen dabei **keine** Modelle, Effekte oder Balken (`test_mode` in `_spawn_unit()`).
- Grafikcode darf **keinen Spielwert schreiben** und **nicht den Zufall des Spiels** verbrauchen. Das Spiel nutzt den globalen Zufall (`randf()`, `randi()`). Für Optik deshalb immer einen eigenen `RandomNumberGenerator` nehmen, so wie `fx.gd:11` es macht. Sonst können Vergleichs- und Balance-Tests abweichen.
- **Ausnahme mit Spielwirkung:** Brunnen, Schmiede, Amboss, Marktstände und Kisten im Burghof tragen sich über `_block()` (`map_burg.gd:1021`) und `place_fountain()` (`:510`) als Hindernisse für den Helden ein. Wer diese Objekte verschiebt oder vergrößert, ändert den Laufweg. Neue Dekoration deshalb ohne `_block()` und nie auf die Lane stellen.
- Nie anfassen: `godot/data/daten.json`, `godot/data/golden-*.json`, Regeln in `index.html`, `skills.gd`, `items.gd`, `bot.gd`.
- Nach jeder Grafikänderung alle Prüfungen laufen lassen (`Alle-Tests.bat`): Jede Zeile muss „identisch“ oder „OK“ zeigen.
