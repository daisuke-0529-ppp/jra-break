import {newFinale,normalizeFinale} from './finale.js?v=0.0.33';
import {newDominance,normalizeDominance} from './dominance.js?v=0.0.33';
import {newReturns,normalizeReturns} from './returns.js?v=0.0.33';
import {newAlliance,normalizeAlliance} from './alliance.js?v=0.0.33';
import {newEcosystem,normalizeEcosystem} from './ecosystem.js?v=0.0.33';
import {newCrisis,normalizeCrisis} from './crisis.js?v=0.0.33';
import {newArc,normalizeArc} from './arc.js?v=0.0.33';
import {newTraining,normalizeTraining} from './training.js?v=0.0.33';
import {newInternational,normalizeInternational} from './international.js?v=0.0.33';
import {newSeason,normalizeSeason} from './season.js?v=0.0.33';
import {newOperations,normalizeOperations} from './operations.js?v=0.0.33';
import {newConstruction,normalizeConstruction} from './construction.js?v=0.0.33';
import {normalizeProject,newProject} from './project.js?v=0.0.33';
import {normalizeElection} from './election.js?v=0.0.33';
import { rounds } from '../data/minigames/mission01.js?v=0.0.33';
import { normalizeMission, missionTotal } from './mission-progress.js?v=0.0.33';
// DOMやlocalStorageに依存しないノベル進行処理。
import { getScenario } from '../data/scenarios/index.js?v=0.0.33';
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
  const project = value.project===undefined ? newProject() : normalizeProject(value.project);
  const mission04Route = aftermath && value.completed && value.route === 'mission04' && election?.status === 'won' && project?.phase==='approved';
  const construction=value.construction===undefined?newConstruction():normalizeConstruction(value.construction);
  const mission05Route=aftermath && value.completed && ['mission05','mission06','mission07','mission08','mission09','mission10','mission11','mission12','mission13','mission14','mission15'].includes(value.route) && election?.status==='won' && project?.phase==='approved' && construction?.phase==='complete';
  const operations=mission05Route?(value.operations===undefined?newOperations(construction):normalizeOperations(value.operations,construction)):null;
  if(mission05Route&&(!operations||(value.route!=='mission05'&&operations.phase!=='complete')))return null;
  const seasonRoute=mission05Route&&['mission06','mission07','mission08','mission09','mission10','mission11','mission12','mission13','mission14','mission15'].includes(value.route);
  const season=seasonRoute?(value.season===undefined?newSeason(construction,operations):normalizeSeason(value.season,construction,operations)):null;
  if(seasonRoute&&(!season||(value.route!=='mission06'&&season.phase!=='complete')))return null;
  const internationalRoute=seasonRoute&&['mission07','mission08','mission09','mission10','mission11','mission12','mission13','mission14','mission15'].includes(value.route);
  const international=internationalRoute?(value.international===undefined?newInternational(construction,season):normalizeInternational(value.international,construction,season)):null;
  if(internationalRoute&&(!international||(value.route!=='mission07'&&international.phase!=='complete')))return null;
  const trainingRoute=internationalRoute&&['mission08','mission09','mission10','mission11','mission12','mission13','mission14','mission15'].includes(value.route);
  const training=trainingRoute?(value.training===undefined?newTraining(construction,international):normalizeTraining(value.training,construction,international)):null;
  if(trainingRoute&&(!training||(value.route!=='mission08'&&training.phase!=='complete')))return null;
  const arcRoute=trainingRoute&&['mission09','mission10','mission11','mission12','mission13','mission14','mission15'].includes(value.route);
  const arc=arcRoute?(value.arc===undefined?newArc(training):normalizeArc(value.arc,construction,training)):null;
  if(arcRoute&&(!arc||(value.route!=='mission09'&&arc.phase!=='complete')))return null;
  const crisisRoute=arcRoute&&['mission10','mission11','mission12','mission13','mission14','mission15'].includes(value.route);
  const crisis=crisisRoute?(value.crisis===undefined?newCrisis(construction,arc):normalizeCrisis(value.crisis,construction,arc)):null;
  if(crisisRoute&&(!crisis||(value.route!=='mission10'&&crisis.phase!=='complete')))return null;
  const ecosystemRoute=crisisRoute&&['mission11','mission12','mission13','mission14','mission15'].includes(value.route);
  const ecosystem=ecosystemRoute?(value.ecosystem===undefined?newEcosystem(construction,crisis):normalizeEcosystem(value.ecosystem,construction,crisis)):null;
  if(ecosystemRoute&&(!ecosystem||(value.route!=='mission11'&&ecosystem.phase!=='complete')))return null;
  const allianceRoute=ecosystemRoute&&['mission12','mission13','mission14','mission15'].includes(value.route);
  const alliance=allianceRoute?(value.alliance===undefined?newAlliance(construction,ecosystem):normalizeAlliance(value.alliance,construction,ecosystem)):null;
  if(allianceRoute&&(!alliance||(value.route!=='mission12'&&alliance.phase!=='complete')))return null;
  const returnsRoute=allianceRoute&&['mission13','mission14','mission15'].includes(value.route);
  const returns=returnsRoute?(value.returns===undefined?newReturns(construction,alliance):normalizeReturns(value.returns,construction,alliance)):null;
  if(returnsRoute&&(!returns||(value.route!=='mission13'&&returns.phase!=='complete')))return null;
  const dominanceRoute=returnsRoute&&['mission14','mission15'].includes(value.route);
  const dominanceBase={returns,alliance,construction,crisis,arc,international};
  const dominance=dominanceRoute?(value.dominance===undefined?newDominance(dominanceBase):normalizeDominance(value.dominance,dominanceBase)):null;
  if(dominanceRoute&&(!dominance||(value.route==='mission15'&&dominance.phase!=='complete')))return null;
  const finaleRoute=dominanceRoute&&value.route==='mission15';
  const finale=finaleRoute?(value.finale===undefined?newFinale(dominance):normalizeFinale(value.finale,dominance)):null;
  if(finaleRoute&&!finale)return null;
  if (mission04Route && !construction) return null;
  if (mission03Route && !project) return null;
  if (scenario.id==='mission03-intro' || (value.route !== scenario.route && !missionRoute && !nextMissionRoute && !mission03Route && !mission04Route && !mission05Route)) return null;
  const index = scenario.scenes.findIndex(s => s.id === value.sceneId);
  if (index < 0 || (value.completed && index !== scenario.scenes.length - 1)) return null;
  const mission = normalizeMission(value.mission);
  // 0.0.13の再挑戦で旧ミッション記録が上書きされた場合でも、到達済みの本編は維持する。
  if (aftermath && !nextMissionRoute && !mission03Route && !mission04Route && !mission05Route && mission.results.length === 0) return null;
  return { version: 1, route: mission05Route ? value.route : mission04Route ? 'mission04' : mission03Route ? 'mission03' : nextMissionRoute ? 'mission02' : missionRoute ? 'mission01' : scenario.route, scenarioId: scenario.id, sceneId: value.sceneId, completed: value.completed, ...((missionRoute && value.mission) || aftermath ? {mission} : {}), ...((nextMissionRoute || mission03Route || mission04Route || mission05Route) && election ? {election} : {}), ...((mission03Route || mission04Route || mission05Route) ? {project} : {}), ...((mission04Route || mission05Route) ? {construction} : {}), ...(mission05Route ? {operations} : {}), ...(seasonRoute ? {season} : {}), ...(internationalRoute ? {international} : {}), ...(trainingRoute ? {training} : {}), ...(arcRoute ? {arc} : {}), ...(crisisRoute ? {crisis} : {}), ...(ecosystemRoute ? {ecosystem} : {}), ...(allianceRoute ? {alliance} : {}), ...(returnsRoute ? {returns} : {}), ...(dominanceRoute ? {dominance} : {}), ...(finaleRoute ? {finale} : {}), ...(aftermath && value.replay ? {replay:normalizeMission(value.replay), replayTotal:Number.isSafeInteger(value.replayTotal)&&value.replayTotal>=0?value.replayTotal:0} : {}) };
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
