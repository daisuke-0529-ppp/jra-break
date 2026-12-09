import {ACTIONS,EVENTS,LIMIT,TARGET} from '../data/operations/crisis.js?v=0.0.29';
const clamp=n=>Math.max(0,Math.min(100,n));
export function newCrisis(b,a){if(b?.phase!=='complete'||a?.phase!=='complete'||a.result?.rank!==1)return null;return {phase:'active',month:0,cash:a.cash,initialCash:a.cash,condition:clamp(a.condition),fans:clamp(30+(a.result.impact?.fanSupport??35)),independence:15,staff:55,council:45,domesticSponsor:a.domesticSponsor,sponsor:false,reformed:false,bridge:false,streak:0,ownShare:0,history:[],ledger:[]};}
export const crisisEvent=month=>EVENTS.find(e=>e.month===month)||null;
export const crisisReady=c=>!!c&&c.phase==='active'&&Object.entries(TARGET).every(([k,v])=>c[k]>=v);
export function crisisCan(c,id){if(c?.phase!=='active')return false;if(id==='crisis-complete')return crisisReady(c);const a=ACTIONS.find(x=>x.id===id);return !!a&&c.month<LIMIT&&c.cash>=a.cost&&(!a.once||!c.history.includes(id));}
// 月次イベント→コマンド効果→開催→決算。月次の収支は一時支援を含めない。
export function crisisEstimate(c,b,id){if(!b||!crisisCan(c,id)||id==='crisis-complete')return null;const a=ACTIONS.find(x=>x.id===id),month=c.month+1,e=crisisEvent(month);const n={...c,month};for(const k of ['independence','staff','condition','fans','council'])n[k]=clamp(c[k]+(e?.[k]||0)+(a.gain[k]||0));if(id==='crisis-sponsor')n.sponsor=true;if(id==='crisis-reform')n.reformed=true;if(id==='crisis-bridge')n.bridge=true;
 const centralDays=month>=7?0:1,ownDays=n.independence>=65&&n.staff>=65?2:n.independence>=35&&n.staff>=45?1:0;
 const access={hill:.9,plain:1,urban:1.12}[b.site]??1;
 const demand=(.65+n.fans/200)*(.65+n.condition/280)*access*(e?.demand??1);
 const centralVisitors=Math.floor(Math.min(b.capacity,b.capacity*.62*demand))*centralDays;
 const ownVisitors=Math.floor(Math.min(b.capacity,b.capacity*(.45+n.independence/200)*demand*(.7+n.staff/300)))*ownDays;
 const centralIncome=Math.floor(centralVisitors*.18),ownIncome=Math.floor(ownVisitors*.28);
 const ads=(month===1?(c.domesticSponsor==='national'?400:c.domesticSponsor==='local'?150:0):0)+(n.sponsor?600:0);
 const fixed=n.reformed?1800:2300,hosting=centralDays*500+ownDays*1100;
 const income=centralIncome+ownIncome+ads,cost=fixed+hosting+a.cost,profit=income-cost,signing=a.signing||0;
 const ownShare=centralIncome+ownIncome?Math.floor(100*ownIncome/(centralIncome+ownIncome)):0;
 const r={month,id,event:e?.title??'',centralDays,ownDays,centralVisitors,ownVisitors,centralIncome,ownIncome,ads,fixed,hosting,actionCost:a.cost,income,cost,profit,signing,ownShare};
 n.cash=c.cash+profit+signing;n.condition=clamp(n.condition-centralDays*3-ownDays*4);n.ownShare=ownShare;n.streak=profit>=0?c.streak+1:0;n.ledger=[...c.ledger,r];n.history=[...c.history,id];if(n.cash<0)n.phase='failed';else if(n.month>=LIMIT&&!crisisReady(n))n.phase='failed';return {next:n,result:r};}
export function crisisTurn(c,b,id){if(!crisisCan(c,id))return null;if(id==='crisis-complete')return {...c,phase:'complete',history:[...c.history,id]};return crisisEstimate(c,b,id)?.next??null;}
export function normalizeCrisis(raw,b,a){if(!raw||!Array.isArray(raw.history)||raw.history.length>LIMIT+1)return null;let c=newCrisis(b,a);for(const id of raw.history){c=crisisTurn(c,b,id);if(!c)return null;}return c?.phase===raw.phase?c:null;}
