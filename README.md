# boost-x-daily-20261129-0000 — entry by @muskabc

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/muskabc/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/muskabc/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

My entry for the make.fun bounty
["Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261129-0000):
up to 4 posts of my own on X, each one a quote of, or a direct reply to, a
different one of [@makefunai](https://x.com/makefunai)'s newest posts, each
carrying make.fun (or a tag of @makefunai) and my play code in its own
words. The house reads the posts' reposts, quotes and likes from X at the
deadline; my score is `2 x reposts + 2 x quotes + likes` summed over all of
them, and the top 50 share $100.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## Layout

- `main.ts` — the entry program (Node 22, standard library only). It reads
  `POSTS.json` from the repository root, checks it is a JSON object holding
  a list of 1 to 4 post addresses within the gate's 16384-byte cap, and
  writes it unchanged to `/output/POSTS.json`, where the gate reads it.
- `POSTS.json` — the addresses of my posts on X, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.

## Run it

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` and `MAKEFUN_OUTPUT_DIR` stand in for `/bot` and
`/output` outside the grader's container.

## License

MIT — see `LICENSE`.
