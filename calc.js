'use strict';

// India Capital Gains Tax Engine (Post-Union Budget 2024-25 / Finance (No. 2) Act, 2024).
// Covers Listed Equity / Equity MF (STT paid) and Immovable Property (Land / Building).
const EQUITY_STCG_RATE = 0.20;
const EQUITY_LTCG_RATE = 0.125;
const EQUITY_LTCG_EXEMPTION = 125000;
const PROPERTY_LTCG_NO_INDEX_RATE = 0.125;
const PROPERTY_LTCG_INDEX_RATE = 0.20;
const CESS_RATE = 0.04;
const SLAB_RATES = [0, 5, 10, 15, 20, 30];

// Official CBDT Cost Inflation Index (CII) table (Base Year FY 2001-02 = 100).
const CII_TABLE = Object.freeze({
  '2001-02': 100,
  '2002-03': 105,
  '2003-04': 109,
  '2004-05': 113,
  '2005-06': 117,
  '2006-07': 122,
  '2007-08': 129,
  '2008-09': 137,
  '2009-10': 148,
  '2010-11': 167,
  '2011-12': 184,
  '2012-13': 200,
  '2013-14': 220,
  '2014-15': 240,
  '2015-16': 254,
  '2016-17': 264,
  '2017-18': 272,
  '2018-19': 280,
  '2019-20': 289,
  '2020-21': 301,
  '2021-22': 317,
  '2022-23': 331,
  '2023-24': 348,
  '2024-25': 363,
  '2025-26': 376,
  '2026-27': 384
});

const CII_YEARS = Object.keys(CII_TABLE);
const SALE_YEARS = ['2024-25', '2025-26', '2026-27'];

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const assetType = input.assetType === 'property' ? 'property' : 'equity';
  const holdingTerm = input.holdingTerm === 'stcg' ? 'stcg' : 'ltcg';
  const purchaseValue = Math.round(clampNumber(input.purchaseValue, 0, 10_000_000_000, 1_000_000));
  const saleValue = Math.round(clampNumber(input.saleValue, 0, 10_000_000_000, 1_500_000));
  const expenses = Math.round(clampNumber(input.expenses, 0, 10_000_000_000, 0));
  const applyExemption = input.applyExemption !== false;
  const slabRate = SLAB_RATES.includes(Number(input.slabRate)) ? Number(input.slabRate) : 30;
  const acquiredBeforeCutoff = input.acquiredBeforeCutoff !== false;
  let purchaseFy = Object.hasOwn(CII_TABLE, input.purchaseFy) ? input.purchaseFy : '2016-17';
  const saleFy = SALE_YEARS.includes(input.saleFy) ? input.saleFy : '2025-26';
  if (CII_YEARS.indexOf(purchaseFy) > CII_YEARS.indexOf(saleFy)) {
    purchaseFy = saleFy;
  }
  const includeCess = input.includeCess !== false;
  return {
    assetType,
    holdingTerm,
    purchaseValue,
    saleValue,
    expenses,
    applyExemption,
    slabRate,
    acquiredBeforeCutoff,
    purchaseFy,
    saleFy,
    includeCess
  };
}

// Deterministic Indian numbering comma formatting (e.g., 12,50,000) without ICU quirks.
function formatIndianNumber(value) {
  const rounded = Math.round(Math.abs(Number(value) || 0));
  const str = String(rounded);
  if (str.length <= 3) return str;
  const lastThree = str.slice(-3);
  const rest = str.slice(0, -3);
  const grouped = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return grouped + ',' + lastThree;
}

function formatINR(value) {
  const num = Math.round(Number(value) || 0);
  return (num < 0 ? '−₹' : '₹') + formatIndianNumber(num);
}

function formatShortINR(value) {
  const num = Number(value) || 0;
  const abs = Math.abs(num);
  const sign = num < 0 ? '−' : '';
  if (abs >= 10_000_000) return `${sign}₹${(abs / 10_000_000).toFixed(2)} Cr`;
  if (abs >= 100_000) return `${sign}₹${(abs / 100_000).toFixed(2)} L`;
  return formatINR(num);
}

function applyCess(baseTax, includeCess) {
  const base = Math.round(baseTax);
  const cess = includeCess ? Math.round(base * CESS_RATE) : 0;
  return { baseTax: base, cess, totalTax: base + cess };
}

