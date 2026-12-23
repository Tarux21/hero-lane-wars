# Hero Lane Wars: Grafische und technische Bestandsaufnahme

**Stand:** Commit `91e678a` (21.10.2026), 3D-Version in Godot 4.7.2. Dieses Paket beschreibt nur, was heute da ist. Am Spiel wurde nichts verändert.

## 1. So liest du dieses Paket

| Datei | Inhalt |
|---|---|
| **GRAFIK-BESTANDSAUFNAHME.md** (diese) | Zusammenfassung, Bewertung, Pipeline, offene Punkte |
| `TECHNISCHE-GRUNDLAGEN.md` | Engine, Kamera, wie Figuren, Karte, Effekte und Oberfläche entstehen, Grenzen |
| `ASSET-UEBERSICHT.md` | alle Modelle, Texturen, Symbole mit Zahlen, Herkunft, Lizenz |
| `GRAFIK-PERFORMANCE.md` | gemessene Mengen, unbekannte Werte, Verbesserungen |
| `ASSET-ANFORDERUNGEN.md` | was ein neues Bild, Modell oder Symbol erfüllen muss |
| `RELEVANTE-DATEIEN.md` | Dateien und Codestellen |
| `screenshots/BILDER-UEBERSICHT.md` | Verzeichnis aller Bilder und wie sie entstanden sind |
| `beispiele/` | ein echtes Monster-Modell, kurze Code-Auszüge und das Aufnahmeskript |

**Für einen schnellen Eindruck diese Bilder zuerst:** `03b_spielfeld_stadt_mit_ui`, `05_tank_b_nah`, `06_damage_b_nah`, `07_caster_b_nah`, `08_monster_normal_uebersicht`, `09_elite_und_boss_uebersicht`, `14a_lebensbalken_kampfanzeigen`, `16_100_monster`, `02_klassenauswahl_tank`, `10a_shop`.

**Das Spiel in drei Sätzen:** Der Held verteidigt von schräg oben gesehen eine lange Lane gegen Monsterwellen und schickt selbst Monster zum Gegner. Es gibt drei Klassen (Tank, Damage, Caster) mit je vier Fähigkeiten, einen Item-Shop und Modi von 1 gegen 1 bis 4 gegen 4. Langfristiges Ziel laut `ROADMAP.md`: animierte 3D-Figuren aus der Vogelperspektive mit einem Look „wie LoL/Warcraft“.

## 2. Kurzfassung

**Was gut ist**
- Die Burgkarte ist reich gestaltet: Mauer, Stadt, Felder, Fluss, Bewohner, Tiere.
- Die drei Helden sind saubere, vollständig animierte Modelle und können durch Austausch einer Datei ersetzt werden.
- Der technische Unterbau (Godot, Forward+) kann deutlich mehr, als heute genutzt wird.
- Optik und Spielregeln lassen sich trennen, weil es keine Physik-Kollision gibt: Ein neues Modell ändert keine Trefferfläche.

**Die fünf größten Baustellen**
1. **Stilbruch:** kantige, texturlose Monster neben fein texturierten Helden und Häusern.
2. **Lesbarkeit im Kampf:** Der Boden ist fast weiß überstrahlt, die Monster sind beige und braun, die Helden dunkel und klein. Dächer verdecken viel Bild.
3. **Oberfläche:** funktional, aber grau und flach, ohne Porträts, Hintergründe und eigene Schrift.
4. **Technik beim Laden:** keine Mipmaps, keine Texturkompression, keine vereinfachten Modelle, Texturen mehrfach im Speicher.
5. **Schatten und Geometrie:** 7 bis 14 Millionen Dreiecke je Bild, bevor das erste Monster da ist.

## 3. Bewertung

Ehrlich und ohne Schönung. Skala: 1 = Platzhalter, 5 = passt zu einem fertigen Indie-Spiel. Die Noten sind eine **Einschätzung**, keine Messung.

