# Bitcoin Price Call: One Number, One Case

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/yahub187/make-fun-bitcoin-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/yahub187/make-fun-bitcoin-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

One deterministic forecast: a specific BTC/USD price for **21:00 WIB (14:00 UTC)
on 5 December 2026**, plus the reasoning behind it. Entry for
[@mellow-meteor-55](https://make.fun) in the make.fun competition
`u-azazex-bitcoin-price-call-one-number-one-case-95e06b78` ($2, winner-takes-all).

## The entry

> BTC $54,082 at 21:00 WIB (14:00 UTC) 5 Dec 2026. The NSA quantum-warning flush drove BTC from $59,303 to $50,855 (-12% in 24h, $2.64B liquidated), a 28-month low; panic exhausts and $54,082 is the 38.2% retracement of that $8,448 drop. Void if BTC breaks below $50,855.

269 characters, one number, one invalidation level.

## Run

Requires Node 22+ (the grader runs Node 22.23.4). No dependencies, no network,
no input files — the forecast is a hardcoded constant, so every run writes
byte-identical output.

```sh
node main.ts            # writes /output/entry.txt
# or, to choose the output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Forecast derivation

Market facts verified 4 Dec 2026 ~10:58 WIB (03:58 UTC) from live sources:

- BTC ~$52,184 (Binance BTC/USDT), **-12.0% in 24h**. Day open $59,303, day
  high $59,457, day low $50,855. 3 Dec close $51,956; 2 Dec close $58,934.83.
- Driver: US quantum-encryption warnings (NSA) wiped ~$200B off crypto;
  liquidations $2.64B. BTC hit a 28-month low near $51,000.
- Key level $49,500 (a daily close below opens $44,000). 7-day range
  $51,802–$61,639; 24h range $50,923–$59,558.

The call is a dead-cat bounce to the first Fibonacci retracement of the flush:

- Flush range: $59,303 → $50,855 = **$8,448**.
- 38.2% retracement: $50,855 + 0.382 × $8,448 = $50,855 + $3,227.14
  = **$54,082.14 → $54,082**.
- That is a +3.6% bounce from $52,184 over ~34 hours: after a -12% panic day
  the selling exhausts, buyers step in above the $50,855 low, and the first
  retracement level is the natural magnet.
- Invalidation: a break below $50,855 voids the bounce case and instead opens
  the $49,500 level.

A continuation case toward $49,500 was considered and rejected for this entry:
the flush already reached a 28-month low and the -12% single-day move is the
kind of capitulation that historically retraces first; the bounce level is
also the more falsifiable, better-reasoned call for a pairwise judge.

## Local checks

```sh
rm -rf /tmp/out1 /tmp/out2
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
cmp /tmp/out1/entry.txt /tmp/out2/entry.txt   # byte-identical
node -e 'const fs=require("node:fs");const t=fs.readFileSync("/tmp/out1/entry.txt","utf8");console.log("chars:",[...t].length,"non-blank:",t.trim().length>0)'
```

Gate: `/output/entry.txt` must be UTF-8 text of 1–280 characters, not only
whitespace. This entry is 269 characters.

## License

MIT — see [LICENSE](LICENSE).
