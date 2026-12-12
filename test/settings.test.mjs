import {test} from 'node:test';
import assert from 'node:assert/strict';
import {codecFor, settingsClient} from '../packages/zmk/settings.mjs';
import protobuf from 'protobufjs/light.js';
import descriptor from '../packages/zmk/proto/settings.json' with {type: 'json'};

const root = protobuf.Root.fromJSON(descriptor);

test('requests round-trip through the module protos', () => {
  const c = codecFor('combo');
  const bytes = c.encode({setCombo: {index: 3, keyPositions: [12, 13], behavior: {behaviorId: 5, param1: 6}, layerMask: 1, enabled: true, timeoutMs: 50}});
  const Request = root.lookupType('cormoran.runtime_combo.Request');
  const back = Request.toObject(Request.decode(bytes), {oneofs: true});
  assert.equal(back.requestType, 'setCombo');
  assert.deepEqual(back.setCombo.keyPositions, [12, 13]);
});

test('responses come back as {type, value}', () => {
  const Response = root.lookupType('zmk.ble_management.Response');
  const bytes = Response.encode(Response.fromObject({getProfiles: {maxProfiles: 5, profiles: [{index: 0, name: 'Mac', isActive: true}]}})).finish();
  const r = codecFor('ble').decode(bytes);
  assert.equal(r.type, 'getProfiles');
  assert.equal(r.value.maxProfiles, 5);
  assert.equal(r.value.profiles[0].name, 'Mac');
});

test('a module the firmware lacks gives null; errors and unlock are thrown', async () => {
  const session = {find: id => id === 'cormoran__runtime_combo' ? {index: 1} : undefined, custom: async () => ({type: 'error', value: {message: 'full'}}), subscribe: () => () => {}};
  assert.equal(settingsClient(session, 'macro'), null);
  await assert.rejects(settingsClient(session, 'combo').call({listCombos: {}}), /full/);
  const locked = {...session, custom: async () => { throw Object.assign(Error('x'), {condition: 1}); }};
  await assert.rejects(settingsClient(locked, 'combo').call({listCombos: {}}), e => e.unlockRequired === true);
});

test('notifications decode for modules that have them', () => {
  assert.equal(codecFor('combo').notification, undefined);
  const N = root.lookupType('zmk.battery_history.Notification');
  const bytes = N.encode(N.fromObject({batteryHistory: {sourceId: 1, entry: {timestamp: 10, batteryLevel: 80}, isLast: true}})).finish();
  const n = codecFor('battery').notification(bytes);
  assert.equal(n.type, 'batteryHistory');
  assert.equal(n.value.entry.batteryLevel, 80);
});

