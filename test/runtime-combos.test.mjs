import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readRuntimeCombos, maskLayers, displayCombo} from '../packages/zmk/runtime-combos.mjs';

const raw = {keys: Array.from({length: 10}, (_, i) => ({position: i})), behaviors: {1: {name: 'Key Press'}}};
const kp = usage => ({behaviorId: 1, param1: 0x70000 | usage, param2: 0});
const session = (answers, calls = []) => ({
  find: id => id === 'cormoran__runtime_combo',
  async custom(_id, _codec, request) { calls.push(Object.keys(request)[0]); return answers(request); },
});

test('layer masks become layer ids; 0 means every layer', () => {
  assert.deepEqual(maskLayers(0), []);
  assert.deepEqual(maskLayers(0b1010), [1, 3]);
  assert.deepEqual(maskLayers(0x80000000), [31]);
});

test('combos are read from the firmware; empty slots, disabled and out-of-range ones are left out', async () => {
  const calls = [];
  const combos = [
    {index: 0, source: 1, enabled: true, keyPositions: [0, 1], behavior: kp(0x29), layerMask: 0},
    {index: 1, source: 2, enabled: true, keyPositions: [2, 3, 4], behavior: kp(0x04), layerMask: 0b10},
    {index: 2, source: 0, enabled: true, keyPositions: [5, 6], behavior: kp(0x05), layerMask: 0},
    {index: 3, source: 1, enabled: false, keyPositions: [5, 6], behavior: kp(0x05), layerMask: 0},
    {index: 4, source: 1, enabled: true, keyPositions: [8, 12], behavior: kp(0x05), layerMask: 0},
  ];
  const s = session(r => r.getGlobalSettings ? {type: 'getGlobalSettings', value: {settings: {maxCombo: 8}}} : {type: 'listCombos', value: {combos}}, calls);
  const result = await readRuntimeCombos(s, raw, null);
  assert.deepEqual(calls, ['getGlobalSettings', 'listCombos']);
  assert.deepEqual(result.map(c => [c.positions, c.layers]), [[[0, 1], []], [[2, 3, 4], [1]]]);
  assert.equal(result[1].key, 'A');
});

test('more than 16 combos are read one by one; no module or a locked keyboard gives null', async () => {
  const calls = [];
  const s = session(r => r.getGlobalSettings ? {type: 'getGlobalSettings', value: {settings: {maxCombo: 20}}}
    : {type: 'getCombo', value: {combo: r.getCombo.index === 3 ? {index: 3, source: 1, enabled: true, keyPositions: [0, 1], behavior: kp(0x04), layerMask: 0} : {source: 0}}}, calls);
  assert.equal((await readRuntimeCombos(s, raw, null)).length, 1);
  assert.equal(calls.filter(c => c === 'getCombo').length, 20);
  assert.equal(await readRuntimeCombos({find: () => false}, raw, null), null);
  const locked = {find: () => true, async custom() { throw Object.assign(Error('locked'), {condition: 1}); }};
  assert.equal(await readRuntimeCombos(locked, raw, null), null);
  assert.equal(displayCombo({source: 1, keyPositions: [1, 1], behavior: kp(4)}, raw, null), null);
});
