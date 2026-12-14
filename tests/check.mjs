// Run using Node 18+ with no third-party packages.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const script = (html) => html.match(/<script>([\s\S]*?)<\/script>/)[1];
const slab = script(read('index.html'));
new vm.Script(slab);
const profile = vm.runInNewContext(slab.split('const byId')[0] + '\nprofile');
const base = profile(10, 10, 8, 20);
assert.equal(base.rise, 10);
assert.equal(base.flux, 40000);
assert.equal(base.rows[0][2], 20);
assert.equal(base.rows[50][2], 30);
assert.equal(base.rows[100][2], 20);
assert.equal(profile(20, 10, 8, 20).rise, 4 * base.rise);
assert.equal(profile(10, 20, 8, 20).rise, base.rise / 2);
assert.ok(profile(10, 10, 0, 20).rows.every((r) => r[2] === 20));
assert.equal(base.rows.length, 101);
for (const [i, row] of base.rows.entries()) {
  const x = (i - 50) / 10;
  assert.ok(Math.abs(row[0] - x) < 1e-8);
  for (const j of [1, 2, 3]) {
    const expected = 20 + 0.2 * j * (25 - x * x);
    assert.ok(Math.abs(row[j] - expected) < 1e-8);
  }
}
console.log('Passed boundary, symmetry, flux and all three CSV profile checks.');
