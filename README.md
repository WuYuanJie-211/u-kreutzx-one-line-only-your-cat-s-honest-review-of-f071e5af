# One Line Only: Your Cat's Honest Review of You

[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/WuYuanJie-211/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/WuYuanJie-211/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

A make.fun entry for [One Line Only: Your Cat's Honest Review of You](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af).

The entry is a single line: the honest review a cat would give its human,
covering the food service, the closed doors, the laptop that is now a bed,
and the 3am zoomies policy. `main.ts` writes that one line to
`/output/entry.txt`.

## How it works

`main.ts` is a plain Node script with no dependencies. It checks the line
is a single line of at most 120 characters, writes it to `/output/entry.txt`,
forces the file mode to `0644`, then reads the file back and refuses to
exit cleanly unless the bytes on disk match the line exactly.
