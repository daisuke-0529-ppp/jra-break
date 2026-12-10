import { storyPosition } from '../core/novel.js?v=0.0.33';
export function titlePage(state) {
  const position = state.story ? storyPosition(state.story) : null;
  const progress = position ? (state.story.route === 'mission15' ? (state.story.finale?.phase==='complete'?'全15ミッションクリア・エンディング':'MISSION 15　JRA信用金庫、満期を迎える') : state.story.route === 'mission14' ? 'MISSION 14　中央競馬を追い抜け' : state.story.route === 'mission13' ? 'MISSION 13　競馬民に金を返せ' : state.story.route === 'mission12' ? 'MISSION 12　地方競馬を味方につけろ' : state.story.route === 'mission11' ? 'MISSION 11　競馬経済圏を作れ' : state.story.route === 'mission10' ? 'MISSION 10　中央からの圧力に耐えろ' : state.story.route === 'mission09' ? 'MISSION 09　日本競馬の悲願を達成せよ' : state.story.route === 'mission08' ? 'MISSION 08　最強の馬を育てろ' : state.story.route === 'mission07' ? 'MISSION 07　GⅠを新設せよ' : state.story.route === 'mission06' ? 'MISSION 06　重賞を勝ち取れ' : state.story.route === 'mission05' ? 'MISSION 05　JRAに媚を売れ' : state.story.route === 'mission04' ? 'MISSION 04　日本にロンシャンを作れ' : state.story.route === 'mission03' ? 'MISSION 03　競馬ファンを味方にしろ' : state.story.route === 'mission02' ? 'MISSION 02　権力を持て' : state.story.route === 'mission01-after' ? `MISSION 01 後日談（${position.index+1}/${position.total}）` : state.story.route === 'mission01' ? 'MISSION 01　JRAに損させろ' : state.story.completed ? '序章 クリア済み' : `序章　俺の金を返せ（${position.index+1}/${position.total}）`) : 'セーブデータがありません';
  const missionUnlocked = ['mission02','mission03','mission04','mission05','mission06','mission07','mission08','mission09','mission10','mission11','mission12','mission13','mission14','mission15'].includes(state.story?.route);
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
    ${missionUnlocked ? '<a class="menu-button secondary" href="#/minigames"><span class="menu-symbol" aria-hidden="true">✏️</span><span class="menu-text">ミニゲーム<small>本編の進行を変えずに遊ぶ</small></span><span aria-hidden="true">›</span></a>' : ''}
    <a class="menu-button secondary compact" href="#/chapters"><span class="menu-symbol" aria-hidden="true">▤</span><span class="menu-text">物語の目次</span><span aria-hidden="true">›</span></a>
    <a class="menu-button secondary compact" href="#/settings"><span class="menu-symbol" aria-hidden="true">⚙</span><span class="menu-text">設定</span><span aria-hidden="true">›</span></a>
    <p class="save-note">登録不要・プレイデータは自動保存</p>
    ${state.errors.story ? '<p class="notice" role="status">ストーリーの保存・読み込みに問題が発生しました。</p>' : ''}
  </nav>
  <div class="development"><a href="./index.html#/title">新ストーリー版へ戻る ›</a><br><a href="#/counter">開発基盤テスト（旧カウンター） <span aria-hidden="true">›</span></a></div>`;
}
