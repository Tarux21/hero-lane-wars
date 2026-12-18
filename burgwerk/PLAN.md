# Burgwerk – Spielplan

Ein mittelalterliches Aufbauspiel fürs Handy, hochkant, gesteuert mit Antippen. Du gründest als Bürgermeister eine neue Siedlung, baust Warenketten auf, hältst die Bewohner zufrieden und baust eine Burg. Am Ende wirst du König und regierst ein wachsendes Reich aus mehreren Städten.

## Eckdaten

| Punkt | Entscheidung |
|---|---|
| Plattform | Browser-Spiel, läuft auf dem Android-Handy über einen festen Link; Weiterarbeit vom Handy über die Claude-App |
| Ausrichtung und Steuerung | Hochkant, nur Antippen |
| Grafik | Bilderbuch-Stil, leicht schräg von oben, warme Farben |
| Ton | Vorerst keiner |
| Spielform | Karte mit festen Bauplätzen, verschiebbar und zoombar, dazu Menüs für Lager und Zahlen |
| Zeit | Läuft offline weiter, begrenzt durch Lagerplatz und eine Höchstdauer (Vorschlag: 8 Stunden) |
| Spieldauer bis König | Etwa ein Monat oder länger, bei mehreren kurzen Runden am Tag |
| Speichern | Automatisch im Claude-Konto, zusätzlich eine Sicherung im Handy-Browser |

## Bedienung

- Oben eine Leiste mit Gold, wichtigen Rohstoffen, Einwohnern und Zufriedenheit.
- Unten eine feste Leiste mit fünf Reitern: **Karte, Bauen, Lager, Krone, Reich**.
- **Bauen** und **Krone** öffnen sich als Blatt, das von unten über die Karte geschoben wird.
- **Lager** und **Gebäude-Info** öffnen sich als geteilter Bildschirm: oben die Karte, unten das Menü. In der Gebäude-Info bleibt das angetippte Gebäude oben markiert, unten stehen Stufe, Arbeiter, Produktion, Ausbau und der Pause-Knopf.

## Kernschleife

1. Rohstoffe gewinnen: Holz, Stein, Lehm, Erz, Getreide und so weiter.
2. In Warenketten zu Gütern weiterverarbeiten: Brot, Kleidung, Bier, Werkzeug und so weiter.
3. Die Wünsche der Bewohner erfüllen. Zufriedene Bewohner zahlen mehr Steuern, und Steuern bringen Gold.
4. Mit Gold und Baustoffen neu bauen und ausbauen und neue Gebiete erschließen.
5. Aufträge der Krone erfüllen. Das bringt den nächsten Stadtrang und Titel sowie neue Gebäude und Wünsche.

## Waren (17 in der Hauptstadt)

| Kette | Ablauf |
|---|---|
| Bauholz | Holzfäller → **Holz** → Sägewerk → **Bretter** |
| Kohle | Holz → Köhlerei → **Kohle** |
| Stein | Steinbruch → **Stein** |
| Brot | Bauernhof → **Getreide** → Mühle → **Mehl** → Bäckerei → **Brot** |
| Fleisch | Jägerhütte → **Fleisch** |
| Bier | Hopfengarten → **Hopfen**, zusammen mit Getreide → Brauerei → **Bier** |
| Kleidung | Schäferei → **Wolle** → Weberei → **Kleidung** |
| Geschirr | Lehmgrube → **Lehm** → Töpferei → **Geschirr** |
| Eisen | Erzmine → **Erz**, zusammen mit Kohle → Schmelze → **Eisen** |
| Werkzeug | Eisen und Kohle → Werkzeugschmied → **Werkzeug** |
| Waffen | Eisen und Kohle → Waffenschmied → **Waffen** |

Gold ist keine Ware im Lager, sondern die Währung. Es kommt aus Steuern und aus dem Verkauf von Überschüssen am Markt.

Diese Waren gibt es **nur in Tochterstädten**: Fisch aus dem Fischerdorf, Salz aus der Bergstadt, Wein aus dem Weinort.

## Stadtränge, Titel und Wünsche

| Rang | Titel | Neue Wünsche | Wohnhaus |
|---|---|---|---|
| Weiler | Bürgermeister | Fleisch, Holz zum Heizen im Winter, Brunnen | Holzhütte |
| Dorf | Vogt | Brot, Kleidung, Kapelle | Fachwerkhaus |
| Marktflecken | Baron | Bier, Geschirr, Markt, Taverne | Fachwerkhaus, groß |
| Stadt | Graf | Fisch, Kirche, Heiler; Tochterstädte werden frei | Steinhaus |
| Residenzstadt | Herzog | Wein, Salz, Badehaus | Bürgerhaus |
| Königsstadt | König | Fertige Burg und letzter Auftrag der Krone | Bürgerhaus, prächtig |

