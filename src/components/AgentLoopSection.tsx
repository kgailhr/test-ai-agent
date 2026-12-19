import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AGENT_SCENARIOS, LOOP_STAGES } from '../data/guideData';

const NODE_POSITIONS = [
  { id: 'perceive', x: 110, y: 76, labelX: 110, labelY: 36 },
  { id: 'plan', x: 350, y: 76, labelX: 350, labelY: 36 },
  { id: 'act', x: 350, y: 214, labelX: 350, labelY: 262 },
  { id: 'reflect', x: 110, y: 214, labelX: 110, labelY: 262 },
] as const;

export default function AgentLoopSection() {
  const [scenarioId, setScenarioId] = useState<'trip' | 'inbox' | 'code'>('trip');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const scenario = AGENT_SCENARIOS.find((item) => item.id === scenarioId) ?? AGENT_SCENARIOS[0];
  const activeStage = LOOP_STAGES[activeIndex];
  const stageDetail = scenario.stages[activeStage.id];

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LOOP_STAGES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleSelectScenario = (nextId: 'trip' | 'inbox' | 'code') => {
    setScenarioId(nextId);
    setActiveIndex(0);
    setIsPlaying(false);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev - 1 + LOOP_STAGES.length) % LOOP_STAGES.length);
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % LOOP_STAGES.length);
  };

  return (
    <section id="how-it-works" className="border-b border-rule bg-canvas">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-cobalt tabular-nums mb-3">02 · How It Works</p>
            <h2 className="text-[28px] md:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-ink">
              Inside the agent loop
            </h2>
            <p className="mt-3 text-[15px] md:text-[16px] leading-relaxed text-ink-secondary">
              Instead of guessing an answer in one leap, an agent cycles through four calm steps.
              Choose a scenario below and walk through how it operates.
            </p>
          </div>

          <div
            role="group"
            aria-label="Example scenario"
            className="inline-flex items-center p-1 bg-surface-muted border border-rule rounded-md shrink-0 self-start lg:self-auto"
          >
            {AGENT_SCENARIOS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                aria-pressed={scenarioId === item.id}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                  scenarioId === item.id
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 bg-surface border border-rule rounded-md p-6 md:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-ink-muted">Scenario goal</p>
              <p className="mt-1.5 text-[15px] font-medium text-ink leading-snug">
                {scenario.goal}
              </p>
            </div>

            <div className="my-6">
              <svg
                viewBox="0 0 460 290"
                className="w-full h-auto"
                role="img"
                aria-label={`Interactive four-step agent loop showing ${activeStage.title} as the active stage`}
              >
                <defs>
                  <marker
                    id="arrow-muted"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="#b8b4ac" />
                  </marker>
                  <marker
                    id="arrow-cobalt"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="#1b3f8b" />
                  </marker>
                </defs>

                <line
                  x1="158"
                  y1="76"
                  x2="298"
                  y2="76"
                  stroke={activeIndex === 0 ? '#1b3f8b' : '#d4d0c8'}
                  strokeWidth={activeIndex === 0 ? 2.2 : 1.5}
                  markerEnd={activeIndex === 0 ? 'url(#arrow-cobalt)' : 'url(#arrow-muted)'}
                />
                <line
                  x1="350"
                  y1="108"
                  x2="350"
                  y2="178"
                  stroke={activeIndex === 1 ? '#1b3f8b' : '#d4d0c8'}
                  strokeWidth={activeIndex === 1 ? 2.2 : 1.5}
                  markerEnd={activeIndex === 1 ? 'url(#arrow-cobalt)' : 'url(#arrow-muted)'}
                />
                <line
                  x1="302"
                  y1="214"
                  x2="162"
                  y2="214"
                  stroke={activeIndex === 2 ? '#1b3f8b' : '#d4d0c8'}
                  strokeWidth={activeIndex === 2 ? 2.2 : 1.5}
                  markerEnd={activeIndex === 2 ? 'url(#arrow-cobalt)' : 'url(#arrow-muted)'}
                />
                <line
                  x1="110"
                  y1="182"
                  x2="110"
                  y2="112"
                  stroke={activeIndex === 3 ? '#1b3f8b' : '#d4d0c8'}
                  strokeWidth={activeIndex === 3 ? 2.2 : 1.5}
                  strokeDasharray={activeIndex === 3 ? undefined : '4 4'}
                  markerEnd={activeIndex === 3 ? 'url(#arrow-cobalt)' : 'url(#arrow-muted)'}
                />

                <text
                  x="230"
                  y="149"
                  textAnchor="middle"
                  className="fill-ink-muted"
                  style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px' }}
                >
                  repeat until goal is met
                </text>

                {LOOP_STAGES.map((stage, idx) => {
                  const pos = NODE_POSITIONS[idx];
                  const isActive = idx === activeIndex;
                  return (
                    <g
                      key={stage.id}
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveIndex(idx);
                      }}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Step ${stage.index}: ${stage.title}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setIsPlaying(false);
                          setActiveIndex(idx);
                        }
                      }}
                    >
                      <rect
                        x={pos.x - 46}
                        y={pos.y - 26}
                        width="92"
                        height="52"
                        rx="6"
                        fill={isActive ? '#1b3f8b' : '#f9f8f6'}
                        stroke={isActive ? '#1b3f8b' : '#d4d0c8'}
                        strokeWidth={isActive ? 1.5 : 1}
                        className="transition-colors duration-200"
                      />
                      <text
                        x={pos.x}
                        y={pos.y - 4}
                        textAnchor="middle"
                        fill={isActive ? '#dce4f5' : '#6e7482'}
                        style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px' }}
                      >
                        {stage.index}
                      </text>
                      <text
                        x={pos.x}
                        y={pos.y + 13}
                        textAnchor="middle"
                        fill={isActive ? '#ffffff' : '#14171f'}
                        style={{
                          fontFamily: 'DM Sans, sans-serif',
                          fontSize: '13px',
                          fontWeight: 600,
                        }}
                      >
                        {stage.title}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="pt-4 border-t border-rule flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous step"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-rule text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next step"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-rule text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="ml-2 font-mono text-xs text-ink-muted tabular-nums">
                  Step {activeStage.index} of 04
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying((playing) => !playing)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-ink border border-rule hover:bg-surface-muted rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Play Walkthrough</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div key={`${scenario.id}-${activeStage.id}`} className="step-fade-in">
              <div className="flex items-center gap-2 text-xs font-mono text-cobalt tabular-nums mb-3">
                <span>Step {activeStage.index}</span>
                <span aria-hidden="true">·</span>
                <span className="font-sans text-ink-muted font-medium">{scenario.label}</span>
              </div>

              <h3 className="text-[26px] md:text-[32px] font-medium tracking-[-0.02em] text-ink leading-tight">
                {activeStage.title}
              </h3>

              <p className="mt-4 text-[16px] leading-[1.65] text-ink-secondary max-w-[54ch]">
                {stageDetail.summary}
              </p>

              <div className="mt-8 pt-6 border-t border-rule space-y-6">
                <div>
                  <p className="text-xs font-medium text-ink-muted mb-2">
                    {stageDetail.inputOrOutputLabel}
                  </p>
                  <p className="font-mono text-[13px] leading-relaxed text-ink bg-surface border border-rule rounded-md px-4 py-3">
                    {stageDetail.inputOrOutput}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-ink-muted mb-1.5">Human checkpoint</p>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {stageDetail.humanNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-5 border-t border-rule grid grid-cols-2 sm:grid-cols-4 gap-3">
              {LOOP_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveIndex(idx);
                    }}
                    className={`text-left py-2 transition-colors border-t-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-xs ${
                      isActive
                        ? 'border-cobalt text-ink'
                        : 'border-transparent text-ink-muted hover:text-ink-secondary'
                    }`}
                  >
                    <span className="block font-mono text-[11px] tabular-nums">{stage.index}</span>
                    <span className="block text-sm font-medium mt-0.5 whitespace-nowrap">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
