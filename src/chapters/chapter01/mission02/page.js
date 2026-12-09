import {missionTotal} from '../../../core/mission-progress.js?v=0.0.12';
export function mission02Page(state) {
  return `<section class="mission-page"><p class="section-label">第一章　競馬民、権力者になる</p><div class="mission-banner"><span>MISSION 02</span><h1>権力を持て</h1></div><div class="mini-ready theme-tea"><div class="mini-ready-icon" aria-hidden="true">🗳️</div><h2>まずは、知事になる。</h2><p>金も人脈もない主人公。<br>地方政治からの成り上がりが始まる。</p><p class="development-note">次のミッション解放！<br>知事選のゲーム本編は開発中です。</p></div><p class="mini-subtotal">MISSION 01の記録：<strong>${missionTotal(state.story.mission).toLocaleString('ja-JP')}円</strong>（架空）</p><p class="save-note" role="status">${state.errors.story?'自動保存できませんでした。':'進行状況は自動保存されています。'}</p><a class="menu-button secondary" href="#/title">タイトルに戻る<span>›</span></a></section>`;
}
