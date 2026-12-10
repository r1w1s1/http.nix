# http.nix

**HTTP status codes and developer reactions, the Nix way.**

[Browse the gallery](https://r1w1s1.github.io/http.nix/) ·
[Contribute artwork](CONTRIBUTING.md)

Share a reaction in an issue, pull request, chat, or post. Search by code or tag,
filter by category, and copy an image URL, Markdown, or HTML directly from a card.
Individual pages include larger previews and social image metadata.

```markdown
![404 — Package not found](https://r1w1s1.github.io/http.nix/404.png)
```

## Develop

Requires Nix with `nix-command` and `flakes` enabled. No global Hugo install needed.

```sh
git clone git@github.com:r1w1s1/http.nix.git
cd http.nix
nix develop
hugo server --bind 127.0.0.1 --baseURL http://localhost:1313/http.nix/
```

Open <http://localhost:1313/http.nix/>. Copy buttons deliberately use the current
build's base URL; local previews copy localhost URLs, production copies public URLs.
Clipboard access requires HTTPS or localhost and browser permission. When denied,
a dialog provides selectable text. Without JavaScript all images and pages remain
available; search and copy controls are hidden.

```sh
nix build                 # Production site in result/
nix flake check           # Build check (current system)
hugo --minify --panicOnWarning  # Direct build inside nix develop
sh artwork/render.sh      # Optional: regenerate prototype PNGs inside nix develop
```

Production HTML stays unminified to retain fully quoted social metadata; the
`--minify` flag still enables minification for other formats. The temporary
`/test/card-a/` and `/test/card-b/` pages remain as X composer regression controls
until production composer testing is complete.

## Structure

- `content/reactions/`: declarative JSON front matter and short descriptions.
- `layouts/`: local Hugo templates; no theme or modules.
- `static/`: stable PNGs, CSS, and vanilla JavaScript.
- `artwork/`: editable original SVG prototypes and optional rendering script.
- `flake.nix`, `flake.lock`: pinned tooling and static-site build.
- `.github/workflows/pages.yml`: Nix build and GitHub Pages deployment on `main`.

## Stable URLs

Images live at the site root, including `404.png`, `500.png`, `rollback.png`, and
`nixos-download-journey.png`. Pages live under `reactions/<slug>/`. Never rename or
remove a published image path. The initial illustrations are prototypes: replace
their bytes at the same filename when improving them. External platforms may cache
old versions; previews and automatic unfurling depend on the receiving platform.

Hugo's production base URL is `https://r1w1s1.github.io/http.nix/`. Keep paths in
metadata relative (no leading slash); templates apply the base path exactly once.
There is no backend, database, frontend framework, remote font, or analytics.
The project is independent of the owner's personal website.

## Deployment

GitHub Pages must use **GitHub Actions** as its build source. Push to `main` or run
**Deploy GitHub Pages** manually. The workflow builds the committed flake, uploads
`result/`, and deploys with a scoped Pages token. To recover a broken deployment,
revert the offending commit and push; do not remove stable image paths.

## Licenses

Source code: [MIT](LICENSE). Original project artwork: [CC BY 4.0](LICENSE-ARTWORK).
The imported download-journey meme has a [separate rights notice](ARTWORK.md) and is
**not** covered by either artwork permission or a blanket project license.
Nix/NixOS names and any marks remain with their respective owners. Unofficial
community project, not affiliated with the NixOS Foundation.
