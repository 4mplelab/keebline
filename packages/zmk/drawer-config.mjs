import {bindingLegend,bindingLabel} from './model.mjs';
import {parseDocument,stringify} from 'yaml';
import codes from './keycodes.json' with {type:'json'};
import {numericDisplayKey} from './display-keys.mjs';
const mods={LC:1,LS:2,LA:4,LG:8,RC:16,RS:32,RA:64,RG:128};
function expressions(source){
 const tokens=source.match(/0x[0-9a-f]+|\d+|[A-Z_][A-Z_0-9]*|[(),]/gi)||[];
 if(tokens.join('')!==source.replace(/\s/g,''))throw Error('未対応の式です');let at=0;
 function read(depth=0){if(depth>24)throw Error('式が深すぎます');const token=tokens[at++];if(!token)throw Error('値がありません');
  if(tokens[at]==='('){at++;const args=[read(depth+1)];while(tokens[at]===','){at++;args.push(read(depth+1));}if(tokens[at++]!==')')throw Error('括弧が不正です');
   if(Object.hasOwn(mods,token)&&args.length===1)return(args[0]|mods[token]<<24)>>>0;
   if(token==='MOVE'&&args.length===2)return((args[0]&65535)<<16|args[1]&65535)>>>0;
   if(token==='MOVE_X'&&args.length===1)return((args[0]&65535)<<16)>>>0;if(token==='MOVE_Y'&&args.length===1)return(args[0]&65535)>>>0;
   throw Error('未対応の関数です');
  }
  if(Object.hasOwn(codes,token))return codes[token];if(/^0x[0-9a-f]+$|^\d+$/i.test(token)){const n=Number(token);if(n<=0xffffffff)return n;}
  throw Error(`未対応のキーコード：${token}`);
 }
 const values=[];while(at<tokens.length)values.push(read());return values;
}
const bt={BT_CLR:[0,0],BT_NXT:[1,0],BT_PRV:[2,0],BT_SEL:[3],BT_CLR_ALL:[4,0],BT_DISC:[5]};
export function compileBinding(source){
 const match=source.trim().match(/^&([a-z_][a-z_0-9]*)(?:\s+(.*))?$/i);if(!match)throw Error('bindingの書式が不正です');
 const alias=match[1].toLowerCase(),args=match[2]||'';
 const named=args.match(/^(SCRL|MOVE)_(UP|DOWN|LEFT|RIGHT)$/);
 if(named&&((alias==='msc'&&named[1]==='SCRL')||(alias==='mmv'&&named[1]==='MOVE')))return `zmk:${alias}:${named[2].toLowerCase()}`;
 let values;
 if(alias==='bt'){const m=args.match(/^(BT_[A-Z_]+)(?:\s+(.*))?$/);values=m&&bt[m[1]]?[...bt[m[1]],...expressions(m[2]||'')]:expressions(args);}
 else values=expressions(args);
 if(values.length>2)throw Error('パラメータが多すぎます');return numericDisplayKey(alias,values[0]||0,values[1]||0);
}
function labels(value){
 if(typeof value==='string'||typeof value==='number')return{tap:String(value).slice(0,96)};
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('ラベルの形式が不正です');const out={};
 for(const [role,short]of [['tap','t'],['hold','h'],['shifted','s']])if(Object.hasOwn(value,role)||Object.hasOwn(value,short))out[role]=String(value[role]??value[short]??'').slice(0,96);
 if(!Object.keys(out).length)throw Error('表示文字がありません');return out;
}
const zmkAliases=new Set(['kp','mt','lt','mo','to','tog','sl','sk','df','bt','out','mkp','msc','mmv','rgb_ug','bl','ext_power','caps_word','key_repeat','none','trans','studio_unlock','bootloader','sys_reset','soft_off']);
const ownConstant=input=>{const m=input.trim().match(/^&([a-z_][a-z_0-9]*)\s+([A-Z][A-Z0-9_]*)(\s|$)/);return !!m&&!zmkAliases.has(m[1].toLowerCase());};
export function importDrawerConfig(source,{allowEmpty=false}={}){
 if(source.length>1_000_000)throw Error('変換設定が大きすぎます');
 const document=parseDocument(source,{uniqueKeys:false,stringKeys:true});if(document.errors.length)throw Error(document.errors[0].message);
 const value=document.toJS({maxAliasCount:100}),config=value?.parse_config;
 if(!config||typeof config!=='object')throw Error('parse_configがありません');
 const entries=new Map(),warnings=[];
 for(const [name,binding]of [['zmk_keycode_map',false],['raw_binding_map',true]]){
  const map=config[name];if(map===undefined)continue;if(!map||typeof map!=='object'||Array.isArray(map))throw Error(`${name}の形式が不正です`);
  for(const [input,output]of Object.entries(map)){
   if(entries.size>=1024)throw Error('変換ルールが多すぎます');
   try{const key=compileBinding(binding?input:`&kp ${input}`);entries.set(key,{key,input,...labels(output)});}catch(error){
    // A keyboard's own behavior with its own constant names (&bat_type LISM_BAT_NIMH): for keymap-drawer, which reads the
    // keymap's text; an app sees only numbers, so it is not counted as unreadable (write "&bat_type 1" for the app).
    if(binding&&ownConstant(input))continue;
    warnings.push(`${input}：${error.message}`);}
  }
 }
 if(!entries.size&&!allowEmpty)throw Error('読み込める変換ルールがありません');return{rules:[...entries.values()],warnings};
}

