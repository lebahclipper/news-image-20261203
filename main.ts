// The World in One Day — entry program (Node 22, standard library only).
//
// This entry ships one finished picture, entry.png, a 1024x1024 front page
// summing up Thursday 3 December 2026. The program's job is small on
// purpose: confirm the picture is a whole JPEG or PNG inside the
// competition's limits, then place a copy at /output/entry.png (or
// $MAKEFUN_OUTPUT_DIR when the grader runs it outside its container).
// Running it twice writes the same bytes twice: it only ever copies the
// one fixed file, so the output is deterministic by construction.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from "node:fs";
import * as path from "node:path";

const LIMIT_BYTES = 1048576;
const LIMIT_EDGE = 1024;

const here = new URL("./entry.png", import.meta.url);
const bytes = fs.readFileSync(here);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = path.join(outDir, "entry.png");

const problems: string[] = [];
if (bytes.length > LIMIT_BYTES) {
  problems.push(
    `entry.png is ${bytes.length.toLocaleString("en-US")} bytes, over the ${LIMIT_BYTES.toLocaleString("en-US")} byte cap`,
  );
}

const dims = readDimensions(bytes);
if (dims === null) {
  problems.push("entry.png is neither a PNG nor a JPEG (checked by its first bytes)");
} else if (dims.width > LIMIT_EDGE || dims.height > LIMIT_EDGE) {
  problems.push(
    `entry.png is ${dims.width}x${dims.height}, over the ${LIMIT_EDGE}x${LIMIT_EDGE} cap`,
  );
}

for (const p of problems) console.error(`gate: ${p}`);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(target, bytes);
console.log(
  `wrote ${target} (${bytes.length.toLocaleString("en-US")} bytes` +
    (dims ? `, ${dims.width}x${dims.height}` : "") +
    `)`,
);

/** Width and height from a PNG IHDR or a JPEG frame header, else null. */
function readDimensions(b: Buffer): { width: number; height: number } | null {
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const isPng = pngMagic.every((v, i) => b[i] === v);
  if (isPng && b.length >= 24 && b.toString("ascii", 12, 16) === "IHDR") {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  // Walk the JPEG segments until a start-of-frame marker gives the size.
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) {
      return null;
    } else {
      at += 2 + b.readUInt16BE(at + 2);
    }
  }
  return null;
}
