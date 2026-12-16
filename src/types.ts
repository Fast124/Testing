export interface ProgramPhase {
  id: 'phase-1' | 'phase-2';
  label: string;
  weeks: string;
  title: string;
  summary: string;
  focusAreas: {
    heading: string;
    detail: string;
  }[];
  weeklyHighlights: string[];
}

export interface GuideChapter {
  number: string;
  title: string;
  pages: string;
  description: string;
}

export type PartnershipTopic =
  | 'UGC & Brand Collaboration'
  | 'Fitness & Wellness Sponsorship'
  | 'Beauty, Fashion & Lifestyle PR';
