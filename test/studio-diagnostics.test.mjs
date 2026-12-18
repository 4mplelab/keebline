import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const source=fs.readFileSync(new URL('../packages/zmk/studio-session.mjs',import.meta.url),'utf8').replace(/^import .*;\n/gm,'').replace('export async function','async function');
async function fixture(call,{closeError=false}={}){
 const log=[],abortController=new AbortController();let closed=0;
 const notification_readable=new ReadableStream({start(controller){abortController.signal.addEventListener('abort',()=>controller.close(),{once:true});}});
 // The keyboard: each request written is answered by call() with the same request id, unless call() gives its own
 // (never, if call() never settles).
 let answer;const request_response_readable=new ReadableStream({start(controller){answer=controller;abortController.signal.addEventListener('abort',()=>controller.close(),{once:true});}});
 const request_writable=new WritableStream({write(request){void Promise.resolve(call(request)).then(response=>answer.enqueue({requestId:request.requestId,...response}),()=>{});}});
 const create=vm.runInNewContext(`${source}\ncreateStudioSession`,{create_rpc_connection:()=>({notification_readable,request_writable,request_response_readable,foreign:value=>answer.enqueue(value)}),Date,Math,Promise,setTimeout:fn=>setImmediate(fn),clearTimeout:clearImmediate});
 const opening=create({label:'Test',abortController,close:async()=>{closed++;if(closeError)throw Error('cleanup failed');},diagnostics:value=>log.push(value)});
 return{opening,log,get closed(){return closed;},foreign:value=>answer.enqueue(value)};
}
test('RPC diagnostics identify the stage and request without logging keymap or custom payload contents',async()=>{
 const f=await fixture(async request=>request.core?{core:{getDeviceInfo:{name:'Test'}}}:request.custom?.listCustomSubsystems?{custom:{listCustomSubsystems:{subsystems:[{index:2,identifier:'example'}]}}}:{custom:{call:{payload:new Uint8Array([1])}}});
 const session=await f.opening;await session.custom('example',{encode:()=>new TextEncoder().encode('NEVER_PAYLOAD'),decode:()=>({})},{key:'NEVER_KEY'});await session.close();
 assert.ok(f.log.some(e=>e.action==='rpc-start'&&e.request==='core.getDeviceInfo'&&e.level==='debug'));
 assert.ok(f.log.some(e=>e.action==='rpc-complete'&&e.request==='custom.call'&&e.requestId===3));
 assert.doesNotMatch(JSON.stringify(f.log),/NEVER|payload/);assert.equal(f.closed,1);
});
test('initial RPC timeout remains the primary error when cleanup also fails',async()=>{
 const f=await fixture(()=>new Promise(()=>{}),{closeError:true});
 await assert.rejects(f.opening,/通信がタイムアウト/);
 assert.equal(f.closed,1);assert.ok(f.log.some(e=>e.code==='RPC_TIMEOUT'&&e.request==='core.getDeviceInfo'));
 assert.ok(f.log.some(e=>e.action==='rpc-cleanup-failed'&&e.message==='cleanup failed'));
});
test('the keyboard serial from getDeviceInfo is kept as hex, the same over USB and BLE',async()=>{
 const f=await fixture(async request=>request.core?{core:{getDeviceInfo:{name:'LisM',serialNumber:new Uint8Array([0x7f,0xaa,0x75,0x03])}}}:{custom:{listCustomSubsystems:{subsystems:[]}}});
 const session=await f.opening;assert.equal(session.serial,'7FAA7503');await session.close();
});

test('another app\'s response on the same connection is reported and does not answer or fail ours',async()=>{
 const f=await fixture(async request=>request.core?{core:{getDeviceInfo:{name:'LisM'}}}:request.custom?.listCustomSubsystems?{custom:{listCustomSubsystems:{subsystems:[]}}}:{keymap:{getKeymap:{layers:[]}}});
 const session=await f.opening;let foreign=0;session.onForeign(()=>foreign++);
 f.foreign({requestId:12345,keymap:{getKeymap:{layers:[{id:9}]}}});
 const r=await session.rpc({keymap:{getKeymap:true}});
 assert.deepEqual(r.keymap.getKeymap.layers,[]);assert.equal(foreign,1);assert.ok(f.log.some(e=>e.action==='rpc-foreign'));
 await session.close();
});

// Official ZMK answers a request for an unknown subsystem (custom.listCustomSubsystems) with RPC_NOT_FOUND and no
// request id: app/src/studio/rpc.c handle_request returns before it copies the id (issue #4).
for(const [name,requestId] of [['no request id, as official ZMK sends it',0],['the request\'s own id',undefined]])
 test(`standard Studio without custom subsystems opens when RPC_NOT_FOUND has ${name}`,async()=>{
  const f=await fixture(async request=>request.core?{core:{getDeviceInfo:{name:'ZMK'}}}:request.custom?{...(requestId===undefined?{}:{requestId}),meta:{simpleError:2}}:{keymap:{getKeymap:{layers:[]}}});
  const session=await f.opening;
  assert.equal(session.find('example'),undefined);assert.equal(f.closed,0);
  assert.ok(!f.log.some(e=>e.code==='RPC_TIMEOUT'));
  assert.deepEqual((await session.rpc({keymap:{getKeymap:true}})).keymap.getKeymap.layers,[]);
  await session.close();
 });

test('keepOpen: a call that times out fails alone; its late answer is not another app\'s; the connection stays',async()=>{
 let hold=null,calls=0;
 const f=await fixture(request=>request.core?{core:{getDeviceInfo:{name:'LisM'}}}:request.custom?.listCustomSubsystems?{custom:{listCustomSubsystems:{subsystems:[{index:2,identifier:'example'}]}}}
  :++calls===1?new Promise(r=>hold=()=>r({custom:{call:{payload:new Uint8Array([7])}}})):{custom:{call:{payload:new Uint8Array([8])}}});
 const session=await f.opening;let foreign=0;session.onForeign(()=>foreign++);
 const raw={encode:p=>p,decode:p=>p};
 await assert.rejects(session.custom('example',raw,new Uint8Array([1]),{timeoutMs:5,keepOpen:true}),/タイムアウト/);
 hold();await new Promise(r=>setImmediate(r));
 assert.deepEqual([...await session.custom('example',raw,new Uint8Array([2]),{timeoutMs:1000,keepOpen:true})],[8]);
 assert.equal(foreign,0);assert.equal(f.closed,0);
 await session.close();
});
