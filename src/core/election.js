import {prefectures} from '../data/prefectures/index.js?v=0.0.15';
import {DAYS,initialStats,actions} from '../data/elections/governor.js?v=0.0.15';
const clamp=(n)=>Math.max(0,Math.min(100,n));
export function newElection(prefecture){
 if(!prefectures.includes(prefecture))return null;
 return {prefecture,day:0,...initialStats,history:[],status:'campaign'};
}
export function canAct(e,id){
 const a=actions.find(x=>x.id===id);
 return !!(e&&e.status==='campaign'&&a&&e.funds>=a.cost&&e.energy>=Math.max(0,a.energy)&&e.fame>=(a.minFame||0));
}
export function electionTurn(e,id){
 if(!canAct(e,id))return null;
 const a=actions.find(x=>x.id===id);
 const day=e.day+1;
 const next={...e,day,funds:e.funds-a.cost,energy:clamp(e.energy-a.energy),fame:clamp(e.fame+a.fame),support:clamp(e.support+a.support),history:[...e.history,id]};
 if(day===DAYS)next.status='counting';
 return next;
}
export function countVotes(e){
 if(e?.status!=='counting')return null;
 return {...e,status:e.support>50?'won':'lost'};
}
// 保存値は行動履歴から再構築し、集計済みの状態だけを復元。
export function normalizeElection(raw){
 if(!raw||!Array.isArray(raw.history)||raw.history.length>DAYS)return null;
 let e=newElection(raw.prefecture);if(!e)return null;
 for(const id of raw.history){e=electionTurn(e,id);if(!e)return null;}
 if(raw.status==='won'||raw.status==='lost'){e=countVotes(e);if(!e||e.status!==raw.status)return null;}
 return e.status===raw.status?e:null;
}
