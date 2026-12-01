// One-Line Language Roast — entry for u-kiencx-one-line-language-roast-2f3f1500.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt only; it never
// writes into the repository directory (the grading sandbox mounts /bot
// read-only, so any write there would fail with EACCES).
const fs = require("node:fs");
const path = require("node:path");

const ENTRY = "JavaScript: the only language where [] + [] is an empty string, [] + {} is an object, and somehow the bug is still your fault."; // 126 chars — gate is 1–160.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
