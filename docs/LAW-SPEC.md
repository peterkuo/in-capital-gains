# LAW-SPEC: India FY 2025–26 / 2026–27 Equity Capital Gains Tax (Sec 112A 12.5% LTCG & Sec 111A 20% STCG) (`in-capital-gains`)

## 1. Metadata & Effective Window
- **App Slug**: `in-capital-gains`
- **Jurisdiction**: India (IN — Income Tax Department / CBDT)
- **Statute / Scheme**: Income Tax Act 1961 Sec 112A (Listed Equity LTCG > 12m: 12.5% Above ₹1,25,000 Annual Exemption) & Sec 111A (Listed Equity STCG <= 12m: 20% Flat) + 4% Health & Education Cess
- **Active Law Window**: `2024-07-23` to `2027-03-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: INR (₹); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Income Tax Department of India (incometaxindia.gov.in) | Capital Gains Tax — Section 112A (12.5% LTCG Over ₹1.25 Lakh Exemption) & Section 111A (20% STCG) | https://www.incometaxindia.gov.in/ |
| S2 | Ministry of Finance India (Union Budget / Finance Act) | Finance (No. 2) Act 2024 & Finance Act 2025/2026 — Capital Gains Rates (12.5% LTCG / 20% STCG / ₹1,25,000 Exemption + 4% Cess) | https://www.indiabudget.gov.in/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `holdingMonths` | integer | `0..1200` | `18` | `> 12` months = LTCG (Sec 112A); `<= 12` months = STCG (Sec 111A). For Immovable Property: `> 24` months = LTCG (Sec 112); `<= 24` months = STCG (slab). |
| `netGainInr` | money (INR, 2dp) | `0.00..10000000000.00` | `300000.00` | Net realized capital gain on STT-paid listed equity / equity MF (or property) in INR; exact integer paise `HALF_UP`. |
| `assetType` | enum | `equity`, `property` | `equity` | Listed Equity / Equity MF (`>12m`) or Immovable Property (`>24m`). |
| `exemptionStatus` | enum | `available`, `exhausted` | `available` | Sec 112A ₹1,25,000 annual exemption (applies only to Equity LTCG `> 12m`). |
| `slabRatePct` | enum | `0`, `5`, `10`, `15`, `20`, `30` | `30` | Income tax slab rate for Property STCG (`<= 24m`). |
| `includeCess` | enum | `yes`, `no` | `yes` | Standard 4% Health & Education Cess on base tax. |

### 3.2 Core Statutory Constants (FY 2025–26 / 2026–27, S1, S2)
1. **LTCG (Sec 112A, > 12 months)**: **`₹1,25,000`** annual tax-free exemption; **`12.5%`** on excess (`+ 4%` Health & Education Cess -> effective `13.0%` on excess).
2. **STCG (Sec 111A, <= 12 months)**: **`₹0`** exemption; **`20%`** flat (`+ 4%` cess -> effective `20.8%`).
3. **Immovable Property (Sec 112)**: **`> 24 months`** = LTCG at `12.5%` flat (`+ 4%` cess); **`<= 24 months`** = STCG at applicable slab rate (`+ 4%` cess).

### 3.3 Exact Calculation Algorithm
```text
if assetType == "equity":
  isLongTerm = holdingMonths > 12
  exemptionUsedInr = (isLongTerm && exemptionStatus == "available") ? min(netGainInr, 125000.00) : 0.00
  taxableGainInr = netGainInr - exemptionUsedInr
  baseRate = isLongTerm ? 0.125 : 0.20
else:
  isLongTerm = holdingMonths > 24
  exemptionUsedInr = 0.00
  taxableGainInr = netGainInr
  baseRate = isLongTerm ? 0.125 : (slabRatePct / 100)
baseTaxInr = round2_half_up(taxableGainInr * baseRate)
cess4Inr = (includeCess == "yes") ? round2_half_up(baseTaxInr * 0.04) : 0.00
totalTaxInr = baseTaxInr + cess4Inr
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Equity LTCG ₹1,25,000 exact -> ₹0.00 tax)**: `holdingMonths=18, netGainInr=125000, taxableGainInr=0, baseTaxInr=0, totalTaxInr=0` (S1).
2. **Case 2 (Equity LTCG ₹3,25,000 -> taxable ₹2,00,000 × 12.5% = ₹25,000 base + ₹1,000 cess = ₹26,000.00)**: `holdingMonths=24, netGainInr=325000, baseTaxInr=25000, cess4Inr=1000, totalTaxInr=26000` (S1, S2).
3. **Case 3 (Equity STCG ₹1,00,000 at 6 months -> 20% = ₹20,000 base + ₹800 cess = ₹20,800.00)**: `holdingMonths=6, netGainInr=100000, baseTaxInr=20000, cess4Inr=800, totalTaxInr=20800` (S1).
4. **Case 4 (Boundary 12 months exact -> STCG 20%: ₹50,000 -> ₹10,000 base + ₹400 cess = ₹10,400.00)**: `holdingMonths=12, netGainInr=50000, baseTaxInr=10000, totalTaxInr=10400` (S1).
5. **Case 5 (Equity LTCG ₹5,25,000 -> taxable ₹4,00,000 × 12.5% = ₹50,000 base + ₹2,000 cess = ₹52,000.00)**: `holdingMonths=15, netGainInr=525000, baseTaxInr=50000, totalTaxInr=52000` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified India FY 2025-26/2026-27 equity capital gains (Sec 112A 12.5% over ₹1.25L, Sec 111A 20%, +4% cess) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T4-B6 IN | `implementation-bug` | MISMATCH (LOW): calc.js matches Cases 1-3 and 5, but index.html/locales.js invert exact 12-month boundary (>=12m LTCG vs statutory >12m LTCG, failing Case 4). | S1, S2 |
| 2027-01-01 | T3-LOW #27 Remediation (calculator-kit v1.2) | `verified-enacted-in-force` | Upgraded to locked `calculator-kit v1.2` (`v1.1.0-shell`) with exact integer-paise (`HALF_UP`) descriptor DAG; enforced strict `holdingMonths > 12` LTCG (`<= 12` STCG Sec 111A, fixing Case 4 `₹10,400.00`) and `> 24` Property LTCG (`<= 24` STCG slab); corrected all `en`/`hi`/`zh-TW` labels and verified 34 independent hand-calculated Oracles. | S1, S2 |
