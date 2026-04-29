#!/usr/bin/env node
/**
 * av-blocks CLI: copy a block into the current dir.
 *
 *   npx av-blocks add <block-name>
 *   npx av-blocks list
 *
 * Blocks are fetched from GitHub raw URLs. Override base with AVB_BASE env var.
 */
import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';

// Use github.com/raw/ redirect URL (always works, no CDN propagation delay)
const BASE = process.env.AVB_BASE || 'https://github.com/JaemoJeong/av-blocks/raw/main';
const BLOCKS = ['frame-strip-player', 'per-class-table', 'similarity-heatmap', 'prediction-chips', 'gt-modality-badges'];

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      if (res.statusCode === 302 || res.statusCode === 301) return resolve(fetch(res.headers.location));
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode} ${url}`));
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    }).on('error', reject);
  });
}

async function add(name) {
  if (!BLOCKS.includes(name)) {
    console.error(`Unknown block: ${name}\nAvailable: ${BLOCKS.join(', ')}`);
    process.exit(1);
  }
  const outDir = path.resolve(process.cwd(), name);
  fs.mkdirSync(outDir, { recursive: true });
  for (const file of ['component.html', 'README.md']) {
    const url = `${BASE}/blocks/${name}/${file}`;
    process.stdout.write(`  fetching ${file}... `);
    const content = await fetch(url);
    fs.writeFileSync(path.join(outDir, file), content);
    console.log('ok');
  }
  console.log(`✓ added ${name} → ${outDir}`);
  console.log(`  open ${name}/component.html in a browser, or include in your report.`);
}

function list() {
  console.log('Available blocks:');
  for (const b of BLOCKS) console.log(`  - ${b}`);
  console.log(`\nUsage: npx av-blocks add <block-name>`);
}

const [cmd, name] = process.argv.slice(2);
if (cmd === 'add' && name) add(name).catch(e => { console.error(e.message); process.exit(1); });
else if (cmd === 'list') list();
else { list(); process.exit(0); }
