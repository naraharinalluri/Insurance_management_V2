#!/usr/bin/env node
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../src', import.meta.url).pathname;
const allowDirs = ['design-system/tokens', 'design-system/css'];
const hexPattern = /#[0-9a-fA-F]{3,8}\b/g;

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === 'node_modules') continue;
      walk(full, files);
    } else if (full.endsWith('.scss') || full.endsWith('.css')) {
      files.push(full);
    }
  }
  return files;
}

const violations = [];
for (const file of walk(root)) {
  const rel = relative(root, file);
  if (allowDirs.some((d) => rel.startsWith(d))) continue;
  const matches = readFileSync(file, 'utf8').match(hexPattern);
  if (matches?.length) {
    violations.push({ file: rel, count: matches.length, sample: [...new Set(matches)].slice(0, 5) });
  }
}

if (violations.length) {
  console.error('Token lint failed — hardcoded colors found outside design-system/tokens:\n');
  for (const v of violations) {
    console.error(`  ${v.file} (${v.count}): ${v.sample.join(', ')}`);
  }
  process.exit(1);
}

console.log('Token lint passed.');
