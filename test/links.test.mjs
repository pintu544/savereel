import {parseLink,shareText,dedupe} from '../lib/links.mjs'; import test from 'node:test'; import assert from 'node:assert';
test('x post',()=>{const r=parseLink('https://x.com/AnuragKuma47439/status/2138190396576477557?s=19');assert.equal(r.ok,true);assert.equal(r.author,'AnuragKuma47439')});
test('ig reel',()=>{assert.equal(parseLink('https://www.instagram.com/reel/ABC123/').type,'reel')});
test('threads',()=>{assert.equal(parseLink('https://www.threads.net/@i_am_pintusharma/post/XYZ').platform,'Threads')});
test('reject other',()=>{assert.equal(parseLink('https://youtube.com/watch?v=1').ok,false)});
test('reject junk',()=>{assert.equal(parseLink('hello').ok,false)});
test('share+dedupe',()=>{assert.match(shareText({platform:'X',type:'post',url:'u'}),/SaveReel/);assert.equal(dedupe([{url:'a'},{url:'a'}]).length,1)});
test('ig user reel + mobile',()=>{assert.equal(parseLink('https://instagram.com/user/reel/ABC/').author,'user');assert.equal(parseLink('https://m.instagram.com/reel/ABC/').type,'reel')});
test('reserved rejected',()=>{assert.equal(parseLink('https://x.com/home').ok,false);assert.equal(parseLink('https://instagram.com/explore/').ok,false);assert.equal(parseLink('https://threads.net/post/XYZ').ok,false)});
