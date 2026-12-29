=== Phinomath – Financial Calculators ===
Contributors: wpgenius, mkrndmane
Tags: calculator, sip calculator, emi calculator, financial calculator, investment calculator
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.3.0
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

SIP, EMI, FD, PPF, retirement and other financial calculators with live results and charts, as a block, Elementor widget or shortcode.

== Description ==

Phinomath adds financial calculators to your site. Visitors move a slider or type a value, and the results, amounts in words and chart update at once.

= Calculators =

* **SIP**: what a monthly investment grows to.
* **Step-up SIP**: the same, when the monthly investment is raised every year.
* **Lump sum**: what a one-time investment grows to.
* **SWP**: what is left after fixed monthly withdrawals, and when the money runs out.
* **Goal**: the monthly investment needed to reach a goal, after inflation.
* **Retirement**: the savings you need to retire, and the monthly investment to get there.
* **EMI**: the monthly instalment of a loan, with a yearly repayment schedule.
* **Fixed deposit (FD)**: interest and maturity value, with the interest kept or paid out.
* **Recurring deposit (RD)**: what a fixed monthly deposit grows to.
* **PPF**: what yearly deposits grow to in 15 years or more, with a yearly table.
* **CAGR**: the yearly growth rate between a start and an end value.

= Add a calculator =

* **Block**: add the "Phinomath Calculator" block, or one of its variations (SIP calculator, EMI calculator, …), and pick the calculator. Its sidebar sets each field's starting value and limits for that block.
* **Elementor**: drag a calculator from the Phinomath category in Elementor's panel. Each calculator is its own widget, with starting values and limits, colours and typography.
* **Shortcode**: `[phinomath type="sip"]`. Types: `sip`, `step-up-sip`, `lumpsum`, `swp`, `goal`, `retirement`, `emi`, `fd`, `rd`, `ppf`, `cagr`.

Set a field's starting value or limits in the shortcode with the field name, plus `_min`, `_max` or `_step` for its limits:

`[phinomath type="emi" principal="2500000" years="15" years_max="25"]`

The fixed deposit has two lists, set by number. `compoundingperyear` is how often interest is added in a year: 1, 2, 4 or 12. `payout` is the months between two interest payouts: 1, 3 or 12, or 0 for at maturity. The PPF's `years` is 15, 20, 25 and so on, up to 50:

`[phinomath type="fd" amount="500000" payout="3"]`

Several calculators can be placed on one page.

= Settings =

Settings → Phinomath:

* Currency symbol and its position, digit grouping (Indian: 12,34,567 or international: 1,234,567) and amounts in words.
* Main and second colour.
* The disclaimer under every calculator.
* Starting values and limits of each calculator for the whole site. A block, Elementor widget or shortcode can still change them.

= Built for every visitor =

* Works with a keyboard and screen readers: every value has one labelled input, results are announced when they change, and each chart comes with a table of its values.
* Default colours meet WCAG AA contrast. Animations are turned off for visitors who prefer reduced motion.
* Translation-ready, including amounts in words.
* Loads only on pages that show a calculator, with no jQuery.

= Privacy =

Phinomath doesn't collect, store or send any visitor data. Calculations run in the visitor's browser, it sets no cookies and it loads nothing from other sites.

= Source code and build =

The readable source of every compiled file ships in the plugin, and the full project is public on GitHub: https://github.com/wpgenius/phinomath

* `blocks/calculator/` → `build/calculator/` (the block editor script).
* `src/runtime/` → `build/runtime/` (the front-end runtime, which bundles Chart.js).
* `src/calculators/<type>/` → `build/calculators/<type>/` (one script per calculator).
* `src/vendor/financial-calculators/` is the formula library, unminified.

To build it yourself with Node.js 20.19 or later: `git clone https://github.com/wpgenius/phinomath.git`, then `npm install` and `npm run build`. The build uses @wordpress/scripts (webpack); the config is `webpack.config.js` in the repository.

Bundled library sources:

* financial-calculators: https://github.com/wpgenius/financial-calculators-js
* Chart.js: https://github.com/chartjs/Chart.js

== Installation ==

1. In Plugins → Add New, search for "Phinomath", or upload the zip.
2. Activate the plugin.
3. Add the "Phinomath Calculator" block to a page, or paste a shortcode such as `[phinomath type="sip"]`.
4. Optionally, set the currency, colours and limits in Settings → Phinomath.

== Frequently Asked Questions ==

= Is the result financial advice? =

No. The calculators give estimates based on the values entered. They are not financial advice. You can change the disclaimer shown under every calculator in the settings.

= Can I use another currency? =

Yes. Set the currency symbol, its position and the digit grouping in Settings → Phinomath.

= Can I change the starting values and limits? =

Yes: for the whole site in Settings → Phinomath, and per calculator in the block sidebar or the shortcode.

= How do I translate the calculators? =

