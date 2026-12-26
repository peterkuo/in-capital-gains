'use strict';

const el = id => document.getElementById(id);
const storageKey = 'in-capital-gains.language';
const stateKey = 'in-capital-gains.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  assetType: 'equity',
  holdingTerm: 'ltcg',
  purchaseValue: 1000000,
  saleValue: 1500000,
  expenses: 0,
  applyExemption: true,
  slabRate: 30,
  acquiredBeforeCutoff: true,
  purchaseFy: '2016-17',
  saleFy: '2025-26',
  includeCess: true
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

// Populate CII financial year selectors.
const purchaseFySelect = el('purchaseFy');
const saleFySelect = el('saleFy');
for (const fy of CII_YEARS) {
  purchaseFySelect.add(new Option(`FY ${fy} (CII ${CII_TABLE[fy]})`, fy));
}
for (const fy of SALE_YEARS) {
  saleFySelect.add(new Option(`FY ${fy} (CII ${CII_TABLE[fy]})`, fy));
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'in-capital-gains', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(result, t) {
  const svg = el('taxSvg');
  if (!svg) return;
  const W = 640;
  const H = 164;
  const nodes = [];

  if (result.comparison) {
    // Property LTCG side-by-side horizontal bar comparison: 12.5% Flat vs 20% Indexed
    const { without, indexed, winner, tie } = result.comparison;
    const maxTax = Math.max(1, without.totalTax, indexed.totalTax);
    const barMaxW = 330;
    const startX = 148;

    const rows = [
      {
        label: t.chartNoIdx,
        sub: formatINR(without.taxableGain),
        tax: without.totalTax,
        isWinner: !tie && winner === 'without',
        y: 28
      },
      {
        label: t.chartWithIdx,
        sub: formatINR(indexed.taxableGain),
        tax: indexed.totalTax,
        isWinner: !tie && winner === 'indexed',
        y: 94
      }
    ];

    for (const r of rows) {
      const w = r.tax > 0 ? Math.max(8, (r.tax / maxTax) * barMaxW) : 4;
      const fill = r.isWinner ? '#2f5746' : '#9c988a';
      nodes.push(svgEl('text', {
        x: 16, y: r.y + 18, fill: '#252f28', 'font-size': 13, 'font-weight': r.isWinner ? 700 : 600
      }, r.label));
      nodes.push(svgEl('text', {
        x: 16, y: r.y + 36, fill: '#5b665e', 'font-size': 11
      }, r.sub));
      nodes.push(svgEl('rect', {
        x: startX, y: r.y + 4, width: barMaxW, height: 32, rx: 7, fill: '#ebe8dd'
      }));
      nodes.push(svgEl('rect', {
        x: startX, y: r.y + 4, width: w, height: 32, rx: 7, fill
      }));
      const valX = startX + barMaxW + 14;
      nodes.push(svgEl('text', {
        x: valX, y: r.y + 24, fill: r.isWinner ? '#2f5746' : '#252f28', 'font-size': 14, 'font-weight': 700
      }, formatINR(r.tax)));
      if (r.isWinner) {
        nodes.push(svgEl('text', {
          x: valX, y: r.y + 40, fill: '#2f5746', 'font-size': 11, 'font-weight': 700
        }, '✓ ' + t.chartRecommended));
      }
    }
  } else {
    // Stacked horizontal gain split bar: Exempt + Net Gain Kept + Tax Payable
    const padX = 24;
    const barW = W - padX * 2;
    const barY = 54;
    const barH = 38;

    nodes.push(svgEl('rect', {
      x: padX, y: barY, width: barW, height: barH, rx: 9, fill: '#ebe8dd'
    }));

    if (result.grossGain <= 0) {
      nodes.push(svgEl('rect', {
        x: padX, y: barY, width: barW, height: barH, rx: 9, fill: '#d8d5c9'
      }));
      nodes.push(svgEl('text', {
        x: W / 2, y: barY + 24, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 14, 'font-weight': 600
      }, t.statusLoss + ' · ' + formatINR(result.grossGain)));
    } else {
      const total = result.grossGain;
      const exemptW = (result.exemptionUsed / total) * barW;
      const taxW = (result.totalTax / total) * barW;
      const keptW = Math.max(0, barW - exemptW - taxW);

      let cursor = padX;
      if (exemptW > 0.5) {
        nodes.push(svgEl('rect', {
          x: cursor, y: barY, width: exemptW, height: barH, rx: 0, fill: '#c98a2c'
        }));
        cursor += exemptW;
      }
      if (keptW > 0.5) {
        nodes.push(svgEl('rect', {
          x: cursor, y: barY, width: keptW, height: barH, rx: 0, fill: '#2f5746'
        }));
        cursor += keptW;
      }
      if (taxW > 0.5) {
        nodes.push(svgEl('rect', {
          x: cursor, y: barY, width: taxW, height: barH, rx: 0, fill: '#a63429'
        }));
      }

      // Labels above and below the bar
      nodes.push(svgEl('text', {
        x: padX, y: 38, fill: '#252f28', 'font-size': 13, 'font-weight': 700
      }, `${t.bdGrossLabel}: ${formatINR(result.grossGain)}`));
      nodes.push(svgEl('text', {
        x: padX + barW, y: 38, 'text-anchor': 'end', fill: '#a63429', 'font-size': 13, 'font-weight': 700
      }, `${t.legendTax}: ${formatINR(result.totalTax)}`));

      nodes.push(svgEl('text', {
        x: padX, y: barY + barH + 26, fill: '#2f5746', 'font-size': 12.5, 'font-weight': 600
      }, `${t.legendKept}: ${formatINR(result.netGainAfterTax)}`));
      if (result.exemptionUsed > 0) {
        nodes.push(svgEl('text', {
          x: padX + barW, y: barY + barH + 26, 'text-anchor': 'end', fill: '#9a5b13', 'font-size': 12.5, 'font-weight': 600
        }, `${t.bdReliefExempt}: ${formatINR(result.exemptionUsed)}`));
      }
    }
  }

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const result = calculateCapitalGains(state);
  state = result.config;

  // Dynamic term sub-labels based on asset type
  el('termStcgSub').textContent = state.assetType === 'equity' ? t.termEquityShort : t.termPropertyShort;
  el('termLtcgSub').textContent = state.assetType === 'equity' ? t.termEquityLong : t.termPropertyLong;

  // Context panels visibility
  el('equityLtcgPanel').hidden = !(state.assetType === 'equity' && state.holdingTerm === 'ltcg');
  el('propertyStcgPanel').hidden = !(state.assetType === 'property' && state.holdingTerm === 'stcg');
  el('propertyLtcgPanel').hidden = !(state.assetType === 'property' && state.holdingTerm === 'ltcg');
  el('ciiSelectors').hidden = !state.acquiredBeforeCutoff;

  // Hero status pill & metrics
  const pill = el('statusPill');
  const ratePct = (result.baseRate * 100).toFixed(state.assetType === 'equity' && state.holdingTerm === 'stcg' ? 0 : result.baseRate === 0.125 ? 1 : 0);
  if (result.status === 'loss') {
    pill.dataset.status = 'loss';
    pill.textContent = t.statusLoss;
  } else if (result.status === 'exempt') {
    pill.dataset.status = 'ltcg';
    pill.textContent = t.statusExempt;
  } else if (result.status === 'indexedWins') {
    pill.dataset.status = 'ltcg';
    pill.textContent = t.statusIndexedWins;
  } else if (result.status === 'withoutWins') {
    pill.dataset.status = 'ltcg';
    pill.textContent = t.statusWithoutWins;
  } else if (state.holdingTerm === 'stcg') {
    pill.dataset.status = 'stcg';
    pill.textContent = t.statusStcg.replace('{rate}', ratePct);
  } else {
    pill.dataset.status = 'ltcg';
    pill.textContent = t.statusLtcg.replace('{rate}', ratePct);
  }

  el('totalTaxValue').textContent = formatINR(result.totalTax);
  el('effectiveRateText').textContent = t.effectiveRate
    .replace('{rate}', result.effectiveRateOnGain.toFixed(2))
    .replace('{net}', formatINR(result.netGainAfterTax));

  if (result.comparison && !result.comparison.tie) {
    const winnerLabel = result.comparison.winner === 'indexed' ? t.winnerIndexed : t.winnerWithout;
    el('heroFootLabel').textContent = t.heroFootSavings.replace('{winner}', winnerLabel);
    el('heroFootValue').textContent = formatINR(result.comparison.savings);
  } else {
    el('heroFootLabel').textContent = t.heroFootTaxable;
    el('heroFootValue').textContent = formatINR(result.taxableGain);
  }

  // Pressed states
  for (const btn of document.querySelectorAll('[data-asset]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.asset === state.assetType));
  }
  for (const btn of document.querySelectorAll('[data-term]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.term === state.holdingTerm));
  }
  for (const btn of document.querySelectorAll('[data-exemption]')) {
    const active = (btn.dataset.exemption === 'yes') === state.applyExemption;
    btn.setAttribute('aria-pressed', String(active));
  }
  for (const btn of document.querySelectorAll('[data-slab]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.slab) === state.slabRate));
  }
  for (const btn of document.querySelectorAll('[data-cutoff]')) {
    const active = (btn.dataset.cutoff === 'before') === state.acquiredBeforeCutoff;
    btn.setAttribute('aria-pressed', String(active));
  }
  for (const btn of document.querySelectorAll('[data-cess]')) {
    const active = (btn.dataset.cess === 'yes') === state.includeCess;
    btn.setAttribute('aria-pressed', String(active));
  }

  // Numeric inputs sync
  const syncNum = (inputId, shortId, value) => {
    const inp = el(inputId);
    if (document.activeElement !== inp) inp.value = String(value);
    el(shortId).textContent = '= ' + formatShortINR(value);
  };
  syncNum('purchaseInput', 'purchaseShort', state.purchaseValue);
  syncNum('saleInput', 'saleShort', state.saleValue);
  syncNum('expensesInput', 'expensesShort', state.expenses);

  purchaseFySelect.value = state.purchaseFy;
  saleFySelect.value = state.saleFy;

  // Chart header & legend
  el('chartTitle').textContent = result.comparison ? t.chartTitleComparison : t.chartTitleSplit;
  el('chartLegend').hidden = Boolean(result.comparison);

  const lossBanner = el('indexedLossNotice');
  lossBanner.hidden = !(result.comparison && result.comparison.indexed.indexedLossNote);

  // Breakdown cells
  el('bdGrossGain').textContent = formatINR(result.grossGain);
  if (result.comparison) {
    el('bdReliefLabel').textContent = t.bdReliefIndexed;
    el('bdReliefVal').textContent = formatINR(result.comparison.indexedPurchase);
  } else if (state.assetType === 'equity' && state.holdingTerm === 'ltcg') {
    el('bdReliefLabel').textContent = t.bdReliefExempt;
    el('bdReliefVal').textContent = formatINR(result.exemptionUsed);
  } else {
    el('bdReliefLabel').textContent = t.bdReliefNone;
    el('bdReliefVal').textContent = formatINR(state.purchaseValue + state.expenses);
  }
  el('bdTaxable').textContent = formatINR(result.taxableGain);
  el('bdTaxSplitLabel').textContent = state.includeCess ? t.bdTaxSplitLabel : t.bdTaxBaseOnly;
  el('bdTaxSplit').textContent = state.includeCess
    ? `${formatINR(result.baseTax)} + ${formatINR(result.cess)}`
    : formatINR(result.baseTax);

  renderChart(result, t);
}

function updateState(patch) {
  state = normalizeConfig({ ...state, ...patch });
  saveState();
  render();
}

for (const btn of document.querySelectorAll('[data-asset]')) {
  btn.onclick = () => updateState({ assetType: btn.dataset.asset });
}
for (const btn of document.querySelectorAll('[data-term]')) {
  btn.onclick = () => updateState({ holdingTerm: btn.dataset.term });
}
for (const btn of document.querySelectorAll('[data-exemption]')) {
  btn.onclick = () => updateState({ applyExemption: btn.dataset.exemption === 'yes' });
}
for (const btn of document.querySelectorAll('[data-slab]')) {
  btn.onclick = () => updateState({ slabRate: Number(btn.dataset.slab) });
}
for (const btn of document.querySelectorAll('[data-cutoff]')) {
  btn.onclick = () => updateState({ acquiredBeforeCutoff: btn.dataset.cutoff === 'before' });
}
for (const btn of document.querySelectorAll('[data-cess]')) {
  btn.onclick = () => updateState({ includeCess: btn.dataset.cess === 'yes' });
}

function wireMoneyField(inputId, downId, upId, step, fieldKey) {
  const inp = el(inputId);
  el(downId).onclick = () => updateState({ [fieldKey]: Math.max(0, state[fieldKey] - step) });
  el(upId).onclick = () => updateState({ [fieldKey]: state[fieldKey] + step });
  inp.oninput = () => {
    const v = Number(inp.value);
    if (Number.isFinite(v) && v >= 0) updateState({ [fieldKey]: v });
  };
  inp.onblur = () => { inp.value = String(state[fieldKey]); };
}

wireMoneyField('purchaseInput', 'purchaseDown', 'purchaseUp', 50000, 'purchaseValue');
wireMoneyField('saleInput', 'saleDown', 'saleUp', 50000, 'saleValue');
wireMoneyField('expensesInput', 'expensesDown', 'expensesUp', 10000, 'expenses');

purchaseFySelect.onchange = () => updateState({ purchaseFy: purchaseFySelect.value });
saleFySelect.onchange = () => updateState({ saleFy: saleFySelect.value });

el('copySummary').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = calculateCapitalGains(state);
  const assetName = state.assetType === 'equity' ? t.assetEquity : t.assetProperty;
  const termName = state.holdingTerm === 'stcg' ? t.termStcg : t.termLtcg;
  const split = state.includeCess
    ? `${formatINR(res.baseTax)} + ${formatINR(res.cess)}`
    : formatINR(res.baseTax);
  const text = t.summaryTemplate
    .replace('{asset}', assetName)
    .replace('{term}', termName)
    .replace('{purchase}', formatINR(state.purchaseValue))
    .replace('{sale}', formatINR(state.saleValue))
    .replace('{expenses}', formatINR(state.expenses))
    .replace('{gross}', formatINR(res.grossGain))
    .replace('{taxable}', formatINR(res.taxableGain))
    .replace('{tax}', formatINR(res.totalTax))
    .replace('{split}', split)
    .replace('{net}', formatINR(res.netGainAfterTax));
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
