import {comboDefinition,compositeDefinition,categories} from './display.mjs';
const states=new Set(['connecting','ready','locked','disconnected','error']);
export function validateSnapshot(raw){
 if(raw?.schemaVersion!==1||!Array.isArray(raw.keys)||!raw.keys.length||raw.keys.length>512||!Array.isArray(raw.layers)||!raw.layers.length||raw.layers.length>32)throw Error('表示データの形式が不正です');
 const text=value=>String(value??'').slice(0,96);
 const keys=raw.keys.map((key,index)=>{if(key.position!==index||!['x','y','width','height','r','rx','ry'].every(k=>Number.isFinite(key[k])&&Math.abs(key[k])<=1000000)||key.width<=0||key.height<=0||key.width>1000||key.height>1000)throw Error('キーの位置が不正です');return Object.fromEntries(['position','x','y','width','height','r','rx','ry'].map(k=>[k,key[k]]));});
 const layers=raw.layers.map(layer=>{if(!Number.isInteger(layer.id)||!Array.isArray(layer.labels)||layer.labels.length!==keys.length)throw Error('レイヤーが不正です');const result={id:layer.id,name:text(layer.name),labels:layer.labels.map(text)};if(layer.legends!==undefined){if(!Array.isArray(layer.legends)||layer.legends.length!==keys.length)throw Error('キーのラベル情報が不正です');result.legends=layer.legends.map(l=>{const item={tap:text(l.tap),hold:text(l.hold),shifted:text(l.shifted),kind:['normal','dual','layer','transparent','none','custom','unknown'].includes(l.kind)?l.kind:'custom'};if(l.category!==undefined&&categories.includes(l.category))item.category=l.category;if(typeof l.behavior==='string')item.behavior=text(l.behavior);if(l.composite!==undefined)item.composite=compositeDefinition(l.composite);if(Array.isArray(l.lookupKeys))item.lookupKeys=l.lookupKeys.slice(0,8).map(text);for(const key of ['tapKey','holdKey'])if(typeof l[key]==='string')item[key]=text(l[key]);return item;});}return result;});
 if(new Set(layers.map(l=>l.id)).size!==layers.length)throw Error('レイヤーIDが重複しています');
 return{schemaVersion:1,deviceName:text(raw.deviceName),...(typeof raw.deviceId==='string'&&/^[0-9A-F]{1,64}$/.test(raw.deviceId)?{deviceId:raw.deviceId}:{}),layoutName:text(raw.layoutName),...(typeof raw.firmware==='string'?{firmware:text(raw.firmware)}:{}),demo:!!raw.demo,keys,layers,...(raw.combos!==undefined?{combos:(()=>{if(!Array.isArray(raw.combos)||raw.combos.length>256)throw Error('コンボ数が不正です');const combos=raw.combos.map(comboDefinition);if(combos.some(c=>c.positions.some(i=>i>=keys.length)))throw Error('コンボのキー位置がありません');return combos;})()}: {})};
}
export function validEvent(e){
 if(e?.type==='battery')return validBatteries(e.batteries);
 if(e?.type==='snapshot'){try{validateSnapshot(e.snapshot);return true;}catch{return false;}}
 if(e?.type==='status')return (e.canReload===undefined||typeof e.canReload==='boolean')&&states.has(e.state)&&(!e.message||typeof e.message==='string'&&e.message.length<=300);
 if(e?.type==='state')return validLayerState(e)&&Array.isArray(e.pressed)&&e.pressed.length<=512&&new Set(e.pressed).size===e.pressed.length&&e.pressed.every(p=>Number.isInteger(p)&&p>=0&&p<512);
 if(e?.type==='key')return Number.isInteger(e.position)&&e.position>=0&&e.position<512&&typeof e.pressed==='boolean';
 return e?.type==='layer'&&Number.isInteger(e.index)&&e.index>=0&&e.index<32;
}
export function demoSnapshot(){
 const keys=Array.from({length:24},(_,i)=>({position:i,x:i%6*100,y:Math.floor(i/6)*100,width:100,height:100,r:0,rx:0,ry:0}));
 const legends=Array.from({length:24},(_,i)=>({tap:String.fromCharCode(65+i),hold:i===5?'⌘':'',shifted:'',kind:i===5?'dual':'normal'}));
 legends[20]={tap:'Tab / Esc',hold:'',shifted:'',kind:'custom',composite:{kind:'tap-dance',name:'Tab / Esc',actions:[{tap:'Tab'},{tap:'Esc'}]}};
 legends[21]={tap:'Esc / Grave',hold:'',shifted:'',kind:'custom',composite:{kind:'mod-morph',name:'Esc / Grave',actions:[{label:'通常',tap:'Esc'},{label:'Shift',tap:'Grave'}]}};
 legends[22]={tap:'Hello',hold:'',shifted:'',kind:'custom',composite:{kind:'macro',name:'Hello',actions:[{tap:'H'},{tap:'i'},{tap:'Enter'}]}};
 legends[23]={tap:'←',hold:'',shifted:'',kind:'normal',category:'mouse'};
 return validateSnapshot({schemaVersion:1,deviceName:'デモ',layoutName:'架空の24キー配列',demo:true,keys,layers:[{id:10,name:'Base',labels:legends.map(l=>l.tap),legends},{id:20,name:'Navigation',labels:Array.from({length:24},(_,i)=>['←','↓','↑','→','Home','End'][i%6])}],combos:[{positions:[0,1],key:'Esc',layers:[10],align:'top',offset:.15},{positions:[7,8],key:'(',layers:[10]},{positions:[8,9],key:')',layers:[10]}]});
}

