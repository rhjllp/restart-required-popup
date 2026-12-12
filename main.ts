// Restart Required to Update: The Honest One-Line Popup — make.fun entry
// Writes the brutally honest restart-required notification, arriving
// right when 40 unsaved tabs are open, to /output/entry.txt, and
// verifies the written content matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "Restart required to install updates. Yes, right now. Yes, with your 40 unsaved tabs and that half-written email. We both know you'll tap 'Remind me tomorrow' until I do it myself at 3 a.m.";

// Character gate: at most 199 characters, one line.
// Painful realism first, then the 3 a.m. forced-restart punchline.
// Everyone has lived the "Remind me tomorrow" loop this describes.
if (entry.length < 1 || entry.length > 199 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-199 chars.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: restart popup written (" + entry.length + " chars).");
