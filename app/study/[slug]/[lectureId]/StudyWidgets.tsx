'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, RotateCcw, AlertTriangle, CheckCircle2, Cpu, Code2 } from 'lucide-react';
import type { LessonLang } from '@/lib/lessons/types';

function t(obj: { roman: string; en: string }, lang: LessonLang) {
  return lang === 'roman' ? obj.roman : obj.en;
}

/* ── 1. Hardware Bathtub vs Software Deterioration Curve ── */
export function WearOutCurveWidget({ lang }: { lang: LessonLang }) {
  const [mode, setMode] = useState<'hardware' | 'software'>('software');
  const [changes, setChanges] = useState<number>(2);

  // Build dynamic SVG path for actual software failure rate based on number of changes
  const spikePath = (() => {
    const pts = [
      'M 30 70',
      'Q 55 118, 90 124',
      'L 130 124',
    ];
    for (let i = 0; i < 4; i++) {
      const xStart = 130 + i * 55;
      if (i < changes) {
        const peakY = Math.max(25, 92 - i * 16);
        const settleY = Math.max(55, 114 - i * 12);
        pts.push(`L ${xStart + 12} ${peakY} L ${xStart + 38} ${settleY}`);
      } else {
        const lastY = changes === 0 ? 124 : Math.max(55, 114 - (changes - 1) * 12);
        pts.push(`L ${xStart + 55} ${lastY}`);
      }
    }
    return pts.join(' ');
  })();

  return (
    <div className="rounded-2xl border border-indigo-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode('software')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              mode === 'software' ? 'bg-violet-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{lang === 'roman' ? 'Software Curve' : 'Software Curve'}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('hardware')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              mode === 'hardware' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{lang === 'roman' ? 'Hardware (Bathtub)' : 'Hardware (Bathtub)'}</span>
          </button>
        </div>

        {mode === 'software' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={changes >= 4}
              onClick={() => setChanges((c) => Math.min(4, c + 1))}
              className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{lang === 'roman' ? `Change Request (${changes}/4)` : `Add Change (${changes}/4)`}</span>
            </button>
            <button
              type="button"
              onClick={() => setChanges(0)}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="bg-slate-50 rounded-xl border border-slate-200 p-3 overflow-x-auto">
        <svg viewBox="0 0 380 160" className="w-full max-w-md mx-auto h-auto">
          {/* Axes */}
          <line x1="25" y1="15" x2="25" y2="140" stroke="#64748b" strokeWidth="1.5" />
          <line x1="25" y1="140" x2="365" y2="140" stroke="#64748b" strokeWidth="1.5" />
          <text x="14" y="82" fill="#475569" fontSize="9" transform="rotate(-90 14,82)" textAnchor="middle">
            Failure Rate
          </text>
          <text x="195" y="155" fill="#475569" fontSize="9" textAnchor="middle">
            Time
          </text>

          {mode === 'hardware' ? (
            <>
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7 }}
                d="M 30 35 Q 55 122, 100 124 L 255 124 Q 315 122, 345 28"
                fill="none"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text x="58" y="32" fill="#dc2626" fontSize="8" fontWeight="bold">Infant Mortality</text>
              <text x="175" y="114" fill="#059669" fontSize="8" fontWeight="bold">Useful Life</text>
              <text x="315" y="25" fill="#dc2626" fontSize="8" fontWeight="bold">Wear Out!</text>
            </>
          ) : (
            <>
              {/* Ideal Software Curve */}
              <path
                d="M 30 70 Q 55 118, 90 124 L 350 124"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <text x="310" y="135" fill="#059669" fontSize="8" fontWeight="bold">Ideal</text>

              {/* Actual Deterioration Curve */}
              <motion.path
                key={changes}
                initial={{ pathLength: 0.4 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45 }}
                d={spikePath}
                fill="none"
                stroke="#e11d48"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <text x="275" y="34" fill="#be123c" fontSize="8" fontWeight="bold">
                Actual (Deterioration)
              </text>
            </>
          )}
        </svg>
      </div>

      <p className="text-xs font-medium text-slate-700 leading-relaxed">
        {mode === 'hardware'
          ? t(
              {
                roman:
                  'Hardware "Bathtub Curve": Shuru mein manufacturing defects, beech mein stable life, aur aakhir mein purze ghisne (Wear Out) se failure rate upar jata hai.',
                en:
                  'Hardware "Bathtub Curve": High early infant-mortality defects, flat useful life, then physical wear-out at the end.',
              },
              lang
            )
          : t(
              {
                roman: `Change Requests = ${changes}: Dekhein! Software physically nahi ghista, magar har nayi Change Request se spikes aati hain aur base failure rate upar chalta jata hai (Software Deterioration).`,
                en: `Change Requests = ${changes}: Notice software never physically wears out, yet each change request introduces side-effect bugs that raise the baseline failure rate.`,
              },
              lang
            )}
      </p>
    </div>
  );
}

