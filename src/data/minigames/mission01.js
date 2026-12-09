// 金額は架空のゲーム内スコア。現実の費用を表すものではない。
export const rounds = Object.freeze([
  Object.freeze({id:'pencil', title:'マークシート・鉛筆', icon:'✏️', mode:'tap', unit:2, instruction:'画面の鉛筆ボタンを連打！', button:'タップ！', theme:'pencil'}),
  Object.freeze({id:'tea', title:'無料給茶機', icon:'🍵', mode:'tap', unit:3, instruction:'ゲーム内の「濃いめ」ボタンを連打！', button:'濃いめ', theme:'tea'}),
  Object.freeze({id:'paper', title:'トイレットペーパー', icon:'🧻', mode:'swipe', unit:4, instruction:'ロールを上下にスワイプ！ PCはドラッグ。', button:'上下にスワイプ', theme:'paper'})
]);
