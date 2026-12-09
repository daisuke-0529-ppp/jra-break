export function settingsPage(state) {
  return `<section class="content-page"><p class="section-label">ゲームメニュー</p><h1>設定</h1>
  <label class="setting-row"><span>本文の文字を大きくする</span><input id="large-text" type="checkbox" ${state.settings.largeText ? 'checked' : ''}></label>
  <p class="save-note" id="settings-status" role="status">${state.errors.settings ? '設定を保存・読み込みできませんでした。' : '設定は自動保存されます。'}</p>
  <p class="development-note">セーブデータは端末内に保存されます。サイトデータを消去すると失われる場合があります。</p>
  <a class="menu-button secondary" href="#/title"><span>タイトルに戻る</span><span aria-hidden="true">›</span></a></section>`;
}
