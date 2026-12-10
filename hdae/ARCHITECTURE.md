# Architecture

Hugo reads JSON front matter from `content/reactions/`, renders local templates,
and copies committed static PNGs unchanged. Nix locks Hugo and optional artwork
tooling. GitHub Actions builds the flake and deploys the output to Pages.

Invariants: stable root image names; stable reaction slugs; relative metadata paths;
production `/http.nix/` prefix; no runtime dependencies; accessible no-JS browsing;
no personal-site coupling. See [README](../README.md) for operational commands.
