// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// This program copies POSTS.json from the repository root to the output
// directory, where the make.fun gate reads it. That is all it has to do:
// the entry itself is the posts on X named in POSTS.json — posts of our
// own from @Z_Metaverse, each quoting a different one of make.fun's
// newest posts on x.com/makefunai, carrying "make.fun" and our play code
// makefun-reef-binder-osprey in each post's own words. The house reads
// each post's reposts, quotes and likes from X; nothing this program
// writes about the posts is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A post address is exactly https://x.com/<handle>/status/<digits>.
// (twitter.com form is accepted by the house too, but this entry only
// ever writes x.com addresses, so the check stays strict.)
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`POSTS.json is invalid: ${message}`);
  process.exit(1);
}

let data: unknown;
try {
  data = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
} catch (err) {
  fail(`could not be parsed as JSON: ${(err as Error).message}`);
}

if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  fail('must be a JSON object with a "posts" array');
}
const posts = (data as { posts: unknown[] }).posts;
if (posts.length === 0) {
  fail('"posts" must not be empty');
}
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    fail(`bad post URL ${JSON.stringify(post)} — expected https://x.com/<handle>/status/<digits>`);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
