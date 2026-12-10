import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

test('browser discovery can select ZMK firmware advertising Battery without the custom Studio UUID',async()=>{
 const device={name:'ZMK keyboard'};let request;
 const context={navigator:{bluetooth:{requestDevice:async options=>{request=options;return device;}}},setTimeout,clearTimeout};
 // Avoid loading the bundled browser-only Studio client for a picker test.
 const code=fs.readFileSync(new URL('../packages/zmk/browser-session.mjs',import.meta.url),'utf8').replace(/^import .*;\n/gm,'').replace(/^export /gm,'');
 vm.runInNewContext(code,context);
 const selected=await context.selectTarget('ble');
 assert.equal(selected.device,device);
 assert.ok(request.filters.some(filter=>filter.services.includes('battery_service')));
 assert.ok(request.filters.some(filter=>filter.services.includes('00000000-0196-6107-c967-c5cfb1c2482a')));
 assert.deepEqual(Array.from(request.optionalServices),['00000000-0196-6107-c967-c5cfb1c2482a']);
});
