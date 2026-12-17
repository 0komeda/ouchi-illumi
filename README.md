# Illumination Collection（イルミネーションコレクション）

街のきらめきを、あなたの部屋へ。

全国のイルミネーションスポットを探して、その場所をイメージした光をスマホやPCの画面で部屋に灯すWebアプリです。

## 動かし方

`index.html` 1ファイルで動きます。ビルドは不要です。

- いちばん手軽な方法：`index.html` をブラウザで直接開く（地図はイラスト表示になることがあります。OpenStreetMapは、ファイルを直接開いたページからの読み込みを受け付けないためです）
- VS Codeで開発する場合：拡張機能「Live Server」を入れて、`index.html` を右クリック →「Open with Live Server」
- スマホで試す場合：Live Serverを起動したPCと同じWi-Fiにつなぎ、`http://<PCのIPアドレス>:5500` を開く

Wake Lock API（画面の自動消灯防止）は `https` か `localhost` でないと動きません。スマホで試すときは、GitHub Pagesなどに置くと確実です。

## 画面

URLの `#` で画面を切り替えています。

| 画面 | ハッシュ |
| --- | --- |
| ホーム | `#home` |
| 光を探す（地図・一覧） | `#map` |
| スポット詳細 | `#spot-<スポットID>` |
| おうちイルミ | `#illumi` / `#illumi-<スポットID>` / `#illumi-light-<保存した光ID>` |
| マイコレクション | `#collection` |

## 実装済みのフェーズ

- Phase 1：画面デザイン（クラシックなヨーロッパのクリスマス）
- Phase 2：Canvasの共通描画エンジン（光の玉／グラデーション／星のまたたき／オーロラ／キャンドル）
- Phase 3：スポットと光のレシピの紐づけ、詳細画面からの再生、スワイプでの切り替え
- Phase 4：localStorageでの保存（お気に入り、行った場所、保存した光、前回の設定）
- Phase 5：Leaflet＋OpenStreetMapの地図、エリア・都道府県・キーワード検索、実際の開催情報

## データの追加・更新

`<script>` の中の2つの配列を編集します。

- `spots`：スポット情報。`presetId` で光のレシピと紐づけます
- `presets`：光のレシピ。`effectType`（bokeh / wave / star / aurora / candle）、`backgroundColor`、`palette`、`brightness`、`speed`、`density`、`particleSize`、`twinkleIntensity`

開催情報（期間・時間・料金・URL）は2026年12月13日時点の公開情報です。毎シーズン変わるので、公式サイトで確認してから更新し、`checkedAt` も書き換えてください。確認できていない項目は `null` にしておくと「確認中」と表示されます。

## 地図について

- 地図画像はOpenStreetMapのタイルを使っています。画面右下の著作権表示（© OpenStreetMap contributors）は消さないでください
- OpenStreetMapのタイルは個人利用の範囲なら無料で使えます。アクセスが多くなる公開サービスにする場合は、MapTilerなどのタイル配信サービスへの切り替えを検討してください
- 地図画像を読み込めない環境（オフラインなど）では、自動でイラスト地図に切り替わります

## 保存データ

ブラウザのlocalStorageに `illumination-collection:v1` というキーで保存しています。リセットしたいときは、ブラウザの開発者ツールでこのキーを削除してください。
