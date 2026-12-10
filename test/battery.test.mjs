import {test} from 'node:test';import assert from 'node:assert/strict';
import {validBatteries,mergeBattery,batteryText,validEvent} from '../packages/api/index.mjs';
test('central and multiple peripherals stay distinct and update independently',()=>{
 let items=[];
 for(const battery of [{id:'p2',name:'Peripheral 2',level:null},{id:'c',name:'Central',level:64},{id:'p0',name:'Peripheral 0',level:0},{id:'p1',name:'Peripheral 1',level:92}])items=mergeBattery(items,battery);
 assert.deepEqual(items.map(b=>b.id),['c','p0','p1','p2']);
 items=mergeBattery(items,{id:'p1',name:'Peripheral 1',level:91});
 assert.equal(items.length,4);assert.deepEqual(items.map(b=>b.level),[64,0,91,null]);
 assert.equal(batteryText(items),'Central 64% ／ Peripheral 0 0% ／ Peripheral 1 91% ／ Peripheral 2 —');
 assert.equal(validEvent({type:'battery',batteries:items}),true);
 assert.equal(validBatteries([...items,items[0]]),false);
 assert.equal(mergeBattery(items,{id:'x',name:'Bad',level:101}),items);
 assert.equal(validBatteries([{id:'x',name:'Bad\nName',level:1}]),false);
});
