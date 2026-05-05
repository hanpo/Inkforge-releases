# Inkforge — Releases

> 賽博龐克調性的 macOS Markdown 編輯器 · 公開 release artifacts

**🌐 Landing page:** https://hanpo.github.io/Inkforge-releases/
**⬇ Latest release:** https://github.com/hanpo/Inkforge-releases/releases/latest
**🐛 Issues / feedback:** https://github.com/hanpo/Inkforge-releases/issues

---

## 這個 repo 是什麼

這裡只放 Inkforge 的 release artifacts（DMG、`appcast.xml`、release notes）與官網頁面。Inkforge 的原始碼在另一個私有 repo 裡。

## 內容

| 路徑 | 用途 |
|---|---|
| `index.html`、`assets/` | GitHub Pages landing page(中／英／日) |
| `404.html` | 賽博龐克風 404 頁 |
| `releases/` (GitHub Releases tab) | DMG 下載與 `appcast.xml` |

## Sparkle 自動更新

Inkforge 透過 [Sparkle](https://sparkle-project.org/) 檢查更新,EdDSA 公鑰:

```
d6Gp6nrjWs4GBiKFZKdJ8Bt9if1dordUD7AkwpHm5BQ=
```

每次 release 都會以對應私鑰簽署,Sparkle 會在客戶端驗證簽章後才允許安裝。

## 隱私

- 不收集任何遙測或使用資料
- 沒有帳號系統
- 唯一的網路連線是 Sparkle 檢查更新

## License

App 為閉源軟體,DMG 散佈授權見每個 release 的 release notes。本 repo 內 landing page 原始碼以 MIT License 釋出(若你想參考做你自己的賽博龐克風頁面)。
