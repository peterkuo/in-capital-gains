# in-capital-gains 接手紀錄

## 專案定位與地區標記
- **產品名稱**：IN STCG & LTCG Tax Calc（中文：印度股票與房產資本利得稅）
- **Slug / Repo**：`in-capital-gains` / `peterkuo/in-capital-gains`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`IN`**（India，公開清單 `webApps` 標記 `data-region="IN"`）。
- **語系政策**：產品內文 UI 支援印度官方主語系 **`hi`（印地文）** 與 **`en`（英文）**，其餘首選語系自動回退 `en`；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並註明適用印度（India / IN）。
- **目前版本**：**`v001 · Beta`**（`version.js` 為 `v001`，頁首低調純文字顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 已執行 `node tools/icons.mjs` 產生圖示（180 / 192 / 512 px）及 `node tools/prepare-preview.mjs` 確認 `v001` 並產出零 CDN 單檔 `offline.html`。
- `offline.html` 僅保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）精確白名單外部連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs in-capital-gains --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs in-capital-gains
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **本機 Git 狀態**：已初始化獨立 Git（分支 `main`）並完成本機 `v001 · Beta` 提交，工作區乾淨。
- **GH 單線發布狀態**：依產線解耦規範，本對話不執行 `gh repo create`、`git push` 或 Pages 啟用；**待 GH 發布員統一建倉（`peterkuo/in-capital-gains`）、推送 `main`、啟用 Pages（`https://peterkuo.github.io/in-capital-gains/`）並投遞 `directory-queue`（標註 `data-region="IN"`、`Beta` 標籤）**。
- **Local 測試清單**：已透過 `catalog.mjs --add in-capital-gains "IN STCG & LTCG Tax Calc"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 180 / 192 / 512 px 圖示）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步建置零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 股票 STCG 20% / LTCG 12.5% + ₹1.25L 免稅額 / 虧損邊界 / 房產 STCG 級距 / 房產 LTCG 12.5% vs 20% CBDT CII 指數化與祖父條款虧損提示 / 印度逗號格式、`(A)` 類 `hi`+`en` 語系回退、18 語系 `directory-names.json`、`#moreApps` 與 `#feedback` 離線白名單、SW 一致性與無孤兒控件）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs in-capital-gains --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs in-capital-gains`：PASS（5/5 gates，含潔淨載入、損毀 `localStorage` 自癒、桌機/手機直橫 3 視口零溢位、離線互動與連點防護）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`en`/`hi`、`file://offline.html`、Equity/Property 切換、`?` 彈窗 `#share`/`#moreApps`、Reset+Undo）：ALL PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 法規依據：India Finance (No. 2) Act, 2024（post-Budget 2024-25，2024-07-23 起生效，續用於 FY 2025-26 / 2026-27）：
  - Equity STCG (`< 12m`)：20% u/s 111A
  - Equity LTCG (`≥ 12m`)：12.5% u/s 112A（超出 ₹1,25,000 年度免稅額部分）
  - Property STCG (`< 24m`)：依個人所得稅級距（Slab rate）
  - Property LTCG (`≥ 24m`)：12.5% 無指數化，或 2024-07-23 前取得之居民個人/HUF 可擇低適用「20% 含 CBDT CII 指數化」（含 FY 2024-25 = 363、FY 2025-26 = 376、FY 2026-27 = 384）
  - 標準 4% Health & Education Cess（預設納入，可於「？」切換檢視）

## 已知限制與下一步
- 不包含 Surcharge（高所得附加稅）、Section 54/54EC 再投資免稅、NRI TDS 與基礎免稅額未用盡抵減。
- 待 GH 發布員統一建倉與上線後，轉正移除 `Beta` 標記前可補齊 5 角色黑盒假人驗貨（Persona QA）並評估是否擴充全 18 語系 UI。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T02:08:20.021Z
- **GitHub 儲存庫**：https://github.com/peterkuo/in-capital-gains（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/in-capital-gains/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs in-capital-gains --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 本機候選增量

phase6 wave5 IN-CAPITAL-GAINS-P3-001 應計 1 盧比與稅額零缺取整提示 local_candidate。Chrome 網頁、離線與邊界恢復證據見 _codex-review/lifecycle-20261229/phase6/wave5/T4/in-capital-gains.json。保留既有工作，未提交、發布或獨立驗收。

## 本機交接

phase9 T4 v003 本機靜態增量。0 錯誤、9 警告 → 0 錯誤、2 警告。LAW_META、複核期限缺完整適用起訖、原始複核日及官方依據，兩項保留待查。 Chrome 桌機與手機尺寸、網頁與離線證據見 _codex-review/lifecycle-20261229/phase9/T4/in-capital-gains.json。未提交、發布或獨立驗收。

## v003 T3-LOW #27 法規修正與 `calculator-kit v1.2` 升級（2027-01-01）
- **法規修正**：補齊 `holdingMonths` 整數月輸入與嚴格法定邊界（股票 `> 12` 個月為 Sec 112A LTCG、`≤ 12` 個月為 Sec 111A STCG，修復原滿 12 個月誤判為 LTCG 之 Case 4；不動產 `> 24` 個月為 Sec 112 LTCG、`≤ 24` 個月為 STCG 所得稅級距）；全數採整數 paise `HALF_UP` 運算。
- **架構升級**：升級至鎖定版 `calculator-kit v1.2`（`v1.1.0-shell` + `shell.lock.json`）、單一來源 `tools/calculator-kit/descriptor.json` 編譯 `calc.js` + `calc-descriptor.js`、英／印／繁三語 UI、34 組獨立手算 Oracle（`tools/oracles/compact.json` → `index.json` + `r230-probes.json`）與完整 [test-profile.json](../tools/test-profile.json)（`v003` confirmed）。
- **法規規格**：[LAW-SPEC.md](./LAW-SPEC.md) 狀態晉升為 `R0-VERIFIED`（Section 5 清零）。

