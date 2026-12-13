import { mkdirSync, writeFileSync } from "node:fs";

// One home recipe line: a named dish, one concrete trick, and the family
// habit that makes it taste like home rather than a diner copy.
const line =
  "Dad's grilled cheese tastes like home: mayo, not butter, spread outside, pressed sizzling under a warm mug until it shatters gold — molten, steaming, and he still cuts my crusts off at thirty.";

let dir = "/output";
try {
  mkdirSync(dir, { recursive: true });
} catch {
  dir = "output";
  mkdirSync(dir, { recursive: true });
}
writeFileSync(`${dir}/entry.txt`, line + "\n", "utf8");
console.log(`${[...line].length} chars`);
console.log(line);
