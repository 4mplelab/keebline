import {test} from 'node:test';import assert from 'node:assert/strict';
import {applyDisplayRules} from '../packages/render/display-model.mjs';
import {importDrawerConfig} from '../packages/zmk/drawer-config.mjs';
import {bindingLegend} from '../packages/zmk/model.mjs';

const behaviors={1:{alias:'kp'},2:{alias:'mt'}};
const {rules}=importDrawerConfig(`parse_config:
  raw_binding_map:
    "&kp RG(LEFT)": {tap: $$mdi:page-previous-outline$$}
  zmk_keycode_map:
    LGUI: ⌘
    SEMI: {tap: ';', shifted: ':'}
`);

test('a rule for the whole binding replaces the legend',()=>{
 const {legend,whole}=applyDisplayRules(bindingLegend({behaviorId:1,param1:(0x80<<24|0x70050)>>>0,param2:0},behaviors),rules);
 assert.ok(whole);assert.equal(legend.tap,'$$mdi:page-previous-outline$$');
});
test('tap and hold keys are looked up on their own',()=>{
 const {legend,whole}=applyDisplayRules(bindingLegend({behaviorId:2,param1:0x700e3,param2:0x70033},behaviors),rules);
 assert.equal(whole,undefined);assert.equal(legend.hold,'⌘');assert.equal(legend.tap,';');assert.equal(legend.shifted,':');
});
test('an icon in place of the text keeps the key name as the hover text',()=>{
 const before=bindingLegend({behaviorId:1,param1:(0x80<<24|0x70050)>>>0,param2:0},behaviors);
 const {legend}=applyDisplayRules(before,rules);
 assert.equal(legend.title,before.tap);assert.doesNotMatch(legend.title,/\$\$mdi:/);
});

test('a keyboard\'s own constant names are for keymap-drawer only and not counted as unreadable', async () => {
  const {importDrawerConfig} = await import('../packages/zmk/drawer-config.mjs');
  const r = importDrawerConfig('parse_config:\n  raw_binding_map:\n    "&bat_type LISM_BAT_NIMH": NiMH\n    "&bat_type 1": NiMH\n    "&kp NOT_A_KEY": x\n');
  assert.deepEqual(r.rules.map(x => x.key), ['zmk:bat_type:1:0']);
  assert.equal(r.warnings.length, 1); // &kp NOT_A_KEY is still reported
});
test('&bt shows its command and profile as the keymap writes them, not as numbers',()=>{
 const bt={3:{alias:'bt'}};
 assert.equal(bindingLegend({behaviorId:3,param1:3,param2:1},bt).tap,'BT_SEL 1');
 assert.equal(bindingLegend({behaviorId:3,param1:3,param2:0},bt).tap,'BT_SEL 0');
 assert.equal(bindingLegend({behaviorId:3,param1:4,param2:0},bt).tap,'BT_CLR_ALL');
 assert.equal(bindingLegend({behaviorId:3,param1:5,param2:2},bt).tap,'BT_DISC 2');
 assert.equal(bindingLegend({behaviorId:3,param1:9,param2:0},bt).tap,'bt 9');
});
