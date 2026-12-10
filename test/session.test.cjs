const {test}=require('node:test');const assert=require('node:assert/strict');
const session=()=>import('../packages/zmk/session.mjs');

test('standard snapshot uses only read RPCs and keeps physical position order',async()=>{
 const {readSnapshot}=await session();const requests=[];
 const snapshot=await readSnapshot({name:'Keyboard',find:()=>null,custom:()=>{throw Error('Unexpected custom');},rpc:async request=>{requests.push(request);if(request.keymap?.getKeymap)return{keymap:{getKeymap:{layers:[{id:42,name:'Base',bindings:[{behaviorId:7,param1:0x70004,param2:0}]}]}}};if(request.keymap?.getPhysicalLayouts)return{keymap:{getPhysicalLayouts:{activeLayoutIndex:0,layouts:[{name:'Physical',keys:[{x:0,y:0,width:100,height:100,r:0,rx:0,ry:0}]}]}}};return{behaviors:{getBehaviorDetails:{displayName:'Key Press'}}};}});
 assert.equal(snapshot.layers[0].id,42);assert.equal(snapshot.behaviors[7].name,'Key Press');assert.equal(requests.length,3);
 assert.deepEqual(requests[0],{keymap:{getKeymap:true}});
});
test('DYA fast snapshot expands default key sizes and restores layer index order',async()=>{
 const {readSnapshot}=await session();const requests=[];
 const result=await readSnapshot({name:'Keyboard',find:()=>({index:1}),rpc:()=>{throw Error('Should use fast path');},custom:async(_id,_codec,request)=>{requests.push(request);if(request.getSnapshot)return{snapshot:{activeLayoutIndex:0,layers:[{id:10},{id:20}]}};if(request.getPhysicalLayout)return{getPhysicalLayout:{layout:{name:'Layout',defaultWidth:100,defaultHeight:100,keys:[{width:0,height:0,x:0,y:0,r:0,rx:0,ry:0}]}}};if(request.getLayers)return{getLayers:{layers:[{id:20,name:'Second',bindings:[{behaviorId:1,param1:0,param2:0}]},{id:10,name:'First',bindings:[{behaviorId:1,param1:0,param2:0}]}]}};return{listBehaviors:{behaviors:[{localId:1,details:{displayName:'Transparent',alias:'trans'}}]}};}});
 assert.equal(result.keys[0].width,100);assert.deepEqual(result.layers.map(layer=>layer.id),[10,20]);assert.equal(result.source,'DYA fast-keymap');assert.equal(requests.length,4);
});
test('input stream decodes layer zero and physical press/release and cleans up; never infers a layer on enable',async()=>{
 const {startInput}=await session();const {inputCodec}=await import('../packages/zmk/protocol.mjs');const protobuf=require('protobufjs/light');const schema=require('../packages/zmk/proto/input_stream.schema.json');const notification=protobuf.Root.fromJSON(schema).lookupType('zmk.input_stream.Notification');
 const calls=[],events=[];let listener;let removed=false;
 const stop=await startInput({find:()=>({index:2}),custom:async(_id,codec,request)=>{if(request.getCapabilities)return{error:{message:'Unsupported'}};calls.push(request);assert.deepEqual([...codec.encode(request)],[10,0]);return{ok:{}};},disableCustom:async(_id,_codec,request)=>{calls.push(request);return{ok:{}};},subscribe:(_id,callback)=>{listener=callback;return()=>removed=true;},onEvent:event=>events.push(event)});
 assert.deepEqual(events,[]);
 for(const value of [{layerChange:{layerIndex:0}},{keyEvent:{position:12,pressed:true}},{keyEvent:{position:12,pressed:false}}])listener(notification.encode(notification.create(value)).finish());
 assert.deepEqual(events,[{kind:'layer',index:0},{kind:'key',position:12,pressed:true},{kind:'key',position:12,pressed:false}]);
 listener(new Uint8Array([255]));assert.equal(events.length,3);
 await stop();assert.equal(removed,true);assert.deepEqual(calls,[{enableStream:{}},{disableStream:{}}]);assert.deepEqual([...inputCodec.encode({disableStream:{}})],[18,0]);
});
test('missing input stream is explicit manual-only mode; refused enable unsubscribes',async()=>{
 const {startInput}=await session();assert.equal(await startInput({find:()=>null}),null);let removed=false;
 await assert.rejects(startInput({find:()=>({index:1}),subscribe:()=>()=>{removed=true;},custom:async()=>({error:{message:'Locked'}}),onEvent:()=>{}}));assert.equal(removed,true);
});

test('strict stream stop retains its subscription until the firmware acknowledges stopping',async()=>{
 const {startInput}=await session();let removed=false,allow=false,requests=0;
 const stop=await startInput({find:()=>({index:0}),custom:async()=>({ok:{}}),subscribe:()=>()=>removed=true,onEvent:()=>{},disableCustom:async()=>{requests++;return allow?{ok:{}}:{error:{message:'Locked'}};}});
 await assert.rejects(stop({strict:true}),/停止/);assert.equal(removed,false);
 allow=true;await stop({strict:true});assert.equal(removed,true);assert.equal(requests,2);
 await stop();assert.equal(requests,2);
});

test('highlight OFF skips key payload decoding while layers and re-enable remain live',async()=>{
 const {startInput}=await session(),{inputCodec}=await import('../packages/zmk/protocol.mjs');
 const decode=inputCodec.notification;let decoded=0,enabled=false,listener;const events=[];
 inputCodec.notification=payload=>{decoded++;return decode(payload);};
 try{
  const stop=await startInput({find:()=>({}),custom:async()=>({ok:{}}),subscribe:(_id,fn)=>{listener=fn;return()=>{};},keyEvents:()=>enabled,onEvent:e=>events.push(e)});
  listener(new Uint8Array([10,4,8,0,16,1]));assert.equal(decoded,0);assert.equal(events.length,0);
  listener(new Uint8Array([18,2,8,1]));assert.equal(decoded,1);assert.deepEqual(events,[{kind:'layer',index:1}]);
  enabled=true;listener(new Uint8Array([10,4,8,0,16,1]));assert.equal(decoded,2);assert.deepEqual(events.at(-1),{kind:'key',position:0,pressed:true});await stop();
 }finally{inputCodec.notification=decode;}
});

test('passive input subscription never starts or stops a secured firmware stream',async()=>{
 const {startInput}=await session();let listener,removed=false;const events=[];
 const stop=await startInput({passive:true,find:()=>({}),custom:async()=>{throw Error('Protected RPC must not be sent');},disableCustom:async()=>{throw Error('Protected stop must not be sent');},subscribe:(_id,fn)=>{listener=fn;return()=>removed=true;},onEvent:e=>events.push(e)});
 assert.deepEqual(events,[]);listener(new Uint8Array([18,2,8,1]));assert.deepEqual(events,[{kind:'layer',index:1}]);
 await stop({strict:true});assert.equal(removed,true);await stop();
});