- Es gibt eine einzige Bevölkerung, keine Bevölkerungsklassen. Jeder neue Rang bringt neue Wünsche für alle.
- Aufstieg: Für den nächsten Titel stellt die Krone einen Auftrag, zum Beispiel „Liefere 200 Brot“, „Baue 3 Türme“ oder „Erreiche 150 Einwohner“.
- Zufriedenheit ist ein Wert pro Stadt, der sich aus den erfüllten Wünschen ergibt. Unzufriedenheit eskaliert in Stufen:
  1. Die Steuern sinken.
  2. Hält es länger an, ziehen Einwohner weg und es fehlen Arbeiter.
  3. Bei langer, starker Unzufriedenheit kommt es zu Streiks: Einzelne Betriebe stehen still. Im äußersten Fall gibt es einen Aufstand mit Schaden in der Stadt. Den Rang verlierst du dabei nicht.

## Gebäude

- **Betriebe:** Holzfäller, Sägewerk, Köhlerei, Steinbruch, Bauernhof, Mühle, Bäckerei, Jägerhütte, Hopfengarten, Brauerei, Schäferei, Weberei, Lehmgrube, Töpferei, Erzmine, Schmelze, Werkzeugschmied, Waffenschmied.
- **Dienstgebäude:** Brunnen, Kapelle, Kirche, Markt, Taverne, Heiler, Feuerwache, Badehaus, Kaserne mit Stadtwache.
- **Verwaltung:** Rathaus (Zentrum), Lagerhaus (Ausbau erhöht den Lagerplatz pro Ware), Kontor (für Handelsrouten, ab „Stadt“).
- **Wohnhäuser:** Sie bringen Einwohner und Steuern und wachsen mit dem Stadtrang mit.
- **Ausbau:** Jedes Gebäude hat 5 Stufen. Jede Stufe produziert mehr, braucht mehr Arbeiter und sieht anders aus. Beim Bauernhof zum Beispiel: kleines Feld → 2 Felder → mit Scheune → mit Ochsengespann → Gutshof.
- **Ortsbindung:** Manche Gebäude passen nur auf bestimmte Bauplätze. Die Mühle steht am Fluss, Holzfäller und Jäger am Wald, Steinbruch, Lehmgrube und Erzmine am Hang.
- **Bauen:** Jeder Bau kostet Gold, Baustoffe und Bauzeit. Es gibt beliebig viele Baustellen gleichzeitig. Solange gebaut wird, steht ein Gerüst auf dem Platz.

## Arbeiter

- Jeder Betrieb braucht Arbeiter. Freie Einwohner verteilen sich automatisch nach Wichtigkeit: zuerst Nahrung, dann Baustoffe, dann alles andere.
- Mit dem Pause-Knopf legst du einen Betrieb still. Seine Arbeiter gehen dann woanders hin.

## Karte und Gebiete

- Zu Beginn gibt es nur eine Lichtung am Fluss mit wenigen Bauplätzen.
- Neue Gebiete schaltest du mit Gold und Baustoffen frei: Wald roden, Sumpf trockenlegen, den Hang erschließen, den Burghügel freimachen. Dort entstehen neue Bauplätze.
- Jeder Bau und jeder Ausbau verändert das Bild sichtbar, sodass man die Stadt wachsen sieht.

## Lager

- Alle Waren liegen in einem zentralen Stadtlager mit begrenztem Platz pro Ware. Ausbauen lässt es sich über das Lagerhaus.
- Ist das Lager für eine Ware voll, steht der zugehörige Betrieb still. Das begrenzt auch den Fortschritt, während das Spiel geschlossen ist.

## Feinde und Verteidigung

- Ab und zu ziehen Raubritter, Wölfe oder später feindliche Trupps heran. Ein Countdown kündigt sie an.
- Die Verteidigungsstärke ergibt sich aus Stadtwachen (brauchen Waffen und Fleisch), Mauern und Türmen. Sie wird mit der Stärke des Angriffs verglichen.
- Ist die Verteidigung zu schwach, werden Waren gestohlen oder ein Gebäude wird beschädigt und muss repariert werden. Den Ablauf zeigt eine kurze Szene auf der Karte.

## Die Burg

Sie ist ein Großprojekt in Bauabschnitten:
Palisade → Steinmauer → Tortürme → Wehrtürme → Bergfried → Palas.
Jeder Abschnitt ist sichtbar und erhöht die Verteidigung. Die fertige Burg ist Voraussetzung für den Königstitel.

