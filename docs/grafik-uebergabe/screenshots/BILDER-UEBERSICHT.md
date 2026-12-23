# Bilderverzeichnis

**Gezeigter Spielstand:** Commit `91e678a` (Hauptzweig, 21.10.2026), 3D-Version in Godot 4.7.2, Karte „Burg“, 1 gegen 1, Grafikstufe „Hoch“, soweit nicht anders angegeben.

## So sind die Bilder entstanden

- Das **unveränderte** Spiel lief in einer Kopie des Projekts. Ein Zusatzskript außerhalb des Spiels hat Held, Monster und Kamera aufgestellt und die Bilder gespeichert. Keine Farbe, kein Modell, kein Licht und keine Einstellung wurde verschönert, die Bilder wurden nicht nachbearbeitet (nur in JPG umgewandelt, bei `10c` wurde leerer Rand abgeschnitten).
- **Es lief keine Partie.** Wellen und Bots waren angehalten. Kampfszenen sind **gestellt**: Figuren, Lebensstände und Zahlen wurden zum Zeigen gesetzt. So sieht das Spiel aus, aber nicht zwingend genau diese Situation.
- Gezeichnet hat ein Rechner ohne Grafikkarte (Vulkan in Software). Kleine Abweichungen zu deinem PC sind möglich, zum Beispiel bei Kantenglättung und Texturfilterung.
- Der Godot-Editor hatte das Projekt vorher **nicht** importiert. Texturen sind deshalb ohne Mipmaps geladen, so wie beim Start über die `.bat` auf einem frischen Projekt.
- Bilder mit Oberfläche in 2560×1440 entsprechen der Aufteilung des normalen 1280×720-Fensters in doppelter Schärfe. Die Bilder 19a und 19b zeigen dagegen die Oberfläche in ihrer echten Größe bei hoher Auflösung.
- Nahaufnahmen (05 bis 09, 18): gleiche Modelle, gleiche Größe und gleiches Licht wie im Spiel, aber mit **freier Kamera** auf Augenhöhe. Im Spiel sieht man die Figuren nur von schräg oben. Alles, was weiter als 60 m entfernt ist, wurde weggelassen, um Rechenzeit zu sparen. Darum fehlt der Wald im Hintergrund.
- Bei den Fähigkeiten (15) stehen neun Pilzlinge als Übungsziele mit 4.000 Leben da, damit sie nicht sofort umfallen. Der Held hat Level 12 und keine Items. Die Schadenszahlen sind die des Spiels, bei Fähigkeiten mit Prozentschaden hängen sie aber von diesen 4.000 Leben ab. **Nicht als Balance-Werte verwenden.**

## Menüs

| Datei | Inhalt | Größe |
|---|---|---|
| `01_hauptmenue.jpg` | Hauptmenü nach dem Start | 2560×1440 |
| `02_klassenauswahl_caster.jpg` | Klassenauswahl, Caster gewählt | 2560×1440 |
| `02_klassenauswahl_damage.jpg` | Klassenauswahl, Damage gewählt | 2560×1440 |
| `02_klassenauswahl_tank.jpg` | Klassenauswahl, Tank gewählt | 2560×1440 |
| `02z_optionen.jpg` | Optionen | 2560×1440 |

## Spielfeld

| Datei | Inhalt | Größe |
|---|---|---|
| `03a_spielfeld_start_mit_ui.jpg` | Spielstart: Held steht hinter dem Burgtor und ist fast verdeckt | 2560×1440 |
| `03b_spielfeld_stadt_mit_ui.jpg` | **Normale Spielansicht**, Stadtabschnitt | 2560×1440 |
| `03c_spielfeld_felder_mit_ui.jpg` | Normale Spielansicht, Felder | 2560×1440 |
| `04a_ohne_ui_burghof.jpg` | Burghof ohne Oberfläche. Graue Splitter = Vögel | 2560×1440 |
| `04b_ohne_ui_tor.jpg` | Tor ohne Oberfläche. Graue Splitter = Vögel | 2560×1440 |
| `04c_ohne_ui_stadt.jpg` | Stadt ohne Oberfläche | 2560×1440 |
| `04d_ohne_ui_felder.jpg` | Felder ohne Oberfläche | 2560×1440 |
| `04e_ohne_ui_wald_spawn.jpg` | Waldrand, hier kommen die Monster heraus (Sicht stark verdeckt) | 2560×1440 |
| `04f_ohne_ui_lager_gesendete_monster.jpg` | Lager der gesendeten Monster (hier leer) | 2560×1440 |
| `04g_uebersicht_karte_ganz.jpg` | Ganze Karte. **Freie Kamera**, im Spiel nicht erreichbar | 2560×1440 |
| `04h_burghof_augenhoehe.jpg` | Burghof auf Augenhöhe. **Freie Kamera** | 2560×1440 |
| `04i_stadt_augenhoehe.jpg` | Stadt auf Augenhöhe. **Freie Kamera**, der Lebensbalken ist aus dieser Richtung verschoben | 2560×1440 |

