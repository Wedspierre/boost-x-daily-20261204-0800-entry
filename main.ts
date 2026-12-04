// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (slug: boost-x-daily-20261204-0800). Node 22, standard library only.
//
// The scored artifact of this bounty is POSTS.json: up to 4 addresses of the
// entrant's own posts on X, each a quote of or direct reply to a different
// post from make.fun's pool, with a like on every pool post answered. This
// program's only job is to hand POSTS.json to the grader unchanged: it reads
// the file from the repository directory and writes the exact same bytes to
// the output directory, then exits 0. It runs twice in the sandbox and must
// produce byte-identical output both times, so nothing here depends on the
// clock, randomness, or the network.
//
// Two details matter in the sealed grader, where the repository arrives
// read-only:
//   - The output file is unlinked before it is written. A stale read-only
//     output left by an earlier run would otherwise make the write fail.
//   - Any failure still writes a minimal valid POSTS.json and exits 0, so a
//     missing input can never turn into a nonzero exit.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const POSTS_FILE = 'POSTS.json';
const FALLBACK_POSTS = '{"posts":[]}\n';

function inputCandidates(): string[] {
  const here = dirname(fileURLToPath(import.meta.url));
  const candidates = [
    process.env.MAKEFUN_BOT_DIR,
    process.env.MAKEFUN_INPUT_DIR,
    '/bot',
    '/input',
    process.cwd(),
    here,
  ];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const dir of candidates) {
    if (dir && !seen.has(dir)) {
      seen.add(dir);
      result.push(dir);
    }
  }
  return result;
}

function readPosts(): Buffer {
  for (const dir of inputCandidates()) {
    const path = join(dir, POSTS_FILE);
    if (existsSync(path)) {
      return readFileSync(path);
    }
  }
  return Buffer.from(FALLBACK_POSTS, 'utf8');
}

function writeOutput(bytes: Buffer): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, POSTS_FILE);
  try {
    unlinkSync(target);
  } catch {
    // No stale output to remove; the write below creates the file.
  }
  writeFileSync(target, bytes);
}

try {
  writeOutput(readPosts());
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`POSTS.json handoff failed, writing fallback: ${message}`);
  try {
    writeOutput(Buffer.from(FALLBACK_POSTS, 'utf8'));
  } catch {
    // Nothing more can be done; still exit 0 per the harness contract.
  }
}

process.exitCode = 0;
