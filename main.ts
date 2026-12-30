// SPDX-License-Identifier: MIT
// Validator for the Boost X Daily entry dated 30 December 2026.
// It checks the collected quote-post links and copies the manifest
// into the output folder expected by the bounty runner.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

type PostList = { posts?: unknown };

const STATUS_PATTERN = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`Validation failed: ${message}`);
  process.exit(1);
}

function loadManifest(directory: string): { raw: string; posts: string[] } {
  const filePath = join(directory, "POSTS.json");
  let raw: string;
  try {
    raw = readFileSync(filePath, "utf8");
  } catch {
    fail(`could not read ${filePath}`);
  }

  let parsed: PostList;
  try {
    parsed = JSON.parse(raw!) as PostList;
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  const posts = parsed!.posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    fail("posts must be an array containing between 1 and 4 entries");
  }
  return { raw: raw!, posts: posts as string[] };
}

function checkPosts(posts: string[]): void {
  const seen = new Set<string>();
  let account: string | null = null;

  for (const entry of posts) {
    if (typeof entry !== "string") {
      fail("every post entry must be a string URL");
    }
    const match = STATUS_PATTERN.exec(entry);
    if (!match) {
      fail(`not an x.com status URL: ${entry}`);
    }
    if (seen.has(entry)) {
      fail(`duplicate post URL: ${entry}`);
    }
    seen.add(entry);

    const handle = match[1].toLowerCase();
    if (account === null) {
      account = handle;
    } else if (handle !== account) {
      fail("all posts must belong to the same account");
    }
  }
}

function main(): void {
  const sourceDir = resolve(process.env.MAKEFUN_BOT_DIR ?? process.cwd());
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd());

  const { raw, posts } = loadManifest(sourceDir);
  checkPosts(posts);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw.endsWith("\n") ? raw : `${raw}\n`);
  console.log(`Validated ${posts.length} post(s); manifest written to ${outputDir}`);
}

main();

