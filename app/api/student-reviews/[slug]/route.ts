import { NextResponse } from 'next/server';
import { queryAll, queryOne } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(req.url);
    const term = searchParams.get('term'); // optional: 'midterm' | 'finalterm' | 'june-2026-midterm' | etc.

    const subject = await queryOne<{ id: number; code: string; name: string }>(
      'SELECT id, code, name FROM subjects WHERE slug = ?',
      [slug]
    );
    if (!subject) {
      return NextResponse.json({ error: 'Subject not found' }, { status: 404 });
    }

    let sql = 'SELECT * FROM student_reviews WHERE subject_id = ?';
    const args: (string | number)[] = [subject.id];
    if (term && term !== 'all') {
      if (term === 'midterm' || term === 'finalterm') {
        sql += ' AND exam_term = ?';
        args.push(term);
      } else {
        sql += ' AND term_group = ?';
        args.push(term);
      }
    }
    sql += ' ORDER BY review_number ASC';

    const rows = await queryAll<{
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
    }>(sql, args);

    const reviews = rows.map((r) => {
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

    return NextResponse.json({ subject, reviews });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
