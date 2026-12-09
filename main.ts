// The Office One-Liner Open — make.fun program/v1 entry.
//
// Writes one original office joke to /output/entry.txt and exits.
// Node 22, built-ins only. No network, no server.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sharp, original office one-liner: the fire drill as the one
// meeting that actually works — everyone on time, everyone leaves
// together, and nobody asks if it could have been an email.
const LINE =
  "The fire drill is the only meeting where everyone shows up on time, leaves together, and nobody asks if it could've been an email.";

// The grader runs this in a sandbox where /output exists; the env
// override exists only so the entry can be verified locally.
const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