All text, including amounts in words and the short units on the chart (K, L, Cr, M), is translatable on translate.wordpress.org or with a plugin such as Loco Translate.

= Which libraries does Phinomath include? =

All bundled code is GPL-compatible, loaded from your own site (no CDN), with its readable source in the plugin:

* [financial-calculators](https://github.com/wpgenius/financial-calculators-js) 1.3.0 (MIT): formulas, number formatting and amounts in words. Source in `src/vendor/financial-calculators/`.
* [Chart.js](https://github.com/chartjs/Chart.js) 4.6 (MIT): the charts. Bundled, minified, in `build/runtime/index.js`.

Their licence notices are in `THIRD-PARTY-NOTICES.txt`.

The plugin's own source ships in the plugin and is on [GitHub](https://github.com/wpgenius/phinomath); see "Source code and build" in the description.

= Is my data deleted when I delete the plugin? =

Only if "Delete data on uninstall" is ticked in the settings. On a multisite network, each site's own setting decides for that site.

== Screenshots ==

1. The SIP calculator: sliders, results in figures and words, and the growth chart.
2. The EMI calculator with the principal and interest split and a yearly repayment schedule.
3. The SWP calculator: balance and withdrawals year by year.
4. The Phinomath Calculator block and its sidebar in the editor.
5. Settings: currency, number format, colours, disclaimer and each calculator's limits.

== Changelog ==

= 1.3.0 - 2026-12-29 =

* Enhancement: Fixed deposit (FD) calculator
* Enhancement: Step-up SIP calculator
* Enhancement: Recurring deposit (RD) calculator
* Enhancement: PPF calculator
* Enhancement: CAGR calculator
* Enhancement: Retirement calculator
* Fix: Number boxes no longer stretch beside long labels on phones
* Fix: Settings ignore numbers that are too large to store
* Maintenance: financial-calculators library updated to 1.3.0

= 1.2.0 - 2026-12-26 =

* Enhancement: Elementor widget for each calculator
* Enhancement: Calculators start correctly in the Elementor editor, tabs and popups

= 1.1.11 - 2026-12-15 =

* Maintenance: Include the block's source code in the plugin
* Maintenance: Readme: source code and build instructions

= 1.1.10 - 2026-12-13 =

* Maintenance: Shortcode renamed to [phinomath]

= 1.1.9 - 2026-12-13 =

* Maintenance: Shorten the plugin slug to phinomath
* Maintenance: Shortcode renamed to [phinomath_calculator]

= 1.1.8 - 2026-12-13 =

* Maintenance: Rename the plugin to Phinomath – Financial Calculators
* Maintenance: Tested up to WordPress 7.2

= 1.1.7 - 2026-12-06 =

* Maintenance: Rename the plugin and its code names

= 1.1.6 - 2026-12-04 =

* Maintenance: Rename the plugin

= 1.1.5 - 2026-12-04 =

* Update contributors in readme.txt

= 1.1.4 - 2026-11-29 =

* Maintenance release.

= 1.1.3 - 2026-11-26 =

* Security: Every PHP file the plugin ships blocks direct access
* Maintenance: Removed unused template and email code
* Maintenance: Bundled financial-calculators library ships with its licence file

= 1.1.2 - 2026-11-26 =

* Maintenance: financial-calculators library updated to 1.2.0

= 1.1.1 - 2026-11-26 =

* Fix: One calculator that fails to start no longer stops the others
* Fix: Block editor: old charts are destroyed when the preview refreshes
* Fix: Unique IDs when calculators come from separate requests
* Fix: Errors while showing results show a message instead of breaking the calculator

= 1.1.0 - 2026-11-26 =

* Security: Calculator output escaped where it is printed
* Enhancement: SIP calculator
* Enhancement: Lump-sum calculator
* Enhancement: SWP (systematic withdrawal) calculator
* Enhancement: Goal calculator: the monthly investment a goal needs, after inflation
* Enhancement: EMI calculator with a yearly repayment schedule
* Enhancement: Shortcode: [phinomath type="…"] with per-field values and limits
* Enhancement: Phinomath Calculator block, with a variation for each calculator
* Enhancement: Several calculators can share one page
* Enhancement: Settings: currency, digit grouping, colours, disclaimer and limits
* Enhancement: Accessibility: keyboard, screen readers and WCAG AA colours
* Enhancement: Translations, including amounts in words
* Enhancement: Optional data removal on uninstall, multisite-aware
* Enhancement: Formulas, number formatting and amounts in words from the financial-calculators library
* Enhancement: Charts and calculations bundled and served from your site, without jQuery
* Fix: Plugin description matches what the plugin does
* Maintenance: financial-calculators library updated to 1.1.1
* Maintenance: Readme, screenshots and Playground demo
* Maintenance: Plugin Check clean and guideline review

= 1.0.0 - 2026-11-25 =

* Initial release.
