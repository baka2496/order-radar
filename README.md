# 接單雷達（Order Radar）

![Next.js](https://img.shields.io/badge/Web-Next.js_%2B_Netlify-000000?logo=nextdotjs&logoColor=white)
![Expo](https://img.shields.io/badge/Mobile-Expo_SDK_54_%2F_React_Native-4630EB?logo=expo&logoColor=white)
![Taiwan Couriers](https://img.shields.io/badge/適用對象-台灣外送夥伴-10B981)
![CI](https://img.shields.io/badge/CI-Web_%2B_Mobile_Validation-3B82F6)

> **跑單不靠猜，每張單先看懂！專為台灣外送員打造的接單利潤試算、即時紅黃綠判單與道路固定執法設備提醒工具，包含網站版與 iOS／Android 手機 App。**

🌐 **線上正式網站**：[order-radar-tw.netlify.app](https://order-radar-tw.netlify.app)（最新部署架構見 [NETLIFY_MIGRATION.md](./NETLIFY_MIGRATION.md)）

![接單雷達：真實淨利一眼看懂](public/og.png)

## 視覺預覽（線上網站 ＆ 手機 App 概念展示）

| 線上網站實機首頁（`order-radar-tw.netlify.app`） | 行動端「接／看／拒」即時判單 | 行車安全與固定執法提醒 |
| :---: | :---: | :---: |
| ![接單雷達網站首頁實機截圖](docs/preview-web.png) | ![接單雷達手機判單圖](public/og-mobile-app.png) | ![接單雷達安全導航圖](public/og-navigation.png) |

## 這個專案幫外送員解決什麼問題？

| 核心功能 | 實際怎麼運作 |
| --- | --- |
| **真實淨利試算** | 輸入單價、距離、預估時間與回程空返情境，扣除油資（如勁戰七代 125／92 無鉛）與成本，立刻算出每小時真實淨時薪與每公里單價。 |
| **Android 裝置端 OCR 即時判單** | 搭配浮動「**接／看／拒**」紅黃綠判斷卡與 Uber Driver 通知偵測，約 1 秒內自動判讀新單；**辨識全在手機內完成，原始畫面與通知文字絕不留檔、不上傳**。 |
| **1,849 筆固定測速／執法離線提醒** | 整合政府公開固定執法設備資料並打包離線快照，行車前景／授權背景定位提供語音與震動提醒。 |
| **雙端架構與隱私設計** | 根目錄為 Next.js + Netlify（Postgres + Identity）網站與 API；`mobile/` 為 Expo／React Native 手機 App（支援 Apple Maps 與 EAS 雲端建置，Windows 免 Mac 即可開發送審）。 |

## 雙端系統架構

```mermaid
flowchart LR
    GOV["政府公開固定執法資料
(1,849 筆)"] --> WEB["Next.js 網站 & API
(Netlify + Postgres)"]
    WEB -->|"離線快照同步
npm run data:mobile"| MOB["Expo / React Native App
(iOS Apple Maps / Android)"]
    MOB --> OCR["Android 裝置端 OCR
(畫面不離機、不上傳)"] --> CARD["浮動「接 / 看 / 拒」判斷卡"]
    MOB --> RADAR["GPS 速度與固定測速
語音 / 震動提醒"]
```

## 快速開始（Quick Start）

需求：Node.js `>= 22.13.0`

### 網站端（Next.js + Netlify）

```bash
npm install
npm run dev
npm run build
```

### 手機 App（`mobile/`）

```bash
cd mobile
npm install
npm run validate
npm start
```

> 背景定位與 Android 即時自動判單包含原生程式碼，無法只靠 Expo Go 驗證，必須使用 EAS 建置安裝至實機。完整流程見 [mobile/README.md](./mobile/README.md) 與 [mobile/APP_STORE_CHECKLIST.md](./mobile/APP_STORE_CHECKLIST.md)。

## 網站目錄結構

- `app/`：Next.js 頁面與 Route Handlers（`app/api/enforcement` 彙整政府固定執法資料；`app/privacy`、`app/terms`、`app/support` 為 App Store 政策頁面）
- `mobile/`：Expo SDK 54／React Native 行動端原始碼與離線執法點位快照
- `netlify/database/migrations/`：Netlify Postgres 資料庫遷移檔
- `db/schema.ts`、`drizzle.config.ts`：資料表定義與遷移設定

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: verify the Next.js build output
- `npm test`: build the website and verify rendered product routes
- `npm run db:generate`: generate Drizzle migrations after schema changes
- `npm run data:mobile`: refresh the mobile offline enforcement snapshot while the local website API is running

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [Drizzle D1 Guide](https://orm.drizzle.team/docs/get-started/d1-new)

<details>
<summary>歷史紀錄：舊版 Cloudflare Workers / ChatGPT Sites 認證說明（已遷移至 Netlify，不適用新部署）</summary>

## Workspace Auth Headers

Signed-in visitors receive both `oai-authenticated-user-id` and `oai-authenticated-user-email`. Private Sites require every visitor to sign in; public Sites may also have anonymous visitors, for whom neither header is present.

The user ID is stable for the same user on the same Site and different across Sites. Email and name are intended for display or contact purposes.

SIWC-authenticated workspace sites may also receive
`oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty
`name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by
`oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const userId = requestHeaders.get("oai-authenticated-user-id");
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Optional Dispatch-Owned ChatGPT Sign-In

Import the ready-to-use helpers from `app/chatgpt-auth.ts` when the site needs
optional or required ChatGPT sign-in:

- Use `getChatGPTUser()` for optional signed-in UI.
- Use `requireChatGPTUser(returnTo)` for server-rendered pages that should send
  anonymous visitors through Sign in with ChatGPT.
- Use `chatGPTSignInPath(returnTo)` and `chatGPTSignOutPath(returnTo)` for
  browser links or actions.
- Pass a same-origin relative `returnTo` path for the destination after sign-in
  or sign-out. The helper validates and safely encodes it.
- Mark protected pages with `export const dynamic = "force-dynamic"` because
  they depend on per-request identity headers.

Dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, `/callback`, the
OAuth cookies, and identity header injection. Do not implement app routes for
those reserved paths. Routes that do not import and call the helper remain
anonymous-compatible.

SIWC establishes identity only; it does not prove workspace membership. Use the
Sites hosting platform's access policy controls for workspace-wide restrictions,
or enforce explicit server-side membership or allowlist checks.

Use SIWC for account pages, user-specific dashboards, saved records, and write
actions tied to the current ChatGPT user. Leave public content anonymous.

</details>
