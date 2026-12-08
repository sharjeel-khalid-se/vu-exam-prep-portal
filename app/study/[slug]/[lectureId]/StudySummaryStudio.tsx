'use client';

import Link from 'next/link';
import confetti from 'canvas-confetti';
import {
  AlertCircle, Award, BookOpen, CheckCircle2, FileText, Trophy, XCircle
} from 'lucide-react';
import MathText from '@/app/MathText';
import type { BilingualText, InteractiveLesson, LessonLang } from '@/lib/lessons/types';
import { CategoryBadge } from './StudyVisuals';

function tx(b: BilingualText, lang: LessonLang): string {
  return lang === 'roman' ? b.roman : b.en;
}

interface StudySummaryStudioProps {
  lesson: InteractiveLesson;
  lang: LessonLang;
  subjectSlug: string;
  lectureNumber: number;
  xp: number;
  completedTasks: Set<string>;
  finalQuizAnswers: Record<string, string>;
  onSelectQuizAnswer: (fqId: string, optId: string, isCorrect: boolean, isNew: boolean) => void;
  onJumpToSegment: (idx: number) => void;
  onBackToClass: () => void;
}

export function StudySummaryStudio({
  lesson,
  lang,
  subjectSlug,
  lectureNumber,
  xp,
  completedTasks,
  finalQuizAnswers,
  onSelectQuizAnswer,
  onJumpToSegment,
  onBackToClass,
}: StudySummaryStudioProps) {
  const segments = lesson.segments;
  const totalTasksCount = segments.filter((s) => Boolean(s.task)).length;
  const finalQuizTotal = lesson.finalQuiz.length;
  const finalQuizAnswered = Object.keys(finalQuizAnswers).length;
  const finalQuizCorrect = lesson.finalQuiz.filter(
    (fq) => finalQuizAnswers[fq.id] === fq.correctId
  ).length;
  const finalQuizWrong = finalQuizAnswered - finalQuizCorrect;
  const scorePct = finalQuizTotal > 0 ? Math.round((finalQuizCorrect / finalQuizTotal) * 100) : 100;

  const understoodTopics = lesson.finalQuiz.filter((fq) => finalQuizAnswers[fq.id] === fq.correctId);
  const missedTopics = lesson.finalQuiz.filter(
    (fq) => finalQuizAnswers[fq.id] && finalQuizAnswers[fq.id] !== fq.correctId
  );

  return (
    <div className="rounded-3xl border border-emerald-200 bg-white p-5 sm:p-8 shadow-xs space-y-8">
      {/* Header Scoreboard */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">
              {lang === 'roman' ? 'Final Revision & Assessment Studio' : 'Final Revision & Assessment Studio'}
            </h2>
            <p className="text-xs text-slate-500">
              {lang === 'roman'
                ? `Class Activities: ${completedTasks.size}/${totalTasksCount} • Final Quiz: ${finalQuizCorrect}/${finalQuizTotal} • ${xp} XP`
                : `Class Activities: ${completedTasks.size}/${totalTasksCount} • Final Quiz: ${finalQuizCorrect}/${finalQuizTotal} • ${xp} XP`}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onBackToClass}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer self-start sm:self-center"
        >
          {lang === 'roman' ? 'Topics Par Wapas Jayein' : 'Back to Topics'}
        </button>
      </div>

      {/* 1. QUICK REVISION */}
      <div className="space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
          {lang === 'roman' ? '1. Quick Revision (Pooray Lecture ka Khulasa)' : '1. Quick Revision Summary'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {lesson.takeaways.map((tk, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 text-xs sm:text-sm font-medium text-slate-800 flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{tx(tk, lang)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. CATEGORIZED REVISION MATRIX */}
      <div className="space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
          {lang === 'roman'
            ? '2. Must Memorize, Must Understand & Exam Important Matrix'
            : '2. Categorized Revision Matrix'}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {lesson.revisionItems.map((rev, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 space-y-2"
            >
              <CategoryBadge category={rev.category} />
              <div className="text-sm font-extrabold text-slate-900">{tx(rev.title, lang)}</div>
              <p className="text-xs text-slate-700 leading-relaxed">{tx(rev.detail, lang)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. FINAL ASSESSMENT QUIZ */}
      {finalQuizTotal > 0 && (
        <div className="space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
            {lang === 'roman'
              ? `3. Final Interactive Assessment (${finalQuizAnswered}/${finalQuizTotal} Attempted)`
              : `3. Final Interactive Assessment (${finalQuizAnswered}/${finalQuizTotal} Attempted)`}
          </div>
          <div className="space-y-3">
            {lesson.finalQuiz.map((fq, qIdx) => {
              const userPick = finalQuizAnswers[fq.id];
              const isRight = userPick === fq.correctId;
              return (
                <div
                  key={fq.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-violet-700 bg-violet-50 px-2 py-0.5 rounded">
                      Q{qIdx + 1} &bull; {tx(fq.topicTag, lang)}
                    </span>
                    {userPick && (
                      <span className={`text-xs font-bold ${isRight ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isRight ? 'Correct' : 'Needs Revision'}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-slate-900">
                    <MathText text={tx(fq.prompt, lang)} />
                  </div>
                  <div className="space-y-1.5">
                    {fq.options.map((opt) => {
                      const picked = userPick === opt.id;
                      const correct = fq.correctId === opt.id;
                      let cls = 'bg-slate-50 border-slate-200 hover:border-violet-400 text-slate-800';
                      if (userPick) {
                        if (correct) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                        else if (picked) cls = 'bg-rose-50 border-rose-400 text-rose-950';
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            const isNew = !finalQuizAnswers[fq.id];
                            onSelectQuizAnswer(fq.id, opt.id, opt.id === fq.correctId, isNew);
                            if (isNew && finalQuizAnswered + 1 === finalQuizTotal) {
                              try {
                                confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
                              } catch {
                                // ignore
                              }
                            }
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                        >
                          <span>{tx(opt.text, lang)}</span>
                          {userPick && correct && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {userPick && picked && !correct && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {userPick && (
                    <div className="rounded-xl bg-blue-50 border border-blue-200 p-2.5 text-xs text-blue-950">
                      {tx(fq.explanation, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. PERFORMANCE REPORT */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-black text-slate-900">
          <Award className="w-5 h-5 text-violet-700" />
          <span>{lang === 'roman' ? '4. Performance Report & Recommendations' : '4. Performance Report & Recommendations'}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <div className="text-[11px] font-bold text-slate-500">Total Questions</div>
            <div className="text-xl font-black text-slate-900">{finalQuizTotal}</div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <div className="text-[11px] font-bold text-slate-500">Correct Answers</div>
            <div className="text-xl font-black text-emerald-700">{finalQuizCorrect}</div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <div className="text-[11px] font-bold text-slate-500">Incorrect</div>
            <div className="text-xl font-black text-rose-600">{finalQuizWrong}</div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <div className="text-[11px] font-bold text-slate-500">Score</div>
            <div className="text-xl font-black text-violet-700">{scorePct}%</div>
          </div>
        </div>

        {understoodTopics.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-xs font-extrabold text-emerald-800">
              {lang === 'roman' ? 'Topics Understood Well:' : 'Topics Understood Well:'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {understoodTopics.map((fq) => (
                <span
                  key={fq.id}
                  className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-[11px] font-bold"
                >
                  {tx(fq.topicTag, lang)}
                </span>
              ))}
            </div>
          </div>
        )}

        {missedTopics.length > 0 ? (
          <div className="space-y-2">
            <div className="text-xs font-extrabold text-rose-800 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              <span>
                {lang === 'roman'
                  ? 'Topics Requiring Revision (Click kar ke seedha revise karein):'
                  : 'Topics Requiring Revision (Click to revisit):'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {missedTopics.map((fq) => {
                const targetIndex = Math.max(0, segments.findIndex((s) => s.id === fq.segmentId));
                return (
                  <button
                    key={fq.id}
                    type="button"
                    onClick={() => onJumpToSegment(targetIndex)}
                    className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-900 text-xs font-bold cursor-pointer"
                  >
                    {lang === 'roman' ? 'Revise: ' : 'Revisit: '}
                    {tx(fq.topicTag, lang)}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          finalQuizAnswered === finalQuizTotal &&
          finalQuizTotal > 0 && (
            <div className="text-xs font-bold text-emerald-800">
              {lang === 'roman'
                ? 'Shabash! Final assessment mein 100% score raha — ab aap full past-paper practice start kar sakte hain!'
                : 'Outstanding! 100% score on the assessment — ready for full past-paper practice!'}
            </div>
          )
        )}
      </div>

      <div className="flex flex-wrap gap-3 pt-1">
        <Link
          href={`/quiz/${subjectSlug}/${lectureNumber}?type=mcq`}
          className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
        >
          <FileText className="w-4 h-4" />
          <span>{lang === 'roman' ? 'Full Past-Paper MCQs Quiz Karein' : 'Open Full Lecture MCQs Quiz'}</span>
        </Link>
        <Link
          href={`/review/${subjectSlug}/${lectureNumber}`}
          className="px-5 py-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold inline-flex items-center gap-2 transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>{lang === 'roman' ? 'Short & Long Q&A Review' : 'Open Q&A Review'}</span>
        </Link>
      </div>
    </div>
  );
}
