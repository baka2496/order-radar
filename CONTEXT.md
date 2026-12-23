# 專案開發交接紀錄 (CONTEXT.md)

## 專案概述
- **專案名稱**：接單雷達 (Order Radar)
- **用途**：臺灣外送員接單成本與實質時薪試算、GPS 即時車速、政府公開固定執法設備（測速照相、科技執法）安全提醒與數據去識別分析。
- **最新狀態**：
  - `origin/codex/expo-go-sdk54` 分支已完全合併至 `main` 主分支。
  - 整合了全螢幕 Map-First 雷達儀表板（今日儀表、單量統計、圖層切換、自訂標記）。
  - 已排除衝突並全面驗證雙端建置與測試。
  - `main` 分支已成功推送到遠端 GitHub 倉庫 (`origin/main`)，保持最新狀態。

## 雙端執行與測試
- **Web 端** (`app/`, 埠號 `3000`)：`npm run dev` / `npm test`（6/6 通過）
- **Mobile 端** (`mobile/`, 埠號 `8081`)：`npx expo start --web` / `npm test`（8/8 通過）

## 2026-08-29 公開作品準備
- 根目錄與 Mobile README 已改為英文，供 GitHub 作品集與課程評閱使用。
- 使用 Gitleaks 8.30.1 掃描完整 Git 歷史（18 commits），未發現密鑰或憑證。
- 修正 `mobile/package-lock.json` 與 `package.json` 不同步，`npm ci` 已可重現安裝。
- Web：`npm test` 通過（6/6），production build 成功。
- Mobile：TypeScript 檢查通過、Vitest 通過（8/8）、iOS bundle 匯出成功。
- npm audit 仍回報根目錄 21 個與 Mobile 17 個相依套件弱點；未執行可能造成 breaking changes 的 `npm audit fix --force`。

## 2026-12-23 README 筆數更正
- README、`mobile/README.md` 與 GitHub 簡介的執法設備筆數由 1,849（2026-08-15 舊快照）改為 2,288，與 `mobile/assets/enforcement.json`（2026-08-26 快照）一致。
- 新增 `tests/readme-facts.test.mjs`：README 筆數與快照檔不同時，`npm test` 會失敗。重跑 `npm run data:mobile` 後，請一併更新兩份 README 與 GitHub 簡介。

## 2026-12-23 Next.js 安全性升級
- `next`、`eslint-config-next` 由 16.4.2 升到 16.5.3。16.4.5 與 16.5.2 為安全性版本；其中 16.5.2 的 5 個高風險公告影響 16.0.0～16.5.1（含 16.4.2），但 `npm audit` 沒有列出，升級時請一併看 Next.js 的發行說明。
- 網站執行時用到的 `zod`、`source-map-js`、`semver`、`baseline-browser-mapping` 一併更新到修正版。
- `package.json` 新增 `overrides`：`@netlify/database` 的 `ws` 指定 `^8.23.0`。原因是 `@cloudflare/vite-plugin` 與 `miniflare` 把 `ws` 鎖在 8.18.0，資料庫套件會跟著用到舊版。日後移除或升級這兩個套件後，可拿掉這段。
- `npm audit --omit=dev`：6 個有弱點的套件降為 0。開發工具仍有 27 個，主要來自舊 Workers 環境的 `vinext`、`vite`、`wrangler`、`@cloudflare/vite-plugin`，本次未動。
- 驗證：lint、production build、`npm test`（9/9）通過；新舊版在電腦與手機寬度逐頁比對文字與試算結果一致。
- `next dev` 會自動在 `AGENTS.md` 加入給 AI 的規則區塊，本次未提交。
- 正式網站當時由 `codex/expo-go-sdk54` 分支部署；同日稍後已改為 `main`，見下方紀錄。

## 2026-12-23 Netlify 自動部署修復
- GitHub 帳號由 `baka9881` 改名為 `baka2496` 後，Netlify 的 repository 設定仍是舊名稱，推送不會觸發建置。已改為 `baka2496/order-radar`，建置指令、部署金鑰與環境變數不變。
- 部署分支由 `codex/expo-go-sdk54` 改為 `main`：合併或推送到 `main` 就會自動更新正式網站。舊分支保留在 GitHub，不再觸發部署。
- `mobile/app.json` 的 `owner: baka9881` 是 Expo 帳號，與 GitHub 無關，未更動。
- 正式網站已更新為 Next.js 16.5.3，`/api/health` 回報資料庫正常。
