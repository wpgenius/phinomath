# Instructions for coding agents

Read this before changing anything. What the plugin must do is in
[REQUIREMENTS.md](REQUIREMENTS.md); setup and releases are in [README.md](README.md).

## WordPress skills

Before changing this repo's code, read and follow:
- `.claude/skills/wp-plugin-development/SKILL.md`: WordPress security, hooks and lifecycle.
- `.claude/skills/wp-plugin-directory-guidelines/SKILL.md`: the WordPress.org guidelines and Plugin Check.

## Commands

| Command | What it does |
|---|---|
| `composer install` / `npm ci` | Install the development tools |
| `composer lint` | PHP syntax of every file |
| `composer phpcs` / `composer phpcbf` | WordPress Coding Standards / fix what can be fixed |
| `composer security` | Every security finding (escaping, input, nonces, SQL) |
| `composer phpstan` | Static analysis |
| `composer test` | PHP unit tests (no WordPress needed) |
| `npx vitest run` | JS tests |
| `npm run test:integration` | Integration tests in WordPress (wp-env, Docker) |
| `npm run lint` | JS and CSS lint |
| `npm run build` | Build into `build/`; commit it with the source change |
| `composer make-pot` | Refresh the translation template after changing a string |
| `bin/presubmit/run.sh --strict` | WordPress.org pre-submission checks (Plugin Check, `WP_DEBUG` runs) |

Run lint, PHPCS, PHPStan and both test suites before opening a pull request.

## Layout

- `phinomath.php`: plugin header and bootstrap. `uninstall.php`: cleanup.
- `src/`: PHP classes, one per file, autoloaded; `src/Plugin.php` starts them.
- `src/calculators/<type>/`: one calculator: `definition.php` (fields, results,
  labels) and `view.js` (how it calculates).
- `src/runtime/`: the front-end code all calculators share.
- `src/Elementor/`: Elementor widgets; a new calculator needs a class in `Widgets/`.
- `src/vendor/financial-calculators/`: the formula library. Never edit it by hand:
  `bin/update-financial-calculators.sh vX.Y.Z` updates it.
- `blocks/`: block sources. `build/`: compiled output (committed).
- `tests/`: PHP unit and integration tests, and JS tests in `tests/js/`.
- `.distignore` decides what ships: anything not listed there is in the zip.

## Rules for this repo

- Every change starts with a GitHub issue, one per change, with a type label
  (`enhancement`, `fix`, `security`, `maintenance`). Its title becomes the changelog
  line; add `changelog:skip` when users wouldn't notice the change.
- Work on a branch and open a pull request that closes the issues (`Closes #N`,
  one line each). It is squash-merged; `main` is protected.
- Releases are automatic: a merge that changes the shipped files makes one. Never
  edit the version, `Stable tag` or the changelog by hand.
- Escape output late, validate and sanitize input, check nonces and capabilities on
  every action. Prefix everything global with `phinomath`.
- Saved content depends on the shortcode `[phinomath]`, the block name, the Elementor
  widget and control names, and the option name: never rename them.
- No credits to an AI tool in commits or pull requests, and never write the phrases
  that skip CI in a pull request title or body.

## Repo standard

This repo follows [WP Repo Standard](https://github.com/wpgenius/wp-repo-standard). In every session, whatever the task, run this once before your final message:

    grep -ohE 'linked-issue@[0-9a-f]+ # v[0-9.]+|plugin version: [0-9.]+' .github/workflows/linked-issue.yml .github/standard-version

If the `linked-issue` version is newer than the `plugin version`, end your message with one line: WP Repo Standard has an update (from the `plugin version` to the `linked-issue` version; these are the standard's versions, not this project's), and `/wp-repo-standard:adopt` takes it, after updating the WP Repo Standard plugin. Never run it without a yes. If they're equal, say nothing.
