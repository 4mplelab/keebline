export function behaviorAlias(detail={}){
 const alias=String(detail.alias||'').replace(/^&/,'').toLowerCase(),name=String(detail.name||'').toLowerCase();
 if(alias)return alias;
 if(/^mouse.*(key press|button)/.test(name))return 'mkp';
 if(/^mouse.*scroll/.test(name))return 'msc';
 if(/^mouse.*move/.test(name))return 'mmv';
 if(/^key[ _-]?press$/.test(name))return 'kp';
 if(/mod[ -]?tap/.test(name))return 'mt';if(/layer[ -]?tap/.test(name))return 'lt';
 // Standard Studio gives only the display name (ZMK's behavior display-name).
 if(/^momentary layer/.test(name))return 'mo';if(/^toggle layer/.test(name))return 'tog';if(/^to layer/.test(name))return 'to';if(/^sticky layer/.test(name))return 'sl';
 if(/transparent/.test(name))return 'trans';if(/^none|no operation/.test(name))return 'none';
 return '';
}
export function numericDisplayKey(alias,param1=0,param2=0){return `zmk:${alias}:${param1>>>0}:${param2>>>0}`;}
export function directionKey(alias,value){
 if(!['msc','mmv'].includes(alias))return null;
 const x=value>>16,y=value<<16>>16;
 const direction=x===0&&y!==0?(alias==='msc'?y>0:y<0)?'up':'down':y===0&&x!==0?x<0?'left':'right':null;
 return direction?`zmk:${alias}:${direction}`:null;
}
