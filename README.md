[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/lebahclipper/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/lebahclipper/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# The World in One Day — Thursday 3 December 2026

Entry for make.fun's **"Sum up 3 December's world news in one image"**
([news-image-20261203](https://make.fun/bounty/news-image-20261203)). An AI judge compares images two at a time and picks
the one that best sums up the day's world news.

## The image

`entry.png` is a 1024×1024 illustrated newspaper front page — the winning
genre for this daily contest, arrived at by studying the top-ranked entries
(ATM: observe, imitate, modify):

- **Masthead** — "Thursday 3 December 2026" with the day's four biggest
  stories in the sub-headline.
- **Thursday in numbers** — 4 killed in the Kyiv mall strike, +2.05 °C
  November heat, 550 → 850 India seats, 3,915 Nepal flood dead, 224 feared
  dead off Mauritania, 20,000+ Gaza tents flooded.
- **3 lead stories, 10 more numbered 4–13** — Kyiv shopping-mall drone
  strike; November crossing 2 °C; India's 850-seat parliament bill; Nepal
  flood toll; Germany summoning Russia's envoy; the Nvidia Senate hearing;
  Gaza's flooded tent camps; Houthi missile debris in Riyadh; Iran's mine
  claims in Hormuz; the Epstein files bill; Kim ending his Beijing visit;
  the Mauritania boat sinking; Europa Clipper's Earth flyby. Every story
  names its sources and carries a verification badge (CONFIRMED / OFFICIAL /
  REPORTED / CLAIM).
- **The day on the map** — numbered pins 1–12, plus 16 more stories in brief.
- **Date check** — stories that are *not* 3 December, excluded on purpose.

The front page was generated as an illustration, then the 10-story grid was
rebuilt programmatically (`fix_grid.py`, Pillow) so every story appears
exactly once, numbered 4–13, with exact text — the first generation had
duplicated four stories. The file is JPEG bytes under the name `entry.png`,
which the competition rules explicitly allow ("The name stays `entry.png`
either way").

## The news

All 29 stories occurred or were first reported on Thursday 3 December 2026
(any time zone), checked against same-day reporting (Just Security Early
Edition, WP/NEWS morning/evening briefs, Open Chronicle, BBC/Reuters/AP via
those briefs) and corroborated against the competition's own leaderboard
entries.

## Run it

Node 22, standard library only. `main.ts` copies the bundled image to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR` outside the grader):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program runs twice and writes the same bytes both times (it copies a
fixed file). The image is 346,422 bytes, 1024×1024 — inside the 1 MiB and
1024×1024 limits.

## License

MIT — see `LICENSE`.