| Bereich | Note | Urteil |
|---|---|---|
| Charaktermodelle | 3,5 | Aus der Nähe überzeugend. Im Spiel klein und zu dunkel |
| Monster | 2 | Erkennbare Formen, aber Rohbau: keine Texturen, wirken eher niedlich als bedrohlich |
| Erkennbarkeit der Klassen | 2,5 | Tank am Schild gut erkennbar, Damage ist aus der Ferne ein dunkler Fleck |
| Einheitlicher Stil | 1,5 | Drei Stile gleichzeitig: PBR-Figuren, flache Comic-Pflanzen, kantige Farbflächen-Monster |
| Beleuchtung | 2 | Freundlich und hell, aber überbelichteter Boden und zu dunkle Rüstungen |
| Schatten | 3 | Vorhanden und stimmig, ferne Kanten gezackt, sehr teuer |
| Texturen | 3 | Gebäude gut, Boden nur Muster, Monster gar nichts. Flimmern in der Ferne |
| Farben | 2 | Hoch gesättigte Umgebung zieht mehr Blick auf sich als Helden und Monster |
| Animationen | 3 | Helden ordentlich, Monster knapp (3 Stück, kein Treffer, kein Tod) |
| Effekte | 2,5 | Caster stark, Damage fast unsichtbar. Zwei Effekte passen nicht mehr zu den Modellen |
| Übersicht im Kampf | 2 | Balken und Zahlen helfen, der Kontrast Figur zu Boden fehlt |
| Lesbarkeit der Oberfläche | 3 | Texte klar, aber klein bei hoher Auflösung |
| Menüs | 2 | Verständlich, aber leer und ohne Fantasy-Stimmung |
| Viele Monster | 1,5 | Bei 50 noch lesbar, bei 100 überdecken Balken und Oberfläche die Figuren |
| Gesamtstimmung | 2,5 | Hübsche Sommerlandschaft, wenig Gefahr und Dramatik |

### 3.1 Technische Mängel
Dinge, die unabhängig vom Geschmack falsch oder unfertig sind. **Nichts davon wurde behoben**, das war nicht Teil des Auftrags.

