// Firmware-neutral optional display definitions. Never commands sent to a keyboard.
export const categories=['normal','modifier','layer','mouse','media','system','macro','composite','none'];
const text=(v)=>{if(typeof v!=='string'||v.length>96)throw Error('表示文字は96文字以内で指定してください');return v;};
const finite=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
export function displayLegend(raw){
 if(typeof raw==='string')raw={tap:raw};
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('ラベルの形式が不正です');
 const result={tap:text(raw.tap??''),hold:text(raw.hold??''),shifted:text(raw.shifted??'')};
 if(raw.category!==undefined){if(!categories.includes(raw.category))throw Error('機能分類が不正です');result.category=raw.category;}
 return result;
}
export function compositeDefinition(raw){
 if(!raw||!['tap-dance','mod-morph','macro','hold-tap'].includes(raw.kind)||!Array.isArray(raw.actions)||!raw.actions.length||raw.actions.length>16)throw Error('複合動作は種類と1〜16件の動作を指定してください');
 return{kind:raw.kind,name:text(raw.name??''),actions:raw.actions.map((a,i)=>({...displayLegend(a),label:text(a.label??(raw.kind==='tap-dance'?`${i+1}回`:raw.kind==='mod-morph'?i?'修飾時':'通常':raw.kind==='hold-tap'?i?'長押し':'タップ':`${i+1}`))}))};
}
export function comboDefinition(raw){
 if(!raw||!Array.isArray(raw.positions)||raw.positions.length<2||raw.positions.length>16||new Set(raw.positions).size!==raw.positions.length||!raw.positions.every(i=>Number.isInteger(i)&&i>=0&&i<512))throw Error('コンボのキー位置は重複のない0始まりの番号を2〜16個指定してください');
 const layers=raw.layers??[];
 if(!Array.isArray(layers)||layers.length>32||!layers.every(l=>Number.isInteger(l)&&l>=0&&l<256||typeof l==='string'&&l.length>0&&l.length<=96))throw Error('コンボのレイヤー指定が不正です');
 const result={positions:[...raw.positions],key:displayLegend(raw.key),layers:[...layers],align:raw.align??'mid',offset:raw.offset??0,slide:raw.slide??0,hidden:raw.hidden??false};
 if(!['mid','top','bottom','left','right'].includes(result.align)||!finite(result.offset,-10,10)||!finite(result.slide,-1,1)||typeof result.hidden!=='boolean')throw Error('コンボの位置指定が不正です');
 for(const [k,min,max]of [['width',12,300],['height',12,200],['rotation',-360,360]])if(raw[k]!==undefined){if(!finite(raw[k],min,max))throw Error('コンボのサイズ・回転が不正です');result[k]=raw[k];}
 if(raw.dendron!==undefined&&raw.dendron!==null){if(typeof raw.dendron!=='boolean')throw Error('接続線の指定が不正です');result.dendron=raw.dendron;}
 return result;
}
export function displayDefinitions(raw={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('表示用定義の形式が不正です');
 const combos=raw.combos??[],behaviors=raw.behaviors??{},keys=raw.keys??[];
 if(!Array.isArray(combos)||combos.length>256||!behaviors||typeof behaviors!=='object'||Array.isArray(behaviors)||Object.keys(behaviors).length>256||!Array.isArray(keys)||keys.length>512)throw Error('表示用定義が上限を超えています');
 return{combos:combos.map(comboDefinition),behaviors:Object.fromEntries(Object.entries(behaviors).map(([k,v])=>[text(k),compositeDefinition(v)])),keys:keys.map(k=>{
 if(!Number.isInteger(k.position)||k.position<0||k.position>=512)throw Error('複合動作のキー位置が不正です');
 const layers=k.layers??[];if(!Array.isArray(layers)||layers.length>32||!layers.every(l=>Number.isInteger(l)&&l>=0&&l<256||typeof l==='string'&&l.length>0&&l.length<=96))throw Error('複合動作のレイヤー指定が不正です');
 return{position:k.position,layers:[...layers],...compositeDefinition(k)};})};
}
export function onLayer(layers,layer){return !layers?.length||layers.some(id=>typeof id==='number'?id===layer?.id:id===layer?.name);}
export function definitionIssues(definitions,snapshot){
 if(!snapshot)return [];
 const issues=[];for(const c of [...definitions.combos,...definitions.keys]){
 if((c.positions??[c.position]).some(i=>i>=snapshot.keys.length))issues.push('配列に存在しないキー位置');
 for(const id of c.layers)if(!snapshot.layers.some(l=>typeof id==='number'?l.id===id:l.name===id))issues.push(`存在しないレイヤー：${id}`);
 }return [...new Set(issues)];
}
