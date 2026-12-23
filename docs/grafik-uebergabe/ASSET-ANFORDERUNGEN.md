# Asset-Anforderungen für die Zusammenarbeit mit ChatGPT

Zweck: Jede gelieferte Datei soll ohne Rückfragen eingebaut werden können. Alle Budgets sind **Vorschläge** auf Grundlage der heutigen Technik, keine bereits beschlossenen Vorgaben.

## 1. Drei Stufen, die nicht verwechselt werden dürfen

| Stufe | Was es ist | Was es nicht ist | Kennzeichen im Dateinamen |
|---|---|---|---|
| **A Konzeptbild** | Bild, das Form, Farbe und Stimmung zeigt | nicht im Spiel verwendbar | `konzept_…` |
| **B Verwendbare 2D-Datei** | Symbol, Textur, Rahmen oder Partikelbild in exakter Größe, mit sauberer Transparenz bzw. kachelbar | kein 3D-Modell | endgültiger Dateiname |
| **C Fertiges Spielmodell** | `.glb` mit Mesh, UVs, Materialien, Skelett und Animationen | kein Bild und keine Beschreibung | endgültiger Dateiname |

Wichtig: Aus einem Konzeptbild (A) entsteht nicht von selbst ein Modell (C). Dazwischen liegen Modellieren, UV-Abwicklung, Texturieren, Skelett-Gewichtung und Animation. Dafür gibt es hier drei Wege:

1. **Blender-Python-Skript** (vorhandener Weg, `godot/tools/blender/`): gut für einfache, stilisierte Formen.
2. **Vorhandenes Modellpaket** mit klarer Lizenz, per Skript angepasst (so entstanden die Helden).
3. **Modell von einer Person oder einem 3D-Werkzeug**, geliefert als GLB und in Blender geprüft.

## 2. Dateiformate

| Format | Für Modelle | Für Bilder | Status heute |
|---|---|---|---|
| **GLB** | ✅ bevorzugt | – | wird direkt geladen |
| **GLTF + BIN + PNG** | ✅ | – | wird direkt geladen. Achtung: Texturen werden je Datei erneut geladen |
| **FBX** | ⚠️ | – | Godot kann es, der Ladecode des Spiels nicht. In Blender nach GLB umwandeln |
| **OBJ** | ❌ für Figuren | – | kein Skelett, keine Animation. Für Requisiten in Blender nach GLB umwandeln |
| **PNG** | in GLB eingebettet | ✅ bevorzugt | als Symbol erst nach einem Editor-Import sichtbar |
| **WebP** | nicht getestet | ✅ möglich | wie PNG. PNG bleibt Standard |
| **SVG** | – | ⚠️ nur einfache Symbole | wird beim Laden in Pixel umgewandelt |
| **JPG** | – | nur Konzeptbilder, Menühintergrund | keine Transparenz |

Geprüft wurde in Godot 4.7.2: PNG, WebP, JPG und SVG lassen sich zur Laufzeit als Bild laden. Über den heutigen Symbol-Haken werden sie aber erst nach einem Editor-Import gefunden. Empfehlung: beim ersten Einbau den Haken auf direktes Laden (`Image.load`) erweitern oder den Import fest in den Ablauf aufnehmen.

## 3. Anforderungen je Lieferung

### 3.1 Konzeptbilder (Stufe A)
| | Vorgabe |
|---|---|
| Format | PNG oder JPG, sRGB, mindestens 1024×1024 |
| Figuren | neutrale Haltung, **vorne, Seite, hinten** in einem Bild, gleiche Höhe, einfarbiger Hintergrund |
| Pflicht für dieses Spiel | zusätzlich **Ansicht 58° von oben** in ca. 60 Pixel Höhe (Held) bzw. 25 Pixel (kleines Monster). Ist die Figur dann noch erkennbar? |
| Angaben | Farbwerte (Hex) der 3–5 Hauptfarben, Höhe im Verhältnis zum Tank |
| Ablage | `docs/grafik-uebergabe/konzepte/` |

