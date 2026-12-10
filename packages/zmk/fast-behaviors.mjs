import {FK_DEFINITION_VERSION,bundledByDefFp} from './fast-keymap/standard-behaviors.mjs';
/**
 * Behaviors over fast-keymap, in the order of its design (DESIGN.md §5, as in DYA Studio):
 * the whole set from the last load while behaviors_fp matches; otherwise each behavior from the
 * last load or the bundled standard definitions by def_fp, and only the rest from the keyboard.
 * Returns [{localId, defFp, details:{displayName, alias, metadata}}].
 */
const GET_BEHAVIORS_CHUNK=32;
export async function loadFastBehaviors(get,snapshot,saved){
 const bits=snapshot.defFpBits||16,trusted=snapshot.definitionVersion===FK_DEFINITION_VERSION;
 const valid=Array.isArray(saved?.data)&&saved.data.every(e=>Number.isInteger(e?.localId)&&e.details);
 if(valid&&snapshot.behaviorsFp&&saved.fp===snapshot.behaviorsFp)return saved.data;
 const byDefFp=new Map(valid&&(saved.bits||16)===bits?saved.data.filter(e=>e.defFp).map(e=>[e.defFp,e.details]):[]);
 // ALL: the bundle cannot be trusted. CUSTOM: no earlier load, so the keyboard sends only non-standard ones. NONE: everything resolves here.
 const mode=!trusted?2:byDefFp.size?0:1;
 const summaries=(await get({listBehaviors:{details:mode,includeAlias:true}})).listBehaviors?.behaviors||[];
 const result=summaries.map(s=>{
  const details=s.details||byDefFp.get(s.defFp)||(trusted?bundled(s.defFp,bits):undefined);
  return{localId:s.localId,defFp:s.defFp,details};
 });
 const missing=result.filter(e=>!e.details).map(e=>e.localId);
 for(let i=0;i<missing.length;i+=GET_BEHAVIORS_CHUNK){
  for(const entry of (await get({getBehaviors:{behaviorIds:missing.slice(i,i+GET_BEHAVIORS_CHUNK),includeAlias:true}})).getBehaviors?.behaviors||[]){
   const e=result.find(r=>r.localId===entry.id);if(e&&entry.details)e.details=entry.details;
  }
 }
 for(const e of result)if(!e.details)e.details={displayName:'',alias:'',metadata:[]};
 return result;
}
function bundled(defFp,bits){
 const def=bundledByDefFp(defFp,bits);
 return def&&{displayName:def.displayName,alias:def.alias,metadata:def.metadata};
}
