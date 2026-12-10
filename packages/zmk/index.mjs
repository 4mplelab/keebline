import {registerInputClient,revokeInputClient} from './input-v2.mjs';
import {readSnapshot,startInput,stopInput} from './session.mjs';
import {bindingLabel,bindingLegend} from './model.mjs';
import {validateSnapshot} from '@4mplelab/keebline';
import {createZmkEditor} from './editor.mjs';
import {createZeroShift} from './zeroshift.mjs';
import {settingsClient} from './settings.mjs';
import {readRuntimeNames,withRuntimeName} from './runtime-names.mjs';
import {readRuntimeCombos} from './runtime-combos.mjs';
/** No Electron, DOM or application dependency. Inject a StudioSession to reuse. */
const toSnapshot=(raw,names,combos)=>validateSnapshot({...(combos?{combos}:{}),schemaVersion:1,firmware:'ZMK',deviceName:raw.name,...(raw.serial?{deviceId:raw.serial}:{}),layoutName:raw.layoutName,keys:raw.keys,layers:raw.layers.map(layer=>{const keys=layer.bindings.map(b=>withRuntimeName(b,raw.behaviors,names,bindingLabel(b,raw.behaviors),bindingLegend(b,raw.behaviors)));return{id:layer.id,name:layer.name,labels:keys.map(k=>k.label),legends:keys.map(k=>k.legend)};}),demo:false});
// runtimeCombos: read the combos from the firmware (runtime-combo module) into Snapshot.combos; without the module, none.
// runtimeNames: read the names of the runtime tap dances / macros for their keys' labels (an app that does not read them itself).
/** yieldToOthers: when another app answers on the same Studio connection (onForeign, over BLE), emit {type:'foreign'} and
 * close this session, so that app is not disrupted (Keymap Viewer steps aside for a settings app). */
