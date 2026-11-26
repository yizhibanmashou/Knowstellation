import { useId, useState } from 'react';
import type { SearchFormula } from '../../shared/types/formula';
import type { ChapterGroup as ChapterGroupType } from '../../shared/types/learning';
import { DEFAULT_LANGUAGE, getUiCopy } from '../../shared/utils/uiCopy';
import { ChapterCard } from './ChapterCard';

interface ChapterGroupProps {
  group: ChapterGroupType;
  searchIndex: SearchFormula[];
}

export function ChapterGroup({ group, searchIndex }: ChapterGroupProps) {
  const [open, setOpen] = useState(true);
  const bodyId = useId();
  const copy = getUiCopy(DEFAULT_LANGUAGE).navigator;

  return (
    <section className="chapter-group">
      <button type="button" className="chapter-group__header" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls={bodyId}>
        <span>{group.title_zh || group.title_en}</span>
        <span>{group.chapters.length} {copy.chapters}</span>
      </button>
      {open ? (
        <div id={bodyId} className="chapter-group__body">
          {group.chapters.map((chapter) => (
            <ChapterCard key={chapter.chapter} chapter={chapter} searchIndex={searchIndex} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
