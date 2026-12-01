import test from 'node:test';
import assert from 'node:assert/strict';
import {growPlant,normalize,exportScore,exportSvg} from '../public/tone-bloom-research/plants/plants-core.mjs';

test('a specimen can be reconstructed exactly from its exported score',()=>{
 const initial=growPlant({seed:871,light:-60,branching:73,age:51});
 assert.deepEqual(growPlant(exportScore(initial).parameters),initial);
 assert.equal(exportSvg(initial),exportSvg(growPlant(exportScore(initial).parameters)));
});
test('scrubbing age preserves already-grown geometry',()=>{
 const young=growPlant({age:18}),old=growPlant({age:64});
 assert.deepEqual(old.segments.filter(s=>s.birth<=18),young.segments);
 assert.deepEqual(old.leaves.filter(s=>s.birth<=18),young.leaves);
});
test('light direction causes a directional response when branches are disabled',()=>{
 const left=growPlant({light:-100,branching:0,age:50}),right=growPlant({light:100,branching:0,age:50});
 assert.ok(left.segments.at(-1).x2<250);
 assert.ok(right.segments.at(-1).x2>370);
 assert.equal(left.branches,1);assert.equal(right.branches,1);
});
test('branching control changes topology without moving the seed',()=>{
 const single=growPlant({branching:0,age:64}),full=growPlant({branching:100,age:64});
 assert.equal(single.branches,1);assert.ok(full.branches>single.branches);assert.ok(full.branches<=48);
 assert.equal(full.segments[0].x1,310);assert.equal(full.segments[0].y1,520);
});
test('zero growth produces no stems, foliage or flowers',()=>{
 const seed=growPlant({age:0});assert.equal(seed.segments.length,0);assert.equal(seed.leaves.length,0);assert.equal(seed.flowers.length,0);assert.equal(seed.height,0);
});
test('hostile or invalid parameters are bounded and all geometry remains finite',()=>{
 assert.deepEqual(normalize({seed:'<script>',light:Infinity,branching:-200,age:9999}),{seed:173,light:35,branching:0,age:64});
 for(const light of [-100,100])for(const seed of [1,999999]){
  const model=growPlant({seed,light,branching:100,age:64});
  for(const segment of model.segments)for(const key of ['x1','y1','x2','y2','depth','birth'])assert.ok(Number.isFinite(segment[key]));
  assert.ok(model.segments.every(s=>s.x2>=38&&s.x2<=582&&s.y2>=75&&s.y2<=525));
 }
});
test('export states its artistic scope and fictional units',()=>{
 const score=exportScore(growPlant());assert.equal(score.kind,'deterministic-art-study');assert.match(score.units.age,/not days/);assert.match(score.limitations.join(' '),/consciousness/);
});