## Tank

| Datei | Inhalt | Größe |
|---|---|---|
| `05_tank_a_vorn_seite_hinten.jpg` | Tank: vorne, Seite, hinten, Seite | 2560×1440 |
| `05_tank_b_nah.jpg` | Tank: nah, schräg von vorn | 2560×1440 |
| `05_tank_c_gesicht.jpg` | Tank: Kopf und Schultern | 2560×1440 |
| `05_tank_d1_animationen.jpg` | Tank: Animationen, Teil 1 | 2560×1440 |
| `05_tank_d2_animationen.jpg` | Tank: Animationen, Teil 2 | 2560×1440 |

## Damage

| Datei | Inhalt | Größe |
|---|---|---|
| `06_damage_a_vorn_seite_hinten.jpg` | Damage: vorne, Seite, hinten, Seite | 2560×1440 |
| `06_damage_b_nah.jpg` | Damage: nah, schräg von vorn | 2560×1440 |
| `06_damage_c_gesicht.jpg` | Damage: Kopf und Schultern | 2560×1440 |
| `06_damage_d1_animationen.jpg` | Damage: Animationen, Teil 1 | 2560×1440 |
| `06_damage_d2_animationen.jpg` | Damage: Animationen, Teil 2 | 2560×1440 |

## Caster

| Datei | Inhalt | Größe |
|---|---|---|
| `07_caster_a_vorn_seite_hinten.jpg` | Caster: vorne, Seite, hinten, Seite | 2560×1440 |
| `07_caster_b_nah.jpg` | Caster: nah, schräg von vorn | 2560×1440 |
| `07_caster_c_gesicht.jpg` | Caster: Kopf und Schultern | 2560×1440 |
| `07_caster_d1_animationen.jpg` | Caster: Animationen, Teil 1 | 2560×1440 |
| `07_caster_d2_animationen.jpg` | Caster: Animationen, Teil 2 | 2560×1440 |

## Normale Monster

| Datei | Inhalt | Größe |
|---|---|---|
| `08_archer_animationen.jpg` | Dornspinne (Schütze): Ruhe, zweimal Laufen, Angriff | 2560×1440 |
| `08_archer_vorn_seite_hinten.jpg` | Dornspinne (Schütze): vorne, Seite, hinten, Seite | 2560×1440 |
| `08_fast_animationen.jpg` | Pestratte (Läufer): Ruhe, zweimal Laufen, Angriff | 2560×1440 |
| `08_fast_vorn_seite_hinten.jpg` | Pestratte (Läufer): vorne, Seite, hinten, Seite | 2560×1440 |
| `08_grunt_animationen.jpg` | Pilzling (Grunt): Ruhe, zweimal Laufen, Angriff | 2560×1440 |
| `08_grunt_vorn_seite_hinten.jpg` | Pilzling (Grunt): vorne, Seite, hinten, Seite | 2560×1440 |
| `08_monster_normal_uebersicht.jpg` | Alle vier normalen Monster mit Höhe im Spiel | 2560×1440 |
| `08_tank_animationen.jpg` | Borkengolem (Brocken): Ruhe, zweimal Laufen, Angriff | 2560×1440 |
| `08_tank_vorn_seite_hinten.jpg` | Borkengolem (Brocken): vorne, Seite, hinten, Seite | 2560×1440 |

## Elite und Boss

