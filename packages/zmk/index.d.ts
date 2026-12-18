import type {KeyboardSource,SourceEvent} from '@4mplelab/keebline';
export interface StudioSession { rpc(request:unknown,options?:{timeoutMs?:number;keepOpen?:boolean}):Promise<any>; /** options.keepOpen: a timeout (options.timeoutMs, 8000) fails this call only, not the connection. */ custom(identifier:string,codec:any,request:unknown,options?:{timeoutMs?:number;keepOpen?:boolean}):Promise<any>; find(identifier:string):unknown; subscribe(identifier:string,callback:(payload:Uint8Array)=>void):()=>void; onLock(callback:(unlocked:boolean)=>void):()=>void; onClose(callback:()=>void):()=>void; /** Another app answered on the same Studio connection (over BLE every app gets every response). */ onForeign?(callback:()=>void):()=>void; close():Promise<void>; security?:(action:string,data?:Uint8Array|number[],packet?:{sessionId?:number;counter?:number})=>Promise<any>; nativeInput?:{start(options:{secure:boolean;modern:boolean;passive:boolean;onSignal:(kind:'live'|'resync')=>void}):Promise<{state(value:any|null):Promise<void>;retry():Promise<void>;stop():Promise<void>}>}; inputCapabilities?:any; name?:string }
export interface ZmkBinding { behaviorId:number; param1:number; param2:number }
export interface ZmkParameter { name:string; nil?:{}; constant?:number; range?:{min:number;max:number}; hidUsage?:{keyboardMax:number;consumerMax:number}; layerId?:{} }
export interface ZmkBehavior { id:number; name:string; alias:string; metadata:{param1:ZmkParameter[];param2:ZmkParameter[]}[] }
/** Keymap changes over the standard ZMK Studio RPC. Needs Studio unlocked. Changes stay on the keyboard until save(). */
export interface ZmkEditor {
  listBehaviors():Promise<ZmkBehavior[]>;
  keymap():Promise<{layers:{id:number;name:string;bindings:ZmkBinding[]}[]}>;
  describe(binding:ZmkBinding):Promise<{label:string;legend:import('@4mplelab/keebline').Legend}>;
  setBinding(layerId:number,keyPosition:number,binding:ZmkBinding):Promise<void>;
  layerLimits():Promise<{availableLayers:number;maxLayerNameLength:number}>;
  addLayer():Promise<{index:number;layer:{id:number;name:string;bindings:ZmkBinding[]}}>;
  removeLayer(layerIndex:number):Promise<void>;
  restoreLayer(layerId:number,atIndex:number):Promise<{id:number;name:string;bindings:ZmkBinding[]}>;
  moveLayer(startIndex:number,destIndex:number):Promise<number[]>;
  renameLayer(layerId:number,name:string):Promise<void>;
  hasUnsavedChanges():Promise<boolean>;
  save():Promise<void>;
  discard():Promise<boolean>;
}
export function createZmkEditor(session:StudioSession):ZmkEditor;
export interface ZeroShiftSlot { label:string; modes:{id:number;name:string}[] }
export interface ZeroShiftDescriptor { model:string; central:'left'|'right'; sides:{side:'left'|'right';slots:ZeroShiftSlot[]}[] }
/** ZeroShift (module switching). Saved ids take effect when that half restarts. */
export interface ZeroShift {
  describe():Promise<ZeroShiftDescriptor>;
  read(side:'left'|'right'):Promise<{saved:number[];active:number[]}>;
  write(side:'left'|'right',ids:number[]):Promise<{saved:number[];active:number[]}>;
}
export function createZeroShift(session:StudioSession):ZeroShift|null;
/** Runtime settings modules of cormoran's ZMK fork. See settings.mjs. */
export type SettingsKind='combo'|'macro'|'tapdance'|'pointer'|'encoder'|'activity'|'ble'|'deviceInfo'|'battery'|'holdTap'|'statusLed'|'layoutShift'|'defaultLayer'|'osDetection'|'watchdog'|'customSettings';
export interface SettingsResult { type:string|null; value:any }
export interface SettingsClient { kind:SettingsKind; call(request:Record<string,unknown>):Promise<SettingsResult>; subscribe(listener:(n:SettingsResult)=>void):()=>void }
export function settingsClient(session:StudioSession,kind:SettingsKind):SettingsClient|null;
export function createZmkSource(options:{open:(target:unknown)=>Promise<StudioSession>;autoRegisterInput?:boolean;/** Read the names of the runtime tap dances / macros for their keys' labels. */runtimeNames?:boolean;/** Close the session and emit {type:'foreign'} when another app answers on the same Studio connection (BLE). */yieldToOthers?:boolean;cache?:{get(key:string):unknown;set(key:string,value:unknown):void};/** Emit the first layer as a `partial` snapshot while the rest load (fast-keymap, cold load). */progressive?:boolean;/** false: the app never shows key presses; the input stream is not started or stopped. */input?:boolean;diagnostics?:(event:{phase:string;message:string;[key:string]:unknown})=>void}):KeyboardSource & {editor():ZmkEditor;zeroshift():ZeroShift|null;/** The connected Studio session, for a module's own settings UI that speaks Studio RPC (an embedded page). */studio():StudioSession;settings(kind:SettingsKind):SettingsClient|null;registerClient():Promise<void>;revokeClient(all?:boolean):Promise<void>};
/** The names of the runtime tap dances (&rtd N) and macros (&rmacro N) by number, from the firmware. */
export function readRuntimeNames(session:StudioSession):Promise<{rtd:Map<number,string>;rmacro:Map<number,string>}>;
export function runtimeKind(detail:{name?:string;alias?:string}|undefined):'rtd'|'rmacro'|null;