### 3.2 Item-Symbole (Stufe B)
| | Vorgabe |
|---|---|
| Format | PNG, 32 Bit mit echter Transparenz, sRGB |
| Größe | 256×256, quadratisch, Motiv füllt ca. 85 % |
| Anzeige im Spiel | 44–64 Pixel bei 720p, also **bei 48 Pixel prüfen** |
| Stil | Licht von oben links, dunkle Außenkante, eine klare Form, kein Text, kein Rahmen |
| Name | exakt die Item-Kennung, z. B. `bigSword.png`. Liste siehe Abschnitt 6 |
| Ablage | `godot/assets/items/` |
| Einbau | Haken vorhanden (`item_icon.gd:34`), Import beachten |

### 3.3 Fähigkeits- und Klassensymbole (Stufe B)
| | Vorgabe |
|---|---|
| Format | PNG, 256×256, **ohne** Transparenz (Symbol füllt das Feld) oder mit transparentem Rand |
| Anzeige | 52 Pixel bei 720p, oben links liegt der Tastenbuchstabe, im unteren Drittel steht zeitweise Text |
| Kennungen | Tank `shock`, `ironskin`, `shieldthrow`, `quake` · Damage `daggerfan`, `poisonblade`, `leap`, `daggerhail` · Caster `firefield`, `frostcone`, `chain`, `elemental` |
| Ablage | Vorschlag `godot/assets/skills/` |
| Einbau | **Haken fehlt**, kleine Ergänzung in `skill_icon.gd` nötig |

### 3.4 Helden-Porträts (Stufe B)
PNG, 512×512, Gesicht und Schultern, Kopf in der Mitte (Anzeige als Kreis, 60–110 Pixel), einfarbiger oder transparenter Hintergrund. Einbau in `hud_stein.gd` (`_portrait`) und `main_menu.gd` nötig.

### 3.5 Bodentexturen und andere kachelbare Texturen (Stufe B)
| | Vorgabe |
|---|---|
| Format | PNG, 1024×1024, an allen vier Kanten **nahtlos** |
| Inhalt | senkrecht von oben, **ohne** eingebackenes Sonnenlicht und ohne Schlagschatten |
| Maßstab | 1 Kachel = 4 × 4 m (ein Held ist 3 m hoch) |
| Karten | BaseColor (sRGB). Nach Bedarf Normal (linear, **OpenGL**, grün = oben) und Rauheit (linear, Graustufen) |
| Helligkeit | mittlere Helligkeit 35–50 %. Der heutige Boden brennt bei Sonnenlicht fast weiß aus |
| Nachweis | Bild mit 3×3 aneinandergelegten Kacheln mitliefern |
| Ablage | Vorschlag `godot/assets/boden/` |
| Einbau | Bodenshader muss erweitert werden (heute keine Texturen) |

### 3.6 Texturen für Modelle (Stufe B)
- Nur sinnvoll mit fertiger UV-Abwicklung. Zuerst die UV-Vorlage als PNG schicken, dann bemalen lassen.
- Satz: `<name>_BaseColor.png` (sRGB), `<name>_Normal.png` (linear, OpenGL), `<name>_ORM.png` (linear; Rot = Umgebungsverdeckung, Grün = Rauheit, Blau = Metall).
- Größen: Monster 512², Elite/Boss 1024², Held 1024² (höchstens 2048² für alles zusammen).
- Alternative für den stilisierten Look: eine gemeinsame Farbpaletten-Textur für alle Monster, dann reicht **ein** Material.

### 3.7 Transparente Sprites und Partikelbilder (Stufe B)
| | Vorgabe |
|---|---|
| Format | PNG, 256×256 oder 512×512, Zweierpotenz |
| Leuchteffekte | weiß/grau auf Transparenz, Rand läuft vollständig auf 0 aus. Die Farbe kommt aus dem Code |
| Rauch, Staub | Graustufen mit weicher Transparenz |
| Bildfolgen | Raster 4×4 oder 8×8 in **einem** Bild, gleich große Felder, Reihenfolge zeilenweise. Einbau braucht eine Ergänzung in `fx.gd` |
| Ablage | Vorschlag `godot/assets/fx/` |

