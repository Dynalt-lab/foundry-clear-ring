#!/usr/bin/env bash
set -euo pipefail
version=$(jq -er .version module.json)
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]
url="https://github.com/Dynalt-lab/foundry-clear-ring/releases"
test "$(jq -r .id module.json)" = kob-clear-ring
test "$(jq -r .manifest module.json)" = "$url/latest/download/module.json"
test "$(jq -r .download module.json)" = "$url/download/v$version/kob-clear-ring.zip"
for script in *.mjs; do node --check "$script"; done
node test.mjs
mkdir -p dist
cp module.json dist/
rm -f dist/kob-clear-ring.zip
files=(module.json README.md)
for f in *.mjs; do if [[ "$f" != test.mjs ]]; then files+=("$f"); fi; done
zip -q dist/kob-clear-ring.zip "${files[@]}"
unzip -t dist/kob-clear-ring.zip
unzip -p dist/kob-clear-ring.zip module.json | cmp - module.json
for f in $(jq -r '.esmodules[]' module.json); do unzip -p dist/kob-clear-ring.zip "$f" | cmp - "$f"; done
