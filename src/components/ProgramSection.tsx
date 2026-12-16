import { useState } from 'react';
import { GUIDE_CHAPTERS, PROGRAM_PHASES } from '../constants';

export function ProgramSection() {
  const [activePhaseId, setActivePhaseId] = useState<'phase-1' | 'phase-2'>('phase-1');
  const activePhase =
    PROGRAM_PHASES.find((phase) => phase.id === activePhaseId) ?? PROGRAM_PHASES[0];

  return (
    <section
      id="program"
      className="border-t border-zinc-200 bg-white py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Phase Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-zinc-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#BE123C] mb-2">
              Inside the 8-Week Program
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0F1115] text-balance">
              Two Structured Phases Across 8 Weeks
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Training phases"
            className="inline-flex p-1 rounded-xl bg-zinc-100 border border-zinc-200 self-start md:self-auto shrink-0"
          >
            {PROGRAM_PHASES.map((phase) => {
              const isSelected = phase.id === activePhaseId;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePhaseId(phase.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#0F1115] text-white shadow-sm'
                      : 'text-zinc-600 hover:text-[#0F1115]'
                  }`}
                >
                  {phase.label} · {phase.weeks}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Phase Detail Panel */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              {activePhase.label} · {activePhase.weeks}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1115]">
              {activePhase.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-600">
              {activePhase.summary}
            </p>

            <ul className="mt-6 border-t border-zinc-200 divide-y divide-zinc-200">
              {activePhase.weeklyHighlights.map((week) => (
                <li
                  key={week}
                  className="py-3 text-sm font-medium text-zinc-800 font-mono tabular-nums"
                >
                  {week}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {activePhase.focusAreas.map((area, idx) => (
              <div
                key={area.heading}
                className="p-5 rounded-2xl bg-[#F8F9FA] border border-zinc-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono tabular-nums text-xs font-medium text-[#BE123C]">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-3 text-base font-semibold text-[#0F1115]">
                    {area.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {area.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 21-Page eBook Breakdown */}
        <div id="inside-guide" className="mt-16 pt-12 border-t border-zinc-200">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1115]">
              What Is Inside the 21 Pages
            </h3>
            <p className="font-mono tabular-nums text-xs text-zinc-500">
              PDF + Mobile EPUB · Delivered via Whop
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {GUIDE_CHAPTERS.map((chapter) => (
              <div
                key={chapter.number}
                className="p-5 rounded-2xl bg-white border border-zinc-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums text-zinc-500">
                    <span>{chapter.number}</span>
                    <span>{chapter.pages}</span>
                  </div>
                  <h4 className="mt-3 text-[15px] font-semibold text-[#0F1115]">
                    {chapter.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {chapter.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
