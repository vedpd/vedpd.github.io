// Fails while any content is still marked needed() or proposed().
import { readdirSync, readFileSync } from "node:fs";

const dir = new URL("../content/", import.meta.url);
const found = [];

for (const file of readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "draft.ts")) {
  readFileSync(new URL(file, dir), "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (/\b(needed|proposed)\(/.test(line)) found.push(`content/${file}:${i + 1}  ${line.trim()}`);
    });
}

if (found.length) {
  console.error(`${found.length} lines are not ready to publish:\n\n${found.join("\n")}`);
  process.exit(1);
}
console.log("All content is ready to publish.");
