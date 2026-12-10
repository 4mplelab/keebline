import {settingsClient} from './settings.mjs';
import {behaviorAlias} from './display-keys.mjs';

/** &rtd / &rmacro (runtime tap dance / macro): by alias, or by name when the firmware gives only that. */
export function runtimeKind(detail) {
  const alias = behaviorAlias(detail), name = String(detail?.name || '');
  if (alias === 'rtd' || (/tap.?dance/i.test(name) && /runtime/i.test(name))) return 'rtd';
  if (alias === 'rmacro' || /runtime.?macro/i.test(name)) return 'rmacro';
  return null;
}

/**
 * The names of the runtime tap dances and macros by number, read from the firmware, so a key bound to &rtd 0
 * can show "Q / 2回 Esc" rather than "rtd". Empty maps when the firmware has neither module or does not answer.
 */
export async function readRuntimeNames(session) {
  const names = {rtd: new Map(), rmacro: new Map()}, text = value => String(value ?? '').slice(0, 48);
  const tapDances = settingsClient(session, 'tapdance');
  if (tapDances) {
    try {
      let after;
      for (let page = 0; page < 16; page++) {
        const r = (await tapDances.call({list: after === undefined ? {} : {afterId: after, hasAfterId: true}})).value;
        for (const e of r?.entries ?? []) if (e.name) names.rtd.set(e.index, text(e.name));
        if (!r?.hasMore) break;
        after = r.nextAfterId;
      }
    } catch { /* the labels stay as the firmware names them */ }
  }
  const macros = settingsClient(session, 'macro');
  if (macros) {
    try { for (const m of (await macros.call({listMacros: {}})).value?.macros ?? []) if (m.name) names.rmacro.set(m.slot, text(m.name)); }
    catch { /* as above */ }
  }
  return names;
}

/** A key's label and legend with the runtime entry's name, when it has one. */
export function withRuntimeName(binding, behaviors, names, label, legend) {
  const kind = names && runtimeKind(behaviors[binding.behaviorId]);
  const name = kind && names[kind].get(binding.param1);
  return name ? {label: name, legend: legend && {...legend, tap: name}} : {label, legend};
}
