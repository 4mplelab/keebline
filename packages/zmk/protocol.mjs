import { zmk, cormoran } from './proto/wire.mjs';
function codec(namespace, notifications=false) {
  const {Request,Response,Notification}=namespace;
  return {encode:value=>Request.encode(Request.create(value)).finish(),decode:bytes=>Response.toObject(Response.decode(bytes),{defaults:true,arrays:true}),notification:notifications?bytes=>Notification.toObject(Notification.decode(bytes),{defaults:true,arrays:true}):undefined};
}
export const inputCodec=codec(zmk.input_stream,true);
export const fastCodec=codec(cormoran.fast_keymap);