/* ── 2. Balancing Act Live Triangle Simulator ── */
export function BalancingActWidget({ lang }: { lang: LessonLang }) {
  const [quality, setQuality] = useState(80);
  const [speed, setSpeed] = useState(50);

  // Cost pressure scales with quality + speed urgency
  const costPressure = Math.min(100, Math.round(quality * 0.55 + speed * 0.55 - 10));
  const overloaded = costPressure > 82;

  return (
    <div className="rounded-2xl border border-amber-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="space-y-1.5 text-xs font-bold text-slate-800 block">
          <div className="flex justify-between">
            <span>{lang === 'roman' ? 'Quality & Features' : 'Quality & Features'}</span>
            <span className="text-violet-700">{quality}%</span>
          </div>
          <input
            type="range"
            min={30}
            max={100}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-full accent-violet-600 cursor-pointer"
          />
        </label>

        <label className="space-y-1.5 text-xs font-bold text-slate-800 block">
          <div className="flex justify-between">
            <span>{lang === 'roman' ? 'Tez Delivery (Tight Deadline)' : 'Delivery Speed (Tight Deadline)'}</span>
            <span className="text-blue-700">{speed}%</span>
          </div>
          <input
            type="range"
            min={20}
            max={100}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      {/* Cost Meter */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-slate-700">
            {lang === 'roman' ? 'Required Budget & Team Pressure' : 'Required Budget & Team Pressure'}
          </span>
          <span className={overloaded ? 'text-rose-600' : 'text-emerald-700'}>{costPressure}%</span>
        </div>
        <div className="h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
          <motion.div
            animate={{ width: `${costPressure}%` }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            className={`h-full rounded-full ${overloaded ? 'bg-rose-500' : costPressure > 65 ? 'bg-amber-500' : 'bg-emerald-500'}`}
          />
        </div>
      </div>

      <div
        className={`rounded-xl p-3 text-xs font-medium flex items-start gap-2 border ${
          overloaded
            ? 'bg-rose-50 border-rose-200 text-rose-900'
            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
        }`}
      >
        {overloaded ? (
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        )}
        <span>
          {overloaded
            ? t(
                {
                  roman: 'Warning! Aap tez deadline aur high quality dono maang rahe hain — budget aur bugs ka pressure phat raha hai! Balance karne ke liye ya deadline barhayein ya scope kam karein.',
                  en: 'Warning! Pushing high quality AND tight deadlines spikes cost & burnout. Restore balance by relaxing the deadline or trimming features.',
                },
                lang
              )
            : t(
                {
                  roman: 'Balanced Zone! Quality, waqt aur budget control mein hain — yehi ek kamyab Software Engineer ka Balancing Act hai.',
                  en: 'Balanced Zone! Quality, schedule, and budget are in healthy equilibrium.',
                },
                lang
              )}
        </span>
      </div>
    </div>
  );
}

/* ── 3. Law of Diminishing Returns Simulator ── */
export function DiminishingReturnsWidget({ lang }: { lang: LessonLang }) {
  const [effort, setEffort] = useState(65);

  const qualityGain = Math.round(100 * (1 - Math.exp(-0.042 * effort)));
  const costRatio = Math.round(Math.pow(effort / 22, 2.2));
  const pastOptimal = effort > 75;

  const markerX = 30 + (effort / 100) * 300;
  const markerY = 135 - (qualityGain / 100) * 105;

  return (
    <div className="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
      <label className="space-y-1.5 text-xs font-bold text-slate-800 block">
        <div className="flex justify-between">
          <span>{lang === 'roman' ? 'Effort / Time Lagaya Gaya' : 'Effort / Resources Invested'}</span>
          <span className="text-emerald-700">{effort}%</span>
        </div>
        <input
          type="range"
          min={10}
          max={100}
          value={effort}
          onChange={(e) => setEffort(Number(e.target.value))}
          className="w-full accent-emerald-600 cursor-pointer"
        />
      </label>

      <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
        <svg viewBox="0 0 360 155" className="w-full max-w-md mx-auto h-auto">
          <line x1="30" y1="15" x2="30" y2="135" stroke="#64748b" strokeWidth="1.5" />
          <line x1="30" y1="135" x2="340" y2="135" stroke="#64748b" strokeWidth="1.5" />

          {/* Sweet spot shaded band */}
          <rect x="200" y="20" width="55" height="115" fill="#d1fae5" opacity="0.6" />
          <text x="227" y="148" fill="#047857" fontSize="8" fontWeight="bold" textAnchor="middle">
            Good Enough
          </text>

          {/* Diminishing return curve */}
          <path
            d="M 30 135 Q 110 42, 220 35 T 330 30"
            fill="none"
            stroke="#059669"
            strokeWidth="3"
          />

          <motion.circle
            cx={markerX}
            cy={markerY}
            r="6"
            fill={pastOptimal ? '#e11d48' : '#7c3aed'}
            stroke="#ffffff"
            strokeWidth="2"
          />

          <text x="15" y="75" fill="#475569" fontSize="8" transform="rotate(-90 15,75)" textAnchor="middle">
            Quality %
          </text>
          <text x="180" y="150" fill="#475569" fontSize="8" textAnchor="middle">
            Effort / Cost
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2.5 text-center">
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5">
          <div className="text-[10px] font-bold uppercase text-emerald-700">
            {lang === 'roman' ? 'Quality Hasil Hui' : 'Quality Achieved'}
          </div>
          <div className="text-lg font-black text-emerald-900">{qualityGain}%</div>
        </div>
        <div className={`rounded-xl border p-2.5 ${pastOptimal ? 'bg-rose-50 border-rose-200' : 'bg-blue-50 border-blue-200'}`}>
          <div className={`text-[10px] font-bold uppercase ${pastOptimal ? 'text-rose-700' : 'text-blue-700'}`}>
            {lang === 'roman' ? 'Relative Cost' : 'Relative Cost'}
          </div>
          <div className={`text-lg font-black ${pastOptimal ? 'text-rose-900' : 'text-blue-900'}`}>{costRatio}x</div>
        </div>
      </div>

      <p className="text-xs font-medium text-slate-700 leading-relaxed">
        {pastOptimal
          ? t(
              {
                roman: 'Diminishing Returns Zone! Dekhein effort 75% se barhane par quality sirf thori si barhi, magar cost kai guna upar chali gayi!',
                en: 'Diminishing Returns Zone! Above ~75% effort, quality barely edges up while cost multiplies rapidly.',
              },
              lang
            )
          : t(
              {
                roman: 'High Value Zone! Shuruati effort se quality tezi se behtar ho rahi hai aur cost control mein hai.',
                en: 'High Value Zone! Initial engineering effort produces huge quality gains at reasonable cost.',
              },
              lang
            )}
      </p>
    </div>
  );
}

/* ── 4. Managerial Skills & Levels Interactive Pyramid ── */
export function ManagerialSkillsWidget({ lang }: { lang: LessonLang }) {
  const [level, setLevel] = useState<'top' | 'middle' | 'line'>('top');

  const data = {
    top: {
      title: { roman: 'Top / Strategic Managers (CEO, Executives)', en: 'Top / Strategic Managers (CEO, Executives)' },
      conceptual: 85,
      human: 80,
      technical: 20,
      note: {
        roman: 'Top Managers (Strategic) ko "Conceptual Skills" sab se zyada chahiyein (big picture & long-term vision), jabke Technical skills sab se kam.',
        en: 'Top Managers need Conceptual skills the most (seeing the big picture), Human skills stay vital, and Technical skills are lowest.',
      },
    },
    middle: {
      title: { roman: 'Middle / Tactical Managers ("Working Leaders")', en: 'Middle / Tactical Managers ("Working Leaders")' },
      conceptual: 55,
      human: 85,
      technical: 55,
      note: {
        roman: 'Middle Managers (Tactical) "Working Leaders" hote hain — upar aur neeche dono teams ko jorne ke liye balanced Conceptual + Technical + high Human skills chahiyein.',
        en: 'Middle Managers translate strategy into action — needing balanced Conceptual & Technical skills plus strong Human skills.',
      },
    },
    line: {
      title: { roman: 'First-Line / Operational Managers (Supervisors)', en: 'First-Line / Operational Managers (Supervisors)' },
      conceptual: 25,
      human: 80,
      technical: 85,
      note: {
        roman: 'Operational / Line Managers ko "Technical Skills" sab se zyada chahiyein kyunki woh rozana workers ke kaam ko supervise karte hain. Human skills har level par high rehti hain!',
        en: 'First-Line Managers need Technical skills the most to supervise daily operations. Notice Human skills remain high at EVERY level!',
      },
    },
  }[level];

  const bars = [
    { label: lang === 'roman' ? 'Conceptual Skills (Big Picture)' : 'Conceptual Skills (Big Picture)', val: data.conceptual, color: 'bg-violet-600' },
    { label: lang === 'roman' ? 'Human / Interpersonal Skills' : 'Human / Interpersonal Skills', val: data.human, color: 'bg-emerald-600' },
    { label: lang === 'roman' ? 'Technical Skills (Hands-on)' : 'Technical Skills (Hands-on)', val: data.technical, color: 'bg-blue-600' },
  ];

  return (
    <div className="rounded-2xl border border-violet-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'top', label: lang === 'roman' ? 'Top (Strategic)' : 'Top (Strategic)' },
            { id: 'middle', label: lang === 'roman' ? 'Middle (Tactical)' : 'Middle (Tactical)' },
            { id: 'line', label: lang === 'roman' ? 'First-Line (Operational)' : 'First-Line (Operational)' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setLevel(tab.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              level === tab.id ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="text-xs sm:text-sm font-black text-slate-900">{t(data.title, lang)}</div>

      <div className="space-y-3">
        {bars.map((b) => (
          <div key={b.label} className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>{b.label}</span>
              <span>{b.val}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <motion.div
                animate={{ width: `${b.val}%` }}
                transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                className={`h-full rounded-full ${b.color}`}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs font-medium text-slate-700 bg-slate-50 rounded-xl border border-slate-200 p-3 leading-relaxed">
        {t(data.note, lang)}
      </p>
    </div>
  );
}
