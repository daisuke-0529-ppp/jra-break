// 序章の入口のみ。ノベルエンジン・本文は後続バージョンで実装。
export function prologuePage(state) {
  return `<section class="content-page"><p class="section-label">序章</p><h1>俺の金を返せ</h1>
  <div class="story-preview"><p>毎週末、競馬場に通っていた主人公。</p><p>今週こそは勝てる。<br>来週こそは取り返せる。</p><p>そう信じて馬券を買い続けた結果、財布の中身は空っぽになっていた。</p></div>
  <p class="development-note">序章の入口まで実装済み。ストーリー本編は次の開発工程で追加します。</p>
  ${state.errors.story ? '<p class="notice" role="status">自動保存できませんでした。</p>' : '<p class="save-note" role="status">進行状況を自動保存しました。</p>'}
  <a class="menu-button secondary" href="#/title"><span>タイトルに戻る</span><span aria-hidden="true">›</span></a></section>`;
}
