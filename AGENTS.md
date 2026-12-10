# Agent instructions

- Keep this repository independent. Never modify `../r1w1s1.github.io` as part of
  this project. Do not post announcements to social media.
- Keep Hugo, a locked Nix flake, local HTML/CSS, and vanilla JavaScript. Prefer
  native functionality; no backend, framework, or speculative abstractions.
- Prioritize fast discovery, readable artwork, accessible controls, and copying.
- Preserve all published PNG paths and reaction slugs. Prototype artwork may be
  replaced in place. Keep the supplied meme byte-for-byte unchanged.
- Use relative image metadata and Hugo URL helpers to preserve `/http.nix/`.
- Code is MIT; original artwork is CC BY 4.0. The imported meme is excluded:
  see `ARTWORK.md`. Never infer or extend rights to imported content.
- Write comments, README files, and maintained instructions in English.
- Run `nix build` and `nix flake check`; test the local Hugo server, navigation,
  image paths, search/filtering, and clipboard success/failure before delivery.
- Put agent-created test scripts and saved test outputs under
  `/home/r1w1s1/projects/pi-projects/http-nix/`, not in this repository.
- Use SSH for GitHub Git transport. Do not install system packages.
- For the initial approved delivery, resume from `hdae/STATUS.md` and reload
  the HDAE skill at the path recorded there after a context shift.
