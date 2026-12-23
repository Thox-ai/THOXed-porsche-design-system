import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
const read = p => readFileSync(new URL(p, import.meta.url));
const pins = JSON.parse(read('manifest.json'));
const site = process.argv[2];
for (const [name, digest] of Object.entries(pins)) {
  const source = read(name);
  assert.equal(createHash('sha256').update(source).digest('hex'), digest, name);
  if (name.startsWith('src/')) {
    assert.doesNotMatch(source.toString(), /(^\s*import\b|\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\b)/m);
    if (site) assert.deepEqual(readFileSync(resolve(site, 'src/lib/txf', name.slice(4))), source, name);
  }
}
if (site) assert.deepEqual(readFileSync(resolve(site, 'public/licenses/thoxed.txt')), Buffer.concat([read('NOTICE'), read('LICENSE')]));
console.log(site ? 'Source, notices and website copies match' : 'Source and notice hashes match');
