# IN STCG & LTCG Tax Calc (`in-capital-gains`)

**Live App (Pending GH Publisher)**: https://peterkuo.github.io/in-capital-gains/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable India Capital Gains Tax Calculator (`IN` region only) built around India's post-Union Budget 2024-25 rules (Finance (No. 2) Act, 2024, continuing into FY 2025-26 / 2026-27).

> **Disclaimer**: For local estimation reference only — not official tax, legal, or financial advice. Surcharge, Section 54/54EC exemptions, NRI TDS, and basic exemption slab adjustments are not modeled.

## Features

- **Listed Equity & Equity Mutual Funds (STT paid)**:
  - **STCG (< 12 months)**: 20% flat u/s 111A (+ 4% Health & Education Cess).
  - **LTCG (≥ 12 months)**: 12.5% u/s 112A on gains exceeding ₹1,25,000 annual exemption (toggleable if exemption already exhausted).
- **Immovable Property (Land / Building)**:
  - **STCG (< 24 months)**: Taxed at user-selected Income Tax Slab rate (`0% / 5% / 10% / 15% / 20% / 30%`).
  - **LTCG (≥ 24 months)**: Side-by-side SVG comparison of **12.5% without indexation** vs **20% with official CBDT CII indexation** (FY 2001-02 = 100 through FY 2025-26 = 376 and FY 2026-27 = 384) for resident individuals/HUFs on properties acquired before 23 July 2024, automatically highlighting the lower-tax option and exact savings.
- **4% Health & Education Cess Toggle**: Configurable inside **Help (`?`)**, defaulting to standard IT Act 4% Cess included.
- **100% Local & Offline**: All inputs stay in browser `localStorage` on your device. Zero runtime CDN dependencies, zero input tracking.
- **Languages**: Supports Hindi (`hi`) and English (`en`) UI per `(A)`-class region-specific rules (`IN`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/in-capital-gains/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
