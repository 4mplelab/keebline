import {openInputV2,capabilities} from './input-v2.mjs';
import { normalizeSnapshot } from './model.mjs';
import { inputCodec,fastCodec } from './protocol.mjs';
import {loadFastBehaviors} from './fast-behaviors.mjs';
/** All requests are read-only except enabling/disabling the existing telemetry stream. */
/** `onRaw` receives the raw bindings (and, with fast-keymap, every behavior with its parameters) for editing. */
/** The names the firmware gives a behavior's fixed param1 values (its metadata), e.g. &bat_type 1 → NiMH. */
function valueNames(metadata){
  const out={};
  for(const set of Array.isArray(metadata)?metadata:[])for(const p of set?.param1||[])if(Number.isInteger(p?.constant)&&p.name&&Object.keys(out).length<64)out[p.constant]=String(p.name).slice(0,48);
  return out;
}
function readCache(cache,key){try{const v=cache?.get(key);return v&&typeof v==='object'?v:{};}catch{return{};}}
function writeCache(cache,key,value){try{cache?.set(key,value);}catch{/* A failed cache write only costs the next load. */}}
/** `cache` ({get(key), set(key, value)}, optional) keeps fast-keymap data between connections. */
/** `onPartial` receives the keymap with only its first layer while the other layers are still loading. */
export async function readSnapshot({rpc,custom,find,name,serial,check=()=>{},onRaw=()=>{},onPartial,cache}) {
  let keys,layers,layoutName,source;
  const behaviors={};
  if(find('cormoran__fast_keymap')) {
    const get=async request=>{const result=await custom('cormoran__fast_keymap',fastCodec,request);check();if(result.error)throw Error('高速キーマップ取得に失敗しました');return result;};
    const snapshot=(await get({getSnapshot:true})).snapshot;
    if(!snapshot?.layers?.length || snapshot.layers.length>32)throw Error('レイヤー情報が不正です');
    // fast-keymap fingerprints are opaque cache keys: reuse a group from the last load while its fp matches.
    const key=`zmk-fast-keymap:${name}`,saved=readCache(cache,key),hit=(fp,value)=>fp&&value?.fp===fp?value.data:undefined;
    const layoutFp=`${snapshot.activeLayoutIndex}:${snapshot.physicalLayoutFp}`;
    let layout=snapshot.physicalLayoutFp?hit(layoutFp,saved.layout):undefined;
    if(!layout)layout=(await get({getPhysicalLayout:{layoutIndex:snapshot.activeLayoutIndex}})).getPhysicalLayout?.layout;
    keys=layout?.keys?.map(key=>({...key,width:key.width||layout.defaultWidth,height:key.height||layout.defaultHeight}));layoutName=layout?.name;
    const cachedLayers=Object.fromEntries(snapshot.layers.map(info=>[info.id,hit(info.fp,saved.layers?.[info.id])]).filter(([,v])=>v));
    const fetched=[],fetchLayers=async ids=>{for(let i=0;i<ids.length;i+=16) fetched.push(...((await get({getLayers:{layerIds:ids.slice(i,i+16)}})).getLayers?.layers || []));};
    const layerOf=info=>{const layer=cachedLayers[info.id]||fetched.find(l=>l.id===info.id);return layer&&{...layer,name:info.name||layer.name};};
    const missing=snapshot.layers.filter(info=>!cachedLayers[info.id]).map(info=>info.id),first=snapshot.layers[0].id;
    // The first layer and the behavior labels come first, so it can be shown while the rest load (as DYA Studio does).
    const staged=!!onPartial&&missing.includes(first)&&missing.length>1;
    await fetchLayers(staged?[first]:missing);check();
    const entries=await loadFastBehaviors(get,snapshot,saved.behaviors);check();
    for(const entry of entries) behaviors[entry.localId]={name:entry.details?.displayName,alias:entry.details?.alias,values:valueNames(entry.details?.metadata)};
    if(staged){
      try{onPartial(normalizeSnapshot({name,serial,keys,layers:[layerOf(snapshot.layers[0])],layoutName,behaviors,source:'DYA fast-keymap'}));}catch{/* the full read below still decides */}
      await fetchLayers(missing.filter(id=>id!==first));check();
    }
    layers=snapshot.layers.map(layerOf);
    writeCache(cache,key,{
      layout:{fp:layoutFp,data:layout},behaviors:{fp:snapshot.behaviorsFp,bits:snapshot.defFpBits||16,data:entries},
      layers:Object.fromEntries(snapshot.layers.map((info,i)=>[info.id,{fp:info.fp,data:layers[i]}])),
    });
    onRaw({layers,availableLayers:snapshot.availableLayers,maxLayerNameLength:snapshot.maxLayerNameLength,behaviors:entries.map(e=>({id:e.localId,name:e.details?.displayName||'',alias:e.details?.alias||'',metadata:e.details?.metadata||[]}))});
    source='DYA fast-keymap';
  } else {
    const map=(await rpc({keymap:{getKeymap:true}})).keymap?.getKeymap;check();
    const layouts=(await rpc({keymap:{getPhysicalLayouts:true}})).keymap?.getPhysicalLayouts;check();
    const layout=layouts?.layouts?.[layouts.activeLayoutIndex];
    keys=layout?.keys;layoutName=layout?.name;layers=map?.layers;
    if(!keys?.length || keys.length>512 || !layers?.length || layers.length>32) throw Error('Studioの物理レイアウト/キーマップを取得できません');
    const ids=[...new Set(layers.flatMap(layer=>layer.bindings.map(b=>b.behaviorId)))];
    if(ids.length>128)throw Error('Behavior数が表示上限を超えています');
    for(const id of ids) {
      try { const info=(await rpc({behaviors:{getBehaviorDetails:{behaviorId:id}}})).behaviors?.getBehaviorDetails; check();if(info)behaviors[id]={name:info.displayName,values:valueNames(info.metadata)}; }
      catch(error) {check(); /* Unknown behavior keeps its numeric id. */}
    }
    onRaw({layers,availableLayers:map.availableLayers,maxLayerNameLength:map.maxLayerNameLength});
    source='ZMK Studio';
  }
  check();return normalizeSnapshot({name,serial,keys,layers,layoutName,behaviors,source});
}
export async function stopInput(session) {
  const {custom,find}=session;
  if(!find('zmk__input_stream'))return;
  if((await capabilities(session)).secureRequired){const stop=await openInputV2(session,{onEvent:()=>{},keyEvents:()=>false,layers:false});await stop({strict:true});return;}
  const response=await custom('zmk__input_stream',inputCodec,{disableStream:{}});
  if(response.error||!response.ok)throw Error('入力通知を停止できません。Studioを解除してください');
}
export async function startInput(session) {
  const {custom,disableCustom=custom,find,subscribe,onEvent,keyEvents=()=>true,passive=false}=session;
  if(!find('zmk__input_stream')) return null;
  const modern=await openInputV2(session,{onEvent,keyEvents,passive,autoRegister:session.autoRegisterInput===true,onProgress:session.onInputProgress,diagnostics:session.onInputDiagnostic});if(modern)return modern;
  const native=await session.nativeInput?.start({secure:false,modern:false,passive,onSignal:kind=>{if(kind==='live')onEvent({kind:'native-live'});}});
  const unsubscribe=native?()=>{}:subscribe('zmk__input_stream',payload=>{
    // Current FW encodes physical-key notifications as field 1. Drop them
    // before decoding their binding details; keep layer notifications alive.
    if(!keyEvents()&&payload[0]===10)return;
    try { const event=inputCodec.notification(payload);if(event.layerChange)onEvent({kind:'layer',index:event.layerChange.layerIndex});if(event.keyEvent&&keyEvents())onEvent({kind:'key',position:event.keyEvent.position,pressed:event.keyEvent.pressed}); }catch{/* Drop malformed telemetry without changing the display. */}
  });
  try { if(!passive){const response=await custom('zmk__input_stream',inputCodec,{enableStream:{}});if(response.error || !response.ok)throw Error('入力通知を開始できません');} }
  catch(error){unsubscribe();await native?.stop();throw error;}
  if(native)await native.state(null);
  let stopped=false;
  return async({strict=false}={})=>{
    if(stopped)return;
    if(passive){unsubscribe();await native?.stop();stopped=true;return;}
    if(strict){
      await stopInput({...session,custom:disableCustom});
      unsubscribe();await native?.stop();stopped=true;
    }else{
      unsubscribe();await native?.stop();stopped=true;
      try{await disableCustom('zmk__input_stream',inputCodec,{disableStream:{}});}catch{/* Physical disconnect still releases the transport when locked. */}
    }
  };
}
