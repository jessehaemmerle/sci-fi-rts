#!/usr/bin/env bash
# Builds dist/ichor.html: one file with the game inside, playable by double click.
set -euo pipefail
cd "$(dirname "$0")"
command -v blood >/dev/null || { echo "Der Blood-Compiler fehlt, siehe README.md" >&2; exit 1; }
mkdir -p target dist
blood build ichor.root -o target/ichor.wasm --emit cdylib --target wasm32-unknown-unknown
node -e '
const fs = require("fs");
const page = fs.readFileSync("web/index.html", "utf8");
const wasm = fs.readFileSync("target/ichor.wasm").toString("base64");
if (!page.includes("%WASM%")) throw new Error("web/index.html hat keinen Platz für das Modul");
const tex = fs.existsSync("assets/textures.bin") ? fs.readFileSync("assets/textures.bin").toString("base64") : "";
fs.writeFileSync("dist/ichor.html", page.replace("%WASM%", () => wasm).replace("%TEXTURES%", () => tex));
console.log("dist/ichor.html", (fs.statSync("dist/ichor.html").size / 1024).toFixed(0) + " KB");
'
