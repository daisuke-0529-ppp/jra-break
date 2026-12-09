import assert from 'node:assert/strict';
import {newConstruction,buildTurn} from '../src/core/construction.js';
import {newOperations,operationsTurn} from '../src/core/operations.js';
import {newSeason,seasonCan,seasonTurn,seasonEstimate,seasonTotals,normalizeSeason,gradeReady} from '../src/core/season.js';
import {PLANS,GRADE,SEASON_ACTIONS,LIMIT} from '../src/data/operations/season.js';
import {commandEffect} from '../src/components/effects.js';
import {createState} from '../src/core/state.js';
import {completedMissions} from '../src/data/story/chapters.js';
import {mission06Page} from '../src/chapters/chapter02/mission06/page.js';
import {mission07Page} from '../src/chapters/chapter02/mission07/page.js';
const buildIds=['fund','hill','survey','turf','drain','design','earth','track','stand','stable','inspect','launch'];
const b=buildIds.reduce((x,id)=>buildTurn(x,id),newConstruction());
const opsIds=['visit-jra','visit-jra','demo-track','safety','proposal','promote','agreement','festival'];
const o=opsIds.reduce((x,id)=>operationsTurn(x,b,id),newOperations(b));
const step=(s,id)=>{const n=seasonTurn(s,b,id);assert.ok(n,id);return n;};
const winning=s=>{s=step(s,'sponsor-local');for(let i=0;i<6;i++){if(seasonCan(s,'upkeep'))s=step(s,'upkeep');if(seasonCan(s,'advertise'))s=step(s,'advertise');if(seasonCan(s,'sponsor-national'))s=step(s,'sponsor-national');s=step(s,'regular-standard');}return s;};
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};};
function ready(storage){const s=createState(storage);s.start();s.skipNovel();s.enterMission();s.recordRound('tea',50);s.enterAftermath();s.skipNovel();s.enterMission02();s.startElection('兵庫県');for(const id of ['sns','sns','sns','debate','policy','rest','debate','policy','rest','policy','debate','visit'])s.campaign(id);s.countElection();s.enterMission03();s.advanceProjectIntro(true);s.startProject();for(const id of ['fans','fans','fans','fans','study','study','town','town','report'])s.projectAct(id);s.submitProject();s.enterMission04();for(const id of buildIds)assert.ok(s.buildAct(id),id);s.enterMission05();for(const id of opsIds)assert.ok(s.operationsAct(id),id);assert.ok(s.enterMission06());return s;}
import {newInternational,worldCan,worldTurn,worldEstimate,regularEstimate,worldReady,normalizeInternational} from '../src/core/international.js';
import {ACTIONS,PRIZES,LIMIT as WORLD_LIMIT} from '../src/data/operations/international.js';
import {mission08Page} from '../src/chapters/chapter02/mission08/page.js';
import {currentRoute} from '../src/core/router.js';
const season=step(step(winning(newSeason(b,o)),'grade-approval'),GRADE.id);
const commands=['world-sponsor','world-talk','world-safety','world-turf','world-media','invite-europe','invite-asia','invite-america','world-regular','world-talk'];
const play=(g,id)=>{const n=worldTurn(g,b,id);assert.ok(n,id);return n;};
const prepare=g=>commands.reduce(play,g);
function atSeven(storage){const s=ready(storage);for(const id of season.history)assert.ok(s.seasonAct(id),id);assert.ok(s.enterMission07());return s;}

import {newTraining,chooseHorse,trainingTurn,trainingCan,trainingReady,trialEstimate,normalizeTraining} from '../src/core/training.js';
import {HORSES,ACTIONS as TRAIN_ACTIONS,TARGET,LIMIT as TRAIN_LIMIT} from '../src/data/training/horse.js';
const g=play(play(prepare(newInternational(b,season)),'world-approval'),'world-race');
const atEight=storage=>{const s=atSeven(storage);for(const id of g.history)assert.ok(s.worldAct(id),id);assert.ok(s.enterMission08());return s;};
function train(t,facility=b){const a=TRAIN_ACTIONS;while(!Object.entries(TARGET).every(([k,v])=>(k==='research'?t.research:t.stats[k])>=v)){const k=Object.keys(TARGET).find(k=>(k==='research'?t.research:t.stats[k])<TARGET[k]);const id={speed:'train-speed',stamina:'train-endurance',power:'train-power',spirit:'train-mind',soft:'train-soft',research:'train-research'}[k];const cmd=t.fatigue>45?'train-rest':id;const n=trainingTurn(t,facility,cmd);assert.ok(n,cmd+' '+JSON.stringify(t));t=n;}while(t.fatigue>0)t=trainingTurn(t,facility,'train-rest');t=trainingTurn(t,facility,'train-trial');assert.equal(t.trials.at(-1).rank,1);assert.ok(trainingReady(t));return t;}

export {b, g, memory, train};
export function atNine(storage=memory(),id='power',name='逆襲の星') {const s=atEight(storage);assert.ok(s.chooseTrainingHorse(id,name));const t=train(s.story.training);for(const cmd of t.history)assert.ok(s.trainingAct(cmd),cmd);assert.ok(s.trainingAct('train-qualify'));assert.ok(s.enterMission09());return s;}
