import { GuideChapter, PartnershipTopic, ProgramPhase } from './types';

export const EBOOK_DATA = {
  title: 'The Sculpt & Strength Blueprint',
  subtitle: '21-page structured fitness guide crafted for consistency, strength, and sustainable progression across 8 weeks and two phases.',
  collabCredit: 'Tatjana × Zyvflo',
  pageCount: '21 Pages',
  duration: '8 Weeks · Two Phases',
  formats: 'Instant PDF + Mobile EPUB',
  platform: 'Whop',
  whopUrl: 'https://whop.com/zyvflo/the-sculpt-and-strength-blueprint/',
  originalPrice: '$18.74',
  salePrice: '$14.99',
  discountNote: '20% ongoing discount applied automatically — no code needed',
  deliverables: [
    '21-page digital eBook formatted for desktop & mobile',
    'Instant PDF + Mobile EPUB download via Whop after checkout',
    'Complete 8-week structure split into two focused phases',
    'Practical execution cues, pacing notes, and tracking sheets',
  ],
};

export const CREATOR_DATA = {
  name: 'Tatjana',
  avatarUrl: '/assets/aistudio/Screenshot_20261216_135349_2b2bad8f.jpg',
  title: 'Digital Creator · Fitness & Wellness',
  instagramHandle: '@tanjica.tatjana',
  instagramUrl: 'https://www.instagram.com/tanjica.tatjana/',
  threadsUrl: 'https://www.threads.net/@tanjica.tatjana',
  gymHandle: '@ghetto_gym_bor',
  gymUrl: 'https://www.instagram.com/ghetto_gym_bor/',
  location: 'Srbija',
  followers: '24.4K',
  posts: '268',
  email: 'Ghettotanjica@gmail.com',
  pillars: [
    'Fitness & Wellness',
    'Beauty & Fashion',
    'Lifestyle & Daily Moments',
    'UGC & Brand Collaborations',
  ],
  bio: 'Fitness and lifestyle creator sharing everyday training, wellness routines, fashion aesthetics, and authentic UGC storytelling from Serbia.',
};

export const PROGRAM_PHASES: ProgramPhase[] = [
  {
    id: 'phase-1',
    label: 'Phase 01',
    weeks: 'Weeks 1–4',
    title: 'Foundation, Form & Training Rhythm',
    summary:
      'Build repeatable weekly momentum, lock in movement mechanics, and establish measurable training baselines without burnout.',
    focusAreas: [
      {
        heading: 'Controlled Tempo & Form',
        detail: 'Establish clean range of motion and mind-muscle connection across foundational lifts.',
      },
      {
        heading: 'Repeatable Weekly Cadence',
        detail: 'Structured training blocks designed to fit busy schedules with clear rest and recovery windows.',
      },
      {
        heading: 'Baseline Tracking',
        detail: 'Log working weights and rep quality so Phase 02 progression is data-driven rather than guesswork.',
      },
    ],
    weeklyHighlights: [
      'Week 01 · Movement calibration and baseline sets',
      'Week 02 · Volume stabilization and tempo control',
      'Week 03 · Controlled progressive load increases',
      'Week 04 · Phase 1 checkpoint and recovery reset',
    ],
  },
  {
    id: 'phase-2',
    label: 'Phase 02',
    weeks: 'Weeks 5–8',
    title: 'Progressive Overload & Peak Definition',
    summary:
      'Step up training intensity using the strength foundation built in Phase 01 to drive visible conditioning and performance gains.',
    focusAreas: [
      {
        heading: 'Intentional Intensity Scaling',
        detail: 'Strategic rep-range shifts and progressive overload targets across key compound and accessory work.',
      },
      {
        heading: 'Targeted Conditioning',
        detail: 'Balanced conditioning finishers and focused sculpting sets aligned with your weekly recovery.',
      },
      {
        heading: 'Sustainable Post-Week 8 Plan',
        detail: 'Clear guidance on maintaining momentum and cycling your next training block after completing Week 8.',
      },
    ],
    weeklyHighlights: [
      'Week 05 · Phase 2 transition and intensity ramp',
      'Week 06 · Peak working-set progression',
      'Week 07 · High-focus hypertrophy & conditioning push',
      'Week 08 · Final benchmark week & next-cycle roadmap',
    ],
  },
];

export const GUIDE_CHAPTERS: GuideChapter[] = [
  {
    number: '01',
    title: 'Training Philosophy & How to Use This Guide',
    pages: 'Pages 1–4',
    description: 'Overview of the Tatjana × Zyvflo method, equipment checklist, and how to pace both 4-week phases.',
  },
  {
    number: '02',
    title: 'Phase 01: Weeks 1–4 Foundation Blueprint',
    pages: 'Pages 5–10',
    description: 'Full workout schedule, rep schemes, warm-up sequence, and form execution cues for the first four weeks.',
  },
  {
    number: '03',
    title: 'Phase 02: Weeks 5–8 Progression Blueprint',
    pages: 'Pages 11–16',
    description: 'Updated phase two splits, intensity progression rules, and targeted finishing work.',
  },
  {
    number: '04',
    title: 'Recovery, Habits & Progress Logbook',
    pages: 'Pages 17–21',
    description: 'Daily hydration and nutrition principles, active recovery notes, and printable/mobile tracking tables.',
  },
];

export const PARTNERSHIP_TOPICS: PartnershipTopic[] = [
  'UGC & Brand Collaboration',
  'Fitness & Wellness Sponsorship',
  'Beauty, Fashion & Lifestyle PR',
];
