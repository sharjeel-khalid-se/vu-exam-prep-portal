import { splitRomanUrdu } from '@/app/MathText';
import type {
  BilingualText,
  FinalQuizQuestion,
  InteractiveLesson,
  LessonSegment,
  RevisionItem,
} from './types';

export interface DbQuestionRow {
  id: number;
  type: string;
  stem: string;
  options: string | null;
  correct: string | null;
  explanation: string | null;
  urdu_answer: string | null;
  marks?: number;
}

function cleanPlain(text: string | null | undefined): string {
  if (!text) return '';
  return text
    .replace(/```mermaid[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatRichPlain(text: string | null | undefined): string {
  if (!text) return '';
  return text
    .replace(/```mermaid[\s\S]*?```/g, '')
    .replace(/<\/?(?:strong|b)>/gi, '**')
    .replace(/<li[^>]*>/gi, '\n• ')
    .replace(/<\/(?:li|p|div|tr|h[1-6]|ul|ol|table)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractMermaid(text: string | null | undefined): string | null {
  if (!text) return null;
  const m = text.match(/```mermaid\s*[\r\n]+([\s\S]*?)```/);
  return m ? m[1].trim() : null;
}

function toBilingualAnswer(correct: string | null, fallbackUrdu: string | null): BilingualText {
  const { english, romanUrdu } = splitRomanUrdu(correct ?? '');
  const cleanEn = formatRichPlain(english) || 'Refer to the lecture notes for details.';
  const cleanRo = formatRichPlain(romanUrdu) || formatRichPlain(fallbackUrdu) || cleanEn;
  return { roman: cleanRo, en: cleanEn };
}

export function buildLessonFromDbQuestions(params: {
  subjectSlug: string;
  subjectCode: string;
  lectureNumber: number;
  lectureTitle: string;
  questions: DbQuestionRow[];
}): InteractiveLesson {
  const { subjectSlug, subjectCode, lectureNumber, lectureTitle, questions } = params;

  const mcqs = questions.filter((q) => q.type === 'mcq' && q.options);
  const subjectives = questions.filter((q) => q.type === 'short' || q.type === 'long');

  const segments: LessonSegment[] = [];
  const revisionItems: RevisionItem[] = [];
  const objectives: BilingualText[] = [];
  const takeaways: BilingualText[] = [];

  // 1. Intro & Warm-Up Segment
  const warmMcq = mcqs[0];
  let warmTask: LessonSegment['task'] = undefined;
  if (warmMcq && warmMcq.options) {
    try {
      const opts = JSON.parse(warmMcq.options) as Record<string, string>;
      const entries = Object.entries(opts);
      const correctId = (warmMcq.correct || 'a').toLowerCase();
      warmTask = {
        kind: 'guess',
        prompt: { roman: `Warm-Up Check: ${warmMcq.stem}`, en: `Warm-Up Check: ${warmMcq.stem}` },
        options: entries.map(([k, v]) => ({ id: k.toLowerCase(), text: { roman: v, en: v } })),
        correctId,
        reactionRight: {
          roman: `Bilkul sahi! ${cleanPlain(warmMcq.explanation) || 'Acha start hai!'}`,
          en: `Correct! ${cleanPlain(warmMcq.explanation) || 'Great start!'}`,
        },
        reactionWrong: {
          roman: `Sahi jawab option "${correctId.toUpperCase()}" hai. ${cleanPlain(warmMcq.explanation)}`,
          en: `The correct option is "${correctId.toUpperCase()}". ${cleanPlain(warmMcq.explanation)}`,
        },
        simpleReexplanation: warmMcq.urdu_answer
          ? { roman: warmMcq.urdu_answer, en: cleanPlain(warmMcq.explanation) || 'Review the question keywords carefully.' }
          : undefined,
        xp: 20,
      };
    } catch {
      warmTask = undefined;
    }
  }

  segments.push({
    id: `lec-${lectureNumber}-intro`,
    minutes: 3,
    tag: { roman: '1. Class Shuru', en: '1. Intro & Goals' },
    title: {
      roman: `Lecture ${lectureNumber}: ${lectureTitle}`,
      en: `Lecture ${lectureNumber}: ${lectureTitle}`,
    },
    teacherTalk: [
      {
        roman: `Aaj ki 35-minute class mein hum ${subjectCode} Lecture ${lectureNumber} ("${lectureTitle}") ke tamam aham concepts, visual diagrams aur exam-important points cover kareinge.`,
        en: `In today's 35-minute interactive session, we will master the core concepts, visual diagrams, and exam-important points of ${subjectCode} Lecture ${lectureNumber}: "${lectureTitle}".`,
      },
    ],
    callout: {
      tone: 'tip',
      badge: 'MUST_UNDERSTAND',
      label: { roman: 'Pacing Guide', en: 'Pacing Guide' },
      body: {
        roman: 'Har concept ke saath ek chhoti activity solve karein aur end par Final Revision & Quiz zaroor complete karein.',
        en: 'Solve the quick activity inside each topic segment, then complete the Final Revision & Quiz at the end.',
      },
    },
    task: warmTask,
  });

  // 2. Core Concept Segments derived from real lecture short/long questions
  const chunkSize = 2;
  const conceptChunks: DbQuestionRow[][] = [];
  for (let i = 0; i < subjectives.length; i += chunkSize) {
    conceptChunks.push(subjectives.slice(i, i + chunkSize));
  }

  // If a lecture only has MCQs and no subjective rows yet, create concept blocks from MCQs
  if (conceptChunks.length === 0 && mcqs.length > 0) {
    segments.push({
      id: `lec-${lectureNumber}-concepts`,
      minutes: 15,
      tag: { roman: '2. Core Concepts', en: '2. Core Concepts' },
      title: { roman: `${lectureTitle} — Key Points`, en: `${lectureTitle} — Key Points` },
      teacherTalk: [
        {
          roman: 'Neeche diye gaye cards par click kar ke is lecture ke har bunyadi concept aur exam note ko dekhein:',
          en: 'Click each concept card below to explore the key principles and exam explanations from this lecture:',
        },
      ],
      visual: {
        kind: 'cards',
        caption: { roman: 'Concept Cards (Tap karein)', en: 'Concept Cards (Tap to expand)' },
        items: mcqs.slice(0, 4).map((m, idx) => ({
          badge: `0${idx + 1}`,
          tag: idx === 0 ? 'MUST_MEMORIZE' : 'EXAM_IMPORTANT',
          accent: idx % 2 === 0 ? 'violet' : 'blue',
          title: { roman: m.stem.slice(0, 65), en: m.stem.slice(0, 65) },
          detail: {
            roman: cleanPlain(m.urdu_answer) || cleanPlain(m.explanation) || `Correct Answer: ${m.correct}`,
            en: cleanPlain(m.explanation) || `Correct Answer: ${m.correct}`,
          },
        })),
      },
    });
  }

  conceptChunks.slice(0, 4).forEach((chunk, cIdx) => {
    const first = chunk[0];
    const mcqMatch = mcqs[cIdx + 1];
    const diagram = extractMermaid(first.correct) || (chunk[1] ? extractMermaid(chunk[1].correct) : null);

    const ans0 = toBilingualAnswer(first.correct, first.urdu_answer);
    objectives.push({ roman: first.stem.slice(0, 95), en: first.stem.slice(0, 95) });
    takeaways.push(ans0);

    revisionItems.push({
      category: first.type === 'short' ? 'MUST_MEMORIZE' : 'EXAM_IMPORTANT',
      title: { roman: first.stem.slice(0, 80), en: first.stem.slice(0, 80) },
      detail: ans0,
    });

    let segTask: LessonSegment['task'] = undefined;
    if (mcqMatch && mcqMatch.options) {
      try {
        const opts = JSON.parse(mcqMatch.options) as Record<string, string>;
        const correctId = (mcqMatch.correct || 'a').toLowerCase();
        const codeMatch = mcqMatch.stem.match(/```[\w]*\n([\s\S]*?)```/);
        const looksLikeCode =
          Boolean(codeMatch) ||
          /cout\s*<<|printf\s*\(|#include|int\s+main\s*\(|output of the following/i.test(mcqMatch.stem);

        if (looksLikeCode) {
          const codeBody = codeMatch ? codeMatch[1].trim() : mcqMatch.stem;
          const promptOnly = codeMatch
            ? mcqMatch.stem.replace(/```[\w]*\n[\s\S]*?```/, '').trim() || 'Predict the output of the code below:'
            : 'Predict the output / result for this programming snippet:';
          segTask = {
            kind: 'predict-output',
            prompt: { roman: promptOnly, en: promptOnly },
            code: codeBody,
            options: Object.entries(opts).map(([k, v]) => ({ id: k.toLowerCase(), text: { roman: v, en: v } })),
            correctId,
            reactionRight: {
              roman: `Bilkul sahi output predict kiya! ${cleanPlain(mcqMatch.explanation)}`,
              en: `Exact output prediction! ${cleanPlain(mcqMatch.explanation)}`,
            },
            reactionWrong: {
              roman: `Ghalat! Sahi output "${correctId.toUpperCase()}" hai. ${cleanPlain(mcqMatch.explanation)}`,
              en: `Incorrect! The right output is "${correctId.toUpperCase()}". ${cleanPlain(mcqMatch.explanation)}`,
            },
            simpleReexplanation: mcqMatch.urdu_answer
              ? { roman: mcqMatch.urdu_answer, en: cleanPlain(mcqMatch.explanation) || 'Trace line by line from top to bottom.' }
              : undefined,
            xp: 30,
          };
        } else {
          segTask = {
            kind: 'guess',
            prompt: { roman: `Quick Check: ${mcqMatch.stem}`, en: `Quick Check: ${mcqMatch.stem}` },
            options: Object.entries(opts).map(([k, v]) => ({ id: k.toLowerCase(), text: { roman: v, en: v } })),
            correctId,
            reactionRight: {
              roman: `Bilkul durust! ${cleanPlain(mcqMatch.explanation)}`,
              en: `Correct! ${cleanPlain(mcqMatch.explanation)}`,
            },
            reactionWrong: {
              roman: `Ghalat! Sahi jawab "${correctId.toUpperCase()}" hai. ${cleanPlain(mcqMatch.explanation)}`,
              en: `Incorrect! The right answer is "${correctId.toUpperCase()}". ${cleanPlain(mcqMatch.explanation)}`,
            },
            simpleReexplanation: mcqMatch.urdu_answer
              ? { roman: mcqMatch.urdu_answer, en: cleanPlain(mcqMatch.explanation) || 'Review this concept card above.' }
              : undefined,
            xp: 25,
          };
        }
      } catch {
        segTask = undefined;
      }
    } else {
      const challengeQ = chunk[chunk.length - 1];
      const challengeAns = toBilingualAnswer(challengeQ.correct, challengeQ.urdu_answer);
      segTask = {
        kind: 'reveal-check',
        prompt: {
          roman: `Class Check (${challengeQ.marks ?? 3} Marks): ${challengeQ.stem}`,
          en: `Class Check (${challengeQ.marks ?? 3} Marks): ${challengeQ.stem}`,
        },
        hint: {
          roman: cleanPlain(challengeQ.explanation) || 'Upar diye gaye concept cards par ek nazar daalein.',
          en: cleanPlain(challengeQ.explanation) || 'Look at the key concept cards above for clues.',
        },
        answer: challengeAns,
        xp: 25,
      };
    }

    const segVisual: LessonSegment['visual'] = diagram
      ? {
          kind: 'mermaid',
          caption: { roman: 'Visual Diagram', en: 'Visual Diagram' },
          chart: diagram,
        }
      : {
          kind: 'cards',
          caption: { roman: 'Topic Breakdown (Tap kar ke padhein)', en: 'Topic Breakdown (Tap each card)' },
          items: chunk.map((item, k) => ({
            badge: `0${k + 1}`,
            tag: item.type === 'short' ? 'MUST_MEMORIZE' : 'MUST_UNDERSTAND',
            accent: k === 0 ? 'blue' : 'emerald',
            title: { roman: item.stem.slice(0, 75), en: item.stem.slice(0, 75) },
            detail: toBilingualAnswer(item.correct, item.urdu_answer),
          })),
        };

    segments.push({
      id: `lec-${lectureNumber}-part-${cIdx + 1}`,
      minutes: 6,
      tag: { roman: `${cIdx + 2}. Topic ${cIdx + 1}`, en: `${cIdx + 2}. Topic ${cIdx + 1}` },
      title: {
        roman: first.stem.length > 70 ? `${first.stem.slice(0, 67)}...` : first.stem,
        en: first.stem.length > 70 ? `${first.stem.slice(0, 67)}...` : first.stem,
      },
      teacherTalk: chunk.map((q) => toBilingualAnswer(q.correct, q.urdu_answer)),
      visual: segVisual,
      task: segTask,
    });
  });

  // Ensure non-empty objectives/takeaways/revisionItems
  if (objectives.length === 0) {
    objectives.push({
      roman: `${lectureTitle} ke bunyadi concepts aur exam MCQs samajhna.`,
      en: `Master the core concepts and exam questions of ${lectureTitle}.`,
    });
  }
  if (takeaways.length === 0) {
    takeaways.push({
      roman: `${lectureTitle} ka khulasa aur aham definitions yaad rakhna.`,
      en: `Key definitions and exam takeaways for ${lectureTitle}.`,
    });
  }
  if (revisionItems.length === 0 && mcqs.length > 0) {
    mcqs.slice(0, 4).forEach((m, i) => {
      revisionItems.push({
        category: i === 0 ? 'MUST_MEMORIZE' : 'EXAM_IMPORTANT',
        title: { roman: m.stem.slice(0, 80), en: m.stem.slice(0, 80) },
        detail: {
          roman: cleanPlain(m.urdu_answer) || cleanPlain(m.explanation) || `Answer: ${m.correct}`,
          en: cleanPlain(m.explanation) || `Answer: ${m.correct}`,
        },
      });
    });
  }

  // 3. Build Final Assessment Quiz from real MCQs
  const finalQuiz: FinalQuizQuestion[] = mcqs.slice(0, 5).map((m, idx) => {
    let parsed: Record<string, string> = {};
    try {
      parsed = m.options ? JSON.parse(m.options) : {};
    } catch {
      parsed = {};
    }
    const targetSeg = segments[Math.min(idx, segments.length - 1)]?.id ?? segments[0].id;
    return {
      id: `db-fq-${m.id}`,
      segmentId: targetSeg,
      topicTag: { roman: `Topic ${Math.min(idx + 1, segments.length)}`, en: `Topic ${Math.min(idx + 1, segments.length)}` },
      prompt: { roman: m.stem, en: m.stem },
      options: Object.entries(parsed).map(([k, v]) => ({
        id: k.toLowerCase(),
        text: { roman: v, en: v },
      })),
      correctId: (m.correct || 'a').toLowerCase(),
      explanation: {
        roman: cleanPlain(m.urdu_answer) || cleanPlain(m.explanation) || 'Check the concept summary above.',
        en: cleanPlain(m.explanation) || 'Review the corresponding lecture segment.',
      },
    };
  });

  const totalMinutes = Math.min(40, Math.max(30, segments.reduce((s, x) => s + x.minutes, 0) + 4));

  return {
    subjectSlug,
    lectureNumber,
    durationMinutes: totalMinutes,
    source: 'assembled',
    title: { roman: lectureTitle, en: lectureTitle },
    subtitle: {
      roman: `${totalMinutes}-Minute Interactive Class (${subjectCode} Lecture ${lectureNumber} Data se Tayar)`,
      en: `${totalMinutes}-Minute Interactive Class (Built from ${subjectCode} Lecture ${lectureNumber} Course Bank)`,
    },
    teacherIntro: {
      roman: `Assalam-o-Alaikum! Aaj hum ${subjectCode} Lecture ${lectureNumber} ("${lectureTitle}") ko interactive tareeqay se parheinge — har step par concepts, visuals aur quick checks shamil hain.`,
      en: `Welcome! Let's study ${subjectCode} Lecture ${lectureNumber} ("${lectureTitle}") interactively — combining clear explanations, visual breakdowns, and quick comprehension checks.`,
    },
    objectives,
    takeaways: takeaways.slice(0, 4),
    revisionItems,
    segments,
    finalQuiz,
  };
}
