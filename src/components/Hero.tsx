import { useState } from 'react';
import { ArrowUpRight, BookOpen, Check } from 'lucide-react';
import { CREATOR_DATA, EBOOK_DATA } from '../constants';

export function Hero() {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <section
      id="top"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Editorial Offer & Primary Whop CTA */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-zinc-200 bg-zinc-100 shrink-0">
              {!avatarError && CREATOR_DATA.avatarUrl ? (
                <img
                  src={CREATOR_DATA.avatarUrl}
                  alt={CREATOR_DATA.name}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="w-full h-full object-cover scale-[1.04]"
                />
              ) : (
                <div className="w-full h-full bg-[#0F1115] text-white flex items-center justify-center font-display text-sm font-bold">
                  T
                </div>
              )}
            </div>
            <p className="text-xs font-medium tracking-wide text-zinc-600">
              {EBOOK_DATA.collabCredit}
              <span aria-hidden="true" className="mx-2 text-zinc-400">
                ·
              </span>
              Digital Fitness Guide
            </p>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-[66px] font-bold leading-[0.96] tracking-tight text-[#0F1115] text-balance max-w-2xl">
            {EBOOK_DATA.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-600 max-w-xl">
            {EBOOK_DATA.subtitle} Instant PDF and Mobile EPUB delivery straight after checkout on Whop.
          </p>

          {/* Clean Unboxed Specs */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-zinc-700">
            <span className="font-mono tabular-nums">{EBOOK_DATA.pageCount}</span>
            <span aria-hidden="true" className="text-zinc-400">
              ·
            </span>
            <span>{EBOOK_DATA.duration}</span>
            <span aria-hidden="true" className="text-zinc-400">
              ·
            </span>
            <span>{EBOOK_DATA.formats}</span>
          </div>

          {/* Pricing + Automatic 20% Discount Block */}
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white border border-zinc-200 max-w-xl">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-[#0F1115]">
                  {EBOOK_DATA.salePrice}
                </span>
                <span className="font-mono tabular-nums text-base text-zinc-400 line-through">
                  {EBOOK_DATA.originalPrice}
                </span>
              </div>
              <span className="text-xs font-semibold text-[#BE123C]">
                20% Off Automatically Applied
              </span>
            </div>

            <p className="mt-2 text-xs sm:text-sm text-zinc-600">
              No code needed — ongoing 20% discount is already reflected at checkout on Whop.
            </p>

            <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={EBOOK_DATA.whopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-semibold transition-all duration-150 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
              >
                <span>Get Instant Access on Whop — {EBOOK_DATA.salePrice}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>

              <a
                href="#program"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-zinc-100 hover:bg-zinc-200/80 text-zinc-900 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
              >
                <BookOpen size={16} aria-hidden="true" />
                <span>View 2 Phases</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Bespoke Architectural eBook Cover Display */}
        <div className="lg:col-span-5 flex">
          <div className="w-full rounded-3xl bg-[#0F1115] text-white p-7 sm:p-9 flex flex-col justify-between min-h-[420px] lg:h-full relative overflow-hidden border border-zinc-800">
            {/* Subtle Architectural Grid Hairlines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />

            {/* Cover Top Metadata */}
            <div className="relative z-10 flex items-center justify-between gap-4 border-b border-zinc-800 pb-5">
              <span className="text-xs font-semibold tracking-wider uppercase text-zinc-300">
                {EBOOK_DATA.collabCredit}
              </span>
              <span className="font-mono tabular-nums text-xs text-zinc-400">
                21 Pages · Edition 01
              </span>
            </div>

            {/* Cover Focal Typography */}
            <div className="relative z-10 my-8">
              <p className="font-mono text-xs uppercase tracking-widest text-[#FB7185] mb-3">
                8 Weeks · Two Phases
              </p>
              <h2 className="font-display text-5xl sm:text-6xl font-bold uppercase leading-[0.9] tracking-tight text-white">
                The Sculpt &amp;
                <br />
                Strength
                <br />
                Blueprint
              </h2>
              <p className="mt-4 text-sm text-zinc-300 max-w-xs leading-relaxed">
                Structured gym progression built around two focused 4-week phases.
              </p>
            </div>

            {/* Cover Bottom Deliverables */}
            <div className="relative z-10 border-t border-zinc-800 pt-5 space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                <Check size={14} className="text-[#FB7185] shrink-0" aria-hidden="true" />
                <span>Instant PDF + Mobile EPUB download via Whop</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                <Check size={14} className="text-[#FB7185] shrink-0" aria-hidden="true" />
                <span>20% ongoing discount applied — no code needed</span>
              </div>
              <div className="pt-2 flex items-center justify-between text-xs font-mono tabular-nums text-zinc-400">
                <span>WHOP DIGITAL EDITION</span>
                <span className="text-white font-semibold text-sm">{EBOOK_DATA.salePrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
