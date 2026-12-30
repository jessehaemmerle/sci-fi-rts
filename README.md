# ICHOR

Ein isometrisches Retro-Echtzeitstrategiespiel für den Browser, geschrieben in [Blood](https://blood-lang.org).

![Schlacht](docs/bilder/schlacht.png)

**Spielen:** [`dist/ichor.html`](dist/ichor.html) herunterladen und im Browser öffnen. Eine Datei, keine Installation, kein Netz.

## Die Welt

Im 29. Jahrhundert treibt jenseits des Neptun der Leichnam eines Gottes. Sein kristallisiertes Blut, das **Ichor**,
treibt jedes Schiff der Menschheit an, sein **Mark** jede Waffe. Gekämpft wird auf seinem Körper.

- **Eiserne Synode:** ein Kirchenstaat in Kathedralpanzern. Teuer, zäh, langsam. Die *Litanei* heilt und schützt.
- **Freie Drift:** Gürtler-Clans auf Beutezug. Billig, schnell, große Reichweite. Der *Trümmerwurf* fällt aus dem Orbit.
- **Der Körper:** Jeder Abbau hebt den **Puls**. Bei 25, 50 und 75 jagen Antikörper den gierigsten Spieler.
  Bei 100 schlägt das Herz: Alle Gebäude reißen, und der Herzwächter erwacht.

Gefecht gegen einen bis drei Computergegner, drei Schlachtfelder, drei Stärken (der Computer verdient als Novize rund ein Drittel weniger, als Erzfeind ein Viertel mehr), 14 Einheiten, 16 Gebäude.

## Bedienung

| Eingabe | Wirkung |
|---|---|
| Linksklick, Rahmen, Doppelklick | auswählen, alle gleichen im Bild |
| Rechtsklick | bewegen, angreifen, abbauen, reparieren, Sammelpunkt |
| Q W E R T / A S D F G | Felder der Befehlskarte |
| A + Klick | Angriff mit Vorrücken |
| V | Fraktionskraft |
| Umschalt + 1–9, dann 1–9 | Gruppen |
| Pfeile, Bildrand, Mitteltaste, Minikarte | Karte bewegen |
| Leertaste, B, Tab | letzter Angriff, Basis, untätiger Arbeiter |
| Esc oder P, M, H | Pause, Ton, Berater |

Auf dem Handy: tippen wählt aus, lange drücken gibt Befehle, zwei Finger bewegen die Karte.

## Technik

Simulation, Grafik, Oberfläche, Computergegner und Klang sind vollständig in Blood geschrieben. JavaScript reicht nur Eingaben,
Bild und Ton durch ([`web/index.html`](web/index.html)). Es gibt keine Bild- oder Tondateien:

- **Bild:** 640×360 Pixel, 256 Farben. Die Figuren sind kleine 3D-Modelle, die beim Start zu Sprites gerendert werden.
- **Ton:** Effekte, Stimmen und Musik entstehen Abtastwert für Abtastwert. Das Tempo folgt dem Puls.
- **Simulation:** fester Takt von 30 Schritten pro Sekunde, aus Startwert und Befehlen reproduzierbar.

| Datei in `src/` | Aufgabe |
|---|---|
| `rules` | Werte, Namen und Texte aller Einheiten und Gebäude |
| `world`, `path`, `units`, `command`, `pulse`, `ai` | Simulation |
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

Ganze Partien Computer gegen Computer (etwa zwei Minuten) und die Siegquoten der Fraktionen:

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
