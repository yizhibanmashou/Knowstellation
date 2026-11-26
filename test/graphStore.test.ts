import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { readSessionLearning, useGraphStore, writeSessionLearning } from '../src/features/graph/graphStore.ts';

const originalWindow = globalThis.window;

afterEach(() => {
  Object.defineProperty(globalThis, 'window', { configurable: true, value: originalWindow });
  useGraphStore.getState().resetGraph();
});

test('session learning ignores malformed and invalid stored values', () => {
  const values = new Map<string, string>([
    ['broken', '{'],
    ['mixed', JSON.stringify({ chapter2: ['formula_2.1', 42, '', null], invalid: 'not-an-array' })],
  ]);
  installWindowStorage({
    getItem: (key) => values.get(key) ?? null,
    setItem: () => undefined,
    removeItem: () => undefined,
  });

  assert.deepEqual(readSessionLearning('broken'), {});
  assert.deepEqual([...readSessionLearning('mixed').chapter2], ['formula_2.1']);
  assert.equal(readSessionLearning('mixed').invalid, undefined);
});

test('session learning writes fail safely when browser storage is unavailable', () => {
  installWindowStorage({
    getItem: () => null,
    setItem: () => { throw new Error('quota exceeded'); },
    removeItem: () => { throw new Error('storage blocked'); },
  });

  assert.equal(writeSessionLearning('learning', { chapter2: new Set(['formula_2.1']) }), false);
  assert.doesNotThrow(() => useGraphStore.getState().resetGraph());
});

test('concept snapshots retain only the most recent bounded history', () => {
  for (let index = 0; index < 105; index += 1) {
    useGraphStore.getState().saveConceptSnapshot(`snapshot-${index}`, {
      chapterId: 'chapter2',
      formulaId: `formula_2.${index}`,
      conceptId: `concept-${index}`,
      revealedGroups: {},
      expandedReferenceKeys: [],
      evidenceOpen: false,
    });
  }

  const snapshots = useGraphStore.getState().conceptSnapshots;
  assert.equal(Object.keys(snapshots).length, 100);
  assert.equal(snapshots['snapshot-0'], undefined);
  assert.equal(snapshots['snapshot-104']?.conceptId, 'concept-104');
});

function installWindowStorage(storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>) {
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { sessionStorage: storage },
  });
}
