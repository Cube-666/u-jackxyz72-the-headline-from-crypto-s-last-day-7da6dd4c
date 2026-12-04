// The Headline From Crypto's Last Day — make.fun bounty
// u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// One line only: the newspaper headline from crypto's last day.
// It is written as a classic obituary notice — the darkest joke
// lands hardest in the driest newspaper voice. The headline is
// 77 characters, well inside the gate's 1–200 character limit.

import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "CRYPTO, 17, DIES SUDDENLY; IN LIEU OF FLOWERS, THE FAMILY REQUESTS REAL MONEY";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE + "\n", "utf8");
