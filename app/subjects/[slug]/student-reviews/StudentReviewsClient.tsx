'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, Search, MessageSquareText, AlertTriangle,
  Sparkles, BookOpen, Clock, FileText, Edit3, Layers, HelpCircle,
} from 'lucide-react';

export interface StudentReviewEntry {
  id: number;
  review_number: number;
  term_group: string;
  exam_term: string;
  course_variant: string;
  review_date: string;
  reviewer_name: string;
  pdf_pages: string;
  difficulty: string;
  mcqs: string[];
  shorts: string[];
  longs: string[];
  prepTips: string[];
  notes: string[];
}

const REPEATED_THEMES = [
  {
    title: '1. ERD & Entity Modelling',
    desc: 'Entity/attribute identification, weak vs. strong entities, supertype/subtype (overlap vs. disjoint), multi-valued/composite/derived attributes, keys, and ERD validity.',
  },
  {
    title: '2. Data Flow Diagrams (DFD)',
    desc: 'DFD symbols (Process, External Entity, Data Store, Data Flow, Collector), Context-Level / Level-0 / Level-1 diagrams, converting scenarios into DFDs, and spotting incorrect symbols.',
  },
  {
    title: '3. Relational Model & Algebra',
    desc: 'Relation/domain, cardinality (1:1, 1:M, M:N, min 0/1), mapping, Cartesian product, union/intersection, selection, projection, joins (natural, semi, theta, equi), and older models (Hierarchical/Network).',
  },
  {
    title: '4. Practical SQL Commands',
    desc: 'CREATE DATABASE, CREATE TABLE, INSERT, DELETE, ALTER TABLE (add column), CREATE VIEW, DROP VIEW, CREATE INDEX / UNIQUE INDEX, SELECT queries, GROUP BY + HAVING, joins, and string functions (UPPER, LOWER, LENGTH).',
  },
  {
    title: '5. Normalization, Partitioning & Indexing',
    desc: '1NF, 2NF (partial dependency), 3NF (transitive dependency), horizontal (range, hash, list) vs. vertical partitioning, clustered vs. non-clustered and sequential indexes.',
  },
  {
    title: '6. Transactions & Reliability',
    desc: 'ACID properties, COMMIT/ROLLBACK, Lock Manager & Two-Phase Locking (2PL), concurrency anomalies (inconsistent analysis), RAID Level 1 fault tolerance, recovery (WAL), and deadlock prevention.',
  },
  {
    title: '7. Database Architecture & Users',
    desc: 'Three-schema/three-level architecture (external/view, conceptual, internal), Data Dictionary/Catalog, DBA, naive & sophisticated users, and application programmers.',
  },
];

