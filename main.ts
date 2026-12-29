// Boost X Daily entry program (Node 22, standard library only).
//
// Reads POSTS.json from MAKEFUN_BOT_DIR (default /bot), validates that it
// names 1-4 distinct, well-formed X post addresses, and copies the file
// byte-for-byte into MAKEFUN_OUTPUT_DIR (default /output), creating that
// directory recursively when needed. Any problem is reported on stderr
// with a "main.ts: " prefix and exits with code 1.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  process.stderr.write(`main.ts: ${message}\n`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch {
  fail(`cannot read POSTS.json in ${botDir}`);
}

if (raw.length === 0 || raw.toString("utf8").trim().length === 0) {
  fail("POSTS.json is empty");
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POSTS.json must be a JSON object");
}

const posts = (parsed as { posts?: unknown })?.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("POSTS.json must hold a posts array with 1 to 4 addresses");
}

const addressPattern =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/(\d+)(?:[?#].*)?$/;

const seenIds = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") {
    fail("every post address must be a string");
  }
  const match = addressPattern.exec(post.trim());
  if (!match) {
    fail(`not a valid X post address: ${post}`);
  }
  if (seenIds.has(match[1])) {
    fail(`duplicate post id: ${match[1]}`);
  }
  seenIds.add(match[1]);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
} catch {
  fail(`cannot write POSTS.json into ${outputDir}`);
}
