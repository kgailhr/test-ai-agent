import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  EXAMPLE_CATEGORIES,
  PRACTICAL_EXAMPLES,
  type ExampleCategory,
} from '../data/guideData';

export default function ExamplesSection() {
  const [category, setCategory] = useState<ExampleCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(PRACTICAL_EXAMPLES[1].id);

  const visibleExamples =
    category === 'All'
      ? PRACTICAL_EXAMPLES
      : PRACTICAL_EXAMPLES.filter((item) => item.category === category);

  const handleSelectCategory = (next: ExampleCategory) => {
    setCategory(next);
    const matches =
      next === 'All'
        ? PRACTICAL_EXAMPLES
        : PRACTICAL_EXAMPLES.filter((item) => item.category === next);
    if (expandedId && !matches.some((item) => item.id === expandedId)) {
      setExpandedId(matches[0]?.id ?? null);
    }
  };

  return (
    <section id="examples" className="border-b border-rule bg-canvas">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-cobalt tabular-nums mb-3">04 · Examples</p>
            <h2 className="text-[28px] md:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-ink">
              Where each approach fits
            </h2>
            <p className="mt-3 text-[15px] md:text-[16px] leading-relaxed text-ink-secondary">
              Select any example to see what information it reads, what tools it uses, and where
              human review stays in place.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter examples by area"
            className="inline-flex items-center p-1 bg-surface-muted border border-rule rounded-md shrink-0 self-start md:self-auto"
          >
            {EXAMPLE_CATEGORIES.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleSelectCategory(tab)}
                aria-pressed={category === tab}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                  category === tab
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-ink/15">
          {visibleExamples.map((example) => {
            const isOpen = expandedId === example.id;
            return (
              <div key={example.id} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : example.id)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-start justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-sm"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted mb-1.5">
                      <span
                        className={
                          example.kind === 'AI Agent' ? 'text-cobalt font-medium' : 'font-medium'
                        }
                      >
                        {example.kind}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{example.category}</span>
                    </div>
                    <h3 className="text-[20px] font-medium tracking-[-0.015em] text-ink group-hover:text-cobalt transition-colors">
                      {example.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-ink-secondary leading-relaxed max-w-[64ch]">
                      {example.readSummary}
                    </p>
                  </div>
                  <span className="mt-2 inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-muted group-hover:text-ink group-hover:bg-surface-muted transition-colors shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-7 pt-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 step-fade-in">
                    <div>
                      <p className="text-xs font-medium text-ink-muted mb-1">Goal</p>
                      <p className="text-sm text-ink leading-relaxed">{example.goal}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-muted mb-1">What it reads</p>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {example.whatItReads}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-muted mb-1">Tools used</p>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {example.toolsUsed}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-muted mb-1">Human checkpoint</p>
                      <p className="text-sm text-ink leading-relaxed">{example.humanCheckpoint}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