| Nr. | Mangel | Beleg | Ursache |
|---|---|---|---|
| T1 | Fliegende Dolche des Damage sind dunkle, glatte Stäbe statt Dolche | `15_damage_q_1`, `15_damage_q_2` | `fx.gd:1707` sucht den Dolch im alten Modell, findet ihn nicht und nimmt einen einfachen Quader |
| T2 | Der geworfene Schild ist schwarz-violett, der getragene blau | `15_tank_e_2`, `05_tank_a…` | `fx.gd:1123` baut den alten Schild |
| T3 | Rüstungen und Metall fast schwarz | `05_tank_a…`, `05_tank_b…` | Metall braucht eine Umgebung zum Spiegeln. Der Himmel ist nur eine Farbfläche (`game.gd:572`). In einer leeren Testszene mit Himmel wird die Rüstung sichtbar heller |
| T4 | Boden überstrahlt, Pflaster fast weiß | `03b`, `04c`, `04d` | helle Bodenfarben, Sonne 1,35 und Umgebungslicht 0,75 zusammen |
| T5 | Leuchtende Augen und Beulen sind weiße Flecken | `08_*`, `09_*` | Leuchtstärke über dem darstellbaren Bereich |
| T6 | Flimmern und Rauschen bei Holz und Dächern | `04b`, `04g` | keine Mipmaps |
| T7 | Schildstacheln schweben neben dem Rand, die Hand hält den Schild nicht | `05_tank_a…`, `05_tank_c…`, `05_tank_d1_animationen` | Zusammenbau in `make_heroes.py` |
| T8 | Oberschenkelplatten sind bei breitem Stand zwischen den Beinen verbunden | `05_tank_b_nah` | Knochengewichte des Rüstungsteils |
| T9 | Vögel fliegen als große graue Dreiecke dicht vor der Kamera | `04a`, `04b` | einfache Form aus zwei Dreiecken, Flughöhe nahe der Kamera (`map_burg.gd:870`) |
| T10 | Türkise Scheiben (Teamfarbe unter jedem Helden und am Tor) sind deckend und überstrahlt, sie sehen wie Löcher im Boden aus | `04a`, `04b`, `15_levelaufstieg` | zu hell und ohne Transparenz (`game.gd:1444`, `map_burg.gd:461`) |
| T11 | Held beim Start fast unsichtbar hinter dem Tor | `03a`, `04b` | Dächer und Mauer werden nicht ausgeblendet |
| T12 | Baumkronen verdecken den Monster-Eingang | `04e` | gleiche Ursache |
| T13 | Harte, gezackte Kanten an Wegen und Lichtungen, blockiges Rauschen im Feldweg | `04c`, `04e` | Shader-Übergänge |
| T14 | Nebelwand der Gegnerseite hat eine harte Kante, Dächer und Pflanzen ragen heraus | `04g`, `08_*` | einfache halbdurchsichtige Fläche |
| T15 | Kein Himmel, nur Blau | alle Nahaufnahmen | in der normalen Spielkamera kaum zu sehen |
| T16 | Oberfläche wächst nicht mit der Auflösung | `19b` | Größe nur von Hand in den Optionen einstellbar |
| T17 | R-Feld der Fähigkeitenleiste sitzt versetzt, Leerraum darunter | `12_…ausschnitt` | Anordnung in `hud_stein.gd` |
| T18 | Klassenmenü beschreibt „Meteoritenregen“, die Fähigkeit heißt „Elementar“ | `02_klassenauswahl_caster` | veralteter Text in den Regeldaten (`index.html:268`). Nur dort ändern und neu exportieren, nie in `daten.json` |
| T19 | Magier hat einen kahlen Oberkopf mit harter Haarkante, obwohl lange Haare aufgesetzt sind | `07_caster_b_nah`, `07_caster_c_gesicht` | Haarteil sitzt auf dem männlichen Kopf zu tief. Bei der Druidin (`18_druid_b_nah`) passt dieselbe Frisur |
| T20 | Zauberstab leuchtet aus manchen Winkeln grell golden | `07_caster_a…`, dritte Figur | Spiegelung der Sonne auf Metall plus Leuchteffekt (Vermutung) |
| T21 | Beim Levelaufstieg liegt „LEVEL 2“ genau über „Lv 2“ | `15_levelaufstieg` | gleiche Höhe über der Figur |
| T22 | Oben steht „Eure Statue: intakt“, auf der Burgkarte ist es aber ein Tor | `03a`, `03b` | Text stammt von der alten Karte |
| T23 | Im Damage-Design sind leere Rucksackfelder unsichtbar (dunkel auf dunkel) | `12a` gegen `03a` | Palette in `hud_stein.gd:12` |
| T24 | Symbol der Fähigkeit R (Dolchhagel) ragt aus seinem Rahmen | `12a`, `02_klassenauswahl_damage` | Zeichnung in `skill_icon.gd` größer als das Feld |
| T25 | Fette Überschriften in Hinweisfenstern haben Löcher in den Buchstaben | `12b_faehigkeit_hinweis` („Wirbel“) | keine echte Fettschrift vorhanden, Godot verdickt die Standardschrift künstlich (`hud_stein.gd:412`) |
| T26 | Der Kasten mit Welle und Zeit liegt dauerhaft über der Lane und verdeckt anrückende Monster, Balken und Schadenszahlen. Hinweise wie „Skillpunkt frei“ (solange ein Punkt offen ist) kommen dazu | `14a_lebensbalken_kampfanzeigen` | Der Held steht in der Bildmitte, die Monster kommen von oben, genau dort sitzt die Anzeige |
| T27 | Die Bossleiste liegt über der Zeitanzeige und halb über dem Teamleben | `14b_bossleiste_meldung` | feste Position 46–70 Pixel (`game.gd:1128`), der Kasten mit Welle und Zeit belegt denselben Platz |
| T28 | Elementare sind englisch beschriftet („Fire“, „Frost“, „Lightning“), der Rest des Spiels ist deutsch | `15_caster_r_feuer_4`, `15_caster_r_blitz_4` | interner Name wird direkt angezeigt (`game.gd:1978`) |
| T29 | Leuchtende Effekte brennen auf dem hellen Boden zu weißen Flecken aus oder verschwinden | `15_caster_r_feuer_4`, `15_damage_w_1`, `15_damage_r_4` | Folge von T4: Der Boden ist schon fast weiß, additive Effekte haben keinen Spielraum |
| T30 | Die Erdplatten beim Titanenstoß (R) sind glatte rotbraune Kisten, passen nicht zum beigen Pflaster und bleiben kurz als Striche liegen | `15_tank_r_2`, `15_tank_r_4` | einfache Quader mit fester dunkler Farbe und rotem Schein (`fx.gd:1577`, `fx.gd:1664`) |

