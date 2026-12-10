import {LIMIT,RATES,DEFAULT_POLICY,TARGET} from '../data/operations/returns.js?v=0.0.33';
import {allianceMetrics} from './alliance.js?v=0.0.33';
const clamp=n=>Math.max(0,Math.min(100,n));
export const validPolicy=p=>!!p&&RATES.includes(p.rate)&&['admission','stream','fund','maintenance'].every(k=>typeof p[k]==='boolean');
const copyPolicy=p=>({rate:p.rate,admission:p.admission,stream:p.stream,fund:p.fund,maintenance:p.maintenance});
export function newReturns(b,a){if(b?.phase!=='complete'||a?.phase!=='complete'||!a.ledger?.length)return null;return {phase:'active',quarter:0,cash:a.cash,initialCash:a.cash,condition:a.condition,support:a.fans,partners:allianceMetrics(a).partners,policy:{...DEFAULT_POLICY},applied:null,streak:0,totalPayout:0,totalFund:0,ledger:[]};}
export function returnsMetrics(s){const p=s.applied||DEFAULT_POLICY;return {quarter:s.quarter,rate:p.rate,support:s.support,benefits:Number(p.admission)+Number(p.stream)+Number(p.fund),streak:s.streak,cash:s.cash,condition:s.condition};}
export function returnsReady(s){return s?.phase==='active'&&Object.entries(TARGET).every(([k,v])=>returnsMetrics(s)[k]>=v);}
export function returnsChoice(s,key,value){if(s?.phase!=='active'||s.quarter>=LIMIT||!Object.hasOwn(DEFAULT_POLICY,key))return null;const p={...s.policy,[key]:value};return validPolicy(p)?{...s,policy:copyPolicy(p)}:null;}
export function returnsEstimate(s,b,a,p=s?.policy){if(s?.phase!=='active'||s.quarter>=LIMIT||!validPolicy(p)||!a?.ledger?.length)return null;
 const last=a.ledger.at(-1),m=allianceMetrics(a);const condition=clamp(s.condition+(p.maintenance?24:0));
 const support=clamp(s.support+(p.rate-75)*.6+(p.admission?4:0)+(p.stream?4:0)+(p.fund?5:0)-3);
 // 同一の架空の売上モデルで払戻金、主催者留保、連盟取り分を分離。
 const demand=(.85+support/500)*(p.admission?1.08:1)*(p.stream?1.06:1)*(.75+condition/400);
 const homeVisitors=Math.floor(Math.min(b.capacity*2,last.visitors*demand))*3,partnerVisitors=Math.floor(m.visitors*demand)*3;
 const sales=(homeVisitors+partnerVisitors)*2,payout=Math.floor(sales*p.rate/100),retained=sales-payout,organizer=Math.floor(retained*.55),partnerShare=retained-organizer;
 const admission=p.admission?0:Math.floor((homeVisitors+partnerVisitors)*.04),media=p.stream?0:900;
 const other=(last.ads+last.businessIncome+last.synergy)*3;
 const baseExpense=(last.expense-(last.id==='alliance-maintain'?500:0))*3; // 前期の営業費用を基準にする。
 const fund=p.fund?Math.floor(sales*.01):0,streamCost=p.stream?600:0,maintenance=p.maintenance?1500:0;
 const income=organizer+admission+media+other,expense=baseExpense+fund+streamCost+maintenance,profit=income-expense;
 return {quarter:s.quarter+1,policy:copyPolicy(p),support,condition:clamp(condition-12),homeVisitors,partnerVisitors,sales,payout,retained,organizer,partnerShare,admission,media,other,baseExpense,fund,streamCost,maintenance,income,expense,profit,cash:s.cash+profit};
}
export function returnsTurn(s,b,a,id){if(s?.phase!=='active')return null;if(id==='returns-complete')return returnsReady(s)?{...s,policy:{...s.applied},phase:'complete'}:null;if(id!=='returns-close')return null;const r=returnsEstimate(s,b,a);if(!r)return null;const n={...s,quarter:r.quarter,cash:r.cash,condition:r.condition,support:r.support,applied:r.policy,streak:r.profit>=0?s.streak+1:0,totalPayout:s.totalPayout+r.payout,totalFund:s.totalFund+r.fund,ledger:[...s.ledger,r]};if(n.cash<0||(n.quarter>=LIMIT&&!returnsReady(n)))n.phase='failed';return n;}
export function normalizeReturns(raw,b,a){if(!raw||!Array.isArray(raw.ledger)||raw.ledger.length>LIMIT||!validPolicy(raw.policy))return null;let s=newReturns(b,a);if(!s)return null;for(const r of raw.ledger){if(!validPolicy(r?.policy))return null;s=returnsTurn({...s,policy:copyPolicy(r.policy)},b,a,'returns-close');if(!s)return null;}if(raw.phase==='complete')s=returnsTurn(s,b,a,'returns-complete');if(!s||s.phase!==raw.phase)return null;return {...s,policy:copyPolicy(raw.policy)};}