export function createZmkSource({open,autoRegisterInput=false,diagnostics=()=>{},cache,progressive=false,input=true,runtimeNames=false,runtimeCombos=false,yieldToOthers=false}){
 const listeners=new Set(),openings=new Set(),snapshots=new Map();
 let lastRaw=null,editorCache=null;
 let session,stop,revision=0,loadRevision=0,intent=0,offLock,offClose,lockState=null,inputEnabled=input,knownStopped=false,keyEventsEnabled=true,snapshotReady=false,cachedSnapshot=false,passive=false,streamLive=false,targetKey=null,inputState=null,registrationSuppressed=false;
 const emit=event=>{for(const listener of listeners)listener(event);};
 const status=(state,message,live=false)=>emit({type:'status',state,message,live,...(session?{firmware:'ZMK'}:{}),...(inputState?{input:inputState}:{}),canReload:state==='ready'||state==='locked'&&!!session?.find('cormoran__fast_keymap')});
 const diagnostic=(phase,message,extra={})=>{try{diagnostics({phase,message,...extra});}catch{}};
 const inputProgress=value=>{inputState=value;diagnostic('input',value.message||value.state,{state:value.state});if(lockState)reportLocked();else status('ready',undefined,streamLive);};
 const reportLocked=()=>status('locked',snapshotReady?(streamLive?'押したキーとレイヤーを表示中':inputState?.message||`${cachedSnapshot?'保存済み':'取得した'}キーマップを表示中。操作の表示にはキーボード側でStudioを解除してください。`):'このFWではキーマップの初回取得にStudio解除が必要です',streamLive);
 async function closeSession(){
   revision++;loadRevision++;const active=session;session=null;lastRaw=null;editorCache=null;lockState=null;knownStopped=false;snapshotReady=false;cachedSnapshot=false;passive=false;streamLive=false;inputState=null;registrationSuppressed=false;
   offLock?.();offClose?.();offLock=offClose=null;
   const disable=stop;stop=null;const pending=[...openings];
   await(async()=>{try{if(disable)await disable();}finally{if(active)await active.close();}await Promise.all(pending);})();
   status('disconnected');
 }
 async function reload(){
   const active=session,version=revision,load=++loadRevision;if(!active)return;
   const check=()=>{if(session!==active||revision!==version||loadRevision!==load)throw Error('Cancelled');};
   const locked=(await active.rpc({core:{getLockState:true}})).core?.getLockState;check();
   lockState=locked!==1;
   // fast-keymap explicitly permits read-only access while Studio is locked.
   // Standard Studio can reuse the last snapshot of this exact target only.
   if(lockState&&!active.find('cormoran__fast_keymap')){
     const cached=targetKey&&snapshots.get(targetKey);
     if(cached&&!snapshotReady){emit({type:'snapshot',snapshot:validateSnapshot(cached)});snapshotReady=true;cachedSnapshot=true;}
   }else{
     diagnostic('keymap','キーマップの取得を開始');
     const began=Date.now();let read=null;
     const partial=value=>{if(session!==active||revision!==version||loadRevision!==load)return;diagnostic('keymap','最初のレイヤーを表示');emit({type:'snapshot',snapshot:toSnapshot(value),partial:true});};
     const raw=await readSnapshot({...active,check,cache,onRaw:value=>{read=value;},onPartial:progressive?partial:undefined});check();lastRaw=read;
     diagnostic('keymap','キーマップの取得が完了',{elapsedMs:Date.now()-began,layers:raw.layers.length,keys:raw.keys.length});
     const names=runtimeNames?await readRuntimeNames(active):null;check();
     // Combos the firmware could not answer this time (locked) stay as last read for this keyboard.
     const combos=runtimeCombos?(await readRuntimeCombos(active,raw,names))??(targetKey&&snapshots.get(targetKey)?.combos)??null:null;check();
     const snapshot=toSnapshot(raw,names,combos);
     emit({type:'snapshot',snapshot});snapshotReady=true;cachedSnapshot=false;
     if(targetKey){snapshots.delete(targetKey);snapshots.set(targetKey,validateSnapshot(snapshot));if(snapshots.size>8)snapshots.delete(snapshots.keys().next().value);}
   }
   if(lockState){
     // Receiving a stream already authorized by the FW does not change its
     // permission. Never send enable_stream from this locked fallback path.
     if(inputEnabled&&snapshotReady&&!stop)await ensureInput(active,version,true);
     reportLocked();return;
   }
   if(inputEnabled)await ensureInput(active,version);
   // input:false — the app never shows key presses, so it leaves the stream alone (no RPC).
   else if(input&&!knownStopped){await stopInput(active);check();knownStopped=true;}
   if(lockState)reportLocked();else status('ready',undefined,streamLive);
 }
 async function ensureInput(active,version,receiveOnly=false){
   if(registrationSuppressed)return;
   if(stop&&(!passive||receiveOnly))return;
   if(stop){await stop();stop=null;passive=false;}
   knownStopped=false;
   let disable;
   try{disable=await startInput(Object.assign(active,{passive:receiveOnly,autoRegisterInput:autoRegisterInput&&!registrationSuppressed,onInputDiagnostic:value=>{try{diagnostics({...value,device:active.name||''});}catch{}},onInputProgress:value=>{if(session===active&&revision===version)inputProgress(value);},keyEvents:()=>keyEventsEnabled,onEvent:event=>{
     if(event.kind==='native-live'){if(inputEnabled&&session===active&&revision===version&&!streamLive){streamLive=true;inputState={state:'live',secure:!!active.inputCapabilities?.secureRequired,registered:!!active.inputCapabilities?.secureRequired};if(lockState)reportLocked();else status('ready',undefined,true);}return;}
     if(inputEnabled&&(event.kind!=='key'||keyEventsEnabled)&&session===active&&revision===version){
       if(!streamLive){streamLive=true;inputState={state:'live',secure:!!active.inputCapabilities?.secureRequired,registered:!!active.inputCapabilities?.secureRequired};if(lockState)reportLocked();}
       emit(event.kind==='state'?{type:'state',...event}:{type:event.kind,...(event.kind==='key'?{position:event.position,pressed:event.pressed}:{index:event.index})});
     }
   }}));}catch(error){
    if(session!==active||revision!==version)return;
    inputState={state:error.code==='INPUT_REGISTRATION_REQUIRED'?'needs_unlock':'error',secure:!!active.inputCapabilities?.secureRequired,registered:error.code==='INPUT_REGISTRATION_REQUIRED'?false:!!inputState?.registered,message:String(error.message||error).slice(0,300)};
    diagnostic('input',inputState.message,{state:inputState.state,code:error.code||'INPUT_START_FAILED'});
    return; // A display authorization failure must not discard a successfully read keymap or close the connection.
   }
   if(session!==active||revision!==version){if(disable)await disable();return;}
   stop=disable;passive=disable?.receiveOnly??receiveOnly;streamLive=streamLive||!!disable&&!passive;
   inputState={state:streamLive?'live':disable?'needs_unlock':'unsupported',secure:!!disable?.secure,registered:!!disable?.secure,...(!streamLive&&disable?{message:'キーボードのStudioを解除すると、押下やレイヤーの表示を開始します。'}:{})};
   diagnostic('input',streamLive?'操作情報の受信を開始':inputState.state,{state:inputState.state});
 }

 async function setInputEnabled(enabled){
   enabled=!!enabled;
   if(enabled&&!input)throw Error('この接続は操作の表示に対応していません（input: false）');
   const task=queue.catch(()=>{}).then(async()=>{
     if(enabled===inputEnabled)return;
     const active=session,version=revision;
     if(!active){inputEnabled=enabled;return;}
     if(lockState!==false&&!active.inputCapabilities?.secureRequired)throw Error('入力通知の切替には、キーボード側でStudioを解除してください');
     if(!enabled){
       if(stop)await stop({strict:true});else await stopInput(active);
       if(session===active&&revision===version){stop=null;knownStopped=true;passive=false;streamLive=false;}
     }
     if(session!==active||revision!==version)throw Error('接続が変更されたため通知の切替を中止しました');
     const previous=inputEnabled;inputEnabled=enabled;
     try{if(enabled)await ensureInput(active,version);}catch(error){inputEnabled=previous;throw error;}
     if(lockState)reportLocked();else status('ready',undefined,streamLive);
   });
   queue=task;return task;
 }
 let queue=Promise.resolve();
 const refresh=()=>{
   const active=session,version=revision;
   queue=queue.catch(()=>{}).then(()=>{if(session===active&&revision===version)return reload();}).catch(error=>{
     if(session!==active||revision!==version)return;
     diagnostic('keymap',String(error.message||error),{state:'error'});
     if(lockState&&(error.message==='Cancelled'||error.condition===1))reportLocked();else{if(snapshotReady)status(lockState?'locked':'ready',`キーマップを再取得できません：${String(error.message||error).slice(0,230)}`,streamLive);else status('error',String(error.message||error).slice(0,300));return error;}
   });return queue;
 };
 return{id:'zmk',setInputEnabled,zeroshift(){if(!session)throw Error('先に接続してください');return createZeroShift(session);},
  /** The connected Studio session as it is, for a module's own settings UI that speaks Studio RPC (an embedded page). */
  studio(){if(!session)throw Error('先に接続してください');return session;},settings(kind){if(!session)throw Error('先に接続してください');return settingsClient(session,kind);},editor(){if(!session)throw Error('先に接続してください');if(editorCache?.session!==session)editorCache={session,editor:createZmkEditor(session,{raw:()=>lastRaw})};return editorCache.editor;},async registerClient(){if(!session)throw Error('先に接続してください');const active=session,version=revision;await registerInputClient(active);if(session!==active||revision!==version)throw Error('接続先が変更されたため登録後の再開を中止しました');if(stop){await stop();stop=null;}await refresh();},async revokeClient(all=false){if(!session)throw Error('先に接続してください');const active=session,version=revision;await revokeInputClient(active,all);if(session!==active||revision!==version)throw Error('接続先が変更されました');if(stop){await stop();stop=null;}streamLive=false;registrationSuppressed=true;inputState={state:'revoked',secure:true,registered:false,message:'このアプリへの操作情報の送信を許可していません。再接続すると初回の準備をやり直します。'};if(lockState)reportLocked();else status('ready',inputState.message);},async setKeyEventsEnabled(enabled){const previous=keyEventsEnabled;keyEventsEnabled=!!enabled;try{if(previous!==keyEventsEnabled&&stop?.setKeys)await stop.setKeys();}catch(error){keyEventsEnabled=previous;throw error;}},subscribe(listener){listeners.add(listener);return()=>listeners.delete(listener);},
   async connect(target){const requested=++intent;await closeSession();if(requested!==intent)return;targetKey=typeof target==='string'?target:target?.profileKey||target?.id||null;const version=++revision;status('connecting');
     const task=(async()=>{const active=await open(target);if(version!==revision){await active.close();return;}
       session=active;lastRaw=null;lockState=null;knownStopped=false;
       offLock=active.onLock(unlocked=>{
         if(session!==active)return;
         lockState=!unlocked;
         if(unlocked)void refresh();else{loadRevision++;reportLocked();}
       });
       if(yieldToOthers)active.onForeign?.(()=>{if(session!==active)return;diagnostics({phase:'connection',action:'foreign',message:'ほかのアプリがキーボードを使い始めたので、接続を譲ります'});emit({type:'foreign'});intent++;void closeSession();});
       offClose=active.onClose(()=>{if(session===active){revision++;loadRevision++;session=null;lockState=null;knownStopped=false;streamLive=false;passive=false;snapshotReady=false;cachedSnapshot=false;inputState=null;const previous=stop;stop=null;if(previous)void previous();offLock?.();offClose?.();void active.close();status('disconnected');}});
       await refresh();})();
     openings.add(task);try{await task;}finally{openings.delete(task);}
   },disconnect(){intent++;return closeSession();},async reload(){const error=await refresh();if(error)throw error;}};
}
export {createZmkEditor} from './editor.mjs';
export {createZeroShift} from './zeroshift.mjs';
export {settingsClient,codecFor,SETTINGS_MODULES} from './settings.mjs';
export {readRuntimeNames,runtimeKind} from './runtime-names.mjs';
