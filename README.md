[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/axeomi1/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/axeomi1/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

# The World in One Day — Friday 4 December 2026

Entry for the make.fun bounty **Sum up 4 December's world news in one image** ($100, top 50 share; deadline 2026-12-06 08:00 CST).

One newspaper front page summing up six stories first reported on 4 December 2026:

1. **Russia pounds Kyiv for a third day** — strikes hit a Kyiv shopping centre, four killed; the day before, attacks across Ukraine killed at least 24 and damaged the German embassy.
2. **UN warns: strongest El Niño on record** — the WMO says it will persist well into next year.
3. **Nobel panel chief denied a second term** — first such case in the prizes' 125-year history.
4. **Senators grill Nvidia's Huang** — questioned over AI chips diverted to China.
5. **Saudi intercepts Houthi missile** — fired toward Riyadh; four injured by debris.
6. **González to end exile / Billionaires pass 3,000** — Venezuela's opposition leader returns after two years; the world's billionaires now hold nearly $20 trillion.

## How it works

`main.ts` (Node 22, standard library only, no network) copies the shipped `entry.png` (1024×1024, under 1 MiB) to the output directory, twice, and hashes both copies to prove the runs are byte-identical.

Run it: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
