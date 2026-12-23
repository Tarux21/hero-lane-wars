# Asset-Übersicht

Stand: Commit `91e678a`. Zahlen stammen aus einer automatischen Auswertung aller 218 Modelldateien im Repository. „Dreiecke“ und „Vertices“ sind die Werte der exportierten Datei.

**Legende Ersetzbarkeit:** 🟢 Datei austauschen genügt · 🟡 austauschbar mit kleiner Code-Anpassung · 🔴 größerer Umbau

## 1. Gesamtbild

| Kategorie | Anzahl | Art | Ort | Ersetzbar |
|---|---|---|---|---|
| Spielbare Helden | 3 | GLB mit PBR-Texturen | `godot/assets/heroes/` | 🟢 bei gleichem Skelett |
| Vorbereitete Helden (nicht spielbar) | 3 | GLB | `godot/assets/heroes/` | 🟢 |
| Bewohner (Schmied, Wache, Bauer …) | 5 | GLB | `godot/assets/heroes/` | 🟢 |
| Normale Monster | 4 | GLB, **ohne Texturen** | `godot/assets/monsters/` | 🟢 |
| Elite | 1 | GLB, ohne Texturen | `godot/assets/monsters/` | 🟢 |
| Boss | 1 (für alle Bosswellen derselbe) | GLB, ohne Texturen | `godot/assets/monsters/` | 🟢, weitere Bosse 🟡 |
| Burgkarte: Gebäude, Requisiten, Pflanzen, Tiere | 136 | GLTF + BIN + PNG | `godot/assets/burg/` | 🟢 bei gleichem Namen |
| Nachtwald-Requisiten | 56 | GLB, ohne Texturen | `godot/assets/props/` | 🟢 |
| Alte Platzhalterfiguren | 9 | GLTF | `godot/assets/quaternius/` | werden nicht mehr gezeigt |
| Umgebungstexturen | 60 PNG (512² bis 1024²) | geteilte Trim- und Pflanzentexturen | `godot/assets/burg/` | 🟢 bei gleichem Aufbau |
| Bodentexturen | **0** | Muster aus Shadern | `godot/shaders/` | 🟡 |
| Item-Symbole | 44 | **im Code gezeichnet** | `item_icon.gd` | 🟡 PNG-Haken vorhanden, siehe 5 |
| Fähigkeitssymbole | 12 | im Code gezeichnet | `skill_icon.gd` | 🟡 Haken fehlt |
| Klassensymbole | 3 | im Code gezeichnet | `skill_icon.gd` | 🟡 |
| Helden-Porträts | **0** | – | – | 🟡 |
| UI-Rahmen, Knöpfe, Balken | – | im Code (Farbflächen) | `hud_stein.gd` u. a. | 🟡 |
| Schriftarten | **0** eigene | Godot-Standardschrift | – | 🟡 |
| Menühintergrund, Logo | **0** | einfarbige Fläche, Text | `main_menu.gd` | 🟡 |
| Effekte | 40 aufrufbare Funktionen | im Code | `fx.gd` | 🟡 |
| Effekttexturen | 6 (Leuchten, Scheibe, Ring, Rune, Strahl, Flamme) | beim Start berechnet | `fx.gd:47–121` | 🟡 |
| Shader | 12 Dateien, dazu einige im Code | GDShader | `godot/shaders/` | 🟢 |
| Klänge | 17 WAV, übrige berechnet | – | `godot/assets/sounds/` | nicht Teil dieser Übersicht |

## 2. Helden

Alle Helden bestehen aus einem Quaternius-Grundkörper, einem Fantasy-Outfit, eigenen Zusatzteilen und einer Waffe, zusammengesetzt durch `make_heroes.py`.