### 3.2 Gestaltungsfragen
Geschmack oder Richtung. Hier sollten Projektinhaber und ChatGPT gemeinsam entscheiden.

- **Stimmung:** heller Sommertag gegen Belagerung. Beides geht, es sollte aber eine Entscheidung sein.
- **Monster:** Pilzling und Ratte wirken niedlich. Soll das Spiel gemütlich oder bedrohlich sein?
- **Farbzuordnung:** In der Oberfläche ist Damage schwarz-rot und Caster violett. Am Modell trägt Damage aber Dunkelviolett mit wenig Rot und der Caster Dunkelblau mit Orange. Eine feste Leitfarbe je Klasse, am Modell, im Effekt und in der Oberfläche, würde sofort helfen.
- **Proportionen:** Realistische Körper sind aus der Höhe schwer zu lesen. Größere Köpfe, Waffen und Schultern sind bei dieser Kamera üblich.
- **Farbgewicht:** Orange Dächer und gelber Weizen sind die kräftigsten Farben im Bild. Üblich ist: Umgebung ruhig, Figuren und Effekte kräftig.
- **Alle drei spielbaren Helden sind Männer.** Vorbereitet sind eine Waldläuferin und eine Druidin.

### 3.3 Helligkeit, an Bildern nachgemessen

Stichproben aus `05_tank_b_nah`, `06_damage_b_nah`, `07_caster_b_nah`, `08_monster_normal_uebersicht` und `09_elite_und_boss_uebersicht`, sonnige Stellen, 0 % = schwarz, 100 % = weiß.

| Fläche | Helligkeit | Folge |
|---|---|---|
| Pflaster, Feldweg | 87–92 % | kaum Spielraum nach oben, Effekte und Licht wirken schwach |
| Sumpftroll, Pestratte | 77–78 % | verschwimmen mit dem Weg |
| Gifthydra, Pilzkappe | 63–64 % | mittlerer Kontrast |
| Borkengolem, Dornspinne | 52–57 % | ausreichender Kontrast, aber beide bräunlich |
| Caster, Damage (Brust) | 18–21 % | Details gehen verloren |
| Tank (Brustpanzer) | 7 % | praktisch schwarz |

Ein Boden mit 35–50 % Helligkeit ließe Platz für hellere **und** dunklere Figuren. Das ist der wirksamste einzelne Schritt für die Übersicht im Kampf.

### 3.4 Einzelne Bereiche

**Helden.** Alle drei stammen aus demselben Baukasten und passen gut zueinander. Der Tank hat die stärkste Silhouette (Schild, Großschwert). Der Damage ist sauber gebaut, geht aber in Dunkelviolett auf Dunkelviolett unter. Der Caster ist durch Kristallstab, weiße Haare und Orange am besten zu erkennen, der Kristall ist aber zu einem weißen Fleck überstrahlt. Auffällig: Die Wache am Tor (`18_bewohner_npc`) ist mit Rot, Weiß und Hörnerhelm besser zu erkennen als der spielbare Tank. Gekaufte Ausrüstung ist am Helden nicht zu sehen.

