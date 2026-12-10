import {settingsClient} from './settings.mjs';
import {bindingLabel} from './model.mjs';
import {withRuntimeName} from './runtime-names.mjs';

/** A layer bit mask (bit = layer id, 0 = every layer) as layer ids. */
export function maskLayers(mask) {
  const layers = [];
  for (let id = 0; id < 32; id++) if ((mask >>> id) & 1) layers.push(id);
  return layers;
}

/** A combo of the firmware as a display combo (Snapshot.combos), or null when it cannot be shown. */
export function displayCombo(combo, raw, names) {
  const positions = combo?.keyPositions ?? [];
  if (!combo || combo.source === 0 || combo.enabled === false) return null;
  if (positions.length < 2 || positions.length > 16 || new Set(positions).size !== positions.length) return null;
  if (!positions.every(p => Number.isInteger(p) && p >= 0 && p < raw.keys.length)) return null;
  const b = combo.behavior ?? {}, binding = {behaviorId: b.behaviorId ?? 0, param1: (b.param1 ?? 0) >>> 0, param2: (b.param2 ?? 0) >>> 0};
  const key = withRuntimeName(binding, raw.behaviors, names, bindingLabel(binding, raw.behaviors)).label;
  return {positions: [...positions], key: String(key ?? '').slice(0, 96), layers: maskLayers(combo.layerMask >>> 0)};
}

/**
 * The combos of the firmware (cormoran's runtime-combo: the keymap's combos and the ones made at runtime),
 * so the app needs no display YAML for them. null when the firmware has no such module or does not answer
 * (locked, an old module): the caller then keeps what it had.
 */
export async function readRuntimeCombos(session, raw, names) {
  const client = settingsClient(session, 'combo');
  if (!client) return null;
  try {
    const max = (await client.call({getGlobalSettings: {}})).value?.settings?.maxCombo ?? 0;
    let list;
    // ListCombos answers at most 16, and runtime-combo d9490e7 writes past its reply when more exist.
    if (max <= 16) list = (await client.call({listCombos: {}})).value?.combos ?? [];
    else {
      list = [];
      for (let index = 0; index < Math.min(max, 256); index++) {
        let combo;
        try { combo = (await client.call({getCombo: {index}})).value?.combo; }
        catch (error) { if (error?.unlockRequired) throw error; continue; }
        if (combo) list.push(combo);
      }
    }
    return list.map(c => displayCombo(c, raw, names)).filter(Boolean).slice(0, 256);
  } catch {
    return null;
  }
}
