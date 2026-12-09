import {newFinale,finaleTurn,finaleNext} from './finale.js?v=0.0.29';
import {newDominance,dominanceTurn} from './dominance.js?v=0.0.29';
import {newReturns,returnsChoice,returnsTurn} from './returns.js?v=0.0.29';
import {newAlliance,allianceTurn} from './alliance.js?v=0.0.29';
import {newEcosystem,ecosystemTurn} from './ecosystem.js?v=0.0.29';
import {newCrisis,crisisTurn} from './crisis.js?v=0.0.29';
import {newArc,arcChoice,arcTurn} from './arc.js?v=0.0.29';
import {newTraining,chooseHorse,trainingTurn} from './training.js?v=0.0.29';
import {newInternational,worldTurn} from './international.js?v=0.0.29';
import {newSeason,seasonTurn} from './season.js?v=0.0.29';
import {newOperations,operationsTurn} from './operations.js?v=0.0.29';
import {newConstruction,buildTurn} from './construction.js?v=0.0.29';
import {newProject,nextIntro,startProject,projectTurn,submitProject} from './project.js?v=0.0.29';
import {RECORDS_KEY,normalizeRecords,validRecords,recordScore,seedRecords} from './minigame-records.js?v=0.0.29';
import {newElection,electionTurn,countVotes} from './election.js?v=0.0.29';
import { rounds } from '../data/minigames/mission01.js?v=0.0.29';
import { appendResult, normalizeMission } from './mission-progress.js?v=0.0.29';
import { initialStory, normalizeStory, advanceStory, finishStory } from './novel.js?v=0.0.29';
import { read, write, COUNTER_KEY, STORY_KEY, SETTINGS_KEY, isCount, isStory, isSettings, newStory } from './save.js?v=0.0.29';
export const replayUnlocked = story => ['mission02','mission03','mission04','mission05','mission06','mission07','mission08','mission09','mission10','mission11','mission12','mission13','mission14','mission15'].includes(story?.route);
export function createState(storage) {
  const counter = read(COUNTER_KEY, isCount, 0, storage);
  const story = read(STORY_KEY, isStory, null, storage);
  const settings = read(SETTINGS_KEY, isSettings, { largeText: false }, storage);
  const cleanStory=normalizeStory(story.value);
  const savedRecords=read(RECORDS_KEY,validRecords,null,storage);
  const records=savedRecords.value?normalizeRecords(savedRecords.value):seedRecords(cleanStory);
  const recordsError=savedRecords.error||(!savedRecords.value&&!write(RECORDS_KEY,records,storage));
  return {
    records, lastMiniResult:null,
    counter: counter.value, story: cleanStory, settings: settings.value,
    errors: { counter: counter.error, story: story.error, settings: settings.error, records:recordsError },
    increment() {
      if (this.counter === Number.MAX_SAFE_INTEGER) return '数字の上限に達しました。';
      this.counter++;
      this.errors.counter = !write(COUNTER_KEY, this.counter, storage);
      return this.errors.counter ? '自動保存できませんでした。ブラウザの設定を確認してください。' : '';
    },
    start() {
      this.story = newStory();
      this.errors.story = !write(STORY_KEY, this.story, storage);
    },
    advanceNovel() {
      if (!this.story || this.story.completed) return;
      this.story = advanceStory(this.story);
      this.errors.story = !write(STORY_KEY, this.story, storage);
    },
    skipNovel() {
      if (!this.story || this.story.completed) return;
      this.story = finishStory(this.story);
      this.errors.story = !write(STORY_KEY, this.story, storage);
    },
    enterMission() {
      if (!this.story?.completed || this.story.scenarioId !== 'prologue') return false;
      this.story = { ...this.story, route: 'mission01' };
      this.errors.story = !write(STORY_KEY, this.story, storage);
      return true;
    },
    saveMiniRecord(id,actions) {
      const result=recordScore(this.records,id,actions);if(!result)return false;
      this.records=result.records;this.lastMiniResult={id,score:result.score,best:result.best,newBest:result.newBest,attempts:result.attempts};
      this.errors.records=!write(RECORDS_KEY,this.records,storage);return true;
    },
    recordRound(id, actions) {
      if (this.story?.route !== 'mission01') return false;
      const mission = appendResult(this.story.mission,id,actions);
      if (!mission) return false;
      this.story = {...this.story, mission};
      this.errors.story = !write(STORY_KEY,this.story,storage);
      return this.saveMiniRecord(id,actions);
    },
    enterAftermath() {
      if (this.story?.route !== 'mission01' || !this.story.completed) return false;
      const mission = normalizeMission(this.story.mission);
      if (mission.results.length === 0) return false;
      this.story = {...initialStory('mission01-after'), mission};
      this.errors.story = !write(STORY_KEY,this.story,storage);
      return true;
    },
    enterMission02() {
      if (this.story?.route !== 'mission01-after' || !this.story.completed || this.story.scenarioId !== 'mission01-after') return false;
      if (normalizeMission(this.story.mission).results.length === 0) return false;
      this.story = {...this.story, route:'mission02'};
      this.errors.story = !write(STORY_KEY,this.story,storage);
      return true;
    },
    retryMission() {
      if (this.story?.route !== 'mission01') return false;
      this.story = {...this.story,mission:{results:[]}};
      this.errors.story = !write(STORY_KEY,this.story,storage);
      return true;
    },
    startElection(prefecture) {
      if(this.story?.route!=='mission02'||this.story.election) return false;
      const election=newElection(prefecture);if(!election)return false;
      this.story={...this.story,election};this.errors.story=!write(STORY_KEY,this.story,storage);return true;
    },
    campaign(id) {
      if(this.story?.route!=='mission02')return false;
      const election=electionTurn(this.story.election,id);if(!election)return false;
      this.story={...this.story,election};this.errors.story=!write(STORY_KEY,this.story,storage);return true;
    },
    countElection() {
      if(this.story?.route!=='mission02')return false;
      const election=countVotes(this.story.election);if(!election)return false;
      this.story={...this.story,election};this.errors.story=!write(STORY_KEY,this.story,storage);return true;
    },
    retryElection() {
      if(this.story?.route!=='mission02'||this.story.election?.status!=='lost')return false;
      const {election,...rest}=this.story;this.story=rest;this.errors.story=!write(STORY_KEY,this.story,storage);return true;
    },
    enterMission03() {
      if(this.story?.route!=='mission02'||this.story.election?.status!=='won')return false;
      this.story={...this.story,route:'mission03',project:newProject()};this.errors.story=!write(STORY_KEY,this.story,storage);return true;
    },
    updateProject(fn) {
      if(this.story?.route!=='mission03')return false;
      const project=fn(this.story.project||newProject());if(!project)return false;
      this.story={...this.story,project};this.errors.story=!write(STORY_KEY,this.story,storage);return true;
    },
    advanceProjectIntro(skip=false){return this.updateProject(p=>nextIntro(p,skip));},
    startProject(){return this.updateProject(startProject);},
    projectAct(id){return this.updateProject(p=>projectTurn(p,id));},
    submitProject(){return this.updateProject(submitProject);},
    retryProject(){return this.updateProject(p=>p.phase==='rejected'?startProject(nextIntro(newProject(),true)):null);},
    enterMission04(){if(this.story?.route!=='mission03'||this.story.project?.phase!=='approved')return false;this.story={...this.story,route:'mission04',construction:newConstruction()};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    buildAct(id){if(this.story?.route!=='mission04')return false;const construction=buildTurn(this.story.construction||newConstruction(),id);if(!construction)return false;this.story={...this.story,construction};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryConstruction(){if(this.story?.route!=='mission04'||this.story.construction?.phase==='complete')return false;this.story={...this.story,construction:newConstruction()};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission05(){if(this.story?.route!=='mission04'||this.story.construction?.phase!=='complete')return false;this.story={...this.story,route:'mission05',operations:newOperations(this.story.construction)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    operationsAct(id){if(this.story?.route!=='mission05')return false;const operations=operationsTurn(this.story.operations||newOperations(this.story.construction),this.story.construction,id);if(!operations)return false;this.story={...this.story,operations};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryOperations(){if(this.story?.route!=='mission05'||this.story.operations?.phase==='complete')return false;this.story={...this.story,operations:newOperations(this.story.construction)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission06(){if(this.story?.route!=='mission05'||this.story.operations?.phase!=='complete')return false;this.story={...this.story,route:'mission06',season:newSeason(this.story.construction,this.story.operations)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    seasonAct(id){if(this.story?.route!=='mission06')return false;const season=seasonTurn(this.story.season||newSeason(this.story.construction,this.story.operations),this.story.construction,id);if(!season)return false;this.story={...this.story,season};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retrySeason(){if(this.story?.route!=='mission06'||this.story.season?.phase==='complete')return false;this.story={...this.story,season:newSeason(this.story.construction,this.story.operations)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission07(){if(this.story?.route!=='mission06'||this.story.season?.phase!=='complete')return false;this.story={...this.story,route:'mission07',international:newInternational(this.story.construction,this.story.season)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    worldAct(id){if(this.story?.route!=='mission07')return false;const international=worldTurn(this.story.international||newInternational(this.story.construction,this.story.season),this.story.construction,id);if(!international)return false;this.story={...this.story,international};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryInternational(){if(this.story?.route!=='mission07'||this.story.international?.phase==='complete')return false;this.story={...this.story,international:newInternational(this.story.construction,this.story.season)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission08(){if(this.story?.route!=='mission07'||this.story.international?.phase!=='complete')return false;this.story={...this.story,route:'mission08',training:newTraining(this.story.construction,this.story.international)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    chooseTrainingHorse(id,name){if(this.story?.route!=='mission08')return false;const training=chooseHorse(this.story.training,id,name);if(!training)return false;this.story={...this.story,training};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    trainingAct(id){if(this.story?.route!=='mission08')return false;const training=trainingTurn(this.story.training,this.story.construction,id);if(!training)return false;this.story={...this.story,training};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryTraining(){if(this.story?.route!=='mission08'||this.story.training?.phase==='complete')return false;this.story={...this.story,training:newTraining(this.story.construction,this.story.international)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission09(){if(this.story?.route!=='mission08'||this.story.training?.phase!=='complete')return false;this.story={...this.story,route:'mission09',arc:newArc(this.story.training)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    arcChoose(type,id){if(this.story?.route!=='mission09')return false;const arc=arcChoice(this.story.arc,type,id);if(!arc)return false;this.story={...this.story,arc};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    arcAct(id){if(this.story?.route!=='mission09')return false;const arc=arcTurn(this.story.arc,this.story.construction,this.story.training,id);if(!arc)return false;this.story={...this.story,arc};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryArc(){if(this.story?.route!=='mission09'||this.story.arc?.phase==='complete')return false;this.story={...this.story,arc:newArc(this.story.training)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission10(){if(this.story?.route!=='mission09'||this.story.arc?.phase!=='complete')return false;this.story={...this.story,route:'mission10',crisis:newCrisis(this.story.construction,this.story.arc)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    crisisAct(id){if(this.story?.route!=='mission10')return false;const crisis=crisisTurn(this.story.crisis||newCrisis(this.story.construction,this.story.arc),this.story.construction,id);if(!crisis)return false;this.story={...this.story,crisis};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryCrisis(){if(this.story?.route!=='mission10'||this.story.crisis?.phase==='complete')return false;this.story={...this.story,crisis:newCrisis(this.story.construction,this.story.arc)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission11(){if(this.story?.route!=='mission10'||this.story.crisis?.phase!=='complete')return false;this.story={...this.story,route:'mission11',ecosystem:newEcosystem(this.story.construction,this.story.crisis)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    ecosystemAct(id){if(this.story?.route!=='mission11')return false;const ecosystem=ecosystemTurn(this.story.ecosystem,this.story.construction,id);if(!ecosystem)return false;this.story={...this.story,ecosystem};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryEcosystem(){if(this.story?.route!=='mission11'||this.story.ecosystem?.phase==='complete')return false;this.story={...this.story,ecosystem:newEcosystem(this.story.construction,this.story.crisis)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission12(){if(this.story?.route!=='mission11'||this.story.ecosystem?.phase!=='complete')return false;this.story={...this.story,route:'mission12',alliance:newAlliance(this.story.construction,this.story.ecosystem)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    allianceAct(id){if(this.story?.route!=='mission12')return false;const alliance=allianceTurn(this.story.alliance,this.story.construction,id);if(!alliance)return false;this.story={...this.story,alliance};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryAlliance(){if(this.story?.route!=='mission12'||this.story.alliance?.phase==='complete')return false;this.story={...this.story,alliance:newAlliance(this.story.construction,this.story.ecosystem)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission13(){if(this.story?.route!=='mission12'||this.story.alliance?.phase!=='complete')return false;this.story={...this.story,route:'mission13',returns:newReturns(this.story.construction,this.story.alliance)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    returnsChoose(key,value){if(this.story?.route!=='mission13')return false;const r=returnsChoice(this.story.returns,key,value);if(!r)return false;this.story={...this.story,returns:r};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    returnsAct(id){if(this.story?.route!=='mission13')return false;const r=returnsTurn(this.story.returns,this.story.construction,this.story.alliance,id);if(!r)return false;this.story={...this.story,returns:r};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryReturns(){if(this.story?.route!=='mission13'||this.story.returns?.phase==='complete')return false;this.story={...this.story,returns:newReturns(this.story.construction,this.story.alliance)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission14(){if(this.story?.route!=='mission13'||this.story.returns?.phase!=='complete')return false;this.story={...this.story,route:'mission14',dominance:newDominance(this.story)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    dominanceAct(id){if(this.story?.route!=='mission14')return false;const dominance=dominanceTurn(this.story.dominance,id);if(!dominance)return false;this.story={...this.story,dominance};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryDominance(){if(this.story?.route!=='mission14'||this.story.dominance?.phase==='complete')return false;this.story={...this.story,dominance:newDominance(this.story)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    enterMission15(){if(this.story?.route!=='mission14'||this.story.dominance?.phase!=='complete')return false;this.story={...this.story,route:'mission15',finale:newFinale(this.story.dominance)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    finaleAct(id){if(this.story?.route!=='mission15')return false;const finale=finaleTurn(this.story.finale,id);if(!finale)return false;this.story={...this.story,finale};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    retryFinale(){if(this.story?.route!=='mission15'||this.story.finale?.phase==='complete')return false;this.story={...this.story,finale:newFinale(this.story.dominance)};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    nextEnding(){if(this.story?.route!=='mission15')return false;const finale=finaleNext(this.story.finale);if(!finale)return false;this.story={...this.story,finale};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    replayEnding(){if(this.story?.route!=='mission15'||this.story.finale?.phase!=='complete')return false;this.story={...this.story,finale:{...this.story.finale,ending:0}};this.errors.story=!write(STORY_KEY,this.story,storage);return true;},
    recordReplay(id,actions) {
      if(!replayUnlocked(this.story))return false;
      const replay=appendResult(this.story.replay,id,actions);if(!replay)return false;
      const replayTotal=Math.min(Number.MAX_SAFE_INTEGER,(this.story.replayTotal||0)+actions*rounds.find(r=>r.id===id).unit);
      this.story={...this.story,replay,replayTotal};this.errors.story=!write(STORY_KEY,this.story,storage);return this.saveMiniRecord(id,actions);
    },
    retryReplay() {
      if(!replayUnlocked(this.story)||normalizeMission(this.story.replay).results.length!==rounds.length)return false;
      this.story={...this.story,replay:{results:[]}};this.errors.story=!write(STORY_KEY,this.story,storage);return true;
    },
    setLargeText(value) {
      this.settings = { largeText: value };
      this.errors.settings = !write(SETTINGS_KEY, this.settings, storage);
    }
  };
}
