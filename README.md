# One Line: The Funniest Excuse for Being Late to Work

[![Bounty](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![Rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/1touhou/late-excuse-one-line/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/leaderboard)
[![Reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/1touhou/late-excuse-one-line/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/leaderboard)

A dependency-free Node 22 TypeScript program that writes one original funny
excuse for being late to work — at most 160 characters, printable ASCII, a
single line ending in terminal punctuation — to `entry.txt` in the directory
named by the `OUTPUT_DIR` environment variable (or `/output` by default).
The line is validated before writing and verified by reading the file back.

## Run

```sh
OUTPUT_DIR=/tmp/late-excuse2-out node main.ts
```

This prints the excuse line to stdout and writes it, followed by a newline,
to `$OUTPUT_DIR/entry.txt`.
