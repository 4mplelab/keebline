import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {dependencyDirs, keeblineNotices, noticesOf} from '../scripts/license-notices.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

test('lists the npm packages Keebline needs, with their licence text, and not its own workspace packages', () => {
  const text = noticesOf(dependencyDirs(root), []);
  assert.match(text, /^yaml@[\d.]+ \(ISC\)$/m);
  assert.match(text, /^protobufjs@[\d.]+ \(BSD-3-Clause\)$/m);
  assert.doesNotMatch(text, /^keebline/m);
  assert.doesNotMatch(text, /^@types\//m);
});

test("Keebline's own notices: its licence and what it copies in", () => {
  const notices = keeblineNotices();
  assert.match(notices[0], /^Keebline/);
  assert.ok(notices.some(n => /^Keebline: mdi-LICENSE/.test(n)));
});
