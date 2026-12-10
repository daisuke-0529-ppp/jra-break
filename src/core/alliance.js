import {VENUES,ACTIONS,LIMIT,TARGET} from '../data/operations/alliance.js?v=0.0.33';
import {BUSINESSES,LINKS} from '../data/operations/ecosystem.js?v=0.0.33';
const clamp=n=>Math.max(0,Math.min(100,n));
export function newAlliance(b,e){if(b?.phase!=='complete'||e?.phase!=='complete')return null;return {phase:'active',month:0,cash:e.cash,initialCash:e.cash,condition:e.condition,fans:e.fans,staff:e.staff,sponsor:e.sponsor,reformed:e.reformed,levels:{...e.levels},venues:Object.fromEntries(VENUES.map(v=>[v.id,{trust:v.base,visited:false,offer:null,joined:false}])),investor:false,streak:0,history:[],ledger:[]};}
export function allianceMetrics(s){const partners=VENUES.filter(v=>s.venues[v.id].joined);return {partners:partners.length,regions:partners.map(v=>v.region),visitors:partners.reduce((n,v)=>n+v.visitors,0),networkIncome:partners.reduce((n,v)=>n+v.revenue,0),streak:s.streak,cash:s.cash,condition:s.condition};}
export function allianceReady(s){if(s?.phase!=='active')return false;const m=allianceMetrics(s);return Object.entries(TARGET).every(([k,v])=>m[k]>=v);}
export function allianceGain(s,a){if(a.type==='visit')return 30;if(a.type==='offer'||a.type==='premium'){const v=VENUES.find(v=>v.id===a.venue);return (a.type==='premium'?65:40)+(s.levels[v.business]===2?10:0);}return 0;}
export function allianceCan(s,id){if(s?.phase!=='active')return false;if(id==='alliance-complete')return allianceReady(s);const a=ACTIONS.find(a=>a.id===id);if(!a||s.month>=LIMIT||s.cash<a.cost)return false;if(a.venue){const v=s.venues[a.venue],spec=VENUES.find(v=>v.id===a.venue);if(v.joined)return false;if(a.type==='visit')return !v.visited;return !v.offer&&s.levels[spec.business]>=1;}if(a.type==='maintain')return s.condition<100;if(a.type==='investor')return !s.investor;return a.type==='wait';}
export function allianceEstimate(s,b,id){if(!b||id==='alliance-complete'||!allianceCan(s,id))return null;const a=ACTIONS.find(a=>a.id===id),n={...s,venues:{...s.venues},month:s.month+1};let joined=null;if(a.venue){const v={...n.venues[a.venue]};v.trust=clamp(v.trust+allianceGain(s,a));if(a.type==='visit')v.visited=true;else v.offer=a.type;v.joined=v.trust>=80&&!!v.offer;n.venues[a.venue]=v;if(v.joined)joined=a.venue;}if(a.type==='maintain')n.condition=clamp(n.condition+24);if(a.type==='investor')n.investor=true;
 const m=allianceMetrics(n),access={hill:.9,plain:1,urban:1.12}[b.site]??1;
 const demand=(.65+n.fans/200)*(.65+n.condition/280)*access*(.7+n.staff/300)*(1+m.partners*.025);
 const visitors=Math.floor(Math.min(b.capacity,b.capacity*.92*demand))*2;
 const raceIncome=Math.floor(visitors*.28),ads=n.sponsor?600:0,baseCost=(n.reformed?1800:2300)+2200;
 const businessIncome=BUSINESSES.reduce((z,x)=>z+(n.levels[x.id]?Math.floor(x.income*(n.levels[x.id]===2?1.65:1)):0),0);
 const businessExpense=BUSINESSES.reduce((z,x)=>z+(n.levels[x.id]?Math.floor(x.expense*(n.levels[x.id]===2?1.4:1)):0),0);
 const synergy=LINKS.filter(l=>n.levels[l.a]&&n.levels[l.b]).reduce((z,l)=>z+l.bonus,0);
 const networkIncome=m.networkIncome,networkExpense=m.partners*350,capital=a.type==='investor'?4000:0,investment=a.venue?a.cost:0,maintenance=a.type==='maintain'?a.cost:0;
 const income=raceIncome+ads+businessIncome+synergy+networkIncome,expense=baseCost+businessExpense+networkExpense+maintenance,profit=income-expense,net=profit-investment+capital;
 const r={id,month:n.month,joined,visitors,partnerVisitors:m.visitors,raceIncome,ads,businessIncome,businessExpense,synergy,networkIncome,networkExpense,income,expense,profit,investment,capital,net};
 n.cash=s.cash+net;n.condition=clamp(n.condition-5);n.streak=profit>0?s.streak+1:0;n.history=[...s.history,id];n.ledger=[...s.ledger,r];if(n.cash<0||(n.month>=LIMIT&&!allianceReady(n)))n.phase='failed';return {next:n,result:r};}
export function allianceTurn(s,b,id){if(!allianceCan(s,id))return null;if(id==='alliance-complete')return {...s,phase:'complete',history:[...s.history,id]};return allianceEstimate(s,b,id)?.next??null;}
export function normalizeAlliance(raw,b,e){if(!raw||!Array.isArray(raw.history)||raw.history.length>LIMIT+1)return null;let s=newAlliance(b,e);for(const id of raw.history){s=allianceTurn(s,b,id);if(!s)return null;}return s?.phase===raw.phase?s:null;}
