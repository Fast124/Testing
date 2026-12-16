import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { CREATOR_DATA, PARTNERSHIP_TOPICS } from '../constants';
import { PartnershipTopic } from '../types';

export function PartnershipsSection() {
  const [selectedTopic, setSelectedTopic] = useState<PartnershipTopic>(
    PARTNERSHIP_TOPICS[0]
  );
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${CREATOR_DATA.email}?subject=${encodeURIComponent(
    `${selectedTopic} — Tatjana (@tanjica.tatjana)`
  )}`;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CREATOR_DATA.email);
      } else {
        const input = document.createElement('input');
        input.value = CREATOR_DATA.email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      id="partnerships"
      className="border-t border-zinc-200 bg-white py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#F8F9FA] border border-zinc-200 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#BE123C] mb-2">
              PR · Partnerships · Inquiries
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0F1115] text-balance">
              Collaborate with Tatjana
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 max-w-xl">
              Open for fitness and wellness campaigns, beauty and fashion partnerships, UGC production, and PR inquiries.
            </p>

            {/* Inquiry Topic Selector */}
            <div className="mt-6">
              <p className="text-xs font-medium text-zinc-500 mb-2.5">
                Select inquiry topic to pre-fill email subject:
              </p>
              <div className="flex flex-wrap gap-2">
                {PARTNERSHIP_TOPICS.map((topic) => {
                  const isActive = topic === selectedTopic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#0F1115] text-white border-[#0F1115]'
                          : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href={mailtoHref}
              className="w-full min-h-[52px] px-6 py-3 rounded-xl bg-[#0F1115] hover:bg-zinc-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1115] focus-visible:ring-offset-2"
            >
              <Mail size={17} aria-hidden="true" />
              <span>Email for PR &amp; Partnerships</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs sm:text-sm font-mono flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check size={15} className="text-emerald-600" aria-hidden="true" />
                  <span>Copied {CREATOR_DATA.email}</span>
                </>
              ) : (
                <>
                  <Copy size={15} className="text-zinc-500" aria-hidden="true" />
                  <span>{CREATOR_DATA.email}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
