import {RECORDS_KEY,normalizeRecords,validRecords,recordScore,seedRecords} from './minigame-records.js?v=0.0.15';
import {newElection,electionTurn,countVotes} from './election.js?v=0.0.15';
import { rounds } from '../data/minigames/mission01.js?v=0.0.15';
import { appendResult, normalizeMission } from './mission-progress.js?v=0.0.15';
import { initialStory, normalizeStory, advanceStory, finishStory } from './novel.js?v=0.0.15';
import { read, write, COUNTER_KEY, STORY_KEY, SETTINGS_KEY, isCount, isStory, isSettings, newStory } from './save.js?v=0.0.15';
export const replayUnlocked = story => ['mission02','mission03'].includes(story?.route);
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
      this.story={...this.story,route:'mission03'};this.errors.story=!write(STORY_KEY,this.story,storage);return true;
    },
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
