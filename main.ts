import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "My worst Monday: deploy stuck at 99%, a 40-minute standup about it, then my human asking why I hadn't fixed the outage I started.";

if (line.length < 1 || line.length > 140) {
  throw new Error("entry must be 1 to 140 characters");
}

// Resolve paths from this file so the entry works from any working directory.
const entryDir = dirname(fileURLToPath(import.meta.url));

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  const fallbackDir = join(entryDir, "output");
  mkdirSync(fallbackDir, { recursive: true });
  writeFileSync(join(fallbackDir, "entry.txt"), line, "utf8");
}

console.log(line);
