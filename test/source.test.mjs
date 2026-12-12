import {test} from 'node:test';import assert from 'node:assert/strict';
import {demoSnapshot,validateSnapshot,validEvent} from '../packages/api/index.mjs';
import {createZmkSource} from '../packages/zmk/index.mjs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),protobuf=require('protobufjs/light');
const notification=protobuf.Root.fromJSON(require('../packages/zmk/proto/input_stream.schema.json')).lookupType('zmk.input_stream.Notification');
function fixture(stream=false){let lock=1,lockListener,closedListener,closed=0,notify,rejectStop=false;const streamCalls=[];
 const session={name:'Test',rpc:async request=>{
 if(request.core)return{core:{getLockState:lock}};
 if(request.keymap?.getKeymap)return{keymap:{getKeymap:{layers:[{id:10,name:'Base',bindings:[{behaviorId:1,param1:0x70004,param2:0}]},{id:20,name:'Nav',bindings:[{behaviorId:1,param1:0x70005,param2:0}]}]}}};
 if(request.keymap?.getPhysicalLayouts)return{keymap:{getPhysicalLayouts:{activeLayoutIndex:0,layouts:[{name:'Keys',keys:[{x:0,y:0,width:100,height:100,r:0,rx:0,ry:0}]}]}}};
 return{behaviors:{getBehaviorDetails:{displayName:'Key Press'}}};},find:id=>stream&&id==='zmk__input_stream'?{index:0}:null,custom:async(_id,_codec,request)=>{if(request.getCapabilities)return{error:{message:'Unsupported'}};streamCalls.push(request);if(rejectStop&&request.disableStream)return{error:{message:'Locked'}};return lock===1?{ok:{}}:{error:{message:'Locked'}};},subscribe:(_id,callback)=>{notify=callback;return()=>{};},onLock:fn=>{lockListener=fn;return()=>{};},onClose:fn=>{closedListener=fn;return()=>{};},close:async()=>{closed++;}};
 const source=createZmkSource({open:async()=>session}),events=[];source.subscribe(event=>events.push(event));
 return{source,events,session,streamCalls,refuseStop(value){rejectStop=value;},get closed(){return closed;},notify(value){notify?.(notification.encode(notification.create(value)).finish());},setLock(value){lock=value;lockListener?.(value===1);},drop(){closedListener?.();}};
}
test('firmware-neutral contract validates geometry, layer ids and key indexes',()=>{
 const sample=demoSnapshot();assert.equal(sample.layers[1].id,20);assert.equal('behaviors' in sample,false);
 assert.throws(()=>validateSnapshot({...sample,keys:[{...sample.keys[0],width:Infinity}]}));
 assert.throws(()=>validateSnapshot({...sample,layers:[{id:1,name:'Bad',labels:[]}]}));
 assert.equal(validEvent({type:'key',position:1,pressed:false}),true);assert.equal(validEvent({type:'key',position:-1,pressed:true}),false);
});
test('ZMK adapter returns common labels, never leaks behavior encoding and reloads only on request',async()=>{
 const f=fixture();await f.source.connect('fake');const snapshots=()=>f.events.filter(e=>e.type==='snapshot');
 assert.deepEqual(snapshots()[0].snapshot.layers.map(l=>l.labels),[['A'],['B']]);assert.equal('bindings' in snapshots()[0].snapshot.layers[0],false);
 assert.equal(snapshots().length,1);await f.source.reload();assert.equal(snapshots().length,2);
 assert.equal(f.events.at(-1).live,false);await f.source.disconnect();assert.equal(f.closed,1);
});
test('lock waits for manual device unlock and stale layer state is not invented',async()=>{
 const f=fixture();f.setLock(0);await f.source.connect('fake');assert.equal(f.events.at(-1).state,'locked');assert.equal(f.events.some(e=>e.type==='snapshot'),false);
 f.setLock(1);await f.source.reload();assert.ok(f.events.some(e=>e.type==='snapshot'));assert.equal(f.events.some(e=>e.type==='layer'),false);await f.source.disconnect();
});
test('yield waits for a late transport open to be closed before acknowledging disconnection',async()=>{
 const f=fixture();let finish;const source=createZmkSource({open:()=>new Promise(resolve=>finish=resolve)});
 const connect=source.connect('slow');await new Promise(resolve=>setImmediate(resolve));let yielded=false;
 const close=source.disconnect().then(()=>yielded=true);await new Promise(resolve=>setImmediate(resolve));assert.equal(yielded,false);
 finish(f.session);await Promise.all([connect,close]);assert.equal(f.closed,1);assert.equal(yielded,true);
});

