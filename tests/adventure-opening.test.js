import test from 'node:test';import assert from 'node:assert/strict';
import {prologue} from '../src/data/scenarios/prologue.js';
import {scenes} from '../src/data/adventure/chapter01.js';
import {createAdventure,presentation,normalizeAdventure} from '../src/adventure/engine.js';
import {storyView} from '../src/adventure/view.js';
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};};
test('opening reproduces all nine legacy lines in exact original order including line breaks',()=>{
 const lines=['p-loss','p-ledger','p-vow'].flatMap(id=>scenes[id].lines);
 assert.deepEqual(lines,prologue.scenes.map(x=>[x.speaker||'ナレーション',x.text]));assert.equal(lines.length,9);
});
test('restored prologue plays one line at a time and resumes into existing mission 01 menu',()=>{
 const m=memory(),a=createAdventure(m);a.start();const lines=[];let reports=0;
 for(let i=0;i<20&&a.story.node!=='m1-mini';i++){
  const p=presentation(a.story);if(p.kind==='line')lines.push(p.line);else reports++;
  assert.ok(a.advance());assert.deepEqual(createAdventure(m).story,a.story);
 }
 assert.equal(a.story.node,'m1-mini');assert.equal(reports,1);assert.deepEqual(lines.slice(0,9),prologue.scenes.map(x=>[x.speaker||'ナレーション',x.text]));assert.match(storyView(a.story,{games:{}},false),/ミニゲーム/);
});
test('existing opening history and later saves remain valid after dialogue replacement',()=>{
 const a=createAdventure(memory());a.start();for(const node of ['p-loss','p-ledger','p-vow','m1-plan','m1-mini','m1-result','m1-idea','m2-pref']){assert.equal(a.story.node,node);assert.ok(normalizeAdventure({...a.story,step:0}));if(node!=='m2-pref')assert.ok(a.act({type:'next'}));}
});
