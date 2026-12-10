# Publish and validate Pages

## Scope and dependency
After gate one passes, create `r1w1s1/http.nix` public repository, push main with SSH,
configure Actions-based Pages, verify deployment. No social announcements.

## Tasks
- [x] Create exact public repository and verify SSH remote before push.
- [x] Configure Pages, push, inspect Actions and deployed public endpoints.

## Acceptance and verification plan
- GitHub API identifies exact public non-fork repository, main branch.
- Git remote is `git@github.com:r1w1s1/http.nix.git`; push succeeds.
- Pages build source is workflow; Actions concludes success and serves configured URL.
- Public gallery, all 16 pages, PNGs and assets return 200; image checksum matches
  imported original; browser checks copying and base paths on deployed site.
- Working tree clean, changes committed/pushed, concise final report includes
  public URLs, structure, commands, and honest limitations.

## Evidence
Verified 2026-12-10. Evidence directory:
`/home/r1w1s1/projects/pi-projects/http-nix/`.

- GitHub API: `r1w1s1/http.nix`, public, fork=false, default branch main.
- SSH origin verified before successful `git push -u origin main`:
  `git@github.com:r1w1s1/http.nix.git`.
- Pages API: build_type=workflow, HTTPS enforced, public URL
  <https://r1w1s1.github.io/http.nix/>.
- Initial deployment: <https://github.com/r1w1s1/http.nix/actions/runs/48625935318>;
  build and deploy both success, source commit `b562dcc`.
- `nix-clean-build.log`, `flake-clean-check.log`: clean committed source passes.
- Downloaded Actions artifact (`ci-artifact/artifact.tar`), extracted under
  `ci-site/`: `diff -qr result ci-site` exits 0, byte-identical local/CI output.
  Evidence: `ci-build-comparison.log` (empty because no differences).
- `http-public.log`: all 18 HTML endpoints (gallery, section, 16 reactions), 16
  PNGs, 37 unique link/asset targets, sitemap, robots and custom 404.html return 200.
  All PNG signatures, dimensions, MIME types and bytes match source. The imported
  meme matches SHA-256 c62fa2c21f8f1c3882cd348ff47b97e74a8e24121655798141597f2880503c61.
- A nonexistent public route returns HTTP 404 with the site's custom error page.
- `browser-public.log`: all Firefox checks pass on HTTPS, including 48 gallery
  copy controls and exact three-format output, native clipboard write/read,
  denied/missing clipboard fallback, category/search combinations, navigation,
  social image URL, mobile overflow check and original meme dimensions.
- `browser-public-nojs.log`, `public-no-js-{gallery,detail}.png`: native no-JS
  navigation and rendered evidence with scripting disabled in an isolated profile.
- `public-{desktop,mobile,detail,meme}.png`: final appearance evidence.
- Code and verification commits `ca452d8`, `b562dcc` pushed to main; no PR.
  This publication record is delivered in a final documentation commit.
- Personal website still clean and unmodified. No social announcements made.

Coverage includes deploy permissions, CI/local reproducibility, public base paths,
stable image compatibility, browser workflows and graceful clipboard failure.
Limitations: Firefox tested, not a full cross-browser/platform matrix; artwork is
replaceable prototype material; the imported meme grants no new reuse rights.
External embed caches/unfurls are controlled by receiving platforms.

## Delivery and review
Main, no PR. Passed and closed under owner's explicit batch delegation after
successful deployment and public verification. No blockers or remaining delivery
tasks. Final subjective appearance review belongs to owner, not an automatic
acceptance claim. Follow-up artwork work must preserve published URLs.
