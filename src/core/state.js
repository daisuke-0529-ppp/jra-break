import { rounds } from '../data/minigames/mission01.js?v=0.0.13';
import { appendResult, normalizeMission } from './mission-progress.js?v=0.0.13';
import { initialStory, normalizeStory, advanceStory, finishStory } from './novel.js?v=0.0.13';
import { read, write, COUNTER_KEY, STORY_KEY, SETTINGS_KEY, isCount, isStory, isSettings, newStory } from './save.js?v=0.0.13';
const missionUnlocked = story => !!story && (
  story.route === 'mission01' || story.route === 'mission01-after' || story.route === 'mission02' ||
  (story.scenarioId === 'prologue' && story.completed)
);
export function createState(storage) {
  const counter = read(COUNTER_KEY, isCount, 0, storage);
  const story = read(STORY_KEY, isStory, null, storage);
  const settings = read(SETTINGS_KEY, isSettings, { largeText: false }, storage);
  return {
    counter: counter.value, story: normalizeStory(story.value), settings: settings.value,
    errors: { counter: counter.error, story: story.error, settings: settings.error },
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
    recordRound(id, actions) {
      if (!missionUnlocked(this.story)) return false;
      const mission = appendResult(this.story.mission,id,actions);
      if (!mission) return false;
      this.story = {...this.story, mission};
      this.errors.story = !write(STORY_KEY,this.story,storage);
      return true;
    },
    enterAftermath() {
      if (this.story?.route !== 'mission01' || !this.story.completed) return false;
      const mission = normalizeMission(this.story.mission);
      if (mission.results.length !== rounds.length) return false;
      this.story = {...initialStory('mission01-after'), mission};
      this.errors.story = !write(STORY_KEY,this.story,storage);
      return true;
    },
    enterMission02() {
      if (this.story?.route !== 'mission01-after' || !this.story.completed || this.story.scenarioId !== 'mission01-after') return false;
      if (normalizeMission(this.story.mission).results.length !== rounds.length) return false;
      this.story = {...this.story, route:'mission02'};
      this.errors.story = !write(STORY_KEY,this.story,storage);
      return true;
    },
    retryMission() {
      if (!missionUnlocked(this.story)) return false;
      this.story = {...this.story,mission:{results:[]}};
      this.errors.story = !write(STORY_KEY,this.story,storage);
      return true;
    },
    setLargeText(value) {
      this.settings = { largeText: value };
      this.errors.settings = !write(SETTINGS_KEY, this.settings, storage);
    }
  };
}
