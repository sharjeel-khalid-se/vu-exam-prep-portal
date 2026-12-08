'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Flame,
  GraduationCap, Languages, Lightbulb, Pause, Play,
  Sparkles, Target, Trophy, XCircle, Eye, FileText, RotateCcw,
  AlertCircle, Award, Layers, Terminal
} from 'lucide-react';
import MermaidDiagram from '@/app/MermaidDiagram';
import MathText from '@/app/MathText';
import type {
  InteractiveLesson,
  LessonLang,
  LessonTask,
  LessonVisual,
  BilingualText,
  RevisionCategory,
} from '@/lib/lessons/types';
import {
  WearOutCurveWidget,
  BalancingActWidget,
  DiminishingReturnsWidget,
  ManagerialSkillsWidget,
} from './StudyWidgets';

interface StudyClientProps {
  subjectCode: string;
  subjectName: string;
  subjectSlug: string;
  lectureNumber: number;
  lectureTitle: string;
  lesson: InteractiveLesson;
}

interface PersistedStudyState {
  lang: LessonLang;
  stepIdx: number;
  xp: number;
  completedTasks: string[];
  taskAnswers: Record<string, unknown>;
  finalQuizAnswers: Record<string, string>;
  showSummary: boolean;
  secondsLeft: number;
}

function tx(b: BilingualText, lang: LessonLang): string {
  return lang === 'roman' ? b.roman : b.en;
}

function fireConfetti() {
  try {
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.72 } });
  } catch {
    // ignore non-browser env
  }
}

const TAG_STYLE: Record<RevisionCategory, { label: string; cls: string }> = {
  MUST_MEMORIZE: {
    label: 'MUST MEMORIZE',
    cls: 'bg-rose-100 text-rose-800 border-rose-200',
  },
  MUST_UNDERSTAND: {
    label: 'MUST UNDERSTAND',
    cls: 'bg-blue-100 text-blue-800 border-blue-200',
  },
  EXAM_IMPORTANT: {
    label: 'EXAM IMPORTANT',
    cls: 'bg-amber-100 text-amber-900 border-amber-200',
  },
  EXTRA_KNOWLEDGE: {
    label: 'EXTRA KNOWLEDGE',
    cls: 'bg-slate-100 text-slate-700 border-slate-200',
  },
};