**Monster.** Die Formen sind klug vereinfacht und die Typen in der Aufstellung unterscheidbar. Auf dem Feld liegen Borkengolem, Dornspinne und Ratte aber in ähnlichen Braun- und Grautönen auf beigem Boden. Nur der Pilzling hebt sich mit seiner roten Kappe ab. Die Hydra ist als Boss an Größe und drei Köpfen klar erkennbar, wirkt durch das überstrahlte Rosa aber wie ein Spielzeug. Wellen-Monster und vom Gegner gesendete Monster sehen gleich aus.

**Karte.** Der stärkste Teil. Auf Augenhöhe (`04h`, `04i`) ist sie sehr ansehnlich. Die Spielkamera zeigt davon hauptsächlich Dächer. Pflanzen sind fast ohne Schattierung und neongrün, wodurch sie flacher wirken als die Gebäude. Zum Vergleich die alte Karte „Nachtwald“ (`19d_karte_nachtwald`): deutlich mehr Stimmung und gute Bühne für Effekte, dafür verschwindet dort der dunkle Tank im dunklen Boden.

**Effekte.** Die Ideen sind gut und je Klasse eigen: aufbrechende Erde beim Tank, Dolche und Gift beim Damage, Feuer, Eis und Blitz beim Caster. Die Wirkung ist aber sehr ungleich:
- **Am besten:** Meteor (`15_caster_q_3`), Eiszacken (`15_caster_w_2`) und Kettenblitz (`15_caster_e_1`). Klare Form, klare Farbe, sofort verständlich.
- **Am schwächsten:** der Damage. Von den Giftklingen (W) sieht man nur einen kurzen blassen Ring, danach nichts mehr. Die Giftwolke beim Sprung (E) und das Feld des Dolchhagels (R) gehen im hellen Boden unter. In Stichproben ändern diese drei Effekte die mittlere Helligkeit ihrer Fläche nur um 1 bis 6 Prozentpunkte.
- **Tank gemischt:** Die Risse der Schockwelle (`15_tank_q_1`) sind gut zu lesen. Der Titanenstoß ist der größte, aber auch gröbste Effekt: Die aufbrechende Erde besteht aus glatten rotbraunen Kisten (`15_tank_r_2`). Die Eiserne Haut (W, passiv) zeigt nur kleine Funken bei Treffern (`fx.gd:1330`), am Helden selbst ist nichts zu sehen (`15_tank_w_1`).
- **Warnzeichen am Boden** (goldener Kreis vor dem Meteor, `15_caster_q_1`) sind auf beigem Untergrund kaum zu sehen. Dasselbe Problem träfe Warnflächen von Bossen.
- **Kanten:** Rauch und Feuer sind am Boden gerade abgeschnitten (`15_caster_q_4`), die Lichtsäule der Elementare hat harte Ränder (`15_caster_r_frost_2`). Weiche Übergänge an Flächen (Soft Particles) nutzt das Spiel nicht.

Dunklere Böden und dunkle Konturen an den Effekten würden hier mehr bringen als neue Effekte.

**Oberfläche.** Alles Nötige ist da und lesbar. Es fehlen die Dinge, die ein Spiel wertig wirken lassen: Hintergrundbild und Logo, Porträts, Monsterbilder im Sendemenü (dort steht nur Text), gestaltete Rahmen, eine passende Schrift. Die gezeichneten Symbole sind einheitlich, aber einfach. Am besten gelöst ist der Shop (`10a_shop`, `10b_shop_reiter2`): klare Gliederung, Rezeptbaum, gute Lesbarkeit. Er überdeckt allerdings die halbe Fähigkeitenleiste.

**Viele Monster.** Bilder `16_25_monster` bis `16_200_monster`, gestellt ohne Partie, dicht beieinander auf etwa einem Bildschirm Länge. Mit 50 Monstern ist das Bild noch lesbar, mit 100 zerfällt es:
- **Die Lebensbalken bilden einen Teppich.** Sie sind so breit wie die Figuren und liegen übereinander. Man sieht Balken, nicht Monster.
- **Falsche Blickfänge:** Am hellsten leuchten die weiße Schnittfläche auf dem Kopf des Borkengolems und die Augen. Die wichtigen Dinge (Elite, wer gerade schießt, wer fast tot ist) gehen unter.
- **Elite kaum hervorgehoben:** Der Sumpftroll ist größer, aber blassgrün auf Beige und ohne Rahmen, Schein oder eigenen Balken.
- **Verdeckung:** Der Kasten mit Welle und Zeit und die Hinweistexte liegen genau über den anrückenden Monstern (`16_100_monster`).
- **Schlecht unterscheidbar:** Spinne und Ratte verschwinden zwischen den anderen. Nur die roten Pilzkappen bleiben klar.

