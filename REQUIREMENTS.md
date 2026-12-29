# Requirements

What this project must do, for the people and the coding agents who change it.
Keep it short and true; update it in the same pull request as a change it describes.

## Purpose

A WordPress plugin that adds financial calculators to a site. Visitors move a slider
or type a value, and the results, amounts in words and chart update at once.

## Users

- Site owners who add a calculator to a page with a block, an Elementor widget or a
  shortcode. (to confirm)
- Their visitors, who use it to estimate an investment or a loan.

## Must-have features

- Calculators: SIP, step-up SIP, lump sum, SWP, goal, retirement, EMI, fixed deposit
  (FD), recurring deposit (RD), PPF and CAGR. Each one is a variation of the
  Phinomath Calculator block, an Elementor widget and a `[phinomath type="…"]`
  shortcode type, all with the same markup from `src/Calculator/Renderer.php`.
- Starting value, lowest, highest and step of every field: for the whole site in
  Settings → Phinomath, and per calculator where it is placed. A field can also be a
  list of choices, with only a starting value.
- Settings for currency, digit grouping (Indian or international), amounts in words,
  two colours and the disclaimer.
- Several calculators on one page, also in content added later (popups, tabs, page
  builders).
- Accessible: labelled inputs, keyboard use, announced results, a table for each
  chart, WCAG AA contrast, reduced motion.
- Translation-ready, amounts in words included.
- Scripts and styles load only on pages that show a calculator. No jQuery.
- Works without Elementor: its widgets load only when Elementor is active.

## Out of scope

- (to confirm)

## Supported versions

- WordPress 6.6 or later (`Requires at least`), tested up to the latest release.
- PHP 7.4 to 8.5 (`Requires PHP`).
- Node.js 20.19+ or 22.12+ to build the scripts.

## Dependencies and outside services

- Bundled: [financial-calculators](https://github.com/wpgenius/financial-calculators-js)
  (formulas, number formatting, amounts in words) in `src/vendor/`, and Chart.js,
  built into `build/runtime/`. New formulas go in that library first.
- Optional: Elementor.
- It does not connect to any outside service, and collects no visitor data.

## Data stored

- One option, `phinomath_settings`. No tables, scheduled events or cookies.
- Uninstall deletes it when the settings page's delete-data option is on, on every
  site of a multisite network.
