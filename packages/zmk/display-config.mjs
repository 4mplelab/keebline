import {parseDocument,stringify} from 'yaml';
import {displayDefinitions} from '../api/display.mjs';
// Accept the position-based subset of keymap-drawer's ComboSpec. No CSS or code execution.
export function parseDisplayYaml(source){
 if(typeof source!=='string'||source.length>1_000_000)throw Error('表示用YAMLが大きすぎます');
 const doc=parseDocument(source,{uniqueKeys:true});if(doc.errors.length)throw Error(doc.errors[0].message);
 const raw=doc.toJS({maxAliasCount:50})??{};if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('YAMLの先頭はマッピングにしてください');
 const allowed=['layout','layers','draw_config','combos','behaviors','keys'];for(const k of Object.keys(raw))if(!allowed.includes(k))throw Error(`未対応の項目：${k}`);
 const combos=raw.combos??[];if(!Array.isArray(combos))throw Error('combosは一覧にしてください');
 const known=['positions','key_positions','p','key','k','layers','l','align','a','offset','o','dendron','d','slide','s','width','w','height','h','rotation','r','hidden'];
 const warnings=[];
 const converted=combos.map((c,i)=>{
  if(!c||typeof c!=='object')throw Error(`コンボ${i+1}の形式が不正です`);
  for(const k of Object.keys(c))if(!known.includes(k))throw Error(`コンボ${i+1}：未対応の項目 ${k}（キー番号指定を使ってください）`);
  const key=c.key??c.k,legend=typeof key==='string'?key:{tap:key?.tap??key?.t??'',hold:key?.hold??key?.h??'',shifted:key?.shifted??key?.s??'',...(key?.category?{category:key.category}:{})};
  return{positions:c.positions??c.key_positions??c.p,key:legend,layers:c.layers??c.l,align:c.align??c.a,offset:c.offset??c.o,slide:c.slide??c.s,dendron:c.dendron??c.d,width:c.width??c.w,height:c.height??c.h,rotation:c.rotation??c.r,hidden:c.hidden};
 });
 if(raw.layout||raw.layers||raw.draw_config)warnings.push('layout・layers・draw_configは取り込みません。配列は接続したキーボードのものを使います。');
 return{definitions:displayDefinitions({combos:converted,behaviors:raw.behaviors,keys:raw.keys}),warnings};
}
export function exportDisplayYaml(definitions){return stringify(displayDefinitions(definitions),{lineWidth:100});}
export const displayExample=`# 表示用の定義です。FWは変更しません。キー番号は0始まり。
combos:
  - p: [0, 1]
    k: Esc
    l: []                 # 空なら全レイヤー。番号はFWのレイヤーID、文字列は名前
    a: top               # mid / top / bottom / left / right
    o: 0.3               # キーサイズを基準にした間隔
# 接続先で確認した動作名（&td0等）または zmk:behavior:ID に一致
behaviors:
  '&td0':
    kind: tap-dance
    name: Tab / Esc
    actions:
      - {tap: Tab}        # 自動で「1回」
      - {tap: Esc}        # 自動で「2回」
# 動作名が不明なら、キー位置・レイヤーを明示できます
keys:
  - position: 5
    layers: [Base]
    kind: mod-morph
    name: Esc / Grave
    actions:
      - {label: 通常, tap: Esc}
      - {label: Shift・GUI, tap: Grave}
`;
