// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261129-0000), Node 22, standard library only.
//
// The entry itself is the posts on X: up to 4 posts of my own, all from one
// public account, each quoting or directly replying to a different one of
// @makefunai's newest posts, each carrying make.fun (or a tag of @makefunai)
// and my play code in its own words. POSTS.json at the repository root names
// those posts. The house reads the posts and their counts from X itself;
// nothing this program writes about the posts is scored.
//
// All this program has to do is place POSTS.json where the gate reads it:
// it reads the file from the repository root, checks that it parses as a
// JSON object holding a "posts" list of 1 to 4 post addresses within the
// gate's 16384-byte cap for the file, and writes it unchanged into the
// output directory. A file that breaks any of that is a broken entry, so
// the program fails loudly instead of copying it over.
//
// In the grader's container the repository is at /bot and the output at
// /output. Outside it, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(repoDir, 'POSTS.json');

let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`could not read POSTS.json at ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object like {"posts": ["https://x.com/<handle>/status/<id>"]}');
}

const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts) || posts.length === 0) {
  fail('POSTS.json must hold a "posts" list with at least one post address');
}
if (posts.length > 4) {
  fail(`POSTS.json names ${posts.length} posts; the bounty takes at most 4`);
}
for (const [index, item] of posts.entries()) {
  if (typeof item !== 'string' || item.trim() === '') {
    fail(`posts[${index}] is not a post address string`);
  }
}

const byteLength = Buffer.byteLength(raw, 'utf8');
if (byteLength > 16384) {
  fail(`POSTS.json is ${byteLength} bytes; the gate caps the file at 16384 bytes`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`POSTS.json (${posts.length} post${posts.length === 1 ? '' : 's'}) written to ${outputDir}`);
