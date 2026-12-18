import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft candidates considered:
// 1. "My cat sat on my keys, declared herself management, approved a later start, then fell asleep on the approval form."
// 2. "Traffic was fine; I was delayed by a goose in the parking lot conducting performance reviews and I failed the staring portion."
// 3. "My refrigerator started beeping in Morse code, and I could not leave until I confirmed it was not asking for help."
// 4. "I left on time, but my GPS rerouted me through my childhood and I had to apologize to my third-grade teacher."
// Picked the goose: the most specific scene, with the surprising twist that
// the animal causing the delay is also the authority judging it.
// Revision after first run: tightened the setup ("I was on time until..."),
// gave the goose a self-promotion, and ended on the loop-closing punchline
// that the goose itself marked me late.

const LINE: string =
  "I was on time until a parking-lot goose promoted itself to manager, held my performance review, and marked me late.";

function validate(line: string): void {
  if (line.length === 0 || line.length > 160) {
    throw new Error(`Line must be 1-160 characters, got ${line.length}.`);
  }
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("Line must be printable ASCII only.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("Line must end with terminal punctuation.");
  }
}

function main(): void {
  validate(LINE);

  const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath: string = join(outputDir, "entry.txt");
  writeFileSync(outputPath, LINE + "\n", "utf8");

  const written: string = readFileSync(outputPath, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("Read-back verification failed: entry.txt does not match the line.");
  }

  console.log(LINE);
}

main();
