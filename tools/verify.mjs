import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="IN"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msTaxVal"/);
  assert.match(html, /id="msNetVal"/);
  assert.match(html, /id="msRateVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual en + hi + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const hiKeys = Object.keys(messages.hi).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(hiKeys, enKeys);
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages.hi[field], `Missing hi.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages.hi[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T3-LOW statutory regression guards: exact 12m equity STCG boundary & exact 24m property STCG boundary', () => {
  const eq12 = calc.computeInCapitalGains({ ...BASE_DEFAULTS, holdingMonths: '12', netGainInr: '50000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(eq12.ok, true);
  assert.equal(eq12.isLongTerm, false, 'Exact 12 months must be STCG (Sec 111A), not LTCG');
  assert.equal(eq12.exemptionUsedInr, 0);
  assert.equal(eq12.baseTaxInr, 1000000);
  assert.equal(eq12.cess4Inr, 40000);
  assert.equal(eq12.totalTaxInr, 1040000);

  const eq13 = calc.computeInCapitalGains({ ...BASE_DEFAULTS, holdingMonths: '13', netGainInr: '125000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(eq13.ok, true);
  assert.equal(eq13.isLongTerm, true, '13 months (> 12m) must be LTCG (Sec 112A)');
  assert.equal(eq13.totalTaxInr, 0);

  const prop24 = calc.computeInCapitalGains({ ...BASE_DEFAULTS, assetType: 'property', holdingMonths: '24', netGainInr: '1000000.00', slabRatePct: '30' }, { evaluationDate: '2026-06-01' });
  assert.equal(prop24.ok, true);
  assert.equal(prop24.isLongTerm, false, 'Exact 24 months property must be STCG at slab rate');
  assert.equal(prop24.totalTaxInr, 31200000);

  const prop25 = calc.computeInCapitalGains({ ...BASE_DEFAULTS, assetType: 'property', holdingMonths: '25', netGainInr: '1000000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(prop25.ok, true);
  assert.equal(prop25.isLongTerm, true, '25 months (> 24m) property must be LTCG at 12.5% + 4% cess');
  assert.equal(prop25.totalTaxInr, 13000000);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeInCapitalGains AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeInCapitalGains(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal INR, fractional/negative months, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, netGainInr: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, netGainInr: '10000000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, netGainInr: '3,00,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, netGainInr: '300000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, holdingMonths: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, holdingMonths: '1201' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, holdingMonths: '12.5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, holdingMonths: '1,200' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, assetType: 'gold' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, exemptionStatus: 'partial' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, slabRatePct: '25' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, includeCess: 'true' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2024-07-22'],
    [{ ...BASE_DEFAULTS }, '2027-04-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeInCapitalGains(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('in-capital-gains', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/in-capital-gains/');
  assert.equal(shell.getCleanShareUrl('in-capital-gains', { protocol: 'https:', origin: 'https://example.test', pathname: '/in-capital-gains/' }), 'https://example.test/in-capital-gains/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, assetType: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeInCapitalGains(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
