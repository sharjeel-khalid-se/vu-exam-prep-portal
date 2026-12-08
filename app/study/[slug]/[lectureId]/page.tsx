import { notFound } from 'next/navigation';
import { queryOne } from '@/lib/db';
import { getInteractiveLesson } from '@/lib/lessons';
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

  const lesson = getInteractiveLesson(slug, data.lecture.number);

  return (
    <StudyClient
      subjectCode={data.subject.code}
      subjectName={data.subject.name}
      subjectSlug={data.subject.slug}
      lectureNumber={data.lecture.number}
      lectureTitle={data.lecture.title}
      lesson={lesson}
    />
  );
}
