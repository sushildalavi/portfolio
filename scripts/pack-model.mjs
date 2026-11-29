/**
 * Compresses and encrypts a .glb into the file the site loads.
 *
 *   node scripts/pack-model.mjs path/to/character.glb
 *
 * The password matches the one in src/components/Character/utils/character.ts.
 * It only discourages casual copying: it ships with the site.
 */
import { createCipheriv, createHash, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const input = process.argv[2];
if (!input) {
  console.error("Usage: node scripts/pack-model.mjs <model.glb>");
  process.exit(1);
}

const output = new URL("../public/models/character.enc", import.meta.url);
const key = createHash("sha256").update("Character3D#@").digest();
const iv = randomBytes(16);
const cipher = createCipheriv("aes-256-cbc", key, iv);
// Compress first: encrypted bytes cannot be compressed by the server.
const packed = gzipSync(readFileSync(input), { level: 9 });
const encrypted = Buffer.concat([iv, cipher.update(packed), cipher.final()]);
writeFileSync(output, encrypted);
console.log(`Wrote ${encrypted.length} bytes`);
