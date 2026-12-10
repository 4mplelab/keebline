import {test} from 'node:test';import assert from 'node:assert/strict';
import {readSnapshot} from '../packages/zmk/session.mjs';

function keyboard(){
 const state={layerFp:[11,21],behaviorsFp:7,physicalLayoutFp:5},calls=[];
 const layer=(id,code)=>({id,name:`L${id}`,bindings:[{behaviorId:1,param1:0x70000|code,param2:0}]});
 const custom=async(_id,_codec,r)=>{
  calls.push(Object.keys(r)[0]);
  if(r.getSnapshot)return{snapshot:{activeLayoutIndex:0,physicalLayoutFp:state.physicalLayoutFp,behaviorsFp:state.behaviorsFp,layers:[{id:0,name:'Base',fp:state.layerFp[0]},{id:1,name:'Nav',fp:state.layerFp[1]}]}};
  if(r.getPhysicalLayout)return{getPhysicalLayout:{layout:{name:'LisM',defaultWidth:100,defaultHeight:100,keys:[{x:0,y:0,width:0,height:0,r:0,rx:0,ry:0}]}}};
  if(r.getLayers)return{getLayers:{layers:r.getLayers.layerIds.map(id=>layer(id,id===0?4:5))}};
  if(r.listBehaviors)return{listBehaviors:{behaviors:[{localId:1,details:{displayName:'Key Press',alias:'kp',metadata:[]}}]}};
 };
 return{state,calls,session:{custom,find:id=>id==='cormoran__fast_keymap',rpc:async()=>({}),name:'LisM'}};
}
const memory=()=>{const m=new Map();return{get:k=>m.get(k),set:(k,v)=>m.set(k,structuredClone(v))};};

test('fast-keymap data is reused while its fingerprint matches',async()=>{
 const k=keyboard(),cache=memory();
 const first=await readSnapshot({...k.session,cache});
 assert.deepEqual(k.calls,['getSnapshot','getPhysicalLayout','getLayers','listBehaviors']);
 k.calls.length=0;
 const second=await readSnapshot({...k.session,cache});
 assert.deepEqual(k.calls,['getSnapshot']);
 assert.deepEqual(second,first);
});

test('only the groups whose fingerprint changed are read again',async()=>{
 const k=keyboard(),cache=memory();
 await readSnapshot({...k.session,cache});
 k.calls.length=0;k.state.layerFp[1]=22;
 let raw;await readSnapshot({...k.session,cache,onRaw:v=>{raw=v;}});
 assert.deepEqual(k.calls,['getSnapshot','getLayers']);
 assert.equal(raw.layers.length,2);
 k.calls.length=0;k.state.behaviorsFp=8;
 await readSnapshot({...k.session,cache});
 assert.deepEqual(k.calls,['getSnapshot','listBehaviors']);
});

test('a broken cache only costs a full read',async()=>{
 const k=keyboard();
 await readSnapshot({...k.session,cache:{get:()=>{throw Error('blocked');},set:()=>{throw Error('blocked');}}});
 assert.equal(k.calls.length,4);
});

import {defFp,maskDefFp} from '../packages/zmk/fast-keymap/fingerprint.mjs';
import {STANDARD_BEHAVIORS,FK_DEFINITION_VERSION} from '../packages/zmk/fast-keymap/standard-behaviors.mjs';
import {loadFastBehaviors} from '../packages/zmk/fast-behaviors.mjs';

test('vendored def_fp matches the upstream golden vectors',()=>{
 assert.equal(defFp('a','b',[]),0x77d4f6fe);
 assert.equal(defFp('kp','Key Press',[{param1:[{name:'Key',hidUsage:{keyboardMax:255,consumerMax:4095}}],param2:[]}]),0x8f0abb1f);
});

test('standard behaviors come from the bundle; only unknown ones are asked for',async()=>{
 const kp=STANDARD_BEHAVIORS.kp,bits=16,fp=maskDefFp(defFp(kp.alias,kp.displayName,kp.metadata),bits),calls=[];
 const get=async r=>{calls.push(r);
  if(r.listBehaviors)return{listBehaviors:{behaviors:[{localId:1,defFp:fp,details:null},{localId:9,defFp:0x1234,details:null}]}};
  if(r.getBehaviors)return{getBehaviors:{behaviors:[{id:9,details:{displayName:'ZeroShift',alias:'zs',metadata:[]}}]}};
 };
 const snapshot={definitionVersion:FK_DEFINITION_VERSION,defFpBits:bits,behaviorsFp:3};
 const list=await loadFastBehaviors(get,snapshot,undefined);
 assert.equal(calls[0].listBehaviors.details,1); // CUSTOM on the first load
 assert.deepEqual(calls[1].getBehaviors.behaviorIds,[9]);
 assert.equal(list[0].details.alias,'kp');assert.equal(list[1].details.alias,'zs');
 calls.length=0;
 const again=await loadFastBehaviors(get,{...snapshot,behaviorsFp:4},{fp:3,bits,data:list});
 assert.equal(calls.length,1);assert.equal(calls[0].listBehaviors.details,0); // NONE: all known
 assert.equal(again[1].details.alias,'zs');
 calls.length=0;
 await loadFastBehaviors(get,{...snapshot,definitionVersion:99},undefined);
 assert.equal(calls[0].listBehaviors.details,2); // ALL when the bundle cannot be trusted
});

test('progressive load shows the first layer before the others arrive',async()=>{
 const k=keyboard(),parts=[];
 const full=await readSnapshot({...k.session,onPartial:p=>parts.push({p,calls:[...k.calls]})});
 assert.equal(parts.length,1);assert.equal(parts[0].p.layers.length,1);
 assert.deepEqual(parts[0].calls,['getSnapshot','getPhysicalLayout','getLayers','listBehaviors']);
 assert.equal(full.layers.length,2);assert.equal(k.calls.at(-1),'getLayers');
});
