import test from 'node:test';
import assert from 'node:assert/strict';
import { nextTab, describedBy } from '../src/interaction.ts';
import { trustReducer, TRUST_INITIAL_STATE as start } from '../src/walkthrough.ts';

test('keyboard bounds, RTL, ignored keys and invalid values', () => {
  for (let n = 1; n <= 24; n++) for (let i = 0; i < n; i++) {
    assert.equal(nextTab('Home', i, n), 0);
    assert.equal(nextTab('End', i, n), n - 1);
    for (const rtl of [true, false]) {
      const j = nextTab('ArrowRight', i, n, rtl);
      assert.equal(j, (i + (rtl ? -1 : 1) + n) % n);
      assert.equal(nextTab('ArrowLeft', j, n, rtl), i);
    }
  }
  for (const [i,n] of [[-1,3],[3,3],[0,0],[1.1,3],[NaN,2],[0,Infinity]]) {
    assert.equal(nextTab('Home', i, n), undefined);
  }
  assert.equal(nextTab('Tab', 1, 3), undefined);
});
test('ordered references omit stale, duplicate and empty IDs', () => {
  assert.equal(describedBy(false, null, undefined, '   '), undefined);
  assert.equal(describedBy('task route','route\terror',false,'task'), 'task route error');
  assert.equal(describedBy('task',false,'new'), 'task new');
});
const step = (s,type) => trustReducer(s, {type});
for (const route of ['local', 'peer', 'hosted']) {
  test(route + ' interruption invalidates approval and keeps route explicit', () => {
    const selected = trustReducer(start, {type:'select-route', route});
    const next = step(selected, 'continue');
    assert.equal(next.stage, route === 'local' ? 'review' : 'consent');
    const review = route === 'local' ? next : step(next,'consent');
    assert.equal(step(review, 'approve').stage, 'result');
    for (const point of [next, review]) {
      const interrupted = step(point,'interrupt');
      assert.equal(interrupted.stage,'interrupted');
      for (const invalid of ['consent','continue','approve']) assert.deepEqual(step(interrupted,invalid), interrupted);
      assert.deepEqual(step(interrupted,'retry'), next);
      assert.deepEqual(step(interrupted,'return'), start);
      assert.deepEqual(step(interrupted,'reset'), start);
    }
    for (const change of ['hosted','peer','local']) {
      const changed = trustReducer(review,{type:'select-route',route:change});
      assert.equal(changed.stage,'prepare');
      assert.equal(step(changed,'approve').stage,'prepare');
    }
  });
}
test('unknown destinations fail closed', () => {
  assert.deepEqual(trustReducer(start,{type:'select-route',route:'unknown'}), start);
  assert.deepEqual(step({stage:'review',route:'unknown'},'approve'),start);
});
test('declining consent clears the destination and disables continuation', () => {
  for (const route of ['peer', 'hosted']) {
    const declined = step({stage:'consent', route}, 'return');
    assert.deepEqual(declined, start);
    assert.deepEqual(step(declined,'continue'),start);
  }
});
