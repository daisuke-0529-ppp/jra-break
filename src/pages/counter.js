export function counterPage(state) {
  return `<section class="content-page counter-page"><p class="section-label">開発基盤テスト</p><h1>旧カウンター</h1>
  <output id="count" aria-label="現在の数字" aria-live="polite">${state.counter}</output>
  <button class="menu-button primary" type="button" data-action="increment" id="increment"><span>増やす</span><span aria-hidden="true">＋</span></button>
  <p id="counter-status" class="notice" role="status">${state.errors.counter ? '保存データを読み込めませんでした。' : ''}</p>
  <a class="menu-button secondary" href="#/title"><span>タイトルに戻る</span><span aria-hidden="true">›</span></a></section>`;
}
