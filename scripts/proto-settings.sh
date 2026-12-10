#!/bin/sh
# Writes packages/zmk/proto/settings-wire.mjs, the settings modules' encoders and decoders as plain code, from
# proto/settings.json. Plain code instead of protobufjs reflection, which writes them with Function() and so stops
# under a strict Content Security Policy (Keymap Viewer). Run after changing proto/settings/*.proto and settings.json.
set -eu
cd "$(dirname "$0")/.."
out=packages/zmk/proto/settings-wire.mjs
npx -y -p protobufjs-cli@1.1.3 -p protobufjs@7.6.6 pbjs -t static-module -w es6 -r settings \
  --no-verify --no-delimited --no-typeurl --no-comments packages/zmk/proto/settings.json \
  | sed 's#^import \* as \$protobuf from "protobufjs/minimal";#import $protobuf from "protobufjs/minimal.js";#' > "$out"
grep -q '^import \$protobuf from "protobufjs/minimal.js";' "$out"
echo "wrote $out"
