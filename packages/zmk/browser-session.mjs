import {createStudioSession} from './studio-session.mjs';
const SERVICE='00000000-0196-6107-c967-c5cfb1c2482a',CHAR='00000001-0196-6107-c967-c5cfb1c2482a';
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function deadline(promise,ms=8000){let timer;try{return await Promise.race([promise,new Promise((_,reject)=>timer=setTimeout(()=>reject(Error('通信がタイムアウトしました')),ms))]);}finally{clearTimeout(timer);}}
/** Web Serial/Bluetooth transport. The source interface itself has no browser dependency. */
export async function selectTarget(kind){
 if(kind==='usb')return{kind,port:await navigator.serial.requestPort({})};
 if(kind!=='ble')throw Error('接続方式が不正です');
 return{kind,device:await navigator.bluetooth.requestDevice({filters:[{services:[SERVICE]},{services:['battery_service']}],optionalServices:[SERVICE]})};
}
/** `diagnostics` receives each step (Bluetooth connect, services, Studio RPCs) with timings. */
export async function openBrowserSession(target,{diagnostics}={}){
 const step=(message,extra={})=>{try{diagnostics?.({phase:'transport',message,...extra});}catch{}};
 const abortController=new AbortController();let port,char,device,onValue,onLost;
 let transport;
 try{
 if(target.kind==='ble'){
   device=target.device;step('BLE に接続');await device.gatt.connect();step('BLE の接続が完了');
   const service=await deadline(device.gatt.getPrimaryService(SERVICE));char=await deadline(service.getCharacteristic(CHAR));
   let input;
   const readable=new ReadableStream({start(controller){input=controller;}});
   onValue=event=>{const v=event.target.value;if(v)input.enqueue(new Uint8Array(v.buffer,v.byteOffset,v.byteLength).slice());};
   onLost=()=>{try{input.close();}catch{}};
   device.addEventListener('gattserverdisconnected',onLost);char.addEventListener('characteristicvaluechanged',onValue);
   await deadline(char.startNotifications());step('Studio のサービスを準備完了');
   transport={label:device.name,readable,writable:new WritableStream({async write(bytes){
     if(char.properties.writeWithoutResponse)return char.writeValueWithoutResponse(bytes);
     for(let i=0;i<bytes.length;i+=20)await char.writeValueWithResponse(bytes.slice(i,i+20));
   }}),abortController,diagnostics};
 }else{
   port=target.port;await port.open({baudRate:12500});transport={label:'USB',readable:port.readable,writable:port.writable,abortController,diagnostics};
 }
 }catch(error){if(device?.gatt.connected)device.gatt.disconnect();if(port)try{await port.close();}catch{}throw error;}
 async function close(){

   if(char)char.removeEventListener('characteristicvaluechanged',onValue);
   if(device)device.removeEventListener('gattserverdisconnected',onLost);

   if(device?.gatt.connected){let done;const ended=new Promise(resolve=>done=resolve);device.addEventListener('gattserverdisconnected',done,{once:true});device.gatt.disconnect();try{await deadline(ended,3000);}finally{device.removeEventListener('gattserverdisconnected',done);}}
   if(port){for(let attempt=0;;attempt++){try{await port.close();break;}catch(error){if(port.readable===null&&port.writable===null)break;if(attempt>=60)throw error;await wait(50);}}}
 }
 transport.close=close;return createStudioSession(transport);
}
