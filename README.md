# ICHOR

Ein isometrisches Retro-Echtzeitstrategiespiel im Stil von Age of Empires für den Browser, geschrieben in [Blood](https://blood-lang.org).

![Siedlung](docs/bilder/schlacht.png)

**Spielen:** [`dist/ichor.html`](dist/ichor.html) herunterladen und im Browser öffnen. Eine Datei, keine Installation, kein Netz.

## Die Welt

Drei Flotten sind auf einer Gartenwelt gestrandet. Aus Wrackteilen und fremdem Holz bauen sie neu, von der Landung
bis zurück zu den Sternen. Gestritten wird um **Ichor**, das goldene Kristallharz, ohne das kein Schiff springt.

- **Eiserne Synode:** Kirchenstaat der Sternfahrer. Zähe Infanterie, billige Mauern und Türme. Elite: Templer.
- **Freie Drift:** Clans der Gürtelschürfer. Flinke Siedler, günstige Reiterei. Elite: Skiff.
- **Kernbund:** Offiziere der alten Flotte. Weit schießende Schützen, günstigere Zeitalter. Elite: Arkusschütze.

## Spielablauf

Wie in Age of Empires: Siedler sammeln **Nahrung** (Beeren, Graser, Felder), **Holz**, **Erz** und **Ichor** und tragen
alles zum Koloniezentrum oder in Silo, Sägewerk und Schürflager. Wohnmodule schaffen Platz für bis zu 100 Einheiten.
Vier **Zeitalter** (Landung, Siedlung, Schmiedezeit, Sternenzeit) schalten Gebäude, Truppen und Technologien frei.
**Mauern, Tore, Türme und Festungen** schützen die Siedlung, Brecher und Werfer reißen sie ein. **Relikte** im Archiv
liefern Ichor, in der Wildnis jagen Reißer. Gewonnen hat, wer alle Gebäude der Gegner zerstört.

Gefecht gegen einen bis drei Computergegner, drei Karten, drei Stärken (der Computer verdient als Novize ein Fünftel
weniger, als Erzfeind ein Viertel mehr), 11 Einheiten, 16 Gebäude, 14 Technologien.

## Bedienung

| Eingabe | Wirkung |
|---|---|
| Linksklick, Rahmen, Doppelklick | auswählen, alle gleichen im Bild |
| Rechtsklick | gehen, angreifen, sammeln, jagen, bauen, reparieren, abliefern, Sammelpunkt |
| Q W E R T / A S D F G | Felder der Befehlskarte; bei Siedlern öffnen Q und W die Baulisten |
| Mauer | Maustaste gedrückt halten und ziehen |
| A + Klick | Angriff mit Vorrücken |
| Umschalt + 1–9, dann 1–9 | Gruppen |
| Pfeile, Bildrand, Mitteltaste, Minikarte | Karte bewegen |
| Leertaste, B, Tab | letzter Angriff, Koloniezentrum, untätiger Siedler |
| Entf | Auftrag oder Baustelle abbrechen, eigenes Gebäude abreißen |
| Esc oder P, M, H | Pause, Ton, Berater |

Auf dem Handy: tippen wählt aus, lange drücken gibt Befehle, zwei Finger bewegen die Karte.

## Technik

Simulation, Grafik, Oberfläche, Computergegner und Klang sind vollständig in Blood geschrieben. JavaScript reicht nur Eingaben,
Bild und Ton durch ([`web/index.html`](web/index.html)). Tondateien gibt es keine, an Bildern nur zwanzig kleine
gemeinfreie Oberflächentexturen ([Nachweis](#texturen)):

- **Bild:** 1280×720 in Echtfarben. Gebäude, Figuren und Bäume sind kleine 3D-Modelle, die beim Start mit weichen Schatten zu Sprites gerendert und dabei mit fotografierten Oberflächen (Stein, Ziegel, Holz, Putz, Metall) belegt werden; der Boden wird je Karte aus Gras-, Sand-, Erd- und Pflastertexturen gemalt. Ohne die Texturen (so laufen die Tests) rechnet das Spiel alle Oberflächen selbst.
- **Ton:** Effekte, Stimmen und Musik entstehen Abtastwert für Abtastwert.
- **Simulation:** fester Takt von 30 Schritten pro Sekunde, aus Startwert und Befehlen reproduzierbar.

| Datei in `src/` | Aufgabe |
|---|---|
| `rules` | Werte, Namen und Texte aller Einheiten und Gebäude |
| `world`, `path`, `units`, `command`, `ai` | Simulation |
| `gfx`, `art`, `models` | Bildspeicher, Schrift, Modelle |
| `app`, `input`, `hud`, `screens`, `view`, `ground`, `effects` | Oberfläche und Darstellung |
| `audio` | Klangsynthese und Musik |
| `main` | Schnittstelle zum Browser |

`dev/` enthält gestellte Schlachten und die Balance-Messung für die Tests; das Spiel enthält davon nichts.

## Bauen und testen

Blood 0.0.27 wird gebraucht (Vorabversion, Installation siehe [blood-lang.org](https://blood-lang.org)), dazu Node für die Skripte.

```bash
./build.sh
```

```bash
blood test --release --skip-tag match --engine native
```

Ganze Partien Computer gegen Computer (einige Minuten) und die Siegquoten der Fraktionen:

```bash
blood test --release --tag match --engine native
```

```bash
dev/build.sh balance && node tools/balance.mjs 12
```

Der Browsertest braucht Playwright mit Chromium (bei globaler Installation vorher `export NODE_PATH=$(npm root -g)`):

```bash
node tests/browser.mjs
```

## Texturen

Die Oberflächen in [`assets/textures/`](assets/textures/) stammen von [Poly Haven](https://polyhaven.com) und sind
gemeinfrei ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)). Urheber: Rob Tuytel, Charlotte Baglioni,
Amal Kumar, Dimitrios Savva, Rico Cilliers, Jenelle van Heerden, Matterfield, colormass und eye-candy.xyz.
Datei für Datei mit Quelle und Änderungen: [`assets/textures/CREDITS.md`](assets/textures/CREDITS.md).
Wasser und Laub sind weiterhin berechnet.

Nach dem Ändern einer Textur packt `python3 tools/textures.py` (braucht Pillow) sie neu nach `assets/textures.bin`;
`./build.sh` bettet diese Datei in die Seite ein.
