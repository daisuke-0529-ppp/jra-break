// UI・保存処理に依存しない時間・入力・スコア計算。
export const DURATION = 10000;
export const COUNTDOWN = 3000;
export const SWIPE_DISTANCE = 36;
export const MAX_ACTIONS = 10000;
export function createRound({unit, mode}, startTime, duration = DURATION, countdown = COUNTDOWN) {
  if (!Number.isSafeInteger(unit) || unit <= 0 || !['tap','swipe','drag'].includes(mode) || !Number.isFinite(startTime) || !Number.isFinite(duration) || duration <= 0 || !Number.isFinite(countdown) || countdown < 0) throw Error('Invalid round');
  return { unit, mode, begins: startTime + countdown, ends: startTime + countdown + duration, actions: 0 };
}
export function roundStatus(round, now) {
  const phase = now < round.begins ? 'countdown' : now >= round.ends ? 'finished' : 'playing';
  return {phase, remaining: Math.max(0, round.ends - Math.max(round.begins,now)), countdown: Math.max(0,Math.ceil((round.begins-now)/1000)), actions:round.actions, score:round.actions*round.unit};
}
export function act(round, now, mode, amount=1) {
  if (roundStatus(round,now).phase !== 'playing' || mode !== round.mode || !Number.isSafeInteger(amount) || amount <= 0) return false;
  const next = Math.min(MAX_ACTIONS, round.actions + amount);
  if (next === round.actions) return false;
  round.actions=next; return true;
}
// 方向転換も数えられる。微小な動きは距離が閾値に達するまで蓄積。
export function swipeSteps(anchor,y) {
  if (!Number.isFinite(anchor)||!Number.isFinite(y)) return {anchor,steps:0};
  const delta=y-anchor;
  const steps=Math.floor(Math.abs(delta)/SWIPE_DISTANCE);
  return {steps,anchor:anchor+Math.sign(delta)*steps*SWIPE_DISTANCE};
}

// 純粋関数：ドロップ位置とゲーム内の濃さ（実際の茶葉量ではない）。
export function insideDrop(x,y,rect) {
  return Number.isFinite(x) && Number.isFinite(y) && x>=rect.left && x<=rect.right && y>=rect.top && y<=rect.bottom;
}
export function teaStrength(actions) {
  const n=Number.isSafeInteger(actions)&&actions>=0?actions:0;
  return 100+Math.min(n,MAX_ACTIONS)*5;
}

// 100%は透き通った淡緑、350%は濃い深緑。色は演出上の値。
export function teaColor(actions){
  const shade=Math.min(1,Math.max(0,(teaStrength(actions)-100)/250));
  const rgb=[188,229,170].map((v,i)=>Math.round(v+([2,42,20][i]-v)*shade));
  return `rgba(${rgb.join(',')},${(0.15+0.85*shade).toFixed(3)})`;
}