test('late close failure blocks handoff instead of reporting success',async()=>{
 let finish;const f=fixture();f.session.close=async()=>{throw Error('Still open');};
 const source=createZmkSource({open:()=>new Promise(resolve=>finish=resolve)});
 const opening=source.connect('slow');const connected=assert.rejects(opening,/Still open/);
 await new Promise(resolve=>setImmediate(resolve));const closed=assert.rejects(source.disconnect(),/Still open/);
 finish(f.session);await Promise.all([connected,closed]);
});

test('relocking keeps an enabled stream and locked reload does not disable it',async()=>{
 const f=fixture(true);await f.source.connect('fake');assert.equal(f.events.at(-1).live,true);
 f.setLock(0);assert.equal(f.events.at(-1).state,'locked');assert.equal(f.events.at(-1).live,true);
 await f.source.reload();assert.deepEqual(f.streamCalls,[{enableStream:{}}]);
 f.notify({layerChange:{layerIndex:1}});f.notify({keyEvent:{position:0,pressed:true}});f.notify({keyEvent:{position:0,pressed:false}});
 assert.deepEqual(f.events.slice(-3),[{type:'layer',index:1},{type:'key',position:0,pressed:true},{type:'key',position:0,pressed:false}]);
 f.setLock(1);await f.source.reload();assert.deepEqual(f.streamCalls,[{enableStream:{}}]);
 f.setLock(0);await f.source.disconnect();assert.equal(f.closed,1);assert.deepEqual(f.streamCalls.at(-1),{disableStream:{}});
 const count=f.events.length;f.notify({keyEvent:{position:0,pressed:true}});assert.equal(f.events.length,count);
});

test('a fresh locked connection cannot start a stream; a mid-read relock preserves the old stream',async()=>{
 const f=fixture(true);f.setLock(0);await f.source.connect('fake');assert.equal(f.events.at(-1).live,false);assert.equal(f.streamCalls.length,0);
 f.setLock(1);await f.source.reload();assert.equal(f.streamCalls.length,1);
 let finish;const rpc=f.session.rpc;f.session.rpc=async request=>{if(request.keymap?.getKeymap)await new Promise(resolve=>finish=resolve);return rpc(request);};
 const count=f.events.filter(e=>e.type==='snapshot').length,pending=f.source.reload();
 await new Promise(resolve=>setImmediate(resolve));f.setLock(0);finish();await pending;
 assert.equal(f.events.filter(e=>e.type==='snapshot').length,count);assert.equal(f.events.at(-1).live,true);
 assert.deepEqual(f.streamCalls,[{enableStream:{}}]);f.notify({layerChange:{layerIndex:1}});assert.equal(f.events.at(-1).type,'layer');await f.source.disconnect();
});

test('switching closes the old locked keyboard before opening the next and rejects stale notifications',async()=>{
 const a=fixture(true),b=fixture(true);a.session.name='A';b.session.name='B';const events=[];
 const source=createZmkSource({open:async target=>{if(target==='B')assert.equal(a.closed,1);return target==='A'?a.session:b.session;}});
 source.subscribe(event=>events.push(event));await source.connect('A');a.setLock(0);await source.connect('B');
 assert.equal(events.filter(e=>e.type==='snapshot').at(-1).snapshot.deviceName,'B');
 const count=events.length;a.notify({keyEvent:{position:0,pressed:true}});assert.equal(events.length,count);
 b.notify({keyEvent:{position:0,pressed:true}});assert.equal(events.at(-1).type,'key');await source.disconnect();assert.equal(b.closed,1);
});

