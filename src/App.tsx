import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProgramSection } from './components/ProgramSection';
import { CreatorAndWhopSection } from './components/CreatorAndWhopSection';
import { PartnershipsSection } from './components/PartnershipsSection';
import { CREATOR_DATA, EBOOK_DATA } from './constants';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F1115]">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <ProgramSection />
        <CreatorAndWhopSection />
        <PartnershipsSection />
      </main>

      <footer className="border-t border-zinc-200 bg-[#F8F9FA] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-zinc-800">
              {EBOOK_DATA.collabCredit}
            </span>
            <span aria-hidden="true">·</span>
            <span>8-Week Two-Phase Fitness eBook</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={CREATOR_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900 transition-colors"
            >
              {CREATOR_DATA.instagramHandle}
            </a>
            <a
              href={`mailto:${CREATOR_DATA.email}`}
              className="hover:text-zinc-900 transition-colors"
            >
              {CREATOR_DATA.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
