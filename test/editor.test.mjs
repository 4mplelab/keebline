import {test} from 'node:test';import assert from 'node:assert/strict';
import {createZmkEditor} from '../packages/zmk/index.mjs';

function fixture({locked=false,setResult=0,save={ok:true}}={}){
 const calls=[];
 const session={find:()=>null,rpc:async request=>{
  calls.push(request);
  if(locked&&!request.behaviors)throw Object.assign(Error('Meta error: 1'),{condition:1});
  if(request.behaviors?.listAllBehaviors)return{behaviors:{listAllBehaviors:{behaviors:[1,2]}}};
  if(request.behaviors?.getBehaviorDetails){const id=request.behaviors.getBehaviorDetails.behaviorId;
   return{behaviors:{getBehaviorDetails:id===1?{id,displayName:'Key Press',metadata:[{param1:[{name:'Key',hidUsage:{keyboardMax:255,consumerMax:0}}],param2:[]}]}:{id,displayName:'Layer-Tap',metadata:[{param1:[{name:'Layer',layerId:{}}],param2:[{name:'Tap',hidUsage:{keyboardMax:255,consumerMax:0}}]}]}}};}
  if(request.keymap?.getKeymap)return{keymap:{getKeymap:{layers:[{id:0,name:'Base',bindings:[{behaviorId:1,param1:0x70004,param2:0}]}]}}};
  if(request.keymap?.setLayerBinding)return{keymap:{setLayerBinding:setResult}};
  if(request.keymap?.checkUnsavedChanges)return{keymap:{checkUnsavedChanges:true}};
  if(request.keymap?.saveChanges)return{keymap:{saveChanges:save}};
  if(request.keymap?.discardChanges)return{keymap:{discardChanges:true}};
 }};
 return{editor:createZmkEditor(session),calls};
}

test('editor lists behaviors with parameters and labels bindings like the snapshot',async()=>{
 const {editor,calls}=fixture();
 const list=await editor.listBehaviors();
 assert.deepEqual(list.map(b=>[b.id,b.alias]),[[1,'kp'],[2,'lt']]);
 assert.ok(list[1].metadata[0].param1[0].layerId);
 await editor.listBehaviors();assert.equal(calls.filter(c=>c.behaviors?.listAllBehaviors).length,1);
 assert.equal((await editor.describe({behaviorId:1,param1:0x70005,param2:0})).label,'B');
 const lt=(await editor.describe({behaviorId:2,param1:1,param2:0x70004})).legend;
 assert.equal(lt.tap,'A');assert.equal(lt.hold,'L1');
 assert.equal((await editor.keymap()).layers[0].bindings[0].param1,0x70004);
});

test('standard Studio layer behaviors are recognised by display name',async()=>{
 const {behaviorAlias}=await import('../packages/zmk/display-keys.mjs');
 assert.deepEqual(['Momentary Layer','Toggle Layer','To Layer','Sticky Layer'].map(name=>behaviorAlias({name})),['mo','tog','to','sl']);
});

test('editor writes one binding and saves only on request',async()=>{
 const {editor,calls}=fixture();
 await editor.setBinding(0,3,{behaviorId:1,param1:0x70005,param2:0});
 assert.deepEqual(calls.at(-1),{keymap:{setLayerBinding:{layerId:0,keyPosition:3,binding:{behaviorId:1,param1:0x70005,param2:0}}}});
 assert.equal(calls.some(c=>c.keymap?.saveChanges),false);
 assert.equal(await editor.hasUnsavedChanges(),true);
 await editor.save();assert.equal(await editor.discard(),true);
});

test('editor reports rejected changes, failed saves and the lock',async()=>{
 await assert.rejects(fixture({setResult:3}).editor.setBinding(0,0,{behaviorId:1,param1:0,param2:0}),/パラメーター/);
 await assert.rejects(fixture({save:{err:3}}).editor.save(),/保存領域/);
 await assert.rejects(fixture({locked:true}).editor.setBinding(0,0,{behaviorId:1,param1:0,param2:0}),/Studio の解除/);
});

