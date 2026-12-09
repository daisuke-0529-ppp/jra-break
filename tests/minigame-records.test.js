import test from 'node:test';
import assert from 'node:assert/strict';
import {createState} from '../src/core/state.js';
import {STORY_KEY} from '../src/core/save.js';
import {recordScore,normalizeRecords} from '../src/core/minigame-records.js';
import {teaColor} from '../src/core/minigame.js';
import {rounds} from '../src/data/minigames/mission01.js';
import {miniGamePage,miniResultPage} from '../src/components/minigame.js';
import {minigamesPage} from '../src/pages/minigames.js';
import {mission01Page} from '../src/chapters/chapter01/mission01/page.js';
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}};
function mission(s){const a=createState(s);a.start();a.skipNovel();a.enterMission();return a;}
function advance(a){assert.equal(a.enterAftermath(),true);a.skipNovel();assert.equal(a.enterMission02(),true);}
test('tea alone completes mission1 and persists across every transition',()=>{const s=memory();let a=mission(s);assert.equal(a.recordRound('tea',50),true);a=createState(s);assert.equal(a.story.mission.results[0].score,150);assert.equal(a.story.mission.results[0].id,'tea');assert.match(mission01Page(a),/ストーリーを進める/);a.enterAftermath();a=createState(s);a.skipNovel();assert.equal(a.enterMission02(),true);assert.equal(createState(s).story.route,'mission02');});
test('repeat only tea, lower scores never erase personal best',()=>{const s=memory();let a=mission(s);a.recordRound('tea',50);assert.equal(a.lastMiniResult.newBest,true);a.recordRound('tea',10);assert.equal(a.lastMiniResult.newBest,false);a=createState(s);assert.deepEqual(a.records.games.tea,{best:150,last:30,attempts:2});assert.equal(a.records.games.pencil,undefined);assert.equal(a.story.mission.results.length,1);a.start();assert.equal(createState(s).records.games.tea.best,150);});
test('replaying freely during election retains original result and election',()=>{const s=memory();let a=mission(s);a.recordRound('pencil',4);advance(a);a.startElection('兵庫県');a.campaign('sns');const {mission:original,election}=a.story;a.recordReplay('tea',50);a.recordReplay('tea',20);a=createState(s);assert.deepEqual(a.story.election,election);assert.deepEqual(a.story.mission,original);assert.equal(a.story.replayTotal,210);assert.deepEqual(a.records.games.tea,{best:150,last:60,attempts:2});assert.match(minigamesPage(a),/150円/);assert.match(minigamesPage(a),/本編に戻る/);});
test('migration retains available legacy best and does not count it twice',()=>{const s=memory();let a=mission(s);a.recordRound('pencil',10);advance(a);a.recordReplay('pencil',3);// emulate missing key via fresh store
const legacy=memory();legacy.setItem(STORY_KEY,JSON.stringify(a.story));a=createState(legacy);assert.deepEqual(a.records.games.pencil,{best:20,last:6,attempts:2});assert.deepEqual(createState(legacy).records,a.records);});
test('zero score is recorded distinctly from unplayed',()=>{const s=memory();let a=mission(s);a.recordRound('tea',0);assert.equal(a.records.games.tea.best,0);assert.equal(a.records.games.tea.attempts,1);assert.equal(a.records.games.pencil,undefined);});
test('malformed scores rejected',()=>{assert.equal(recordScore(normalizeRecords(null),'paper',1),null);assert.equal(recordScore(normalizeRecords(null),'tea',-1),null);assert.equal(recordScore(normalizeRecords(null),'tea',10001),null);});
test('tea color at 100% is translucent and 350% matches deep green reference',()=>{assert.equal(teaColor(0),'rgba(188,229,170,0.150)');assert.equal(teaColor(50),'rgba(2,42,20,1.000)');assert.equal(teaColor(100),'rgba(2,42,20,1.000)');});
test('no alternate scoring button and individual result includes retry/menu',()=>{assert.doesNotMatch(miniGamePage(rounds[0],0),/mini-key|代替操作/);const html=miniResultPage(rounds[1],{newBest:true,score:150,best:150,attempts:1});assert.match(html,/NEW RECORD!/);assert.match(html,/350%/);assert.match(html,/data-game="tea"/);assert.match(html,/mini-list/);});
