import { storyPosition } from '../core/novel.js?v=0.0.13';
export function titlePage(state) {
  const position = state.story ? storyPosition(state.story) : null;
  const progress = position ? (state.story.route === 'mission02' ? 'MISSION 02　権力を持て' : state.story.route === 'mission01-after' ? `MISSION 01 後日談（${position.index+1}/${position.total}）` : state.story.route === 'mission01' ? 'MISSION 01　JRAに損させろ' : state.story.completed ? '序章 クリア済み' : `序章　俺の金を返せ（${position.index+1}/${position.total}）`) : 'セーブデータがありません';
  const missionUnlocked = !!state.story && (state.story.route === 'mission01' || state.story.route === 'mission01-after' || state.story.route === 'mission02' || (state.story.scenarioId === 'prologue' && state.story.completed));
  return `<section class="title-hero" aria-labelledby="game-title">
    <p class="hero-kicker">競馬政治経営シミュレーション</p>
    <h1 id="game-title" class="game-logo"><span class="logo-jp">打倒</span><span class="logo-jra">JRA</span></h1>
    <p class="hero-copy">俺の金を、返せ！</p>
    <div class="hero-art"><img src="./assets/images/title-hero.svg" alt="" width="360" height="168"><span class="comic-bubble">逆襲開始!!</span></div>
    <p class="hero-sub">一人の競馬民による、壮大な取り立ての物語。</p>
  </section>
  <nav class="title-menu" aria-label="ゲームメニュー">
    <button type="button" class="menu-button primary" data-action="start"><span class="menu-symbol" aria-hidden="true">▶</span><span class="menu-text">はじめから<small>新しい物語を始める</small></span><span aria-hidden="true">›</span></button>
    <button type="button" class="menu-button secondary" data-action="continue" ${state.story ? '' : 'disabled'}><span class="menu-symbol" aria-hidden="true">↻</span><span class="menu-text">つづきから<small>${progress}</small></span><span aria-hidden="true">›</span></button>
    ${missionUnlocked ? '<a class="menu-button secondary" href="#/mission01"><span class="menu-symbol" aria-hidden="true">✏️</span><span class="menu-text">MISSION 01を遊ぶ<small>鉛筆と給茶機でJRAに損させる</small></span><span aria-hidden="true">›</span></a>' : ''}
    <a class="menu-button secondary compact" href="#/settings"><span class="menu-symbol" aria-hidden="true">⚙</span><span class="menu-text">設定</span><span aria-hidden="true">›</span></a>
    <p class="save-note">登録不要・プレイデータは自動保存</p>
    ${state.errors.story ? '<p class="notice" role="status">ストーリーの保存・読み込みに問題が発生しました。</p>' : ''}
  </nav>
  <div class="development"><a href="#/counter">開発基盤テスト（旧カウンター） <span aria-hidden="true">›</span></a></div>`;
}
