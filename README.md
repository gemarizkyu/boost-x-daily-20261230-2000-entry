# Boost X Daily — 30 December 2026 Round

[![make.fun · boost-x-daily-20261230-2000](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261230-2000/gemarizkyu/boost-x-daily-20261230-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261230-2000/gemarizkyu/boost-x-daily-20261230-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)

Entry for the make.fun Boost X daily bounty (30 December 2026, 20:00 round).
It collects four quote posts published from the @Breecilla account on X,
each one quoting a target post for this round and carrying the play code
`makefun-pear-sweater-banister`.

The four live quote URLs are listed in `POSTS.json` in this repository,
in the order they were posted. Keep those posts public while the round
is being scored.

## Validator

`main.ts` is a small Node.js validator using only the standard library.
It reads `POSTS.json` from `MAKEFUN_BOT_DIR` (or the current directory),
checks that `posts` holds between one and four unique
`https://x.com/<account>/status/<digits>` URLs that all belong to the
same account, then writes the same `POSTS.json` into
`MAKEFUN_OUTPUT_DIR` (or the current directory) and logs how many
posts were written.

Run it with:

```sh
node main.ts
```

or, to choose the output folder explicitly:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boost-x-out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/r/yyra59b6)</sub>
