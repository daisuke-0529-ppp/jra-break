import {rounds} from '../data/minigames/mission01.js?v=0.0.31';
import {MAX_ACTIONS} from './minigame.js?v=0.0.31';
import {normalizeMission} from './mission-progress.js?v=0.0.31';
export const RECORDS_KEY='datou-jra:minigame-records:v1';
const integer=(n,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
export function normalizeRecords(value){
  const out={version:1,games:{}};
  if(value?.version!==1)return out;
  for(const spec of rounds){
    const r=value.games?.[spec.id], max=MAX_ACTIONS*spec.unit;
    if(!r||!integer(r.best,max)||!integer(r.last,max)||r.best<r.last||!integer(r.attempts)||r.attempts===0)continue;
    out.games[spec.id]={best:r.best,last:r.last,attempts:r.attempts};
  }
  return out;
}
export const validRecords=v=>v!==null&&typeof v==='object'&&v.version===1&&v.games!==null&&typeof v.games==='object'&&!Array.isArray(v.games);
export function recordScore(records,id,actions){
  const spec=rounds.find(r=>r.id===id);
  if(!spec||!integer(actions,MAX_ACTIONS))return null;
  const clean=normalizeRecords(records), prev=clean.games[id], score=actions*spec.unit;
  const newBest=!prev||score>prev.best;
  clean.games[id]={best:Math.max(prev?.best??0,score),last:score,attempts:Math.min(Number.MAX_SAFE_INTEGER,(prev?.attempts??0)+1)};
  return {records:clean,score,newBest,best:clean.games[id].best,attempts:clean.games[id].attempts};
}
// 旧版に残っている本編・再挑戦の結果だけを初回移行。失われた過去記録は推測しない。
export function seedRecords(story){
  let records=normalizeRecords(null);
  for(const mission of [story?.mission,story?.replay])for(const result of normalizeMission(mission).results){
    records=recordScore(records,result.id,result.actions).records;
  }
  return records;
}
