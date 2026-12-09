import {normalizeElection} from './election.js?v=0.0.14';
import { rounds } from '../data/minigames/mission01.js?v=0.0.14';
import { normalizeMission, missionTotal } from './mission-progress.js?v=0.0.14';
// DOMやlocalStorageに依存しないノベル進行処理。
import { getScenario } from '../data/scenarios/index.js?v=0.0.14';
export function initialStory(scenarioId = 'prologue') {
  const scenario = getScenario(scenarioId);
  if (!scenario?.scenes.length) throw new Error('Unknown or empty scenario');
  return { version: 1, route: scenario.route, scenarioId, sceneId: scenario.scenes[0].id, completed: false };
}
export function normalizeStory(value) {
  if (!value || typeof value !== 'object' || value.version !== 1) return null;
  // 0.0.4/0.0.5 の旧セーブは序章の先頭に引き継ぐ。
  if (value.route === 'prologue' && !('scenarioId' in value) && !('sceneId' in value) && !('completed' in value)) return initialStory();
  const scenario = getScenario(value.scenarioId);
  if (!scenario || typeof value.completed !== 'boolean') return null;
  const missionRoute = scenario.id === 'prologue' && value.completed && value.route === 'mission01';
  const aftermath = scenario.id === 'mission01-after';
  const nextMissionRoute = aftermath && value.completed && value.route === 'mission02';
  const election = normalizeElection(value.election);
  const mission03Route = aftermath && value.completed && value.route === 'mission03' && election?.status === 'won';
  if (value.route !== scenario.route && !missionRoute && !nextMissionRoute && !mission03Route) return null;
  const index = scenario.scenes.findIndex(s => s.id === value.sceneId);
  if (index < 0 || (value.completed && index !== scenario.scenes.length - 1)) return null;
  const mission = normalizeMission(value.mission);
  // 0.0.13の再挑戦で旧ミッション記録が上書きされた場合でも、到達済みの本編は維持する。
  if (aftermath && !nextMissionRoute && !mission03Route && mission.results.length !== rounds.length) return null;
  return { version: 1, route: mission03Route ? 'mission03' : nextMissionRoute ? 'mission02' : missionRoute ? 'mission01' : scenario.route, scenarioId: scenario.id, sceneId: value.sceneId, completed: value.completed, ...((missionRoute && value.mission) || aftermath ? {mission} : {}), ...((nextMissionRoute || mission03Route) && election ? {election} : {}), ...(aftermath && value.replay ? {replay:normalizeMission(value.replay), replayTotal:Number.isSafeInteger(value.replayTotal)&&value.replayTotal>=0?value.replayTotal:0} : {}) };
}
export function storyPosition(story) {
  const scenario = getScenario(story.scenarioId);
  const index = scenario.scenes.findIndex(s => s.id === story.sceneId);
  const raw = scenario.scenes[index];
  const format = text => text.replaceAll('{{total}}', missionTotal(story.mission).toLocaleString('ja-JP'));
  const scene = scenario.id === 'mission01-after' ? {...raw, text:format(raw.text), visual:raw.visual ? {...raw.visual,label:format(raw.visual.label)} : undefined} : raw;
  return { scenario, scene, index, total: scenario.scenes.length };
}
export function advanceStory(story) {
  if (story.completed) return story;
  const { scenario, index, total } = storyPosition(story);
  return index + 1 < total ? { ...story, sceneId: scenario.scenes[index + 1].id } : finishStory(story);
}
export function finishStory(story) {
  if (story.completed) return story;
  const { scenario, total } = storyPosition(story);
  return { ...story, sceneId: scenario.scenes[total - 1].id, completed: true };
}
