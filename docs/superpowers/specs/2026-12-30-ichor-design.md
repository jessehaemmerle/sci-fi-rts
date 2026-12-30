# ICHOR – Design

**Ziel:** Ein im Browser spielbares Retro-RTS in der Sprache [Blood](https://blood-lang.org), mit eigenem
Sci-Fi-Konzept und dem klassischen Kreislauf aus Sammeln → Bauen → Produzieren → Kämpfen.

**Vom Auftraggeber entschieden:** nur Gefecht (keine Kampagne), isometrische Ansicht, Ton komplett in Blood synthetisiert.

## Welt
Im 29. Jahrhundert treibt jenseits des Neptun der Leichnam eines Gottes. Sein kristallisiertes Blut, **Ichor**,
treibt jedes Schiff der Menschheit an, sein Knochenmark (**Mark**) jede Waffe. Gekämpft wird auf seinem Körper.

| Fraktion | Idee | Spielgefühl |
|---|---|---|
| Eiserne Synode | Kirchenstaat, betet den Toten an | schwer, langsam, teuer; Kraft „Litanei“ heilt und schützt |
| Freie Drift | Gürtler-Clans, schlachten ihn aus | schnell, billig, Reichweite; Kraft „Trümmerwurf“ aus dem Orbit |
| Der Körper | Antikörper, neutral-feindlich | wird durch den Puls geweckt |

**Puls (Kernmechanik):** Jeder Abbau von Ichor und Mark hebt den Puls (0–100). Bei 25/50/75 schickt der Körper Antikörper
gegen den gierigsten Spieler; bei 100 schlägt das Herz: Beben, Herzwächter, danach sinkt der Puls. Der Puls steuert auch
Musiktempo, EKG-Anzeige und das Glühen der Adern im Boden (Palettenrotation).

## Gefecht
- 2–4 Spieler (1 Mensch, 1–3 KI), jeder gegen jeden; 3 Schwierigkeiten; 3 Karten (rotationssymmetrisch, zufälliger Seed).
- 7 Einheiten und 8 Gebäude je Fraktion, 4 Antikörper-Typen, Technologiebaum, 2×2 Upgradestufen, Versorgungslimit.
- Sieg: alle gegnerischen Gebäude zerstört.

## Ansätze
1. **Alles in Blood, JS nur als Brücke (gewählt):** Blood rendert einen 640×360-Framebuffer mit 256 Farben, simuliert und
   synthetisiert Audio. Test ergab ~1 ms pro Vollbild und ein WASM-Modul ohne Importe.
2. Logik in Blood, Grafik in Canvas/WebGL per JS: weniger Blood, viel FFI, zwei Sprachen für eine Aufgabe. Verworfen.
3. Das Blood-Paket `ui`: für Apps gedacht, kein Pixel-Look. Verworfen.

## Technik

> Die Angaben zur Grafik in diesem Abschnitt (Farbrampen, Dithering) sind überholt; es gilt der Nachtrag „Darstellung in Echtfarben“ am Ende.

- **Grafik:** Sprites sind beim Start in Blood per SDF-Raymarching vorgerenderte 3D-Modelle (wie in den 90ern üblich),
  8 Blickrichtungen, Farbrampen à 8 Stufen, Bayer-Dithering. Boden wird einmal je Karte als Bitmap erzeugt.
- **Simulation:** fester Takt von 30 Hz, deterministisch aus Seed + Befehlen, ohne Zugriff auf Grafik oder Eingabe.
- **Grenzen:** `sim` kennt weder `gfx` noch `ui`. `ui` übersetzt Eingaben in dieselben Befehle, die auch die KI verwendet.
- **Auslieferung:** eine einzelne HTML-Datei mit eingebettetem WASM.

## Fertig, wenn
Blood-Tests grün; KI-gegen-KI-Partien enden mit einem Sieger; Browsertest spielt Menü → Aufbau → Kampf → Ende ohne Fehler;
Bild unter 8 ms pro Frame bei voller Armee; ein unabhängiger Test-Agent hat geprüft und seine Funde sind behoben.

## Nicht enthalten
Kampagne, Mehrspieler, Speicherstände.


## Nachtrag: Umbau auf Age-of-Empires-Stil

Auf Wunsch wurde das Spiel nach dem ersten Stand neu ausgerichtet. Entschieden wurde:

- **Gameplay:** voller AoE-Kern. Vier Rohstoffe mit Lagern, Felder, vier Zeitalter, Technologien, Mauern, Tore, Türme, Festung.
- **Welt:** heller, natürlicher Planet mit Wiesen, Wäldern und Wasser statt des Gott-Leichnams. Ichor bleibt als goldener Kristall.
- **Völker:** drei ähnliche Völker mit gemeinsamem Baum, eigenen Boni und je einer Eliteeinheit. Der Puls entfällt, dafür Wild und Relikte.
- **Grafik:** kleine Figuren, große detailreiche Gebäude, Oberfläche wie in AoE II (Befehle links, Auswahl in der Mitte, Karte rechts).

Bewusst weggelassen: Schiffe, Mönche, Markt und Handel, Garnison, Diplomatie.

## Nachtrag: Darstellung in Echtfarben

Nach dem Vorbild von Age of Empires II DE wurde die Darstellung noch einmal umgebaut. Es gilt:

- **Bild:** 1280×720 in Echtfarben (ein 32-Bit-Wort je Bildpunkt). Die Oberfläche rechnet weiter in 640×360 und wird
  doppelt so fein gezeichnet; die Palette mit ihren Farbrampen dient nur noch Schrift, Leisten und Menüs.
  Die Seite füllt das Fenster: bei ganzzahligem Vielfachen von 1280×720 scharf (`pixelated`), sonst geglättet.
- **Sprites:** wie zuvor per SDF-Raymarching beim Start gerendert, jetzt mit weichen Schatten, zweistufiger
  Umgebungsverdeckung und Teamfarbe als Maske, die beim Zeichnen eingefärbt wird. Nur Lebewesen haben acht Blickrichtungen.
- **Texturen:** zwanzig gemeinfreie Fototexturen von Poly Haven (CC0) liegen als 256×256-JPEG in `assets/textures/`
  (Nachweis in `CREDITS.md`). `tools/textures.py` packt sie auf je 256 Farben nach `assets/textures.bin`; `build.sh`
  bettet diese Datei in die Seite ein, die sie vor dem ersten Bild über `ic_textures` übergibt. Modelle tragen sie
  im Modellraum projiziert, der Boden mischt sie nach Geländemasken. Fehlt eine Textur oder die ganze Datei
  (so laufen die Blood-Tests), wird die betreffende Oberfläche berechnet.
- **Boden:** je Karte eine Bitmap von 5120×2560 Bildpunkten. Pflaster entsteht unter fertigen Gebäuden; fällt ein
  Gebäude, wird Schutt darüber gestreut, sobald der Spieler die Stelle sieht. Aus der Karte neu gemalt wird nie.
- **Laden:** Sprites und Boden entstehen in Scheiben. Das Spiel passt die Scheibe an die gemeldete Bilddauer an,
  sodass ein Ladebild etwa 30 bis 45 ms dauert; die Seite reiht den Ton währenddessen eine halbe Sekunde voraus ein.
- **Richtwerte:** Sprites laden in etwa 6 bis 9 s, der Boden in 6 bis 8 s, ein Spielbild in unter 10 ms (Median),
  Arbeitsspeicher des Moduls um 70 MB, `dist/ichor.html` rund 2,5 MB.
