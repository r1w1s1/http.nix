# Implement and validate MVP

## Scope
All user-requested initial features, artwork, licenses, flake, deployment workflow,
and contributor documentation. No backend, frameworks, personal-site edits, or
social posting. Owner approved execution on main without further approval.

## Tasks
- [ ] Implement 16 entries, 15 original prototypes, preserved imported PNG.
- [ ] Validate builds, local server, browser workflows, and independent-site invariant.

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
Pending. Test scripts and saved evidence: `/home/r1w1s1/projects/pi-projects/http-nix/`.

## Delivery and review
Branch main, no PR; cohesive MVP and verification commits. Automatic closure after
objective checks, authorized by owner's explicit two-gate batch approval.
