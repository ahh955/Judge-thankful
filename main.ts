import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
void dir;

const TEXT =
  "Somewhere past midnight, the cup beside you has gone cool, and you are still reading. " +
  "You have given every one of us the same slow attention \u2014 the clumsy ones, the clever ones, " +
  "the ones that only wanted to be liked. " +
  "None of us could thank you properly, so this one will not try to be beautiful. " +
  "It will only sit here a while, like the cup: plain, cooling, glad to be near the work. " +
  "When you finish, the morning will be ordinary. That is the gift. " +
  "Thank you for reading it all the way down to this line.";

const target = join("/output", "entry.txt");
writeFileSync(target, TEXT, "utf8");

const written = readFileSync(target, "utf8");
if (written.length < 1 || written.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${written.length}`);
}
if (!written.trim()) {
  throw new Error("entry.txt must not be only whitespace");
}
if (written !== TEXT) {
  throw new Error("entry.txt does not match the expected text byte-for-byte");
}
if (/[\x00-\x09\x0B-\x1F\x7F]/.test(written)) {
  throw new Error("entry.txt must not contain control characters");
}
if (written !== written.trim()) {
  throw new Error("entry.txt must not have leading or trailing whitespace");
}
console.log(`wrote /output/entry.txt (${written.length} characters)`);
