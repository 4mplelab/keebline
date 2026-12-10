import {onLayer,categories} from '@4mplelab/keebline/display';
export {categories};
export const categoryNames={normal:'通常キー',modifier:'修飾・ショートカット',layer:'レイヤー',mouse:'マウス',media:'メディア',system:'システム',macro:'マクロ',composite:'複合動作',none:'無効キー'};
export function categoryFor(legend){
 if(legend.composite)return legend.composite.kind==='macro'?'macro':'composite';
 if(categories.includes(legend.category))return legend.category;
 if(legend.kind==='layer')return 'layer';if(legend.kind==='dual')return legend.hold?.startsWith('L')?'layer':'modifier';if(legend.kind==='none')return 'none';
 return 'normal';
}
export function compositeFor(legend,definitions,position,layer){
 const specific=definitions.keys.find(k=>k.position===position&&onLayer(k.layers,layer));
 return specific||[legend.behavior,...(legend.lookupKeys||[])].map(k=>Object.hasOwn(definitions.behaviors,k)?definitions.behaviors[k]:null).find(Boolean)||legend.composite;
}
export function compositeText(definition){return definition.actions.map(a=>`${a.label}：${a.tap}${a.hold?' / '+a.hold:''}${a.shifted?' / '+a.shifted:''}`).join(' ／ ');}
export function visibleCombos(snapshot,index,style){
 if(!style.combo.enabled||!snapshot?.layers[index])return [];
 return comboSource(snapshot,style).filter(c=>!c.hidden&&c.positions.every(i=>i<snapshot.keys.length)&&onLayer(c.layers,snapshot.layers[index]));
}
export function keyCenter(key){
 const a=key.r/100*Math.PI/180,x=key.x+key.width/2-key.rx,y=key.y+key.height/2-key.ry;
 return{x:key.rx+x*Math.cos(a)-y*Math.sin(a),y:key.ry+x*Math.sin(a)+y*Math.cos(a)};
}
export function comboGeometry(combo,keys,style){
 const points=combo.positions.map(i=>keyCenter(keys[i])),xs=points.map(p=>p.x),ys=points.map(p=>p.y),unit=combo.positions.reduce((n,i)=>n+(keys[i].width+keys[i].height)/2,0)/points.length;
 let x=xs.reduce((a,b)=>a+b,0)/points.length,y=ys.reduce((a,b)=>a+b,0)/points.length;
 const width=combo.width??style.width,height=combo.height??style.height,offset=combo.offset*unit;
 if(combo.align==='top'||combo.align==='bottom'){y=combo.align==='top'?Math.min(...ys)-unit/2-height/2-offset:Math.max(...ys)+unit/2+height/2+offset;x+=(Math.max(...xs)-Math.min(...xs))*combo.slide/2;}
 else if(combo.align==='left'||combo.align==='right'){x=combo.align==='left'?Math.min(...xs)-unit/2-width/2-offset:Math.max(...xs)+unit/2+width/2+offset;y+=(Math.max(...ys)-Math.min(...ys))*combo.slide/2;}
 else if(points.length===2){x+=(xs[1]-xs[0])*combo.slide/2;y+=(ys[1]-ys[0])*combo.slide/2;}
 const lines=style.lines==='always'||style.lines==='auto'&&(combo.dendron??(combo.align!=='mid'||points.some(p=>Math.hypot(p.x-x,p.y-y)>unit*.65)));
 return{x,y,width,height,points,lines,rotation:combo.rotation??0};
}

// Use the same deterministic layout for rendering and all-layer view bounds.
export function comboShape(g){return{x:g.x-g.width/2,y:g.y-g.height/2,width:g.width,height:g.height,r:g.rotation*100,rx:g.x,ry:g.y};}
function extent(g){const a=g.rotation*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));return{w:(g.width*c+g.height*s)/2,h:(g.width*s+g.height*c)/2};}
function channel(g,align){const horizontal=align==='top'||align==='bottom',e=extent(g),values=g.points.map(p=>horizontal?p.x:p.y),center=horizontal?g.x:g.y,size=horizontal?e.w:e.h;return{from:Math.min(...values,center-size),to:Math.max(...values,center+size)};}
export function layoutCombos(combos,keys,style){
 const placed=[],items=combos.map((combo,index)=>({...comboGeometry(combo,keys,style),combo,index}));
 const span=g=>Math.max(...g.points.map(p=>p.x))-Math.min(...g.points.map(p=>p.x))+Math.max(...g.points.map(p=>p.y))-Math.min(...g.points.map(p=>p.y));
 // Short spans stay nearest the keys. Merge forbidden intervals instead of probing
 // thousands of candidate positions when a large definition has many collisions.
 for(const g of [...items].sort((a,b)=>span(a)-span(b)||a.index-b.index)){
  const align=g.combo.align,horizontal=align==='left'||align==='right',e=extent(g),origin=horizontal?g.x:g.y,intervals=[];
  for(const other of placed){const oe=extent(other),cross=Math.abs(horizontal?g.y-other.y:g.x-other.x),crossSize=horizontal?e.h+oe.h:e.w+oe.w;
   let conflict=cross<crossSize+8;
   if(g.lines&&other.lines&&align!=='mid'&&align===other.combo.align){const a=channel(g,align),b=channel(other,align);conflict||=a.from<=b.to+8&&b.from<=a.to+8;}
   if(conflict){const center=horizontal?other.x:other.y,size=(horizontal?e.w+oe.w:e.h+oe.h)+8;intervals.push([center-size,center+size]);}
  }
  intervals.sort((a,b)=>a[0]-b[0]);const merged=[];
  for(const interval of intervals){const last=merged.at(-1);if(last&&interval[0]<=last[1])last[1]=Math.max(last[1],interval[1]);else merged.push([...interval]);}
  const blocked=merged.find(([low,high])=>origin>low&&origin<high);
  if(blocked){const negative=align==='top'||align==='left',positive=align==='bottom'||align==='right',next=negative?blocked[0]:positive?blocked[1]:origin-blocked[0]<=blocked[1]-origin?blocked[0]:blocked[1];
   if(horizontal)g.x=next;else g.y=next;if(style.lines==='auto'&&g.combo.dendron!==false)g.lines=true;
  }
  placed.push(g);
 }
 return items;
}
/**
 * The keyboard's own combos (Snapshot.combos, e.g. read from the firmware) and the display definitions'.
 * A definition for the same keys replaces the keyboard's one, so a combo is drawn once, the way the
 * definition says. Cached per snapshot and definitions (stable identity), for the layout cache.
 */
