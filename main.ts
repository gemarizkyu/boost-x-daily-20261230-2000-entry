// SPDX-License-Identifier: MIT
// Validator for the Boost X daily entry (30 December 2026 round).
// Reads POSTS.json, checks the quote URLs, and copies the file to the
// output directory so the bounty runner can pick it up unchanged.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_BOT_DIR || ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || ".";

const raw = readFileSync(join(inputDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw);

if (!data || !Array.isArray(data.posts)) {
  throw new Error("POSTS.json must contain a posts array");
}

const posts = data.posts;

if (posts.length < 1 || posts.length > 4) {
  throw new Error(`expected 1-4 posts, got ${posts.length}`);
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seen = new Set();
let account = null;

for (const post of posts) {
  if (typeof post !== "string") {
    throw new Error("every post must be a string URL");
  }
  const match = pattern.exec(post);
  if (!match) {
    throw new Error(`invalid X status URL: ${post}`);
  }
  if (seen.has(post)) {
    throw new Error(`duplicate post URL: ${post}`);
  }
  seen.add(post);
  if (account === null) {
    account = match[1];
  } else if (match[1] !== account) {
    throw new Error("all posts must belong to the same account");
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify({ posts }) + "\n", "utf8");
console.log(`wrote ${posts.length} post(s)`);
