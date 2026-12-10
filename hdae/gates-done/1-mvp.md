# Implement and validate MVP

## Scope
All user-requested initial features, artwork, licenses, flake, deployment workflow,
and contributor documentation. No backend, frameworks, personal-site edits, or
social posting. Owner approved execution on main without further approval.

## Tasks
- [x] Implement 16 entries, 15 original prototypes, preserved imported PNG.
- [x] Validate builds, local server, browser workflows, and independent-site invariant.

## Acceptance and verification plan
- `nix build`, `nix flake check`, direct `hugo --minify --panicOnWarning`: pass.
- Local server: 16 pages and direct PNGs return 200; image signatures/dimensions
  match metadata; internal links and assets resolve under `/http.nix/`.
- Browser: search plus category filtering and empty results work; all three copy
  formats are correct, native clipboard works, denied clipboard opens selectable
  fallback; navigation, keyboard controls, no-JS, mobile layout work.
- Imported PNG SHA-256 equals source; personal website Git status unchanged.
- README and contribution workflow describe actual commands, paths and rights.
- Final visual judgment remains with owner; screenshots support review.

## Evidence
Verified 2026-12-10. Evidence directory: `/home/r1w1s1/projects/pi-projects/http-nix/`.

- `nix-build.log`, `flake-check.log`, `hugo-build.log`: all exit 0; locked
  Hugo 0.170.1, production build warning-free. Initial deprecated languageCode
  setting corrected to supported locale; templates use the current lookup layout.
- `http-local.log` (`check-http.py`): gallery, section, all 16 detail pages, all
  16 PNGs, 37 distinct internal link/asset targets, sitemap, robots, 404 all pass.
  PNG signatures, MIME types, dimensions and served bytes match committed assets.
- `browser-local.log` (`browser.mjs`): Firefox passes search/category intersection,
  case-insensitive multiword search, empty state, all 48 copy controls and correct
  URL/Markdown/HTML text, real clipboard write/read, permission-denied and absent-API
  fallback with selected text, detail navigation, image metadata, keyboard Tab,
  390px single-column layout without horizontal overflow, original meme dimensions.
- `browser-nojs.log` and `local-no-js-{gallery,detail}.png`: isolated Firefox
  javascript.enabled=false profile renders images and navigation, no search/copy
  controls. Screenshots inspected; no DOM assertions claimed because Firefox
  async BiDi evaluation also stalls with scripting disabled.
- `local-{desktop,mobile,detail,meme}.png`: visual evidence; initial art reviewed.
  Final subjective appearance remains for owner review, not automatic acceptance.
- Imported original SHA-256: c62fa2c21f8f1c3882cd348ff47b97e74a8e24121655798141597f2880503c61.
- `git -C ../r1w1s1.github.io status --porcelain`: empty, unchanged from baseline.
- `node --check static/site.js` and `git diff --cached --check`: pass.
- Workflow action commit identities verified through GitHub API. README commands,
  paths, contribution steps, MIT/CC BY terms and imported-media exception reviewed.
- Coverage: functionality, failure paths, navigation, responsive/no-JS behavior,
  immutable URL compatibility, deployment inputs, docs, licensing included.
  Backend security, database migration and authenticated user state: not applicable.

No remaining MVP tasks. Browser checks cover Firefox, not every receiving social
platform; third-party image caching and rendering are outside this static site.

## Delivery and review
Branch main, no PR. MVP commit `ca452d8`; verification record in the next commit.
Passed and closed under owner's explicit two-gate batch delegation, not individual
visual acceptance. Next action: execute publication gate.
