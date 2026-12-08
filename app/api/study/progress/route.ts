import { NextResponse } from 'next/server';
import { execute, queryOne } from '@/lib/db';

interface StudyProgressRow {
  client_id: string;
  lecture_id: number;
  lang: string;
  current_step: number;
  xp: number;
  seconds_spent: number;
  completed_segments: string;
  task_answers: string;
  final_quiz_answers: string;
  bookmarks: string;
  notes_json: string;
  show_summary: number;
  updated_at: string;
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const clientId = searchParams.get('client_id');
    const lectureId = Number(searchParams.get('lecture_id'));
    if (!clientId || isNaN(lectureId)) {
      return NextResponse.json({ progress: null });
    }

    const row = await queryOne<StudyProgressRow>(
      'SELECT * FROM study_progress WHERE client_id = ? AND lecture_id = ?',
      [clientId, lectureId]
    );

    return NextResponse.json({ progress: row });
  } catch {
    return NextResponse.json({ progress: null });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const clientId = String(body.client_id || '').slice(0, 100);
    const lectureId = Number(body.lecture_id);
    if (!clientId || isNaN(lectureId)) {
      return NextResponse.json({ error: 'Invalid client_id or lecture_id' }, { status: 400 });
    }

    await execute(
      `INSERT INTO study_progress (
        client_id, lecture_id, lang, current_step, xp, seconds_spent,
        completed_segments, task_answers, final_quiz_answers, bookmarks, notes_json, show_summary, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
      ON CONFLICT(client_id, lecture_id) DO UPDATE SET
        lang = excluded.lang,
        current_step = excluded.current_step,
        xp = excluded.xp,
        seconds_spent = excluded.seconds_spent,
        completed_segments = excluded.completed_segments,
        task_answers = excluded.task_answers,
        final_quiz_answers = excluded.final_quiz_answers,
        bookmarks = excluded.bookmarks,
        notes_json = excluded.notes_json,
        show_summary = excluded.show_summary,
        updated_at = datetime('now')`,
      [
        clientId,
        lectureId,
        body.lang === 'en' ? 'en' : 'roman',
        Number(body.current_step ?? 0),
        Number(body.xp ?? 0),
        Number(body.seconds_spent ?? 0),
        JSON.stringify(body.completed_segments ?? []),
        JSON.stringify(body.task_answers ?? {}),
        JSON.stringify(body.final_quiz_answers ?? {}),
        JSON.stringify(body.bookmarks ?? []),
        JSON.stringify(body.notes_json ?? {}),
        body.show_summary ? 1 : 0,
      ]
    );

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const clientId = searchParams.get('client_id');
    const lectureId = Number(searchParams.get('lecture_id'));
    if (!clientId || isNaN(lectureId)) {
      return NextResponse.json({ ok: true });
    }
    await execute(
      'DELETE FROM study_progress WHERE client_id = ? AND lecture_id = ?',
      [clientId, lectureId]
    );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