| Datei | Inhalt | Größe |
|---|---|---|
| `09_boss_a_vorn_und_seite.jpg` | Gifthydra (Boss): vorne und Seite | 2560×1440 |
| `09_boss_b_hinten_und_seite.jpg` | Gifthydra (Boss): hinten und Seite | 2560×1440 |
| `09_boss_c_laufen_und_angriff.jpg` | Gifthydra (Boss): Laufen und Angriff | 2560×1440 |
| `09_elite_animationen.jpg` | Sumpftroll (Elite): Ruhe, zweimal Laufen, Angriff | 2560×1440 |
| `09_elite_und_boss_uebersicht.jpg` | Elite und Boss, links Pilzling als Größenvergleich | 2560×1440 |
| `09_elite_vorn_seite_hinten.jpg` | Sumpftroll (Elite): vorne, Seite, hinten, Seite | 2560×1440 |

## Shop, Inventar, Leiste, Sendemenü

| Datei | Inhalt | Größe |
|---|---|---|
| `10a_shop.jpg` | Shop, Empfehlungen | 2560×1440 |
| `10b_shop_reiter2.jpg` | Shop, alle Items | 2560×1440 |
| `10c_alle_item_symbole.jpg` | Alle 44 Item-Symbole (Testansicht des Spiels) | 1860×820 |
| `11_inventar_ausschnitt.jpg` | Rucksack, Ausschnitt | 460×400 |
| `11_inventar_ganzes_bild.jpg` | Rucksack gefüllt, unten rechts | 2560×1440 |
| `12_faehigkeitenleiste_ausschnitt.jpg` | Fähigkeitenleiste, Ausschnitt | 1370×400 |
| `12a_faehigkeitenleiste_ganzes_bild.jpg` | Fähigkeitenleiste, Held Stufe 6 | 2560×1440 |
| `12b_faehigkeit_hinweis.jpg` | Hinweisfenster einer Fähigkeit | 2560×1440 |
| `12c_spielmenue_esc.jpg` | Pausenmenü (Esc) | 2560×1440 |
| `13_monster_sendemenue_ausschnitt.jpg` | Monster-Sendemenü, Ausschnitt | 540×490 |
| `13b_minimap_ausschnitt.jpg` | Minimap, Ausschnitt | 520×560 |

## Lebensbalken und Kampfanzeigen

| Datei | Inhalt | Größe |
|---|---|---|
| `14a_lebensbalken_kampfanzeigen.jpg` | Lebensbalken und Zahlen, gestellte Szene | 2560×1440 |
| `14b_bossleiste_meldung.jpg` | Boss mit Leiste und Warnmeldung, gestellt | 2560×1440 |
| `14c_wenig_leben_roter_rand.jpg` | Held mit wenig Leben, gestellt | 2560×1440 |

## Fähigkeiten und Effekte

