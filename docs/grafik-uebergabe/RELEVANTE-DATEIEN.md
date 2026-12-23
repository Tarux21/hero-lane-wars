# Relevante Dateien für Grafikarbeiten

Alle Pfade ab dem Projektordner. Zeilennummern gelten für Commit `91e678a`.

## 1. Diese Dateien steuern die Grafik

| Datei | Inhalt | Wichtige Stellen |
|---|---|---|
| `godot/project.godot` | Fenster, Kantenglättung, Texturfilter | Abschnitt `[rendering]` |
| `godot/scenes/main.tscn` | einzige Szene (ein Knoten) | – |
| `godot/scripts/game.gd` | Spiel **und** Welt, Figuren, Anzeige (4381 Zeilen) | siehe Tabelle 2 |
| `godot/scripts/map_burg.gd` | Burgkarte (Standard) | `setup_environment` 193, `_parts` 49, `_natur_mesh` 99, `_nat_scatter` 159, `_castle` 1050, `_town` 1119, `_fields` 1185, `_meadow` 1264 |
| `godot/scripts/map_nachtwald.gd` | Nachtwald-Karte, Basis der Burgkarte | `setup_environment` 27 |
| `godot/scripts/fx.gd` | alle Effekte (2094 Zeilen) | siehe Tabelle 3 |
| `godot/scripts/hud_stein.gd` | Leiste unten, Pausenmenü, Farbpaletten | `PALETTES` 12, `_skills_block` 171, `_items_panel` 254 |
| `godot/scripts/shop_stein.gd` | Shop | `build` 69, `_tile` 356, `build_catalog` 608 |
| `godot/scripts/main_menu.gd` | Hauptmenü, Klassenauswahl | `ROLES`/`ICONS` 12–13, `_class_card` 199, `_preview_panel` 230 |
| `godot/scripts/options_panel.gd` | Optionen | – |
| `godot/scripts/item_icon.gd` | 44 gezeichnete Item-Symbole, Haken für PNG | `_ready` 40, `_draw` 119 |
| `godot/scripts/skill_icon.gd` | 12 Fähigkeits- und 3 Klassensymbole | `_draw` 50 |
| `godot/scripts/skill_slot.gd`, `skill_tip.gd` | Fähigkeitsfeld und Hinweisfenster | – |
| `godot/scripts/torso_twist.gd` | Oberkörper zum Ziel drehen | – |
| `godot/shaders/` | 6 Bodenshader | `burg_*`, `nachtwald_*` |
| `godot/shaders/natur/` | 6 Pflanzenshader | `M_Leaves`, `M_Grass`, … |

## 2. Grafikstellen in `game.gd`

| Zeile | Funktion | Aufgabe |
|---|---|---|
| 7 | `S` | Maßstab 0,05 m je Regel-Einheit |
| 27–28 | `cam_pitch`, `cam_dist` | Kamera |
| 535 | `_wp()` | Regel-Koordinate → 3D-Position |
| 570 | `_build_world()` | Umgebung, Sonne, Karte, Kamera |
| 790 | `_build_fog()` | Nebelwand vor der Gegnerseite |
| 810–858 | `_make_bar()`, `_bar_mat()`, `_set_bar()` | Lebensbalken |
| 1017 | `_build_hud()` | Oberfläche |
| 1186 | `_build_send_panel()` | Monster-Sendemenü |
| 1325 | `_draw_minimap()` | Minimap |
| 1728 | `_upper_tree()` | Ober-/Unterkörper-Mischung |
| 1983 | `unit_model_path()` | Modell je Monstertyp |
| 1992 ff. | `HERO_MODEL`, `UNIT_MODEL`, `LOOP_ANIMS` | **Zuordnung der Modelle** |
| 2006 | `_make_figure()` | Modell laden, skalieren, kopieren |
| 2049 | `_spawn_unit()` | Monster erzeugen (**gemischt mit Regeln, Vorsicht**) |
| 2174–2220 | `_death_anim()`, `_tick_corpses()` | Todesablauf |
| 2262 | `_float_text()` | schwebende Zahlen |
| 2426 | `apply_settings()` | Grafikstufen, Oberflächengröße |
| 3132 | `_animate()` | Auswahl der Animation |
| 3225, 3285 | `_ring_layout()`, `_separate_units()` | nur optisches Auseinanderrücken |
| 3358 | `_sync_visuals()` | überträgt Spielzustand auf die Anzeige |

## 3. Effekte in `fx.gd`

