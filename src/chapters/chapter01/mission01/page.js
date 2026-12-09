// ミッション入口のみ。ゲーム本体と得点計算は次の工程で追加する。
export function mission01Page(state) {
  return `<section class="mission-page">
    <p class="section-label">第一章　競馬民、権力者になる</p>
    <div class="mission-banner"><span>MISSION 01</span><h1>JRAに損させろ</h1></div>
    <div class="mission-intro"><img src="./assets/images/title-hero.svg" alt="主人公（仮イラスト）"><p>まずは、小さな一歩からだ！</p></div>
    <h2>ミッション内容</h2>
    <p>3つの架空のミニゲームに挑戦しよう。</p>
    <ol class="mission-list"><li><span aria-hidden="true">✏️</span>マークシート・鉛筆</li><li><span aria-hidden="true">🍵</span>無料給茶機</li><li><span aria-hidden="true">🧻</span>トイレットペーパー</li></ol>
    <p class="development-note">ミニゲームは開発中です。今回はミッション開始画面まで実装しています。すべてフィクションの演出です。</p>
    <button type="button" class="menu-button primary" disabled><span>ミニゲーム開始（開発中）</span><span aria-hidden="true">›</span></button>
    <p class="save-note" role="status">${state.errors.story ? '自動保存できませんでした。' : '進行状況は自動保存されます。'}</p>
    <a class="novel-home" href="#/title">タイトルに戻る</a>
  </section>`;
}
