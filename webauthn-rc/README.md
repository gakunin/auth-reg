# WebAuthnレスポンスチェッカー

https://level2.gakunin.jp/webauthn-rc/ で公開しているツールのソースです。
[webauthn-viewer](https://github.com/inabajunmr/webauthn-viewer)（MIT License）をもとに改変しています。

## ビルド

Node.js 22 で確認しています。

```
cd webauthn-rc
npm ci --ignore-scripts
npm run build
```

ビルド結果は `docs/webauthn-rc/` に出力されます。GitHub Actions ではビルドしないため、
ソースを変更したら、ビルド結果も一緒にコミットしてください。

## 注意

- `docs/webauthn-rc/` はビルドのたびに作り直されます。直接編集せず、こちらを編集してください。
- `config.yml`、`LICENSES.txt`、`index.html` は `public/` にあります。
- ライブラリを追加・変更したときは、`public/LICENSES.txt` も更新してください。
- `config.yml` の初期値を変えるときは、読み込めない場合の予備である `src/config.js` の初期値も揃えてください。
- `package.json` の `overrides` は、`@vue/cli-service` が古い版を指定しているライブラリを、脆弱性の修正版に上げるためのものです。`@vue/cli-service` が対応したら削除できます。
