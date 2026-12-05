// Nightshift tagline entry: writes one tagline to /output/entry.txt.
// The judge ranks lines that name Nightshift and what it measures (x402 agent
// payments, on-chain), make a checkable claim, and carry public corrections.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Pass 2: criteria 1-2 in the first sentence (who, what, where, "every" as the
// checkable claim); criterion 3 as a quotable contrast in the second.
const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain. Corrections published, never buried.";

const OUT = process.env.ENTRY_OUT ?? "/output/entry.txt";

// Mirror the sealed gate (1-100 chars, not blank) plus the brief's word cap.
function gate(text: string): void {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (text.trim().length === 0) throw new Error("tagline is blank");
  if (chars > 100) throw new Error(`tagline is ${chars} chars, gate allows 100`);
  if (words >= 15) throw new Error(`tagline is ${words} words, brief wants under 15`);
}

gate(TAGLINE);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TAGLINE, "utf8");
