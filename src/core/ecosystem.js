import {BUSINESSES,LINKS,ACTIONS,LIMIT,TARGET} from '../data/operations/ecosystem.js?v=0.0.33';
const clamp=n=>Math.max(0,Math.min(100,n));
export function newEcosystem(b,c){if(b?.phase!=='complete'||c?.phase!=='complete')return null;return {phase:'active',month:0,cash:c.cash,initialCash:c.cash,condition:c.condition,fans:c.fans,staff:c.staff,sponsor:c.sponsor,reformed:c.reformed,levels:Object.fromEntries(BUSINESSES.map(x=>[x.id,0])),investor:false,streak:0,history:[],ledger:[]};}
export function ecosystemMetrics(s){return {businesses:BUSINESSES.filter(b=>s.levels[b.id]>0).length,links:LINKS.filter(l=>s.levels[l.a]&&s.levels[l.b]).length,upgraded:BUSINESSES.filter(b=>s.levels[b.id]===2).length,streak:s.streak,cash:s.cash};}
export function ecosystemReady(s){if(s?.phase!=='active')return false;const m=ecosystemMetrics(s);return Object.entries(TARGET).every(([k,v])=>m[k]>=v)&&s.condition>=60;}
export function ecosystemCan(s,id){if(s?.phase!=='active')return false;if(id==='eco-complete')return ecosystemReady(s);const a=ACTIONS.find(x=>x.id===id);if(!a||s.month>=LIMIT||s.cash<a.cost)return false;const level=s.levels[a.business];if(a.type==='build'||a.type==='buy')return level===0;if(a.type==='upgrade')return level===1;if(a.type==='investor')return !s.investor;if(a.type==='maintain')return s.condition<100;return a.type==='wait';}
export function ecosystemEstimate(s,b,id){if(!b||!ecosystemCan(s,id)||id==='eco-complete')return null;const a=ACTIONS.find(x=>x.id===id);const n={...s,levels:{...s.levels},month:s.month+1};if(a.business)n.levels[a.business]=a.type==='build'?1:2;if(a.type==='investor')n.investor=true;if(a.type==='maintain')n.condition=clamp(n.condition+24);const capital=a.type==='investor'?6000:0;
 // Base racecourse and group operating results are separate from capital expenditure.
 const access={hill:.9,plain:1,urban:1.12}[b.site]??1;
 const demand=(.65+n.fans/200)*(.65+n.condition/280)*access*(.7+n.staff/300);
 const visitors=Math.floor(Math.min(b.capacity,b.capacity*.92*demand))*2;
 const raceIncome=Math.floor(visitors*.28),ads=n.sponsor?600:0,baseCost=(n.reformed?1800:2300)+2200;
 const units=BUSINESSES.filter(x=>n.levels[x.id]>0).map(x=>({id:x.id,level:n.levels[x.id],income:Math.floor(x.income*(n.levels[x.id]===2?1.65:1)),expense:Math.floor(x.expense*(n.levels[x.id]===2?1.4:1))}));
 const synergy=LINKS.filter(l=>n.levels[l.a]&&n.levels[l.b]).reduce((v,l)=>v+l.bonus,0);
 const businessIncome=units.reduce((v,x)=>v+x.income,0),businessExpense=units.reduce((v,x)=>v+x.expense,0);
 const maintenance=a.type==='maintain'?a.cost:0,investment=a.business?a.cost:0;
 const income=raceIncome+ads+businessIncome+synergy,expense=baseCost+businessExpense+maintenance,profit=income-expense;
 const r={month:n.month,id,visitors,raceIncome,ads,baseCost,units,businessIncome,businessExpense,synergy,income,expense,profit,investment,capital,net:profit-investment+capital};
 n.cash=s.cash+r.net;n.condition=clamp(n.condition-5);n.streak=profit>0?s.streak+1:0;n.history=[...s.history,id];n.ledger=[...s.ledger,r];if(n.cash<0||n.month>=LIMIT&&!ecosystemReady(n))n.phase='failed';return {next:n,result:r};}
export function ecosystemTurn(s,b,id){if(!ecosystemCan(s,id))return null;if(id==='eco-complete')return {...s,phase:'complete',history:[...s.history,id]};return ecosystemEstimate(s,b,id)?.next??null;}
export function normalizeEcosystem(raw,b,c){if(!raw||!Array.isArray(raw.history)||raw.history.length>LIMIT+1)return null;let s=newEcosystem(b,c);for(const id of raw.history){s=ecosystemTurn(s,b,id);if(!s)return null;}return s?.phase===raw.phase?s:null;}
