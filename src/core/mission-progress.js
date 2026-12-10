import {rounds} from '../data/minigames/mission01.js?v=0.0.33';
import {MAX_ACTIONS} from './minigame.js?v=0.0.33';
function resultFor(id,actions){
  const spec=rounds.find(r=>r.id===id);
  return spec&&Number.isSafeInteger(actions)&&actions>=0&&actions<=MAX_ACTIONS?{id,actions,score:actions*spec.unit}:null;
}
export function normalizeMission(value){
  const byId=new Map();
  for(const r of Array.isArray(value?.results)?value.results:[]){
    const clean=resultFor(r?.id,r?.actions);
    if(clean)byId.set(clean.id,clean);
  }
  return {results:rounds.map(r=>byId.get(r.id)).filter(Boolean)};
}
// どちらからでも選べる。各ゲームの直近の結果を保存する。
export function appendResult(mission,id,actions){
  const result=resultFor(id,actions);if(!result)return null;
  return normalizeMission({results:[...normalizeMission(mission).results,result]});
}
export const missionTotal=mission=>normalizeMission(mission).results.reduce((sum,r)=>sum+r.score,0);
