'use client';

import { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowDown, ArrowUp, Bug, CheckCircle2, Eye, Layers,
  Lightbulb, RotateCcw, Sparkles, Target, Terminal, XCircle
} from 'lucide-react';
import MermaidDiagram from '@/app/MermaidDiagram';
import MathText from '@/app/MathText';
import type { BilingualText, LessonLang, LessonTask } from '@/lib/lessons/types';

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

export interface TaskAttemptState {
  value: unknown;
  attempts: number;
  revealed?: boolean;
}

function normalizeAttempt(raw: unknown): TaskAttemptState {
  if (raw && typeof raw === 'object' && 'attempts' in (raw as Record<string, unknown>)) {
    return raw as TaskAttemptState;
  }
  if (raw !== undefined) {
    return { value: raw, attempts: 1, revealed: true };
  }
  return { value: undefined, attempts: 0, revealed: false };
}

export function LessonTaskBlock({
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
  onSaveValue: (val: TaskAttemptState) => void;
  onComplete: (xp: number) => void;
}) {
  const [showHint, setShowHint] = useState(false);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const state = normalizeAttempt(savedValue);

  // Reusable choice-based challenge (guess, find-error, diagram-identify, predict-output)
  if (
    task.kind === 'guess' ||
    task.kind === 'find-error' ||
    task.kind === 'diagram-identify' ||
    task.kind === 'predict-output'
  ) {
    const selected = typeof state.value === 'string' ? state.value : null;
    const isRight = selected === task.correctId;
    const showCorrectAnswer = isRight || Boolean(state.revealed) || state.attempts >= 2;
    const canRetry = Boolean(selected && !isRight && !showCorrectAnswer);

    const badgeMeta = {
      guess: { icon: Target, label: lang === 'roman' ? 'Quick Knowledge Check' : 'Quick Knowledge Check', border: 'border-violet-200 bg-violet-50/60', accent: 'text-violet-800' },
      'find-error': { icon: Bug, label: lang === 'roman' ? 'Find the Error' : 'Spot the Error', border: 'border-rose-200 bg-rose-50/50', accent: 'text-rose-800' },
      'diagram-identify': { icon: Target, label: lang === 'roman' ? 'Identify Diagram Component' : 'Identify Diagram Part', border: 'border-indigo-200 bg-indigo-50/50', accent: 'text-indigo-800' },
      'predict-output': { icon: Terminal, label: lang === 'roman' ? 'Predict the Output' : 'Predict the Output', border: 'border-slate-300 bg-slate-50', accent: 'text-slate-800' },
    }[task.kind];

    const Icon = badgeMeta.icon;

    return (
      <div className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 ${badgeMeta.border}`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 ${badgeMeta.accent}`}>
            <Icon className="w-4 h-4" />
            <span>{badgeMeta.label}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <div className="text-sm font-bold text-slate-900">
          <MathText text={tx(task.prompt, lang)} />
        </div>

        {task.kind === 'predict-output' && (
          <pre className="rounded-xl bg-[#0f172a] text-emerald-300 p-3.5 text-xs font-mono overflow-x-auto border border-slate-700 leading-relaxed">
            <code>{task.code}</code>
          </pre>
        )}

        {task.kind === 'find-error' && (
          <div className={`rounded-xl p-3.5 text-xs sm:text-sm border ${task.isCode ? 'bg-[#0f172a] text-amber-300 font-mono border-slate-700' : 'bg-white text-slate-900 border-rose-200 font-medium'}`}>
            {tx(task.statementOrCode, lang)}
          </div>
        )}

        {task.kind === 'diagram-identify' && <MermaidDiagram chart={task.chart} />}

        <div className="space-y-2">
          {task.options.map((opt) => {
            const picked = selected === opt.id;
            const correct = opt.id === task.correctId;
            let cls = 'bg-white border-slate-200 hover:border-violet-400 text-slate-800';
            if (selected) {
              if (correct && showCorrectAnswer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
              else if (picked && !correct) cls = 'bg-rose-50 border-rose-400 text-rose-950';
            }
            return (
              <button
                key={opt.id}
                type="button"
                disabled={isRight}
                onClick={() => {
                  const nextAttempts = state.attempts + 1;
                  const nowCorrect = opt.id === task.correctId;
                  onSaveValue({
                    value: opt.id,
                    attempts: nextAttempts,
                    revealed: nowCorrect || nextAttempts >= 2,
                  });
                  if (nowCorrect && !completed) {
                    fireConfetti();
                    onComplete(task.xp);
                  }
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 transition-all cursor-pointer disabled:cursor-default ${cls}`}
              >
                <span>{tx(opt.text, lang)}</span>
                {selected && correct && showCorrectAnswer && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                {selected && picked && !correct && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {selected && (
          <div
            className={`rounded-xl p-3 text-xs space-y-2 border ${
              isRight
                ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {isRight
                ? tx(task.reactionRight, lang)
                : canRetry
                ? lang === 'roman'
                  ? 'Abhi sahi nahi hai — dobara koshish karein! Neeche hint dekhein:'
                  : 'Not quite right yet — try one more time using the hint below!'
                : tx(task.reactionWrong, lang)}
            </div>

            {canRetry && (
              <div className="space-y-2">
                {task.hint && (
                  <div className="rounded-lg bg-amber-50 border border-amber-200 p-2 text-amber-950">
                    <strong>Hint: </strong>
                    {tx(task.hint, lang)}
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onSaveValue({ value: undefined, attempts: state.attempts, revealed: false })}
                    className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{lang === 'roman' ? 'Dobara Try Karein' : 'Try Again'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSaveValue({ value: selected, attempts: Math.max(2, state.attempts), revealed: true })}
                    className="px-3 py-1 rounded-lg border border-rose-300 bg-white text-rose-800 text-xs font-bold cursor-pointer"
                  >
                    {lang === 'roman' ? 'Sahi Jawab Dikhayein' : 'Show Answer'}
                  </button>
                </div>
              </div>
            )}

            {!isRight && showCorrectAnswer && task.simpleReexplanation && (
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
    const picked = typeof state.value === 'boolean' ? state.value : null;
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
                  onSaveValue({ value: val, attempts: state.attempts + 1, revealed: true });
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
    const pickedWord = typeof state.value === 'string' ? state.value : null;
    const isRight = pickedWord === task.correctWord;
    const showCorrect = isRight || Boolean(state.revealed) || state.attempts >= 2;
    const canRetry = Boolean(pickedWord && !isRight && !showCorrect);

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
          {tx(task.prompt, lang).replace('______', pickedWord ? `[ ${pickedWord} ]` : '______')}
        </p>

        <div className="flex flex-wrap gap-2">
          {task.wordBank.map((word) => {
            const picked = pickedWord === word;
            const correct = word === task.correctWord;
            let cls = 'bg-white border-slate-300 hover:border-amber-500 text-slate-800';
            if (pickedWord) {
              if (correct && showCorrect) cls = 'bg-emerald-600 border-emerald-600 text-white';
              else if (picked && !correct) cls = 'bg-rose-600 border-rose-600 text-white';
            }
            return (
              <button
                key={word}
                type="button"
                disabled={isRight}
                onClick={() => {
                  const nextAttempts = state.attempts + 1;
                  const nowRight = word === task.correctWord;
                  onSaveValue({
                    value: word,
                    attempts: nextAttempts,
                    revealed: nowRight || nextAttempts >= 2,
                  });
                  if (nowRight && !completed) {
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
            className={`rounded-xl p-3 text-xs space-y-2 border ${
              isRight
                ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950 font-semibold'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {isRight
                ? tx(task.reactionRight, lang)
                : canRetry
                ? lang === 'roman'
                  ? 'Abhi sahi lafz nahi chuna — dobara try karein!'
                  : 'Not quite the right word — try once more!'
                : tx(task.reactionWrong, lang)}
            </div>
            {canRetry && (
              <button
                type="button"
                onClick={() => onSaveValue({ value: undefined, attempts: state.attempts, revealed: false })}
                className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{lang === 'roman' ? 'Dobara Try Karein' : 'Try Again'}</span>
              </button>
            )}
            {!isRight && showCorrect && task.simpleReexplanation && (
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

  if (task.kind === 'order-steps') {
    const defaultOrder = [...task.steps].reverse().map((s) => s.id);
    const currentOrder = Array.isArray(state.value) ? (state.value as string[]) : defaultOrder;
    const isCorrect = task.steps.every((s, idx) => currentOrder[idx] === s.id);

    const move = (idx: number, dir: -1 | 1) => {
      const target = idx + dir;
      if (target < 0 || target >= currentOrder.length) return;
      const next = [...currentOrder];
      [next[idx], next[target]] = [next[target], next[idx]];
      onSaveValue({ value: next, attempts: state.attempts, revealed: state.revealed });
    };

    const checkOrder = () => {
      onSaveValue({ value: currentOrder, attempts: state.attempts + 1, revealed: true });
      if (isCorrect && !completed) {
        fireConfetti();
        onComplete(task.xp);
      }
    };

    return (
      <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/40 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-600" />
            <span>{lang === 'roman' ? 'Order the Steps Correctly' : 'Order the Steps Correctly'}</span>
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            +{task.xp} XP
          </span>
        </div>

        <p className="text-sm font-bold text-slate-900">{tx(task.prompt, lang)}</p>

        <div className="space-y-2">
          {currentOrder.map((stepId, idx) => {
            const stepObj = task.steps.find((s) => s.id === stepId);
            if (!stepObj) return null;
            const inRightSpot = state.revealed && task.steps[idx]?.id === stepId;
            return (
              <div
                key={stepId}
                className={`rounded-xl border p-3 flex items-center justify-between gap-2 ${
                  inRightSpot ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-slate-200'
                }`}
              >
                <span className="text-xs sm:text-sm font-semibold text-slate-800">
                  <span className="font-black text-indigo-700 mr-2">{idx + 1}.</span>
                  {tx(stepObj.text, lang)}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => move(idx, -1)}
                    className="p-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === currentOrder.length - 1}
                    onClick={() => move(idx, 1)}
                    className="p-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={checkOrder}
          className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold cursor-pointer"
        >
          {lang === 'roman' ? 'Order Check Karein' : 'Check Sequence'}
        </button>

        {state.revealed && (
          <div
            className={`rounded-xl p-3 text-xs font-bold border ${
              isCorrect
                ? 'bg-emerald-100 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            {isCorrect ? tx(task.reactionRight, lang) : tx(task.reactionWrong, lang)}
          </div>
        )}
      </div>
    );
  }

  if (task.kind === 'classify') {
    const classifyPick =
      state.value && typeof state.value === 'object' ? (state.value as Record<string, 'A' | 'B'>) : {};
    const allCorrect = task.items.every((item) => classifyPick[item.id] === item.answer);

    const handlePick = (id: string, ans: 'A' | 'B') => {
      const next = { ...classifyPick, [id]: ans };
      const done = task.items.every((item) => next[item.id] === item.answer);
      onSaveValue({ value: next, attempts: state.attempts + 1, revealed: done });
      if (done && !completed) {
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
      state.value && typeof state.value === 'object' ? (state.value as Record<string, string>) : {};
    const shuffledRight = [...task.pairs].sort((a, b) => b.id.localeCompare(a.id));
    const allMatched = task.pairs.every((p) => matches[p.id] === p.id);

    const handleRightClick = (rightId: string) => {
      if (!selectedLeft) return;
      const next = { ...matches, [selectedLeft]: rightId };
      const done = task.pairs.every((p) => next[p.id] === p.id);
      onSaveValue({ value: next, attempts: state.attempts + 1, revealed: done });
      setSelectedLeft(null);
      if (done && !completed) {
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

  // reveal-check
  const revealed = state.value === true;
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
            onSaveValue({ value: true, attempts: 1, revealed: true });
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