Was am meisten helfen würde: dunklerer Boden, eine Leitfarbe je Monstertyp, Balken nur bei verletzten oder wichtigen Gegnern, ein deutliches Zeichen für Elite und Boss.

## 4. Antworten auf die Einzelfragen

| Frage | Antwort |
|---|---|
| Lassen sich externe 3D-Modelle einbauen? | **Ja**, das passiert schon. GLB in den Ordner legen und, falls nötig, einen Pfad eintragen |
| Welche Formate gehen? | GLB und GLTF direkt. PNG und WebP für Bilder, SVG mit Einschränkung. FBX und OBJ erst in Blender zu GLB umwandeln |
| Haben neue Modelle Einfluss auf Treffer? | Nein, Treffer hängen am Radius in den Regeln, nicht am Modell |
| Was muss ein neuer Held erfüllen? | dasselbe 65-Gelenke-Skelett, sonst funktioniert die Mischung aus Laufen und Angreifen nicht |
| Was muss ein neues Monster erfüllen? | Animationen `Idle`, `Walk`, `Attack`. Skelett beliebig |
| Was ist komplett im Code gemacht? | Effekte, Symbole, Oberfläche, Bodenmuster, Lebensbalken, Minimap |
| Kann ChatGPT direkt nutzbare Dateien liefern? | Bilder für Symbole, Porträts, Hintergründe und Texturvorlagen ja. Fertige animierte Spielmodelle entstehen aus einem Konzeptbild **nicht von selbst**, siehe `ASSET-ANFORDERUNGEN.md` |

## 5. Langfristige Grafikpipeline

Ziel: Neue Klassen, Monster, Items und Effekte einbauen, ohne jedes Mal die Architektur anzufassen.

### Was schon da ist
- Zentrale Zuordnung der Modelle (`HERO_MODEL`, `UNIT_MODEL`): Austausch einer Figur braucht nur eine neue Datei.
- Ein gemeinsames Heldenskelett, damit Animationen für alle Helden gelten.
- Wiederholbare Blender-Skripte für Helden, Monster und Gebäude.
- Startparameter für Kontrollbilder (`--lineup`, `--herolineup`, `--fxtest`, `--itemcatalog`).
- Automatische Tests, die ohne Grafik laufen und Spielregeln absichern.
- Bild-Haken für Item-Symbole.

### Was fehlt
| Nr. | Lücke | Folge heute | Vorschlag |
|---|---|---|---|
| 1 | Verbindliche Stilvorgabe | jedes Asset sieht anders aus | Stilblatt: Farbpalette, Formensprache, Detailgrad, Licht, Beispielfigur |
| 2 | Eine zentrale Tabelle für Klassen | neue Klasse = Änderungen in mindestens fünf Dateien | eine Datei „Darstellung je Klasse“ (Modell, Animationen, Palette, Symbole, Porträt, Texte), getrennt von den Spielwerten |
| 3 | Eine zentrale Tabelle für Monster | nur ein Modell je Typ | dieselbe Idee, mit Varianten (Welle, gesendet, Bossnummer) |
| 4 | Fester Weg für Texturen | keine Mipmaps, keine Kompression, doppelte Texturen | ein gemeinsamer Ladeweg oder echter Godot-Import |
| 5 | Haken für Fähigkeitssymbole, Porträts, UI-Rahmen | nur über Code änderbar | gleiche Lösung wie bei Items, aber mit funktionierendem Laden |
| 6 | Effekte als einzelne, benannte Bausteine | 2094 Zeilen in einer Datei, enge Bindung an alte Modelle | Effekte je Klasse in eigener Datei, Gegenstände (Dolch, Schild) als eigene GLB |
| 7 | Technische Prüfung neuer Assets | Fehler fallen erst im Spiel auf | kleines Prüfskript: Dreiecke, Materialien, Texturgröße, Knochen, Animationsnamen, Lizenz |
| 8 | Bildvergleich vorher/nachher | Sichtprüfung nur von Hand | feste Kamerapunkte, je Änderung ein Bildpaar. Das Aufnahmeskript dieser Bestandsaufnahme liegt als Ausgangspunkt bei (`beispiele/code/aufnahme-skript.gd.txt`) |
| 9 | Leistungsmessung | keine FPS-Zahlen | feste Messszene mit 0 / 50 / 100 / 200 Monstern auf dem echten PC |
| 10 | Lizenzliste | Einträge für neue Pakete fehlen | vor jedem neuen Paket eintragen |

