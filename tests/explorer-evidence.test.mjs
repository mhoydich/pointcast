import { test } from 'node:test';
import assert from 'node:assert/strict';
import {safeSourceUrl,sourceDate,evidenceFreshness} from '../src/lib/explorer-evidence.mjs';
test('source links refuse executable, protocol-relative, credentialed or control-character destinations',()=>{
 for(const url of ['javascript:alert(1)','data:text/html,hi','//evil.test','https://u:p@host.test','https://a.test\n']) assert.equal(safeSourceUrl(url),null);
 assert.equal(safeSourceUrl('/weather-atlas.json'),'/weather-atlas.json'); assert.equal(safeSourceUrl('https://weather.gov/documentation/services-web-api'),'https://weather.gov/documentation/services-web-api');
});
test('expiry never becomes current through a build date, and fetch failure remains an independent field',()=>{
 const s={sourceStatus:'current',observedAt:'2026-10-02T00:00:00Z',expiresAt:'2026-10-03T00:00:00Z',fetchStatus:'failure'};
 assert.equal(evidenceFreshness(s,'2026-10-04T00:00:00Z'),'stale'); assert.equal(s.fetchStatus,'failure'); assert.equal(s.observedAt,'2026-10-02T00:00:00Z');
 assert.equal(evidenceFreshness({...s,sourceStatus:'disputed'},'2026-10-04'),'disputed'); assert.equal(evidenceFreshness({...s,observedAt:null},'2026-10-02'),'unknown');
});
test('missing and invalid source dates remain explicitly unknown',()=>{assert.equal(sourceDate(null),'Not recorded');assert.equal(sourceDate('bad'),'Not recorded');assert.equal(sourceDate('2026-10-02'),'2026-10-02');});
