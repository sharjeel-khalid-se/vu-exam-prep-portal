import { notFound } from 'next/navigation';
import { queryAll, queryOne } from '@/lib/db';
import QuizClient from '@/app/quiz/[slug]/[lectureId]/QuizClient';
import ReviewsQaClient, { type ReviewQuestionItem } from './ReviewsQaClient';

export const dynamic = 'force-dynamic';

export default async function ReviewsPracticePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ term?: string; type?: string; mode?: string }>;
}) {
  const { slug } = await params;
  const { term = 'all', type = 'all', mode = 'quiz' } = await searchParams;

  const subject = await queryOne<{ id: number; code: string; name: string; slug: string }>(
    'SELECT id, code, name, slug FROM subjects WHERE slug = ?',
    [slug]
  );
  if (!subject) notFound();

  if (mode === 'qa') {
    const questions = await queryAll<ReviewQuestionItem>(
      'SELECT * FROM student_review_questions WHERE subject_id = ? ORDER BY id ASC',
      [subject.id]
    );
    return (
      <ReviewsQaClient
        slug={subject.slug}
        subjectCode={subject.code}
        subjectName={subject.name}
        initialTerm={term}
        questions={questions}
      />
    );
  }

  const termLabel =
    term === 'midterm'
      ? 'Mid-Term Student Reviews'
      : term === 'finalterm'
      ? 'Final-Term Student Reviews'
      : '2026 Student Reviews';

  return (
    <QuizClient
      lectureId="reviews"
      lectureNumber={0}
      lectureTitle="Generated from 2026 Student Exam Reviews (Not Past Papers)"
      subjectSlug={subject.slug}
      typeFilter={type}
      subjectCode={subject.code}
      subjectName={subject.name}
      customApiUrl={`/api/student-reviews/${subject.slug}/questions?term=${encodeURIComponent(term)}&type=${encodeURIComponent(type)}`}
      customHeaderLabel={termLabel}
    />
  );
}
