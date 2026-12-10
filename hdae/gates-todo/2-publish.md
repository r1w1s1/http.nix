# Publish and validate Pages

## Scope and dependency
After gate one passes, create `r1w1s1/http.nix` public repository, push main with SSH,
configure Actions-based Pages, verify deployment. No social announcements.

## Tasks
- [ ] Create exact public repository and verify SSH remote before push.
- [ ] Configure Pages, push, inspect Actions and deployed public endpoints.

## Acceptance and verification plan
- GitHub API identifies exact public non-fork repository, main branch.
- Git remote is `git@github.com:r1w1s1/http.nix.git`; push succeeds.
- Pages build source is workflow; Actions concludes success and serves configured URL.
- Public gallery, all 16 pages, PNGs and assets return 200; image checksum matches
  imported original; browser checks copying and base paths on deployed site.
- Working tree clean, changes committed/pushed, concise final report includes
  public URLs, structure, commands, and honest limitations.

## Evidence
Pending. Evidence outputs outside repository in the approved test directory.

## Delivery and review
Main, no PR. Automatically close when verified under owner's explicit batch
approval. Stop only for a genuine blocker. Final subjective appearance review
belongs to owner, not an automatic acceptance claim.