| Bereich | Funktionen (Zeile) |
|---|---|
| Grundbausteine | `_pmat` 131, `_ps` 173, `_light` 226, `_glow_sprite` 239, `_ring_wave` 247, `_ribbon` 726, `_ground_ribbon` 1346 |
| Tank | `shield_to` 1252, `tank_shockwave` 1487, `titan_slam` 1508, `make_shield` 1123 |
| Damage | `dagger_fan` 1732, `leap_start` 2014, `leap_land` 2048, `dagger_volley` 1902, `rage_aura` 1934, `_dagger_mesh` 1707 |
| Caster | `fireball` 342, `meteor_fall` 397, `explosion_at` 446, `frost_breath` 620, `bolt` 664, `summon` 853, `make_elemental` 929 |
| Monster und Boden | `poison_glob` 777, `death_spores` 1445, `poison_puddle` 1453, `zone_attach` 475 |
| Allgemein | `level_up` 288, `slash_hit` 1830, `metal_hit` 1321 |

## 4. Asset-Ordner

| Ordner | Inhalt |
|---|---|
| `godot/assets/heroes/` | 6 Helden, 5 Bewohner (`.glb`) |
| `godot/assets/monsters/` | 6 Monster (`.glb`) |
| `godot/assets/burg/` | 136 Modelle (`.gltf` + `.bin`), 60 Texturen (`.png`) |
| `godot/assets/props/` | 56 Nachtwald-Requisiten (`.glb`) |
| `godot/assets/quaternius/` | 9 alte Platzhalterfiguren, im Spiel nicht mehr zu sehen |
| `godot/assets/sounds/` | 17 Klänge |
| `godot/assets/items/` | **gibt es noch nicht**, vorgesehen für Item-Bilder |

## 5. Blender-Werkzeuge (`godot/tools/blender/`)

| Skript | Erzeugt |
|---|---|
| `make_heroes.py` | Helden und Bewohner aus Körper, Outfit, Waffen, Animationen |
| `make_monsters.py` | alle 6 Monster samt Skelett und Animation |
| `make_burg_assets.py`, `make_burg.py`, `make_village.py` | Burg, Häuser, Requisiten |
| `make_nachtwald_props.py`, `make_weapons.py` | Nachtwald-Requisiten, Waffen |
| `test_export.py` | Prüfung des Exports |

Die Rohpakete dazu liegen nur auf dem PC des Projektinhabers (`tools-extern/`) und nicht im Repository.

## 6. Startparameter für Bilder

Aufruf: `<Godot> --path godot -- <Parameter>`. Auswahl: `--shot=bild.png`, `--sim=N`, `--lineup` (alle Monster), `--herolineup`, `--fxtest`, `--itemcatalog`, `--shopshot`, `--menushot`, `--map=burg|nachtwald|gras`, `--gfxlow`, `--uiscale=…`, `--pitch=…`, `--zoom=…`, `--no-bots`. Vollständige Liste: `godot/README.md`.

## 7. Nicht anfassen bei Grafikarbeiten

| Datei | Grund |
|---|---|
| `index.html` | Referenz aller Regeln und Zahlen |
| `godot/data/daten.json`, `golden-*.json` | erzeugte Regel- und Vergleichsdaten |
| `godot/scripts/skills.gd`, `items.gd`, `bot.gd`, `data.gd` | Fähigkeiten, Wirtschaft, Bots |
| `godot/scripts/golden_*.gd`, `Alle-Tests.bat`, `regelwerk/`, `docs/balancing/` | Testsystem und Teststände |

## 8. Beigelegte Beispiele (`beispiele/`)

| Datei | Zeigt |
|---|---|
| `Pilzling.glb` | typisches Monster: ein Mesh, Farbflächen, 3 Animationen (selbst gemacht) |
| `code/modell-laden.gd.txt` | wie Modelle geladen und zugeordnet werden |
| `code/umgebung-licht.gd.txt` | Licht, Umgebung, Schatten |
| `code/effekt-beispiel.gd.txt` | Partikelbaustein und ein vollständiger Effekt |
| `code/item-symbole.gd.txt` | PNG-Haken und gezeichnete Symbole |
| `code/aufnahme-skript.gd.txt` | Skript, mit dem diese Bilder und Messwerte entstanden sind. Gehört nicht zum Spiel |
| `code/burg_lane.gdshader.txt` | Bodenshader mit Pflaster und Feldweg |

Heldenmodelle und gekaufte Pakete liegen bewusst nicht bei: Ihre Weitergabe ist lizenzrechtlich noch nicht dokumentiert (siehe `ASSET-UEBERSICHT.md`, Abschnitt Lizenzen).
