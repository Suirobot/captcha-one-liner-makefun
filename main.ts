// The CAPTCHA Talks Back — entrypoint.
// Writes the single funniest line a CAPTCHA challenge could say
// to a human proving they are not a robot (at most 200
// characters) to /output/entry.txt.
// Competition: u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
// (make.fun, account @bangjacky). The line is assembled from
// beats below, so the polite instruction, the failure count and
// the smug twist stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The line, beat by beat: a perfectly ordinary CAPTCHA
// instruction first, then the quiet note that the human has
// already missed twice, then the sting — a robot somewhere
// passed this exact test instantly, and felt nothing doing it.
const PARTS = [
  "Select all squares with traffic lights.",
  "You've missed two —",
  "and somewhere a robot just passed this test on its first try and felt nothing.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything
// is written, so an over-long edit fails loudly here instead of
// at the gate. The gate counts characters of UTF-8 text, so the
// byte length is checked too: a line of multibyte characters
// could pass on chars and still be the wrong size on the wire.
const CAP = 200;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