test('the settings codecs are plain code, with no Function() (a strict CSP allows them)', async () => {
  const {readFileSync} = await import('node:fs');
  const code = readFileSync(new URL('../packages/zmk/proto/settings-wire.mjs', import.meta.url), 'utf8');
  const client = readFileSync(new URL('../packages/zmk/settings.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(code, /\bFunction\(|\beval\(/);
  assert.doesNotMatch(client, /protobufjs\/light/);
  // Every module has its Request and Response in the generated code.
  const {SETTINGS_MODULES} = await import('../packages/zmk/settings.mjs');
  for (const kind of Object.keys(SETTINGS_MODULES)) assert.doesNotThrow(() => codecFor(kind).encode({}), kind);
});

test('runtime tap dance and macro keys show their names from the firmware', async () => {
  const {readRuntimeNames, withRuntimeName} = await import('../packages/zmk/runtime-names.mjs');
  const session = {
    find: id => ['cormoran__runtime_tapdance', 'cormoran__runtime_macro'].includes(id) ? {index: 1} : undefined,
    custom: async (id, codec, request) => id === 'cormoran__runtime_tapdance'
      ? codec.decode(root.lookupType('cormoran.runtime_tapdance.Response').encode({list: {entries: [{index: 0, name: 'Q / 2回 Esc'}], hasMore: false}}).finish())
      : codec.decode(root.lookupType('cormoran.runtime_macro.Response').encode({listMacros: {macros: [{slot: 1, name: '絵文字'}]}}).finish()),
    subscribe: () => () => {},
  };
  const names = await readRuntimeNames(session);
  assert.equal(names.rtd.get(0), 'Q / 2回 Esc');assert.equal(names.rmacro.get(1), '絵文字');
  const behaviors = {7: {name: 'Runtime Tap Dance', alias: 'rtd'}, 8: {name: 'Key Press', alias: 'kp'}};
  assert.deepEqual(withRuntimeName({behaviorId: 7, param1: 0, param2: 0}, behaviors, names, 'rtd', {tap: 'rtd'}), {label: 'Q / 2回 Esc', legend: {tap: 'Q / 2回 Esc'}});
  assert.deepEqual(withRuntimeName({behaviorId: 8, param1: 4, param2: 0}, behaviors, names, 'A', {tap: 'A'}), {label: 'A', legend: {tap: 'A'}});
  // No module: nothing is read.
  assert.equal((await readRuntimeNames({find: () => undefined})).rtd.size, 0);
});

test('status LED (zmk-vfx-status-led): set request and state response', () => {
  const c = codecFor('statusLed');
  const bytes = c.encode({set: {config: {brightness: 40, layerMode: 2, layerShowMs: 300, layerColors: [0, 0xff8000]}, persist: true}});
  const req = root.lookupType('keeb.status_led.Request').toObject(root.lookupType('keeb.status_led.Request').decode(bytes));
  assert.deepEqual(req.set.config.layerColors, [0, 0xff8000]);
  assert.equal(req.set.persist, true);
  const Response = root.lookupType('keeb.status_led.Response');
  const r = c.decode(Response.encode(Response.fromObject({state: {current: {brightness: 40}, info: {pwm: true, layerCount: 8}, hasUnsavedChanges: true}})).finish());
  assert.equal(r.type, 'state');
  assert.equal(r.value.info.pwm, true);
  assert.equal(r.value.current.brightness, 40);
});

test('status LED: charging colors, layer on the peripheral and preview', () => {
  const c = codecFor('statusLed');
  const Request = root.lookupType('keeb.status_led.Request');
  const set = Request.toObject(Request.decode(c.encode({set: {config: {chargeColorMedium: 0xffaa00, layerPeripheral: true}}})));
  assert.equal(set.set.config.chargeColorMedium, 0xffaa00);
  assert.equal(set.set.config.layerPeripheral, true);
  const preview = Request.toObject(Request.decode(c.encode({preview: {target: 2}})), {enums: Number});
  assert.equal(preview.preview.target, 2);
  const Response = root.lookupType('keeb.status_led.Response');
  const r = c.decode(Response.encode(Response.fromObject({state: {info: {split: true}}})).finish());
  assert.equal(r.value.info.split, true);
});

test('status LED: critical blinks and the connection time', () => {
  const c = codecFor('statusLed');
  const Request = root.lookupType('keeb.status_led.Request');
  const set = Request.toObject(Request.decode(c.encode({set: {config: {connShowMs: 1500, criticalBlinks: 5, criticalMs: 200, criticalRepeatMin: 10}}})));
  assert.deepEqual([set.set.config.connShowMs, set.set.config.criticalBlinks, set.set.config.criticalMs, set.set.config.criticalRepeatMin], [1500, 5, 200, 10]);
  const preview = Request.toObject(Request.decode(c.encode({preview: {target: 3}})), {enums: Number});
  assert.equal(preview.preview.target, 3);
});

test('watchdog (zmk-feature-watchdog): list request and incident page', () => {
  const c = codecFor('watchdog');
  const Request = root.lookupType('cormoran.watchdog.Request');
  const req = Request.toObject(Request.decode(c.encode({listIncidents: {startIndex: 4, source: 1}})));
  assert.deepEqual(req.listIncidents, {startIndex: 4, source: 1});
  const Response = root.lookupType('cormoran.watchdog.Response');
  const r = c.decode(Response.encode(Response.fromObject({incidentPage: {incidents: [{id: 3, type: 1, bootOrdinal: 7, uptimeS: 42, fatal: {reason: 2, pc: 0x1234, threadName: 'studio_rpc'}}], total: 1}})).finish());
  assert.equal(r.type, 'incidentPage');
  assert.equal(r.value.incidents[0].fatal.threadName, 'studio_rpc');
  const Notification = root.lookupType('cormoran.watchdog.Notification');
  const n = c.notification(Notification.encode(Notification.fromObject({peripheralResponse: {source: 1, requestId: 9, response: {status: {capacity: 16, stored: 2}}}})).finish());
  assert.equal(n.type, 'peripheralResponse');
  assert.equal(n.value.response.status.stored, 2);
});

test('endpoint layout shift: per-connection masks and the live mask', () => {
  const c = codecFor('layoutShift');
  const Request = root.lookupType('keeb.endpoint_layout_shift.Request');
  const back = Request.toObject(Request.decode(c.encode({setEndpoint: {endpointIndex: 2, mask: 1}})), {oneofs: true});
  assert.equal(back.requestType, 'setEndpoint');
  assert.equal(back.setEndpoint.mask, 1);
  const Response = root.lookupType('keeb.endpoint_layout_shift.Response');
  const bytes = Response.encode(Response.fromObject({state: {maps: ['layout_shift_map_us_to_jis', 'layout_shift_map_swap_ctrl_cmd'],
    endpoints: [{index: 1, isUsb: true, mask: 0}, {index: 2, bleProfileIndex: 0, mask: 1}], activeEndpointIndex: 2, currentMask: 1}})).finish();
  const r = c.decode(bytes);
  assert.equal(r.type, 'state');
  assert.deepEqual(r.value.maps, ['layout_shift_map_us_to_jis', 'layout_shift_map_swap_ctrl_cmd']);
  assert.equal(r.value.endpoints[1].mask, 1);
  assert.equal(r.value.currentMask, 1);
});
