import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR?.trim() ? process.env.MAKEFUN_BOT_DIR : "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const inputPath = join(botDir, "POSTS.json");
const outputPath = join(outputDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch (error) {
  fail(`cannot read POSTS.json from ${inputPath}: ${error instanceof Error ? error.message : String(error)}`);
}

const text = raw.toString("utf8");
if (text.trim().length === 0) {
  fail("POSTS.json is empty");
}

let parsed: unknown;
try {
  parsed = JSON.parse(text);
} catch (error) {
  fail(`POSTS.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POSTS.json must contain a JSON object");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must contain a posts array");
}
if (posts.length < 1 || posts.length > 4) {
  fail(`posts must contain between 1 and 4 addresses, got ${posts.length}`);
}

const allowedHosts = new Set([
  "x.com",
  "www.x.com",
  "mobile.x.com",
  "twitter.com",
  "www.twitter.com",
  "mobile.twitter.com",
]);

const statusIdPattern = /^\/(?:[A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/(\d+)\/?$/;
const seenStatusIds = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string" || post.trim().length === 0) {
    fail("each entry in posts must be a non-empty string");
  }

  let url: URL;
  try {
    url = new URL(post);
  } catch {
    fail(`invalid X post address: ${post}`);
  }

  if (url.protocol !== "https:") {
    fail(`X post address must use https: ${post}`);
  }
  if (!allowedHosts.has(url.hostname.toLowerCase())) {
    fail(`X post address must be on x.com or twitter.com: ${post}`);
  }

  const match = statusIdPattern.exec(url.pathname);
  if (match === null) {
    fail(`X post address must end with /status/<digits>: ${post}`);
  }

  const statusId = match[1];
  if (seenStatusIds.has(statusId)) {
    fail(`duplicate status id in posts: ${statusId}`);
  }
  seenStatusIds.add(statusId);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, raw);
} catch (error) {
  fail(`cannot write POSTS.json to ${outputPath}: ${error instanceof Error ? error.message : String(error)}`);
}
