import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-rule">
          <div className="max-w-md">
            <a
              href="#top"
              className="font-display text-xl font-semibold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-sm"
            >
              Signal &amp; Agency
            </a>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              An introductory field guide to how artificial intelligence answers questions and how
              AI agents plan, act, and check their work alongside people.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href="#foundations"
              className="text-sm text-ink-secondary hover:text-ink transition-colors whitespace-nowrap"
            >
              Foundations
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-ink-secondary hover:text-ink transition-colors whitespace-nowrap"
            >
              How It Works
            </a>
            <a
              href="#building-blocks"
              className="text-sm text-ink-secondary hover:text-ink transition-colors whitespace-nowrap"
            >
              Building Blocks
            </a>
            <a
              href="#examples"
              className="text-sm text-ink-secondary hover:text-ink transition-colors whitespace-nowrap"
            >
              Examples
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
          <p>© 2026 Signal &amp; Agency · Clear explanations for curious readers</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