const sourceCache=new WeakMap();
export function comboSource(snapshot,style){
 const defined=style.definitions.combos;if(!snapshot.combos)return defined;
 let byDefs=sourceCache.get(snapshot.combos);if(!byDefs){byDefs=new WeakMap();sourceCache.set(snapshot.combos,byDefs);}
 if(byDefs.has(defined))return byDefs.get(defined);
 const key=c=>[...c.positions].sort((a,b)=>a-b).join(',');const own=new Map(defined.map(c=>[key(c),c]));
 const result=[...snapshot.combos.filter(c=>!own.has(key(c))),...defined];byDefs.set(defined,result);return result;
}
export function snapshotComboLayouts(snapshot,style){
 const ids=new Map(comboSource(snapshot,style).map((combo,index)=>[combo,index])),cache=new Map();
 return snapshot.layers.map((_,index)=>{
  const combos=visibleCombos(snapshot,index,style),key=combos.map(combo=>ids.get(combo)).join(',');
  if(!cache.has(key))cache.set(key,layoutCombos(combos,snapshot.keys,style.combo));
  return cache.get(key);
 });
}
// Intersect a ray with a rotated rectangle so lines never run through key legends.
export function edgePoint(shape,towards){
 const center=keyCenter(shape),a=-shape.r/100*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=towards.x-center.x,dy=towards.y-center.y,x=dx*c-dy*s,y=dx*s+dy*c;
 const scale=Math.min(x===0?Infinity:shape.width/2/Math.abs(x),y===0?Infinity:shape.height/2/Math.abs(y));
 return Number.isFinite(scale)?{x:center.x+dx*scale,y:center.y+dy*scale}:center;
}
export function comboLine(g,index,keys){
 const point=g.points[index],shape=keys[g.combo.positions[index]],align=g.combo.align,side=['top','bottom'].includes(align)?{x:point.x,y:g.y}:['left','right'].includes(align)?{x:g.x,y:point.y}:{x:g.x,y:g.y};
 const start=edgePoint(shape,side),end=edgePoint(comboShape(g),point);
 if(align==='top'||align==='bottom')return `M ${start.x} ${start.y} L ${start.x} ${g.y} L ${end.x} ${g.y} L ${end.x} ${end.y}`;
 if(align==='left'||align==='right')return `M ${start.x} ${start.y} L ${g.x} ${start.y} L ${g.x} ${end.y} L ${end.x} ${end.y}`;
 return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
}

/**
 * keymap-drawer display rules (importDrawerConfig().rules) applied to one legend: a rule for the
 * whole binding wins; otherwise the tap and hold keys are looked up on their own.
 * Returns {legend, whole} — `whole` tells the app a rule replaced the whole binding.
 */
export function applyDisplayRules(label,rules=[]){
 const whole=(label.lookupKeys||[]).map(key=>rules.find(r=>r.key===key)).find(Boolean);
 if(whole)return{legend:named({...label,...whole},label),whole};
 const out={...label};
 for(const role of ['tap','hold']){const rule=rules.find(r=>r.key===label[role+'Key']);if(rule){if(Object.hasOwn(rule,'tap'))out[role]=rule.tap;if(role==='tap'&&Object.hasOwn(rule,'shifted'))out.shifted=rule.shifted;}}
 return{legend:named(out,label),whole:undefined};
}
// An icon in place of the text: the hover text keeps the key's name (Esc), not the icon's code.
const icon=text=>/\$\$mdi:/.test(text??'');
function named(legend,label){return !legend.title&&icon(legend.tap)&&label.tap&&!icon(label.tap)?{...legend,title:label.tap}:legend;}
