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

test('each original opening line restores its exact classic visual, location and effect',()=>{
 const a=createAdventure(memory());a.start();let count=0;
 while(a.story.node!=='m1-plan'){
  const p=presentation(a.story),html=storyView(a.story,{games:{}},false);
  if(p.kind==='line'){
   const original=prologue.scenes[count++];
   assert.ok(html.includes(`data-visual="${original.visual.type}"`));
   assert.ok(html.includes(`scene-${original.background} visual-${original.visual.type} effect-${original.effect}`));
   assert.ok(html.includes(original.visual.label));assert.ok(html.includes(original.location));
   assert.doesNotMatch(html,/assets\/story\/|adv-avatar/);
   if(original.character)assert.match(html,/assets\/images\/title-hero\.svg/);
  }else{assert.equal(p.kind,'report');assert.match(html,/3,280,000円/);}
  assert.ok(a.advance());
 }
 assert.equal(count,9);assert.match(storyView(a.story,{games:{}},false),/assets\/story\/hero\.webp/);
});
test('classic visuals follow the saved cursor and previous-line action without changing saves',()=>{
 const m=memory(),a=createAdventure(m);a.start();a.advance();a.advance();
 assert.match(storyView(createAdventure(m).story,{games:{}},false),/data-visual="wallet"/);
 assert.ok(a.back());assert.match(storyView(a.story,{games:{}},false),/data-visual="hope"/);
 assert.ok(a.advance());assert.match(storyView(a.story,{games:{}},false),/data-visual="wallet"/);
});
