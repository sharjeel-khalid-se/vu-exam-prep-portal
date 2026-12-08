import { notFound } from 'next/navigation';
import { queryAll, queryOne } from '@/lib/db';
import { getInteractiveLesson } from '@/lib/lessons';
import { buildLessonFromDbQuestions, type DbQuestionRow } from '@/lib/lessons/builder';
import type { InteractiveLesson } from '@/lib/lessons/types';
import StudyClient from './StudyClient';

interface SubjectRow {
  id: number;
  code: string;
  name: string;
  slug: string;
}

interface LectureRow {
  id: number;
  number: number;
  title: string;
}

interface StoredLessonRow {
  lesson_json: string;
}

async function getData(slug: string, lectureParam: string) {
  const subject = await queryOne<SubjectRow>(
    'SELECT id, code, name, slug FROM subjects WHERE slug = ?',
    [slug]
  );
  if (!subject) return null;

  const num = Number(lectureParam);
  let lecture: LectureRow | null = null;
  if (!isNaN(num)) {
    lecture = await queryOne<LectureRow>(
      'SELECT id, number, title FROM lectures WHERE subject_id = ? AND number = ?',
      [subject.id, num]
    );
    if (!lecture) {
      lecture = await queryOne<LectureRow>(
        'SELECT id, number, title FROM lectures WHERE subject_id = ? AND id = ?',
        [subject.id, num]
      );
    }
  }

  return { subject, lecture };
}

export default async function StudyLecturePage({
  params,
}: {
  params: Promise<{ slug: string; lectureId: string }>;
}) {
  const { slug, lectureId } = await params;
  const data = await getData(slug, lectureId);
  if (!data || !data.lecture) notFound();

  let lesson: InteractiveLesson | null = null;

  try {
    const stored = await queryOne<StoredLessonRow>(
      'SELECT lesson_json FROM lecture_lessons WHERE lecture_id = ?',
      [data.lecture.id]
    );
    if (stored?.lesson_json) {
      lesson = JSON.parse(stored.lesson_json) as InteractiveLesson;
    }
  } catch {
    // Table may not exist on older snapshots; fall back cleanly
  }

  if (!lesson) {
    lesson = getInteractiveLesson(slug, data.lecture.number);
  }

  if (!lesson) {
    const questions = await queryAll<DbQuestionRow>(
      'SELECT id, type, stem, options, correct, explanation, urdu_answer, marks FROM questions WHERE lecture_id = ? ORDER BY id',
      [data.lecture.id]
    );
    lesson = buildLessonFromDbQuestions({
      subjectSlug: data.subject.slug,
      subjectCode: data.subject.code,
      lectureNumber: data.lecture.number,
      lectureTitle: data.lecture.title,
      questions,
    });
  }

  return (
    <StudyClient
      lectureId={data.lecture.id}
      subjectCode={data.subject.code}
      subjectName={data.subject.name}
      subjectSlug={data.subject.slug}
      lectureNumber={data.lecture.number}
      lectureTitle={data.lecture.title}
      lesson={lesson}
    />
  );
}