| | Tank | Damage (Schurke) | Caster (Magier) |
|---|---|---|---|
| Datei | `Tank.glb` | `Rogue.glb` | `Mage.glb` |
| Dreiecke | 32.819 | 33.176 | 23.336 |
| Vertices | 29.598 | 30.794 | 17.737 |
| Mesh-Teile / Materialflächen | 12 / 20 | 14 / 23 | 12 / 14 |
| Größe in der Datei (Höhe) | 1,92 m | 1,85 m | 1,82 m |
| Höhe im Spiel | 3,0 m | 2,9 m | 2,9 m |
| Texturen | 9 (8 × 1024², 1 × 256²) | 11 (10 × 1024², 1 × 256²) | 14 (13 × 1024², 1 × 256²) |
| Dateigröße | 12,2 MB | 12,0 MB | 15,3 MB |
| Skelett | 65 Gelenke, UE-Namensschema | dasselbe | dasselbe |
| Animationen | Idle, Run, Sword_Attack, Sword_Attack2, Punch, Hit, Roll, Death | Idle, Run, Dagger_Attack, Dagger_Attack2, Throw, Hit, Roll, Death | Idle, Run, Staff_Attack, Cast, Hit, Death |
| Waffe | Großschwert, blauer Schild | zwei Dolche | Stab mit Frostkristall |
| Bilder | `05_*` | `06_*` | `07_*` |

Vorbereitet, noch ohne Spiellogik: Waldläufer `Ranger.glb` (33.736 Dreiecke), Druide `Druid.glb` (22.474), Nekromant `Necro.glb` (43.921). Alle nutzen dasselbe Skelett. Beim Nekromanten ist noch sichtbar unfertig: Die Sense schwebt zwischen den Beinen statt in der Hand zu liegen, das Gesicht ist weiß überstrahlt (`18_necro_*`).

**Gemeinsame Eigenschaften**
- Ursprung zwischen den Füßen am Boden, Blick nach **+Z**, oben **+Y**.
- Materialien: PBR mit Grundfarbe, Normal Map und ORM (Umgebungsverdeckung, Rauheit, Metall). Waffen und Zusatzteile haben nur Farbflächen ohne Textur. Alle Flächen sind beidseitig sichtbar geschaltet, das kostet unnötig Leistung.
- Keine Kollisionsformen (nicht nötig, siehe `TECHNISCHE-GRUNDLAGEN.md`, 4.9).
- Anpassbar: Farben, Outfit-Teile, Waffen, Umhang und Animationen über das Blender-Skript. Skins oder sichtbare Ausrüstung zur Laufzeit gibt es nicht.

**Bekannte Probleme**
- Tank: Einige Stacheln schweben neben dem Schildrand, die Hand greift den Schild nicht, und die Oberschenkelplatten sind bei breitem Stand zwischen den Beinen verbunden (`05_*`).
- Caster: Das Haarteil sitzt zu tief, der Oberkopf ist kahl mit harter Kante (`07_*`).
- Metallteile wirken fast schwarz, weil es keine Umgebung zum Spiegeln gibt.
- Sehr viele Dreiecke für eine Figur, die im Spiel rund 60 Pixel hoch ist.
- 14 bis 23 Materialflächen je Held, möglich wären 2 bis 4.
- Der Körper unter der Rüstung wird vollständig mitgeführt.
- Farben am Modell passen nicht zu den Klassenfarben der Oberfläche: Damage ist dunkelviolett (Oberfläche schwarz-rot), der Caster dunkelblau mit Orange (Oberfläche violett).
- Tank und Damage wirken aus der Spielkamera beide dunkel, ihre Silhouetten unterscheiden sich vor allem durch den Schild.

## 3. Monster

Alle sechs sind selbst gemacht (`make_monsters.py`).