test('editor reuses the last keymap read and asks the keyboard only after it wrote',async()=>{
 const calls=[];
 const read={layers:[{id:0,name:'Base',bindings:[{behaviorId:1,param1:0x70004,param2:0}]}],behaviors:[{id:1,name:'Key Press',alias:'kp',metadata:[{param1:[{name:'Key',hidUsage:{keyboardMax:255,consumerMax:0}}],param2:[]}]}]};
 const {createZmkEditor}=await import('../packages/zmk/index.mjs');
 const session={find:()=>null,rpc:async request=>{calls.push(request);return standardReply(request);}};
 const editor=createZmkEditor(session,{raw:()=>read});
 assert.deepEqual((await editor.listBehaviors()).map(b=>[b.id,b.alias]),[[1,'kp']]);
 assert.equal((await editor.keymap()).layers[0].bindings[0].param1,0x70004);
 assert.equal(calls.length,0);
 await editor.setBinding(0,0,{behaviorId:1,param1:0x70005,param2:0});
 await editor.keymap();assert.ok(calls.some(c=>c.keymap?.getKeymap));
});
function standardReply(request){
 if(request.keymap?.setLayerBinding)return{keymap:{setLayerBinding:0}};
 if(request.keymap?.getKeymap)return{keymap:{getKeymap:{layers:[{id:0,name:'Base',bindings:[{behaviorId:1,param1:0x70005,param2:0}]}]}}};
 return{};
}

test('input:false never touches the input stream',async()=>{
 const {createZmkSource}=await import('../packages/zmk/index.mjs');
 const calls=[];
 const session={name:'T',find:id=>id==='zmk__input_stream'?{index:0}:null,custom:async()=>{calls.push('custom');return{};},subscribe:()=>()=>{},onLock:()=>()=>{},onClose:()=>()=>{},close:async()=>{},
  rpc:async r=>{calls.push(Object.keys(r)[0]+'.'+Object.keys(Object.values(r)[0])[0]);
   if(r.core)return{core:{getLockState:1}};
   if(r.keymap?.getKeymap)return{keymap:{getKeymap:{layers:[{id:0,name:'B',bindings:[{behaviorId:1,param1:0x70004,param2:0}]}]}}};
   if(r.keymap?.getPhysicalLayouts)return{keymap:{getPhysicalLayouts:{activeLayoutIndex:0,layouts:[{name:'K',keys:[{x:0,y:0,width:100,height:100,r:0,rx:0,ry:0}]}]}}};
   return{behaviors:{getBehaviorDetails:{displayName:'Key Press'}}};}};
 const source=createZmkSource({open:async()=>session,input:false});
 await source.connect('t');
 assert.equal(calls.some(c=>c==='custom'),false);
 await assert.rejects(source.setInputEnabled(true),/input: false/);
 await source.disconnect();
});

test('layer operations: add, rename, move, remove, restore and their errors',async()=>{
 const {createZmkEditor}=await import('../packages/zmk/index.mjs');
 const calls=[],layer=(id,name)=>({id,name,bindings:[{behaviorId:4,param1:0,param2:0}]});
 let addResult={ok:{index:2,layer:layer(7,'')}};
 const session={find:()=>null,rpc:async r=>{calls.push(r.keymap);
  if(r.keymap.addLayer)return{keymap:{addLayer:addResult}};
  if(r.keymap.setLayerProps)return{keymap:{setLayerProps:0}};
  if(r.keymap.moveLayer)return{keymap:{moveLayer:{ok:{layers:[layer(1,'B'),layer(0,'A')]}}}};
  if(r.keymap.removeLayer)return{keymap:{removeLayer:{ok:{}}}};
  if(r.keymap.restoreLayer)return{keymap:{restoreLayer:{ok:layer(7,'X')}}};
 }};
 const e=createZmkEditor(session,{raw:()=>({layers:[],availableLayers:8,maxLayerNameLength:20})});
 assert.deepEqual(await e.layerLimits(),{availableLayers:8,maxLayerNameLength:20});
 assert.equal((await e.addLayer()).layer.id,7);
 await e.renameLayer(7,'Fn');assert.deepEqual(calls.at(-1),{setLayerProps:{layerId:7,name:'Fn'}});
 assert.deepEqual(await e.moveLayer(0,1),[1,0]);
 await e.removeLayer(2);assert.deepEqual(calls.at(-1),{removeLayer:{layerIndex:2}});
 assert.equal((await e.restoreLayer(7,2)).name,'X');
 addResult={err:2};await assert.rejects(e.addLayer(),/これ以上/);
});
