import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_INDEX, IMAGES } from '../data/guideData';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-rule">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 pt-14 pb-16 md:pt-20 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-ink-muted mb-5">
                Editorial primer · Artificial intelligence &amp; autonomous systems
              </p>
              <h1
                className="font-display font-medium tracking-[-0.025em] text-ink leading-[1.08]"
                style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.6rem)' }}
              >
                Understanding AI and the agents built on it
              </h1>
              <p className="mt-6 text-[16px] md:text-[17px] leading-[1.65] text-ink-secondary max-w-[50ch]">
                Artificial intelligence interprets language and patterns to answer questions. AI
                agents pair those models with planning, tools, and memory so they can carry out
                multi-step goals under human oversight.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#foundations"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-cobalt hover:bg-cobalt-hover rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                Read the Guide
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-cobalt transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-sm"
              >
                <span>See how agents loop</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="lg:col-span-6 flex flex-col">
            <div className="relative w-full aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[380px] rounded-md overflow-hidden bg-surface-muted border border-rule">
              {!imgError ? (
                <img
                  src={IMAGES.hero}
                  alt="Minimalist architectural arrangement of optical glass prisms, brushed aluminum cylinders, and a deep cobalt blue glass cube on alabaster stone"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-surface to-surface-muted">
                  <svg
                    viewBox="0 0 180 120"
                    className="w-40 h-28 text-cobalt/80 mb-4"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect x="24" y="40" width="38" height="56" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="71" y="24" width="38" height="72" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="118" y="48" width="38" height="48" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <p className="text-sm font-medium text-ink">Signal &amp; Agency</p>
                  <p className="text-xs text-ink-muted mt-1">Study in modular intelligence</p>
                </div>
              )}
            </div>
            <figcaption className="mt-2.5 text-xs text-ink-muted">
              Optical glass and aluminum study illustrating structured reasoning around a central core.
            </figcaption>
          </figure>
        </div>

        <div className="mt-14 pt-8 border-t border-rule grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {HERO_INDEX.map((item) => (
            <div key={item.index} className="flex items-start gap-4">
              <span className="font-mono text-xs text-cobalt tabular-nums pt-0.5 shrink-0">
                {item.index}.
              </span>
              <div>
                <h2 className="font-sans text-sm font-semibold text-ink">{item.title}</h2>
                <p className="mt-1 text-sm text-ink-secondary leading-relaxed">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
