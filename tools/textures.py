#!/usr/bin/env python3
"""Packs assets/textures/NN_name.jpg into assets/textures.bin, the blob build.sh puts into the page.

Format: "ICTX", one byte count, then per texture 768 bytes of palette (r, g, b) and 256*256 palette indices.
Needs Pillow. Run it after changing a texture; the blob is committed so that building needs only node.
"""
import os, sys
from PIL import Image

here = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")
files = sorted(f for f in os.listdir(os.path.join(here, "textures")) if f.endswith(".jpg"))
out = bytearray(b"ICTX")
out.append(len(files))
for i, f in enumerate(files):
    if int(f[:2]) != i:
        sys.exit("Nummern der Texturen muessen lueckenlos sein: " + f)
    im = Image.open(os.path.join(here, "textures", f)).convert("RGB")
    if im.size != (256, 256):
        sys.exit(f + " ist nicht 256x256")
    q = im.quantize(256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG)
    pal = (q.getpalette() + [0] * 768)[:768]
    out += bytes(pal) + q.tobytes()
open(os.path.join(here, "textures.bin"), "wb").write(out)
print("assets/textures.bin", len(files), "Texturen,", len(out) // 1024, "KB")
