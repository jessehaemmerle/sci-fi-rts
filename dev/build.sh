#!/usr/bin/env bash
# Builds a test module from the game plus the files in dev/. Usage: dev/build.sh demo|balance
set -euo pipefail
cd "$(dirname "$0")/.."
what="$1"
box="target/dev-$what"
mkdir -p "$box"
rm -rf "$box/src"
cp -r src "$box/src"
cp dev/*.blood "$box/src/"
cp package.blood "$box/"
cd "$box"
blood build "$what.root" -o "../$what.wasm" --emit cdylib --target wasm32-unknown-unknown
