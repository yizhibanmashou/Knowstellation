#!/usr/bin/env node

import { spawnSync } from 'node:child_process';

const ALLOWED_ADVISORIES = new Map([
  [
    1124282,
    'React Router RSC action CSRF does not apply: this project uses declarative BrowserRouter only and has no RSC routes or server actions.',
  ],
  [
    1138769,
    'React Router RSC action CSRF bypass does not apply: this project uses declarative BrowserRouter only and has no RSC routes or server actions.',
  ],
  [
    1241206,
    'KaTeX prototype-pollution trust bypass does not apply: KATEX_OPTIONS sets trust: false and renders repository-bundled static LaTeX only.',
  ],
]);

const npmCommand = process.platform === 'win32' ? process.env.ComSpec || 'cmd.exe' : 'npm';
const npmArgs = process.platform === 'win32'
  ? ['/d', '/s', '/c', 'npm.cmd audit --omit=dev --json']
  : ['audit', '--omit=dev', '--json'];
const result = spawnSync(npmCommand, npmArgs, {
  encoding: 'utf8',
  maxBuffer: 16 * 1024 * 1024,
});

if (result.error) {
  console.error(`Unable to run npm audit: ${result.error.message}`);
  process.exit(1);
}

let report;
try {
  report = JSON.parse(result.stdout || '{}');
} catch {
  console.error(result.stderr || result.stdout || 'npm audit did not return JSON.');
  process.exit(1);
}

if (!report.metadata || !report.vulnerabilities) {
  console.error(result.stderr || 'npm audit returned an incomplete report.');
  process.exit(1);
}

const vulnerabilities = report.vulnerabilities || {};
const blocking = [];
const seenPackages = new Set();

function collectBlocking(packageName) {
  if (seenPackages.has(packageName)) return;
  seenPackages.add(packageName);
  const vulnerability = vulnerabilities[packageName];
  if (!vulnerability) {
    blocking.push({ package: packageName, advisory: 'unknown transitive vulnerability' });
    return;
  }
  for (const via of vulnerability.via || []) {
    if (typeof via === 'string') {
      collectBlocking(via);
      continue;
    }
    const source = Number(via.source);
    if (!ALLOWED_ADVISORIES.has(source)) {
      blocking.push({
        package: packageName,
        advisory: source || via.title || 'unknown advisory',
        title: via.title || '',
      });
    }
  }
}

for (const packageName of Object.keys(vulnerabilities)) collectBlocking(packageName);

if (blocking.length) {
  console.error('Dependency audit found applicable vulnerabilities:');
  for (const item of blocking) {
    console.error(`- ${item.package}: ${item.advisory}${item.title ? ` (${item.title})` : ''}`);
  }
  process.exit(1);
}

if (Object.keys(vulnerabilities).length) {
  console.log('Dependency audit passed with reviewed non-applicable advisories:');
  for (const [source, reason] of ALLOWED_ADVISORIES) {
    console.log(`- ${source}: ${reason}`);
  }
} else {
  console.log('Dependency audit passed with no known vulnerabilities.');
}
