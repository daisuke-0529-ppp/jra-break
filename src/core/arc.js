import {ACTIONS,JOCKEYS,TACTICS,RIVALS,LIMIT,ENTRY_COST,WIN_PRIZE} from '../data/racing/arc.js?v=0.0.29';
import {regularEstimate} from './international.js?v=0.0.29';
const clamp=n=>Math.max(0,Math.min(100,n));
export function newArc(t){if(t?.phase!=='complete'||!t.stats)return null;return {phase:'active',week:0,cash:t.cash,initialCash:t.cash,condition:t.condition,fame:t.fame,domesticSponsor:t.domesticSponsor,adapt:0,fatigue:t.fatigue,travelled:false,sponsor:false,jockey:'partner',tactic:'mid',history:[],regular:[],result:null};}
export function arcCost(a){return ENTRY_COST+JOCKEYS.find(j=>j.id===a.jockey).cost;}
export function arcReady(a){return !!a&&a.phase==='active'&&a.travelled&&a.adapt>=60&&a.fatigue<=40&&a.cash>=arcCost(a);}
export function arcChoice(a,type,id){if(a?.phase!=='active')return null;if(type==='jockey'&&JOCKEYS.some(j=>j.id===id))return {...a,jockey:id};if(type==='tactic'&&TACTICS.some(t=>t.id===id))return {...a,tactic:id};return null;}
export function arcCan(a,b,id){if(a?.phase!=='active')return false;if(id==='arc-race')return arcReady(a);if(a.week>=LIMIT)return false;const cmd=ACTIONS.find(c=>c.id===id);if(!cmd||a.cash<cmd.cost)return false;if(id==='arc-sponsor')return !a.sponsor;if(id==='arc-travel')return !a.travelled;if(id==='arc-regular')return !!b&&a.cash>=regularEstimate(a,b).cost;if(!a.travelled)return false;if(id==='arc-rest')return a.fatigue>0||a.adapt<100;if(id==='arc-review')return a.adapt<100||a.fatigue>0;return a.adapt<100&&a.fatigue+cmd.fatigue<=90;}
export function arcEstimate(a,t){if(!a||!t?.stats)return null;const j=JOCKEYS.find(x=>x.id===a.jockey),s=t.stats;
 const boost=t.research*.045+a.adapt*.07-a.fatigue*.18;
 const scores=[s.speed*.48+s.spirit*.32+s.power*.20,s.stamina*.55+s.spirit*.25+s.soft*.20,s.stamina*.4+s.power*.30+s.soft*.30,s.speed*.40+s.stamina*.25+s.power*.15+s.soft*.20];
 const tactic=a.tactic==='front'?[-.95,-.45,.45+(100-s.stamina)*.015,.55+(100-s.stamina)*.045]:a.tactic==='late'?[1.05,.35,-.35,-1.25+(100-s.speed)*.035+(100-s.spirit)*.02]:[-.15,-.15,-.1,-.25];
 const base=[37.6,38.7,39.1,35.55];
 const own=base.map((v,i)=>Math.round((v+(88-scores[i]-boost-j.boost[i])*.075+tactic[i])*100));
 const entries=[{id:0,name:t.name,region:'日本・自馬',color:'#2467b5',player:true,splits:own},...RIVALS.map((r,i)=>({...r,id:i+1,player:false,splits:r.splits.map(x=>Math.round(x*100))}))];
 const stages=base.map((_,i)=>{const order=entries.map(h=>({id:h.id,name:h.name,region:h.region,color:h.color,player:h.player,time:h.splits.slice(0,i+1).reduce((x,y)=>x+y,0)})).sort((x,y)=>x.time-y.time||x.id-y.id);return {distance:(i+1)*600,order,rank:order.findIndex(h=>h.player)+1};});
 const field=stages.at(-1).order;const rank=stages.at(-1).rank;return {rank,field,stages,prize:rank===1?WIN_PRIZE:rank===2?3000:rank===3?1500:0,cost:arcCost(a),impact:rank===1?{fanSupport:35,influence:50,worldFame:80,centralAlert:100}:null};
}
export function arcTurn(a,b,t,id){if(!arcCan(a,b,id))return null;const n={...a,history:[...a.history,id]};if(id==='arc-race'){const result=arcEstimate(a,t);return {...n,phase:result.rank===1?'complete':'lost',cash:a.cash-result.cost+result.prize,result};}
 const cmd=ACTIONS.find(x=>x.id===id);n.week++;n.cash-=cmd.cost;n.fatigue=clamp(a.fatigue+cmd.fatigue);n.adapt=clamp(a.adapt+cmd.adapt);if(id==='arc-travel')n.travelled=true;if(id==='arc-sponsor'){n.sponsor=true;n.cash+=5000;}if(id==='arc-regular'){const r=regularEstimate(a,b);n.cash+=r.revenue;n.condition=clamp(a.condition-4);n.regular=[...a.regular,{...r,week:n.week}];}return n;}
// 履歴から再計算。騎手・戦法は出走時点の設定のみ保存し、選択の変更はターンを消費しない。
export function normalizeArc(raw,b,t){if(!raw||!Array.isArray(raw.history)||raw.history.length>LIMIT+1)return null;let a=newArc(t);if(!a)return null;a=arcChoice(a,'jockey',raw.jockey);a=arcChoice(a,'tactic',raw.tactic);if(!a)return null;for(const id of raw.history){a=arcTurn(a,b,t,id);if(!a)return null;}return a.phase===raw.phase?a:null;}
