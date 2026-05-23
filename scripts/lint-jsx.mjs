// scripts/lint-jsx.mjs
// Validates that every *.jsx file in the project root parses cleanly via
// @babel/parser with the React preset. Exits non-zero on any syntax error.
//
// Used by CI (.github/workflows/ci.yml) — also runnable locally:
//   npm install && npm run lint

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { parse } from '@babel/parser';

const root = process.cwd();
const files = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.') || name === 'node_modules') continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (extname(full) === '.jsx') files.push(full);
  }
}
walk(root);

let failures = 0;
for (const f of files) {
  const code = readFileSync(f, 'utf8');
  try {
    parse(code, {
      sourceType: 'script',
      plugins: ['jsx', 'classProperties', 'optionalChaining', 'nullishCoalescingOperator'],
      errorRecovery: false,
    });
    console.log(`✓ ${f.replace(root + '/', '')}`);
  } catch (err) {
    failures++;
    console.error(`✗ ${f.replace(root + '/', '')}`);
    console.error(`    ${err.message}`);
  }
}

console.log('');
if (failures) {
  console.error(`Failed: ${failures}/${files.length} JSX files have syntax errors`);
  process.exit(1);
} else {
  console.log(`All ${files.length} JSX files parsed cleanly.`);
}
