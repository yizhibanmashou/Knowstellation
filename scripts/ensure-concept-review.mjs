import { access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(new URL('.', import.meta.url))));
const SENTINEL_PATH = path.resolve(ROOT, 'tmp/concept-review/chapter18_symbol_concept_map.json');

try {
  await access(SENTINEL_PATH);
} catch {
  execFileSync(process.execPath, [path.resolve(ROOT, 'scripts/concept_graph/generator.mjs'), '--review-only'], {
    cwd: ROOT,
    stdio: 'inherit',
  });
}
