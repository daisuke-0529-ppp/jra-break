export function titlePage(state) {
  return `<section class="title-hero" aria-labelledby="game-title">
    <p class="hero-kicker"><span></span> 競馬政治経営シミュレーション <span></span></p>
    <h1 id="game-title" class="game-logo">打倒<span>JRA</span><b aria-hidden="true">!</b></h1>
    <div class="finish-line" aria-hidden="true"></div>
    <p class="hero-copy">俺の金を、返せ。</p>
    <p class="hero-sub">一人の競馬民による、壮大な取り立ての物語。</p>
  </section>
  <nav class="title-menu" aria-label="ゲームメニュー">
    <button type="button" class="menu-button primary" data-action="start"><span>はじめから</span><span aria-hidden="true">›</span></button>
    <button type="button" class="menu-button secondary" data-action="continue" ${state.story ? '' : 'disabled'}><span>つづきから<small>${state.story ? '序章　俺の金を返せ' : 'セーブデータがありません'}</small></span><span aria-hidden="true">›</span></button>
    <a class="menu-button secondary compact" href="#/settings"><span>設定</span><span aria-hidden="true">›</span></a>
    <p class="save-note">プレイデータはこのブラウザに自動保存されます。</p>
    ${state.errors.story ? '<p class="notice" role="status">ストーリーの保存・読み込みに問題が発生しました。</p>' : ''}
  </nav>
  <div class="development"><a href="#/counter">開発基盤テスト（旧カウンター） <span aria-hidden="true">›</span></a></div>`;
}
