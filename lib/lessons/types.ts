export type LessonLang = 'roman' | 'en';

export interface BilingualText {
  roman: string;
  en: string;
}

export type RevisionCategory =
  | 'MUST_MEMORIZE'
  | 'MUST_UNDERSTAND'
  | 'EXAM_IMPORTANT'
  | 'EXTRA_KNOWLEDGE';

export interface RevisionItem {
  category: RevisionCategory;
  title: BilingualText;
  detail: BilingualText;
}

export interface FlipCardItem {
  badge: string;
  tag?: RevisionCategory;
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
      widgetId: 'balancing-act' | 'wear-out-curve' | 'diminishing-returns' | 'managerial-skills';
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
      simpleReexplanation?: BilingualText;
      xp: number;
    }
  | {
      kind: 'true-false';
      prompt: BilingualText;
      correct: boolean;
      reactionRight: BilingualText;
      reactionWrong: BilingualText;
      simpleReexplanation?: BilingualText;
      xp: number;
    }
  | {
      kind: 'fill-blank';
      prompt: BilingualText;
      wordBank: string[];
      correctWord: string;
      reactionRight: BilingualText;
      reactionWrong: BilingualText;
      simpleReexplanation?: BilingualText;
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
      kind: 'match';
      prompt: BilingualText;
      pairs: { id: string; left: BilingualText; right: BilingualText }[];
      xp: number;
    }
  | {
      kind: 'predict-output';
      prompt: BilingualText;
      code: string;
      options: { id: string; text: BilingualText }[];
      correctId: string;
      reactionRight: BilingualText;
      reactionWrong: BilingualText;
      simpleReexplanation?: BilingualText;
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
    badge?: RevisionCategory;
    label: BilingualText;
    body: BilingualText;
  };
  visual?: LessonVisual;
  task?: LessonTask;
}

export interface FinalQuizQuestion {
  id: string;
  segmentId: string;
  topicTag: BilingualText;
  prompt: BilingualText;
  options: { id: string; text: BilingualText }[];
  correctId: string;
  explanation: BilingualText;
}

export interface InteractiveLesson {
  subjectSlug: string;
  lectureNumber: number;
  durationMinutes: number;
  source?: 'authored' | 'assembled';
  title: BilingualText;
  subtitle: BilingualText;
  teacherIntro: BilingualText;
  objectives: BilingualText[];
  takeaways: BilingualText[];
  revisionItems: RevisionItem[];
  segments: LessonSegment[];
  finalQuiz: FinalQuizQuestion[];
}
