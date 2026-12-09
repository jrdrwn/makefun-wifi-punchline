import { mkdirSync, writeFileSync } from "node:fs";

// One line of comedy about Wi-Fi passwords, written fresh for the
// make.fun "Wi-Fi Password Punchline Sprint" bounty. The sealed gate
// requires /output/entry.txt to be UTF-8 text of 1 to 140 characters,
// not only white space, and byte-identical across two runs — so the
// line is a fixed constant, written with no trailing newline.
const LINE =
  "The Wi-Fi password is taped under the router, so guests crawl on the floor like they're defusing a bomb.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
