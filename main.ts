// The World in One Image — 6 December 2026 (news-image-20261206).
//
// Ships a pre-rendered newspaper front page (entry.png) that sums up the
// world's news of Saturday, 5 December 2026, and copies it to the grader's
// output directory. Node 22, standard library only; no network, no
// dependencies, fully deterministic (the same bytes every run).
//
//   node main.ts                 copy entry.png to $MAKEFUN_OUTPUT_DIR (default /output)
//   node main.ts --check         validate entry.png against the competition gate
//   node main.ts --summary       print size, dimensions, sha256 and gate result
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "entry.png";
const LIMIT_BYTES = 1048576; // 1 MiB
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;
const STORIES = 9; // one lead story + eight story cards
const EDITION = "Saturday, 5 December 2026";

const root = dirname(fileURLToPath(import.meta.url));
const entryPath = join(root, ENTRY);

const MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const IEND = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);

type Verdict = {
  ok: boolean;
  width: number;
  height: number;
  size: number;
  sha: string;
  problems: string[];
};

function digest(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

// Gate check: a whole PNG, at most 1 MiB and at most 1024x1024 px.
function validate(bytes: Buffer): Verdict {
  const problems: string[] = [];
  let width = 0;
  let height = 0;

  if (bytes.length < 8 || !bytes.subarray(0, 8).equals(MAGIC)) {
    problems.push("not a PNG (bad magic bytes)");
  } else if (bytes.length < 24 || bytes.toString("ascii", 12, 16) !== "IHDR") {
    problems.push("missing IHDR chunk");
  } else {
    width = bytes.readUInt32BE(16);
    height = bytes.readUInt32BE(20);
    if (width !== WANT_WIDTH || height !== WANT_HEIGHT) {
      problems.push(
        `dimensions ${width}x${height}, expected ${WANT_WIDTH}x${WANT_HEIGHT}`,
      );
    }
  }

  if (bytes.length > LIMIT_BYTES) {
    problems.push(`size ${bytes.length} bytes exceeds 1 MiB (${LIMIT_BYTES})`);
  }
  if (bytes.length < 12 || !bytes.subarray(bytes.length - 12).equals(IEND)) {
    problems.push("missing or corrupt IEND chunk");
  }

  return { ok: problems.length === 0, width, height, size: bytes.length, sha: digest(bytes), problems };
}

function loadEntry(): Buffer {
  if (!existsSync(entryPath)) {
    console.error(`FAIL: ${ENTRY} not found next to main.ts`);
    process.exit(1);
  }
  return readFileSync(entryPath);
}

function abort(problems: string[]): never {
  for (const p of problems) console.error(`FAIL: ${p}`);
  process.exit(1);
}

const arg = process.argv[2] ?? "";

if (arg === "--check") {
  const v = validate(loadEntry());
  if (!v.ok) abort(v.problems);
  console.log(`PASS: PNG ${v.width}x${v.height}, ${v.size} bytes, sha256 ${v.sha}`);
} else if (arg === "--summary") {
  const v = validate(loadEntry());
  console.log(`entry: ${ENTRY}`);
  console.log(`date: ${EDITION}`);
  console.log(`size: ${v.size} bytes`);
  console.log(`dimensions: ${v.width}x${v.height}`);
  console.log(`sha256: ${v.sha}`);
  console.log(`stories: ${STORIES}`);
  console.log(`gate: ${v.ok ? "PASS" : "FAIL"}`);
  if (!v.ok) process.exit(1);
} else {
  const bytes = loadEntry();
  const v = validate(bytes);
  if (!v.ok) abort(v.problems);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, ENTRY);
  copyFileSync(entryPath, outPath);
  console.log(`wrote ${outPath} (${v.size} bytes, sha256 ${v.sha})`);
}
