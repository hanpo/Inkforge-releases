# Inkforge — Releases

> 賽博龐克調性的 macOS Markdown 編輯器 · 公開 release artifacts
> A cyberpunk-flavored macOS Markdown editor · public release artifacts
> サイバーパンク風味の macOS Markdown エディタ · 公開リリース成果物

- 🌐 **Landing page:** <https://hanpo.co/Inkforge-releases/>
- ⬇ **Latest release:** <https://github.com/hanpo/Inkforge-releases/releases/latest>
- 🐛 **Issues / feedback:** <https://github.com/hanpo/Inkforge-releases/issues>

---

## 繁體中文

### 這個 repo 是什麼

這裡只放 Inkforge 的 release artifacts(DMG、`appcast.xml`、release notes)與官網頁面。Inkforge 的原始碼在另一個私有 repo。

### 內容

| 路徑 | 用途 |
|---|---|
| `index.html`、`assets/` | GitHub Pages landing page(中／英／日) |
| `404.html` | 賽博龐克風 404 頁 |
| `releases/` (GitHub Releases 分頁) | DMG 下載與 `appcast.xml` |

### Sparkle 自動更新

Inkforge 透過 [Sparkle](https://sparkle-project.org/) 檢查更新,EdDSA 公鑰:

```
d6Gp6nrjWs4GBiKFZKdJ8Bt9if1dordUD7AkwpHm5BQ=
```

每次 release 都會以對應私鑰簽署,Sparkle 會在客戶端驗證簽章後才允許安裝。

### 隱私

- 不收集任何遙測或使用資料
- 沒有帳號系統
- 唯一的網路連線是 Sparkle 檢查更新

### License

App 為閉源軟體,DMG 散佈授權見每個 release 的 release notes。本 repo 內 landing page 原始碼以 MIT License 釋出(若你想參考做你自己的賽博龐克風頁面)。

---

## English

### What is this repo

This repo holds only Inkforge's release artifacts (DMG, `appcast.xml`, release notes) plus the landing page. Inkforge's source code lives in a separate private repo.

### Layout

| Path | Purpose |
|---|---|
| `index.html`, `assets/` | GitHub Pages landing (zh / en / ja) |
| `404.html` | Cyberpunk-themed 404 page |
| `releases/` (GitHub Releases tab) | DMG downloads + `appcast.xml` |

### Sparkle auto-update

Inkforge uses [Sparkle](https://sparkle-project.org/) for updates with an EdDSA public key:

```
d6Gp6nrjWs4GBiKFZKdJ8Bt9if1dordUD7AkwpHm5BQ=
```

Every release is signed with the matching private key. Sparkle verifies the signature on the client before allowing the install.

### Privacy

- Zero telemetry or usage analytics
- No accounts
- The only network call is Sparkle's update check

### License

The app itself is closed-source; redistribution terms are in each release's notes. The landing page source in this repo is released under the MIT License — feel free to fork it for your own cyberpunk-flavored page.

---

## 日本語

### このリポジトリについて

ここには Inkforge の release artifacts(DMG、`appcast.xml`、リリースノート)と公式サイトページのみ置いてあります。Inkforge のソースコードは別のプライベートリポジトリにあります。

### 構成

| パス | 用途 |
|---|---|
| `index.html`、`assets/` | GitHub Pages ランディング(中 / 英 / 日) |
| `404.html` | サイバーパンク風 404 ページ |
| `releases/` (GitHub Releases タブ) | DMG ダウンロード + `appcast.xml` |

### Sparkle 自動アップデート

Inkforge は [Sparkle](https://sparkle-project.org/) を使い、EdDSA 公開鍵で更新を検証します:

```
d6Gp6nrjWs4GBiKFZKdJ8Bt9if1dordUD7AkwpHm5BQ=
```

各リリースは対応する秘密鍵で署名されます。Sparkle はクライアント側で署名を検証してからインストールを許可します。

### プライバシー

- テレメトリや使用統計は一切収集しません
- アカウント機構はありません
- ネットワーク通信は Sparkle の更新確認のみ

### ライセンス

アプリ本体はクローズドソースです。再配布条件は各リリースノートに記載しています。本リポジトリのランディングページソースは MIT License で公開しています(自分のサイバーパンク風ページを作りたい方はご自由にどうぞ)。
