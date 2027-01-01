import assert from 'node:assert/strict';
import test from 'node:test';
import { reviewedLots, unpackLot } from '../public/towers/street.js';
import { readFile } from 'node:fs/promises';
import { KEEP_GOING, NEW, NIGHT_SHIFT, PREFIX, RESET, announcement, bytes, calendar, decode, door, encode,
  readAnnouncement, standard, stationCode, stationDraft, stationLight, tokenLink } from '../public/towers/model.js';
import { blocks, byId, collections, gap, nearby, office, places, radio } from '../public/towers/places.js';
import { readLight, readPlace } from '../public/towers/read.js';
import { harbor } from '../src/lib/tower-data.mjs';
import { validateShow } from '../public/sparrow-stations/protocol.js';

const show = a => ({...a, created:1798517760000,slot:null,reference:null});
const raw = a => '1.'+Buffer.from(JSON.stringify(a)).toString('base64url');

test('the pass-it-on walk plays the caption of a real Block and fits a single Magpie bulletin', async () => {
  const work=JSON.parse(await readFile(new URL('../src/content/blocks/0306.json',import.meta.url),'utf8'));
  assert.equal(work.title,'keep going');
  assert.equal(work.meta.source,'tzkt');
  assert.equal(KEEP_GOING.call,work.dek);
  assert.equal(KEEP_GOING.link,door(work.id));
  assert.deepEqual(KEEP_GOING.plots,['d727996','a8','d589408','d692102',office]);
  const draft=stationDraft(encode(KEEP_GOING));
  validateShow(show(draft));
  assert.deepEqual(readAnnouncement(show(draft)).card,KEEP_GOING);
});

