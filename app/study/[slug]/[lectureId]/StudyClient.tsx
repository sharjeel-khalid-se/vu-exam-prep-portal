'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Bookmark, Bot, CheckCircle2, Clock, Flame,
  GraduationCap, Languages, Lightbulb, List, Pause, Play,
  RotateCcw, Sparkles, Trophy, X
} from 'lucide-react';
import type {
  BilingualText, InteractiveLesson, LessonLang
} from '@/lib/lessons/types';
import { CategoryBadge, LessonVisualBlock } from './StudyVisuals';
import { LessonTaskBlock, type TaskAttemptState } from './StudyActivities';
import { StudyTutorSidebar } from './StudyTutorSidebar';
import { StudySummaryStudio } from './StudySummaryStudio';
import StudyFormattedText from './StudyFormattedText';

interface StudyClientProps {
  lectureId: number;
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
  secondsSpent: number;
  completedTasks: string[];
  taskAnswers: Record<string, unknown>;
  finalQuizAnswers: Record<string, string>;
  bookmarks: string[];
  notes: Record<string, string>;
  showSummary: boolean;
}

function tx(b: BilingualText, lang: LessonLang): string {
  return lang === 'roman' ? b.roman : b.en;
}

function getOrCreateClientId(): string {
  try {
    const existing = localStorage.getItem('vu_study_client_id');
    if (existing) return existing;
    const generated = `stu_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
    localStorage.setItem('vu_study_client_id', generated);
    return generated;
  } catch {
    return 'stu_guest';
  }
}

export default function StudyClient({
  lectureId,
  subjectCode,
  subjectName,
  subjectSlug,
  lectureNumber,
  lectureTitle,
  lesson,
}: StudyClientProps) {
  const storageKey = `vu_study_v3_${subjectSlug}_${lectureNumber}`;
  const totalTargetSeconds = lesson.durationMinutes * 60;

  const [lang, setLang] = useState<LessonLang>('roman');
  const [stepIdx, setStepIdx] = useState(0);
  const [xp, setXp] = useState(0);
  const [secondsSpent, setSecondsSpent] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [taskAnswers, setTaskAnswers] = useState<Record<string, unknown>>({});
  const [finalQuizAnswers, setFinalQuizAnswers] = useState<Record<string, string>>({});
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [showSummary, setShowSummary] = useState(false);

  const [timerRunning, setTimerRunning] = useState(true);
  const [resumedBanner, setResumedBanner] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [stepWarning, setStepWarning] = useState(false);

  const [mobileOutlineOpen, setMobileOutlineOpen] = useState(false);
  const [mobileTutorOpen, setMobileTutorOpen] = useState(false);
  const clientIdRef = useRef<string>('stu_guest');

  // Restore saved progress from localStorage + backend API asynchronously
  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      clientIdRef.current = getOrCreateClientId();
      let restoredLocal: Partial<PersistedStudyState> | null = null;
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) restoredLocal = JSON.parse(raw) as Partial<PersistedStudyState>;
      } catch {
        restoredLocal = null;
      }

      // Check backend study_progress table as well
      let remote: Partial<PersistedStudyState> | null = null;
      try {
        const res = await fetch(
          `/api/study/progress?client_id=${encodeURIComponent(clientIdRef.current)}&lecture_id=${lectureId}`
        );
        const data = await res.json();
        if (data?.progress) {
          const p = data.progress;
          remote = {
            lang: p.lang === 'en' ? 'en' : 'roman',
            stepIdx: Number(p.current_step ?? 0),
            xp: Number(p.xp ?? 0),
            secondsSpent: Number(p.seconds_spent ?? 0),
            completedTasks: JSON.parse(p.completed_segments || '[]'),
            taskAnswers: JSON.parse(p.task_answers || '{}'),
            finalQuizAnswers: JSON.parse(p.final_quiz_answers || '{}'),
            bookmarks: JSON.parse(p.bookmarks || '[]'),
            notes: JSON.parse(p.notes_json || '{}'),
            showSummary: Boolean(p.show_summary),
          };
        }
      } catch {
        remote = null;
      }

      if (!active) return;

      const best =
        remote && (!restoredLocal || (remote.xp ?? 0) >= (restoredLocal.xp ?? 0))
          ? remote
          : restoredLocal;

      if (best) {
        if (best.lang === 'roman' || best.lang === 'en') setLang(best.lang);
        if (typeof best.stepIdx === 'number' && best.stepIdx >= 0 && best.stepIdx < lesson.segments.length) {
          setStepIdx(best.stepIdx);
        }
        if (typeof best.xp === 'number') setXp(best.xp);
        if (typeof best.secondsSpent === 'number') setSecondsSpent(best.secondsSpent);
        if (Array.isArray(best.completedTasks)) setCompletedTasks(new Set(best.completedTasks));
        if (best.taskAnswers && typeof best.taskAnswers === 'object') setTaskAnswers(best.taskAnswers);
        if (best.finalQuizAnswers && typeof best.finalQuizAnswers === 'object') setFinalQuizAnswers(best.finalQuizAnswers);
        if (Array.isArray(best.bookmarks)) setBookmarks(best.bookmarks);
        if (best.notes && typeof best.notes === 'object') setNotes(best.notes);
        if (typeof best.showSummary === 'boolean') setShowSummary(best.showSummary);
        if ((best.stepIdx ?? 0) > 0 || (best.xp ?? 0) > 0 || best.showSummary) {
          setResumedBanner(true);
        }
      }
      setHydrated(true);
    }, 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [storageKey, lectureId, lesson.segments.length]);

  // Persist to localStorage immediately + backend API debounced
  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedStudyState = {
      lang,
      stepIdx,
      xp,
      secondsSpent,
      completedTasks: Array.from(completedTasks),
      taskAnswers,
      finalQuizAnswers,
      bookmarks,
      notes,
      showSummary,
    };

    try {
      localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // ignore
    }

    const syncTimer = setTimeout(() => {
      fetch('/api/study/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: clientIdRef.current,
          lecture_id: lectureId,
          lang,
          current_step: stepIdx,
          xp,
          seconds_spent: secondsSpent,
          completed_segments: Array.from(completedTasks),
          task_answers: taskAnswers,
          final_quiz_answers: finalQuizAnswers,
          bookmarks,
          notes_json: notes,
          show_summary: showSummary,
        }),
      }).catch(() => {});
    }, 800);

    return () => clearTimeout(syncTimer);
  }, [
    hydrated,
    storageKey,
    lectureId,
    lang,
    stepIdx,
    xp,
    secondsSpent,
    completedTasks,
    taskAnswers,
    finalQuizAnswers,
    bookmarks,
    notes,
    showSummary,
  ]);

  // Elapsed study timer
  useEffect(() => {
    if (!timerRunning || showSummary) return;
    const id = setInterval(() => {
      setSecondsSpent((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, showSummary]);

  const segments = lesson.segments;
  const seg = segments[stepIdx] ?? segments[0];
  const remainingSeconds = Math.max(0, totalTargetSeconds - secondsSpent);
  const remMins = Math.floor(remainingSeconds / 60);
  const remSecs = remainingSeconds % 60;
  const spentMins = Math.floor(secondsSpent / 60);
  const remainingTopicMins = segments.slice(stepIdx).reduce((acc, s) => acc + s.minutes, 0);
  const totalTasksCount = segments.filter((s) => Boolean(s.task)).length;
  const progressPct = showSummary
    ? 100
    : Math.round(((stepIdx + 1) / segments.length) * 100);
  const isCurrentBookmarked = bookmarks.includes(seg.id);

  const toggleBookmark = (segId: string) => {
    setBookmarks((prev) =>
      prev.includes(segId) ? prev.filter((id) => id !== segId) : [...prev, segId]
    );
  };

  const handleRestart = () => {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
    fetch(
      `/api/study/progress?client_id=${encodeURIComponent(clientIdRef.current)}&lecture_id=${lectureId}`,
      { method: 'DELETE' }
    ).catch(() => {});
    setStepIdx(0);
    setXp(0);
    setSecondsSpent(0);
    setCompletedTasks(new Set());
    setTaskAnswers({});
    setFinalQuizAnswers({});
    setBookmarks([]);
    setNotes({});
    setShowSummary(false);
    setResumedBanner(false);
    setStepWarning(false);
  };

  const outlineList = (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-slate-200 space-y-2.5">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-700">
          {subjectCode} &bull; Lecture {lectureNumber}
        </div>
        <h2 className="text-sm font-black text-slate-900 leading-snug">
          {tx(lesson.title, lang) || lectureTitle}
        </h2>
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-bold text-slate-500">
            <span>{lang === 'roman' ? 'Course Progress' : 'Course Progress'}</span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-500 pt-0.5">
            <span>
              {lang === 'roman'
                ? `Activities: ${completedTasks.size}/${totalTasksCount}`
                : `Activities: ${completedTasks.size}/${totalTasksCount}`}
            </span>
            <span>~{remainingTopicMins}m left</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
        {segments.map((item, i) => {
          const isCurrent = !showSummary && i === stepIdx;
          const isDone = completedTasks.has(item.id) || i < stepIdx;
          const bookmarked = bookmarks.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setStepWarning(false);
                setShowSummary(false);
                setStepIdx(i);
                setMobileOutlineOpen(false);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs transition-all flex items-start gap-2.5 cursor-pointer ${
                isCurrent
                  ? 'bg-violet-50 border-violet-300 text-violet-950 font-extrabold shadow-xs'
                  : isDone
                  ? 'bg-emerald-50/40 border-emerald-200/70 text-slate-800 hover:bg-emerald-50'
                  : 'bg-white border-transparent hover:bg-slate-50 text-slate-600'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5 ${
                  isCurrent
                    ? 'bg-violet-700 text-white'
                    : completedTasks.has(item.id)
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {completedTasks.has(item.id) ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate">{tx(item.tag, lang)}</div>
                <div className="text-[10px] opacity-70 font-medium">~{item.minutes} min</div>
              </div>
              {bookmarked && <Bookmark className="w-3 h-3 fill-amber-500 text-amber-500 shrink-0 mt-1" />}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            setStepWarning(false);
            setShowSummary(true);
            setMobileOutlineOpen(false);
          }}
          className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs transition-all flex items-center gap-2.5 cursor-pointer mt-2 ${
            showSummary
              ? 'bg-emerald-700 text-white border-emerald-700 font-extrabold'
              : 'bg-emerald-50/70 border-emerald-200 text-emerald-900 font-bold hover:bg-emerald-100'
          }`}
        >
          <Trophy className="w-4 h-4 shrink-0" />
          <span>{lang === 'roman' ? 'Final Revision & Quiz' : 'Final Revision & Quiz'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="h-screen w-full flex flex-col bg-slate-50 text-slate-900 overflow-hidden">
      {/* ══ TOP CLASSROOM BAR ═══════════════════════════════════════ */}
      <header className="shrink-0 bg-white border-b border-slate-200 px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 z-20">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOutlineOpen(true)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            title="Topics"
          >
            <List className="w-4 h-4" />
          </button>

          <Link
            href={`/subjects/${subjectSlug}`}
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 shrink-0"
            title={`Back to ${subjectCode}`}
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div className="min-w-0">
            <div className="text-[10px] sm:text-[11px] font-extrabold text-violet-700 uppercase tracking-wider truncate">
              {subjectCode} &bull; {subjectName} &bull; L{lectureNumber}
            </div>
            <div className="text-xs sm:text-sm font-black text-slate-900 truncate">
              {showSummary
                ? lang === 'roman'
                  ? 'Final Revision & Assessment'
                  : 'Final Revision & Assessment'
                : `Topic ${stepIdx + 1}/${segments.length}: ${tx(seg.title, lang)}`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          {/* Roman Urdu <-> English Toggle */}
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'roman' ? 'en' : 'roman'))}
            className="px-2.5 sm:px-3 py-1.5 rounded-xl border border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900 text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-violet-700" />
            <span>{lang === 'roman' ? 'Roman Urdu' : 'English'}</span>
          </button>

          {/* Timer (Spent / Remaining) */}
          <button
            type="button"
            onClick={() => setTimerRunning((r) => !r)}
            className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            title={`Time spent: ${spentMins}m • Remaining target: ${remMins}m`}
          >
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span className="tabular-nums">
              {String(remMins).padStart(2, '0')}:{String(remSecs).padStart(2, '0')}
            </span>
            {timerRunning ? <Pause className="w-3 h-3 text-slate-500" /> : <Play className="w-3 h-3 text-emerald-600" />}
          </button>

          {/* XP Counter */}
          <div className="px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold inline-flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-600" />
            <span>{xp} XP</span>
          </div>

          <button
            type="button"
            onClick={handleRestart}
            className="p-1.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
            title={lang === 'roman' ? 'Class dobara shuru karein' : 'Restart lecture'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileTutorOpen(true)}
            className="xl:hidden px-2.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Tutor</span>
          </button>
        </div>
      </header>

      {/* ══ 3-COLUMN CLASSROOM WORKSPACE ════════════════════════════ */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* LEFT SIDEBAR (Desktop) */}
        <aside className="hidden lg:flex w-72 shrink-0 border-r border-slate-200 flex-col min-h-0">
          {outlineList}
        </aside>

        {/* CENTER LEARNING STAGE */}
        <main className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
          <div className="mx-auto max-w-3xl space-y-5">
            {resumedBanner && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 flex items-center justify-between">
                <span>
                  {lang === 'roman'
                    ? 'Aap ki pichli progress aur bookmarks restore ho gaye hain!'
                    : 'Welcome back — resumed right from your saved progress!'}
                </span>
                <button
                  type="button"
                  onClick={() => setResumedBanner(false)}
                  className="text-emerald-700 underline cursor-pointer"
                >
                  OK
                </button>
              </div>
            )}

            {/* Teacher Welcome Banner on Segment 1 */}
            {stepIdx === 0 && !showSummary && (
              <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-violet-50 via-indigo-50 to-blue-50 p-4 sm:p-5 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-violet-700 text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  <div className="font-extrabold text-violet-950">
                    {lang === 'roman' ? `Classroom Welcome — ${subjectCode}` : `Classroom Welcome — ${subjectCode}`}
                  </div>
                  <p>{tx(lesson.teacherIntro, lang)}</p>
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {showSummary ? (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <StudySummaryStudio
                    lesson={lesson}
                    lang={lang}
                    subjectSlug={subjectSlug}
                    lectureNumber={lectureNumber}
                    xp={xp}
                    completedTasks={completedTasks}
                    finalQuizAnswers={finalQuizAnswers}
                    onSelectQuizAnswer={(fqId, optId, isCorrect, isNew) => {
                      setFinalQuizAnswers((a) => ({ ...a, [fqId]: optId }));
                      if (isNew && isCorrect) setXp((x) => x + 15);
                    }}
                    onJumpToSegment={(idx) => {
                      setShowSummary(false);
                      setStepIdx(idx);
                    }}
                    onBackToClass={() => setShowSummary(false)}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={seg.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs space-y-6"
                >
                  {/* Segment Header + Bookmark */}
                  <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                    <div className="space-y-1">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-0.5 rounded-md">
                        {tx(seg.tag, lang)} &bull; ~{seg.minutes} min
                      </span>
                      <h2 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
                        {tx(seg.title, lang)}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(seg.id)}
                      className={`p-2 rounded-xl border transition-colors shrink-0 cursor-pointer ${
                        isCurrentBookmarked
                          ? 'bg-amber-50 border-amber-300 text-amber-700'
                          : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                      }`}
                      title={lang === 'roman' ? 'Topic Bookmark Karein' : 'Bookmark Topic'}
                    >
                      <Bookmark className={`w-4 h-4 ${isCurrentBookmarked ? 'fill-amber-500' : ''}`} />
                    </button>
                  </div>

                  {/* Structured Teaching Beats (Hook -> Simple Explanation -> Teacher Breakdown -> Real-World Example) */}
                  <div className="space-y-4">
                    {seg.hook && (
                      <div className="rounded-2xl bg-violet-50/75 border border-violet-200 border-l-4 border-l-violet-500 p-4 sm:p-5">
                        <div className="text-[11px] font-black uppercase tracking-wider text-violet-700 mb-1.5">
                          {lang === 'roman' ? 'Sochne Wali Baat (Hook)' : 'Think About It'}
                        </div>
                        <StudyFormattedText text={tx(seg.hook, lang)} />
                      </div>
                    )}

                    {seg.simpleExplanation && (
                      <div className="rounded-2xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-5">
                        <div className="text-[11px] font-black uppercase tracking-wider text-indigo-700 mb-1.5">
                          {lang === 'roman' ? 'Asaan Wazahat' : 'Simple Explanation'}
                        </div>
                        <StudyFormattedText text={tx(seg.simpleExplanation, lang)} />
                      </div>
                    )}

                    {seg.teacherTalk.length > 0 && (
                      <div className="rounded-2xl bg-slate-50/80 border border-slate-200/90 p-4 sm:p-5 space-y-3.5">
                        {!seg.simpleExplanation && (
                          <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                            {lang === 'roman' ? 'Concept Ki Wazahat' : 'Concept Breakdown'}
                          </div>
                        )}
                        <div className="space-y-3.5">
                          {seg.teacherTalk.map((para, i) => (
                            <div
                              key={i}
                              className={i > 0 ? 'pt-3.5 border-t border-slate-200/70' : ''}
                            >
                              <StudyFormattedText text={tx(para, lang)} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {seg.realWorldExample && (
                      <div className="rounded-2xl bg-blue-50/70 border border-blue-200 border-l-4 border-l-blue-500 p-4 sm:p-5">
                        <div className="text-[11px] font-black uppercase tracking-wider text-blue-700 mb-1.5">
                          {lang === 'roman' ? 'Real-World Misaal' : 'Real-World Example'}
                        </div>
                        <StudyFormattedText text={tx(seg.realWorldExample, lang)} />
                      </div>
                    )}
                  </div>

                  {/* Callout */}
                  {seg.callout && (
                    <div
                      className={`rounded-2xl border p-4 sm:p-5 text-xs sm:text-sm flex items-start gap-3 ${
                        seg.callout.tone === 'pause'
                          ? 'bg-amber-50/90 border-amber-200 text-amber-950'
                          : seg.callout.tone === 'tip'
                          ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                          : 'bg-blue-50/90 border-blue-200 text-blue-950'
                      }`}
                    >
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-extrabold">{tx(seg.callout.label, lang)}</span>
                          {seg.callout.badge && <CategoryBadge category={seg.callout.badge} />}
                        </div>
                        <StudyFormattedText text={tx(seg.callout.body, lang)} />
                      </div>
                    </div>
                  )}

                  {/* Visual Lab */}
                  {seg.visual && <LessonVisualBlock visual={seg.visual} lang={lang} />}

                  {/* Interactive Classroom Activity */}
                  {seg.task && (
                    <LessonTaskBlock
                      key={`task-${seg.id}`}
                      task={seg.task}
                      lang={lang}
                      savedValue={taskAnswers[seg.id]}
                      completed={completedTasks.has(seg.id)}
                      onSaveValue={(val: TaskAttemptState) => {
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

                  {/* Quick Recap */}
                  {seg.quickRecap && (
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs sm:text-sm text-emerald-950 flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                      <div className="flex-1 space-y-1">
                        <div className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                          {lang === 'roman' ? 'Quick Recap' : 'Quick Recap'}
                        </div>
                        <StudyFormattedText text={tx(seg.quickRecap, lang)} />
                      </div>
                    </div>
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
                        Skip for now
                      </button>
                    </div>
                  )}

                  {/* Footer Controls */}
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
        </main>

        {/* RIGHT SIDEBAR (Desktop xl+) */}
        <aside className="hidden xl:flex w-80 shrink-0 border-l border-slate-200 flex-col min-h-0">
          <StudyTutorSidebar
            lang={lang}
            subjectCode={subjectCode}
            lectureNumber={lectureNumber}
            segment={seg}
            segments={segments}
            objectives={lesson.objectives}
            revisionItems={lesson.revisionItems}
            bookmarks={bookmarks}
            notes={notes}
            onJumpToSegment={(idx) => {
              setShowSummary(false);
              setStepIdx(idx);
            }}
            onToggleBookmark={toggleBookmark}
            onSaveNote={(segId, txt) => setNotes((n) => ({ ...n, [segId]: txt }))}
          />
        </aside>
      </div>

      {/* ══ MOBILE OUTLINE DRAWER ════════════════════════════════════ */}
      {mobileOutlineOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden flex"
          onClick={() => setMobileOutlineOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-black text-slate-900">Lecture Outline</span>
              <button
                type="button"
                onClick={() => setMobileOutlineOpen(false)}
                className="p-1 rounded-lg bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">{outlineList}</div>
          </div>
        </div>
      )}

      {/* ══ MOBILE / TABLET AI TUTOR DRAWER ═════════════════════════ */}
      {mobileTutorOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 xl:hidden flex justify-end"
          onClick={() => setMobileTutorOpen(false)}
        >
          <div
            className="w-80 max-w-[90vw] h-full bg-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-violet-700" />
                <span>AI Teacher &amp; Notes</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileTutorOpen(false)}
                className="p-1 rounded-lg bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <StudyTutorSidebar
                lang={lang}
                subjectCode={subjectCode}
                lectureNumber={lectureNumber}
                segment={seg}
                segments={segments}
                objectives={lesson.objectives}
                revisionItems={lesson.revisionItems}
                bookmarks={bookmarks}
                notes={notes}
                onJumpToSegment={(idx) => {
                  setShowSummary(false);
                  setStepIdx(idx);
                  setMobileTutorOpen(false);
                }}
                onToggleBookmark={toggleBookmark}
                onSaveNote={(segId, txt) => setNotes((n) => ({ ...n, [segId]: txt }))}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
