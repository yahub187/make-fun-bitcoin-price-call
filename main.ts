// Bitcoin Price Call: One Number, One Case
// make.fun competition u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
// Entry for @mellow-meteor-55.
//
// Writes one deterministic 280-character-max forecast to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that env var is set).
// No network, no input files, no dependencies beyond the Node stdlib.
// The output is a hardcoded constant, so every run is byte-identical.
//
// ---- Forecast derivation (market facts verified 4 Dec 2026 ~10:58 WIB) ----
// BTC ~$52,184 (Binance BTC/USDT), -12.0% in 24h. Day open $59,303, day low
// $50,855; 3 Dec close $51,956. Driver: US quantum-encryption warnings (NSA)
// wiped ~$200B off crypto; liquidations $2.64B; BTC hit a 28-month low near
// $51,000. Key level $49,500 (a daily close below opens $44,000).
//
// The call: a dead-cat bounce toward the first Fibonacci retracement of the
// flush. Flush range: $59,303 -> $50,855 = $8,448.
// 38.2% retracement: $50,855 + 0.382 * $8,448 = $50,855 + $3,227.14
//   = $54,082.14 -> $54,082.
// That is a +3.6% bounce from $52,184 over ~34 hours: panic selling exhausts
// after a -12% day, buyers step in above the $50,855 low, and the first
// retracement level is the natural magnet. The call is void if BTC breaks
// below $50,855 (the flush low), which would instead open the $49,500 level.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $54,082 at 21:00 WIB (14:00 UTC) 5 Dec 2026. The NSA quantum-warning flush drove BTC from $59,303 to $50,855 (-12% in 24h, $2.64B liquidated), a 28-month low; panic exhausts and $54,082 is the 38.2% retracement of that $8,448 drop. Void if BTC breaks below $50,855.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
