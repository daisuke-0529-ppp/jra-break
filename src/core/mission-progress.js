import {rounds} from '../data/minigames/mission01.js?v=0.0.12';
import {MAX_ACTIONS} from './minigame.js?v=0.0.12';
export function normalizeMission(value) {
  if (!value || typeof value !== 'object' || !Array.isArray(value.results)) return {results:[]};
  // 旧版の3ゲームセーブは先頭2件のみ引き継ぐ。
  const results=[];
  for (const [i,r] of value.results.slice(0,rounds.length).entries()) {
    const spec=rounds[i];
    if (!r || r.id!==spec.id || !Number.isSafeInteger(r.actions) || r.actions<0 || r.actions>MAX_ACTIONS) break;
    results.push({id:spec.id,actions:r.actions,score:r.actions*spec.unit});
  }
  return {results};
}
export function appendResult(mission,id,actions) {
  const clean=normalizeMission(mission);
  const spec=rounds[clean.results.length];
  if (!spec || spec.id!==id || !Number.isSafeInteger(actions) || actions<0 || actions>MAX_ACTIONS) return null;
  return {results:[...clean.results,{id,actions,score:actions*spec.unit}]};
}
export const missionTotal = mission => normalizeMission(mission).results.reduce((sum,r)=>sum+r.score,0);
