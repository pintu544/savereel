import test from 'node:test'; import assert from 'node:assert';
import {SAMPLES,PLATFORMS,FAQ,RIGHTS} from '../lib/platforms.mjs';
import {parseLink} from '../lib/links.mjs';
test('samples parse ok',()=>{for(const s of SAMPLES){const r=parseLink(s.url);assert.equal(r.ok,true,s.url);assert.equal(r.platform,s.platform)}});
test('platform pages data',()=>{assert.deepEqual(Object.keys(PLATFORMS),['instagram','x','threads']);for(const p of Object.values(PLATFORMS)){assert.ok(p.title&&p.description&&p.h1&&p.kinds.length);assert.equal(parseLink(p.sample.url).ok,true)}});
test('faq and rights',()=>{assert.ok(FAQ.length>=4);for(const f of FAQ)assert.ok(f.q&&f.a);assert.match(RIGHTS,/does not download/)});
