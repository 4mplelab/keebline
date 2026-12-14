import {behaviorAlias,numericDisplayKey,directionKey} from './display-keys.mjs';
const finite = value => typeof value === 'number' && Number.isFinite(value);
const text = value => String(value ?? '').slice(0, 96);
export function normalizeSnapshot(raw) {
  if (!raw || !Array.isArray(raw.keys) || !raw.keys.length || raw.keys.length > 512 || !Array.isArray(raw.layers) || !raw.layers.length || raw.layers.length > 32) throw Error('レイアウトまたはレイヤーを取得できません');
  const keys = raw.keys.map((key, position) => {
    const result = { position };
    for (const field of ['x','y','width','height','r','rx','ry']) result[field] = key[field] ?? 0;
    if (Object.values(result).some(v => !finite(v) || Math.abs(v) > 1000000) || result.width <= 0 || result.height <= 0 || result.width > 1000 || result.height > 1000) throw Error('物理レイアウトの座標が不正です');
    return result;
  });
  const layers = raw.layers.map(layer => {
    if (!Number.isInteger(layer.id) || !Array.isArray(layer.bindings) || layer.bindings.length !== keys.length) throw Error('キー配列と物理レイアウトの個数が一致しません');
    return { id: layer.id, name: text(layer.name || `Layer ${layer.id}`), bindings: layer.bindings.map(binding => {
      // -1: the keyboard could not find the behavior (DYA fast-keymap: a saved binding whose behavior is not in this
      // firmware). Shown as an unknown key instead of failing the whole keymap.
      const u32 = v => Number.isInteger(v) && v >= 0 && v <= 0xffffffff;
      if (!binding || !(u32(binding.behaviorId) || binding.behaviorId === -1) || !u32(binding.param1) || !u32(binding.param2)) throw Error('キー割当の値が不正です');
      return { behaviorId: binding.behaviorId, param1: binding.param1, param2: binding.param2 };
    }) };
  });
  if (new Set(layers.map(l => l.id)).size !== layers.length) throw Error('レイヤーIDが重複しています');
  const values = v => Object.fromEntries(Object.entries(v && typeof v === 'object' ? v : {}).slice(0, 64).filter(([k]) => /^\d+$/.test(k)).map(([k, name]) => [k, text(name)]));
  const behaviors = Object.fromEntries(Object.entries(raw.behaviors || {}).slice(0,512).map(([id, detail]) => [id, { name: text(detail.name), alias: text(detail.alias), values: values(detail.values) }]));
  const serial = typeof raw.serial === 'string' && /^[0-9A-F]{1,64}$/.test(raw.serial) ? raw.serial : undefined;
  return { name: text(raw.name), ...(serial ? { serial } : {}), layoutName: text(raw.layoutName), keys, layers, behaviors, demo: !!raw.demo, source: text(raw.source) };
}
export function hidLabel(usage) {
  const mods=usage>>>24;if(mods)return `${['Ctrl','Shift','Alt','⌘','RCtrl','RShift','RAlt','R⌘'].filter((_,i)=>mods&(1<<i)).join('+')}+${hidLabel(usage&0xffffff)}`;
  const page=usage>>>16, code=usage&0xffff;
  // Consumer page (media keys), named as Keeb Studio's key picker names them.
  if (page === 0x0c) return ({0xe9:'音量+',0xea:'音量-',0xe2:'ミュート',0xcd:'再生/停止',0xb5:'次',0xb6:'前',0xb7:'停止',0x6f:'明るく',0x70:'暗く'})[code] || `HID c:${code.toString(16)}`;
  if (page !== 0 && page !== 7) return `HID ${page.toString(16)}:${code.toString(16)}`;
  if (code>=104 && code<=115) return `F${code-91}`;
  if (code>=89 && code<=97) return `KP${code-88}`;
  if (code>=4 && code<=29) return String.fromCharCode(65+code-4);
  if (code>=30 && code<=38) return String(code-29);
  if (code===39) return '0';
  if (code>=58 && code<=69) return `F${code-57}`;
  return ({40:'Enter',41:'Esc',42:'⌫',43:'Tab',44:'Space',45:'−',46:'=',47:'[',48:']',49:'\\',51:';',52:"'",53:'`',54:',',55:'.',56:'/',57:'Caps',73:'Ins',74:'Home',75:'PgUp',76:'Del',77:'End',78:'PgDn',79:'→',80:'←',81:'↓',82:'↑',70:'PrtSc',71:'ScrLk',72:'Pause',83:'NumLk',84:'KP/',85:'KP*',86:'KP-',87:'KP+',88:'KP Enter',98:'KP0',99:'KP.',100:'\\',101:'Menu',103:'KP=',135:'ろ',136:'かな/カナ',137:'¥',138:'変換',139:'無変換',144:'かな',145:'英数',224:'Ctrl',225:'Shift',226:'Alt',227:'⌘',228:'Ctrl',229:'Shift',230:'Alt',231:'⌘'})[code] || `Key ${code}`;
}
export function bindingLabel(binding, behaviors) {
  const detail=behaviors[binding.behaviorId];
  const alias=behaviorAlias(detail);
  const name=(detail?.name || '').toLowerCase();
  if (alias==='trans' || /transparent/.test(name)) return '▽';
  if (alias==='none' || /none|no operation/.test(name)) return '—';
  if(alias==='mkp'){const n=binding.param1;return `&mkp ${n&&!(n&(n-1))?'MB'+(Math.log2(n)+1):n}`;}
  if (alias==='kp') {
    const mods=binding.param1>>>24;
    return `${mods ? `${['Ctrl','Shift','Alt','⌘','RCtrl','RShift','RAlt','R⌘'].filter((_,i)=>mods&(1<<i)).join('+')}+` : ''}${hidLabel(binding.param1&0xffffff)}`;
  }
  if (alias==='mt' || /mod[ -]?tap/.test(name)) return `${hidLabel(binding.param1)} / ${hidLabel(binding.param2)}`;
  if (alias==='lt' || /layer[ -]?tap/.test(name)) return `L${binding.param1} / ${hidLabel(binding.param2)}`;
  if (['mo','to','tog','sl','df'].includes(alias)) return `${alias.toUpperCase()} ${binding.param1}`;
  // &bt's first value is the command (BT_SEL = 3), the second the profile: show them as the keymap writes them.
  if (alias==='bt') {const command=['BT_CLR','BT_NXT','BT_PRV','BT_SEL','BT_CLR_ALL','BT_DISC'][binding.param1];if(command)return [3,5].includes(binding.param1)?`${command} ${binding.param2}`:command;}
  // -1: the keyboard has no such behavior (a saved binding the firmware no longer has).
  if (binding.behaviorId === -1) return 'Unknown';
  const title=detail?.alias || detail?.name || `Behavior ${binding.behaviorId}`;
  return `${title}${binding.param1 || binding.param2 ? ` ${binding.param1}${binding.param2 ? ` / ${binding.param2}` : ''}` : ''}`;
}

