import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

function worker(fetcher){
  const events={},cache={put:async()=>{}},caches={match:async()=>new Response('cached'),open:async()=>cache};
  const self={location:{origin:'https://bond6.io'},addEventListener:(name,callback)=>{events[name]=callback;}};
  runInNewContext(readFileSync(new URL('../public/service-worker.js',import.meta.url),'utf8'),{self,caches,fetch:fetcher,URL,Response});
  const request=(url,mode='cors')=>{let result;events.fetch({request:{method:'GET',url,mode},respondWith:value=>{result=value;}});return result;};
  return {request};
}
test('background feed refresh bypasses offline navigation cache',()=>{
  const sw=worker(()=>{throw Error('should not intercept');});
  assert.equal(sw.request('https://bond6.io/'),undefined);
  assert.equal(sw.request('https://bond6.io/zh/'),undefined);
  assert.equal(sw.request('https://bond6.io/email/confirm?token=secret','navigate'),undefined);
});
test('shell assets prefer the network and fall back to cache offline',async()=>{
  let online=true;const sw=worker(async()=>{if(!online)throw Error('offline');return new Response('fresh');});
  assert.equal(await (await sw.request('https://bond6.io/reader.js')).text(),'fresh');
  online=false;assert.equal(await (await sw.request('https://bond6.io/reader.js')).text(),'cached');
});