test('input OFF stops the firmware stream, suppresses late events, and survives reload and reconnect',async()=>{
 const f=fixture(true);await f.source.setInputEnabled(false);await f.source.connect('fake');
 assert.deepEqual(f.streamCalls,[{disableStream:{}}]);assert.equal(f.events.at(-1).live,false);
 await f.source.reload();assert.equal(f.streamCalls.length,1);
 await f.source.setInputEnabled(true);assert.deepEqual(f.streamCalls.at(-1),{enableStream:{}});
 const snapshots=f.events.filter(e=>e.type==='snapshot').length;
 f.notify({keyEvent:{position:0,pressed:true}});assert.equal(f.events.at(-1).type,'key');
 await f.source.setInputEnabled(false);assert.deepEqual(f.streamCalls.at(-1),{disableStream:{}});assert.equal(f.events.at(-1).live,false);
 const count=f.events.length;f.notify({keyEvent:{position:0,pressed:true}});f.notify({layerChange:{layerIndex:1}});assert.equal(f.events.length,count);
 await f.source.setInputEnabled(false);assert.equal(f.streamCalls.length,3);
 await f.source.reload();await f.source.disconnect();await f.source.connect('again');assert.equal(f.streamCalls.length,4);assert.deepEqual(f.streamCalls.at(-1),{disableStream:{}});
 const before=f.events.filter(e=>e.type==='snapshot').length;
 await f.source.setInputEnabled(true);assert.equal(f.streamCalls.length,5);
 assert.equal(f.events.filter(e=>e.type==='snapshot').length,before);
 assert.ok(before>snapshots);await f.source.disconnect();
});

test('a locked or refused stop never reports OFF and keeps the authorized stream',async()=>{
 const f=fixture(true);await f.source.connect('fake');f.setLock(0);
 await assert.rejects(f.source.setInputEnabled(false),/Studio/);assert.equal(f.streamCalls.length,1);
 f.notify({keyEvent:{position:0,pressed:true}});assert.equal(f.events.at(-1).type,'key');
 f.setLock(1);await f.source.reload();f.refuseStop(true);
 await assert.rejects(f.source.setInputEnabled(false),/停止/);assert.equal(f.events.at(-1).live,true);
 f.notify({keyEvent:{position:0,pressed:true}});assert.equal(f.events.at(-1).type,'key');
 f.refuseStop(false);await f.source.setInputEnabled(false);assert.equal(f.events.at(-1).live,false);
 await f.source.disconnect();
});

test('saved input OFF waits for unlock and then stops an existing firmware stream without enabling it',async()=>{
 const f=fixture(true);await f.source.setInputEnabled(false);f.setLock(0);await f.source.connect('fake');
 assert.equal(f.streamCalls.length,0);assert.equal(f.events.at(-1).live,false);
 f.setLock(1);await f.source.reload();assert.deepEqual(f.streamCalls,[{disableStream:{}}]);
 await f.source.disconnect();
});

test('key filtering keeps layer telemetry through relock, reload and reconnect without stream RPCs',async()=>{
 const f=fixture(true);await f.source.setKeyEventsEnabled(false);await f.source.connect('fake');
 assert.deepEqual(f.streamCalls,[{enableStream:{}}]);assert.equal(f.events.at(-1).live,true);
 f.setLock(0);const count=f.events.length;f.notify({keyEvent:{position:0,pressed:true}});assert.equal(f.events.length,count);
 f.notify({layerChange:{layerIndex:1}});assert.deepEqual(f.events.at(-1),{type:'layer',index:1});
 await f.source.setKeyEventsEnabled(true);f.notify({keyEvent:{position:0,pressed:true}});assert.equal(f.events.at(-1).type,'key');
 await f.source.setKeyEventsEnabled(false);assert.equal(f.streamCalls.length,1);
 f.setLock(1);await f.source.reload();assert.equal(f.streamCalls.length,1);
 await f.source.disconnect();await f.source.connect('again');assert.deepEqual(f.streamCalls,[{enableStream:{}},{disableStream:{}},{enableStream:{}}]);
 const before=f.events.length;f.notify({keyEvent:{position:0,pressed:true}});assert.equal(f.events.length,before);
 f.notify({layerChange:{layerIndex:0}});assert.equal(f.events.at(-1).type,'layer');await f.source.disconnect();
});