/** Display semantics; opaque lookup keys identify configured display rules, never writable bindings. */
function baseLegend(binding,behaviors){
 const detail=behaviors[binding.behaviorId]||{},alias=detail.alias?.replace(/^&/,'').toLowerCase(),name=(detail.name||'').toLowerCase();
 const label=bindingLabel(binding,behaviors);
 if(binding.behaviorId===-1)return{tap:label,hold:'',shifted:'',kind:'unknown'};
 if(label==='▽')return{tap:'▽',hold:'',shifted:'',kind:'transparent'};
 if(label==='—')return{tap:'',hold:'',shifted:'',kind:'none'};
 const mt=alias==='mt'||/mod[ -]?tap/.test(name),lt=alias==='lt'||/layer[ -]?tap/.test(name);
 if(mt||lt)return{tap:hidLabel(binding.param2),hold:mt?hidLabel(binding.param1):`L${binding.param1}`,shifted:'',kind:'dual'};
 const value=detail.values?.[binding.param1];
 if(value&&!binding.param2&&!['kp','mo','to','tog','sl','df','bt','out','mkp','msc','mmv'].includes(alias))return{tap:value,hold:'',shifted:detail.name||alias||'',kind:'custom'};
 return{tap:label,hold:'',shifted:'',kind:['mo','to','tog','sl','df'].includes(alias)?'layer':alias==='kp'||/key press/.test(name)?'normal':'custom'};
}

export function bindingLegend(binding,behaviors){
 const legend=baseLegend(binding,behaviors),alias=behaviorAlias(behaviors[binding.behaviorId]);
 if(alias){legend.lookupKeys=[numericDisplayKey(alias,binding.param1,binding.param2)];const direction=directionKey(alias,binding.param1);if(direction)legend.lookupKeys.push(direction);
 if(alias==='kp')legend.tapKey=numericDisplayKey('kp',binding.param1);
 if(alias==='mt'||alias==='lt'){legend.tapKey=numericDisplayKey('kp',binding.param2);if(alias==='mt')legend.holdKey=numericDisplayKey('kp',binding.param1);}}
 if(legend.kind==='custom'){legend.behavior=alias?'&'+alias:`zmk:behavior:${binding.behaviorId}`;legend.lookupKeys=[...(legend.lookupKeys||[]),`zmk:behavior:${binding.behaviorId}`];}
 legend.category=zmkCategory(alias,binding,legend);
 return legend;
}

function zmkCategory(alias,binding,legend){
 if(legend.kind==='layer')return 'layer';if(legend.kind==='dual')return alias==='lt'?'layer':'modifier';if(legend.kind==='none')return 'none';
 if(['mkp','mmv','msc'].includes(alias))return 'mouse';
 if(['bt','out','reset','sys_reset','bootloader','studio_unlock','soft_off','rgb_ug','bl','ext_power'].includes(alias))return 'system';
 if(alias==='kp'){const usage=binding.param1;if((usage>>>16&255)===12)return 'media';if(usage>>>24||(usage&65535)>=224&&(usage&65535)<=231)return 'modifier';}
 return 'normal';
}
