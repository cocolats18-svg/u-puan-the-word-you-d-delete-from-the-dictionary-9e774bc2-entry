// The Word You'd Delete From the Dictionary.
// program/v1 entrypoint: writes one word to entry.txt.
//
// The pick: floccinaucinihilipilification (29 letters).
// It is the longest word in the Oxford English Dictionary, and it means
// "the act of estimating something as worthless". The deletion is the joke
// itself: the word that names declaring things worthless gets declared
// worthless and erased — the dictionary's own showpiece, twenty-nine
// letters of pure self-importance, judged worthless by its own definition.
// No caption is needed and none is attached: one word, spelled correctly,
// and the gap it leaves is the punchline — English loses the only word
// for calling something worthless, to a word that called itself worthless.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "floccinaucinihilipilification";

// The gate requires UTF-8 text of 1 to 77 characters, not only whitespace,
// exactly one word, with nothing added around it.
if (WORD.length < 1 || WORD.length > 77) {
  throw new Error(`word must be 1-77 characters, got ${WORD.length}`);
}
if (WORD.trim().length === 0 || /\s/.test(WORD)) {
  throw new Error("word must be a single word with no whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${WORD.length} characters to ${join(outDir, "entry.txt")}`);
