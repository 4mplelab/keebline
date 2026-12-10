import {test} from 'node:test';import assert from 'node:assert/strict';
import {createZeroShift} from '../packages/zmk/index.mjs';

const descriptor={model:'LisM',central:'right',slots:[{label:'拡張ソケット',modes:[[0,'なし'],[1,'キースイッチ'],[5,'トラックボール']]}]};
function keyboard({locked=false}={}){
 const saved={0:[5],1:[1]},calls=[];
 const reply=(status,ids)=>{const b=new Uint8Array(4+ids.length*2);new DataView(b.buffer).setInt32(0,status,true);b.set(ids,4);b.set(ids,4+ids.length);return b;};
 const session={find:id=>id==='zeroshift__v1'?{index:3}:null,custom:async(_id,codec,request)=>{
  const bytes=codec.encode(request);calls.push([...bytes]);
  if(locked)throw Object.assign(Error('Meta error: 1'),{condition:1});
  if(bytes[0]===0)return codec.decode(new TextEncoder().encode(JSON.stringify(descriptor)));
  if(bytes[0]===1)return codec.decode(reply(0,saved[bytes[1]]));
  if(bytes[0]===2){if(bytes[2]>5)return codec.decode(reply(-22,[]).slice(0,4));saved[bytes[1]]=[bytes[2]];return codec.decode(reply(0,saved[bytes[1]]));}
 }};
 return{session,calls};
}

test('zeroshift describes, reads and writes each half',async()=>{
 const {session,calls}=keyboard(),z=createZeroShift(session);
 const d=await z.describe();
 assert.equal(d.central,'right');assert.deepEqual(d.sides.map(s=>s.slots[0].modes.map(m=>m.id)),[[0,1,5],[0,1,5]]);
 assert.deepEqual(await z.read('left'),{saved:[5],active:[5]});
 assert.deepEqual(calls.at(-1),[1,0]);
 assert.deepEqual((await z.write('right',[5])).saved,[5]);assert.deepEqual(calls.at(-1),[2,1,5]);
 await assert.rejects(z.write('right',[9]),/失敗/);
 await assert.rejects(z.write('right',[1,1]),/スロットの数/);
});
test('zeroshift is absent without its subsystem and reports the lock',async()=>{
 assert.equal(createZeroShift({find:()=>null}),null);
 await assert.rejects(createZeroShift(keyboard({locked:true}).session).describe(),/Studio の解除/);
});
