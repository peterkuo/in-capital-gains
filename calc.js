/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.inCapitalGainsCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('in-capital-gains: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "in-capital-gains-fy2526",
    region: "IN",
    taxYear: 2026,
    effectiveFrom: "2024-07-23",
    effectiveTo: "2027-03-31",
    reviewDue: "2027-04-01",
    authority: "Income Tax Department of India (CBDT) & Ministry of Finance — Income Tax Act 1961 Sec 112A (12.5% LTCG > 12m over ₹1,25,000), Sec 111A (20% STCG <= 12m), Sec 112 (12.5% Property LTCG > 24m) + 4% Health & Education Cess",
    officialUrl: "https://www.incometaxindia.gov.in/",
    currency: "INR",
    timeZone: "Asia/Kolkata"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'in-capital-gains-state-v2',
    mirrorV2: 'in-capital-gains-mirror-v2',
    optIn: 'in-capital-gains-optin-v2',
    optInGen: 'in-capital-gains-optingen-v2',
    lang: 'in-capital-gains-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "assetType": "equity",
  "holdingMonths": "18",
  "netGainInr": "300000.00",
  "exemptionStatus": "available",
  "slabRatePct": "30",
  "includeCess": "yes"
});

  const PRESETS = Object.freeze({
  "equityLtcg": {
    "assetType": "equity",
    "holdingMonths": "18",
    "netGainInr": "300000.00",
    "exemptionStatus": "available",
    "slabRatePct": "30",
    "includeCess": "yes"
  },
  "equityStcg12m": {
    "assetType": "equity",
    "holdingMonths": "12",
    "netGainInr": "100000.00",
    "exemptionStatus": "available",
    "slabRatePct": "30",
    "includeCess": "yes"
  },
  "exempt125k": {
    "assetType": "equity",
    "holdingMonths": "18",
    "netGainInr": "125000.00",
    "exemptionStatus": "available",
    "slabRatePct": "30",
    "includeCess": "yes"
  },
  "propertyLtcg": {
    "assetType": "property",
    "holdingMonths": "36",
    "netGainInr": "1500000.00",
    "exemptionStatus": "available",
    "slabRatePct": "30",
    "includeCess": "yes"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeInCapitalGains: evaluate,
    evaluateRuntimeWithDrafts
  });
});
