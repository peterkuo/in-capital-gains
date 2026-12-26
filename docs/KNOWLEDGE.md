# in-capital-gains 專案知識庫

> 專案隔離知識庫：僅記錄 `in-capital-gains` 專屬願景、法規模型真相與開發決策。

## 🎯 願景、憲法與真人原話
- **產品定位**：印度股票與房產資本利得稅（IN STCG & LTCG Tax Calc），屬於 (A) 類硬法規／硬格式地區限定 App（`data-region="IN"`）。
- **核心痛點**：解決印度 2024–25 預算案（Finance (No. 2) Act, 2024）修法後之資本利得稅計算與房產雙軌比較痛點：股票 STCG 20% (<12m)、LTCG 12.5% (>₹1.25L 免稅額)，以及房產 LTCG 在「12.5% 無指數化」與「20% 含 CBDT CII 物價指數化（2024-07-23 前取得之祖父條款）」間之最低稅負自動試算。
- **品味與隱私底線**：遵循 `webapp-kit/docs/TASTE.md`，零廉價 emoji、等寬數字（`tabular-nums`）、零外部 CDN、全本機計算、不追蹤使用者金額輸入。

## 💡 給人看的技術真相與決策依據
- **印度數字格式獨立實作**：為了避免無頭瀏覽器或不同系統對 `Intl.NumberFormat('en-IN')` 實作細微差異，`calc.js` 採純 JS `formatIndianNumber` 實作 `12,50,000`（千位後每兩位一逗號）與 `Lakh (L) / Crore (Cr)` 換算，確保 100% 離線穩定一致。
- **CBDT CII 物價指數化年份**：完整收錄 FY 2001-02 (`100`) 至 FY 2024-25 (`363`)、FY 2025-26 (`376`, Notification 70/2025) 與 FY 2026-27 (`384`, Notification 85/2026)。
- **祖父條款虧損不可結轉提示**：當 20% 指數化讓帳面獲利變成指數化虧損時，依 Finance Act 2024 但書稅額為 ₹0，但超額指數化虧損不可結轉（carry forward），畫面會顯示明確提示橫幅。
- **4% Health & Education Cess 預設納入且可切換**：依印度所得稅法標準預設納入 4% Cess，並在「？」說明彈窗提供切換「僅看基本稅率 vs 含 4% Cess」選項。

## ⭐ 核心決策與踩坑解法
- **雙導流按鈕分流**：`#moreApps` 置於「？」彈窗底部 `#feedback` 旁（`https://peterkuo.github.io/webApps/`），`#share` 置於「？」彈窗頂端，主畫面保持極簡試算焦點。

## 📥 近期收件區
- 2026-12-27：v001 · Beta 初版建立與驗收通過。
