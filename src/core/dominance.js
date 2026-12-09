import {ACTIONS,LIMIT,TARGET,METRICS} from '../data/operations/dominance.js?v=0.0.29';
const clamp=n=>Math.max(0,Math.min(100,n));
export function newDominance(story){const {returns:r,alliance:a,construction:b,crisis:c,arc,international:w}=story||{};const last=r?.ledger?.at(-1);if(r?.phase!=='complete'||!last||!a||!b||!c||!arc?.result?.impact||!w)return null;
 const base={sales:last.sales,visitors:last.homeVisitors+last.partnerVisitors,condition:r.condition,support:Math.min(65,Math.round(40+(r.support-75)*.6)),horses:r.partners*700+b.stables+(a.levels.farm===2?600:0)+(a.levels.training===2?400:0),prize:60000+w.prize*4,world:arc.result.impact.worldFame,politics:clamp(c.council+r.partners*2),other:last.other,baseExpense:last.baseExpense,media:last.media,streamCost:last.streamCost,maintenance:last.maintenance,policy:{...r.applied}};
 const levels={digital:0,venue:0,farm:0,prize:0,fans:0,world:0,politics:0};
 return {phase:'active',quarter:0,cash:r.cash,initialCash:r.cash,condition:r.condition,base,levels,streak:0,history:[],ledger:[],metrics:{sales:base.sales*4,visitors:base.visitors*4,support:base.support,horses:base.horses,prize:base.prize,world:base.world,politics:base.politics}};
}
export function dominanceCompare(s){return METRICS.map(m=>{const rival=m.id==='support'?100-s.metrics.support:m.rival;return {...m,rival,player:s.metrics[m.id],ahead:s.metrics[m.id]>rival};});}
export function dominanceMetrics(s){return {wins:dominanceCompare(s).filter(m=>m.ahead).length,quarter:s.quarter,streak:s.streak,cash:s.cash,condition:s.condition};}
export function dominanceReady(s){return s?.phase==='active'&&Object.entries(TARGET).every(([k,v])=>dominanceMetrics(s)[k]>=v)&&dominanceCompare(s).filter(m=>['sales','support'].includes(m.id)).every(m=>m.ahead);}
export function dominanceCan(s,id){if(s?.phase!=='active')return false;if(id==='dom-complete')return dominanceReady(s);const a=ACTIONS.find(x=>x.id===id);return !!a&&s.quarter<LIMIT&&s.cash>=a.cost&&(!a.key||s.levels[a.key]<a.max);}
export function dominanceEstimate(s,id){if(!dominanceCan(s,id)||id==='dom-complete')return null;const a=ACTIONS.find(x=>x.id===id),l={...s.levels},b=s.base;if(a.key)l[a.key]++;
 const before=clamp(s.condition+(id==='dom-maintain'?32:0)+(b.policy.maintenance?12:0));
 const health=(.75+before/400)/(.75+b.condition/400);
 const visitors=Math.floor(b.visitors*(1+l.venue*.22+l.fans*.04)*health);
 // 全国の販売網による架空の市場規模。来場者の増加とは分けて算定。
 const sales=Math.floor(b.sales*(1+l.digital*.35+l.venue*.22+l.fans*.04)*health);
 const payout=Math.floor(sales*b.policy.rate/100),organizer=Math.floor((sales-payout)*.55),gate=b.policy.admission?0:Math.floor(visitors*.04),fund=b.policy.fund?Math.floor(sales*.01):0;
 const extraPrize=l.prize*7500,extraExpense=l.venue*3500+l.digital*1200+l.farm*1500+l.world*1000;
 const income=organizer+gate+b.media+b.other,expense=b.baseExpense+b.streamCost+b.maintenance+fund+extraPrize+extraExpense,profit=income-expense,net=profit-a.cost;
 const metrics={sales:sales*4,visitors:visitors*4,support:Math.min(95,b.support+l.fans*4),horses:b.horses+l.farm*2200+l.world*350,prize:b.prize+extraPrize*4,world:clamp(b.world+l.world*10),politics:clamp(b.politics+l.politics*15)};
 const condition=clamp(before-12-l.venue*2),quarter=s.quarter+1;
 const result={id,quarter,sales,payout,visitors,organizer,gate,media:b.media,other:b.other,baseExpense:b.baseExpense,streamCost:b.streamCost,maintenance:b.maintenance,fund,extraPrize,extraExpense,income,expense,profit,investment:a.cost,net,cash:s.cash+net,condition,metrics};
 const next={...s,quarter,cash:result.cash,condition,levels:l,metrics,streak:profit>=0?s.streak+1:0,history:[...s.history,id],ledger:[...s.ledger,result]};
 if(next.cash<0||(quarter>=LIMIT&&!dominanceReady(next)))next.phase='failed';return {next,result};
}
export function dominanceTurn(s,id){if(!dominanceCan(s,id))return null;if(id==='dom-complete')return {...s,phase:'complete',history:[...s.history,id]};return dominanceEstimate(s,id)?.next??null;}
export function normalizeDominance(raw,story){if(!raw||!Array.isArray(raw.history)||raw.history.length>LIMIT+1)return null;let s=newDominance(story);for(const id of raw.history){s=dominanceTurn(s,id);if(!s)return null;}return s?.phase===raw.phase?s:null;}