## Ereignisse

- **Jahreszeiten:** Im Winter wächst kein Getreide und Holz wird zum Heizen gebraucht. Die Karte wird verschneit.
- **Wanderhändler:** Er kommt für kurze Zeit mit seltenen Waren oder Tauschangeboten.
- **Unglücke:** Missernte, Feuer und Seuche. Brunnen, Feuerwache und Heiler schützen davor.
- **Feste:** Markttag, Turnier oder Erntedank kosten Waren und bringen eine Weile mehr Zufriedenheit und Steuern.

## Tochterstädte und Handel

- Ab dem Rang „Stadt“ kannst du Tochterstädte gründen: Fischerdorf (Küste), Bergstadt (Salz und Erz), Weinort (Hänge). Weitere können später dazukommen.
- Jede ist eine volle Stadt auf einer eigenen, kleineren Karte mit Rängen, Wünschen und Bauplätzen. Jede hat eine Spezialität und kann bis zur Königsstadt wachsen.
- Die Städte sind aufeinander angewiesen. Das Fischerdorf braucht Werkzeug aus der Hauptstadt und Salz aus der Bergstadt, die Bergstadt braucht Brot und Fisch.
- **Handelsrouten:** Im Kontor legst du fest, was wohin geht, zum Beispiel „Fischerdorf → Hauptstadt: 20 Fisch“. Ochsenkarren oder Schiffe fahren mit Fahrzeit. Auf einer Reichskarte sieht man sie fahren. Mehr Karren bedeuten mehr Durchsatz.

## Endspiel (ohne Prestige-Neustart)

- **Tochterstädte**, wie oben beschrieben: Das Reich wächst weiter.
- **Großbauten:** Kathedrale, Königspalast, Turnierplatz, Hafen und Bibliothek. Sie verbrauchen in vielen Bauabschnitten riesige Warenmengen und bringen dafür dauerhafte Boni.
- **Endlose Dynastie:** Nach dem Königstitel kommen endlose Aufträge der Krone mit steigender Schwierigkeit und Belohnung. Dazu gibt es eine Chronik deiner Herrschaft mit Jahren, Rekorden und Erfolgen.

## Technik

- Ein Browser-Spiel aus HTML, JavaScript und Canvas/SVG. Es läuft im Android-Browser über einen festen Link, ohne Installation.
- Die Gebäude werden im Code gezeichnet (SVG), es braucht keine Bilddateien. So lässt sich jede Ausbaustufe leicht ändern.
- Alle Spielwerte stehen gesammelt oben in einer Datei: Kosten, Produktionszeiten, Wünsche, Ränge. So lässt sich die Balance leicht anpassen.
- Es gibt ein Balance-Testskript, das das Spiel im Schnelldurchlauf simuliert und prüft, ob der Weg zum König ungefähr einen Monat dauert.
- Der Spielstand wird im Claude-Konto gespeichert. Er bleibt bei Updates erhalten, und alte Spielstände werden bei Änderungen umgewandelt.
- Der Quellcode liegt dauerhaft im Repo unter `burgwerk/`.

## Bauphasen

Vor jeder sichtbaren Neuerung gibt es 2–3 Varianten zum Anschauen. Umgesetzt wird erst nach deiner Wahl.

1. **Grundgerüst „Weiler“:** Lichtung mit Bauplätzen, Rathaus, Lager, Holzfäller, Steinbruch, Jägerhütte, Brunnen, Holzhütten, Steuern, Bauzeit, Ausbaustufen, Speichern, Offline-Fortschritt. *Ergebnis: Das erste spielbare Stück.*
2. **Dorf und Marktflecken:** Ketten für Brot, Kleidung, Bier und Geschirr, Sägewerk, Dienstgebäude, Zufriedenheit mit ihren Stufen, Arbeiter mit Pause-Knopf, Aufträge der Krone, Gebietsfreischaltung.
3. **Eisen und Verteidigung:** Erzmine, Köhlerei, Schmelze, Schmiede, Kaserne, Überfälle, Burgabschnitte.
4. **Ereignisse:** Jahreszeiten, Wanderhändler, Unglücke, Feste.
5. **Reich:** Tochterstädte, Kontor, Handelsrouten, Reichskarte.
6. **Endspiel:** Königstitel, Großbauten, Dynastie und Chronik, Feinabstimmung der Balance auf etwa einen Monat.

## Noch offen, wird später entschieden

- Genaue Zahlen für Kosten, Zeiten und Produktion. Die kommen aus dem Balance-Test.
- Die genaue Grenze für Offline-Fortschritt. Vorschlag: 8 Stunden, durch Upgrades erweiterbar.
