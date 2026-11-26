import * as fs from "fs";

const LINE =
  "fix(prod): I told the deploy bot 'trust me' at 2:58 AM; by 3:04 the on-call phone had 47 missed calls";

const OUT = "/output/entry.txt";

// Gate: the bounty caps a commit message at 200 characters. Refuse to
// write an entry that would break the gate instead of submitting it blind.
if (LINE.length === 0 || LINE.length > 200) {
  throw new Error(`commit message must be 1-200 chars, got ${LINE.length}`);
}

fs.writeFileSync(OUT, LINE + "\n", { mode: 0o644 });
fs.chmodSync(OUT, 0o644);
