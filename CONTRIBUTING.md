# Contributing

Keep reactions easy to find and paste. Original, readable artwork beats visual
complexity. No backend, framework, external fonts, or package manager is needed.

## Add a reaction

1. Choose a short lowercase hyphenated slug, or a status code such as `404`.
2. Add `static/<slug>.png`. Terminal cards, illustrations, and memes are welcome;
   no shared artwork template or aspect ratio is required. The gallery preserves
   each image's natural proportions. Keep files reasonably small, set their actual
   dimensions in metadata, and check text readability at typical GitHub PR embed
   widths (about 600px). Keep editable original sources in `artwork/` when available.
3. Copy a file in `content/reactions/` to `<slug>.md`. Its opening JSON object is
   Hugo front matter. Set `title`, `description`, `weight` (gallery order),
   `category` (`http`, `developer`, or `meme`), `category_label`, `image`,
   `image_width`, `image_height`, descriptive `alt`, `tags`, and `rights`.
   `image` must be `<slug>.png`, **without a leading slash or base path**.
4. Explain when to use it in the short Markdown body. Use helpful search tags.
5. Run `nix build`, preview with the README command, and check the gallery,
   individual page, direct PNG, search/category combinations, and all three copy
   formats. Test narrow screens and keyboard navigation. Deny clipboard permission
   to check the manual-copy dialog. With JavaScript disabled, links must still work.
6. Open a pull request with a preview and provenance/license information.

For the terminal prototypes, edit `artwork/<slug>.svg`, then run
`nix develop --command sh artwork/render.sh`. Rendering is optional: normal site
builds use the committed PNGs. Never run the rendering script on the imported meme.

## Compatibility and rights

Published PNG names are permanent. Improve an existing prototype in place; don't
rename it or turn it into a page redirect. Keep page slugs stable too. If dimensions
change, update metadata. Don't remove unrelated content or edit the owner's
separate personal site.

Submit code under MIT and your original artwork under CC BY 4.0. Credit artwork as
“http.nix contributors, CC BY 4.0” with links to the reaction page and license, unless
its metadata specifies another attribution. For imported media, document the
source, permission, and applicable terms separately. Do not assume that an image
found online is licensed. The initial imported meme is an explicit exception with
no additional reuse permission granted by this project.
