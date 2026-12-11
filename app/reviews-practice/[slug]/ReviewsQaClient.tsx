'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, Check, ChevronDown, ChevronUp, Lightbulb,
  MessageSquareText, BookOpen, Play,
} from 'lucide-react';
import MathText from '@/app/MathText';

export interface ReviewQuestionItem {
  id: number;
  exam_term: string;
  term_group: string;
  type: 'mcq' | 'short' | 'long';
  stem: string;
  options: string | null;
  correct: string;
  explanation: string | null;
  urdu_answer: string | null;
  source_refs: string | null;
  marks: number;
}

export default function ReviewsQaClient({
  slug,
  subjectCode,
  subjectName,
  initialTerm,
  questions,
}: {
  slug: string;
  subjectCode: string;
  subjectName: string;
  initialTerm: string;
  questions: ReviewQuestionItem[];
}) {
  const [termFilter, setTermFilter] = useState<'all' | 'midterm' | 'finalterm'>(
    initialTerm === 'midterm' || initialTerm === 'finalterm' ? initialTerm : 'all'
  );
  const [typeFilter, setTypeFilter] = useState<'all' | 'mcq' | 'short' | 'long'>('all');
  const [revealedIds, setRevealedIds] = useState<Set<number>>(new Set());

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (termFilter !== 'all' && q.exam_term !== termFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      return true;
    });
  }, [questions, termFilter, typeFilter]);

  const toggleReveal = (id: number) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const revealAll = () => setRevealedIds(new Set(filtered.map((q) => q.id)));
  const hideAll = () => setRevealedIds(new Set());

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-16">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <Link
              href={`/subjects/${slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{subjectCode} Portal</span>
            </Link>
            <div>
              <div className="text-xs font-bold text-teal-700 uppercase tracking-wider">
                Current Paper Student Reviews &bull; Q&amp;A Study Mode
              </div>
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900">
                {subjectCode} ({subjectName})
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/reviews-practice/${slug}?term=${termFilter}&type=${typeFilter}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Launch Timed Practice</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'midterm', 'finalterm'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTermFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  termFilter === t ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t === 'all' ? 'All Terms' : t === 'midterm' ? 'Mid-Term Reviews' : 'Final-Term Reviews'}
              </button>
            ))}
            <div className="w-px h-5 bg-slate-200 mx-1 hidden sm:block" />
            {(['all', 'mcq', 'short', 'long'] as const).map((tp) => (
              <button
                key={tp}
                type="button"
                onClick={() => setTypeFilter(tp)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  typeFilter === tp ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tp === 'all' ? `All (${filtered.length})` : tp === 'mcq' ? 'MCQs' : tp === 'short' ? 'Short (3m)' : 'Long (5m)'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={revealAll}
              className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold hover:bg-emerald-100 cursor-pointer"
            >
              Reveal All
            </button>
            <button
              type="button"
              onClick={hideAll}
              className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 cursor-pointer"
            >
              Hide All
            </button>
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {filtered.map((q, idx) => {
            const isOpen = revealedIds.has(q.id);
            const opts: Record<string, string> | null = q.options ? JSON.parse(q.options) : null;
            return (
              <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-xs font-extrabold">
                      Q{idx + 1}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold uppercase ${
                      q.type === 'mcq'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : q.type === 'short'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}>
                      {q.type === 'mcq' ? 'MCQ (1m)' : q.type === 'short' ? 'Short (3m)' : 'Long (5m)'}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200 text-[11px] font-semibold">
                      {q.exam_term === 'midterm' ? 'Mid-Term Review' : 'Final-Term Review'}
                    </span>
                  </div>
                  {q.source_refs && (
                    <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                      <MessageSquareText className="w-3.5 h-3.5 text-teal-600" />
                      {q.source_refs}
                    </span>
                  )}
                </div>

                <div className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                  <MathText text={q.stem} as="div" />
                </div>

                {opts && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {Object.entries(opts).map(([k, val]) => {
                      const isRight = isOpen && k.toLowerCase() === q.correct.toLowerCase();
                      return (
                        <div
                          key={k}
                          className={`px-3 py-2 rounded-xl border text-xs sm:text-sm flex items-start gap-2 ${
                            isRight
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <span className="font-extrabold uppercase">{k}.</span>
                          <span className="flex-1"><MathText text={val} /></span>
                          {isRight && <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                        </div>
                      );
                    })}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => toggleReveal(q.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isOpen ? 'Hide Solution' : 'Show Solution & Urdu Explanation'}</span>
                  {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {isOpen && (
                  <div className="space-y-2.5 pt-2 border-t border-slate-100">
                    {q.type !== 'mcq' && (
                      <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 text-xs sm:text-sm text-slate-800 leading-relaxed">
                        <MathText text={q.correct} as="div" />
                      </div>
                    )}
                    {q.explanation && (
                      <div className="rounded-xl bg-blue-50/80 border border-blue-200 p-3 text-xs text-blue-950 flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div><MathText text={q.explanation} /></div>
                      </div>
                    )}
                    {q.urdu_answer && (
                      <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3 text-xs sm:text-sm text-amber-950 text-right leading-relaxed" dir="rtl">
                        {q.urdu_answer}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
