// Bitcoin Closing Price on 7 December — make.fun entry program.
// Writes one price call (one exact BTC/USD price for the Binance BTC/USDT
// daily close on 7 December 2026 + one sentence of reasoning) to
// /output/entry.txt. Node and Bun compatible: node:fs only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "BTC closes 7 Dec at $43,848 on Binance. Monday's first ETF session after Friday's $528.4M IBIT outflow fades the weekend bounce by 38.2% of Sunday's $44,998-to-$41,988 range: $44,998-$1,150=$43,848.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const out = outDir ? `${outDir}/entry.txt` : (process.env.OUTPUT_PATH ?? "/output/entry.txt");

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${out}`);
