import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliDecompressSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const files = [
  ['src/main.js.br', 'src/main.js'],
  ['package-lock.json.br', 'package-lock.json']
];

for (const [compressedPath, outputPath] of files) {
  const compressed = readFileSync(resolve(root, compressedPath));
  const restored = brotliDecompressSync(compressed);
  writeFileSync(resolve(root, outputPath), restored);
  console.log(`Restored ${outputPath} (${restored.byteLength} bytes)`);
}
