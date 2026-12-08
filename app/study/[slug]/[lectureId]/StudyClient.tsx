'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Flame,
  GraduationCap, HelpCircle, Languages, Lightbulb, Pause, Play,
  Sparkles, Target, Trophy, XCircle, Eye, FileText, Edit3
} from 'lucide-react';
import MermaidDiagram from '@/app/MermaidDiagram';
import type {
  InteractiveLesson, LessonLang, LessonTask, LessonVisual, BilingualText
} from '@/lib/lessons/types';
import {
  WearOutCurveWidget,
  BalancingActWidget,
  DiminishingReturnsWidget,
} from './StudyWidgets';

interface StudyClientProps {
  subjectCode: string;
  subjectName: string;
  subjectSlug: string;
  lectureNumber: number;
  lectureTitle: string;
  lesson: InteractiveLesson | null;
}

function tx(b: BilingualText, lang: LessonLang): string {
  return lang === 'roman' ? b.roman : b.en;
}

function fireConfetti() {
  try {
    confetti({
      particleCount: 55,
      spread: 60,
      origin: { y: 0.7 },
    });
  } catch {
    // ignore in non-browser/test environments
  }
}

/* ── Visual Renderer ─────────────────────────────────────────── */
function LessonVisualBlock({ visual, lang }: { visual: LessonVisual; lang: LessonLang }) {
  const [openCards, setOpenCards] = useState<Set<number>>(new Set([0]));

  if (visual.kind === 'mermaid') {
    return (
      <div className="space-y-1.5">
        <div className="text-xs font-bold text-slate-600">{tx(visual.caption, lang)}</div>
        <MermaidDiagram chart={visual.chart} />
      </div>
    );
  }

  if (visual.kind === 'cards') {
    const toggle = (idx: number) => {
      setOpenCards((prev) => {
        const next = new Set(prev);
        if (next.has(idx)) next.delete(idx);
        else next.add(idx);
        return next;
      });
    };
    const accentMap: Record<string, string> = {
      violet: 'border-violet-200 bg-violet-50/70 text-violet-950',
      blue: 'border-blue-200 bg-blue-50/70 text-blue-950',
      emerald: 'border-emerald-200 bg-emerald-50/70 text-emerald-950',
      amber: 'border-amber-200 bg-amber-50/70 text-amber-950',
      rose: 'border-rose-200 bg-rose-50/70 text-rose-950',
    };
    return (
      <div className="space-y-2.5">
        <div className="text-xs font-bold text-slate-600">{tx(visual.caption, lang)}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visual.items.map((item, idx) => {
            const isOpen = openCards.has(idx);
            const cls = accentMap[item.accent ?? 'violet'];
            return (
              <motion.button
                key={item.badge}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggle(idx)}
                className={`text-left rounded-2xl border p-4 transition-all cursor-pointer shadow-xs ${cls}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-white/80 border border-black/10">
                      {item.badge}
                    </span>
                    <span className="text-sm font-extrabold">{tx(item.title, lang)}</span>
                  </div>
                  <span className="text-[11px] font-bold opacity-70">
                    {isOpen ? (lang === 'roman' ? 'Band karein' : 'Hide') : (lang === 'roman' ? 'Kholein' : 'Tap')}
                  </span>
                </div>
                {isOpen && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-2.5 text-xs sm:text-sm leading-relaxed opacity-90"
                  >
                    {tx(item.detail, lang)}
                  </motion.p>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }

  if (visual.kind === 'comparison') {
    return (
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full text-xs sm:text-sm text-left">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="py-2.5 px-3.5 font-bold">{lang === 'roman' ? 'Topic' : 'Point'}</th>
              <th className="py-2.5 px-3.5 font-bold text-rose-200">{tx(visual.leftTitle, lang)}</th>
              <th className="py-2.5 px-3.5 font-bold text-emerald-200">{tx(visual.rightTitle, lang)}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visual.rows.map((row, idx) => (
              <tr key={idx} className="even:bg-slate-50/60">
                <td className="py-2.5 px-3.5 font-bold text-slate-900">{tx(row.label, lang)}</td>
                <td className="py-2.5 px-3.5 text-slate-600">{tx(row.left, lang)}</td>
                <td className="py-2.5 px-3.5 text-emerald-900 font-semibold">{tx(row.right, lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <div className="text-xs font-bold text-slate-600">{tx(visual.caption, lang)}</div>
      {visual.widgetId === 'wear-out-curve' && <WearOutCurveWidget lang={lang} />}
      {visual.widgetId === 'balancing-act' && <BalancingActWidget lang={lang} />}
      {visual.widgetId === 'diminishing-returns' && <DiminishingReturnsWidget lang={lang} />}
    </div>
  );
}

/* ── Interactive Classroom Task ──────────────────────────────── */
function LessonTaskBlock({
  task,
  lang,
  completed,
  onComplete,
}: {
  task: LessonTask;
  lang: LessonLang;
  completed: boolean;
  onComplete: (xp: number) => void;
}) {
  const [selectedGuess, setSelectedGuess] = useState<string | null>(null);
  const [classifyPick, setClassifyPick] = useState<Record<string, 'A' | 'B'>>({});
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);

  if (task.kind === 'guess') {
    const isRight = selectedGuess === task.correctId;
    return (
      <div className="rounded-2xl border-2 border-violet-200 bg-violet-50/60 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-violet-800 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-violet-600" />
            <span>{lang === 'roman' ? 'Class Activity' : 'Class Activity'}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <p className="text-sm font-bold text-slate-900">{tx(task.prompt, lang)}</p>

        <div className="space-y-2">
          {task.options.map((opt) => {
            const picked = selectedGuess === opt.id;
            const correct = opt.id === task.correctId;
            let cls = 'bg-white border-slate-200 hover:border-violet-400 text-slate-800';
            if (selectedGuess) {
              if (correct) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
              else if (picked) cls = 'bg-rose-50 border-rose-400 text-rose-950';
            }
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSelectedGuess(opt.id);
                  if (opt.id === task.correctId && !completed) {
                    fireConfetti();
                    onComplete(task.xp);
                  }
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 transition-all cursor-pointer ${cls}`}
              >
                <span>{tx(opt.text, lang)}</span>
                {selectedGuess && correct && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                {selectedGuess && picked && !correct && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {selectedGuess && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-xl p-3 text-xs font-semibold border ${
              isRight
                ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950'
                : 'bg-amber-100/80 border-amber-300 text-amber-950'
            }`}
          >
            {isRight ? tx(task.reactionRight, lang) : tx(task.reactionWrong, lang)}
          </motion.div>
        )}
      </div>
    );
  }

  if (task.kind === 'classify') {
    const allCorrect = task.items.every((item) => classifyPick[item.id] === item.answer);
    const handlePick = (id: string, ans: 'A' | 'B') => {
      const next = { ...classifyPick, [id]: ans };
      setClassifyPick(next);
      const doneNow = task.items.every((item) => next[item.id] === item.answer);
      if (doneNow && !completed) {
        fireConfetti();
        onComplete(task.xp);
      }
    };
    return (
      <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/50 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-800 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>{lang === 'roman' ? 'Sort & Classify Task' : 'Sort & Classify Task'}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <p className="text-sm font-bold text-slate-900">{tx(task.prompt, lang)}</p>

        <div className="space-y-2">
          {task.items.map((item) => {
            const pick = classifyPick[item.id];
            const right = pick === item.answer;
            return (
              <div
                key={item.id}
                className="rounded-xl bg-white border border-slate-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              >
                <span className="text-xs sm:text-sm font-medium text-slate-800">
                  {tx(item.text, lang)}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {(['A', 'B'] as const).map((cat) => {
                    const label = cat === 'A' ? tx(task.categoryA, lang) : tx(task.categoryB, lang);
                    const isPicked = pick === cat;
                    let btnCls = 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200';
                    if (isPicked) {
                      btnCls = right
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-rose-600 text-white border-rose-600';
                    }
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handlePick(item.id, cat)}
                        className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${btnCls}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {allCorrect && (
          <div className="rounded-xl bg-emerald-100 border border-emerald-300 p-2.5 text-xs font-bold text-emerald-900 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {lang === 'roman'
                ? 'Zabardast! Saaray points bilkul sahi classify kiye!'
                : 'Awesome! All traits classified accurately!'}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
          <Lightbulb className="w-4 h-4 text-emerald-600" />
          <span>{lang === 'roman' ? 'Think & Reveal Challenge' : 'Think & Reveal Challenge'}</span>
        </span>
        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
          +{task.xp} XP
        </span>
      </div>

      <p className="text-sm font-bold text-slate-900">{tx(task.prompt, lang)}</p>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          className="px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold cursor-pointer"
        >
          {showHint ? (lang === 'roman' ? 'Hint Chhupayein' : 'Hide Hint') : (lang === 'roman' ? 'Hint Dekhein' : 'Show Hint')}
        </button>
        <button
          type="button"
          onClick={() => {
            setRevealed(true);
            if (!completed) {
              fireConfetti();
              onComplete(task.xp);
            }
          }}
          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{lang === 'roman' ? 'Teacher Answer Dekhein' : 'Reveal Teacher Answer'}</span>
        </button>
      </div>

      {showHint && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 font-medium">
          {tx(task.hint, lang)}
        </div>
      )}

      {revealed && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl bg-white border border-emerald-300 p-3.5 text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed"
        >
          {tx(task.answer, lang)}
        </motion.div>
      )}
    </div>
  );
}

/* ── Main Interactive Classroom Component ────────────────────── */
export default function StudyClient({
  subjectCode,
  subjectName,
  subjectSlug,
  lectureNumber,
  lectureTitle,
  lesson,
}: StudyClientProps) {
  const [lang, setLang] = useState<LessonLang>('roman');
  const [stepIdx, setStepIdx] = useState(0);
  const [xp, setXp] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [showSummary, setShowSummary] = useState(false);

  // 35-min class pacing stopwatch
  const totalClassSeconds = (lesson?.durationMinutes ?? 35) * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalClassSeconds);
  const [timerRunning, setTimerRunning] = useState(true);

  useEffect(() => {
    if (!lesson || !timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [lesson, timerRunning]);

  if (!lesson) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 space-y-6">
        <Link
          href={`/subjects/${subjectSlug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {subjectCode}</span>
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-5 text-center">
          <div className="w-14 h-14 rounded-2xl bg-violet-50 border border-violet-200 text-violet-700 flex items-center justify-center mx-auto">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div className="space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-wider text-violet-700 bg-violet-50 px-3 py-1 rounded-full border border-violet-200">
              {subjectCode} &bull; Lecture {lectureNumber}
            </span>
            <h1 className="text-2xl font-black text-slate-900">{lectureTitle}</h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Is lecture ki 35-minute interactive class (Roman Urdu + English, visuals, aur fun tasks) abhi ready nahi hui. Jab aap is lecture ke handouts/notes paste karenge, hum yahan interactive class add kar denge!
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href={`/review/${subjectSlug}/${lectureNumber}`}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Q&amp;A Review</span>
            </Link>
            <Link
              href={`/quiz/${subjectSlug}/${lectureNumber}?type=mcq`}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4" />
              <span>MCQs Quiz</span>
            </Link>
            <Link
              href={`/quiz/${subjectSlug}/${lectureNumber}?type=short`}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Edit3 className="w-4 h-4" />
              <span>Short / Long Practice</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const segments = lesson.segments;
  const seg = segments[stepIdx];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const completedRatio = Math.round(((stepIdx + 1) / segments.length) * 100);

  const handleTaskComplete = (segId: string, earnedXp: number) => {
    if (completedTasks.has(segId)) return;
    setCompletedTasks((prev) => new Set(prev).add(segId));
    setXp((x) => x + earnedXp);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* ── Top Classroom Control Bar ── */}
      <div className="sticky top-2 z-20 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/subjects/${subjectSlug}`}
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 shrink-0"
            title={`Back to ${subjectCode}`}
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="min-w-0">
            <div className="text-[11px] font-extrabold text-violet-700 uppercase tracking-wider truncate">
              {subjectCode} &bull; Lecture {lectureNumber} &bull; {lesson.durationMinutes} Min Class
            </div>
            <h1 className="text-sm sm:text-base font-black text-slate-900 truncate">
              {tx(lesson.title, lang)}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Language Toggle */}
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'roman' ? 'en' : 'roman'))}
            className="px-3 py-1.5 rounded-xl border border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900 text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-violet-700" />
            <span>{lang === 'roman' ? 'Roman Urdu (Switch to English)' : 'English (Switch to Roman Urdu)'}</span>
          </button>

          {/* 35-Min Pacing Timer */}
          <button
            type="button"
            onClick={() => setTimerRunning((r) => !r)}
            className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            title="Toggle pacing timer"
          >
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span className="tabular-nums">
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
            {timerRunning ? <Pause className="w-3 h-3 text-slate-500" /> : <Play className="w-3 h-3 text-emerald-600" />}
          </button>

          {/* XP Badge */}
          <div className="px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold inline-flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-600" />
            <span>{xp} XP</span>
          </div>
        </div>
      </div>

      {/* ── Welcome Banner on Step 1 ── */}
      {stepIdx === 0 && !showSummary && (
        <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-violet-50 via-indigo-50 to-blue-50 p-4 sm:p-5 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-violet-700 text-white flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed">
            <div className="font-extrabold text-violet-950">
              {lang === 'roman' ? 'Teacher Note — Class Shuru!' : `Instructor Note — ${subjectName}`}
            </div>
            <p>{tx(lesson.teacherIntro, lang)}</p>
          </div>
        </div>
      )}

      {/* ── Step Progress Bar & Navigation Pills ── */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs font-bold text-slate-600">
          <span>
            {lang === 'roman'
              ? `Hissa ${stepIdx + 1} / ${segments.length} (${seg.minutes} min)`
              : `Segment ${stepIdx + 1} of ${segments.length} (~${seg.minutes} min)`}
          </span>
          <span>{completedRatio}%</span>
        </div>
        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
          <motion.div
            animate={{ width: `${completedRatio}%` }}
            className="h-full bg-gradient-to-r from-violet-600 to-blue-600 rounded-full"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {segments.map((item, i) => {
            const active = !showSummary && i === stepIdx;
            const taskDone = completedTasks.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setShowSummary(false);
                  setStepIdx(i);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : taskDone
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {taskDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                <span>{tx(item.tag, lang)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main Stage: Either Current Segment or Wrap-Up Summary ── */}
      <AnimatePresence mode="wait">
        {showSummary ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-xs space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900">
                    {lang === 'roman' ? 'Class Complete! Mubarak Ho!' : 'Lecture Complete! Well Done!'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {lang === 'roman'
                      ? `Aap ne ${xp} XP earn kiye. Ab quiz mein apni tayari test karein!`
                      : `You earned ${xp} XP. Now lock in what you learned with quick practice!`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSummary(false)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {lang === 'roman' ? 'Slides Par Wapas Jayein' : 'Back to Slides'}
              </button>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {lang === 'roman' ? 'Exam Ke Liye 4 Golden Points' : '4 Key Exam Takeaways'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {lesson.takeaways.map((tk, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs sm:text-sm font-medium text-slate-800 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{tx(tk, lang)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/quiz/${subjectSlug}/${lectureNumber}?type=mcq`}
                className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>{lang === 'roman' ? 'Ab Lecture MCQs Quiz Karein' : 'Start Lecture MCQs Quiz'}</span>
              </Link>
              <Link
                href={`/review/${subjectSlug}/${lectureNumber}`}
                className="px-5 py-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold inline-flex items-center gap-2 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>{lang === 'roman' ? 'Short & Long Q&A Review' : 'Open Q&A Review'}</span>
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`${seg.id}-${lang}`}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.22 }}
            className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs space-y-6"
          >
            {/* Segment Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-0.5 rounded-md">
                  {tx(seg.tag, lang)} &bull; ~{seg.minutes} min
                </span>
                <h2 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
                  {tx(seg.title, lang)}
                </h2>
              </div>
            </div>

            {/* Teacher Dialogue Bubbles */}
            <div className="space-y-3">
              {seg.teacherTalk.map((para, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-sm sm:text-base text-slate-800 leading-relaxed"
                >
                  {tx(para, lang)}
                </div>
              ))}
            </div>

            {/* Classroom Callout */}
            {seg.callout && (
              <div
                className={`rounded-2xl border p-4 text-xs sm:text-sm flex items-start gap-2.5 ${
                  seg.callout.tone === 'pause'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : seg.callout.tone === 'tip'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-blue-50 border-blue-200 text-blue-950'
                }`}
              >
                <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold">{tx(seg.callout.label, lang)}: </span>
                  <span>{tx(seg.callout.body, lang)}</span>
                </div>
              </div>
            )}

            {/* Visual / Simulator */}
            {seg.visual && <LessonVisualBlock visual={seg.visual} lang={lang} />}

            {/* Interactive Classroom Task */}
            {seg.task && (
              <LessonTaskBlock
                key={seg.id}
                task={seg.task}
                lang={lang}
                completed={completedTasks.has(seg.id)}
                onComplete={(earned) => handleTaskComplete(seg.id, earned)}
              />
            )}

            {/* Segment Footer Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'roman' ? 'Pichla Hissa' : 'Previous'}</span>
              </button>

              {stepIdx < segments.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => i + 1)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-violet-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>{lang === 'roman' ? 'Agla Hissa' : 'Next Segment'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    fireConfetti();
                    setShowSummary(true);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trophy className="w-4 h-4" />
                  <span>{lang === 'roman' ? 'Class Finish Karein' : 'Finish Lecture'}</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
