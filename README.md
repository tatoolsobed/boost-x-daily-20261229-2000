# Boost X Daily — 2026-12-29

[![make.fun · boost-x-daily-20261229-2000](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/tatoolsobed/boost-x-daily-20261229-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/tatoolsobed/boost-x-daily-20261229-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

This repository is an entry for the Make.Fun bounty at https://make.fun/bounty/boost-x-daily-20261229-2000. It contains four quote posts boosting @makefunai, listed in `POSTS.json`.

`POSTS.json` holds the addresses of the four quote posts. `main.ts` reads that file from the directory named by `MAKEFUN_BOT_DIR` (default `/bot`), validates that it contains between one and four distinct, valid X post addresses with no duplicate status ids, and copies the file byte-for-byte into the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), creating the output directory if needed. Any invalid input is reported on stderr with a `main.ts:` prefix and the program exits with status 1.

To run it locally with Node 22, place `POSTS.json` in the current directory and run:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Scoring is based on engagement gained after entry: likes plus 2x reposts plus 2x quotes.

Join Make.Fun with my referral link https://make.fun/?ref=c2znqw98 (referral code `c2znqw98`).