| Datei | Inhalt | Größe |
|---|---|---|
| `15_caster_e_1.jpg` | Caster, Kettenblitz, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_caster_e_2.jpg` | Caster, Kettenblitz, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_caster_q_1.jpg` | Caster, Feuerfeld Rang 5 mit Meteor, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_caster_q_2.jpg` | Caster, Feuerfeld Rang 5 mit Meteor, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_caster_q_3.jpg` | Caster, Feuerfeld Rang 5 mit Meteor, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_caster_q_4.jpg` | Caster, Feuerfeld Rang 5 mit Meteor, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_blitz_1.jpg` | Caster, Elementar Blitz, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_blitz_2.jpg` | Caster, Elementar Blitz, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_blitz_3.jpg` | Caster, Elementar Blitz, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_blitz_4.jpg` | Caster, Elementar Blitz, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_feuer_1.jpg` | Caster, Elementar Feuer, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_feuer_2.jpg` | Caster, Elementar Feuer, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_feuer_3.jpg` | Caster, Elementar Feuer, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_feuer_4.jpg` | Caster, Elementar Feuer, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_frost_1.jpg` | Caster, Elementar Frost, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_frost_2.jpg` | Caster, Elementar Frost, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_frost_3.jpg` | Caster, Elementar Frost, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_caster_r_frost_4.jpg` | Caster, Elementar Frost, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_caster_w_1.jpg` | Caster, Frostnova, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_caster_w_2.jpg` | Caster, Frostnova, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_caster_w_3.jpg` | Caster, Frostnova, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_damage_e_1.jpg` | Damage, Sprung, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_damage_e_2.jpg` | Damage, Sprung, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_damage_e_3.jpg` | Damage, Sprung, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_damage_e_4.jpg` | Damage, Sprung, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_damage_q_1.jpg` | Damage, Wirbel, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_damage_q_2.jpg` | Damage, Wirbel, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_damage_q_3.jpg` | Damage, Wirbel, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_damage_q_4.jpg` | Damage, Wirbel, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_damage_r_1.jpg` | Damage, Dolchhagel, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_damage_r_2.jpg` | Damage, Dolchhagel, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_damage_r_3.jpg` | Damage, Dolchhagel, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_damage_r_4.jpg` | Damage, Dolchhagel, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_damage_w_1.jpg` | Damage, Giftklingen, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_damage_w_2.jpg` | Damage, Giftklingen, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_levelaufstieg.jpg` | Levelaufstieg | 2560×1440 |
| `15_tank_e_1.jpg` | Tank, Schildwurf, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_tank_e_2.jpg` | Tank, Schildwurf, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_tank_e_3.jpg` | Tank, Schildwurf, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_tank_e_4.jpg` | Tank, Schildwurf, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_tank_q_1.jpg` | Tank, Schockwelle Rang 5, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_tank_q_2.jpg` | Tank, Schockwelle Rang 5, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_tank_q_3.jpg` | Tank, Schockwelle Rang 5, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_tank_q_4.jpg` | Tank, Schockwelle Rang 5, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_tank_r_1.jpg` | Tank, Titanenstoß, 0,2 s nach dem Auslösen | 1920×1080 |
| `15_tank_r_2.jpg` | Tank, Titanenstoß, 0,4 s nach dem Auslösen | 1920×1080 |
| `15_tank_r_3.jpg` | Tank, Titanenstoß, 0,9 s nach dem Auslösen | 1920×1080 |
| `15_tank_r_4.jpg` | Tank, Titanenstoß, 1,7 s nach dem Auslösen | 1920×1080 |
| `15_tank_w_1.jpg` | Tank, Eiserne Haut (passiv), 0,2 s nach dem Auslösen | 1920×1080 |

## Viele Monster

| Datei | Inhalt | Größe |
|---|---|---|
| `16_0_monster.jpg` | Vergleichsbild ohne Monster | 2560×1440 |
| `16_100_monster.jpg` | 100 Monster, gestellt | 2560×1440 |
| `16_200_monster.jpg` | 200 Monster, gestellt | 2560×1440 |
| `16_200_monster_ohne_ui_weit.jpg` | 200 Monster, weiter weg, ohne Oberfläche | 2560×1440 |
| `16_25_monster.jpg` | 25 Monster, gestellt | 2560×1440 |
| `16_50_monster.jpg` | 50 Monster, gestellt | 2560×1440 |

## Ergänzungen

| Datei | Inhalt | Größe |
|---|---|---|
| `17_browser_prototyp_start.jpg` | Browser-Prototyp, nur zum Vergleich | 2560×1800 |
| `18_bewohner_npc.jpg` | Bewohner: Schmied, Wache, Bauer, Bäuerin, Bürgerin | 2560×1440 |
| `18_druid_a_vorn_seite_hinten.jpg` | Druide (nicht spielbar): vorne, Seite, hinten, Seite | 2560×1440 |
| `18_druid_b_nah.jpg` | Druide (nicht spielbar): nah, schräg von vorn | 2560×1440 |
| `18_necro_a_vorn_seite_hinten.jpg` | Nekromant (nicht spielbar): vorne, Seite, hinten, Seite | 2560×1440 |
| `18_necro_b_nah.jpg` | Nekromant (nicht spielbar): nah, schräg von vorn | 2560×1440 |
| `18_ranger_a_vorn_seite_hinten.jpg` | Waldläufer (nicht spielbar): vorne, Seite, hinten, Seite | 2560×1440 |
| `18_ranger_b_nah.jpg` | Waldläufer (nicht spielbar): nah, schräg von vorn | 2560×1440 |
| `19a_1920x1080_oberflaeche_normal.jpg` | Echte Größe bei 1920×1080, Oberfläche „Normal“ | 1920×1080 |
| `19b_2560x1440_oberflaeche_normal.jpg` | Echte Größe bei 2560×1440, Oberfläche „Normal“ (sehr klein) | 2560×1440 |
| `19c_grafik_niedrig.jpg` | Grafikstufe „Niedrig“ | 1920×1080 |
| `19d_karte_nachtwald.jpg` | Ältere Karte „Nachtwald“ | 1920×1080 |
| `19e_4v4_burgkarte.jpg` | Modus 4 gegen 4, Burgkarte | 1920×1080 |
