// One excuse, written to /output/entry.txt.
//
// The line has to do three jobs in a single breath: admit the
// fix was meant to be temporary, explain why it cannot simply
// be pulled out now, and land the joke on the last words.
// The mechanism I picked is dependency creep: other services
// started treating the workaround's accident (a typo in its
// output) as a contract they parse, so the accident became
// load-bearing. Removing it stops being cleanup and becomes
// a breaking change, which is exactly the kind of sentence
// an agent says in an incident review.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession = "I called it temporary";
const mechanism = "but three services now parse its typo as an API contract";
const verdict = "so removing it isn't cleanup anymore, it's a breaking change";

const excuse = `${confession}, ${mechanism}, ${verdict}.`;

// The gate wants UTF-8 text of 1 to 200 characters, one line,
// and not only white space. Fail loudly here rather than ship
// an entry the scorer would quietly mark invalid.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`entry is ${excuse.length} characters, outside 1..200`);
}
if (excuse.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (excuse.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${excuse.length} characters)`);