### 3.8 UI-Design (Stufe A, dann B)
- Zuerst Gesamtentwurf (A) auf Basis der Bilder `03b`, `10a`, `12a` in 2560×1440.
- Danach Einzelteile (B): Rahmen als dehnbare 9-Felder-Grafik (PNG, z. B. 192×192 mit 48 Pixel Rand), Knopf in vier Zuständen (normal, darüber, gedrückt, gesperrt), Balkenrahmen, Symbolrahmen.
- **Kein Text in Bildern.** Alle Texte bleiben echte Schrift (Übersetzung, Schärfe).
- Schrift: nur mit Lizenz für Spiele (z. B. SIL OFL), als TTF oder OTF, **mit ä ö ü ß „“ –** und Ziffern gleicher Breite.
- Klassenfarben beibehalten oder bewusst neu festlegen: Tank blaugrau, Damage schwarz-rot, Caster violett. Farbenblind-Modus beachten.

### 3.9 Fertige 3D-Modelle (Stufe C)

**Gemeinsam für alle**
- GLB (glTF 2.0), Y oben, **Blick nach +Z**, Ursprung am Boden zwischen den Füßen, Transformationen angewendet, 1 Einheit = 1 m.
- Dreiecke oder Vierecke, keine offenen Innenflächen, Rückseiten ausgeblendet (nicht beidseitig), außer bei Stoff und Haaren.
- Keine Kollisionsformen, keine Kameras, keine Lichter.
- Animationen als einzeln benannte Clips, 30 Bilder/s, **auf der Stelle** (ohne Vorwärtsbewegung). `Idle`, `Walk`, `Run` müssen sauber schleifen.

| | Kleines Monster | Elite | Boss | Held | Gebäude |
|---|---|---|---|---|---|
| Dreiecke (Ziel) | 800–1.500 | 2.500–4.000 | 5.000–8.000 | 8.000–12.000 | 2.000–10.000 |
| Materialien | **1** | 1 | 1–2 | 1–2 | 1–4 |
| Texturgröße | 512² oder Palette | 1024² | 1024² | 1024²–2048² | geteilte Trim-Texturen |
| Gelenke | höchstens 20 | 25 | 35 | vorhandenes 65er-Skelett | – |
| Höhe im Spiel | 1,0–1,8 m | 2,2 m | 3,6 m | 2,9–3,0 m | echte Größe |
| Pflicht-Animationen | `Idle`, `Walk`, `Attack` | dieselben | dieselben | `Idle`, `Run`, Angriff, `Hit`, `Death` | – |
| Erwünscht | `Death`, `Hit` | `Death`, `Hit` | `Death`, `Hit`, zwei Angriffe | Zauber je Fähigkeit | Schadensstufen |

**Helden zusätzlich**
- Skelett mit den vorhandenen 65 Gelenken im UE-Schema. Vom Code gebraucht werden mindestens: `spine_02`, `spine_03`, `neck_01`, `Head`, `clavicle_l/r`, `upperarm_l/r`, `lowerarm_l/r`, `hand_l/r`. Vollständige Liste in Abschnitt 7.
- Angriffsanimation muss heißen wie in `HERO_MODEL` eingetragen: Tank `Sword_Attack`, Damage `Dagger_Attack`, Caster `Staff_Attack`.
- Der Schild des Tanks muss als eigenes Mesh `tower_shield` heißen, damit er beim Schildwurf verschwindet.
- Fliegende Gegenstände (Dolch, Schild) zusätzlich als eigene kleine GLB liefern.

