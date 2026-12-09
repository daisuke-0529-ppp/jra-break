import {LIMIT,TARGET,PLANS,GRADE} from '../data/operations/season.js?v=0.0.31';
const clamp=n=>Math.max(0,Math.min(100,n));
const sponsorIncome=s=>s==='national'?400:s==='local'?150:0;
export function newSeason(b,o){if(b?.phase!=='complete'||o?.phase!=='complete')return null;return {phase:'active',month:0,cash:o.cash,initialCash:o.cash,fame:clamp(15+Math.floor(o.result.visitors/b.capacity*20)),trust:o.trust,condition:clamp(b.quality),visitors:0,days:0,profitable:0,sponsor:'none',maintained:false,advertised:false,history:[],ledger:[],signing:0,extraCosts:0};}
export const gradeReady=s=>!!s&&Object.entries(TARGET).every(([k,v])=>(k==='months'?s.month:s[k])>=v)&&s.cash>=GRADE.cost;
export function seasonEstimate(s,b,id){const p=[...PLANS,GRADE].find(x=>x.id===id);if(!p||!s||!b)return null;
 const access={hill:.9,plain:1,urban:1.12}[b.site]??1;
 const daily=Math.min(b.capacity,Math.floor(b.capacity*p.demand*access*(.8+s.fame/150)*(.65+s.condition/250)*(s.advertised?1.15:1)));
 const visitors=daily*p.days,sales=visitors*2,contract=Math.floor(sales*.08),admission=Math.floor(visitors*.08),shops=Math.floor(visitors*.04),advertising=sponsorIncome(s.sponsor),revenue=contract+admission+shops+advertising;
 return {id,month:s.month+1,days:p.days,visitors,sales,contract,admission,shops,advertising,revenue,cost:p.cost,profit:revenue-p.cost};}
export function seasonCan(s,id){if(!s)return false;if(s.phase==='approved')return id===GRADE.id&&s.cash>=GRADE.cost;if(s.phase!=='active')return false;
 if(id==='grade-approval')return gradeReady(s);
 if(s.month>=LIMIT)return false;
 if(id==='sponsor-local')return s.sponsor==='none';
 if(id==='sponsor-national')return s.sponsor!=='national'&&s.fame>=55&&s.visitors>=40000;
 if(id==='upkeep')return !s.maintained&&s.condition<100&&s.cash>=500;
 if(id==='advertise')return !s.advertised&&s.cash>=400;
 const p=PLANS.find(x=>x.id===id);return !!p&&s.cash>=p.cost;}
export function seasonTurn(s,b,id){if(!seasonCan(s,id))return null;let n={...s,history:[...s.history,id]};
 if(id==='sponsor-local'||id==='sponsor-national'){const money=id==='sponsor-local'?500:900;n={...n,sponsor:id==='sponsor-local'?'local':'national',cash:s.cash+money,signing:s.signing+money};}
 else if(id==='upkeep')n={...n,cash:s.cash-500,extraCosts:s.extraCosts+500,condition:clamp(s.condition+15),maintained:true};
 else if(id==='advertise')n={...n,cash:s.cash-400,extraCosts:s.extraCosts+400,fame:clamp(s.fame+3),advertised:true};
 else if(id==='grade-approval')n.phase='approved';
 else {const p=[...PLANS,GRADE].find(x=>x.id===id),r=seasonEstimate(s,b,id);n={...n,month:s.month+1,cash:s.cash+r.profit,visitors:s.visitors+r.visitors,days:s.days+p.days,profitable:s.profitable+(r.profit>=0?1:0),fame:clamp(s.fame+p.fame),trust:clamp(s.trust+p.trust),condition:clamp(s.condition-p.wear),maintained:false,advertised:false,ledger:[...s.ledger,r]};if(id===GRADE.id)n.phase='complete';else if(n.month>=LIMIT&&!gradeReady(n))n.phase='failed';}
 return n;}
export function normalizeSeason(raw,b,o){if(!raw||!Array.isArray(raw.history)||raw.history.length>42)return null;let s=newSeason(b,o);for(const id of raw.history){s=seasonTurn(s,b,id);if(!s)return null;}return s?.phase===raw.phase?s:null;}
export function seasonTotals(s){const fields=['visitors','days','sales','contract','admission','shops','advertising','revenue','cost','profit'];return Object.fromEntries(fields.map(k=>[k,s.ledger.reduce((sum,r)=>sum+r[k],0)]));}
