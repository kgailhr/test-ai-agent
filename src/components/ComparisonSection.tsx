import { useState } from 'react';
import { COMPARISON_DIMENSIONS } from '../data/guideData';

type FramingMode = 'analogy' | 'technical';

export default function ComparisonSection() {
  const [mode, setMode] = useState<FramingMode>('analogy');

  return (
    <section id="foundations" className="border-b border-rule bg-surface">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-cobalt tabular-nums mb-3">01 · Foundations</p>
            <h2 className="text-[28px] md:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-ink">
              Standard AI vs. AI Agents
            </h2>
            <p className="mt-3 text-[15px] md:text-[16px] leading-relaxed text-ink-secondary">
              Both rely on the same underlying language models. The difference is whether the
              system stops after one reply or works through a series of steps to finish a task.
            </p>
          </div>

          <div
            role="group"
            aria-label="Explanation style"
            className="inline-flex items-center p-1 bg-surface-muted border border-rule rounded-md shrink-0 self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setMode('analogy')}
              aria-pressed={mode === 'analogy'}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                mode === 'analogy'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              Everyday Analogy
            </button>
            <button
              type="button"
              onClick={() => setMode('technical')}
              aria-pressed={mode === 'technical'}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                mode === 'technical'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              Technical View
            </button>
          </div>
        </div>

        <div className="border-t border-ink/15">
          <div className="hidden md:grid md:grid-cols-12 gap-6 py-4 border-b border-rule text-xs font-medium text-ink-muted">
            <div className="col-span-3">Dimension</div>
            <div className="col-span-4">Standard AI</div>
            <div className="col-span-5 text-cobalt">AI Agent</div>
          </div>

          {COMPARISON_DIMENSIONS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-6 border-b border-rule items-start"
            >
              <div className="md:col-span-3">
                <span className="text-sm font-semibold text-ink">{row.label}</span>
              </div>
              <div className="md:col-span-4">
                <span className="md:hidden block text-xs font-medium text-ink-muted mb-1">
                  Standard AI
                </span>
                <p
                  key={`${row.label}-ai-${mode}`}
                  className="text-[15px] leading-relaxed text-ink-secondary step-fade-in"
                >
                  {mode === 'analogy' ? row.aiAnalogy : row.aiTechnical}
                </p>
              </div>
              <div className="md:col-span-5">
                <span className="md:hidden block text-xs font-medium text-cobalt mb-1">
                  AI Agent
                </span>
                <p
                  key={`${row.label}-agent-${mode}`}
                  className="text-[15px] leading-relaxed text-ink step-fade-in"
                >
                  {mode === 'analogy' ? row.agentAnalogy : row.agentTechnical}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-ink-muted max-w-[68ch] leading-relaxed">
          Note: Not every workflow needs an agent. When a single clear prompt already delivers the
          right answer, standard AI is faster, simpler, and easier to inspect.
        </p>
      </div>
    </section>
  );
}