test('86 historical works retain token IDs, separate receipts, the gap, both 42s and real grid distances', () => {
  assert.equal(harbor.total,86);
  assert.equal(harbor.connections.references.length,5);
  assert.equal(harbor.connections.observations,'/status/#contracts');
  assert.deepEqual(harbor.connections.references.filter(r=>r.paused===false).map(r=>r.key),
    ['profile_objects','seal_soulbound','seal_soulbound_v2']);
  assert.deepEqual(harbor.connections.references.filter(r=>r.paused===null).map(r=>r.key),['visit_nouns','coffee_mugs']);
  for (const {address,url} of harbor.connections.references) {
    assert.match(address,/^KT1[1-9A-HJ-NP-Za-km-z]{33}$/);
    assert.equal(url,'https://tzkt.io/'+address);
  }
  assert.doesNotMatch(JSON.stringify(harbor),/signerKeyFile|_mainnet_notes|\/Users\//);
  assert.equal(byId.size,86);
  assert.equal(places.filter(p=>p.side==='d').length,51);
  assert.equal(places.filter(p=>p.side==='t').length,35);
  assert.equal(new Set(places.map(p=>p.original)).size,86);
  assert.equal(new Set(places.map(p=>p.market)).size,86);
  assert.equal(new Set(places.map(p=>p.image)).size,86);
  for(const p of places) {
    const info = collections[p.side], d=p.side==='d';
    assert.match(p.image,/^https:\/\/officenoun\.xyz\/(dream-street|turf)\/art\/\d+\.webp$/);
    assert.ok(p.market.endsWith('/'+info.contract+'/'+p.token));
    assert.match(p.receipt,d?/^https:\/\/tzkt.io\/o[1-9A-HJ-NP-Za-km-z]{50}$/:/^https:\/\/etherscan.io\/tx\/0x[a-f0-9]{64}$/);
    assert.equal(p.id,p.side+p.token);
    assert.ok(nearby(p.id).every(n=>n.side===p.side && n.id!==p.id));
  }
  assert.equal(places.some(p=>p.token===gap.token),false);
  assert.deepEqual(nearby(radio).map(p=>p.location),['No. 34','No. 37']);
  assert.deepEqual(places.filter(p=>p.location.startsWith('No. 42')).map(p=>p.token),['773275','775737']);
  assert.equal(blocks(byId.get(office),byId.get('t3912')),3);
  assert.equal(blocks(byId.get(office),byId.get('t4130')),38);
  assert.equal(blocks(byId.get(office),byId.get(radio)),null);
  assert.equal(readPlace(byId.get(office)).nearby[0],'turf/3912');
  assert.equal(harbor.mh.call,'42031');
  assert.deepEqual(standard('MH').plots,[]);
});

test('postcard is deterministic UTF-8 data and permits only the listed fields', () => {
  const card={...NEW,name:'灯台 ⚓', message:'こんにちは • Do you hear it?',link:'https://example.test/notes',meet:30000001};
  const payload=encode({...card,auth:'never',wallet:'never',owner:'never'});
  assert.deepEqual(decode(payload),card);
  assert.match(payload,/^1\.[A-Za-z0-9_-]+$/);
  assert.equal(encode(decode(payload)),payload);
  const draft=stationDraft(payload);
  assert.ok(bytes(draft.note)<=640);
  validateShow(show(draft));
  assert.deepEqual(readAnnouncement(show(draft)),{payload,card});
  assert.equal(readAnnouncement(show({...draft,title:'faked'})),null);
  assert.equal(readAnnouncement(show({...draft,note:'Another caption '+PREFIX+payload})),null);
  assert.equal(readAnnouncement(show({...draft,source:'office'})),null);
  assert.equal(readAnnouncement({...show(draft),slot:{}}),null);
  const long=encode({...NEW,link:'https://example.test/'+('x'.repeat(680))});
  assert.ok(decode(long).link);
  assert.throws(()=>stationDraft(long),/640/);
});

test('rejects noncanonical payloads, controls, invalid fields and hidden destinations', () => {
  const good=encode(NEW);
  for(const payload of [good+'=',good+'!',good+'#x',good+'%20',good+'\n','1.____','2.'+good.slice(2),'1.'+'A'.repeat(4000),
    raw({}),raw([...Object.values(NEW),'outside']),raw(['missing']),raw([null]),raw({...NEW})]) assert.throws(()=>decode(payload));
  for(const bad of [{name:'  '},{name:'\u202Esafe'},{message:'x\u0000y'},{message:'\udccc'},{name:'a'.repeat(37)},
    {flag:'___'},{flag:0},{call:'123'},{call:'00000'},{lamp:-1},{lamp:'0'},{design:4},{meet:'1'},{meet:Infinity},
    {plots:[radio,radio]},{plots:places.slice(0,6).map(p=>p.id)},{plots:['d756917']},{plots:['t<bad>']},
    {link:'javascript:alert(1)'},{link:'https://some.test@other.test'},{link:'http://example.test'},{link:'https://localhost:8888'},
    {link:'https://127.1/'},{link:'data:text/plain,no'},{link:'//example.test/'},{link:'https://example.test\\@other.test/'}]) {
    assert.throws(()=>encode({...NEW,...bad}),JSON.stringify(bad));
  }
  assert.equal(stationCode('desk5'),'DESK5');
  for(const c of [null,'A/B','@a','á','a#b','a'.repeat(17)])assert.equal(stationCode(c),null);
});

test('links are data only and decimal IDs keep their precision across chains', () => {
  assert.equal(door('#300'),'https://pointcast.xyz/b/0300/');
  assert.equal(door('station/mh'),'https://pointcast.xyz/towers/#station=MH');
  assert.equal(door('pc://station/sun1'),'https://pointcast.xyz/towers/#station=SUN1');
  assert.throws(()=>door('station/mh/extra'));
  const tezos=collections.d.contract, eth=collections.t.contract;
  assert.equal(door(tezos+'/759768'),byId.get(radio).market);
  assert.equal(door(eth+'/1782'),byId.get(office).market);
  const big=(2n**256n-1n).toString();
  assert.equal(tokenLink('base',eth,big),'https://opensea.io/item/base/'+eth+'/'+big);
  assert.throws(()=>tokenLink('ethereum',eth,(2n**256n).toString()));
  assert.throws(()=>tokenLink('bad',tezos,'5'));
  assert.throws(()=>tokenLink('tezos',tezos,'01'));
  assert.throws(()=>tokenLink('tezos','KT1no','1'));
});

test('the last exact design or reset wins even outside the latest 24 shows', () => {
  const first=show(announcement(NEW)), second=show(announcement({...NEW,name:'At dusk'}));
  const other=show({title:'Ordinary show',note:'Regular bulletin',source:'bulletin'});
  const long=[first,...Array(30).fill(other)];
  assert.equal(stationLight(long).index,0);
  assert.equal(stationLight([...long,second]).card.name,'At dusk');
  assert.ok(stationLight([...long,show(RESET),other]).reset);
  assert.equal(stationLight([...long,second,{...second,note:second.note.slice(0,-1)}]).index,31);
  const result=readLight({code:'TEST',shows:long,posts:['first']});
  assert.deepEqual(result.street,['dream-street/759768','turf/1782']);
  assert.equal(result.last_change,'https://pointcast.xyz/s/TEST/#post-first');
  assert.equal(readLight({code:'TEST',shows:[first,show(RESET)],posts:['first','reset']}).source,'standard light');
});

test('open-house reminders agree in UTC, use 30 minutes and fold without splitting Unicode', () => {
  const time=Date.UTC(2027,10,7,8,45);
  const card={...NEW,meet:time/60000,name:'Sea, sky; café \\ 🌙'+'灯'.repeat(15)};
  const result=calendar(card,time);
  assert.ok(result.split('\r\n').every(line=>bytes(line)<=75));
  assert.match(result,/DTSTART:20271107T084500Z\r\nDTEND:20271107T091500Z/);
  const unfolded=result.replace(/\r\n /g,'');
  assert.ok(unfolded.includes('Sea\\, sky\\; café \\\\ 🌙'));
  assert.ok(unfolded.includes('URL:'+PREFIX+encode(card)+'\r\n'));
  assert.doesNotMatch(result,/ATTENDEE|ORGANIZER|METHOD:REQUEST/);
  assert.throws(()=>calendar(NEW));
  assert.throws(()=>calendar(card,time,'#injected'));
  assert.match(calendar(card,time,'LIGHT8'),/URL:https:\/\/pointcast.xyz\/towers\/#station=LIGHT8/);
});

test('the sample walk fits a show and references a public street number without claiming a drawing', () => {
  const packed = encode(NIGHT_SHIFT);
  assert.deepEqual(decode(packed),NIGHT_SHIFT);
  assert.equal(harbor.example.signed,false);
  assert.equal(harbor.publicStreet.list,'https://officenoun.xyz/lot/street.json');
  const shows = [show(stationDraft(packed))];
  const preview = readLight({code:'SHIFT',shows,posts:['post']});
  assert.deepEqual(preview.street,['dream-street/759768','lot/4','turf/1782','turf/3912']);
  for (const bad of ['a0','a01','a-1','a4#5','a10000000','a1/2',['a1'],{}]) {
    assert.throws(()=>encode({...NEW,plots:[bad]}));
  }
});

test('Anybody Street accepts only complete bounded drawings from the public list', () => {
  const solid = 'FF8889-_'; // first row and 8+8+8+4+2+1 repeats
  assert.ok(unpackLot(solid).every(x=>x===1));
  for (const bad of [null,'','A','A8','FAA','A'.repeat(63),'A'.repeat(65),'8','_'.repeat(1025),
    solid+'_',solid+'!',solid+' ','F8F889-_','FF8','EEAA'.repeat(32)]) assert.equal(unpackLot(bad),null);
  assert.throws(()=>reviewedLots({pending:[{no:4,art:solid}]}));
  const b = {no:4,name:'House',by:'Neighbour',art:solid};
  const records=reviewedLots({buildings:[null,{...b,no:-1},{...b,no:'5'},{...b,no:9,art:'x'},
    {...b,no:6,name:'hidden\u202e'},{...b,no:7,by:'x'.repeat(1000)},b,{...b,name:'Changed'}],
    pending:[{...b,no:5}]});
  assert.equal(records.size,1);
  assert.equal(records.get('a4').name,'House');
  assert.equal(records.get('a4').art.length,1024);
});
