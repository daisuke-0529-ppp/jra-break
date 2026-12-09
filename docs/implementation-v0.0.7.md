# Ver.0.0.7 序章演出・ミッション接続

## 編集方法
- `src/data/scenarios/prologue.js` の `text` を変更。`\n` が改行。バッククォートで複数行も記述できる。
- `visual.type` は画面演出の識別子、`visual.icon` は仮アイコン、`visual.label` は演出用の文字。`effect` は enter/pop/drop/shake のいずれか。
- `backgroundImage` と `character.image` は相対パス `./assets/...` で指定可能。画像は同じパスに配置する。背景画像がなくても CSS による演出を表示する。
- `src/styles/novel.css` でフォント・余白・色・演出を変更。`src/components/novel.js` に共通表示と文字送り（32ms/文字）。
- 公開済みのシナリオIDと場面IDはセーブ互換性のため維持する。

## 進行と保存
序章の完了画面から「ミッションへ進む」を押すと `#/mission01` へ遷移する。`datou-jra:story:v1` の route を mission01 に更新する。完了済みの序章でない場合はアクセスを拒否する。旧版のカウンター・設定キーと形式は変更なし。新規開始で物語進行を初期化する。ミニゲーム開始ボタンは未実装のため無効。

## 検証
- `npm test`：22件（既存15件＋新規7件）。
- Chromium：data URL化したES Modules、CSS、仮の保存領域、埋め込み画像で9場面、改行、文字送り、進行復元、通常終了とスキップ、ミッション接続・ロック、旧カウンター、幅320/390/768/1440pxのはみ出しを確認。
- HTTPアクセスは環境の制限で失敗。実際のGitHub Pages、Safari実機、実localStorageの永続性は未検証。
- 演出用画像は既存の主人公SVGと絵文字/CSSの仮素材。BGM・本格背景・ミニゲーム本体は対象外。

## 公開手順
ZIPを解凍し中身をリポジトリのルートに上書きアップロード。既存READMEは保持。更新後、序章の最初から開始し、9場面の演出・改行、ミッション遷移、再読み込み、タイトルからの再開を確認する。
