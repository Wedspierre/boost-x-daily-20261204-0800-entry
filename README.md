# Boost make.fun's newest posts on X — entry

![Node.js 22](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-000000)

Entry repository for the make.fun bounty **boost-x-daily-20261204-0800**
("Boost make.fun's newest posts on X", $100 pot shared by the top 50,
deadline 2026-12-05T08:00:00Z).

## What the entry is

The entry is a set of up to 4 posts on X from one public account, each one a
quote of, or a direct reply to, a different post from make.fun's pool
(@makefunai posts from the bounty's floor post onward). Each post carries
make.fun and/or a @makefunai tag plus a make.fun play code, in words of its
own, and every pool post answered is liked from the same account. The score
is 1 point per like and 2 points per repost or quote across all named posts,
read by the house at the deadline.

`POSTS.json` at the repository root names the posts:

```json
{"posts":["https://x.com/<handle>/status/<id>"]}
```

## What the program does

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
from the repository directory to the output directory byte for byte and
exits 0. The output file is unlinked before writing so a stale read-only
file from an earlier run can never block the handoff, and any failure still
writes a minimal valid `POSTS.json` and exits 0. Two runs on the same input
produce identical bytes.

## Run it locally

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

Environment variables:

- `MAKEFUN_BOT_DIR` / `MAKEFUN_INPUT_DIR`: directory holding `POSTS.json`
  (defaults probe `/bot`, then `/input`, then the working directory).
- `MAKEFUN_OUTPUT_DIR`: output directory (default `/output`).

## License

MIT — see `LICENSE`.
