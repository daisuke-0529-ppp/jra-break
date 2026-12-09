import {rounds} from '../../../data/minigames/mission01.js';
import {normalizeMission,missionTotal} from '../../../core/mission-progress.js';
const yen = n => `${n.toLocaleString('ja-JP')}円`;
export function mission01Page(state) {
  const mission=normalizeMission(state.story?.mission);
  const done=mission.results.length;
  const next=rounds[done];
  const banner=`<p class="section-label">第一章　競馬民、権力者になる</p><div class="mission-banner"><span>MISSION 01</span><h1>JRAに損させろ</h1></div>`;
  const list=`<ol class="mission-list">${rounds.map((r,i)=>`<li><span aria-hidden="true">${r.icon}</span><span class="round-name">${r.title}</span><strong class="round-mark ${i===done?'round-next':''}">${i<done?yen(mission.results[i].score):i===done?'次の挑戦':'未挑戦'}</strong></li>`).join('')}</ol>`;
  const note=`<p class="save-note" role="status">${state.errors.story?'自動保存できませんでした。':'終了したゲームの結果は自動保存されます。'}</p><p class="mini-fiction">※すべてゲーム内の架空の演出・金額です。</p><a class="novel-home" href="#/title">タイトルに戻る</a>`;
  if (!next) return `<section class="mission-page">${banner}<div class="mini-clear"><span>MISSION 01 CLEAR</span><h2>JRAへの経済的ダメージ</h2><p>総損害額（架空）</p><strong>${yen(missionTotal(mission))}</strong></div>${list}<div class="mini-progress"><span>JRA打倒進捗率</span><strong>0.0000000%</strong><div class="mini-track"><i></i></div><p>JRAの経営に目立った変化はありません。<br>※進捗率は今回の固定演出です。</p></div><div class="mini-dialogue"><strong>主人公</strong><p>あれだけ頑張って、この金額か……。<br>このペースじゃ俺が先に寿命を迎える。<br><br>……俺にもっと力があれば。</p></div><button class="menu-button secondary" data-action="mission-retry" type="button">もう一度3ゲームに挑戦<span>›</span></button><p class="development-note">MISSION 02「権力を持て」は次回以降の開発予定です。</p>${note}</section>`;
  return `<section class="mission-page">${banner}${list}<div class="mini-ready theme-${next.theme}"><span class="mini-step">${done+1} / 3</span><div class="mini-ready-icon" aria-hidden="true">${next.icon}</div><h2>${next.title}</h2><p>${next.instruction}</p><p class="mini-time-note">制限時間 10秒</p><button type="button" class="menu-button primary" data-action="mini-start"><span>${done===0?'ミニゲーム開始':'次のミニゲームへ'}</span><span>›</span></button></div>${done?`<p class="mini-subtotal">現在の合計：<strong>${yen(missionTotal(mission))}</strong></p>`:''}${note}</section>`;
}
