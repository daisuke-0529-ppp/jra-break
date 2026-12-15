import {read,write} from '../core/save.js?v=0.0.35';
export const ARCADE_KEY='datou-jra:arcade:v1';
export const games=Object.freeze([
 Object.freeze({id:'mark',title:'爆速マークシート',icon:'✏️',seconds:20,description:'指定の3頭を見つけてマーク！ 正確に、素早く。'}),
 Object.freeze({id:'photo',title:'ゴール前写真判定',icon:'📸',seconds:25,description:'僅差の3頭。鼻先が一番右にある馬を見抜け！ 全5問。'}),
 Object.freeze({id:'deadline',title:'締切まであと10秒',icon:'⏰',seconds:10,description:'指定されたレース・馬番の6桁を入力！ 締切までに何枚通せる？'})
]);
export const spec=id=>games.find(g=>g.id===id);
const rnd=(r,n)=>Math.min(n-1,Math.max(0,Math.floor(r()*n)));
function sample(r,n,k){const a=Array.from({length:n},(_,i)=>i+1);return Array.from({length:k},()=>a.splice(rnd(r,a.length),1)[0]);}
export const pad=n=>String(n).padStart(2,'0');
export function makeQuestion(id,r=Math.random,previous=null){
 if(id==='mark'){let target=sample(r,18,3).sort((a,b)=>a-b);if(previous&&target.join()===previous.target.join()){target=[...target.slice(0,2),Array.from({length:18},(_,i)=>i+1).find(n=>!target.includes(n))].sort((a,b)=>a-b);}return {target};}
 if(id==='deadline'){let race=1+rnd(r,12);const horses=sample(r,18,2);let code=pad(race)+horses.map(pad).join('');if(code===previous?.code){race=race%12+1;code=pad(race)+horses.map(pad).join('');}return {race,horses,code};}
 if(id==='photo'){const order=sample(r,3,3),positions=[0,0,0],gap=3+rnd(r,5);order.forEach((lane,i)=>positions[lane-1]=300-i*gap);return {positions,winner:order[0]};}
 throw Error('Unknown arcade game');
}
export function createGame(id,now,r=Math.random){const g=spec(id);if(!g||!Number.isFinite(now))throw Error('Invalid game');return {id,start:now,end:now+g.seconds*1000,correct:0,wrong:0,score:0,question:makeQuestion(id,r),selected:[],digits:'',done:false,feedback:'',bonus:0};}
export const remaining=(g,now)=>Math.max(0,Math.min(g.end-g.start,g.end-now));
export function finish(g,now){if(g.done)return g;return {...g,done:true,bonus:g.id==='photo'&&g.correct+g.wrong===5?Math.floor(remaining(g,now)/100):0};}
export const totalScore=g=>Math.max(0,g.correct*100-g.wrong*20)+g.bonus;
export function play(g,event,now,r=Math.random){
 if(g.done)return g;if(now>=g.end)return finish(g,now);if(now<g.start||!Number.isFinite(now))return g;
 let next={...g};let correct=null;
 if(g.id==='mark'){
  if(event.type==='mark'&&Number.isInteger(event.value)&&event.value>=1&&event.value<=18){const n=event.value;next.selected=g.selected.includes(n)?g.selected.filter(x=>x!==n):g.selected.length<3?[...g.selected,n]:g.selected;return next;}
  if(event.type==='clear')return {...g,selected:[]};
  if(event.type!=='submit'||g.selected.length!==3)return g;
  correct=g.selected.every(n=>g.question.target.includes(n));
 }else if(g.id==='deadline'){
  if(event.type==='backspace')return {...g,digits:g.digits.slice(0,-1)};
  if(event.type!=='digit'||!Number.isInteger(event.value)||event.value<0||event.value>9)return g;
  next.digits=g.digits+event.value;if(next.digits.length<6)return next;
  correct=next.digits===g.question.code;
 }else if(g.id==='photo'){
  if(event.type!=='answer'||!Number.isInteger(event.value)||event.value<1||event.value>3)return g;
  correct=event.value===g.question.winner;
 }else return g;
 next.correct+=correct?1:0;next.wrong+=correct?0:1;next.feedback=correct?'正解！ +100pt':`惜しい！ −20pt${g.id==='photo'?`（正解は${g.question.winner}番）`:''}`;next.selected=[];next.digits='';
 if(g.id==='photo'&&next.correct+next.wrong>=5)return finish(next,now);
 next.question=makeQuestion(g.id,r,g.question);return next;
}
const validInt=n=>Number.isSafeInteger(n)&&n>=0;
const validRecords=v=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([id,a])=>spec(id)&&a&&validInt(a.best)&&validInt(a.last)&&validInt(a.attempts)&&a.attempts>0&&a.best>=a.last);
export function createArcadeRecords(storage){const loaded=read(ARCADE_KEY,validRecords,{},storage);return {records:loaded.value,error:loaded.error,save(g){if(!g?.done||!spec(g.id)||!validInt(totalScore(g)))return null;const score=totalScore(g),old=this.records[g.id];const stat={best:Math.max(old?.best??0,score),last:score,attempts:Math.min(Number.MAX_SAFE_INTEGER,(old?.attempts??0)+1)};this.records={...this.records,[g.id]:stat};this.error=!write(ARCADE_KEY,this.records,storage);return {...stat,newBest:!old||score>old.best};}};}
