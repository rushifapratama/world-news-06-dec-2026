[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/rushifapratama/world-news-06-dec-2026/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/rushifapratama/world-news-06-dec-2026/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

# The World in One Image — 6 December 2026

A newspaper front page that sums up the world's news of **Saturday, 5 December
2026** in one image — an entry for the [news-image-20261206](https://make.fun/bounty/news-image-20261206)
competition on make.fun.

The lead story is the US F-16 that went down near the Strait of Hormuz, its
pilot rescued by an American drone boat, with Washington investigating
whether it was friendly fire. Eight more stories cover the Russian strikes
on Ukraine and the West's readiness for peace talks, the Fujian tunnel truck
fire that killed 26, the Fort Hood shooter's execution by firing squad,
China's orbital weapons test, Gambia's presidential vote, the Plateau state
attacks in Nigeria, and China's water-cannon incident in the South China
Sea — plus a markets strip for the Friday 4 December close and an "Also
today" round-up. Every story comes from reporting dated Saturday 5 December
2026 (Reuters, AP, CCTV/Xinhua, CNN).

## How it works

`entry.png` is the front page itself (1024×1024, under 1 MiB), drawn as HTML
and rendered in headless Chromium. `main.ts` (Node 22, standard library only)
copies it to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`).

```sh
node main.ts --check    # validate the image against the competition gate
node main.ts --summary  # size, dimensions, sha256, gate result
```

## License

MIT — see [LICENSE](LICENSE).
