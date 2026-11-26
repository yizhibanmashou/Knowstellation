import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LruCache } from '../src/shared/utils/lruCache.ts';

test('LruCache evicts the least recently used entry', () => {
  const cache = new LruCache<string, number>(2);
  cache.set('chapter1', 1);
  cache.set('chapter2', 2);
  assert.equal(cache.get('chapter1'), 1);

  cache.set('chapter3', 3);

  assert.equal(cache.get('chapter2'), undefined);
  assert.equal(cache.get('chapter1'), 1);
  assert.equal(cache.get('chapter3'), 3);
  assert.equal(cache.size, 2);
});