| Regelname | Figur | Datei | Dreiecke | Vertices | Material-flächen | Gelenke | Höhe im Spiel | Bild |
|---|---|---|---|---|---|---|---|---|
| Grunt | Pilzling | `Pilzling.glb` | 1.388 | 3.018 | 9 | 6 | 1,26 m | `08_grunt_*` |
| Brocken (`tank`) | Borkengolem | `Borkengolem.glb` | 1.126 | 2.318 | 8 | 6 | 1,82 m | `08_tank_*` |
| Schütze (`archer`) | Dornspinne | `Dornspinne.glb` | 1.276 | 2.746 | 5 | 9 | 1,12 m | `08_archer_*` |
| Läufer (`fast`) | Pestratte | `Pestratte.glb` | 1.242 | 2.738 | 6 | 7 | 0,98 m | `08_fast_*` |
| Elite | Sumpftroll | `Sumpftroll.glb` | 1.544 | 3.340 | 8 | 6 | 2,24 m | `09_elite_*` |
| Boss | Gifthydra | `Gifthydra.glb` | 2.916 | 6.366 | 7 | 12 | 3,64 m | `09_boss_*` |

- Je 1 Mesh, **keine Texturen**, nur einfarbige Materialien, Augen und Giftbeulen leuchten.
- Animationen: Idle (2 s), Walk (1 s), Attack (0,5–0,9 s). Keine Treffer- und keine Todesanimation.
- Ursprung am Boden in der Mitte, Blick nach +Z.
- Die Höhe wird im Spiel aus dem Kollisionsradius berechnet.
- Der Regelname `tank` meint beim Monster den Brocken und ist nicht der Held Tank.

**Bekannte Probleme**
- Stilbruch: Die Monster sind kantige Farbflächen, die Helden texturierte PBR-Figuren.
- Braune und beige Körper auf hellem Weg: Rinde, Spinne und Ratte liegen farblich nah beieinander und nah am Boden.
- Die leuchtenden Augen und Beulen brennen zu weißen Flecken aus.
- Technisch sparsam bei Dreiecken, aber teuer bei Materialflächen: 5–9 Zeichenaufrufe je Monster.
- Nur ein Modell je Typ, kein Unterschied zwischen Welle 1 und 50 und kein Unterschied zwischen Wellen- und gesendeten Monstern.

## 4. Gebäude und Umgebung

- 136 Burg-Modelle mit zusammen 538.646 Dreiecken und 665 Materialflächen (jedes Modell einmal gezählt, im Spiel stehen viele mehrfach).
- Schwerste Stücke: Häuserzeile `Haus_Houses_A` 86.467 Dreiecke / 124 Flächen, Turm `Haus_Tower` 82.664 / 20, `Haus_Houses_D` 36.313 / 71, `Haus_House_C` 17.746 / 88, Marktstände 12.700–20.900.
- 26 der 136 Modelle werden im Kartencode namentlich nicht erwähnt und vermutlich nicht benutzt (z. B. `Cauldron`, `Ladder`, `Stool`, `Sword_Steel`, `TwistedTree_1`). Nicht gelöscht, nur festgestellt.
- Tiere: Esel, Kuh, Pferd (je ca. 2.000–2.450 Dreiecke, je 13 Animationen).
- Nachtwald: 56 Requisiten, zusammen 70.082 Dreiecke, nur Farbflächen.
- Pflanzen bekommen im Spiel eigene Wind-Shader statt ihrer Originalmaterialien.

**Texturen:** 60 PNG. Bauteile nutzen gemeinsame Trim-Texturen (`T_WoodTrim`, `T_Brick`, `T_RoundTiles`, `T_Trim_Props` …), meist als Satz BaseColor, Normal, Roughness oder ORM. Keine Mipmaps, keine Kompression zur Laufzeit.

## 5. Symbole und Oberfläche

- **Items:** 44 Symbole aus Polygonen, Linien und Kreisen. `item_icon.gd` sucht zuerst nach `res://assets/items/<id>.png` und zeigt dann diese Datei.
  **Geprüft:** Der Haken nutzt `ResourceLoader.exists()`. Eine neu hineinkopierte PNG wird damit **erst gefunden, nachdem der Godot-Editor das Projekt einmal importiert hat**. Beim bloßen Start über die `.bat` bleibt das gezeichnete Symbol stehen. Gleiches gilt für WebP, JPG und SVG.
