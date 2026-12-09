import {WEEKS,START_CASH,TRUST_TARGET,READY_TARGET,NEGOTIATION,EVENTS} from '../data/operations/invitation.js?v=0.0.31';
const clamp=(v)=>Math.min(100,Math.max(0,v));
export function newOperations(b){return {phase:'negotiation',week:0,cash:START_CASH,trust:15,ready:Math.min(35,Math.floor(b.quality/3)),publicity:0,history:[],result:null};}
export const eligible=o=>o?.phase==='negotiation'&&o.trust>=TRUST_TARGET&&o.ready>=READY_TARGET;
export function eventEstimate(o,b,id){const a=EVENTS.find(x=>x.id===id);if(!a||!o||!b)return null;const access={hill:0.90,plain:1,urban:1.12}[b.site]??1;const visitors=Math.min(b.capacity,Math.floor(b.capacity*a.demand*access*(0.8+o.publicity/100)*(.9+b.quality/500)));const sales=visitors*2; // 架空馬券売上（万円）
 const contract=Math.floor(sales*.08);const admission=Math.floor(visitors*.08);const shops=Math.floor(visitors*.04);const revenue=contract+admission+shops;return {id,visitors,sales,contract,admission,shops,revenue,cost:a.cost,profit:revenue-a.cost};}
export function operationsTurn(o,b,id){if(!o||!b||b.phase!=='complete')return null;
 if(o.phase==='negotiation'){
  if(id==='agreement'){if(!eligible(o))return null;return {...o,phase:'hosting',history:[...o.history,id]};}
  const a=NEGOTIATION.find(x=>x.id===id);if(!a||o.week>=WEEKS||o.cash<a.cost)return null;
  const n={...o,week:o.week+1,cash:o.cash-a.cost,trust:clamp(o.trust+a.trust+(id==='demo-track'?Math.floor((b.quality-80)/5):0)),ready:clamp(o.ready+a.ready),publicity:clamp(o.publicity+(id==='promote'?15:0)),history:[...o.history,id]};
  if(n.week===WEEKS&&!eligible(n))n.phase='failed';return n;
 }
 if(o.phase==='hosting'){
  const r=eventEstimate(o,b,id);if(!r||o.cash<r.cost)return null;
  return {...o,phase:'complete',cash:o.cash+r.profit,history:[...o.history,id],result:r};
 }
 return null;
}
export function normalizeOperations(raw,b){if(!raw||!Array.isArray(raw.history)||raw.history.length>WEEKS+2||b?.phase!=='complete')return null;let o=newOperations(b);for(const id of raw.history){o=operationsTurn(o,b,id);if(!o)return null;}return o.phase===raw.phase?o:null;}
