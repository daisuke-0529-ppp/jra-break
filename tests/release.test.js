import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {rounds} from '../src/data/minigames/mission01.js';
import {mission01Page} from '../src/chapters/chapter01/mission01/page.js';
const version=JSON.parse(readFileSync('package.json','utf8')).version;
const files=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(`${d}/${e.name}`):[`${d}/${e.name}`]);
test('every runtime module import and entry asset is release-versioned and exists',()=>{
 const html=readFileSync('index.html','utf8');
 const entries=[...html.matchAll(/(?:src|href)="(\.\/src\/[^"?]+)(?:\?v=([^"]+))?"/g)];
 assert.equal(entries.length,5);
 for(const [,path,v] of entries){assert.equal(v,version,path);readFileSync(path);}
 for(const file of files('src').filter(f=>f.endsWith('.js'))){
  for(const [,path,v] of readFileSync(file,'utf8').matchAll(/\bfrom\s*['"](\.{1,2}\/[^'"?]+\.js)(?:\?v=([^'"]+))?['"]/g)){assert.equal(v,version,`${file} ${path}`);readFileSync(resolve(dirname(file),path));}
 }
 assert.match(readFileSync('src/main.js','utf8'),new RegExp(`const VERSION = '${version.replaceAll('.','\\.')}'`));
});
test('mission list always has exactly two rows, including old one-round save',()=>{
 assert.deepEqual(rounds.map(r=>r.id),['pencil','tea']);
 for(const results of [[],[{id:'pencil',actions:0,score:0}],[{id:'pencil',actions:18,score:36},{id:'tea',actions:42,score:126},{id:'paper',actions:99,score:396}]]){
  const html=mission01Page({story:{mission:{results}},errors:{}});
  assert.equal((html.match(/<li>/g)||[]).length,2);
  assert.doesNotMatch(html,/トイレットペーパー|\/\s*3|3ゲーム/);
  if(results.length===1) assert.match(html,/ストーリーを進める/);
  if(results.length===3) assert.match(html,/162円/);
 }
});