/** Synthetic display data for testing imported rules without connecting hardware. */
export function drawerPreview(){
 const behaviors={1:{alias:'kp'},2:{alias:'mt'},3:{alias:'msc'},4:{alias:'trans'}};
 const base=[{behaviorId:1,param1:0x70004,param2:0},{behaviorId:2,param1:0x700e3,param2:0x70009},{behaviorId:1,param1:34013236,param2:0},{behaviorId:3,param1:200,param2:0}];
 const nav=[{behaviorId:1,param1:0x70050,param2:0},{behaviorId:4,param1:0,param2:0},{behaviorId:4,param1:0,param2:0},{behaviorId:1,param1:0x7004f,param2:0}];
 return{layers:[base,nav].map((bindings,i)=>({name:i?'Navigation':'Base',labels:bindings.map(b=>bindingLabel(b,behaviors)),legends:bindings.map(b=>bindingLegend(b,behaviors))}))};
}

/** Editable keymap-drawer-compatible rules, without changing keyboard firmware. */
export function exportRuleYaml(rules){
 const codes={},bindings={},extra=[];
 for(const rule of rules){
  const input=rule.input||rule.key,binding=input.startsWith('&')?input:`&kp ${input}`;
  let compatible=false;try{compatible=compileBinding(binding)===rule.key;}catch{}
  if(!compatible){extra.push(rule);continue;}
  const map=input.startsWith('&')?bindings:codes;
  map[input]=Object.fromEntries(['tap','hold','shifted'].filter(k=>Object.hasOwn(rule,k)).map(k=>[k,rule[k]]));
 }
 return stringify({parse_config:{...(Object.keys(codes).length?{zmk_keycode_map:codes}:{}),raw_binding_map:bindings},...(extra.length?{keymap_viewer_rules:extra}:{})});
}
export function parseRuleYaml(source){
 const result=importDrawerConfig(source,{allowEmpty:true});
 if(result.warnings.length)throw Error(result.warnings.join('、'));
 const value=parseDocument(source,{uniqueKeys:true,stringKeys:true});if(value.errors.length)throw Error(value.errors[0].message);
 const extra=value.toJS({maxAliasCount:100})?.keymap_viewer_rules;
 if(extra!==undefined){
  if(!Array.isArray(extra))throw Error('keymap_viewer_rulesは配列で指定してください');
  for(const r of extra){if(!r||typeof r.key!=='string'||!/^zmk:[a-z0-9_:.-]+$/i.test(r.key)||r.key.length>96)throw Error('保存済みの動作IDが不正です');result.rules.push({key:r.key,input:String(r.input||r.key).slice(0,96),...labels(r)});}
 }
 if(result.rules.length>1024)throw Error('変換ルールが多すぎます');
 return result.rules;
}
