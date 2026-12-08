'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MousePointerClick } from 'lucide-react';
import MermaidDiagram from '@/app/MermaidDiagram';
import MathText from '@/app/MathText';
import type {
  BilingualText,
  LessonLang,
  LessonVisual,
  RevisionCategory,
} from '@/lib/lessons/types';
import {
  WearOutCurveWidget,
  BalancingActWidget,
  DiminishingReturnsWidget,
  ManagerialSkillsWidget,
} from './StudyWidgets';

function tx(b: BilingualText, lang: LessonLang): string {
  return lang === 'roman' ? b.roman : b.en;
}

export const TAG_STYLE: Record<RevisionCategory, { label: string; cls: string }> = {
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

export function CategoryBadge({ category }: { category: RevisionCategory }) {
  const cfg = TAG_STYLE[category];
  return (
    <span className={`text-[10px] font-black px-2 py-0.5 rounded-md border uppercase tracking-wider ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}

export function LessonVisualBlock({ visual, lang }: { visual: LessonVisual; lang: LessonLang }) {
  const [openCards, setOpenCards] = useState<Set<number>>(new Set([0]));
  const [stepIndex, setStepIndex] = useState(0);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  if (visual.kind === 'mermaid') {
    return (
      <div className="space-y-1.5">
        <div className="text-xs font-bold text-slate-600">{tx(visual.caption, lang)}</div>
        <MermaidDiagram chart={visual.chart} />
      </div>
    );
  }

  if (visual.kind === 'stepper') {
    const activeStep = visual.steps[stepIndex] ?? visual.steps[0];
    return (
      <div className="rounded-2xl border border-indigo-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-800">
            {tx(visual.caption, lang)}
          </span>
          <span className="text-xs font-bold text-slate-500">
            Step {stepIndex + 1} / {visual.steps.length}
          </span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {visual.steps.map((s, idx) => (
            <button
              key={s.badge}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap transition-all cursor-pointer ${
                idx === stepIndex
                  ? 'bg-indigo-700 text-white border-indigo-700 shadow-xs'
                  : idx < stepIndex
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {s.badge}. {tx(s.title, lang)}
            </button>
          ))}
        </div>

        {activeStep && (
          <motion.div
            key={stepIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-indigo-50/70 border border-indigo-200 p-4 space-y-1.5"
          >
            <div className="text-sm font-black text-indigo-950">
              {activeStep.badge}. {tx(activeStep.title, lang)}
            </div>
            <div className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              <MathText text={tx(activeStep.detail, lang)} />
            </div>
          </motion.div>
        )}

        <div className="flex justify-between">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{lang === 'roman' ? 'Pichla Step' : 'Prev Step'}</span>
          </button>
          <button
            type="button"
            disabled={stepIndex === visual.steps.length - 1}
            onClick={() => setStepIndex((i) => Math.min(visual.steps.length - 1, i + 1))}
            className="px-3 py-1.5 rounded-lg bg-indigo-700 text-white text-xs font-bold disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{lang === 'roman' ? 'Agla Step' : 'Next Step'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (visual.kind === 'diagram-explorer') {
    const selectedNode =
      visual.nodes.find((n) => n.id === activeNodeId) ?? visual.nodes[0];
    return (
      <div className="rounded-2xl border border-violet-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-violet-800 flex items-center gap-1.5">
            <MousePointerClick className="w-4 h-4 text-violet-600" />
            <span>{tx(visual.caption, lang)}</span>
          </span>
        </div>

        {visual.chart && <MermaidDiagram chart={visual.chart} />}

        <div className="flex flex-wrap gap-2">
          {visual.nodes.map((node) => {
            const active = selectedNode?.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNodeId(node.id)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-violet-700 text-white border-violet-700 shadow-xs'
                    : 'bg-violet-50 text-violet-900 border-violet-200 hover:bg-violet-100'
                }`}
              >
                {tx(node.title, lang)}
              </button>
            );
          })}
        </div>

        {selectedNode && (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed"
          >
            <strong className="text-violet-950">{tx(selectedNode.title, lang)}: </strong>
            {tx(selectedNode.role, lang)}
          </motion.div>
        )}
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
                    {isOpen ? 'Hide' : lang === 'roman' ? 'Kholein' : 'Tap'}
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
