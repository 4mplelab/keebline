export interface Key { position:number; x:number;y:number;width:number;height:number;r:number;rx:number;ry:number }
export interface Legend { lookupKeys?:string[]; tapKey?:string; holdKey?:string; tap:string; hold:string; shifted:string; kind:'normal'|'dual'|'layer'|'transparent'|'none'|'custom'|/** The keyboard has no such behavior (a saved binding the firmware does not have). */'unknown'; category?:Category; behavior?:string; composite?:Composite }
export interface Snapshot { schemaVersion:1; deviceName:string; /** The keyboard's own serial (hex), the same over USB and BLE; absent when the firmware does not give one. */ deviceId?:string; layoutName:string; firmware?:string; demo:boolean; keys:Key[]; combos?:Combo[]; layers:{id:number;name:string;labels:string[];legends?:Legend[]}[] }
export type SourceEvent = {type:'battery';batteries:BatteryLevel[]} | ({type:'state';pressed:number[]} & LayerState) | {type:'snapshot';snapshot:Snapshot;partial?:boolean} | {type:'key';position:number;pressed:boolean} | {type:'layer';index:number} | {type:'status';firmware?:string;state:'connecting'|'ready'|'locked'|'disconnected'|'error';message?:string;live?:boolean;canReload?:boolean;input?:{state:'needs_unlock'|'registering'|'authenticating'|'live'|'unsupported'|'error'|'revoked';message?:string;secure?:boolean;registered?:boolean}};
export interface KeyboardSource { readonly id:string; connect(target:unknown):Promise<void>; disconnect():Promise<void>; reload():Promise<void>; setInputEnabled(enabled:boolean):Promise<void>; setKeyEventsEnabled(enabled:boolean):Promise<void>; subscribe(listener:(event:SourceEvent)=>void):()=>void }
export function validateSnapshot(raw:unknown):Snapshot;
export function validEvent(value:unknown):boolean;
export function demoSnapshot():Snapshot;

export interface LayerState { activeLayerIds:number[]; defaultLayerId:number; layerOrder:number[] }
export function validLayerState(value:unknown):boolean;

export interface BatteryLevel {id:string;name:string;level:number|null}
export function validBatteries(items:unknown):items is BatteryLevel[];
export function mergeBattery(items:BatteryLevel[],battery:BatteryLevel):BatteryLevel[];
export function batteryText(items:BatteryLevel[]):string;

export type Category = 'normal'|'modifier'|'layer'|'mouse'|'media'|'system'|'macro'|'composite'|'none';
export interface DisplayLabel {tap:string;hold?:string;shifted?:string;category?:Category}
export interface Composite {kind:'tap-dance'|'mod-morph'|'macro'|'hold-tap';name:string;actions:(DisplayLabel & {label?:string})[]}
export interface Combo {positions:number[];key:DisplayLabel;layers:(number|string)[];align?:'mid'|'top'|'bottom'|'left'|'right';offset?:number;slide?:number;dendron?:boolean;hidden?:boolean;width?:number;height?:number;rotation?:number}
