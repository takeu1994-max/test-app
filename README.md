# カイケイラボ（請求書・経理・会社数字の無料ツール＆解説）

外部API・サーバー不要の静的HTMLツール。GitHub Pages 等にそのまま置けば動きます。

## 0. ツール一覧（ハブ）（`tools.html`）
- 各ツールへのカード一覧と、差し替え用の「関連情報・おすすめ」案内エリア（プレースホルダー）
- ツールは「請求・報酬まわり」「確定申告まわり」のグループ別に表示
- **ツールの追加方法**：該当グループの `<ul class="tool-list">` 内の `<li>` を1つコピーして書き換え（新グループは `<section class="tool-group">` ごとコピー）、新ツールのページ上部に `<div class="topbar"><a class="back" href="./tools.html">← ツール一覧へ</a></div>` を入れる
- 各ツールの上部「← ツール一覧へ」からここに戻れます

## 1. 源泉徴収・請求額 逆算電卓（`index.html`）
- **報酬 → 手取り**：税抜報酬額から消費税・源泉徴収税（10.21%／100万円超の部分は20.42%）・振込手数料を差し引いた振込額を計算
- **手取り → 報酬**：口座に入ってほしい金額から、必要な税抜報酬額を逆算
- 源泉の対象（税抜／税込）、消費税の端数処理、振込手数料を設定可能。内訳コピー、端末内履歴

## 2. 確定申告 準備・抜け漏れチェッカー（`checklist.html`）
- 働き方・源泉徴収・インボイス・経費メモ・控除・提出方法をタップで選ぶと、準備項目を5カテゴリに整理して表示
- 各項目をタップで「確認済み／未確認」切替、進捗（件数・％）表示、未確認だけ表示、未確認リストのコピー
- 状況とチェックは端末内（localStorage）にのみ保存
- 税額計算や申告要否・控除可否の判断は行わない「準備の目安」ツール
- ページ下部の「関連情報・おすすめ」は差し替え用プレースホルダー（`<a class="slot">` の href・文言を置き換え。アフィリエイトは `rel="sponsored noopener"` と PR 表記を付ける）

## 3. 請求書 記載漏れチェッカー（`invoice-check.html`）
- 書類の種類（請求書／報酬・金額の連絡／見積もり）・インボイス登録・源泉徴収の有無に合わせて、宛先・金額内訳・消費税／源泉徴収・支払条件／振込先・送付前確認の項目を表示
- タップで確認済み切替、進捗表示、未確認のコピー、取引先メモ、「次の書類へ」で毎回リセットして使える
- 記載要件や税務・契約上の判断は行わない見直し用リスト。データは端末内（localStorage）のみ

## 4. 年間収入・経費 振り返りメモ（`income-memo.html`）
- 月ごとの報酬・源泉徴収された額・経費の目安を入力し、年間合計・差引・報酬−経費・平均・最多月と月別の棒グラフを表示
- バックアップの書き出し（JSONファイル／テキストコピー）と読み込み（ファイル／貼り付け）、最終バックアップ日の表示
- 年ごとに記録（1〜3月は前年を初期表示）、報酬の記録方法（税抜／税込）、年間まとめのコピー
- 税額の確定や申告要否の判断は行わない目安メモ。データは端末内（localStorage）のみ

## サイト共通の仕組み
- 公開：Cloudflare Workers（`https://test-app.kaikeilab.workers.dev`）。`main` へのプッシュで自動デプロイ
  - `wrangler.jsonc`：Cloudflareが自動生成していた設定と同じ内容に、`not_found_handling: "404-page"`（存在しないURLで `404.html` を返す）を追加
  - `.assetsignore`：`wrangler.jsonc`・`README.md` を公開しない
- URLは拡張子なしが正式（例：`/tools`）。`.html` 付きは自動で転送される。サイト内リンクも拡張子なしに統一
- SEO：各ページに canonical・OGP（`og-image.png`）・アイコン（`favicon.ico` / `favicon.svg` / `apple-touch-icon.png`）。`sitemap.xml`・`robots.txt`
- `about.html`：運営者情報・免責事項・プライバシーポリシー・お問い合わせ・国税庁リンク
- `site.css`：使い方・FAQ、有料商品の案内枠、フッターリンクの共通スタイル
- **`site.js`：販売ページのURLは先頭の `BOOTH_URL_P1`、お問い合わせフォーム（Googleフォーム）は `SITE.contactUrl` を書き換えれば全ページに反映**
  - お問い合わせ導線：サイト内の「お問い合わせ」リンクはすべて `/about#contact` に集約。フォームを開くボタンは `/about#contact` だけに表示（新しいタブ）
  - BOOTHのURLを使うのは `/templates` の購入ボタンだけ。ツール画面・記事・ツール一覧の小さな案内は `/templates#p1` へ移動する
  - URLが空のあいだは「近日販売予定」、入れると「BOOTHで販売中」＋購入ボタンに切り替わる
  - P2・P3 は `available: false`（準備ができたら `true`、`/templates` に商品セクションを追加）