export default function StudentReviewsClient({
  slug,
  subjectCode,
  subjectName,
  reviews,
  questionCounts,
}: {
  slug: string;
  subjectCode: string;
  subjectName: string;
  reviews: StudentReviewEntry[];
  questionCounts: { midterm: number; finalterm: number; total: number };
}) {
  const [termTab, setTermTab] = useState<'all' | 'june-2026-midterm' | 'fall-2026-midterm' | 'spring-2024-midterm' | 'july-aug-2026-finalterm' | 'themes'>('all');
  const [variantFilter, setVariantFilter] = useState<'all' | 'CS403' | 'CS403P'>('all');
  const [search, setSearch] = useState('');

  const filteredReviews = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reviews.filter((r) => {
      if (termTab !== 'all' && termTab !== 'themes' && r.term_group !== termTab) return false;
      if (variantFilter === 'CS403' && r.course_variant !== 'CS403') return false;
      if (variantFilter === 'CS403P' && r.course_variant !== 'CS403P') return false;
      if (!q) return true;
      const hay = [
        r.reviewer_name,
        r.review_date,
        r.course_variant,
        r.difficulty,
        ...r.mcqs,
        ...r.shorts,
        ...r.longs,
        ...r.prepTips,
        ...r.notes,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [reviews, termTab, variantFilter, search]);

  const counts = useMemo(() => ({
    all: reviews.length,
    june: reviews.filter((r) => r.term_group === 'june-2026-midterm').length,
    fall: reviews.filter((r) => r.term_group === 'fall-2026-midterm').length,
    spring: reviews.filter((r) => r.term_group === 'spring-2024-midterm').length,
    final: reviews.filter((r) => r.term_group === 'july-aug-2026-finalterm').length,
  }), [reviews]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <Link
          href={`/subjects/${slug}`}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-blue-700 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-xs transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {subjectCode} Portal</span>
        </Link>
        <span className="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
          Current Paper Student Reviews (Separate from Past Papers)
        </span>
      </div>

      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white p-6 sm:p-8 shadow-lg border border-teal-800/60 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-300 bg-teal-500/15 border border-teal-400/30 px-3 py-1 rounded-full">
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>{subjectCode} &amp; {subjectCode}P &bull; 2026 Exam Review Archive</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {subjectCode} ({subjectName}) &mdash; Current Paper Student Reviews
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Extracted from {reviews.length} verified student exam review posts (June 2026 Mid-Term, Fall 2026 Mid-Term, and July&ndash;August 2026 Final-Term), paired with {questionCounts.total} newly generated practice questions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <Link
              href={`/reviews-practice/${slug}?term=midterm&type=all`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs transition-colors"
            >
              <Clock className="w-4 h-4" />
              <span>Practice Mid-Term Reviews ({questionCounts.midterm} Qs)</span>
            </Link>
            <Link
              href={`/reviews-practice/${slug}?term=finalterm&type=all`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>Practice Final-Term Reviews ({questionCounts.finalterm} Qs)</span>
            </Link>
            <Link
              href={`/reviews-practice/${slug}?mode=qa&term=all`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Open Q&amp;A Study View ({questionCounts.total} Qs)</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: `All Reviews (${counts.all})` },
            { id: 'june-2026-midterm', label: `June 2026 Mid-Term (${counts.june})` },
            { id: 'fall-2026-midterm', label: `Fall 2026 Mid-Term (${counts.fall})` },
            { id: 'spring-2024-midterm', label: `Spring 2024 Mid-Term (${counts.spring})` },
            { id: 'july-aug-2026-finalterm', label: `July-Aug 2026 Final-Term (${counts.final})` },
            { id: 'themes', label: 'Repeated Themes (7)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTermTab(t.id as typeof termTab)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                termTab === t.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {termTab !== 'themes' && (
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topics, SQL commands, DFD, ERD, normalization, reviewer name..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div className="flex items-center gap-1.5">
              {(['all', 'CS403', 'CS403P'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVariantFilter(v)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    variantFilter === v
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {v === 'all' ? 'All Variants' : v}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Repeated Themes View */}
      {termTab === 'themes' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REPEATED_THEMES.map((th) => (
            <div key={th.title} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2 shadow-xs">
              <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900">
                <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{th.title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{th.desc}</p>
            </div>
          ))}
        </div>
      ) : (
        /* Review Posts Grid */
        <div className="space-y-4">
          {filteredReviews.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
              No student review posts match your current search or filter.
            </div>
          ) : (
            filteredReviews.map((r) => {
              const isCaution = r.course_variant.includes('Mislabeled');
              return (
                <div
                  key={r.id}
                  className={`rounded-2xl border p-5 sm:p-6 shadow-xs space-y-3 ${
                    isCaution ? 'bg-amber-50/70 border-amber-300' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-extrabold">
                        Review #{r.review_number}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                        r.exam_term === 'midterm'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}>
                        {r.term_group === 'june-2026-midterm'
                          ? 'June 2026 Mid-Term'
                          : r.term_group === 'fall-2026-midterm'
                          ? 'Fall 2026 Mid-Term'
                          : r.term_group === 'spring-2024-midterm'
                          ? 'Spring 2024 Mid-Term'
                          : 'July-Aug 2026 Final-Term'}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-bold">
                        {r.course_variant}
                      </span>
                      {r.difficulty && (
                        <span className="px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200 text-[11px] font-semibold">
                          {r.difficulty}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {r.reviewer_name} &bull; {r.review_date} &bull; {r.pdf_pages}
                    </div>
                  </div>

                  {r.notes.length > 0 && (
                    <div className="rounded-xl bg-amber-100/80 border border-amber-300 px-3.5 py-2.5 text-xs text-amber-950 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        {r.notes.map((n, idx) => <div key={idx}>{n}</div>)}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    {r.mcqs.length > 0 && (
                      <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 space-y-1">
                        <div className="font-bold text-blue-700 flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5" /> MCQs Reported
                        </div>
                        <ul className="space-y-1 text-slate-700 list-disc pl-4">
                          {r.mcqs.map((m, idx) => <li key={idx}>{m}</li>)}
                        </ul>
                      </div>
                    )}
                    {r.shorts.length > 0 && (
                      <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 space-y-1">
                        <div className="font-bold text-emerald-700 flex items-center gap-1">
                          <Edit3 className="w-3.5 h-3.5" /> Short Questions
                        </div>
                        <ul className="space-y-1 text-slate-700 list-disc pl-4">
                          {r.shorts.map((s, idx) => <li key={idx}>{s}</li>)}
                        </ul>
                      </div>
                    )}
                    {r.longs.length > 0 && (
                      <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 space-y-1">
                        <div className="font-bold text-amber-700 flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5" /> Long / Practical
                        </div>
                        <ul className="space-y-1 text-slate-700 list-disc pl-4">
                          {r.longs.map((l, idx) => <li key={idx}>{l}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>

                  {r.prepTips.length > 0 && (
                    <div className="text-xs text-teal-800 bg-teal-50/70 border border-teal-200/70 rounded-xl px-3.5 py-2">
                      <strong>Preparation Tip:</strong> {r.prepTips.join(' ')}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
