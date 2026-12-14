// Runs Shopify Theme Check (the same linter the Shopify CLI uses) over theme/.
// Copies the files into a temporary theme skeleton so locale-based checks have what they need.
import { check } from '@shopify/theme-check-node';
import { cp, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = await mkdtemp(path.join(tmpdir(), 'theme-'));
await cp(new URL('../theme/', import.meta.url), root, { recursive: true });
await mkdir(path.join(root, 'locales'), { recursive: true });
await writeFile(path.join(root, 'locales', 'en.default.json'), '{}');

const offenses = await check(root);
for (const o of offenses) {
  console.log(`${['error', 'warning', 'info'][o.severity]}  ${path.relative(root, new URL(o.uri).pathname)}:${o.start.line + 1}  [${o.check}] ${o.message}`);
}
console.log(offenses.length === 0 ? 'Theme Check: no offenses' : `Theme Check: ${offenses.length} offense(s)`);
await rm(root, { recursive: true, force: true });
process.exit(offenses.some((o) => o.severity === 0) ? 1 : 0);