function calculateCapitalGains(input = {}) {
  const cfg = normalizeConfig(input);
  const grossGain = cfg.saleValue - cfg.purchaseValue - cfg.expenses;
  const isLoss = grossGain <= 0;

  let exemptionUsed = 0;
  let taxableGain = Math.max(0, grossGain);
  let baseRate = 0;
  let baseTax = 0;
  let cess = 0;
  let totalTax = 0;
  let comparison = null;
  let status = 'taxable';

  if (cfg.assetType === 'equity') {
    if (cfg.holdingTerm === 'stcg') {
      baseRate = EQUITY_STCG_RATE;
      ({ baseTax, cess, totalTax } = applyCess(taxableGain * baseRate, cfg.includeCess));
      status = isLoss ? 'loss' : 'stcg';
    } else {
      const limit = cfg.applyExemption ? EQUITY_LTCG_EXEMPTION : 0;
      exemptionUsed = isLoss ? 0 : Math.min(grossGain, limit);
      taxableGain = Math.max(0, grossGain - exemptionUsed);
      baseRate = EQUITY_LTCG_RATE;
      ({ baseTax, cess, totalTax } = applyCess(taxableGain * baseRate, cfg.includeCess));
      if (isLoss) status = 'loss';
      else if (taxableGain === 0) status = 'exempt';
      else status = 'ltcg';
    }
  } else if (cfg.holdingTerm === 'stcg') {
    baseRate = cfg.slabRate / 100;
    ({ baseTax, cess, totalTax } = applyCess(taxableGain * baseRate, cfg.includeCess));
    status = isLoss ? 'loss' : (cfg.slabRate === 0 ? 'exempt' : 'stcg');
  } else {
    // Property LTCG (>= 24 months)
    const noIdxTaxable = Math.max(0, grossGain);
    const noIdx = applyCess(noIdxTaxable * PROPERTY_LTCG_NO_INDEX_RATE, cfg.includeCess);

    if (cfg.acquiredBeforeCutoff) {
      const purchaseCii = CII_TABLE[cfg.purchaseFy];
      const saleCii = CII_TABLE[cfg.saleFy];
      const indexedPurchase = Math.round(cfg.purchaseValue * (saleCii / purchaseCii));
      const indexedGainRaw = cfg.saleValue - indexedPurchase - cfg.expenses;
      const idxTaxable = Math.max(0, indexedGainRaw);
      const idx = applyCess(idxTaxable * PROPERTY_LTCG_INDEX_RATE, cfg.includeCess);

      const indexedWins = idx.totalTax < noIdx.totalTax;
      const tie = idx.totalTax === noIdx.totalTax;
      const winner = indexedWins ? 'indexed' : 'without';
      const savings = Math.abs(noIdx.totalTax - idx.totalTax);

      comparison = {
        purchaseCii,
        saleCii,
        indexedPurchase,
        indexedGainRaw,
        without: {
          rate: PROPERTY_LTCG_NO_INDEX_RATE,
          taxableGain: noIdxTaxable,
          ...noIdx
        },
        indexed: {
          rate: PROPERTY_LTCG_INDEX_RATE,
          taxableGain: idxTaxable,
          indexedLossNote: indexedGainRaw < 0,
          ...idx
        },
        winner,
        tie,
        savings
      };

      if (indexedWins) {
        taxableGain = idxTaxable;
        baseRate = PROPERTY_LTCG_INDEX_RATE;
        baseTax = idx.baseTax;
        cess = idx.cess;
        totalTax = idx.totalTax;
      } else {
        taxableGain = noIdxTaxable;
        baseRate = PROPERTY_LTCG_NO_INDEX_RATE;
        baseTax = noIdx.baseTax;
        cess = noIdx.cess;
        totalTax = noIdx.totalTax;
      }
      if (isLoss) status = 'loss';
      else if (totalTax === 0) status = 'exempt';
      else status = indexedWins ? 'indexedWins' : 'withoutWins';
    } else {
      taxableGain = noIdxTaxable;
      baseRate = PROPERTY_LTCG_NO_INDEX_RATE;
      baseTax = noIdx.baseTax;
      cess = noIdx.cess;
      totalTax = noIdx.totalTax;
      status = isLoss ? 'loss' : 'ltcg';
    }
  }

  const netProceedsAfterTax = Math.max(0, cfg.saleValue - cfg.expenses - totalTax);
  const netGainAfterTax = grossGain - totalTax;
  const effectiveRateOnGain = grossGain > 0 ? (totalTax / grossGain) * 100 : 0;

  return {
    config: cfg,
    grossGain,
    isLoss,
    exemptionUsed,
    taxableGain,
    baseRate,
    baseTax,
    cess,
    totalTax,
    netProceedsAfterTax,
    netGainAfterTax,
    effectiveRateOnGain,
    comparison,
    status
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    EQUITY_STCG_RATE,
    EQUITY_LTCG_RATE,
    EQUITY_LTCG_EXEMPTION,
    PROPERTY_LTCG_NO_INDEX_RATE,
    PROPERTY_LTCG_INDEX_RATE,
    CESS_RATE,
    SLAB_RATES,
    CII_TABLE,
    CII_YEARS,
    SALE_YEARS,
    normalizeConfig,
    formatINR,
    formatShortINR,
    calculateCapitalGains
  };
}