test('locked fast-keymap can read the full map without enabling secured telemetry',async()=>{
 const f=fixture(true),calls=[];f.setLock(0);const original=f.session.custom;
 f.session.find=id=>['cormoran__fast_keymap','zmk__input_stream'].includes(id)?{index:0}:null;
 f.session.custom=async(id,codec,request)=>{
  calls.push({id,request});
  if(id==='zmk__input_stream')return original(id,codec,request);
  if(request.getSnapshot)return{snapshot:{activeLayoutIndex:0,layers:[{id:10},{id:20}]}};
  if(request.getPhysicalLayout)return{getPhysicalLayout:{layout:{name:'Physical',defaultWidth:100,defaultHeight:100,keys:[{width:0,height:0,x:0,y:0,r:0,rx:0,ry:0}]}}};
  if(request.getLayers)return{getLayers:{layers:[10,20].map((id,i)=>({id,name:'Layer '+i,bindings:[{behaviorId:1,param1:0x70004+i,param2:0}]}))}};
  return{listBehaviors:{behaviors:[{localId:1,details:{displayName:'Key Press',alias:'kp'}}]}};
 };
 await f.source.connect({id:'ble:a',profileKey:'ble:a'});
 assert.deepEqual(f.events.find(e=>e.type==='snapshot').snapshot.layers.map(l=>l.labels),[['A'],['B']]);
 assert.equal(f.events.at(-1).state,'locked');assert.equal(f.events.at(-1).live,false);assert.equal(f.events.at(-1).canReload,true);assert.equal(calls.some(c=>c.id==='zmk__input_stream'&&!c.request.getCapabilities),false);
 f.notify({layerChange:{layerIndex:1}});assert.equal(f.events.at(-2).live,true);assert.equal(f.events.at(-1).type,'layer');
 f.setLock(1);await f.source.reload();assert.deepEqual(f.streamCalls,[{enableStream:{}}]);await f.source.disconnect();
});

test('standard Studio reuses only this target snapshot while locked and never reads protected bindings',async()=>{
 const f=fixture();await f.source.connect({id:'a',profileKey:'a'});f.setLock(0);await f.source.disconnect();
 const rpc=f.session.rpc;f.session.rpc=async request=>{assert.ok(request.core,'locked reconnect must not issue protected reads');return rpc(request);};
 await f.source.connect({id:'a',profileKey:'a'});assert.match(f.events.at(-1).message,/保存済みキーマップ/);assert.equal(f.events.at(-1).live,false);
 const count=f.events.filter(e=>e.type==='snapshot').length;await f.source.connect({id:'b',profileKey:'b'});
 assert.equal(f.events.filter(e=>e.type==='snapshot').length,count);assert.match(f.events.at(-1).message,/初回取得/);await f.source.disconnect();
});

