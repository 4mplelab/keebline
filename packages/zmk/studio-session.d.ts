import type {StudioSession} from '@4mplelab/keebline-zmk';
export interface StudioByteTransport {
  label:string;
  readable:ReadableStream<Uint8Array>;
  writable:WritableStream<Uint8Array>;
  abortController:AbortController;
  close():Promise<void>;
}
export function createStudioSession(transport:StudioByteTransport):Promise<StudioSession>;
