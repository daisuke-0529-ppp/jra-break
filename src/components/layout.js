export function layout(content, version) {
  return `<header class="site-header"><a class="brand" href="#/title" aria-label="打倒JRA タイトルへ">打倒<span>JRA</span></a><span class="header-note">競馬政治経営シミュレーション<br>Ver.${version}</span></header>
  <nav class="quick-nav" aria-label="共通メニュー"><a href="#/chapters">▤ 物語の目次</a><a href="#/title">タイトル</a></nav>
  <main id="main-content" class="main-content" tabindex="-1">${content}</main>
  <footer class="site-footer"><p>このゲームはフィクションです。実在の団体とは関係ありません。</p><p>Ver.${version} <span aria-hidden="true">｜</span> 開発版</p></footer>`;
}
