export type LessonLang = 'roman' | 'en';

export interface BilingualText {
  roman: string;
  en: string;
}

export interface FlipCardItem {
  badge: string;
  title: BilingualText;
  detail: BilingualText;
  accent?: 'violet' | 'blue' | 'emerald' | 'amber' | 'rose';
}

export interface ComparisonRow {
  label: BilingualText;
  left: BilingualText;
  right: BilingualText;
}

export type LessonVisual =
  | {
      kind: 'mermaid';
      caption: BilingualText;
      chart: string;
    }
  | {
      kind: 'cards';
      caption: BilingualText;
      items: FlipCardItem[];
    }
  | {
      kind: 'comparison';
      leftTitle: BilingualText;
      rightTitle: BilingualText;
      rows: ComparisonRow[];
    }
  | {
      kind: 'widget';
      widgetId: 'balancing-act' | 'wear-out-curve' | 'diminishing-returns';
      caption: BilingualText;
    };

export type LessonTask =
  | {
      kind: 'guess';
      prompt: BilingualText;
      options: { id: string; text: BilingualText }[];
      correctId: string;
      reactionRight: BilingualText;
      reactionWrong: BilingualText;
      xp: number;
    }
  | {
      kind: 'classify';
      prompt: BilingualText;
      categoryA: BilingualText;
      categoryB: BilingualText;
      items: { id: string; text: BilingualText; answer: 'A' | 'B' }[];
      xp: number;
    }
  | {
      kind: 'reveal-check';
      prompt: BilingualText;
      hint: BilingualText;
      answer: BilingualText;
      xp: number;
    };

export interface LessonSegment {
  id: string;
  minutes: number;
  tag: BilingualText;
  title: BilingualText;
  teacherTalk: BilingualText[];
  callout?: {
    tone: 'story' | 'pause' | 'tip' | 'warning';
    label: BilingualText;
    body: BilingualText;
  };
  visual?: LessonVisual;
  task?: LessonTask;
}

export interface InteractiveLesson {
  subjectSlug: string;
  lectureNumber: number;
  durationMinutes: number;
  title: BilingualText;
  subtitle: BilingualText;
  teacherIntro: BilingualText;
  takeaways: BilingualText[];
  segments: LessonSegment[];
}
