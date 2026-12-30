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
