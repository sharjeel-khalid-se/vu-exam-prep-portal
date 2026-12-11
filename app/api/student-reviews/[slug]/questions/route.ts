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
    const term = searchParams.get('term') || 'all';
    const type = searchParams.get('type') || 'all';

    const subject = await queryOne<{ id: number; code: string; name: string }>(
      'SELECT id, code, name FROM subjects WHERE slug = ?',
      [slug]
    );
    if (!subject) {
      return NextResponse.json({ error: 'Subject not found' }, { status: 404 });
    }

    let sql = 'SELECT * FROM student_review_questions WHERE subject_id = ?';
    const args: (string | number)[] = [subject.id];

    if (term !== 'all') {
      if (term === 'midterm' || term === 'finalterm') {
        sql += ' AND exam_term = ?';
        args.push(term);
      } else {
        sql += ' AND term_group = ?';
        args.push(term);
      }
    }

    if (type !== 'all') {
      sql += ' AND type = ?';
      args.push(type);
    }

    sql += ' ORDER BY id ASC';
    const questions = await queryAll(sql, args);

    return NextResponse.json({ questions });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
