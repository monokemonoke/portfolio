# monokemonoke

`docs/` が公開ファイルです。main への push で GitHub Pages に配信します。
ローカルでは `python3 -m http.server 8080 --directory docs` を実行し、http://localhost:8080/ を開きます。

## ブログを書く

1. `docs/blog/template.html` を同じフォルダに記事名でコピーします（例 `notes.html`）。
2. noindex の meta タグを削除し、title、time、h1、本文を編集します。
3. トップと Blog の一覧に `<li><a href="notes.html"><time datetime="2026-12-13">2026/12/13</time>記事名</a></li>` を追加します。トップではリンク先を `blog/notes.html` にします。サイトマップは手動更新です。

共通の見た目は `docs/style.css` で調整します。ナビゲーションは各ページ、記事一覧はトップと Blog の両方にあります。
