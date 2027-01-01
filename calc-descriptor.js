'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "in-capital-gains",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "IN",
    "jurisdiction": "India (Income Tax Department / CBDT)",
    "taxYear": 2026,
    "effectiveFrom": "2024-07-23",
    "effectiveTo": "2027-03-31",
    "reviewDue": "2027-04-01",
    "authority": "Income Tax Department of India (CBDT) & Ministry of Finance — Income Tax Act 1961 Sec 112A (12.5% LTCG > 12m over ₹1,25,000), Sec 111A (20% STCG <= 12m), Sec 112 (12.5% Property LTCG > 24m) + 4% Health & Education Cess",
    "officialUrl": "https://www.incometaxindia.gov.in/",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Kolkata",
    "sources": [
      "Income Tax Department of India (incometaxindia.gov.in) — Capital Gains Tax: Section 112A (12.5% LTCG > 12 months over ₹1,25,000 annual exemption) & Section 111A (20% STCG <= 12 months) + 4% Health & Education Cess.",
      "Ministry of Finance India (indiabudget.gov.in) — Finance (No. 2) Act 2024 & Finance Act 2025/2026: Revised Capital Gains Rates effective 23 July 2024 (12.5% LTCG / 20% Equity STCG / ₹1,25,000 Sec 112A exemption / 24-month Property holding cutoff)."
    ],
    "exclusions": [
      "Excludes high-income surcharge (10%–15% cap on equity capital gains), Section 54/54EC/54F reinvestment exemptions, pre-23 July 2024 property grandfathering CII indexation comparison, NRI TDS withholding, and basic exemption slab unabsorbed shortfall adjustments.",
      "Excludes unlisted shares, debt mutual funds (Sec 50AA), gold/physical assets, and STT-exempt off-market equity transfers."
    ],
    "assumptions": [
      "All INR amounts are computed in exact integer paise (₹1.00 = 100 paise; zero IEEE-754 floats) with HALF_UP rounding to 2 decimal places per line item.",
      "Holding period boundary follows the strict statutory rule: Listed Equity / Equity MF requires holding strictly > 12 months for LTCG (exact 12 months is STCG at 20%); Immovable Property requires strictly > 24 months for LTCG (exact 24 months is STCG at slab rate)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "in-capital-gains-fy2526",
      "from": "2024-07-23",
      "toExclusive": "2027-04-01",
      "paramsRef": "inFy2526"
    }
  ],
  "format": {
    "currency": "INR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "assetType",
      "type": "enum",
      "options": [
        "equity",
        "property"
      ],
      "default": "equity",
      "privacy": "private",
      "required": true
    },
    {
      "id": "holdingMonths",
      "type": "integer",
      "min": "0",
      "max": "1200",
      "default": "18",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "netGainInr",
      "type": "money",
      "min": "0",
      "max": "1000000000000",
      "default": "300000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "exemptionStatus",
      "type": "enum",
      "options": [
        "available",
        "exhausted"
      ],
      "default": "available",
      "privacy": "private",
      "required": true
    },
    {
      "id": "slabRatePct",
      "type": "enum",
      "options": [
        "0",
        "5",
        "10",
        "15",
        "20",
        "30"
      ],
      "default": "30",
      "privacy": "private",
      "required": true
    },
    {
      "id": "includeCess",
      "type": "enum",
      "options": [
        "yes",
        "no"
      ],
      "default": "yes",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "inFy2526": {
      "zero": "0",
      "one": "1",
      "four": "4",
      "twelve": "12",
      "twentyFour": "24",
      "hundred": "100",
      "tenThousand": "10000",
      "equityLtcgExemptionPaise": "12500000",
      "equityLtcgRateBps": "1250",
      "equityStcgRateBps": "2000",
      "propertyLtcgRateBps": "1250",
      "cessRatePct": "4",
      "validAssetTable": {
        "equity": "1",
        "property": "1"
      },
      "isEquityTable": {
        "equity": "1",
        "property": "0"
      },
      "validExemptionTable": {
        "available": "1",
        "exhausted": "1"
      },
      "hasExemptionTable": {
        "available": "1",
        "exhausted": "0"
      },
      "validSlabTable": {
        "0": "1",
        "5": "1",
        "10": "1",
        "15": "1",
        "20": "1",
        "30": "1"
      },
      "slabRateBpsTable": {
        "0": "0",
        "5": "500",
        "10": "1000",
        "15": "1500",
        "20": "2000",
        "30": "3000"
      },
      "validCessTable": {
        "yes": "1",
        "no": "1"
      },
      "hasCessTable": {
        "yes": "1",
        "no": "0"
      }
    }
  },
  "nodes": [
    {
      "id": "guardHoldingMonths",
      "op": "round.clamp",
      "args": [
        "$in.holdingMonths"
      ],
      "hardMin": "0",
      "hardMax": "1200",
      "errorField": "holdingMonths"
    },
    {
      "id": "guardNetGain",
      "op": "round.clamp",
      "args": [
        "$in.netGainInr"
      ],
      "hardMin": "0",
      "hardMax": "1000000000000",
      "errorField": "netGainInr"
    },
    {
      "id": "assetValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validAssetTable",
        "$in.assetType"
      ]
    },
    {
      "id": "guardAsset",
      "op": "round.clamp",
      "args": [
        "$n.assetValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "assetType"
    },
    {
      "id": "exemptionValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validExemptionTable",
        "$in.exemptionStatus"
      ]
    },
    {
      "id": "guardExemption",
      "op": "round.clamp",
      "args": [
        "$n.exemptionValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "exemptionStatus"
    },
    {
      "id": "slabValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validSlabTable",
        "$in.slabRatePct"
      ]
    },
    {
      "id": "guardSlab",
      "op": "round.clamp",
      "args": [
        "$n.slabValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "slabRatePct"
    },
    {
      "id": "cessValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validCessTable",
        "$in.includeCess"
      ]
    },
    {
      "id": "guardCess",
      "op": "round.clamp",
      "args": [
        "$n.cessValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "includeCess"
    },
    {
      "id": "isEquityFlag",
      "op": "lookup.exact",
      "args": [
        "$p.isEquityTable",
        "$in.assetType"
      ],
      "requires": [
        "$n.guardAsset",
        "$n.guardHoldingMonths",
        "$n.guardNetGain",
        "$n.guardExemption",
        "$n.guardSlab",
        "$n.guardCess"
      ]
    },
    {
      "id": "isEquity",
      "op": "logic.eq",
      "args": [
        "$n.isEquityFlag",
        "$p.one"
      ]
    },
    {
      "id": "hasExemptionFlag",
      "op": "lookup.exact",
      "args": [
        "$p.hasExemptionTable",
        "$in.exemptionStatus"
      ],
      "requires": [
        "$n.guardExemption"
      ]
    },
    {
      "id": "hasExemption",
      "op": "logic.eq",
      "args": [
        "$n.hasExemptionFlag",
        "$p.one"
      ]
    },
    {
      "id": "slabRateBps",
      "op": "lookup.exact",
      "args": [
        "$p.slabRateBpsTable",
        "$in.slabRatePct"
      ],
      "requires": [
        "$n.guardSlab"
      ]
    },
    {
      "id": "hasCessFlag",
      "op": "lookup.exact",
      "args": [
        "$p.hasCessTable",
        "$in.includeCess"
      ],
      "requires": [
        "$n.guardCess"
      ]
    },
    {
      "id": "hasCess",
      "op": "logic.eq",
      "args": [
        "$n.hasCessFlag",
        "$p.one"
      ]
    },
    {
      "id": "ltcgCutoffMonthsRaw",
      "op": "logic.if",
      "args": [
        "$n.isEquity",
        "$p.twelve",
        "$p.twentyFour"
      ]
    },
    {
      "id": "ltcgCutoffMonths",
      "op": "math.add",
      "args": [
        "$n.ltcgCutoffMonthsRaw",
        "$p.zero"
      ]
    },
    {
      "id": "isLongTerm",
      "op": "logic.gt",
      "args": [
        "$in.holdingMonths",
        "$n.ltcgCutoffMonths"
      ]
    },
    {
      "id": "exemptionApplies",
      "op": "logic.and",
      "args": [
        "$n.isEquity",
        "$n.isLongTerm",
        "$n.hasExemption"
      ]
    },
    {
      "id": "exemptionLimitPaise",
      "op": "logic.if",
      "args": [
        "$n.exemptionApplies",
        "$p.equityLtcgExemptionPaise",
        "$p.zero"
      ]
    },
    {
      "id": "exemptionUsedInr",
      "op": "math.min",
      "args": [
        "$in.netGainInr",
        "$n.exemptionLimitPaise"
      ]
    },
    {
      "id": "taxableGainInr",
      "op": "math.sub",
      "args": [
        "$in.netGainInr",
        "$n.exemptionUsedInr"
      ]
    },
    {
      "id": "equityRateBps",
      "op": "logic.if",
      "args": [
        "$n.isLongTerm",
        "$p.equityLtcgRateBps",
        "$p.equityStcgRateBps"
      ]
    },
    {
      "id": "propertyRateBps",
      "op": "logic.if",
      "args": [
        "$n.isLongTerm",
        "$p.propertyLtcgRateBps",
        "$n.slabRateBps"
      ]
    },
    {
      "id": "baseRateBpsRaw",
      "op": "logic.if",
      "args": [
        "$n.isEquity",
        "$n.equityRateBps",
        "$n.propertyRateBps"
      ]
    },
    {
      "id": "baseRateBps",
      "op": "math.add",
      "args": [
        "$n.baseRateBpsRaw",
        "$p.zero"
      ]
    },
    {
      "id": "baseTaxInr",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxableGainInr",
        "$n.baseRateBps",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cessRawInr",
      "op": "math.mulDivRound",
      "args": [
        "$n.baseTaxInr",
        "$p.cessRatePct",
        "$p.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cess4Raw",
      "op": "logic.if",
      "args": [
        "$n.hasCess",
        "$n.cessRawInr",
        "$p.zero"
      ]
    },
    {
      "id": "cess4Inr",
      "op": "math.add",
      "args": [
        "$n.cess4Raw",
        "$p.zero"
      ]
    },
    {
      "id": "totalTaxInr",
      "op": "math.add",
      "args": [
        "$n.baseTaxInr",
        "$n.cess4Inr"
      ]
    },
    {
      "id": "netGainAfterTaxInr",
      "op": "math.sub",
      "args": [
        "$in.netGainInr",
        "$n.totalTaxInr"
      ]
    },
    {
      "id": "hasPositiveGain",
      "op": "logic.gt",
      "args": [
        "$in.netGainInr",
        "$p.zero"
      ]
    },
    {
      "id": "safeGainDenom",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveGain",
        "$in.netGainInr",
        "$p.one"
      ]
    },
    {
      "id": "effRateRawBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalTaxInr",
        "$p.tenThousand",
        "$n.safeGainDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveRateBpsRaw",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveGain",
        "$n.effRateRawBps",
        "$p.zero"
      ]
    },
    {
      "id": "effectiveRateBps",
      "op": "math.add",
      "args": [
        "$n.effectiveRateBpsRaw",
        "$p.zero"
      ]
    },
    {
      "id": "taxIsZero",
      "op": "logic.eq",
      "args": [
        "$n.totalTaxInr",
        "$p.zero"
      ]
    },
    {
      "id": "isFullyExempt",
      "op": "logic.and",
      "args": [
        "$n.hasPositiveGain",
        "$n.taxIsZero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "totalTaxInr",
      "ref": "$n.totalTaxInr",
      "type": "money",
      "primary": true
    },
    {
      "id": "baseTaxInr",
      "ref": "$n.baseTaxInr",
      "type": "money",
      "primary": false
    },
    {
      "id": "cess4Inr",
      "ref": "$n.cess4Inr",
      "type": "money",
      "primary": false
    },
    {
      "id": "exemptionUsedInr",
      "ref": "$n.exemptionUsedInr",
      "type": "money",
      "primary": false
    },
    {
      "id": "taxableGainInr",
      "ref": "$n.taxableGainInr",
      "type": "money",
      "primary": false
    },
    {
      "id": "netGainAfterTaxInr",
      "ref": "$n.netGainAfterTaxInr",
      "type": "money",
      "primary": false
    },
    {
      "id": "baseRateBps",
      "ref": "$n.baseRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "effectiveRateBps",
      "ref": "$n.effectiveRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "ltcgCutoffMonths",
      "ref": "$n.ltcgCutoffMonths",
      "type": "integer",
      "primary": false
    },
    {
      "id": "isLongTerm",
      "ref": "$n.isLongTerm",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isFullyExempt",
      "ref": "$n.isFullyExempt",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
