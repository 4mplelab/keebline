import {createKey,paintKey} from './key-svg.mjs';
import {comboLine,comboShape} from './display-model.mjs';
const NS='http://www.w3.org/2000/svg';
export function createCombos(layout,keys,style){
 const group=document.createElementNS(NS,'g'),shapes=[];group.setAttribute('class','combos');group.setAttribute('opacity',style.combo.opacity);
 // Every connector is behind every badge, including other combos' badges.
 for(const g of layout)if(g.lines)g.points.forEach((_,index)=>{
  const line=document.createElementNS(NS,'path');
  for(const [k,v]of Object.entries({d:comboLine(g,index,keys),fill:'none',stroke:style.combo.stroke,'stroke-width':style.combo.lineWidth,'stroke-linejoin':'round'}))line.setAttribute(k,v);group.append(line);
 });
 for(const g of layout){const combo=g.combo,shape=comboShape(g);shapes.push(shape);
  const node=createKey(shape),s={...style,keyFill:style.combo.fill,keyStroke:style.combo.stroke,keyOpacity:1,strokeWidth:style.combo.lineWidth,radius:Math.min(style.radius,8),padding:0,colorByFunction:false,tap:{...style.tap,size:style.combo.size,color:style.combo.color,position:'center',opacity:1},hold:{...style.hold,size:style.combo.size*.65,color:style.combo.color},shifted:{...style.shifted,size:style.combo.size*.65,color:style.combo.color}};
  paintKey(node,{...combo.key,title:`コンボ：キー ${combo.positions.join(' + ')} ／ ${combo.key.tap}`},s);group.append(node.group);
 }
 return{group,shapes};
}
