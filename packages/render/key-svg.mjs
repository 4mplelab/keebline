import {compositeText} from './display-model.mjs';
import {chromeColors} from './chrome-colors.mjs';
import {glyphPath} from './glyphs.mjs';
const NS='http://www.w3.org/2000/svg';
const set=(node,values)=>{for(const [key,value]of Object.entries(values))node.setAttribute(key,String(value));};
const textWidth=text=>[...text].reduce((n,c)=>n+(/[il.,'`!|]/.test(c)?0.35:/[MW@]/.test(c)?0.9:c.charCodeAt(0)>255?1:0.66),0);
export function fitLabel(text,size,width,height){
 const weight=textWidth(text);let font=Math.min(size,height,weight?width/weight:size),content=text;
 if(font<6){font=6;while(content.length>1&&textWidth(content+'…')*font>width)content=content.slice(0,-1);content+='…';}
 return{size:Math.max(1,font),text:content};
}
export function createKey(shape){
 const group=document.createElementNS(NS,'g'),rect=document.createElementNS(NS,'rect'),label=document.createElementNS(NS,'text'),hold=document.createElementNS(NS,'text'),shifted=document.createElementNS(NS,'text'),title=document.createElementNS(NS,'title');
 const icons=Object.fromEntries(['tap','hold','shifted'].map(role=>{const svg=document.createElementNS(NS,'svg'),path=document.createElementNS(NS,'path');svg.setAttribute('viewBox','0 0 24 24');svg.append(path);return[role,{svg,path}];}));
 set(group,{transform:`rotate(${shape.r/100} ${shape.rx} ${shape.ry})`});const actions=document.createElementNS(NS,'g');group.append(rect,label,hold,shifted,...Object.values(icons).map(i=>i.svg),actions,title);return{group,rect,label,hold,shifted,title,shape,icons,actions};
}
// style.edgeInset (optional, × font size): extra space between a top/bottom label and the key edge. 0 = the label's centre sits at the same margin as left/right labels.
export function paintKey(node,legend,style){
 const {shape:s}=node,p=style.padding;
 set(node.rect,{x:s.x+p,y:s.y+p,width:Math.max(1,s.width-2*p),height:Math.max(1,s.height-2*p),rx:style.radius,fill:style.colorByFunction?(style.categoryColors[legend.category]||style.keyFill):style.keyFill,'fill-opacity':style.keyOpacity,stroke:style.keyStroke,'stroke-width':style.strokeWidth});
 for(const [role,key]of [['tap','label'],['hold','hold'],['shifted','shifted']]){
  const r=style[role],pos=r.position,text=node[key],content=legend.composite&&style.compositeMode==='actions'?'':String(legend[role]||''),path=glyphPath(content),icon=node.icons[role];
  const width=Math.max(1,s.width-2*p-12),height=Math.max(1,(s.height-2*p)*(pos==='center'&&(legend.hold||legend.shifted)?0.48:pos==='center'?0.72:0.22));
  const fit=path?{size:Math.min(r.size,width,height),text:''}:fitLabel(content,r.size,width,height),margin=p+Math.max(6,fit.size*0.6);
  const x=pos==='left'?s.x+margin:pos==='right'?s.x+s.width-margin:s.x+s.width/2,inset=(style.edgeInset??0)*fit.size,y=pos==='top'?s.y+margin+inset:pos==='bottom'?s.y+s.height-margin-inset:s.y+s.height/2;
  const fill=legend.inherited?style.inheritedColor:r.color,opacity=r.opacity*(legend.inherited?style.inheritedOpacity:1);
  set(text,{x,y,fill,opacity,'font-size':fit.size,'text-anchor':pos==='left'?'start':pos==='right'?'end':'middle','dominant-baseline':'middle','font-family':style.font==='mono'?'ui-monospace, Menlo, monospace':style.font==='serif'?'Georgia, serif':'-apple-system, BlinkMacSystemFont, sans-serif'});text.textContent=fit.text;
  set(icon.svg,{display:path?'inline':'none',x:pos==='left'?x:pos==='right'?x-fit.size:x-fit.size/2,y:y-fit.size/2,width:fit.size,height:fit.size,fill,opacity});if(path)icon.path.setAttribute('d',path);
 }
 node.actions.replaceChildren();
 if(legend.composite&&style.compositeMode==='actions'){
  const def=legend.composite,rows=def.kind==='macro'?[{label:'',tap:def.name||'マクロ'},{label:'',tap:def.actions.map(a=>a.tap).join(' → ')}]:def.actions.slice(0,4);
  const height=Math.max(1,s.height-2*p-12),step=height/rows.length;
  rows.forEach((a,i)=>{const content=`${a.label?a.label+'：':''}${a.tap}${a.hold?' / '+a.hold:''}${i===3&&def.actions.length>4?' …':''}`,fit=fitLabel(content,Math.min(style.tap.size,18),s.width-2*p-12,step*.8),t=document.createElementNS(NS,'text');
   set(t,{x:s.x+s.width/2,y:s.y+p+6+step*(i+.5),'text-anchor':'middle','dominant-baseline':'middle','font-size':fit.size,fill:legend.inherited?style.inheritedColor:style.tap.color,opacity:style.tap.opacity*(legend.inherited?style.inheritedOpacity:1)});t.textContent=fit.text;node.actions.append(t);
  });
 }
 node.title.textContent=legend.title|| (legend.composite?compositeText(legend.composite):legend.tap);
 if(node.group.style){node.group.style.setProperty('--pressed-fill',style.pressedFill);node.group.style.setProperty('--pressed-stroke',style.pressedStroke);}
}
export function applyChrome(node,style){if(!node?.style?.setProperty)return;for(const [k,v]of Object.entries(chromeColors(style.background)))node.style.setProperty('--chrome-'+k,v);}
export function panelStyle(panel,style){if(!panel.style)return;applyChrome(panel,style);panel.style.color=chromeColors(style.background).text;const c=style.background;panel.style.background=`rgba(${parseInt(c.slice(1,3),16)},${parseInt(c.slice(3,5),16)},${parseInt(c.slice(5,7),16)},${style.backgroundOpacity})`;}
