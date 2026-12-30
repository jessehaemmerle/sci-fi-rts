# Texturen

Alle Texturen stammen von [Poly Haven](https://polyhaven.com) und sind gemeinfrei unter
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) ([Lizenzseite](https://polyhaven.com/license)).
Eine Nennung ist nicht nötig; sie steht hier aus Dank und damit jede Datei nachvollziehbar bleibt.

Bezogen wurden die 1K-Farbkarten (`*_diff_1k.jpg`) aus den CC0-Spiegeln von
[zuujis-cc0](https://github.com/zuujis-cc0) auf GitHub (jede dieser Sammlungen trägt selbst eine CC0-LICENSE
und nennt zu jeder Datei Urheber und Quelle bei Poly Haven); die SHA-256-Summen wurden gegen deren MANIFEST.tsv geprüft.

Änderung an allen Dateien: von 1024×1024 auf 256×256 verkleinert (Lanczos) und als JPEG (Qualität 88) gespeichert.
Ausnahme `17_cloth.jpg`: die Quelle `hessian_230` misst 1024×1018 und wurde vorher auf 1018×1018 beschnitten (linke obere Ecke).
Das Spiel färbt sie beim Malen um (Helligkeitsverlauf der Textur mal Zielfarbe des Materials).
`assets/textures.bin` ist dasselbe noch einmal, von `tools/textures.py` auf je 256 Farben gepackt.

| Datei | Verwendet für | Poly-Haven-Name | Urheber | Lizenz | Quelle |
|---|---|---|---|---|---|
| `00_grass.jpg` | Wiese | [leafy_grass](https://polyhaven.com/a/leafy_grass) | Charlotte Baglioni | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-ground-and-terrain-3/blob/146ba9af3cfc0a3be8846abffc77104e1081dea6/leafy_grass/1k/leafy_grass_diff_1k.jpg |
| `01_moss.jpg` | üppige, moosige Wiese | [forest_leaves_02](https://polyhaven.com/a/forest_leaves_02) | Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-ground-and-terrain-2/blob/55bd14aa239c929c780783d4d0209498db53572c/forest_leaves_02/1k/forest_leaves_02_diffuse_1k.jpg |
| `02_dry.jpg` | trockenes Gras | [withered_grass](https://polyhaven.com/a/withered_grass) | Charlotte Baglioni | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-ground-and-terrain-5/blob/de5ffb94a2343f8d51c740665d25cd77745146b7/withered_grass/1k/withered_grass_diff_1k.jpg |
| `03_sand.jpg` | Sand, Strand | [sand_01](https://polyhaven.com/a/sand_01) | Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-ground-and-terrain-5/blob/de5ffb94a2343f8d51c740665d25cd77745146b7/sand_01/1k/sand_01_diff_1k.jpg |
| `04_gravel.jpg` | Kies, Getretenes | [gravel_floor](https://polyhaven.com/a/gravel_floor) | Jenelle van Heerden, Matterfield | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-ground-and-terrain-2/blob/55bd14aa239c929c780783d4d0209498db53572c/gravel_floor/1k/gravel_floor_diff_1k.jpg |
| `05_earth.jpg` | Erde, Acker | [dirt](https://polyhaven.com/a/dirt) | Charlotte Baglioni | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-ground-and-terrain/blob/66e5a39d73bd7d1885ed74c5f93bc62cc9e568c0/dirt/1k/dirt_diff_1k.jpg |
| `06_litter.jpg` | Waldboden | [forest_floor](https://polyhaven.com/a/forest_floor) | eye-candy.xyz | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-ground-and-terrain-2/blob/55bd14aa239c929c780783d4d0209498db53572c/forest_floor/1k/forest_floor_diff_1k.jpg |
| `07_rock.jpg` | Felsen, Findlinge | [rock_boulder_dry](https://polyhaven.com/a/rock_boulder_dry) | Dimitrios Savva, Rico Cilliers | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-stone-3/blob/25c513a021c6e5910cf0f544db27c226c33f5a85/rock_boulder_dry/1k/rock_boulder_dry_diff_1k.jpg |
| `08_flagstone.jpg` | Plattenpflaster | [monastery_stone_floor](https://polyhaven.com/a/monastery_stone_floor) | Amal Kumar | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-stone-2/blob/58b6d0dc907e4e5f137801a59c2a12709a56b99d/monastery_stone_floor/1k/monastery_stone_floor_diff_1k.jpg |
| `09_cobble.jpg` | Kopfsteinpflaster | [cobblestone_floor_04](https://polyhaven.com/a/cobblestone_floor_04) | Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-stone/blob/23c97006b0473a12d97188c5d9b05d098819091c/cobblestone_floor_04/1k/cobblestone_floor_04_diff_1k.jpg |
| `10_wall.jpg` | Steinmauern | [white_sandstone_bricks](https://polyhaven.com/a/white_sandstone_bricks) | Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-brick-and-block-4/blob/8a842e1b081c61c9be1e8eab6fb79657f984efff/white_sandstone_bricks/1k/white_sandstone_bricks_diff_1k.jpg |
| `11_masonry.jpg` | Sandsteinmauerwerk | [medieval_blocks_05](https://polyhaven.com/a/medieval_blocks_05) | Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-stone-2/blob/58b6d0dc907e4e5f137801a59c2a12709a56b99d/medieval_blocks_05/1k/medieval_blocks_05_diff_1k.jpg |
| `12_plaster.jpg` | Putz | [yellow_plaster](https://polyhaven.com/a/yellow_plaster) | Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-concrete-4/blob/bfedef595de644de81de892daff3e88fbebccb16/yellow_plaster/1k/yellow_plaster_diff_1k.jpg |
| `13_roof.jpg` | Ziegeldächer | [clay_roof_tiles_02](https://polyhaven.com/a/clay_roof_tiles_02) | Amal Kumar | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-ceramic/blob/382076081c566400f685327f9fe92f6f1b09d0d8/clay_roof_tiles_02/1k/clay_roof_tiles_02_diff_1k.jpg |
| `14_planks.jpg` | Holz | [wood_planks](https://polyhaven.com/a/wood_planks) | Amal Kumar | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-wood-4/blob/dfaba436304d13c09172e7246c6e05480a50bee9/wood_planks/1k/wood_planks_diff_1k.jpg |
| `15_bark.jpg` | Baumrinde | [bark_brown_02](https://polyhaven.com/a/bark_brown_02) | Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-wood/blob/f05c7edfe1f7c7a88ede052ad82093f87498b760/bark_brown_02/1k/bark_brown_02_diff_1k.jpg |
| `16_hull.jpg` | Schiffshülle, Metall | [blue_metal_plate](https://polyhaven.com/a/blue_metal_plate) | Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-metal/blob/71e052980d6e7ef1adf83dadd58d993af5f93192/blue_metal_plate/1k/blue_metal_plate_diff_1k.jpg |
| `17_cloth.jpg` | Stoff, Markisen | [hessian_230](https://polyhaven.com/a/hessian_230) | Rico Cilliers, colormass | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-textiles-and-leather-2/blob/027e0b7af6b56f78c4516e8b707412aecb42b146/hessian_230/1k/hessian_230_diff_1k.jpg |
| `18_thatch.jpg` | Stroh | [thatch_roof_angled](https://polyhaven.com/a/thatch_roof_angled) | Dimitrios Savva, Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-organic/blob/33c6cd73bd31f66452796af2b5d46aca6775bb9e/thatch_roof_angled/1k/thatch_roof_angled_diff_1k.jpg |
| `19_tiles.jpg` | Kuppelkacheln | [blue_floor_tiles_01](https://polyhaven.com/a/blue_floor_tiles_01) | Rob Tuytel | CC0 1.0 | https://github.com/zuujis-cc0/polyhaven-textures-brick-and-block/blob/071f628caa54b5012c4295617c25529fa49db21e/blue_floor_tiles_01/1k/blue_floor_tiles_01_diff_1k.jpg |

Nicht unter sauberer Lizenz gefunden und deshalb weiterhin berechnet: Wasser und Laub (Baumkronen, Büsche).
