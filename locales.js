'use strict';

const messages = {
  en: {
    title: 'IN STCG & LTCG Tax Calc (India)',
    skipToMain: 'Skip to calculator',
    appName: 'IN STCG & LTCG Tax Calc',
    appSub: 'Sec 112A 12.5% (>12m, ₹1.25L exempt) · Sec 111A 20% (≤12m) · +4% Cess',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML (Ctrl+S)',
    about: 'About',
    close: 'Close',
    lawBadge: 'India FY 2025–26 / 2026–27 · Equity LTCG >12m 12.5% (>₹1.25L) · STCG ≤12m 20% · +4% Cess',
    msTax: 'Total Tax',
    msNet: 'Net Gain',
    msRate: 'Eff. Rate',
    inputsHeading: 'Capital Gains Inputs (FY 2025–26 / 2026–27)',
    resetBtn: 'Reset',
    presetEquityLtcg: 'Equity LTCG ₹3L',
    presetEquityStcg12m: '12m STCG Cliff',
    presetExempt125k: '₹1.25L Exempt',
    presetPropertyLtcg: 'Property >24m',
    lblAssetType: 'Asset Category',
    assetEquity: 'Listed Equity / Equity MF (STT paid · >12m LTCG)',
    assetProperty: 'Immovable Property (Land / Building · >24m LTCG)',
    hintAssetType: 'Equity requires strictly >12 months for LTCG (exact 12m = STCG 20%). Property requires strictly >24 months (exact 24m = STCG at slab).',
    lblHoldingMonths: 'Holding Period (Months)',
    hintHoldingMonths: 'Whole months (0–1200). Equity: ≤12m STCG / >12m LTCG. Property: ≤24m STCG / >24m LTCG.',
    lblNetGain: 'Net Realized Gain (INR ₹)',
    hintNetGain: 'Sale value minus purchase cost and transfer expenses (0.00–10,000,000,000.00, ungrouped).',
    lblExemption: 'Sec 112A ₹1,25,000 LTCG Exemption',
    exAvailable: 'Available — Apply up to ₹1,25,000',
    exExhausted: 'Already Exhausted (₹0)',
    hintExemption: 'Applies only to Listed Equity / Equity MF LTCG (>12 months). Not applicable to STCG or Property.',
    lblSlabRate: 'Income Tax Slab (Property STCG)',
    hintSlabRate: 'Used only when Asset = Property and Holding ≤ 24 months.',
    lblCess: '4% Health & Education Cess',
    cessYes: 'Include 4% Cess (Standard IT Act)',
    cessNo: 'Base Tax Only (Exclude Cess)',
    hintCess: 'Standard 4% cess applies on base tax (12.5% → 13.0%; 20% → 20.8%).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Capital Gains Tax Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiTotalTax: 'Total Tax Payable',
    kpiNetGain: 'Net Gain After Tax',
    kpiTaxable: 'Taxable Gain',
    kpiEffRate: 'Effective Tax Rate',
    breakdownHeading: 'Statutory Tax Breakdown (IT Act 1961)',
    rowClassification: 'Classification & Section',
    rowNetGain: 'Net Realized Capital Gain',
    rowExemption: 'Sec 112A Exemption Applied',
    rowTaxableGain: 'Taxable Capital Gain',
    rowBaseRate: 'Applicable Base Tax Rate',
    rowBaseTax: 'Base Capital Gains Tax',
    rowCess: 'Health & Education Cess (4%)',
    rowTotalTax: 'Total Tax Payable',
    rowNetAfterTax: 'Net Gain Retained After Tax',
    rowEffRate: 'Effective Tax Rate on Gain',
    clsEquityLtcg: 'Long-Term (LTCG > 12m) · Sec 112A',
    clsEquityStcg: 'Short-Term (STCG ≤ 12m) · Sec 111A',
    clsPropertyLtcg: 'Property Long-Term (LTCG > 24m) · Sec 112',
    clsPropertyStcg: 'Property Short-Term (STCG ≤ 24m) · Slab',
    stExempt: 'Tax-free: Gain is fully covered by the ₹1,25,000 Sec 112A exemption (or 0% slab).',
    stZeroGain: '₹0 net capital gain — no capital gains tax payable.',
    stEquityLtcg: 'Listed Equity LTCG (> 12 months): 12.5% u/s 112A on gain above ₹1,25,000 exemption.',
    stEquityStcg: 'Listed Equity STCG (≤ 12 months): 20% flat u/s 111A (no ₹1.25L exemption).',
    stPropertyLtcg: 'Property LTCG (> 24 months): 12.5% flat u/s 112 (post-Budget 2024 rate).',
    stPropertyStcg: 'Property STCG (≤ 24 months): taxed at your selected income tax slab rate.',
    errInvalidInput: 'Invalid input — please check the highlighted field.',
    sourcesHeading: 'Legal Basis (FY 2025–26 / 2026–27) & Scope Limits',
    caveatText: 'For local estimation only under India Income Tax Act 1961 (as amended by Finance (No. 2) Act 2024, effective 23 July 2024 through FY 2026–27). Excludes surcharge, Sec 54/54EC/54F exemptions, pre-23 Jul 2024 property CII indexation option, NRI TDS, and basic exemption shortfall adjustments. Not official tax or legal advice.',
    aboutBody: '100% client-side, offline-ready India Capital Gains Tax calculator powered by exact integer paise (HALF_UP) arithmetic. All inputs stay on your device.',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean calculator link copied.',
    copyFailed: 'Clipboard blocked — copy from the text box below.',
    csvDone: 'CSV exported.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs changed.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Load latest',
    overwriteSaved: 'Keep mine',
    corruptNotice: 'Saved browser data is invalid or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear saved only',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Failed to clear browser storage.',
    retryClear: 'Retry clear',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Already up to date.',
    updated: 'Update saved — applies on next open.',
    updateFailed: 'Update check failed.'
  },
  hi: {
    title: 'भारत पूंजीगत लाभ कर कैलकुलेटर (IN)',
    skipToMain: 'कैलकुलेटर पर जाएँ',
    appName: 'भारत पूंजीगत लाभ कर',
    appSub: 'धारा 112A 12.5% (>12 माह, ₹1.25L छूट) · धारा 111A 20% (≤12 माह) · +4% सेस',
    langLabel: 'भाषा',
    offlineSave: 'ऑफ़लाइन फ़ाइल',
    offlineTitle: 'स्टैंडअलोन ऑफ़लाइन HTML डाउनलोड करें (Ctrl+S)',
    about: 'परिचय',
    close: 'बंद करें',
    lawBadge: 'भारत FY 2025–26 / 2026–27 · इक्विटी LTCG >12 माह 12.5% (>₹1.25L) · STCG ≤12 माह 20% · +4% सेस',
    msTax: 'कुल कर',
    msNet: 'शुद्ध लाभ',
    msRate: 'प्रभावी दर',
    inputsHeading: 'पूंजीगत लाभ विवरण (FY 2025–26 / 2026–27)',
    resetBtn: 'रीसेट',
    presetEquityLtcg: 'इक्विटी LTCG ₹3L',
    presetEquityStcg12m: '12 माह STCG सीमा',
    presetExempt125k: '₹1.25L कर-मुक्त',
    presetPropertyLtcg: 'प्रॉपर्टी >24 माह',
    lblAssetType: 'संपत्ति श्रेणी',
    assetEquity: 'सूचीबद्ध शेयर / इक्विटी MF (STT सहित · >12 माह LTCG)',
    assetProperty: 'अचल संपत्ति (ज़मीन / मकान · >24 माह LTCG)',
    hintAssetType: 'इक्विटी LTCG के लिए >12 माह आवश्यक (ठीक 12 माह = STCG 20%)। प्रॉपर्टी LTCG के लिए >24 माह आवश्यक (ठीक 24 माह = स्लैब दर)।',
    lblHoldingMonths: 'होल्डिंग अवधि (माह)',
    hintHoldingMonths: 'पूर्ण माह (0–1200)। इक्विटी: ≤12 माह STCG / >12 माह LTCG। प्रॉपर्टी: ≤24 माह STCG / >24 माह LTCG।',
    lblNetGain: 'शुद्ध पूंजीगत लाभ (INR ₹)',
    hintNetGain: 'बिक्री मूल्य घटाव खरीद लागत व ट्रांसफ़र खर्च (0.00–10,000,000,000.00, बिना कॉमा)।',
    lblExemption: 'धारा 112A ₹1,25,000 LTCG छूट',
    exAvailable: 'उपलब्ध — ₹1,25,000 तक छूट लागू',
    exExhausted: 'पहले उपयोग हो चुकी (₹0)',
    hintExemption: 'केवल सूचीबद्ध इक्विटी / इक्विटी MF LTCG (>12 माह) पर लागू। STCG या प्रॉपर्टी पर लागू नहीं।',
    lblSlabRate: 'आयकर स्लैब दर (प्रॉपर्टी STCG)',
    hintSlabRate: 'केवल प्रॉपर्टी व ≤24 माह होल्डिंग पर लागू।',
    lblCess: '4% स्वास्थ्य एवं शिक्षा उपकर (Cess)',
    cessYes: '4% सेस शामिल करें (मानक नियम)',
    cessNo: 'केवल मूल कर (सेस रहित)',
    hintCess: 'मूल कर पर 4% सेस लागू होता है (12.5% → 13.0%; 20% → 20.8%)।',
    saveToggle: 'इस ब्राउज़र में सहेजें',
    clearSaved: 'सहेजा डेटा मिटाएँ',
    confirmClear: 'मिटाने की पुष्टि?',
    cancelBtn: 'रद्द करें',
    resultsHeading: 'पूंजीगत लाभ कर अनुमान',
    copyBtn: 'कॉपी',
    csvBtn: 'CSV निर्यात',
    shareBtn: 'शेयर',
    printBtn: 'A4 प्रिंट',
    kpiTotalTax: 'कुल देय कर',
    kpiNetGain: 'कर के बाद शुद्ध लाभ',
    kpiTaxable: 'कर योग्य लाभ',
    kpiEffRate: 'प्रभावी कर दर',
    breakdownHeading: 'वैधानिक कर विवरण (आयकर अधिनियम 1961)',
    rowClassification: 'वर्गीकरण व धारा',
    rowNetGain: 'शुद्ध पूंजीगत लाभ',
    rowExemption: 'धारा 112A छूट लागू',
    rowTaxableGain: 'कर योग्य पूंजीगत लाभ',
    rowBaseRate: 'लागू मूल कर दर',
    rowBaseTax: 'मूल पूंजीगत लाभ कर',
    rowCess: 'स्वास्थ्य एवं शिक्षा सेस (4%)',
    rowTotalTax: 'कुल देय कर',
    rowNetAfterTax: 'कर के बाद शुद्ध लाभ',
    rowEffRate: 'लाभ पर प्रभावी कर दर',
    clsEquityLtcg: 'दीर्घकालिक (LTCG > 12 माह) · धारा 112A',
    clsEquityStcg: 'अल्पकालिक (STCG ≤ 12 माह) · धारा 111A',
    clsPropertyLtcg: 'प्रॉपर्टी दीर्घकालिक (LTCG > 24 माह) · धारा 112',
    clsPropertyStcg: 'प्रॉपर्टी अल्पकालिक (STCG ≤ 24 माह) · स्लैब',
    stExempt: 'कर-मुक्त: लाभ धारा 112A की ₹1,25,000 छूट (या 0% स्लैब) के भीतर है।',
    stZeroGain: '₹0 शुद्ध लाभ — कोई पूंजीगत लाभ कर देय नहीं।',
    stEquityLtcg: 'इक्विटी LTCG (> 12 माह): ₹1,25,000 छूट से ऊपर 12.5% (धारा 112A)।',
    stEquityStcg: 'इक्विटी STCG (≤ 12 माह): 20% फ्लैट (धारा 111A, ₹1.25L छूट नहीं)।',
    stPropertyLtcg: 'प्रॉपर्टी LTCG (> 24 माह): 12.5% फ्लैट (धारा 112, बजट 2024 नियम)।',
    stPropertyStcg: 'प्रॉपर्टी STCG (≤ 24 माह): चयनित आयकर स्लैब दर पर कर।',
    errInvalidInput: 'अमान्य मान — कृपया चिह्नित फ़ील्ड जाँचें।',
    sourcesHeading: 'कानूनी आधार (FY 2025–26 / 2026–27) व सीमाएँ',
    caveatText: 'केवल स्थानीय अनुमान हेतु (वित्त अधिनियम सं. 2, 2024 द्वारा संशोधित आयकर अधिनियम 1961, 23 जुलाई 2024 से FY 2026–27 तक लागू)। सरचार्ज, धारा 54/54EC/54F छूट, 23 जुल 2024 से पूर्व प्रॉपर्टी CII इंडेक्सेशन विकल्प, NRI TDS इसमें शामिल नहीं हैं। यह आधिकारिक कर सलाह नहीं है।',
    aboutBody: '100% ऑफ़लाइन भारत पूंजीगत लाभ कर कैलकुलेटर, सटीक पूर्णांक पैसे (HALF_UP) गणना के साथ। आपका डेटा आपके डिवाइस पर ही रहता है।',
    copied: 'सारांश क्लिपबोर्ड पर कॉपी हुआ।',
    shared: 'कैलकुलेटर लिंक कॉपी हुआ।',
    copyFailed: 'क्लिपबोर्ड अवरुद्ध — नीचे बॉक्स से कॉपी करें।',
    csvDone: 'CSV फ़ाइल डाउनलोड हुई।',
    manualCopyLabel: 'क्लिपबोर्ड अवरुद्ध — नीचे से टेक्स्ट चुनकर कॉपी करें:',
    undoNotice: 'मान बदल गए।',
    undoBtn: 'पूर्ववत करें',
    conflictNotice: 'दूसरे टैब में सहेजा गया डेटा अपडेट हुआ।',
    reloadLatest: 'नवीनतम लोड करें',
    overwriteSaved: 'मेरा मान रखें',
    corruptNotice: 'ब्राउज़र में सहेजा डेटा अमान्य या क्षतिग्रस्त है।',
    recoverDefaults: 'पुनर्प्राप्त करें',
    clearCorruptOnly: 'केवल सहेजा डेटा मिटाएँ',
    resetInputsToo: 'मिटाएँ व रीसेट करें',
    clearFailedNotice: 'ब्राउज़र स्टोरेज साफ़ करने में विफल।',
    retryClear: 'पुनः प्रयास करें',
    browserUpdates: 'स्वचालित ऑनलाइन अपडेट',
    checkUpdate: 'अपडेट जाँचें',
    checking: 'जाँच जारी है…',
    latest: 'पहले से नवीनतम संस्करण।',
    updated: 'अपडेट सहेजा गया — अगली बार खोलने पर लागू होगा।',
    updateFailed: 'अपडेट जाँच विफल।'
  },
  'zh-TW': {
    title: '印度股票與房產資本利得稅計算機 (IN)',
    skipToMain: '跳至試算表',
    appName: '印度資本利得稅試算',
    appSub: 'Sec 112A 12.5%（>12月、₹1.25L 免稅）· Sec 111A 20%（≤12月）· +4% Cess',
    langLabel: '語言',
    offlineSave: '離線單檔',
    offlineTitle: '下載獨立離線 HTML（Ctrl+S）',
    about: '關於',
    close: '關閉',
    lawBadge: '印度 FY 2025–26 / 2026–27 · 股票 LTCG >12月 12.5%（>₹1.25L）· STCG ≤12月 20% · +4% Cess',
    msTax: '應納總稅',
    msNet: '稅後淨利',
    msRate: '有效稅率',
    inputsHeading: '資本利得參數（FY 2025–26 / 2026–27）',
    resetBtn: '重設',
    presetEquityLtcg: '股票長抱 ₹3L',
    presetEquityStcg12m: '12月短期懸崖',
    presetExempt125k: '₹1.25L 免稅',
    presetPropertyLtcg: '房產 >24月',
    lblAssetType: '資產類別',
    assetEquity: '上市股票／股票型基金（含 STT · >12 個月為長期）',
    assetProperty: '不動產（土地／房屋 · >24 個月為長期）',
    hintAssetType: '股票須嚴格持有超過 12 個月才屬 LTCG（滿 12 個月仍屬 STCG 20%）；不動產須嚴格超過 24 個月（滿 24 個月依所得稅級距）。',
    lblHoldingMonths: '持有期間（月數）',
    hintHoldingMonths: '整數月（0–1200）。股票：≤12 月 STCG / >12 月 LTCG；不動產：≤24 月 STCG / >24 月 LTCG。',
    lblNetGain: '淨實現資本利得（INR ₹）',
    hintNetGain: '賣出價減去買入成本與交易費用（0.00–10,000,000,000.00，不含千分位逗號）。',
    lblExemption: 'Sec 112A 年度 ₹1,25,000 免稅額',
    exAvailable: '可用 — 套用最高 ₹1,25,000 免稅額',
    exExhausted: '本年度已用完（₹0）',
    hintExemption: '僅適用於上市股票／股票型基金 LTCG（>12 個月），不適用於 STCG 或不動產。',
    lblSlabRate: '個人所得稅級距（房產 STCG）',
    hintSlabRate: '僅於資產為不動產且持有 ≤ 24 個月時套用。',
    lblCess: '4% 健康與教育附加捐（Cess）',
    cessYes: '計入 4% Cess（印度稅法標準）',
    cessNo: '僅計基本稅額（不含 Cess）',
    hintCess: '依印度所得稅法於基本稅額外加 4% Cess（12.5% → 13.0%；20% → 20.8%）。',
    saveToggle: '儲存於此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '資本利得稅試算結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiTotalTax: '應納總稅額',
    kpiNetGain: '稅後淨利得',
    kpiTaxable: '課稅利得',
    kpiEffRate: '有效稅率',
    breakdownHeading: '法定稅額明細（印度所得稅法 1961）',
    rowClassification: '適用分類與法條',
    rowNetGain: '淨實現資本利得',
    rowExemption: '已套用 Sec 112A 免稅額',
    rowTaxableGain: '課稅資本利得',
    rowBaseRate: '適用基本稅率',
    rowBaseTax: '基本資本利得稅',
    rowCess: '健康與教育附加捐（4% Cess）',
    rowTotalTax: '應納總稅額',
    rowNetAfterTax: '稅後實拿淨利得',
    rowEffRate: '利得有效稅率',
    clsEquityLtcg: '長期（LTCG > 12 月）· Sec 112A',
    clsEquityStcg: '短期（STCG ≤ 12 月）· Sec 111A',
    clsPropertyLtcg: '房產長期（LTCG > 24 月）· Sec 112',
    clsPropertyStcg: '房產短期（STCG ≤ 24 月）· 所得稅級距',
    stExempt: '免稅：利得完全落於 Sec 112A ₹1,25,000 免稅額內（或適用 0% 級距）。',
    stZeroGain: '淨利得為 ₹0 — 無須繳納資本利得稅。',
    stEquityLtcg: '上市股票 LTCG（> 12 個月）：超出 ₹1,25,000 免稅額部分依 Sec 112A 課徵 12.5%。',
    stEquityStcg: '上市股票 STCG（≤ 12 個月）：依 Sec 111A 單一課徵 20%（無 ₹1.25L 免稅額）。',
    stPropertyLtcg: '不動產 LTCG（> 24 個月）：依 Sec 112 課徵 12.5%（2024 預算後稅率）。',
    stPropertyStcg: '不動產 STCG（≤ 24 個月）：依所選個人所得稅級距課稅。',
    errInvalidInput: '輸入格式或範圍有誤 — 請檢查標記欄位。',
    sourcesHeading: '法規依據（FY 2025–26 / 2026–27）與適用邊界',
    caveatText: '僅供本機試算參考，依據印度《1961 年所得稅法》（經 2024 年第 2 號財政法修正，2024-07-23 起至 FY 2026–27 適用）。不含高所得附加稅（Surcharge）、Sec 54/54EC/54F 再投資免稅、2024-07-23 前取得房產之 CII 指數化擇優、NRI 預扣稅及基本免稅額差額抵減。非正式稅務或法律意見。',
    aboutBody: '100% 本機離線運作的印度資本利得稅試算工具，採用精確整數派薩（HALF_UP）運算，所有資料僅留存於您的裝置。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    copyFailed: '無法存取剪貼簿 — 請從下方文字框手動複製。',
    csvDone: '已匯出 CSV。',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製下方文字：',
    undoNotice: '輸入已變更。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已更新儲存資料。',
    reloadLatest: '載入最新',
    overwriteSaved: '保留目前輸入',
    corruptNotice: '瀏覽器儲存資料無效或已損毀。',
    recoverDefaults: '修復',
    clearCorruptOnly: '僅清除已存資料',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '清除瀏覽器儲存失敗。',
    retryClear: '重試清除',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版本。',
    updated: '已下載更新 — 下次開啟時套用。',
    updateFailed: '檢查更新失敗。'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const norm = String(tag).trim().replaceAll('_', '-');
  if (Object.prototype.hasOwnProperty.call(messages, norm)) return norm;
  const low = norm.toLowerCase();
  if (low.startsWith('zh')) return 'zh-TW';
  if (low.startsWith('hi')) return 'hi';
  if (low.startsWith('en')) return 'en';
  return null;
}

function detectLanguage(preferences, fallback) {
  const list = Array.isArray(preferences) && preferences.length ? preferences : [fallback];
  for (const tag of list) {
    const m = matchLanguage(tag);
    if (m) return m;
  }
  return 'en';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') {
  module.exports = { messages, matchLanguage, detectLanguage };
}
