import { notFound } from 'next/navigation';
import { queryAll, queryOne } from '@/lib/db';
import StudentReviewsClient, { type StudentReviewEntry } from './StudentReviewsClient';

export const dynamic = 'force-dynamic';

export default async function StudentReviewsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const subject = await queryOne<{ id: number; code: string; name: string; slug: string }>(
    'SELECT id, code, name, slug FROM subjects WHERE slug = ?',
    [slug]
  );
  if (!subject) notFound();

  const rawReviews = await queryAll<{
    id: number;
    review_number: number;
    term_group: string;
    exam_term: string;
    course_variant: string;
    review_date: string;
    reviewer_name: string;
    pdf_pages: string;
    difficulty: string;
    summary_json: string;
  }>('SELECT * FROM student_reviews WHERE subject_id = ? ORDER BY review_number ASC', [subject.id]);

  const reviews: StudentReviewEntry[] = rawReviews.map((r) => {
    let summary = { mcqs: [], shorts: [], longs: [], prepTips: [], notes: [] };
    try {
      summary = JSON.parse(r.summary_json);
    } catch {}
    return {
      id: r.id,
      review_number: r.review_number,
      term_group: r.term_group,
      exam_term: r.exam_term,
      course_variant: r.course_variant,
      review_date: r.review_date,
      reviewer_name: r.reviewer_name,
      pdf_pages: r.pdf_pages,
      difficulty: r.difficulty,
      ...summary,
    };
  });

  const midQ = await queryOne<{ c: number }>(
    "SELECT COUNT(*) as c FROM student_review_questions WHERE subject_id = ? AND exam_term = 'midterm'",
    [subject.id]
  );
  const finQ = await queryOne<{ c: number }>(
    "SELECT COUNT(*) as c FROM student_review_questions WHERE subject_id = ? AND exam_term = 'finalterm'",
    [subject.id]
  );

  const midterm = midQ?.c ?? 0;
  const finalterm = finQ?.c ?? 0;

  return (
    <StudentReviewsClient
      slug={subject.slug}
      subjectCode={subject.code}
      subjectName={subject.name}
      reviews={reviews}
      questionCounts={{ midterm, finalterm, total: midterm + finalterm }}
    />
  );
}