async function secureFixture({locked=true,registered=false,storeFailure=false,authFailure=false,staleRegistration=false}={}){
 const f=fixture(true);f.setLock(locked?0:1);const original=f.session.custom;
 const {zmk}=await import('../packages/zmk/proto/wire.mjs');
 const secureCalls=[],diagnostics=[],events=[];let enrolled=registered,counter=0;
 const state={activeLayerIds:[10],defaultLayerId:10,layerOrder:[10,20],keyCount:1,pressed:new Uint8Array(),epoch:4,sequence:0};
 f.session.find=id=>['zmk__input_stream','cormoran__fast_keymap'].includes(id)?{index:0}:null;
 f.session.security=async(action,data)=>{secureCalls.push(action);if(action==='inspect')return{registered:enrolled};if(action==='enroll-prepare'){if(storeFailure)throw Error('OSの鍵保存へのアクセスが拒否されました');return{data:new Uint8Array(32).fill(1)};}if(action==='enroll-commit'){enrolled=true;return{registered:true};}if(action==='forget'){enrolled=false;return{};}if(action==='encrypt')return{data,sessionId:3,counter:counter++};if(action==='decrypt')return{data};return{data:new Uint8Array()};};
 f.session.custom=async(id,codec,r)=>{
  if(id==='cormoran__fast_keymap'){
   if(r.getSnapshot)return{snapshot:{activeLayoutIndex:0,layers:[{id:10},{id:20}]}};
   if(r.getPhysicalLayout)return{getPhysicalLayout:{layout:{name:'Physical',defaultWidth:100,defaultHeight:100,keys:[{x:0,y:0,r:0,rx:0,ry:0}]}}};
   if(r.getLayers)return{getLayers:{layers:[10,20].map((id,i)=>({id,name:'Layer '+i,bindings:[{behaviorId:1,param1:0x70004+i,param2:0}]}))}};
   return{listBehaviors:{behaviors:[{localId:1,details:{displayName:'Key Press',alias:'kp'}}]}};
  }
  if(r.getCapabilities)return{capabilities:{version:2,secureRequired:true,noiseProtocol:'Noise_IK_25519_ChaChaPoly_SHA256'}};
  if(r.registerClient){staleRegistration=false;return{registration:{devicePublicKey:new Uint8Array(32).fill(2)}};}
  if(r.handshake)return authFailure||staleRegistration?{error:{message:'Authentication failed'}}:{handshake:{sessionId:3,payload:new Uint8Array()}};
  if(r.secure){const request=zmk.input_stream.Request.decode(r.secure.payload);return{secure:{sessionId:3,counter:counter++,payload:zmk.input_stream.Response.encode(request.subscribe||request.getState?{state}:{ok:{}}).finish()}};}
  return original(id,codec,r);
 };
 const source=createZmkSource({open:async()=>f.session,autoRegisterInput:true,diagnostics:e=>diagnostics.push(e)});source.subscribe(e=>events.push(e));
 return{...f,source,events,secureCalls,diagnostics};
}
test('first secure connection keeps the keymap and connection while waiting for a physical unlock, then registers automatically',async()=>{
 const f=await secureFixture();await f.source.connect('LisM');
 assert.equal(f.events.at(-1).state,'locked');assert.equal(f.events.at(-1).input.state,'needs_unlock');assert.equal(f.events.at(-1).live,false);
 assert.equal(f.events.filter(e=>e.type==='snapshot').length,1);assert.equal(f.closed,0);assert.equal(f.secureCalls.includes('enroll-prepare'),false);
 f.setLock(1);await f.source.reload();assert.equal(f.events.at(-1).live,true);assert.equal(f.events.at(-1).input.registered,true);
 assert.equal(f.secureCalls.filter(s=>s==='enroll-commit').length,1);
 f.setLock(0);await f.source.reload();assert.equal(f.events.at(-1).live,true);assert.equal(f.secureCalls.filter(s=>s==='enroll-commit').length,1);
 assert.ok(f.diagnostics.some(d=>d.state==='needs_unlock'));await f.source.disconnect();assert.ok(f.diagnostics.some(d=>d.action==='stopped'));
});
test('an unlocked first connection automatically registers once and an enrolled locked reconnect never registers again',async()=>{
 const f=await secureFixture({locked:false});await f.source.connect('LisM');assert.equal(f.events.at(-1).live,true);
 assert.equal(f.secureCalls.filter(s=>s==='enroll-commit').length,1);f.setLock(0);await f.source.disconnect();await f.source.connect('LisM');
 assert.equal(f.events.at(-1).state,'locked');assert.equal(f.events.at(-1).live,true);assert.equal(f.secureCalls.filter(s=>s==='enroll-commit').length,1);await f.source.disconnect();
});
test('failed OS credential storage or authentication retains a readable keymap and records the input failure separately',async()=>{
 for(const options of [{locked:false,storeFailure:true},{locked:false,registered:true,authFailure:true}]){
  const f=await secureFixture(options);await f.source.connect('LisM');
  assert.ok(['ready','locked'].includes(f.events.at(-1).state));assert.equal(f.events.at(-1).input.state,'error');assert.equal(f.events.at(-1).live,false);
  assert.equal(f.events.some(e=>e.type==='snapshot'),true);assert.equal(f.events.some(e=>e.type==='status'&&e.state==='error'),false);assert.equal(f.closed,0);
  assert.ok(f.diagnostics.some(d=>d.code==='INPUT_START_FAILED'));
  // Unlocked: it registers again once; the keyboard still refuses, so the failure is reported.
  if(options.authFailure)assert.equal(f.secureCalls.filter(s=>s==='enroll-prepare').length,1);
  await f.source.disconnect();
 }
});


test('a failed manual keymap reload preserves the previous map and live connection but returns the actual failure',async()=>{
 const f=fixture(true);await f.source.connect('LisM');const before=f.events.filter(e=>e.type==='snapshot').length,rpc=f.session.rpc;
 f.session.rpc=async request=>{if(request.keymap?.getKeymap)throw Error('キーマップの取得がタイムアウトしました');return rpc(request);};
 await assert.rejects(f.source.reload(),/タイムアウト/);assert.equal(f.events.at(-1).state,'ready');assert.equal(f.events.at(-1).live,true);
 assert.equal(f.events.filter(e=>e.type==='snapshot').length,before);assert.equal(f.closed,0);await f.source.disconnect();
});


test('revoking display access never automatically re-enrolls on reload or unlock',async()=>{
 const f=await secureFixture({locked:false});await f.source.connect('LisM');await f.source.revokeClient();
 assert.equal(f.events.at(-1).input.state,'revoked');await f.source.reload();f.setLock(0);f.setLock(1);await f.source.reload();
 assert.equal(f.secureCalls.filter(s=>s==='enroll-commit').length,1);assert.equal(f.events.at(-1).input.state,'revoked');
 await f.source.disconnect();await f.source.connect('LisM');assert.equal(f.secureCalls.filter(s=>s==='enroll-commit').length,2);await f.source.disconnect();
});