export function bounds(keys) {
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
  for(const key of keys) {
    const angle=key.r/100*Math.PI/180, c=Math.cos(angle),s=Math.sin(angle);
    for(const [x,y] of [[key.x,key.y],[key.x+key.width,key.y],[key.x,key.y+key.height],[key.x+key.width,key.y+key.height]]) {
      const xx=key.rx+(x-key.rx)*c-(y-key.ry)*s, yy=key.ry+(x-key.rx)*s+(y-key.ry)*c;
      left=Math.min(left,xx);top=Math.min(top,yy);right=Math.max(right,xx);bottom=Math.max(bottom,yy);
    }
  }
  return { x:left-15,y:top-15,width:right-left+30,height:bottom-top+30 };
}

export function validLayerState(s){
 return !!s&&[s.activeLayerIds,s.layerOrder].every(a=>Array.isArray(a)&&a.length>0&&a.length<=32&&new Set(a).size===a.length&&a.every(id=>Number.isInteger(id)&&id>=0&&id<256))&&s.layerOrder.includes(s.defaultLayerId)&&s.activeLayerIds.includes(s.defaultLayerId)&&s.activeLayerIds.every(id=>s.layerOrder.includes(id));
}

export function validBatteries(items){
 return Array.isArray(items)&&items.length<=32&&new Set(items.map(b=>b?.id)).size===items.length&&items.every(b=>b&&typeof b.id==='string'&&b.id.length>0&&b.id.length<=96&&typeof b.name==='string'&&b.name.length>0&&b.name.length<=96&&!/[\u0000-\u001f\u007f]/.test(b.name)&&(b.level===null||Number.isInteger(b.level)&&b.level>=0&&b.level<=100));
}
export function mergeBattery(items,battery){
 if(!validBatteries([battery]))return items;
 const next=items.filter(b=>b.id!==battery.id);next.push(battery);
 if(next.length>32)return items;
 const order=name=>/^central$/i.test(name)?-1:(/^peripheral\s+(\d+)$/i.exec(name)?.[1]??1000)*1;
 return next.sort((a,b)=>order(a.name)-order(b.name)||a.name.localeCompare(b.name,undefined,{numeric:true})||a.id.localeCompare(b.id));
}
export function batteryText(items){return items.map(b=>`${b.name} ${b.level===null?'—':b.level+'%'}`).join(' ／ ');}
