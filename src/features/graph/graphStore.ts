import { create } from 'zustand';

export interface ConceptGraphViewportSnapshot {
  x: number;
  y: number;
  zoom: number;
}

export interface ConceptViewSnapshot {
  chapterId: string;
  formulaId: string;
  conceptId: string;
  revealedGroups: {
    prerequisites?: boolean;
    introduced?: boolean;
  };
  expandedReferenceKeys: string[];
  evidenceOpen: boolean;
  viewport?: ConceptGraphViewportSnapshot;
}

interface GraphState {
  expandedNodeIds: Set<string>;
  highlightedIds: Set<string>;
  learnedByChapter: Record<string, Set<string>>;
  learnedConceptsByChapter: Record<string, Set<string>>;
  conceptSnapshots: Record<string, ConceptViewSnapshot>;
  markExpanded: (id: string) => void;
  setHighlightedIds: (ids: Set<string>) => void;
  markLearned: (chapterId: string, formulaId: string) => void;
  markConceptLearned: (chapterId: string, conceptId: string | string[]) => void;
  saveConceptSnapshot: (key: string, snapshot: ConceptViewSnapshot) => void;
  getConceptSnapshot: (key: string) => ConceptViewSnapshot | undefined;
  resetGraph: () => void;
}

const SESSION_FORMULA_LEARNING_KEY = 'knowstellation:learned-formulas';
const SESSION_CONCEPT_LEARNING_KEY = 'knowstellation:learned-concepts';
const MAX_STORED_CHAPTERS = 64;
const MAX_STORED_ITEMS_PER_CHAPTER = 5000;
const MAX_STORED_ID_LENGTH = 256;
const MAX_CONCEPT_SNAPSHOTS = 100;

function validStoredId(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && value.length <= MAX_STORED_ID_LENGTH;
}

export function readSessionLearning(key: string): Record<string, Set<string>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed)
      .filter(([chapterId, items]) => validStoredId(chapterId) && Array.isArray(items))
      .slice(0, MAX_STORED_CHAPTERS)
      .map(([chapterId, items]) => [
        chapterId,
        new Set(items.filter(validStoredId).slice(0, MAX_STORED_ITEMS_PER_CHAPTER)),
      ]));
  } catch {
    return {};
  }
}

export function writeSessionLearning(key: string, value: Record<string, Set<string>>): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const serializable = Object.fromEntries(Object.entries(value)
      .filter(([chapterId]) => validStoredId(chapterId))
      .slice(0, MAX_STORED_CHAPTERS)
      .map(([chapterId, items]) => [
        chapterId,
        [...items].filter(validStoredId).slice(0, MAX_STORED_ITEMS_PER_CHAPTER),
      ]));
    window.sessionStorage.setItem(key, JSON.stringify(serializable));
    return true;
  } catch {
    return false;
  }
}

export const useGraphStore = create<GraphState>((set, get) => ({
  expandedNodeIds: new Set(),
  highlightedIds: new Set(),
  learnedByChapter: readSessionLearning(SESSION_FORMULA_LEARNING_KEY),
  learnedConceptsByChapter: readSessionLearning(SESSION_CONCEPT_LEARNING_KEY),
  conceptSnapshots: {},
  markExpanded: (id) =>
    set((state) => {
      const expandedNodeIds = new Set(state.expandedNodeIds);
      expandedNodeIds.add(id);
      return { expandedNodeIds };
    }),
  setHighlightedIds: (highlightedIds) => set({ highlightedIds }),
  markLearned: (chapterId, formulaId) =>
    set((state) => {
      if (!chapterId || !formulaId) return state;
      const learnedByChapter = { ...state.learnedByChapter };
      const learned = new Set(learnedByChapter[chapterId] || []);
      learned.add(formulaId);
      learnedByChapter[chapterId] = learned;
      writeSessionLearning(SESSION_FORMULA_LEARNING_KEY, learnedByChapter);
      return { learnedByChapter };
    }),
  markConceptLearned: (chapterId, conceptId) =>
    set((state) => {
      if (!chapterId || !conceptId) return state;
      const conceptIds = Array.isArray(conceptId) ? conceptId.filter(Boolean) : [conceptId];
      if (!conceptIds.length) return state;
      const learnedConceptsByChapter = { ...state.learnedConceptsByChapter };
      const learned = new Set(learnedConceptsByChapter[chapterId] || []);
      for (const id of conceptIds) learned.add(id);
      learnedConceptsByChapter[chapterId] = learned;
      writeSessionLearning(SESSION_CONCEPT_LEARNING_KEY, learnedConceptsByChapter);
      return { learnedConceptsByChapter };
    }),
  saveConceptSnapshot: (key, snapshot) =>
    set((state) => {
      const entries = Object.entries(state.conceptSnapshots).filter(([storedKey]) => storedKey !== key);
      const conceptSnapshots = Object.fromEntries(entries.slice(-(MAX_CONCEPT_SNAPSHOTS - 1)));
      conceptSnapshots[key] = snapshot;
      return { conceptSnapshots };
    }),
  getConceptSnapshot: (key) => get().conceptSnapshots[key],
  resetGraph: () => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.removeItem(SESSION_FORMULA_LEARNING_KEY);
        window.sessionStorage.removeItem(SESSION_CONCEPT_LEARNING_KEY);
      } catch {
        // State still resets in memory when browser storage is unavailable.
      }
    }
    set({ expandedNodeIds: new Set(), highlightedIds: new Set(), learnedByChapter: {}, learnedConceptsByChapter: {}, conceptSnapshots: {} });
  },
}));
