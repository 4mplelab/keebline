/**
 * Clients for the ZMK runtime settings modules (custom Studio subsystems of cormoran's ZMK fork; holdTap is 4mplelab/zmk-feature-runtime-hold-tap, statusLed is 4mplelab/zmk-vfx-status-led, layoutShift is 4mplelab/zmk-feature-endpoint-layout-shift).
 * Each returns null when the firmware does not have that module, so screens can say
 * "この FW では変えられません" instead of failing. Protocols: proto/settings/*.proto (MIT, see licenses/).
 *
 *   const combo = settingsClient(session, 'combo');
 *   const {type, value} = await combo.call({listCombos: {}});   // type: 'listCombos'
 */
import wire from './proto/settings-wire.mjs';
import descriptor from './proto/settings.json' with {type: 'json'};

// The encoders and decoders are plain code made ahead (scripts/proto-settings.sh), not protobufjs reflection:
// reflection writes them with Function(), which a strict Content Security Policy (Keymap Viewer) stops.
// settings.json is still read here, as data only, for the oneof names of each message.
const at = (root, path) => path.split('.').reduce((node, key) => node?.[key], root);
const oneofOf = path => { const d = at(descriptor.nested, path.split('.').join('.nested.')); return d?.oneofs ? Object.keys(d.oneofs)[0] : undefined; };

/** Subsystem identifier (ZMK_RPC_CUSTOM_SUBSYSTEM) and proto package of each module. */
export const SETTINGS_MODULES = {
  combo: {id: 'cormoran__runtime_combo', pkg: 'cormoran.runtime_combo'},
  macro: {id: 'cormoran__runtime_macro', pkg: 'cormoran.runtime_macro'},
  tapdance: {id: 'cormoran__runtime_tapdance', pkg: 'cormoran.runtime_tapdance'},
  pointer: {id: 'cormoran_rip', pkg: 'cormoran.rip'},
  encoder: {id: 'cormoran_rsr', pkg: 'cormoran.rsr'},
  activity: {id: 'zmk__settings', pkg: 'zmk.settings'},
  ble: {id: 'cormoran_ble', pkg: 'zmk.ble_management'},
  deviceInfo: {id: 'zmk__device_info', pkg: 'zmk.device_info'},
  battery: {id: 'zmk__battery_history', pkg: 'zmk.battery_history'},
  holdTap: {id: 'keeb__hold_tap', pkg: 'keeb.hold_tap'},
  statusLed: {id: 'keeb__status_led', pkg: 'keeb.status_led'},
  layoutShift: {id: 'keeb__endpoint_layout_shift', pkg: 'keeb.endpoint_layout_shift'},
  defaultLayer: {id: 'cormoran__default_layer', pkg: 'cormoran.default_layer'},
  osDetection: {id: 'cormoran__os_detection', pkg: 'cormoran.os_detection'},
  watchdog: {id: 'cormoran__watchdog', pkg: 'cormoran.watchdog'},
  // Typed settings of other modules (cormoran/zmk-feature-custom-settings). A setting is addressed by the index of
  // its owner's custom subsystem (session.find(id).index), its key and its split source (0: this half, 0xFFFFFFFF: all).
  customSettings: {id: 'cormoran_custom_settings', pkg: 'cormoran.zmk.custom_settings'},
};

const UNLOCK_REQUIRED = 1;
const toObject = (type, message) => type.toObject(message, {defaults: true, arrays: true, longs: Number, enums: Number, bytes: Array, oneofs: true});

/** The set field of a message's first oneof: {type, value}. */
function pick(oneof, object) {
  const name = oneof ? object[oneof] : undefined;
  return {type: name ?? null, value: name ? object[name] : undefined};
}

export function codecFor(kind) {
  const m = SETTINGS_MODULES[kind];
  if (!m) throw Error(`unknown settings module ${kind}`);
  const Request = at(wire, `${m.pkg}.Request`), Response = at(wire, `${m.pkg}.Response`), Notification = at(wire, `${m.pkg}.Notification`);
  const response = oneofOf(`${m.pkg}.Response`), notification = oneofOf(`${m.pkg}.Notification`);
  return {
    encode: value => Request.encode(Request.fromObject(value)).finish(),
    decode: bytes => pick(response, toObject(Response, Response.decode(bytes))),
    notification: Notification ? bytes => pick(notification, toObject(Notification, Notification.decode(bytes))) : undefined,
  };
}

/** Message objects for requests are camelCase (protobufjs): {setCombo: {index, keyPositions, ...}}. */
export function settingsClient(session, kind) {
  const m = SETTINGS_MODULES[kind];
  if (!m || !session?.find?.(m.id)) return null;
  const codec = codecFor(kind);
  return {
    kind,
    async call(request) {
      let result;
      try { result = await session.custom(m.id, codec, request); }
      catch (error) {
        if (error?.condition === UNLOCK_REQUIRED) throw Object.assign(Error('この設定を変えるには、キーボード側で Studio のロックを解除してください'), {unlockRequired: true});
        throw error;
      }
      if (result.type === 'error') throw Object.assign(Error(result.value?.message || 'キーボードが設定を受け付けませんでした'), {code: result.value?.code});
      return result;
    },
    /** Notifications of the module (battery history, activity settings), decoded. */
    subscribe(listener) {
      if (!codec.notification) return () => {};
      return session.subscribe(m.id, payload => { try { listener(codec.notification(payload)); } catch { /* malformed */ } });
    },
  };
}