- ページを追加したら `sitemap.xml` にも追記する

## 解説記事
- 一覧：`guides.html` → `/guides`（新しい順のカード。フッター・ツール一覧・申告チェッカーの関連情報・各ツールの「使い方」からリンク）
- 記事：`guides/gensen-invoice.html` → `/guides/gensen-invoice`、`guides/kakutei-junbi.html` → `/guides/kakutei-junbi`、`guides/tatekae-kotsuhi.html` → `/guides/tatekae-kotsuhi`、`guides/menzei-invoice.html` → `/guides/menzei-invoice`、`guides/mitsumori.html` → `/guides/mitsumori`、`guides/nyukin-check.html` → `/guides/nyukin-check`、`guides/okurikata.html` → `/guides/okurikata`、`guides/shimebi-site.html` → `/guides/shimebi-site`、`guides/okane-wakekata.html` → `/guides/okane-wakekata`、`guides/uketori-seikyusho.html` → `/guides/uketori-seikyusho`、`guides/kaisha-suji.html` → `/guides/kaisha-suji`、`guides/kanjo-kamoku.html` → `/guides/kanjo-kamoku`、`guides/sonekibunki.html` → `/guides/sonekibunki`
- ツール一覧（`tools.html`）の「解説記事」は新しい順に最大4本。記事を足したら、いちばん上に追加して古いものを外す
- 記事の見た目は共通の `article.css`
- **記事を追加する手順**：①`guides/` に既存記事をコピーして新しいHTMLを作る（canonical・og:url・JSON-LDのURLも書き換え）②`guides.html` のリストのいちばん上に `<li>` を1つ追加 ③`sitemap.xml` に追記 ④必要ならツール一覧・申告チェッカーの「関連情報・おすすめ」に `<a class="slot">` を追加（コメントのひな形あり。PR枠は「PR」表記と `rel="sponsored noopener"` 必須）

## 画面の役割（ツールと記事の分け方）
- **共通ヘッダー**（全ページ）：サイト名＋タブ「ツール（/tools）」「解説記事（/guides）」「テンプレート（/templates）」。今いる場所のタブに `aria-current="page"`
- **ツール画面**（/・/invoice-check・/income-memo・/checklist）：ツール本体 → 使い方・FAQ → 「あわせて使える」（関連記事1本＋有料テンプレートの小さな案内）→ フッター。ツール本体の中に宣伝や記事は置かない
- **ツール一覧**（/tools）：ツール4つ → 有料テンプレート（小さな案内）→ 解説記事（見出し2本＋記事一覧へ）
- **テンプレート**（/templates）：有料テンプレートの紹介・FAQ・購入ボタン
- **解説記事**（/guides・/guides/*）：記事の中からツールとテンプレートへ案内
- **フッター**：ツール一覧／解説記事／テンプレート／このサイトについて／プライバシーポリシー／お問い合わせ

## 表記のルール
- サイト名は「カイケイラボ」（ヘッダーロゴ・`og:site_name`・構造化データの `WebSite.name`／`publisher.name`）。キャッチフレーズ付きの「カイケイラボ｜請求書・経理・会社数字の無料ツール＆解説」はツール一覧（/tools）の `<title>` と `WebSite.alternateName` に使う
- 各ツール・記事の `<title>` はキーワードを先頭にした32文字前後とし、サイト名は付けない（検索結果ではサイト名が別に表示されるため）。/about のみ「このサイトについて｜カイケイラボ」。`og:title` は `<title>` と同じ
- 源泉徴収の内訳：2026年までは「所得税＋復興特別所得税」、2027年1月以後の源泉徴収からは「所得税＋防衛特別所得税＋復興特別所得税」。合計（10.21%・20.42%）は不変
