// Builds the clickable prototype into one self-contained page: index.html (served at
// /prototype/) and artifact.html (published on claude.ai as "Feast Planner Prototype").
// The app's own core files go in first, so dates, counts and money match the app exactly.
// Claude runs this (node public/prototype/build.mjs); Jen never does.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pub = join(here, '..');
const CORE = ['js/core/dates.js', 'js/core/holydays.js', 'js/core/families.js', 'js/core/going.js', 'js/core/format.js', 'js/icons.js'];

const strip = (src) => src
  .replace(/^import[^;]*;\s*$/gm, '')
  .replace(/^export \{[^}]*\};?\s*$/gm, '')
  .replace(/^export (default )?/gm, '');

const seen = new Map();
function claim(name, file) {
  if (seen.has(name)) throw new Error(`"${name}" is declared in both ${seen.get(name)} and ${file}`);
  seen.set(name, file);
}
function topNames(src, file) {
  for (const m of src.matchAll(/^(?:const|let|var|function\*?|class|async function)\s+([A-Za-z_$][\w$]*)/gm)) claim(m[1], file);
}

const parts = [];
for (const f of CORE) {
  const s = strip(readFileSync(join(pub, f), 'utf8'));
  topNames(s, f);
  parts.push(`// ---- ${f} ----\n${s}`);
}
const proto = readFileSync(join(here, 'proto.js'), 'utf8');
topNames(proto, 'prototype/proto.js');
parts.push(`// ---- prototype/proto.js ----\n${proto}`);

const css = readFileSync(join(pub, 'theme.css'), 'utf8') + '\n' + readFileSync(join(here, 'proto.css'), 'utf8');
const js = parts.join('\n').replace(/<\/script/gi, '<\\/script');
const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#1B3A6B">
<title>Feast Planner Prototype</title>
<meta name="claude:search" content="A clickable phone prototype of a family trip planner for an eight-day church festival: home, calendar, explore, social and wallet tabs with sample data. Switch whose phone it is and before or during the trip, then tap through plans, activities, places and settings. Navy, gold and cream mobile app mock-up.">
<style>
${css}
</style>
</head>
<body>
<div id="app" class="app"></div>
<script>
"use strict";
(() => {
${js}
})();
</script>
</body>
</html>
`;
writeFileSync(join(here, 'index.html'), page);
writeFileSync(join(here, 'artifact.html'), page);
console.log(`Built prototype: ${(page.length / 1024).toFixed(0)} KB, ${seen.size} names, no clashes.`);