- **Fähigkeiten:** 12 Symbole mit festen Kennungen: Tank `shock`, `ironskin`, `shieldthrow`, `quake`; Damage `daggerfan`, `poisonblade`, `leap`, `daggerhail`; Caster `firefield`, `frostcone`, `chain`, `elemental`. Kein Haken für Bilddateien.
- **Rahmen, Knöpfe, Fenster:** einfarbig mit Rand, drei Klassenpaletten plus Steinfarbe.
- **Schrift:** Godot-Standard (Open Sans), passt nicht zu einem Fantasy-Spiel, ist aber gut lesbar.
- **Text-Emojis** wie 💡 kommen aus der Systemschrift und können auf anderen Rechnern anders aussehen.

## 6. Effekte und Animationen

| Klasse | Q | W | E | R |
|---|---|---|---|---|
| Tank | Schockwelle | Eiserne Haut (passiv, Funken) | Schildwurf | Titanenstoß (Bodenrisse, Felsplatten) |
| Damage | Wirbel (Dolchfächer) | Giftklingen (Aura) | Sprung | Dolchhagel |
| Caster | Feuerfeld, ab Rang 5 mit Meteor | Frostnova | Kettenblitz | Elementar (Feuer, Frost oder Blitz) |

Dazu: Levelaufstieg, Giftpfützen, Sporen beim Tod, Treffer- und Krit-Effekte, Rauch, Funken, Glühwürmchen, Wasserstrudel.

**Gefundener Fehler (nicht behoben):** `_dagger_mesh()` in `fx.gd:1707` sucht den fliegenden Dolch im **alten** Schurken-Modell (`rpg/Rogue.gltf`). Das wird seit dem Heldentausch nicht mehr geladen. Deshalb fliegen bei Wirbel, Sprung und Dolchhagel **dunkle, glatte Stäbe statt Dolche** (Ersatzform: ein Quader). Siehe `15_damage_q_1` und `15_damage_r_3`.

**Unstimmigkeit:** Der fliegende Schild des Tanks (`make_shield()`, `fx.gd:1123`) ist noch der alte dunkle Turmschild mit violettem Rand. Am Arm trägt der Tank inzwischen einen blauen Schild.

## 7. Herkunft und Lizenzen

`LIZENZEN.md` im Projekt nennt bisher nur die alten Platzhalterfiguren und die Klänge. **Für die neuen Assets fehlen die Einträge.** Nach den Skripten und Dateinamen stammen sie aus:

| Bestandteil | Quelle laut Skript | Lizenz | Belegt im Repo? |
|---|---|---|---|
| Heldenkörper, Haare | Quaternius „Universal Base Characters“ [Standard] | nicht dokumentiert | **nein** |
| Outfits | Quaternius „Modular Character Outfits – Fantasy“ [Source] | nicht dokumentiert, laut Skript gekauft | **nein** |
| Animationen | Quaternius „Universal Animation Library“ 1 und 2 | nicht dokumentiert | **nein** |
| Waffen | Quaternius „Medieval Weapons Pack“, eventuell KayKit „Adventurers“ | Weapons Pack im Skript als CC0 vermerkt, KayKit nicht dokumentiert | nur Kommentar |
| Häuser, Requisiten, Pflanzen | Quaternius Medieval Village, Fantasy Props, Stylized Nature MegaKit [Source] | im Skript als „gekauft, CC0“ vermerkt | nur Kommentar |
| Tiere (Esel, Kuh, Pferd) | Quaternius „Animated Animals“ | in einer Commit-Nachricht als CC0 vermerkt | nur Commit-Text |
| Alte Platzhalter | Quaternius RPG Characters, Cute Animated Monsters | CC0 | ja |
| Monster, Nachtwald-Requisiten, Effekte, Symbole, Bodenshader | selbst gemacht | eigene Rechte | ja (Skripte) |

Die Lizenzen selbst wurden hier nicht online nachgeprüft. Vor einer Veröffentlichung müssen Kaufbelege und Lizenztexte der Pakete geprüft und eingetragen werden.
