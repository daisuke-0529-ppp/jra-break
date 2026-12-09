import {rounds} from '../data/minigames/mission01.js?v=0.0.29';
import {createRound,roundStatus,act,DURATION,insideDrop,teaStrength,teaColor} from '../core/minigame.js?v=0.0.29';
const format=n=>n.toLocaleString('ja-JP');
// 手のイラストは操作を見せるだけ。入力判定には使用しない。
const gripHand=`<svg class="grip-hand" viewBox="0 0 82 90" aria-hidden="true"><g fill="#ffd1a0" stroke="#9a623d" stroke-width="2.2" stroke-linejoin="round"><path d="M78 90L51 90 40 75Q20 68 20 52L21 34Q22 28 28 31L34 44 35 15Q35 8 42 9Q48 10 48 17L48 38 52 19Q54 14 59 16Q64 18 62 25L59 44 64 30Q67 26 71 29Q76 32 72 40L67 55Q78 65 76 75Z"/><path d="M47 54Q36 46 25 47Q17 47 17 53Q17 58 25 60L39 68"/><path d="M52 86L77 86" fill="none" stroke="#e8ae78" stroke-width="5"/></g></svg>`;
const pressHand=`<svg class="press-hand" viewBox="0 0 70 92" aria-hidden="true"><path d="M34 91L26 75Q13 67 11 56L9 43Q9 37 15 37Q20 37 23 45L26 49V12Q26 3 33 3Q40 3 40 12V40Q45 30 51 36Q58 35 59 44Q65 42 66 51L65 71 57 91Z" fill="#ffd1a0" stroke="#9a623d" stroke-width="2.5" stroke-linejoin="round"/><path d="M29 14Q33 11 37 14" stroke="#efb78d" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const pencilArt='<span class="supply-photo-card" aria-hidden="true"><img class="supply-photo pencil-photo" src="./assets/images/mission01-pencil.webp?v=0.0.29" alt=""></span>';
const sheetArt='<span class="supply-photo-card" aria-hidden="true"><img class="supply-photo sheet-photo" src="./assets/images/mission01-marksheet.webp?v=0.0.29" alt=""></span>';
function pencilBoard(){return `<div class="discard-board" id="discard-board"><div class="basket-zone"><b>記入台</b><div class="supply-basket" id="supply-basket">${[0,1,2,3].map((n)=>`<button type="button" class="supply-item ${n%2?'supply-sheet':'supply-pencil'}" aria-label="${n%2?'マークシート':'鉛筆'}をつかむ" data-item="${n%2?'sheet':'pencil'}" disabled>${n%2?sheetArt:pencilArt}</button>`).join('')}</div><small>かごからつかむ</small></div><div class="bin-zone"><b>ゴミ箱</b><div class="trash-target" id="trash-target"><div class="trash-opening"></div><div class="trash-body"><span>ゴミ箱</span><i></i><i></i><i></i></div></div><small>ここにドロップ</small></div><div id="drag-ghost" class="drag-ghost" hidden></div></div><p id="drag-hint" class="machine-hint" role="status">ゴミ箱に入ると +2円</p>`;}
function teaBoard(){return `<div class="tea-machine" id="tea-machine"><div class="machine-top"><b>無料給茶機</b><span>HOT / COLD</span></div><div class="machine-controls"><button type="button" class="drink-choice water-choice" id="water-choice">水</button><button type="button" class="drink-choice tea-choice" id="tea-choice">お茶</button><button type="button" class="drink-choice strong-choice" id="mini-input" disabled>濃いめ</button></div><div class="machine-display" id="machine-display" role="status">「お茶」を選んでください</div><div class="dispenser"><div class="nozzle"></div><div class="tea-stream" id="tea-stream"></div><div class="tea-cup" id="mini-object"><div class="tea-liquid" id="tea-liquid"></div><span class="cup-rim"></span></div><div class="drip-tray"></div></div><div class="strength-meter"><span>お茶の濃さ（ゲーム内）</span><span class="tea-sample" id="tea-sample" aria-hidden="true"></span><strong id="tea-strength">100%</strong><div class="strength-track"><i id="strength-fill"></i></div></div></div><p class="machine-hint" id="tea-hint">「お茶」を押すと10秒の調整時間が始まります。</p><button type="button" class="menu-button primary" id="tea-next" data-action="mini-next" hidden>結果を見る<span>›</span></button>`;}
export function miniGamePage(spec,index) {
  const board=spec.mode==='drag'?pencilBoard():teaBoard();
  const actionLabel=spec.mode==='drag'?'投入':'濃いめボタン';
  return `<section class="mission-page mini-game"><p class="section-label">ミニゲーム　GAME ${String(index+1).padStart(2,'0')}</p><h1>${spec.title}</h1><div class="mini-hud"><div><span>残り時間</span><strong id="mini-time">10.0<small>秒</small></strong></div><div><span>損害額（架空）</span><strong id="mini-score">0円</strong></div></div><div class="mini-track timer-track"><i id="mini-bar"></i></div><div class="mini-stage theme-${spec.theme}" id="mini-stage"><div class="mini-stage-caption">${spec.instruction}</div><div id="mini-countdown" class="mini-countdown" role="status" ${spec.id==='tea'?'hidden':''}>3</div>${board}<div id="mini-feedback" class="mini-feedback" aria-hidden="true"></div></div><p class="mini-actions">${actionLabel}回数：<strong id="mini-actions">0</strong></p><button type="button" class="menu-button secondary compact" data-action="mini-cancel">中断して戻る<span>›</span></button><p class="mini-fiction">途中で閉じた場合、このゲームのみ最初から。完了済みの結果は残ります。</p></section>`;
}
export function mountMiniGame(root,spec,onFinish,{clock=()=>performance.now()}={}) {
  const isTea=spec.id==='tea', isDrag=spec.mode==='drag';
  let round=isTea?null:createRound(spec,clock());
  const get=id=>root.querySelector('#'+id);
  const input=get('mini-input'), stage=get('mini-stage'), object=get('mini-object');
  const countdown=get('mini-countdown'), time=get('mini-time'), score=get('mini-score'), actions=get('mini-actions'), bar=get('mini-bar'), feedback=get('mini-feedback');
  const items=[...root.querySelectorAll('.supply-item')], board=get('discard-board'), target=get('trash-target'), ghost=get('drag-ghost');
  let disposed=false, ended=false, pointer=null, frame=0, animationTimer=0, phase=isTea?'ready':'countdown', source=null;
  const listeners=[];
  const listen=(element,type,handler)=>{if(!element)return;element.addEventListener(type,handler);listeners.push(()=>element.removeEventListener(type,handler));};
  const playing=()=>round&&!ended&&!disposed&&roundStatus(round,clock()).phase==='playing';
  function draw(status){
    time.innerHTML=`${(Math.ceil(status.remaining/100)/10).toFixed(1)}<small>秒</small>`;
    score.textContent=`${format(status.score)}円`;actions.textContent=format(status.actions);
    bar.style.width=`${status.remaining/DURATION*100}%`;
    if(status.phase!==phase){phase=status.phase;stage.dataset.phase=phase;if(spec.mode==='tap')input.disabled=phase!=='playing';items.forEach(el=>el.disabled=phase!=='playing');}
    countdown.hidden=status.phase!=='countdown';if(!countdown.hidden)countdown.textContent=String(status.countdown);
    if(isTea){
      const strength=teaStrength(status.actions);
      const color=teaColor(status.actions);
      get('tea-strength').textContent=`${format(strength)}%`;
      get('tea-liquid').style.backgroundColor=color;
      get('tea-sample').style.backgroundColor=color;
      get('tea-stream').style.backgroundColor=color;
      get('strength-fill').style.width=`${Math.min(100,10+status.actions*1.8)}%`;
      get('strength-fill').style.background=color;
    }
  }
  function hit(mode,amount=1){
    if(disposed||ended||!round||!act(round,clock(),mode,amount))return false;
    draw(roundStatus(round,clock()));
    const animated=isDrag?target:object;
    if(animated&&!isTea){animated.classList.remove('mini-bump');void animated.offsetWidth;animated.classList.add('mini-bump');}
    feedback.textContent=`+${amount*spec.unit}円`;feedback.classList.add('show');clearTimeout(animationTimer);animationTimer=setTimeout(()=>feedback.classList.remove('show'),220);return true;
  }
  let handTimer=0;
  function pressVisual(button){if(!button)return;const old=stage.querySelector('.tap-hand');old?.remove();clearTimeout(handTimer);const r=button.getBoundingClientRect(),b=stage.getBoundingClientRect();const hand=document.createElement('span');hand.className='tap-hand';hand.style.left=`${r.left+r.width/2-b.left}px`;hand.style.top=`${r.top+r.height*.54-b.top}px`;hand.innerHTML=pressHand;stage.append(hand);handTimer=setTimeout(()=>hand.remove(),220);}
  function clearDrag(){if(source)source.classList.remove('held');source=null;pointer=null;if(ghost)ghost.hidden=true;if(target)target.classList.remove('drop-over');}
  if(isDrag){
    const moveGhost=e=>{const r=board.getBoundingClientRect();ghost.style.left=`${e.clientX-r.left}px`;ghost.style.top=`${e.clientY-r.top}px`;target.classList.toggle('drop-over',insideDrop(e.clientX,e.clientY,target.getBoundingClientRect()));};
    items.forEach(el=>{listen(el,'pointerdown',e=>{if(!playing()||pointer!==null||e.button!==0)return;e.preventDefault();source=el;pointer=e.pointerId;ghost.innerHTML=el.innerHTML+gripHand;ghost.hidden=false;el.classList.add('held');moveGhost(e);try{el.setPointerCapture(pointer);}catch{}});
      listen(el,'pointermove',e=>{if(e.pointerId===pointer)moveGhost(e);});
      listen(el,'pointerup',e=>{if(e.pointerId!==pointer)return;const success=insideDrop(e.clientX,e.clientY,target.getBoundingClientRect())&&hit('drag');get('drag-hint').textContent=success?'投入成功！ +2円':'ゴミ箱の中で指を離そう';clearDrag();});
      for(const type of ['pointercancel','lostpointercapture'])listen(el,type,e=>{if(e.pointerId===pointer)clearDrag();});
    });
  }else if(isTea){
    listen(get('water-choice'),'click',()=>{if(!round){pressVisual(get('water-choice'));get('machine-display').textContent='今回は「お茶」を選んでね';}});
    listen(get('tea-choice'),'click',()=>{if(round||disposed||ended)return;pressVisual(get('tea-choice'));round=createRound(spec,clock(),DURATION,0);get('tea-choice').disabled=true;get('water-choice').disabled=true;get('machine-display').textContent='濃さを調整中…';get('tea-hint').textContent='10秒以内に「濃いめ」を押そう！';draw(roundStatus(round,clock()));tick();});
    listen(input,'click',()=>{if(hit('tap'))pressVisual(input);});
  }
  function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(frame);clearTimeout(animationTimer);clearTimeout(handTimer);stage.querySelector('.tap-hand')?.remove();feedback.classList.remove('show');clearDrag();listeners.forEach(fn=>fn());}
  function tick(){if(disposed||ended||!round)return;const status=roundStatus(round,clock());draw(status);if(status.phase==='finished'){ended=true;clearDrag();if(isTea){get('machine-display').textContent='できあがり！';get('tea-hint').textContent=`完成したお茶：濃さ ${format(teaStrength(round.actions))}% ／ 架空の損害額 ${format(status.score)}円`;get('tea-next').hidden=false;const cancel=root.querySelector('[data-action="mini-cancel"]');if(cancel)cancel.hidden=true;get('tea-next').focus({preventScroll:true});dispose();onFinish(round.actions,true);}else{dispose();onFinish(round.actions);}return;}frame=requestAnimationFrame(tick);}
  stage.dataset.phase=phase;if(round)tick();return {dispose};
}

// 1ゲームごとの結果画面。自己ベスト更新を分かりやすく表示する。
export function miniResultPage(spec,result,saveFailed=false){
  return `<section class="mission-page"><p class="section-label">ミニゲーム　リザルト</p><div class="mission-banner"><span>RESULT</span><h1>${spec.title}</h1></div><div class="mini-clear"><span>${result.newBest?'NEW RECORD!':'FINISH!'}</span><h2>${result.newBest?'自己ベスト更新！':'今回の記録'}</h2><p>損害額（架空）</p><strong>${format(result.score)}円</strong></div><div class="mini-record-line"><span>自己ベスト</span><b>${format(result.best)}円</b></div><div class="mini-record-line"><span>プレイ回数</span><b>${format(result.attempts)}回</b></div>${spec.id==='tea'?`<div class="mini-record-line"><span>お茶の濃さ</span><b>${format(teaStrength(result.score/spec.unit))}%</b></div>`:''}<button type="button" class="menu-button primary" data-action="mini-start" data-game="${spec.id}">もう一度遊ぶ<span>›</span></button><button type="button" class="menu-button secondary" data-action="mini-list">ミニゲーム一覧に戻る<span>›</span></button><p class="save-note" role="status">${saveFailed?'自動保存できませんでした。':'記録を自動保存しました。'}</p></section>`;
}