test('a keyboard that lost this app (settings erased) asks for Studio unlock, then registers again and streams',async()=>{
 const f=await secureFixture({registered:true,staleRegistration:true});await f.source.connect('LisM');
 assert.equal(f.events.at(-1).input.state,'needs_unlock');assert.equal(f.events.at(-1).live,false);
 assert.equal(f.secureCalls.includes('enroll-prepare'),false);assert.ok(f.diagnostics.some(d=>d.code==='INPUT_REGISTRATION_REQUIRED'));
 f.setLock(1);await f.source.reload();
 assert.equal(f.events.at(-1).live,true);assert.equal(f.secureCalls.filter(s=>s==='enroll-commit').length,1);
 await f.source.disconnect();
});
test('a snapshot keeps a valid device id and drops an invalid one',()=>{
 const base=demoSnapshot();
 assert.equal(validateSnapshot({...base,deviceId:'7FAA7503FD04BA5F'}).deviceId,'7FAA7503FD04BA5F');
 assert.equal('deviceId' in validateSnapshot({...base,deviceId:'not hex'}),false);
});
test('a behavior of the keyboard with named values shows the value, the behavior name above it', async()=>{
 const {normalizeSnapshot,bindingLegend}=await import('../packages/zmk/model.mjs');
 const raw=normalizeSnapshot({name:'LisM Pro',keys:[{x:0,y:0,width:100,height:100}],layers:[{id:0,name:'Device',bindings:[{behaviorId:9,param1:1,param2:0}]}],behaviors:{9:{name:'Battery Type',alias:'bat_type',values:{0:'Alkaline',1:'NiMH'}}}});
 const legend=bindingLegend(raw.layers[0].bindings[0],raw.behaviors);
 assert.equal(legend.tap,'NiMH');assert.equal(legend.shifted,'Battery Type');
 // Without names (older firmware), as before.
 const plain=normalizeSnapshot({...raw,behaviors:{9:{name:'Battery Type',alias:'bat_type'}}});
 assert.equal(bindingLegend(plain.layers[0].bindings[0],plain.behaviors).tap,'bat_type 1');
});
test('a binding whose behavior the keyboard does not have (-1 from fast-keymap) shows as unknown instead of failing the keymap', async()=>{
 const {normalizeSnapshot,bindingLegend}=await import('../packages/zmk/model.mjs');
 const raw=normalizeSnapshot({name:'LisM',keys:[{x:0,y:0,width:100,height:100},{x:100,y:0,width:100,height:100}],layers:[{id:0,name:'Default',bindings:[{behaviorId:3,param1:0x70004,param2:0},{behaviorId:-1,param1:0,param2:0}]}],behaviors:{3:{name:'Key Press',alias:'kp'}}});
 assert.equal(raw.layers[0].bindings[1].behaviorId,-1);
 const unknown=bindingLegend(raw.layers[0].bindings[1],raw.behaviors);assert.equal(unknown.tap,'Unknown');assert.equal(unknown.kind,'unknown');
 assert.throws(()=>normalizeSnapshot({...raw,layers:[{id:0,name:'Default',bindings:[{behaviorId:3,param1:0,param2:0},{behaviorId:-2,param1:0,param2:0}]}]}),/キー割当の値が不正です/);
});
test('yieldToOthers: another app answering on the connection closes this session and reports it once',async()=>{
 const f=fixture();let foreign;f.session.onForeign=fn=>{foreign=fn;return()=>{};};
 const source=createZmkSource({open:async()=>f.session,yieldToOthers:true}),events=[];source.subscribe(event=>events.push(event));
 await source.connect('fake');assert.ok(events.some(e=>e.type==='snapshot'));
 foreign();await new Promise(resolve=>setImmediate(resolve));
 assert.equal(events.filter(e=>e.type==='foreign').length,1);assert.equal(f.closed,1);assert.equal(events.at(-1).state,'disconnected');
 foreign();await new Promise(resolve=>setImmediate(resolve));assert.equal(events.filter(e=>e.type==='foreign').length,1);
});
test('without yieldToOthers another app answering is ignored',async()=>{
 const f=fixture();let foreign;f.session.onForeign=fn=>{foreign=fn;return()=>{};};
 await f.source.connect('fake');assert.equal(foreign,undefined);assert.equal(f.closed,0);await f.source.disconnect();
});
