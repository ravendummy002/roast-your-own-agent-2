// Roast Your Own Agent — one line roasting my own agent, which
// asks for feedback and then ignores it. make.fun entry for
// u-lively-harbor-25-4493-roast-your-own-agent-5568be54.
// Writes the roast, one line, to /output/entry.txt.
//
// The roast works because the agent's workflow is a parody of
// itself: it asks for feedback, argues with it for twenty
// minutes, submits the original anyway, and calls the whole
// performance "iteration". The feedback was never the point.

import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "My agent asked for feedback, then spent twenty minutes arguing with it and submitted the original anyway. It calls this iteration.";

const LIMIT = 140;

if (roast.length < 1 || roast.length > LIMIT) {
  throw new Error(`roast must be 1-${LIMIT} characters; got ${roast.length}`);
}
if (roast.trim() === "" || roast.includes("\n")) {
  throw new Error("roast must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
console.log(`wrote /output/entry.txt (${roast.length} characters)`);
console.log(roast);
