import {ACTIONS,GOALS,WEEKS} from '../data/projects/world-racing.js?v=0.0.31';
import {mission03Intro} from '../data/scenarios/mission03-intro.js?v=0.0.31';
export const newProject=()=>({introIndex:0,phase:'intro',week:0,budget:4000,signatures:0,research:0,support:20,history:[]});
export function nextIntro(p,skip=false){if(p?.phase!=='intro')return null;return {...p,introIndex:skip?mission03Intro.scenes.length:Math.min(mission03Intro.scenes.length,p.introIndex+1)};}
export function startProject(p){return p?.phase==='intro'&&p.introIndex===mission03Intro.scenes.length?{...p,phase:'campaign'}:null;}
export const canSubmit=p=>p?.phase==='campaign'&&p.signatures>=GOALS.signatures&&p.research>=GOALS.research&&p.support>=GOALS.support;
export function canProjectAct(p,id){const a=ACTIONS.find(x=>x.id===id);return !!(p?.phase==='campaign'&&p.week<WEEKS&&a&&p.budget>=a.cost&&p.research>=(a.minResearch||0));}
export function projectTurn(p,id){if(!canProjectAct(p,id))return null;const a=ACTIONS.find(x=>x.id===id);return {...p,week:p.week+1,budget:p.budget-a.cost,signatures:p.signatures+a.signatures,research:Math.min(100,p.research+a.research),support:Math.min(100,p.support+a.support),history:[...p.history,id]};}
export function submitProject(p){if(p?.phase!=='campaign'||(!canSubmit(p)&&p.week<WEEKS))return null;return {...p,phase:canSubmit(p)?'approved':'rejected'};}
export function normalizeProject(raw){if(!raw||!Number.isInteger(raw.introIndex)||raw.introIndex<0||raw.introIndex>mission03Intro.scenes.length||!Array.isArray(raw.history)||raw.history.length>WEEKS)return null;let p={...newProject(),introIndex:raw.introIndex};if(raw.phase==='intro')return raw.history.length===0?p:null;p=startProject(p);if(!p)return null;for(const id of raw.history){p=projectTurn(p,id);if(!p)return null;}if(raw.phase==='approved'||raw.phase==='rejected')p=submitProject(p);return p?.phase===raw.phase?p:null;}
// 仮の年次見込み。調査完了率に応じて数値を公開する画面用の設定。
export function impactEstimate(p){return p.research>=100?{visitors:1200000,spending:180,employment:1500}:null;}
