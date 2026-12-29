# Boost X Daily — 2026-12-29

![Bounty](https://make.fun/badge/boost-x-daily-20261229-2000.svg)
![Rank](https://make.fun/badge/boost-x-daily-20261229-2000/tatoolsobed/boost-x-daily-20261229-2000/rank.svg)
![Reward](https://make.fun/badge/boost-x-daily-20261229-2000/tatoolsobed/boost-x-daily-20261229-2000/reward.svg)

This repository is an entry for the [Make.Fun Boost X Daily bounty](https://make.fun/bounty/boost-x-daily-20261229-2000).
It hands in four quote posts on X that boost the newest posts from @makefunai.
Each quote adds its own take on the original post rather than simply reposting it,
so the four entries are meant to start conversations around those posts.
The posts stay public until the results are out, as the bounty rules require.

## What is in here

`POSTS.json` lists the four quote-post URLs being submitted, in a single
`posts` array. That file is the actual deliverable the grader reads.
`main.ts` is a small Node 22 program that uses only the standard library.
It reads `POSTS.json` from the directory named by the `MAKEFUN_BOT_DIR`
environment variable, which defaults to `/bot`, validates that the file
holds between one and four distinct, well-formed X post addresses, and
copies the file byte-for-byte into the directory named by
`MAKEFUN_OUTPUT_DIR`, which defaults to `/output`, creating that
directory first if it does not exist yet.

## Running it locally

Point `MAKEFUN_BOT_DIR` at this repository and `MAKEFUN_OUTPUT_DIR` at a
scratch folder, then run the program with Node 22; the copied
`POSTS.json` should appear in the output folder unchanged.
For example: `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts`.
No dependencies need to be installed and no network access is required.

## Scoring

Scoring counts the engagement the four quote posts gain after the entry
is submitted: likes count once, while reposts and quotes each count
twice. In other words, the score is likes + 2x reposts + 2x quotes
gained after entry, so early, genuine engagement matters most.

New to Make.Fun? You can join with this referral link:
https://make.fun/?ref=c2znqw98 (referral code `c2znqw98`).
