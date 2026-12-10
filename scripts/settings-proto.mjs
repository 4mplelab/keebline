#!/usr/bin/env node
// Converts the .proto files in packages/zmk/proto/settings/ to one JSON descriptor
// (packages/zmk/proto/settings.json). Then run scripts/proto-settings.sh for the codecs made from it.
//   node scripts/settings-proto.mjs
import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const protobuf = createRequire(import.meta.url)('protobufjs');
const dir = new URL('../packages/zmk/proto/settings/', import.meta.url);
const root = new protobuf.Root();
for (const file of readdirSync(dir).filter(f => f.endsWith('.proto')).sort())
  protobuf.parse(readFileSync(new URL(file, dir), 'utf8'), root, {keepCase: false});
root.resolveAll();
writeFileSync(new URL('../packages/zmk/proto/settings.json', import.meta.url), JSON.stringify(root.toJSON()) + '\n');
console.log('wrote packages/zmk/proto/settings.json');
