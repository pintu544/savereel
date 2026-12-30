import {normalizeTags,filterSaved,mergeImport,collectionsOf} from '../lib/collections.mjs';import test from 'node:test';import assert from 'node:assert';
test('tags',()=>assert.deepEqual(normalizeTags('#Fun fun, AI'),['fun','ai']));
test('filter collection+tag',()=>{const l=[{title:'a',url:'1',collection:'Work',tags:['ai']},{title:'b',url:'2'}];assert.equal(filterSaved(l,'ai','Work').length,1);assert.deepEqual(collectionsOf(l),['Inbox','Work'])});
test('import merge dedupe+validate',()=>{const r=mergeImport([{url:'https://x.com/a'}],[{url:'https://x.com/a'},{url:'https://x.com/b',tags:['#X']},{url:'javascript:bad'}]);assert.equal(r.added,1);assert.deepEqual(r.list[0].tags,['x'])});
test('import rejects non-array',()=>assert.throws(()=>mergeImport([],{})));
