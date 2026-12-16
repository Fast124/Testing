import { useState } from 'react';
import { ArrowUpRight, Check, Instagram, MapPin } from 'lucide-react';
import { CREATOR_DATA, EBOOK_DATA } from '../constants';

export function CreatorAndWhopSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="creator"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Creator Bio & Verified Social Channels */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-zinc-200 bg-zinc-100 shrink-0">
                  {!imgError && CREATOR_DATA.avatarUrl ? (
                    <img
                      src={CREATOR_DATA.avatarUrl}
                      alt={CREATOR_DATA.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0F1115] text-white flex items-center justify-center font-display text-2xl font-bold">
                      T
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1115]">
                    {CREATOR_DATA.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-500">
                    {CREATOR_DATA.instagramHandle}
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    Digital Creator
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 font-mono tabular-nums text-left sm:text-right">
                <div>
                  <div className="text-lg font-semibold text-[#0F1115]">
                    {CREATOR_DATA.followers}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-zinc-500">
                    Followers
                  </div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-[#0F1115]">
                    {CREATOR_DATA.posts}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-zinc-500">
                    Posts
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-zinc-600 max-w-2xl">
              {CREATOR_DATA.bio}
            </p>

            {/* Unboxed Content Pillars */}
            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-700">
              {CREATOR_DATA.pillars.map((pillar, index) => (
                <span key={pillar} className="inline-flex items-center gap-2.5">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-zinc-400">
                      ·
                    </span>
                  )}
                  <span>{pillar}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Creator Social & Gym Links */}
          <div className="mt-8 pt-6 border-t border-zinc-200 flex flex-wrap items-center gap-3">
            <a
              href={CREATOR_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram size={15} aria-hidden="true" />
              <span>{CREATOR_DATA.instagramHandle}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <a
              href={CREATOR_DATA.gymUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Gym: {CREATOR_DATA.gymHandle}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 ml-auto">
              <MapPin size={14} aria-hidden="true" />
              <span>{CREATOR_DATA.location}</span>
            </span>
          </div>
        </div>

        {/* Contiguous Whop Checkout Card */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#0F1115] text-white border border-zinc-800 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#FB7185]">
              Whop Digital Checkout
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              {EBOOK_DATA.title}
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Made by {EBOOK_DATA.collabCredit}
            </p>

            <div className="mt-6 pb-6 border-b border-zinc-800 flex items-baseline gap-3">
              <span className="font-mono tabular-nums text-4xl font-semibold text-white">
                {EBOOK_DATA.salePrice}
              </span>
              <span className="font-mono tabular-nums text-base text-zinc-500 line-through">
                {EBOOK_DATA.originalPrice}
              </span>
              <span className="text-xs text-[#FB7185] font-medium ml-auto">
                20% Off · No Code Needed
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {EBOOK_DATA.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                  <Check
                    size={16}
                    className="text-[#FB7185] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={EBOOK_DATA.whopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-full min-h-[50px] px-6 py-3 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB7185]"
          >
            <span>Buy on Whop — {EBOOK_DATA.salePrice}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