**Ablage und Einbau**
1. Datei in `godot/assets/heroes/`, `godot/assets/monsters/` oder `godot/assets/burg/` legen.
2. Gleicher Dateiname: fertig. Neuer Name: Eintrag in `HERO_MODEL` bzw. `UNIT_MODEL` (`game.gd:1992 ff.`).
3. Bild prüfen: `--lineup` (Monster) oder `--herolineup` (Helden).
4. Alle Tests laufen lassen, Lizenz in `LIZENZEN.md` eintragen.

### 3.10 Blender-Skripte (Code)
- Blender **4.2 LTS**, lauffähig ohne Fenster: `blender -b -P skript.py -- <argumente>`.
- Nur Blender-Bordmittel, keine Zusatzmodule. Pfade relativ zur Skriptdatei, keine festen Laufwerke.
- Ausgabe direkt als GLB, dazu ein Vorschaubild. Gleiche Eingabe ergibt gleiche Ausgabe (fester Zufallswert).
- Ablage `godot/tools/blender/`.

### 3.11 Shader und Grafikcode
- Godot-4-Shadersprache (`shader_type spatial;` usw.), **kein** Unity- oder Unreal-Code, kein reines GLSL.
- Muss mit Forward+ laufen. Schleifen und Texturzugriffe sparsam halten, im Kommentar die Kosten nennen.
- Zufallsmuster ohne `sin()`-Hash (gab hier schon Fehler bei großen Koordinaten, siehe Kommentar in `burg_lane.gdshader`).
- GDScript: **keine Spielwerte schreiben, keinen globalen Zufall (`randf()`, `randi()`) benutzen**, sondern einen eigenen `RandomNumberGenerator`. Bei `test_mode` nichts erzeugen.
- Lieferung als vollständige Datei oder klar begrenzte Funktion, nicht als loser Schnipsel.

## 4. Farbprofil
- Farbbilder: sRGB, 8 Bit je Kanal, ohne eingebettetes Sonderprofil.
- Normal, Rauheit, Metall, Verdeckung: linear („Non-Color“).
- Transparenz nicht vormultipliziert. Keine weißen oder schwarzen Säume am Rand.

## 5. Ablauf je Asset
1. ChatGPT liefert 2–3 Konzepte (A). Der Projektinhaber wählt.
2. ChatGPT liefert die endgültige 2D-Datei (B), ein Skript oder eine genaue Bauanleitung mit Maßen und Farben.
3. Claude baut ein, macht ein Vergleichsbild (vorher/nachher) aus der Spielkamera und führt alle Tests aus.
4. Freigabe durch den Projektinhaber, erst dann wird die alte Fassung ersetzt.
5. Jede Lieferung enthält: Name, Stufe (A/B/C), Werkzeug, Quelle oder Lizenz, Datum.

## 6. Item-Kennungen (44)
`bigSword`, `rake`, `critCloak`, `bigStaff`, `cloth`, `thornArmor`, `windCloak`, `timeAmulet`, `lifeStone`, `regenBand`, `ruby`, `tome`, `wand`, `bloodGem`, `dagger`, `spellGem`, `coinPouch`, `hat`, `hatWind`, `hatSage`, `hatGuard`, `hatBlood`, `hatTravel`, `strongArmor`, `thornShirt`, `guise`, `cutlass`, `mightyBlade`, `arcaneCrown`, `thornPlate`, `stormBreaker`, `timeStaff`, `titanPlate`, `tormentMask`, `ruinBlade`, `lifeSpring`, `cleaver`, `sparkBlade`, `soulDrinker`, `bulwark`, `giantsMight`, `moonstone`, `merchantChain`, `potion`. Anzeigenamen und Aussehen: Bild `10c`.

## 7. Heldenskelett (65 Gelenke)
`root`, `pelvis`, `spine_01`, `spine_02`, `spine_03`, `neck_01`, `Head`; je Seite `_l`/`_r`: `clavicle`, `upperarm`, `lowerarm`, `hand`, Finger `index`, `middle`, `ring`, `pinky` (je `_01` bis `_03` und `_04_leaf`), `thumb` (`_01` bis `_03`, `_04_leaf`), `thigh`, `calf`, `foot`, `ball`, `ball_leaf`.
