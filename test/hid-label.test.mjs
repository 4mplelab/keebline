import test from 'node:test';
import assert from 'node:assert/strict';
import {hidLabel} from '../packages/zmk/model.mjs';

test('hidLabel names Japanese input, keypad, F13-F24 and media keys instead of "Key N"', () => {
  const at = (page, code) => (page << 16 | code) >>> 0;
  assert.equal(hidLabel(at(7, 0x90)), 'かな');
  assert.equal(hidLabel(at(7, 0x91)), '英数');
  assert.equal(hidLabel(at(7, 0x8a)), '変換');
  assert.equal(hidLabel(at(7, 0x53)), 'NumLk');
  assert.equal(hidLabel(at(7, 0x59)), 'KP1');
  assert.equal(hidLabel(at(7, 0x68)), 'F13');
  assert.equal(hidLabel(at(7, 0x73)), 'F24');
  assert.equal(hidLabel(at(0x0c, 0xe9)), '音量+');
});