function CategoryBadge({ category }: { category: RevisionCategory }) {
  const cfg = TAG_STYLE[category];
  return (
    <span className={`text-[10px] font-black px-2 py-0.5 rounded-md border uppercase tracking-wider ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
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
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-white/80 border border-black/10">
                        {item.badge}
                      </span>
                      {item.tag && <CategoryBadge category={item.tag} />}
                    </div>
                    <div className="text-sm font-extrabold">{tx(item.title, lang)}</div>
                  </div>
                  <span className="text-[11px] font-bold opacity-70 shrink-0">
                    {isOpen ? (lang === 'roman' ? 'Hide' : 'Hide') : (lang === 'roman' ? 'Kholein' : 'Tap')}
                  </span>
                </div>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2.5 text-xs sm:text-sm leading-relaxed opacity-90"
                  >
                    <MathText text={tx(item.detail, lang)} />
                  </motion.div>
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
      {visual.widgetId === 'managerial-skills' && <ManagerialSkillsWidget lang={lang} />}
    </div>
  );
}

/* ── Interactive Classroom Task (Stateless via parent persistence) ── */
function LessonTaskBlock({
  task,
  lang,
  savedValue,
  completed,
  onSaveValue,
  onComplete,
}: {
  task: LessonTask;
  lang: LessonLang;
  savedValue: unknown;
  completed: boolean;
  onSaveValue: (val: unknown) => void;
  onComplete: (xp: number) => void;
}) {
  const [showHint, setShowHint] = useState(false);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  if (task.kind === 'guess') {
    const selectedGuess = typeof savedValue === 'string' ? savedValue : null;
    const isRight = selectedGuess === task.correctId;
    return (
      <div className="rounded-2xl border-2 border-violet-200 bg-violet-50/60 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-violet-800 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-violet-600" />
            <span>{lang === 'roman' ? 'Quick Knowledge Check' : 'Quick Knowledge Check'}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <div className="text-sm font-bold text-slate-900">
          <MathText text={tx(task.prompt, lang)} />
        </div>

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
                  onSaveValue(opt.id);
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
          <div
            className={`rounded-xl p-3 text-xs space-y-1.5 border ${
              isRight
                ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950 font-semibold'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="font-bold">{isRight ? tx(task.reactionRight, lang) : tx(task.reactionWrong, lang)}</div>
            {!isRight && task.simpleReexplanation && (
              <div className="text-slate-800 bg-white/80 rounded-lg p-2 border border-rose-200">
                <strong>{lang === 'roman' ? 'Aasan Alfaaz Mein: ' : 'Simpler Explanation: '}</strong>
                {tx(task.simpleReexplanation, lang)}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (task.kind === 'true-false') {
    const picked = typeof savedValue === 'boolean' ? savedValue : null;
    const isRight = picked === task.correct;
    return (
      <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/50 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>{lang === 'roman' ? 'True / False Challenge' : 'True / False Challenge'}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <p className="text-sm font-bold text-slate-900">{tx(task.prompt, lang)}</p>

        <div className="grid grid-cols-2 gap-3">
          {[true, false].map((val) => {
            const isPicked = picked === val;
            const isCorrectChoice = val === task.correct;
            let cls = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800';
            if (picked !== null) {
              if (isCorrectChoice) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-950';
            }
            return (
              <button
                key={String(val)}
                type="button"
                onClick={() => {
                  onSaveValue(val);
                  if (val === task.correct && !completed) {
                    fireConfetti();
                    onComplete(task.xp);
                  }
                }}
                className={`py-2.5 px-4 rounded-xl border text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${cls}`}
              >
                <span>{val ? 'True (Sahi)' : 'False (Ghalat)'}</span>
                {picked !== null && isCorrectChoice && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                {picked !== null && isPicked && !isCorrectChoice && <XCircle className="w-4 h-4 text-rose-600" />}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div
            className={`rounded-xl p-3 text-xs space-y-1.5 border ${
              isRight
                ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950 font-semibold'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="font-bold">{isRight ? tx(task.reactionRight, lang) : tx(task.reactionWrong, lang)}</div>
            {!isRight && task.simpleReexplanation && (
              <div className="text-slate-800 bg-white/80 rounded-lg p-2 border border-rose-200">
                <strong>{lang === 'roman' ? 'Aasan Alfaaz Mein: ' : 'Simpler Explanation: '}</strong>
                {tx(task.simpleReexplanation, lang)}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (task.kind === 'fill-blank') {
    const pickedWord = typeof savedValue === 'string' ? savedValue : null;
    const isRight = pickedWord === task.correctWord;
    return (
      <div className="rounded-2xl border-2 border-amber-200 bg-amber-50/40 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-amber-700" />
            <span>{lang === 'roman' ? 'Fill in the Blank' : 'Fill in the Blank'}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <p className="text-sm font-bold text-slate-900">
          {tx(task.prompt, lang).replace(
            '______',
            pickedWord ? `[ ${pickedWord} ]` : '______'
          )}
        </p>

        <div className="flex flex-wrap gap-2">
          {task.wordBank.map((word) => {
            const picked = pickedWord === word;
            const correct = word === task.correctWord;
            let cls = 'bg-white border-slate-300 hover:border-amber-500 text-slate-800';
            if (pickedWord) {
              if (correct) cls = 'bg-emerald-600 border-emerald-600 text-white';
              else if (picked) cls = 'bg-rose-600 border-rose-600 text-white';
            }
            return (
              <button
                key={word}
                type="button"
                onClick={() => {
                  onSaveValue(word);
                  if (word === task.correctWord && !completed) {
                    fireConfetti();
                    onComplete(task.xp);
                  }
                }}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer transition-all ${cls}`}
              >
                {word}
              </button>
            );
          })}
        </div>

        {pickedWord && (
          <div
            className={`rounded-xl p-3 text-xs space-y-1.5 border ${
              isRight
                ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950 font-semibold'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="font-bold">{isRight ? tx(task.reactionRight, lang) : tx(task.reactionWrong, lang)}</div>
            {!isRight && task.simpleReexplanation && (
              <div className="text-slate-800 bg-white/80 rounded-lg p-2 border border-rose-200">
                <strong>{lang === 'roman' ? 'Aasan Alfaaz Mein: ' : 'Simpler Explanation: '}</strong>
                {tx(task.simpleReexplanation, lang)}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (task.kind === 'classify') {
    const classifyPick =
      savedValue && typeof savedValue === 'object' ? (savedValue as Record<string, 'A' | 'B'>) : {};
    const allCorrect = task.items.every((item) => classifyPick[item.id] === item.answer);

    const handlePick = (id: string, ans: 'A' | 'B') => {
      const next = { ...classifyPick, [id]: ans };
      onSaveValue(next);
      if (task.items.every((item) => next[item.id] === item.answer) && !completed) {
        fireConfetti();
        onComplete(task.xp);
      }
    };

    return (
      <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/50 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-800 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-blue-600" />
            <span>{lang === 'roman' ? 'Drag & Drop / Tap to Sort' : 'Drag & Drop / Tap to Sort'}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <p className="text-sm font-bold text-slate-900">{tx(task.prompt, lang)}</p>

        {/* Drop Zones for Drag & Drop */}
        <div className="grid grid-cols-2 gap-2.5">
          {(['A', 'B'] as const).map((cat) => (
            <div
              key={cat}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (draggingId) {
                  handlePick(draggingId, cat);
                  setDraggingId(null);
                }
              }}
              className={`rounded-xl border-2 border-dashed p-2.5 text-center text-xs font-extrabold transition-colors ${
                draggingId
                  ? 'border-blue-500 bg-blue-100/70 text-blue-950'
                  : 'border-slate-300 bg-white/80 text-slate-700'
              }`}
            >
              {cat === 'A' ? tx(task.categoryA, lang) : tx(task.categoryB, lang)}
              <div className="text-[10px] font-normal text-slate-500 mt-0.5">
                {lang === 'roman' ? 'Yahan drop karein' : 'Drop zone'}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {task.items.map((item) => {
            const pick = classifyPick[item.id];
            const right = pick === item.answer;
            return (
              <div
                key={item.id}
                draggable
                onDragStart={() => setDraggingId(item.id)}
                onDragEnd={() => setDraggingId(null)}
                className="rounded-xl bg-white border border-slate-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 cursor-grab active:cursor-grabbing"
              >
                <span className="text-xs sm:text-sm font-medium text-slate-800">{tx(item.text, lang)}</span>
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

  if (task.kind === 'match') {
    const matches =
      savedValue && typeof savedValue === 'object' ? (savedValue as Record<string, string>) : {};
    const shuffledRight = [...task.pairs].sort((a, b) => b.id.localeCompare(a.id));

    const allMatched = task.pairs.every((p) => matches[p.id] === p.id);

    const handleRightClick = (rightId: string) => {
      if (!selectedLeft) return;
      const next = { ...matches, [selectedLeft]: rightId };
      onSaveValue(next);
      setSelectedLeft(null);
      if (task.pairs.every((p) => next[p.id] === p.id) && !completed) {
        fireConfetti();
        onComplete(task.xp);
      }
    };

    return (
      <div className="rounded-2xl border-2 border-purple-200 bg-purple-50/40 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-purple-700" />
            <span>{lang === 'roman' ? 'Match the Following' : 'Match the Following'}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <p className="text-sm font-bold text-slate-900">{tx(task.prompt, lang)}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2">
            {task.pairs.map((p, idx) => {
              const matchedId = matches[p.id];
              const isCorrect = matchedId === p.id;
              const isSelected = selectedLeft === p.id;
              let cls = 'bg-white border-slate-200 text-slate-900';
              if (isSelected) cls = 'bg-violet-100 border-violet-600 text-violet-950 ring-2 ring-violet-300';
              else if (isCorrect) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
              else if (matchedId) cls = 'bg-rose-50 border-rose-400 text-rose-950';
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedLeft(p.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                >
                  <span>
                    {idx + 1}. {tx(p.left, lang)}
                  </span>
                  {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                  {matchedId && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            {shuffledRight.map((p) => {
              const matchedByCorrect = matches[p.id] === p.id;
              return (
                <button
                  key={`r-${p.id}`}
                  type="button"
                  onClick={() => handleRightClick(p.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    matchedByCorrect
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold'
                      : selectedLeft
                      ? 'bg-white border-violet-300 hover:bg-violet-50 text-slate-800'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {tx(p.right, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {allMatched && (
          <div className="rounded-xl bg-emerald-100 border border-emerald-300 p-2.5 text-xs font-bold text-emerald-900 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{lang === 'roman' ? 'Kamaal! Saaray pairs sahi match ho gaye!' : 'Great! All terms matched correctly!'}</span>
          </div>
        )}
      </div>
    );
  }

  if (task.kind === 'predict-output') {
    const selected = typeof savedValue === 'string' ? savedValue : null;
    const isRight = selected === task.correctId;
    return (
      <div className="rounded-2xl border-2 border-slate-300 bg-slate-50 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-violet-700" />
            <span>{lang === 'roman' ? 'Predict the Output' : 'Predict the Output'}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <p className="text-sm font-bold text-slate-900">{tx(task.prompt, lang)}</p>

        <pre className="rounded-xl bg-[#0f172a] text-emerald-300 p-3.5 text-xs font-mono overflow-x-auto border border-slate-700 leading-relaxed">
          <code>{task.code}</code>
        </pre>

        <div className="space-y-2">
          {task.options.map((opt) => {
            const picked = selected === opt.id;
            const correct = opt.id === task.correctId;
            let cls = 'bg-white border-slate-200 hover:border-violet-400 text-slate-800';
            if (selected) {
              if (correct) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
              else if (picked) cls = 'bg-rose-50 border-rose-400 text-rose-950';
            }
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  onSaveValue(opt.id);
                  if (opt.id === task.correctId && !completed) {
                    fireConfetti();
                    onComplete(task.xp);
                  }
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono flex items-center justify-between gap-2 transition-all cursor-pointer ${cls}`}
              >
                <span>{tx(opt.text, lang)}</span>
                {selected && correct && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                {selected && picked && !correct && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {selected && (
          <div
            className={`rounded-xl p-3 text-xs space-y-1.5 border ${
              isRight
                ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950 font-semibold'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="font-bold">{isRight ? tx(task.reactionRight, lang) : tx(task.reactionWrong, lang)}</div>
            {!isRight && task.simpleReexplanation && (
              <div className="text-slate-800 bg-white/80 rounded-lg p-2 border border-rose-200">
                <strong>{lang === 'roman' ? 'Step-by-Step Trace: ' : 'Step-by-Step Trace: '}</strong>
                {tx(task.simpleReexplanation, lang)}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  const revealed = savedValue === true;
  return (
    <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
          <Lightbulb className="w-4 h-4 text-emerald-600" />
          <span>{lang === 'roman' ? 'Scenario & Problem Challenge' : 'Scenario & Problem Challenge'}</span>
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
            onSaveValue(true);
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
        <div className="rounded-xl bg-white border border-emerald-300 p-3.5 text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed">
          <MathText text={tx(task.answer, lang)} />
        </div>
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
  const storageKey = `vu_study_v2_${subjectSlug}_${lectureNumber}`;
  const totalClassSeconds = lesson.durationMinutes * 60;

  const [lang, setLang] = useState<LessonLang>('roman');
  const [stepIdx, setStepIdx] = useState(0);
  const [xp, setXp] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [taskAnswers, setTaskAnswers] = useState<Record<string, unknown>>({});
  const [finalQuizAnswers, setFinalQuizAnswers] = useState<Record<string, string>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(totalClassSeconds);
  const [timerRunning, setTimerRunning] = useState(true);
  const [resumedBanner, setResumedBanner] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [stepWarning, setStepWarning] = useState(false);

  // Restore saved progress on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedStudyState>;
          if (parsed.lang === 'roman' || parsed.lang === 'en') setLang(parsed.lang);
          if (typeof parsed.stepIdx === 'number' && parsed.stepIdx >= 0 && parsed.stepIdx < lesson.segments.length) {
            setStepIdx(parsed.stepIdx);
          }
          if (typeof parsed.xp === 'number') setXp(parsed.xp);
          if (Array.isArray(parsed.completedTasks)) setCompletedTasks(new Set(parsed.completedTasks));
          if (parsed.taskAnswers && typeof parsed.taskAnswers === 'object') setTaskAnswers(parsed.taskAnswers);
          if (parsed.finalQuizAnswers && typeof parsed.finalQuizAnswers === 'object') setFinalQuizAnswers(parsed.finalQuizAnswers);
          if (typeof parsed.showSummary === 'boolean') setShowSummary(parsed.showSummary);
          if (typeof parsed.secondsLeft === 'number' && parsed.secondsLeft > 0) setSecondsLeft(parsed.secondsLeft);
          if ((parsed.stepIdx ?? 0) > 0 || (parsed.xp ?? 0) > 0 || parsed.showSummary) {
            setResumedBanner(true);
          }
        }
      } catch {
        // ignore storage errors
      }
      setHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [storageKey, lesson.segments.length]);

  // Persist progress whenever state changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedStudyState = {
        lang,
        stepIdx,
        xp,
        completedTasks: Array.from(completedTasks),
        taskAnswers,
        finalQuizAnswers,
        showSummary,
        secondsLeft,
      };
      localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [hydrated, storageKey, lang, stepIdx, xp, completedTasks, taskAnswers, finalQuizAnswers, showSummary, secondsLeft]);

  // Class pacing countdown timer
  useEffect(() => {
    if (!timerRunning || showSummary) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, showSummary]);

  const segments = lesson.segments;
  const seg = segments[stepIdx] ?? segments[0];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const remainingMinutesEst = segments.slice(stepIdx).reduce((acc, s) => acc + s.minutes, 0);
  const completedRatio = showSummary ? 100 : Math.round(((stepIdx + 1) / segments.length) * 100);

  const totalTasksCount = segments.filter((s) => Boolean(s.task)).length;
  const finalQuizTotal = lesson.finalQuiz.length;
  const finalQuizAnswered = Object.keys(finalQuizAnswers).length;
  const finalQuizCorrect = lesson.finalQuiz.filter((fq) => finalQuizAnswers[fq.id] === fq.correctId).length;
  const missedFinalTopics = lesson.finalQuiz.filter(
    (fq) => finalQuizAnswers[fq.id] && finalQuizAnswers[fq.id] !== fq.correctId
  );

  const handleResetProgress = () => {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
    setStepIdx(0);
    setXp(0);
    setCompletedTasks(new Set());
    setTaskAnswers({});
    setFinalQuizAnswers({});
    setShowSummary(false);
    setSecondsLeft(totalClassSeconds);
    setResumedBanner(false);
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
              {tx(lesson.title, lang) || lectureTitle}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Language Toggle (preserves progress!) */}
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'roman' ? 'en' : 'roman'))}
            className="px-3 py-1.5 rounded-xl border border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900 text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-violet-700" />
            <span>{lang === 'roman' ? 'Roman Urdu -> English' : 'English -> Roman Urdu'}</span>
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

          <button
            type="button"
            onClick={handleResetProgress}
            className="p-1.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
            title={lang === 'roman' ? 'Class dobara shuru karein' : 'Restart class progress'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Resumed Toast */}
      {resumedBanner && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 flex items-center justify-between">
          <span>
            {lang === 'roman'
              ? 'Jahan aap ne chhora tha wahin se class resume ho gayi hai!'
              : 'Resumed right from where you left off!'}
          </span>
          <button
            type="button"
            onClick={() => setResumedBanner(false)}
            className="text-emerald-700 hover:underline cursor-pointer"
          >
            OK
          </button>
        </div>
      )}

      {/* ── Welcome + Objectives on Step 1 ── */}
      {stepIdx === 0 && !showSummary && (
        <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-violet-50 via-indigo-50 to-blue-50 p-4 sm:p-5 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-violet-700 text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed">
              <div className="font-extrabold text-violet-950">
                {lang === 'roman' ? `Teacher Note — ${subjectName}` : `Instructor Note — ${subjectName}`}
              </div>
              <p>{tx(lesson.teacherIntro, lang)}</p>
            </div>
          </div>

          {lesson.objectives.length > 0 && (
            <div className="rounded-xl bg-white/80 border border-indigo-100 p-3.5 space-y-1.5">
              <div className="text-[11px] font-black uppercase tracking-wider text-indigo-800">
                {lang === 'roman' ? 'Aaj ke Learning Objectives (2 min)' : 'Today’s Learning Objectives (2 min)'}
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                {lesson.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{tx(obj, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* ── Progress Indicator & Topic Pills ── */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
          <span>
            {showSummary
              ? lang === 'roman'
                ? 'Final Revision & Assessment'
                : 'Final Revision & Assessment'
              : lang === 'roman'
              ? `Topic ${stepIdx + 1} / ${segments.length} (~${remainingMinutesEst} min baqi)`
              : `Topic ${stepIdx + 1} of ${segments.length} (~${remainingMinutesEst} min left)`}
          </span>
          <span>
            {lang === 'roman'
              ? `Activities: ${completedTasks.size}/${totalTasksCount} • ${completedRatio}%`
              : `Activities: ${completedTasks.size}/${totalTasksCount} • ${completedRatio}%`}
          </span>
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
          <button
            type="button"
            onClick={() => setShowSummary(true)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all inline-flex items-center gap-1.5 cursor-pointer ${
              showSummary
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                : 'bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-50'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>{lang === 'roman' ? 'Final Quiz & Revision' : 'Final Quiz & Revision'}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage (Key NEVER includes lang so state stays 100% preserved!) ── */}
      <AnimatePresence mode="wait">
        {showSummary ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-xs space-y-8"
          >
            {/* Header Scoreboard */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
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
                onClick={() => setShowSummary(false)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {lang === 'roman' ? 'Topics Par Wapas Jayein' : 'Back to Topics'}
              </button>
            </div>

            {/* 1. Categorized Revision Matrix */}
            <div className="space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                {lang === 'roman'
                  ? '1. Important Concepts, Definitions & Exam Matrix'
                  : '1. Categorized Revision & Exam Matrix'}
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

            {/* 2. Final Interactive Assessment Quiz */}
            {finalQuizTotal > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    {lang === 'roman'
                      ? `2. Final Lecture Assessment (${finalQuizAnswered}/${finalQuizTotal} Attempted)`
                      : `2. Final Lecture Assessment (${finalQuizAnswered}/${finalQuizTotal} Attempted)`}
                  </div>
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
                                  const prev = finalQuizAnswers[fq.id];
                                  setFinalQuizAnswers((a) => ({ ...a, [fq.id]: opt.id }));
                                  if (!prev && opt.id === fq.correctId) {
                                    setXp((x) => x + 15);
                                    if (finalQuizAnswered + 1 === finalQuizTotal) fireConfetti();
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

            {/* 3. Performance Breakdown & Weak Areas */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-black text-slate-900">
                <Award className="w-5 h-5 text-violet-700" />
                <span>{lang === 'roman' ? '3. Performance Breakdown & Improvement Areas' : '3. Performance Breakdown & Areas to Improve'}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-white border border-slate-200 p-3">
                  <div className="text-[11px] font-bold text-slate-500">Class Activities</div>
                  <div className="text-xl font-black text-violet-700">
                    {completedTasks.size}/{totalTasksCount}
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3">
                  <div className="text-[11px] font-bold text-slate-500">Final Assessment</div>
                  <div className="text-xl font-black text-emerald-700">
                    {finalQuizCorrect}/{finalQuizTotal}
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3">
                  <div className="text-[11px] font-bold text-slate-500">Total XP Earned</div>
                  <div className="text-xl font-black text-amber-600">{xp} XP</div>
                </div>
              </div>

              {missedFinalTopics.length > 0 ? (
                <div className="space-y-2">
                  <div className="text-xs font-extrabold text-rose-800 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>
                      {lang === 'roman'
                        ? 'In topics ko dobara revise karne ki zaroorat hai:'
                        : 'Areas needing improvement (click to revisit):'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {missedFinalTopics.map((fq) => {
                      const targetIndex = Math.max(0, segments.findIndex((s) => s.id === fq.segmentId));
                      return (
                        <button
                          key={fq.id}
                          type="button"
                          onClick={() => {
                            setShowSummary(false);
                            setStepIdx(targetIndex);
                          }}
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
                finalQuizAnswered === finalQuizTotal && finalQuizTotal > 0 && (
                  <div className="text-xs font-bold text-emerald-800">
                    {lang === 'roman'
                      ? 'Shabash! Final assessment mein aap ka score 100% raha — koi weak topic nahi!'
                      : 'Excellent! 100% accuracy on the final assessment — no weak topics detected!'}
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
          </motion.div>
        ) : (
          <motion.div
            key={seg.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.2 }}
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
                  <MathText text={tx(para, lang)} />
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
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold">{tx(seg.callout.label, lang)}</span>
                    {seg.callout.badge && <CategoryBadge category={seg.callout.badge} />}
                  </div>
                  <div>{tx(seg.callout.body, lang)}</div>
                </div>
              </div>
            )}

            {/* Visual / Simulator */}
            {seg.visual && <LessonVisualBlock visual={seg.visual} lang={lang} />}

            {/* Interactive Classroom Task */}
            {seg.task && (
              <LessonTaskBlock
                key={`task-${seg.id}`}
                task={seg.task}
                lang={lang}
                savedValue={taskAnswers[seg.id]}
                completed={completedTasks.has(seg.id)}
                onSaveValue={(val) => {
                  setStepWarning(false);
                  setTaskAnswers((prev) => ({
                    ...prev,
                    [seg.id]: val,
                  }));
                }}
                onComplete={(earned) => {
                  setStepWarning(false);
                  if (!completedTasks.has(seg.id)) {
                    setCompletedTasks((prev) => new Set(prev).add(seg.id));
                    setXp((x) => x + earned);
                  }
                }}
              />
            )}

            {stepWarning && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-bold text-amber-950 flex flex-wrap items-center justify-between gap-2">
                <span>
                  {lang === 'roman'
                    ? 'Aage barhne se pehle upar wali knowledge check activity zaroor try karein!'
                    : 'Try the quick knowledge check above before moving to the next topic!'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStepWarning(false);
                    if (stepIdx < segments.length - 1) setStepIdx((i) => i + 1);
                    else setShowSummary(true);
                  }}
                  className="text-amber-800 underline hover:text-amber-950 cursor-pointer"
                >
                  {lang === 'roman' ? 'Skip for now' : 'Skip for now'}
                </button>
              </div>
            )}

            {/* Segment Footer Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => {
                  setStepWarning(false);
                  setStepIdx((i) => Math.max(0, i - 1));
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'roman' ? 'Pichla Topic' : 'Previous'}</span>
              </button>

              {stepIdx < segments.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (seg.task && taskAnswers[seg.id] === undefined) {
                      setStepWarning(true);
                      return;
                    }
                    setStepWarning(false);
                    setStepIdx((i) => i + 1);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-violet-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>{lang === 'roman' ? 'Agla Topic' : 'Next Topic'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (seg.task && taskAnswers[seg.id] === undefined) {
                      setStepWarning(true);
                      return;
                    }
                    setStepWarning(false);
                    setShowSummary(true);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trophy className="w-4 h-4" />
                  <span>{lang === 'roman' ? 'Final Revision & Quiz' : 'Final Revision & Quiz'}</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
