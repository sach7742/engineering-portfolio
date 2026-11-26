import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const refs = new Set();
function scan(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) scan(path);
    else if (/\.(tsx?|css)$/.test(path)) {
      for (const match of readFileSync(path, 'utf8').matchAll(/\/(?:media|documents)\/[\w.-]+/g)) refs.add(match[0]);
    }
  }
}
for (const dir of ['app','components','content']) scan(dir);
refs.delete("/media/certificate-");
for (const name of ["gci", "udacity", "ibm"]) refs.add(`/media/certificate-${name}.webp`);
const missing = [...refs].filter(path => !existsSync(join('public', path.slice(1))));
for (const path of refs) console.log(`${missing.includes(path) ? 'MISSING' : 'OK'} ${path}`);
if (missing.length) process.exitCode = 1;
