import {create_rpc_connection} from '@zmkfirmware/zmk-studio-ts-client';
async function deadline(promise,ms=8000){let timer;try{return await Promise.race([promise,new Promise((_,reject)=>timer=setTimeout(()=>reject(Error('通信がタイムアウトしました')),ms))]);}finally{clearTimeout(timer);}}
/** transport: label, readable, writable, abortController, async close(). */
export async function createStudioSession(transport){
 const {abortController}=transport,closedListeners=new Set(),lockListeners=new Set(),listeners=new Map(),foreignListeners=new Set();let closing=false,closingPromise,requestId=0;
 const connection=create_rpc_connection(transport,{signal:abortController.signal});
 // Responses are matched by their wire request id, not taken in order (call_rpc): over BLE every app with a Studio
 // connection to the keyboard gets every response, so another app's answer must not fail or answer ours. The ids start
 // at a random number, so two apps (both counting from 0) do not use the same ones. An answer to no request of ours
 // means another app is talking to the keyboard: onForeign tells the app (Keymap Viewer then steps aside).
 let wireId=Math.floor(Math.random()*0x7fff0000)>>>0,queue=Promise.resolve();
 const pending=new Map(),late=new Set(),responses=connection.request_response_readable.getReader();
 void(async()=>{try{while(true){const {done,value}=await responses.read();if(done)break;
   // Official ZMK answers a request for a subsystem it does not have (custom.listCustomSubsystems) with RPC_NOT_FOUND
   // and no request id (app/src/studio/rpc.c handle_request returns before it copies the id). We send one request at a
   // time, so such an error answers the request that is waiting.
   let id=value?.requestId;if(!pending.has(id)&&!id&&value?.meta&&pending.size===1)id=pending.keys().next().value;
   const answer=pending.get(id);
   if(answer){pending.delete(id);answer(value);}
   // An answer to a call of ours that timed out with the connection kept open (rpc's keepOpen): not another app's.
   else if(late.delete(id)){}
   else{diagnostic('ほかのアプリへの応答を受信',{level:'warn',action:'rpc-foreign'});for(const listener of foreignListeners)try{listener();}catch{}}
 }}catch{}finally{responses.releaseLock();for(const answer of pending.values())answer(null);pending.clear();}})();
 // One request at a time, as call_rpc did (the firmware answers in order; the readers are simpler).
 function callRpc(request,ms=8000,keepOpen=false){
  const run=async()=>{
   const id=wireId=(wireId+1)>>>0,answered=new Promise(resolve=>pending.set(id,resolve)),writer=connection.request_writable.getWriter();
   try{await writer.write({...request,requestId:id});}finally{writer.releaseLock();}
   let timedOut=false;
   try{const value=await deadline(answered,ms).catch(e=>{timedOut=true;throw e;});if(!value)throw Error('応答がありません');
     if(value.meta?.noResponse)throw Error('応答がありません');if(value.meta?.simpleError!==undefined)throw Error(`キーボードがエラーを返しました（${value.meta.simpleError}）`);return value;}
   finally{pending.delete(id);if(timedOut&&keepOpen){late.add(id);if(late.size>64)late.delete(late.values().next().value);}}
  };
  const result=queue.then(run,run);queue=result.catch(()=>{});return result;
 }
 async function close(){if(closingPromise)return closingPromise;closing=true;closingPromise=(async()=>{abortController.abort();await transport.close();})();return closingPromise;}
 /** options.timeoutMs (8000), options.keepOpen: a timeout fails this call only (the caller sends it again); else it closes the connection. */
 async function rpc(request,options={}){const ms=options.timeoutMs??8000,keepOpen=!!options.keepOpen;
  const group=Object.keys(request||{})[0]||'unknown',method=Object.keys(request?.[group]||{})[0]||'unknown',id=++requestId,began=Date.now(),label=`${group}.${method}`;
  diagnostic('Studioへ要求を送信',{level:'debug',action:'rpc-start',request:label,requestId:id,timeoutMs:ms});
  try{const response=await callRpc(request,ms,keepOpen);diagnostic('Studioの応答を受信',{level:'debug',action:'rpc-complete',request:label,requestId:id,elapsedMs:Date.now()-began});return response;}
  catch(error){
   diagnostic(String(error.message||error),{level:'error',action:'rpc-failed',request:label,requestId:id,elapsedMs:Date.now()-began,code:String(error.message||error).includes('タイムアウト')?'RPC_TIMEOUT':'RPC_FAILED'});
   if(!closing&&!keepOpen&&String(error.message||error).includes('タイムアウト')){try{await close();}catch(cleanup){diagnostic(String(cleanup.message||cleanup),{level:'error',action:'rpc-cleanup-failed',request:label,requestId:id});}finally{for(const listener of closedListeners)listener();}}
   throw error;
  }
 }
 const reader=connection.notification_readable.getReader();
 void(async()=>{try{while(true){const {done,value}=await reader.read();if(done)break;
   if(value.core?.lockStateChanged!==undefined)for(const listener of lockListeners)listener(value.core.lockStateChanged===1);
   const n=value.custom?.customNotification;if(n)for(const listener of listeners.get(n.subsystemIndex)||[])listener(n.payload);
 }}catch{}finally{reader.releaseLock();if(!closing)for(const listener of closedListeners)listener();}})();
 const subsystems=new Map();
 const result={name:transport.label,rpc,find:id=>subsystems.get(id),
   async custom(id,codec,request,options){const sub=subsystems.get(id);if(!sub)throw Error('未対応の通知機能です');const response=await rpc({custom:{call:{subsystemIndex:sub.index,payload:codec.encode(request)}}},options);const payload=response.custom?.call?.payload;if(!payload)throw Error('応答がありません');return codec.decode(payload);},
   subscribe(id,callback){const sub=subsystems.get(id);if(!sub)throw Error('未対応');let set=listeners.get(sub.index);if(!set)listeners.set(sub.index,set=new Set());set.add(callback);return()=>set.delete(callback);},
   onLock(callback){lockListeners.add(callback);return()=>lockListeners.delete(callback);},
   /** Another app answered on the same Studio connection (BLE): see the note on the ids above. */
   onForeign(callback){foreignListeners.add(callback);return()=>foreignListeners.delete(callback);},onClose(callback){closedListeners.add(callback);return()=>closedListeners.delete(callback);},close};
 const diagnostic=(message,extra={})=>{try{transport.diagnostics?.({phase:'studio',message,...extra});}catch{}};
 try{diagnostic('Studioの機器情報を取得');const info=(await rpc({core:{getDeviceInfo:true}})).core?.getDeviceInfo;result.name=info?.name||transport.label;
   // The keyboard's own serial (ZMK: the chip's hardware id, also its USB serial): the same keyboard over USB and BLE.
   if(info?.serialNumber?.length)result.serial=Array.from(info.serialNumber.slice(0,32),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
   try{diagnostic('Studioの対応機能を確認');const r=await rpc({custom:{listCustomSubsystems:{}}});for(const info of r.custom?.listCustomSubsystems?.subsystems||[])subsystems.set(info.identifier,info);}catch(error){if(closing)throw error;/* Standard Studio has no custom subsystem. */}
   return result;
 }catch(error){diagnostic(String(error.message||error),{level:'error'});try{await close();}catch(cleanup){diagnostic(String(cleanup.message||cleanup),{level:'error',action:'open-cleanup-failed'});}throw error;}
}
