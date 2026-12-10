import {scenes} from '../data/adventure/chapter01.js?v=0.0.33';
import {prefectures} from '../data/prefectures/index.js?v=0.0.33';
import {rounds} from '../data/minigames/mission01.js?v=0.0.33';
import {MAX_ACTIONS} from '../core/minigame.js?v=0.0.33';
import {read,write} from '../core/save.js?v=0.0.33';
export const ADVENTURE_KEY='datou-jra:adventure:v1';
export const ADVENTURE_REPLAY_KEY='datou-jra:adventure-replay:v1';
export const sites={hills:'起伏のある丘陵地',plain:'アクセス重視の平地',coast:'観光と連携する海沿い'};
export const scales={compact:'地域密着型・2万人収容',grand:'国際開催型・4万人収容'};
const initial=()=>({version:1,node:'p-loss',step:0,history:[],vars:{},mini:{},replayTotal:0});
export const scene=s=>scenes[s?.node];
// Report cards appear before the reactions; decisions and chapter summaries follow dialogue.
export function presentationSteps(node){
 if(!node)return [];
 const result=[];
 if(['ledger','mini-report','election-report','construction-report'].includes(node.type))result.push({kind:'report'});
 for(const line of node.lines||[])result.push({kind:'line',line});
 if(['choice','prefecture','design','end'].includes(node.type))result.push({kind:'control'});
 return result;
}
export const presentation=s=>presentationSteps(scene(s))[s?.step??0];
export function advanceDialogue(s){
 const steps=presentationSteps(scene(s)),i=s?.step??0;
 if(!steps[i]||steps[i].kind==='control')return null;
 return i+1<steps.length?{...s,step:i+1}:transition(s,{type:'next'});
}
export function previousDialogue(s){return s&&Number.isInteger(s.step)&&s.step>0?{...s,step:s.step-1}:null;}
export const completed=s=>s?.node==='chapter-end'?4:Math.max(0,(scene(s)?.mission||0)-1);
export const miniTotal=s=>Object.values(s?.mini||{}).reduce((sum,n)=>sum+n,0);
export const electionResult=s=>({jobs:51.2,fans:50.6,honest:51.0})[s?.vars?.debate]??51.2;
export function transition(s,event){
 const node=scene(s);if(!node||!event||typeof event!=='object')return null;
 let next=node.next,vars={...s.vars},clean;
 if(event.type==='next'&&(!node.type||['ledger','mini','mini-report','election-report','construction-report'].includes(node.type))&&next){clean={type:'next'};}
 else if(event.type==='choice'&&node.type==='choice'){
  const option=node.options.find(o=>o.id===event.id);if(!option)return null;vars[node.key]=option.id;next=option.next;clean={type:'choice',id:option.id};
 }else if(event.type==='prefecture'&&node.type==='prefecture'&&prefectures.includes(event.value)){
  vars.prefecture=event.value;clean={type:'prefecture',value:event.value};
 }else if(event.type==='design'&&node.type==='design'){
  const {name,site,scale}=event; if(typeof name!=='string'||!name.trim()||Array.from(name.trim()).length>20||!Object.hasOwn(sites,site)||!Object.hasOwn(scales,scale))return null;
  Object.assign(vars,{trackName:name.trim(),site,scale,siteLabel:sites[site],scaleLabel:scales[scale]});clean={type:'design',name:name.trim(),site,scale};
 }else return null;
 if(!Object.hasOwn(scenes,next))return null;
 return {...s,node:next,step:0,vars,history:[...s.history,clean]};
}
export function recordStoryMini(s,id,actions){const r=rounds.find(x=>x.id===id);if(s?.node!=='m1-mini'||!r||!Number.isSafeInteger(actions)||actions<0||actions>MAX_ACTIONS)return null;return {...s,mini:{...s.mini,[id]:actions*r.unit}};}
export function normalizeAdventure(raw){
 if(raw?.version!==1||!Array.isArray(raw.history)||raw.history.length>80)return null;
 let s=initial();for(const e of raw.history){s=transition(s,e);if(!s)return null;}
 if(s.node!==raw.node)return null;
 const mini={};if(raw.mini&&typeof raw.mini==='object'&&(s.node==='m1-mini'||scene(s).mission>1||['m1-result','m1-idea'].includes(s.node))){for(const r of rounds){const n=raw.mini[r.id];if(Number.isSafeInteger(n)&&n>=0&&n<=MAX_ACTIONS*r.unit&&n%r.unit===0)mini[r.id]=n;}}
 const steps=presentationSteps(scene(s));
 // v0.0.31 saves have no step: start at the first line of the saved scene.
 const step=Number.isSafeInteger(raw.step)&&raw.step>=0&&raw.step<steps.length?raw.step:0;
 return {...s,step,mini,replayTotal:Number.isSafeInteger(raw.replayTotal)&&raw.replayTotal>=0?raw.replayTotal:0};
}
export function createAdventure(storage){
 const loaded=read(ADVENTURE_KEY,v=>normalizeAdventure(v)!==null,null,storage);
 const story=normalizeAdventure(loaded.value);
 const tally=read(ADVENTURE_REPLAY_KEY,v=>Number.isSafeInteger(v)&&v>=0,story?.replayTotal||0,storage);
 return {story,replayTotal:tally.value,error:loaded.error,replayError:tally.error,
 save(s){this.story=s;this.error=!write(ADVENTURE_KEY,s,storage);return true;},
 start(){return this.save({...initial(),replayTotal:this.replayTotal});},
 advance(){const s=advanceDialogue(this.story);return s?this.save(s):false;},
 back(){const s=previousDialogue(this.story);return s?this.save(s):false;},
 act(e){const s=transition(this.story,e);return s?this.save(s):false;},
 record(id,actions){const s=recordStoryMini(this.story,id,actions);return s?this.save(s):false;},
 replay(score){if(!Number.isSafeInteger(score)||score<0)return false;this.replayTotal=Math.min(Number.MAX_SAFE_INTEGER,this.replayTotal+score);this.replayError=!write(ADVENTURE_REPLAY_KEY,this.replayTotal,storage);if(this.story)this.save({...this.story,replayTotal:this.replayTotal});return true;}
 };
}
