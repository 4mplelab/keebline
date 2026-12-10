/**
 * ZeroShift (te9no/zmk-feature-zeroshift) over its Studio subsystem `zeroshift__v1`:
 * raw byte payloads, see its docs/studio-descriptor.md.
 *   describe [0]            -> UTF-8 JSON {model, central, slots|left|right: [{label, modes: [[id, name]]}]}
 *   read     [1, side]      -> int32le status, saved ids, active ids (one byte per slot)
 *   write    [2, side, ids] -> same as read. Saved ids take effect when that half restarts.
 * side: 0 = left, 1 = right.
 */
export const ZEROSHIFT='zeroshift__v1';
const raw={encode:bytes=>Uint8Array.from(bytes),decode:bytes=>new Uint8Array(bytes)};
const UNLOCK_REQUIRED=1;
async function call(session,bytes){
 try{return await session.custom(ZEROSHIFT,raw,bytes);}
 catch(error){if(error?.condition===UNLOCK_REQUIRED)throw Error('モジュールの設定にはキーボード側で Studio の解除が必要です');throw error;}
}
function slotsOf(descriptor,side){
 const list=descriptor[side]??descriptor.slots;
 if(!Array.isArray(list)||list.length>16)throw Error('ZeroShift の構成が不正です');
 return list.map(s=>({label:String(s?.label??''),modes:(Array.isArray(s?.modes)?s.modes:[]).filter(m=>Array.isArray(m)&&Number.isInteger(m[0])&&m[0]>=0&&m[0]<=255).map(([id,name])=>({id,name:String(name??'')}))}));
}
function state(bytes,count){
 if(bytes.length<4)throw Error('ZeroShift の応答が不正です');
 const status=new DataView(bytes.buffer,bytes.byteOffset,4).getInt32(0,true);
 if(status)throw Error(`ZeroShift の操作に失敗しました（${status}）`);
 if(bytes.length<4+2*count)throw Error('ZeroShift の応答が短すぎます');
 return{saved:[...bytes.slice(4,4+count)],active:[...bytes.slice(4+count,4+2*count)]};
}
export function createZeroShift(session){
 if(!session.find(ZEROSHIFT))return null;
 let descriptor=null;
 const describe=async()=>{
  if(descriptor)return descriptor;
  const json=JSON.parse(new TextDecoder().decode(await call(session,[0])));
  const sides=['left','right'].map(side=>({side,slots:slotsOf(json,side)}));
  return descriptor={model:String(json.model??''),central:json.central==='left'?'left':'right',sides};
 };
 const sideIndex=side=>side==='right'?1:0;
 return{
  describe,
  /** {saved, active} mode ids for each slot of one half. */
  async read(side){const d=await describe();return state(await call(session,[1,sideIndex(side)]),d.sides[sideIndex(side)].slots.length);},
  /** Saves mode ids for one half; they apply when that half restarts. */
  async write(side,ids){const d=await describe(),count=d.sides[sideIndex(side)].slots.length;if(ids.length!==count)throw Error('スロットの数が合いません');return state(await call(session,[2,sideIndex(side),...ids]),count);},
 };
}
