import {createRound,roundStatus,act,swipeSteps,DURATION} from '../core/minigame.js';
const format=n=>n.toLocaleString('ja-JP');
export function miniGamePage(spec,index) {
  return `<section class="mission-page mini-game"><p class="section-label">MISSION 01　ミニゲーム ${index+1}/3</p><h1>${spec.title}</h1><div class="mini-hud"><div><span>残り時間</span><strong id="mini-time">10.0<small>秒</small></strong></div><div><span>損害額（架空）</span><strong id="mini-score">0円</strong></div></div><div class="mini-track timer-track"><i id="mini-bar"></i></div><div class="mini-stage theme-${spec.theme}" id="mini-stage"><div class="mini-stage-caption">${spec.instruction}</div><div id="mini-countdown" class="mini-countdown" role="status">3</div>${spec.mode==='tap'?`<div class="mini-object" id="mini-object" aria-hidden="true">${spec.icon}</div>`:''}<div id="mini-feedback" class="mini-feedback" aria-hidden="true"></div>${spec.mode==='tap'?`<button id="mini-input" type="button" class="mini-hit" disabled>${spec.button}</button>`:`<div id="mini-input" class="mini-swipe" role="group" aria-label="上下にスワイプする領域"><div class="mini-object" id="mini-object" aria-hidden="true">${spec.icon}</div><span>↕</span> ${spec.button}</div><button type="button" id="mini-key" class="mini-key" disabled>代替操作：ボタンを押す</button>`}</div><p class="mini-actions">${spec.mode==='tap'?'タップ':'スワイプ'}回数：<strong id="mini-actions">0</strong></p><button type="button" class="menu-button secondary compact" data-action="mini-cancel">中断して戻る<span>›</span></button><p class="mini-fiction">途中で閉じた場合、このゲームのみ最初から。完了済みの結果は残ります。</p></section>`;
}
export function mountMiniGame(root,spec,onFinish,{clock=()=>performance.now()}={}) {
  const round=createRound(spec,clock());
  const get=id=>root.querySelector('#'+id);
  const input=get('mini-input'), stage=get('mini-stage'), object=get('mini-object'), key=get('mini-key');
  const countdown=get('mini-countdown'), time=get('mini-time'), score=get('mini-score'), actions=get('mini-actions'), bar=get('mini-bar'), feedback=get('mini-feedback');
  let disposed=false, ended=false, pointer=null, anchor=0, frame=0, animationTimer=0, phase='countdown';
  const listeners=[];
  const listen=(element,type,handler)=>{element.addEventListener(type,handler);listeners.push(()=>element.removeEventListener(type,handler));};
  function draw(status){
    time.innerHTML=`${(Math.ceil(status.remaining/100)/10).toFixed(1)}<small>秒</small>`;
    score.textContent=`${format(status.score)}円`;actions.textContent=format(status.actions);
    bar.style.width=`${status.remaining/DURATION*100}%`;
    if(status.phase!==phase){phase=status.phase;stage.dataset.phase=phase; if(spec.mode==='tap')input.disabled=phase!=='playing'; if(key)key.disabled=phase!=='playing';}
    countdown.hidden=status.phase!=='countdown';
    if(!countdown.hidden)countdown.textContent=String(status.countdown);
  }
  function hit(mode,amount=1){
    if(disposed||ended||!act(round,clock(),mode,amount))return;
    draw(roundStatus(round,clock()));
    object.classList.remove('mini-bump'); void object.offsetWidth; object.classList.add('mini-bump');
    feedback.textContent=`+${amount*spec.unit}円`;feedback.classList.add('show');clearTimeout(animationTimer);animationTimer=setTimeout(()=>feedback.classList.remove('show'),220);
  }
  if(spec.mode==='tap')listen(input,'click',()=>hit('tap'));
  else {
    listen(input,'pointerdown',e=>{if(pointer!==null||roundStatus(round,clock()).phase!=='playing'||e.button!==0)return;pointer=e.pointerId;anchor=e.clientY;try{input.setPointerCapture(pointer);}catch{};});
    listen(input,'pointermove',e=>{if(e.pointerId!==pointer)return;const next=swipeSteps(anchor,e.clientY);anchor=next.anchor;if(next.steps)hit('swipe',next.steps);});
    const release=e=>{if(e.pointerId===pointer)pointer=null;};
    for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(input,name,release);
    listen(key,'click',()=>hit('swipe'));
  }
  function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(frame);clearTimeout(animationTimer);listeners.forEach(fn=>fn());}
  function tick(){if(disposed||ended)return;const status=roundStatus(round,clock());draw(status);if(status.phase==='finished'){ended=true;dispose();onFinish(round.actions);return;}frame=requestAnimationFrame(tick);}
  tick();return {dispose};
}