### Ziel-Ablauf für ein neues Asset
Idee → 2–3 Konzepte → Auswahl → 2D-Datei oder Modell nach `ASSET-ANFORDERUNGEN.md` → technische Prüfung → Einbau → Bildvergleich → alle Tests → Freigabe → Lizenz eintragen.

## 6. Trennung vom Balancing

Bei dieser Bestandsaufnahme wurde **nichts am Spiel geändert**: keine Heldenwerte, Monsterwerte, Fähigkeiten, Wirtschaft, Bots, Tests, Teststände oder Spiellogik. Hinzugekommen ist nur der Ordner `docs/grafik-uebergabe/`.

Regeln für alle späteren Grafikarbeiten:
1. Grafikcode liest Spielwerte, schreibt sie aber nie.
2. Eigener Zufall für Optik, nie `randf()` oder `randi()` des Spiels.
3. Größe eines Modells nie über den Radius `r` ändern.
4. Hindernisse im Burghof (`_block()`) nicht verschieben.
5. Dauer von Effekten nicht an Abklingzeiten oder Schaden koppeln.
6. Nach jeder Änderung `Alle-Tests.bat`: jede Zeile „identisch“ oder „OK“.

## 7. Offene Punkte, Einschränkungen und Risiken

| Punkt | Bedeutung |
|---|---|
| **Keine echten Leistungswerte** | FPS, Zeiten und Auslastung sind unbekannt. Es wurde bewusst keine Partie gespielt |
| **Echte Massenschlacht nicht fotografiert** | Die Bilder 16 sind gestellt. Verteilung, Effekte und Überdeckung einer echten Spätphase fehlen |
| **Lizenzen unvollständig** | Für neue Helden, Gebäude, Pflanzen und Tiere fehlen Einträge in `LIZENZEN.md`. Vor einer Veröffentlichung zwingend klären |
| **Export nicht getestet** | Ob das direkte Laden der Modelle in einer exportierten Version klappt, ist offen |
| **Bilder ohne Grafikkarte erzeugt** | kleine Unterschiede zum echten PC möglich |
| **Zielrechner nicht festgelegt** | Ohne Ziel-Hardware bleibt jedes Budget ein Vorschlag |
| **Klang nicht betrachtet** | war nicht Teil des Auftrags |
| **2 gegen 2 und 4 gegen 4** | nur ein Standbild (19e), keine nähere Untersuchung |

## 8. Fragen, die vor dem Stilentwurf beantwortet werden sollten

1. **Stilrichtung:** Sollen die Monster zu den texturierten Helden passen oder alles bewusst flächig und kantig werden? (Laut `ROADMAP.md` ist das Ziel ein Look „wie LoL/Warcraft“.)
2. **Stimmung:** heller Sommertag wie jetzt, oder dramatischer? Bleibt die Burg die einzige Karte?
3. **Zielrechner:** Auf welchem PC soll das Spiel mit 60 Bildern pro Sekunde laufen?
4. **Namen:** Damage oder Schurke, Caster oder Magier?
5. **Herkunft:** Nur eigene und gekaufte Pakete, oder auch KI-erzeugte Bilder und Modelle im fertigen Spiel?
