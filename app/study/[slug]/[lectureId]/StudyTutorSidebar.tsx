'use client';

import { useState } from 'react';
import {
  Bookmark, BookOpen, Bot, CheckCircle2, Send, Sparkles, StickyNote
} from 'lucide-react';
import type {
  BilingualText, LessonLang, LessonSegment, RevisionItem
} from '@/lib/lessons/types';

function tx(b: BilingualText, lang: LessonLang): string {
  return lang === 'roman' ? b.roman : b.en;
}

interface TutorMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface StudyTutorSidebarProps {
  lang: LessonLang;
  subjectCode: string;
  lectureNumber: number;
  segment: LessonSegment;
  segments: LessonSegment[];
  objectives: BilingualText[];
  revisionItems: RevisionItem[];
  bookmarks: string[];
  notes: Record<string, string>;
  onJumpToSegment: (idx: number) => void;
  onToggleBookmark: (segId: string) => void;
  onSaveNote: (segId: string, text: string) => void;
}

export function StudyTutorSidebar({
  lang,
  subjectCode,
  lectureNumber,
  segment,
  segments,
  objectives,
  revisionItems,
  bookmarks,
  notes,
  onJumpToSegment,
  onToggleBookmark,
  onSaveNote,
}: StudyTutorSidebarProps) {
  const [tab, setTab] = useState<'tutor' | 'notes' | 'glossary'>('tutor');
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const quickPrompts = [
    { id: 'explain_again', label: lang === 'roman' ? 'Phir se samjhayein' : 'Explain again' },
    { id: 'another_example', label: lang === 'roman' ? 'Nayi misaal dein' : 'Another example' },
    { id: 'simpler', label: lang === 'roman' ? 'Aasan alfaaz mein' : 'Simpler words' },
    { id: 'why_important', label: lang === 'roman' ? 'Kyun important hai?' : 'Why important?' },
    { id: 'real_life', label: lang === 'roman' ? 'Real life mein?' : 'Real-life use?' },
    { id: 'visual', label: lang === 'roman' ? 'Visual samjhayein' : 'Visual breakdown' },
    { id: 'test_me', label: lang === 'roman' ? 'Mera test lein' : 'Test me' },
    { id: 'compare', label: lang === 'roman' ? 'Concepts compare karein' : 'Compare concepts' },
  ] as const;

  const askTutor = async (intent: string, userLabel: string, customQ?: string) => {
    setLoading(true);
    setMessages((prev) => [...prev, { role: 'user', text: userLabel }]);
    try {
      const res = await fetch('/api/study/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          intent,
          question: customQ,
          subjectCode,
          lectureNumber,
          segment: {
            title: segment.title,
            hook: segment.hook,
            simpleExplanation: segment.simpleExplanation,
            realWorldExample: segment.realWorldExample,
            quickRecap: segment.quickRecap,
            teacherTalk: segment.teacherTalk,
            keyTerm: segment.keyTerm,
            callout: segment.callout,
          },
          revisionItems,
        }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            data.reply ||
            (lang === 'roman'
              ? 'Maaf kijiyega, jawab tayar nahi ho saka. Dobara try karein.'
              : 'Could not generate a response right now. Please try again.'),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            lang === 'roman'
              ? 'Network error — dobara click karein.'
              : 'Network issue — please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q || loading) return;
    setInput('');
    askTutor('custom', q, q);
  };

  const isBookmarked = bookmarks.includes(segment.id);
  const unlockedTerms = segments.filter((s) => Boolean(s.keyTerm));

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Top Tabs */}
      <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50/80 p-1.5 gap-1 shrink-0">
        <button
          type="button"
          onClick={() => setTab('tutor')}
          className={`py-2 px-2 rounded-lg text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer ${
            tab === 'tutor' ? 'bg-white text-violet-800 shadow-xs border border-slate-200' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          <span>AI Tutor</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('notes')}
          className={`py-2 px-2 rounded-lg text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer ${
            tab === 'notes' ? 'bg-white text-violet-800 shadow-xs border border-slate-200' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <StickyNote className="w-3.5 h-3.5" />
          <span>Notes ({bookmarks.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('glossary')}
          className={`py-2 px-2 rounded-lg text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer ${
            tab === 'glossary' ? 'bg-white text-violet-800 shadow-xs border border-slate-200' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Key Terms</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
        {tab === 'tutor' && (
          <div className="flex flex-col h-full gap-3">
            <div className="rounded-xl bg-violet-50 border border-violet-200 p-3 text-xs text-violet-950 space-y-1">
              <div className="font-extrabold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-violet-700" />
                <span>{lang === 'roman' ? 'Personal AI Teacher' : 'Personal AI Teacher'}</span>
              </div>
              <p className="text-[11px] text-violet-800 leading-relaxed">
                {lang === 'roman'
                  ? `Active Topic: "${tx(segment.tag, lang)}" — neeche kisi button par click karein ya apna sawal poochein:`
                  : `Active Topic: "${tx(segment.tag, lang)}" — tap a prompt below or ask any question:`}
              </p>
            </div>

            {/* 8 Prompt Chips */}
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((qp) => (
                <button
                  key={qp.id}
                  type="button"
                  disabled={loading}
                  onClick={() => askTutor(qp.id, qp.label)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-violet-100 text-slate-800 hover:text-violet-900 border border-slate-200 text-[11px] font-bold transition-colors cursor-pointer disabled:opacity-50"
                >
                  {qp.label}
                </button>
              ))}
            </div>

            {/* Conversation Feed */}
            <div className="flex-1 space-y-2.5 overflow-y-auto min-h-[160px] pr-0.5">
              {messages.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-400">
                  {lang === 'roman'
                    ? 'Kisi bhi concept mein confusion ho to upar diye buttons dabayein!'
                    : 'Tap any quick button above whenever you want extra clarity or examples!'}
                </div>
              ) : (
                messages.map((m, i) => (
                  <div
                    key={i}
                    className={`rounded-xl p-3 text-xs leading-relaxed whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-slate-900 text-white ml-6 font-semibold'
                        : 'bg-violet-50 border border-violet-200 text-slate-800 mr-2'
                    }`}
                  >
                    {m.text}
                  </div>
                ))
              )}
              {loading && (
                <div className="text-[11px] text-violet-700 font-bold animate-pulse px-2">
                  {lang === 'roman' ? 'Teacher soch raha hai...' : 'Teacher is thinking...'}
                </div>
              )}
            </div>

            {/* Ask Custom Question */}
            <form onSubmit={handleSubmitCustom} className="flex gap-1.5 pt-2 border-t border-slate-100 shrink-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={lang === 'roman' ? 'Apna sawal likhein...' : 'Ask about this topic...'}
                className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-violet-500"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-3 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 disabled:opacity-40 text-white cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        {tab === 'notes' && (
          <div className="space-y-4">
            {/* Bookmark Current Topic */}
            <button
              type="button"
              onClick={() => onToggleBookmark(segment.id)}
              className={`w-full py-2.5 px-3 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                isBookmarked
                  ? 'bg-amber-50 border-amber-300 text-amber-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-600' : ''}`} />
              <span>
                {isBookmarked
                  ? lang === 'roman'
                    ? 'Bookmarked (Click to Remove)'
                    : 'Bookmarked (Remove)'
                  : lang === 'roman'
                  ? 'Is Topic ko Bookmark Karein'
                  : 'Bookmark This Topic'}
              </span>
            </button>

            {/* Topic Personal Note */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                {lang === 'roman' ? `Mere Notes (${tx(segment.tag, lang)})` : `My Notes (${tx(segment.tag, lang)})`}
              </div>
              <textarea
                rows={6}
                value={notes[segment.id] ?? ''}
                onChange={(e) => onSaveNote(segment.id, e.target.value)}
                placeholder={
                  lang === 'roman'
                    ? 'Apne exam points ya yaad rakhne wali baatein yahan likhein (auto-saved)...'
                    : 'Jot down key points or reminders for this topic (auto-saved)...'
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 leading-relaxed focus:outline-none focus:border-violet-500 resize-y"
              />
            </div>

            {/* Bookmarks Jump List */}
            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                {lang === 'roman' ? 'Saved Bookmarks' : 'Saved Bookmarks'}
              </div>
              {bookmarks.length === 0 ? (
                <p className="text-xs text-slate-400">
                  {lang === 'roman'
                    ? 'Abhi koi bookmark nahi hai.'
                    : 'No bookmarked topics yet.'}
                </p>
              ) : (
                <div className="space-y-1.5">
                  {bookmarks.map((bId) => {
                    const idx = segments.findIndex((s) => s.id === bId);
                    if (idx === -1) return null;
                    return (
                      <button
                        key={bId}
                        type="button"
                        onClick={() => onJumpToSegment(idx)}
                        className="w-full text-left px-3 py-2 rounded-xl bg-amber-50/70 hover:bg-amber-100 border border-amber-200 text-xs font-bold text-amber-950 flex items-center gap-2 cursor-pointer"
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-amber-500 text-amber-600 shrink-0" />
                        <span className="truncate">{tx(segments[idx].title, lang)}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'glossary' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800">
                {lang === 'roman' ? 'Learning Objectives' : 'Learning Objectives'}
              </div>
              <ul className="space-y-1.5">
                {objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl bg-indigo-50/60 border border-indigo-100 p-2.5 text-xs text-slate-800 flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{tx(obj, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                {lang === 'roman' ? 'Key Definitions' : 'Key Definitions'}
              </div>
              {unlockedTerms.length > 0 ? (
                unlockedTerms.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1"
                  >
                    <div className="text-xs font-black text-violet-900">{s.keyTerm!.term}</div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {tx(s.keyTerm!.meaning, lang)}
                    </p>
                  </div>
                ))
              ) : (
                revisionItems.slice(0, 4).map((rev, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                    <div className="text-xs font-black text-violet-900">{tx(rev.title, lang)}</div>
                    <p className="text-xs text-slate-700 leading-relaxed">{tx(rev.detail, lang)}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
