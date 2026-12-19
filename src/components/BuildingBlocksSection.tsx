import { useState } from 'react';
import { BUILDING_BLOCKS, type BuildingBlock } from '../data/guideData';

function GuardrailsDiagram() {
  return (
    <div className="w-full h-full bg-surface-muted flex items-center justify-center p-6">
      <svg
        viewBox="0 0 320 220"
        className="w-full h-full max-w-[280px]"
        role="img"
        aria-label="Schematic diagram of an approval gate separating automated agent steps from final real-world actions"
      >
        <rect x="20" y="78" width="76" height="64" rx="4" fill="#ffffff" stroke="#d4d0c8" strokeWidth="1.25" />
        <text
          x="58"
          y="106"
          textAnchor="middle"
          fill="#14171f"
          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 600 }}
        >
          Agent
        </text>
        <text
          x="58"
          y="122"
          textAnchor="middle"
          fill="#6e7482"
          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '10px' }}
        >
          Drafts step
        </text>

        <line x1="96" y1="110" x2="122" y2="110" stroke="#1b3f8b" strokeWidth="1.5" />

        <line x1="160" y1="30" x2="160" y2="190" stroke="#d4d0c8" strokeWidth="1" strokeDasharray="4 4" />
        <rect x="122" y="64" width="76" height="92" rx="4" fill="#eef2fa" stroke="#1b3f8b" strokeWidth="1.5" />
        <text
          x="160"
          y="96"
          textAnchor="middle"
          fill="#1b3f8b"
          style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '9.5px', fontWeight: 500 }}
        >
          GATE
        </text>
        <text
          x="160"
          y="114"
          textAnchor="middle"
          fill="#14171f"
          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 600 }}
        >
          Human
        </text>
        <text
          x="160"
          y="129"
          textAnchor="middle"
          fill="#4e5463"
          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '10px' }}
        >
          Review
        </text>

        <line x1="198" y1="110" x2="224" y2="110" stroke="#1b3f8b" strokeWidth="1.5" />

        <rect x="224" y="78" width="76" height="64" rx="4" fill="#ffffff" stroke="#d4d0c8" strokeWidth="1.25" />
        <text
          x="262"
          y="106"
          textAnchor="middle"
          fill="#14171f"
          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 600 }}
        >
          Action
        </text>
        <text
          x="262"
          y="122"
          textAnchor="middle"
          fill="#6e7482"
          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '10px' }}
        >
          Send or save
        </text>
      </svg>
    </div>
  );
}

function BlockFigure({ block }: { block: BuildingBlock }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="flex flex-col">
      <div className="w-full aspect-[4/3] rounded-md overflow-hidden bg-surface-muted border border-rule">
        {block.image && !failed ? (
          <img
            src={block.image}
            alt={block.imageAlt ?? block.title}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <GuardrailsDiagram />
        )}
      </div>
      <figcaption className="mt-2.5 text-xs text-ink-muted leading-snug">
        {block.figureCaption}
      </figcaption>
    </figure>
  );
}

export default function BuildingBlocksSection() {
  return (
    <section id="building-blocks" className="border-b border-rule bg-surface">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="max-w-xl mb-14">
          <p className="font-mono text-xs text-cobalt tabular-nums mb-3">03 · Building Blocks</p>
          <h2 className="text-[28px] md:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-ink">
            Four parts of a reliable agent
          </h2>
          <p className="mt-3 text-[15px] md:text-[16px] leading-relaxed text-ink-secondary">
            Well-behaved agents are built from distinct, inspectable pieces rather than one
            opaque black box.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {BUILDING_BLOCKS.map((block) => (
            <article key={block.id} className="flex flex-col">
              <BlockFigure block={block} />
              <div className="mt-5 pt-4 border-t border-rule">
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <span className="font-mono text-cobalt tabular-nums">{block.index}.</span>
                  <span>{block.subtitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{block.keyTakeaway}</span>
                </div>
                <h3 className="mt-2 text-[22px] font-medium tracking-[-0.015em] text-ink leading-snug">
                  {block.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-ink-secondary max-w-[56ch]">
                  {block.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
