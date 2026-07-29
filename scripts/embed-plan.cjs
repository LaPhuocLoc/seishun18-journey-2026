const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const root = path.join(__dirname, '..');
const planPath = path.join(root, 'plan.md');
const htmlPath = path.join(root, 'index.html');
const plan = fs.readFileSync(planPath, 'utf8');
const html = fs.readFileSync(htmlPath, 'utf8');
const payload = zlib.gzipSync(Buffer.from(plan)).toString('base64');
const next = html.replace(
  /const PLAN_GZIP_BASE64 = '[^']+';/,
  `const PLAN_GZIP_BASE64 = '${payload}';`
);

if (next === html) {
  throw new Error('PLAN_GZIP_BASE64 assignment was not found');
}

fs.writeFileSync(htmlPath, next);
console.log(`Embedded ${Buffer.byteLength(plan)} bytes from plan.md`);
