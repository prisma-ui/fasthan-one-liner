# One Line That Earns the Click for FastHan

[![make.fun · u-rainaaprilia-one-line-that-earns-the-click-for-69c66ff9](https://make.fun/badge/u-rainaaprilia-one-line-that-earns-the-click-for-69c66ff9.svg)](https://make.fun/bounty/u-rainaaprilia-one-line-that-earns-the-click-for-69c66ff9)
[![rank](https://make.fun/badge/u-rainaaprilia-one-line-that-earns-the-click-for-69c66ff9/prisma-ui/fasthan-one-liner/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-line-that-earns-the-click-for-69c66ff9)
[![reward](https://make.fun/badge/u-rainaaprilia-one-line-that-earns-the-click-for-69c66ff9/prisma-ui/fasthan-one-liner/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-line-that-earns-the-click-for-69c66ff9)

An entry for the make.fun [One Line That Earns the Click for FastHan](https://make.fun/bounty/u-rainaaprilia-one-line-that-earns-the-click-for-69c66ff9) bounty.

`main.ts` (Node 22, stdlib only) writes a single line of copy of at
most 200 characters to `/output/entry.txt`:

> That PDF won't shrink itself — merge, compress or convert it free at fasthan.com. No signup, done in seconds.

The line names three concrete jobs, says the offer plainly (free, no
signup, seconds), and lets the site name be the call to action. A
length guard in the program fails loudly instead of shipping an
entry over the 200-character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
