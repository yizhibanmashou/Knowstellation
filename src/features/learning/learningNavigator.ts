import type { SearchFormula } from '../../shared/types/formula';
import type {
  ChapterLayer,
  ChapterLearningEntry,
  ChapterNavigatorPayload,
  LanguageCode,
  StudyContext,
  ThemeRoute,
  ThemeRoutesPayload,
} from '../../shared/types/learning';

export function getChapterByNumber(payload: ChapterNavigatorPayload, chapterNumber: number): ChapterLearningEntry | null {
  for (const group of payload.groups) {
    const chapter = group.chapters.find((item) => item.chapter === chapterNumber);
    if (chapter) return chapter;
  }
  return null;
}

export function getChapterById(payload: ChapterNavigatorPayload, chapterId: string): ChapterLearningEntry | null {
  for (const group of payload.groups) {
    const chapter = group.chapters.find((item) => item.chapter_id === chapterId);
    if (chapter) return chapter;
  }
  return null;
}

export function getThemeRouteById(payload: ThemeRoutesPayload, routeId: string): ThemeRoute | null {
  return payload.paths.find((route) => route.id === routeId) || null;
}

export function inferChapterTitleFromSearchIndex(chapterNumber: number, searchIndex: SearchFormula[]): string | null {
  return searchIndex.find((formula) => formula.chapter === chapterNumber && formula.section.trim())?.section.trim() || null;
}

export function resolveRecommendedChapterFormulaId(chapter: ChapterLearningEntry, searchIndex: SearchFormula[]): string | null {
  const availableFormulaIds = new Set(searchIndex.filter((item) => item.chapter_id === chapter.chapter_id).map((item) => item.id));
  const firstAvailable = (formulaIds: string[]) => formulaIds.find((id) => availableFormulaIds.has(id)) || null;

  return (
    firstAvailable(chapter.representative_formula_ids) ||
    firstAvailable(chapter.backbone_formula_ids) ||
    firstAvailable(chapter.full_formula_ids) ||
    searchIndex.find((item) => item.chapter_id === chapter.chapter_id)?.id ||
    null
  );
}

export function getStudyFormulaIds(context: StudyContext): string[] {
  if (context.type === 'chapter') {
    return context.layer === 'full' ? context.chapter.full_formula_ids : context.chapter.backbone_formula_ids;
  }
  if (context.type === 'theme') return context.route.formula_ids;
  return [];
}

export function resolveNextStudyFormulaId(formulaIds: string[], currentFormulaId: string): string | null {
  const currentIndex = formulaIds.indexOf(currentFormulaId);
  if (currentIndex < 0 || currentIndex + 1 >= formulaIds.length) return null;
  return formulaIds[currentIndex + 1] || null;
}

export function buildStudyFormulaHref(input: {
  formulaId: string;
  params: URLSearchParams;
  routeChapterId?: string | null;
}): string {
  const nextParams = new URLSearchParams(input.params);
  if (input.routeChapterId) {
    nextParams.set('chapterId', input.routeChapterId);
    nextParams.set('mode', 'formula');
  }
  nextParams.set('selected', input.formulaId);
  nextParams.delete('conceptId');
  const query = nextParams.toString();
  return `/graph/${input.formulaId}${query ? `?${query}` : ''}`;
}

export function isChapterStudyFormulaLocked(input: {
  formulaIds: string[];
  formulaId: string;
  currentFormulaId?: string | null;
  learnedFormulaIds?: ReadonlySet<string>;
  layer: ChapterLayer;
}): boolean {
  if (input.layer !== 'backbone') return false;
  const index = input.formulaIds.indexOf(input.formulaId);
  if (index <= 0) return false;
  if (input.formulaId === input.currentFormulaId) return false;
  if (input.learnedFormulaIds?.has(input.formulaId)) return false;
  const previousFormulaId = input.formulaIds[index - 1];
  return !input.learnedFormulaIds?.has(previousFormulaId);
}

export function getText(value: { en: string; zh?: string }, language: LanguageCode): string {
  if (language === 'zh') return value.zh || value.en;
  return value.en;
}
